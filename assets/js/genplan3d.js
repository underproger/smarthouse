/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var Xd=Object.defineProperty;var Yd=(i,t)=>{for(var e in t)Xd(i,e,{get:t[e],enumerable:!0})};var xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ju=0,rh=1,Qu=2;var Nr=1,tf=2,Cs=3,vr=0,Bn=1,_e=2,Ur=0,Is=1,sh=2,ah=3,oh=4,ef=5;var Fr=100,nf=101,rf=102,sf=103,af=104,of=200,lf=201,cf=202,hf=203,lh=204,ch=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,_f=212,vf=213,xf=214,Lo=0,Do=1,No=2,ds=3,Uo=4,Fo=5,Oo=6,Bo=7,dl=0,yf=1,Mf=2,Ui=0,hh=1,uh=2,fh=3,Ua=4,dh=5,ph=6,mh=7;var gh=300,Or=301,Ps=302,pl=303,ml=304,ps=1e3,_i=1001,zo=1002,In=1003,bf=1004;var Fa=1005;var Yn=1006,gl=1007;var Qi=1008;var $n=1009,_h=1010,vh=1011,Ls=1012,_l=1013,Ti=1014,yi=1015,Ai=1016,vl=1017,xl=1018,Br=1020,xh=35902,yh=35899,Mh=1021,bh=1022,Ri=1023,Zi=1026,tr=1027,yl=1028,Ml=1029,xr=1030,bl=1031;var Sl=1033,Oa=33776,Ba=33777,za=33778,ka=33779,El=35840,wl=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,Ga=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,Yl=37820,Zl=37821,Jl=36492,Kl=36494,$l=36495,ql=36283,jl=36284,Va=36285,Ql=36286;var sa=2300,ko=2301,Io=2302,Xc=2303,Yc=2400,Zc=2401,Jc=2402;var Sf=3200;var Ha=0,Ef=1,er="",On="srgb",aa="srgb-linear",oa="linear",Je="srgb";var Po=7680;var wf=519,Tf=512,Af=513,Rf=514,Sh=515,Cf=516,If=517,Eh=518,wh=519,Pf=35044;var Th="300 es",vi=2e3,ms=2001;function Zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=la("canvas");return i.style.display="block",i}var vu={},gs=null;function Ah(...i){let t="THREE."+i.shift();gs?gs("log",t,...i):console.log(t,...i)}function Df(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ye(...i){i=Df(i);let t="THREE."+i.shift();if(gs)gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=Df(i);let t="THREE."+i.shift();if(gs)gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ta(...i){let t=i.join(" ");t in vu||(vu[t]=!0,ye(...i))}function Nf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Uf={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[ds]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:ds},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,ea=Math.PI/180,_s=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Rh(i,t){return(i%t+t)%t}function Kd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function $d(i,t,e){return i!==t?(e-i)/(t-i):0}function na(i,t,e){return(1-e)*i+e*t}function qd(i,t,e,n){return na(i,t,1-Math.exp(-e*n))}function jd(i,t=1){return t-Math.abs(Rh(i,t*2)-t)}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function np(i,t){return i+Math.random()*(t-i)}function ip(i){return i*(.5-Math.random())}function rp(i){i!==void 0&&(xu=i);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sp(i){return i*ea}function ap(i){return i*_s}function op(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cp(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),p=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*d,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(i,t){if(t.constructor===Float32Array)return i;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Of(i,t){if(t.constructor===Float32Array)return i;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hn={DEG2RAD:ea,RAD2DEG:_s,generateUUID:zr,clamp:Ne,euclideanModulo:Rh,mapLinear:Kd,inverseLerp:$d,lerp:na,damp:qd,pingpong:jd,smoothstep:Qd,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:rp,degToRad:sp,radToDeg:ap,isPowerOfTwo:op,ceilPowerOfTwo:lp,floorPowerOfTwo:Ch,setQuaternionFromProperEuler:cp,normalize:Of,denormalize:Ff},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],m=s[a+0],u=s[a+1],p=s[a+2],S=s[a+3];if(d!==S||l!==m||c!==u||h!==p){let f=l*m+c*u+h*p+d*S;f<0&&(m=-m,u=-u,p=-p,S=-S,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],m=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*m,t[e+1]=l*p+h*m+c*d-o*u,t[e+2]=c*p+h*u+o*m-l*d,t[e+3]=h*p-o*d-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),m=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"YXZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"ZXY":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"ZYX":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"YZX":this._x=m*h*d+c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d-m*u*p;break;case"XZY":this._x=m*h*d-c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d+m*u*p;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],m=n+o+d;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new st,yu=new oi,Re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],p=n[8],S=r[0],f=r[3],g=r[6],b=r[1],M=r[4],v=r[7],E=r[2],y=r[5],_=r[8];return s[0]=a*S+o*b+l*E,s[3]=a*f+o*M+l*y,s[6]=a*g+o*v+l*_,s[1]=c*S+h*b+d*E,s[4]=c*f+h*M+d*y,s[7]=c*g+h*v+d*_,s[2]=m*S+u*b+p*E,s[5]=m*f+u*M+p*y,s[8]=m*g+u*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,m=o*l-h*s,u=c*s-a*l,p=e*d+n*m+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=d*S,t[1]=(r*c-h*n)*S,t[2]=(o*n-r*a)*S,t[3]=m*S,t[4]=(h*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new Re,Mu=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var He=hp();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jr===void 0&&(jr=la("canvas")),jr.width=t.width,jr.height=t.height;let r=jr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ec(r[a].image)):s.push(Ec(r[a]))}else s=Ec(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var fp=0,wc=new st,Zn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,r=_i,s=Yn,a=Qi,o=Ri,l=$n,c=i.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=zr(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=gh;Zn.DEFAULT_ANISOTROPY=1;var ln=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],p=l[9],S=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-S)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+S)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,E=(g+1)/2,y=(h+m)/4,_=(d+S)/4,x=(p+f)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=y/n,s=_/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=y/r,s=x/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=x/s),this.set(n,r,s,e),this}let b=Math.sqrt((f-p)*(f-p)+(d-S)*(d-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(f-p)/b,this.y=(d-S)/b,this.z=(m-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Zn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends Zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f)}set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=m,g[3]=u,g[7]=p,g[11]=S,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Qr.setFromMatrixColumn(t,0).length(),s=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=m-S*c,e[9]=-o*l,e[2]=S-m*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m+S*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m-S*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=S-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=m*c+S,e[1]=l*d,e[5]=S*c+m,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=S-m*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=m-S*d}else if(t.order==="XZY"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=m*d+S,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=S*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,pp)}lookAt(t,e,n){let r=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),rr.crossVectors(n,ri),rr.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),rr.crossVectors(n,ri)),rr.normalize(),ao.crossVectors(ri,rr),r[0]=rr.x,r[4]=ao.x,r[8]=ri.x,r[1]=rr.y,r[5]=ao.y,r[9]=ri.y,r[2]=rr.z,r[6]=ao.z,r[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],p=n[2],S=n[6],f=n[10],g=n[14],b=n[3],M=n[7],v=n[11],E=n[15],y=r[0],_=r[4],x=r[8],C=r[12],T=r[1],R=r[5],U=r[9],J=r[13],F=r[2],D=r[6],H=r[10],k=r[14],L=r[3],B=r[7],tt=r[11],W=r[15];return s[0]=a*y+o*T+l*F+c*L,s[4]=a*_+o*R+l*D+c*B,s[8]=a*x+o*U+l*H+c*tt,s[12]=a*C+o*J+l*k+c*W,s[1]=h*y+d*T+m*F+u*L,s[5]=h*_+d*R+m*D+u*B,s[9]=h*x+d*U+m*H+u*tt,s[13]=h*C+d*J+m*k+u*W,s[2]=p*y+S*T+f*F+g*L,s[6]=p*_+S*R+f*D+g*B,s[10]=p*x+S*U+f*H+g*tt,s[14]=p*C+S*J+f*k+g*W,s[3]=b*y+M*T+v*F+E*L,s[7]=b*_+M*R+v*D+E*B,s[11]=b*x+M*U+v*H+E*tt,s[15]=b*C+M*J+v*k+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],m=t[10],u=t[14],p=t[3],S=t[7],f=t[11],g=t[15],b=l*u-c*m,M=o*u-c*d,v=o*m-l*d,E=a*u-c*h,y=a*m-l*h,_=a*d-o*h;return e*(S*b-f*M+g*v)-n*(p*b-f*E+g*y)+r*(p*M-S*E+g*_)-s*(p*v-S*y+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],m=t[10],u=t[11],p=t[12],S=t[13],f=t[14],g=t[15],b=e*o-n*a,M=e*l-r*a,v=e*c-s*a,E=n*l-r*o,y=n*c-s*o,_=r*c-s*l,x=h*S-d*p,C=h*f-m*p,T=h*g-u*p,R=d*f-m*S,U=d*g-u*S,J=m*g-u*f,F=b*J-M*U+v*R+E*T-y*C+_*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return t[0]=(o*J-l*U+c*R)*D,t[1]=(r*U-n*J-s*R)*D,t[2]=(S*_-f*y+g*E)*D,t[3]=(m*y-d*_-u*E)*D,t[4]=(l*T-a*J-c*C)*D,t[5]=(e*J-r*T+s*C)*D,t[6]=(f*v-p*_-g*M)*D,t[7]=(h*_-m*v+u*M)*D,t[8]=(a*U-o*T+c*x)*D,t[9]=(n*T-e*U-s*x)*D,t[10]=(p*y-S*v+g*b)*D,t[11]=(d*v-h*y-u*b)*D,t[12]=(o*C-a*R-l*x)*D,t[13]=(e*R-n*C+r*x)*D,t[14]=(S*M-p*E-f*b)*D,t[15]=(h*E-d*M+m*b)*D,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,m=s*c,u=s*h,p=s*d,S=a*h,f=a*d,g=o*d,b=l*c,M=l*h,v=l*d,E=n.x,y=n.y,_=n.z;return r[0]=(1-(S+g))*E,r[1]=(u+v)*E,r[2]=(p-M)*E,r[3]=0,r[4]=(u-v)*y,r[5]=(1-(m+g))*y,r[6]=(f+b)*y,r[7]=0,r[8]=(p+M)*_,r[9]=(f-b)*_,r[10]=(1-(m+S))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Qr.set(r[0],r[1],r[2]).length(),o=Qr.set(r[4],r[5],r[6]).length(),l=Qr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=vi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),p,S;if(l)p=s/(a-s),S=a*s/(a-s);else if(o===vi)p=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===ms)p=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=vi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),p,S;if(l)p=1/(a-s),S=a/(a-s);else if(o===vi)p=-2/(a-s),S=-(a+s)/(a-s);else if(o===ms)p=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qr=new st,Mi=new je,dp=new st(0,0,0),pp=new st(1,1,1),rr=new st,ao=new st,ri=new st,Su=new je,Eu=new oi,Di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,wu=new st,ts=new oi,Gi=new je,oo=new st,Zs=new st,gp=new st,_p=new oi,Tu=new st(1,0,0),Au=new st(0,1,0),Ru=new st(0,0,1),Cu={type:"added"},vp={type:"removed"},es={type:"childadded",child:null},Tc={type:"childremoved",child:null},tn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new Di,n=new oi,r=new st(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Re}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Zs,oo,this.up):Gi.lookAt(oo,Zs,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(Gi),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),es.child=t,this.dispatchEvent(es),es.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),m=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new st(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ir=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),g=this._getHandJoint(c,S);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&m>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ir;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=He.workingColorSpace){return this.r=t,this.g=e,this.b=n,He.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=He.workingColorSpace){if(t=Rh(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ac(a,s,t+1/3),this.g=Ac(a,s,t),this.b=Ac(a,s,t-1/3)}return He.colorSpaceToWorking(this,r),this}setStyle(t,e=On){function n(s){s!==void 0&&parseFloat(s)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return He.workingToColorSpace(Gn.copy(this),t),Math.round(Ne(Gn.r*255,0,255))*65536+Math.round(Ne(Gn.g*255,0,255))*256+Math.round(Ne(Gn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,r=Gn.g,s=Gn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=He.workingColorSpace){return He.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=On){He.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,r=Gn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(lo);let n=na(sr.h,lo.h,e),r=na(sr.s,lo.s,e),s=na(sr.l,lo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new he;he.NAMES=Bf;var ha=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new st,Vi=new st,Rc=new st,Hi=new st,ns=new st,is=new st,Iu=new st,Cc=new st,Ic=new st,Pc=new st,Lc=new ln,Dc=new ln,Nc=new ln,cr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),bi.subVectors(t,e),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){bi.subVectors(r,e),Vi.subVectors(n,e),Rc.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(Vi),l=bi.dot(Rc),c=Vi.dot(Vi),h=Vi.dot(Rc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,p=(a*h-o*l)*m;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Lc,s.x),a.addScaledVector(Dc,s.y),a.addScaledVector(Nc,s.z),a}static isFrontFacing(t,e,n,r){return bi.subVectors(n,e),Vi.subVectors(t,e),bi.cross(Vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),bi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;ns.subVectors(r,n),is.subVectors(s,n),Cc.subVectors(t,n);let l=ns.dot(Cc),c=is.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Ic.subVectors(t,r);let h=ns.dot(Ic),d=is.dot(Ic);if(h>=0&&d<=h)return e.copy(r);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ns,a);Pc.subVectors(t,s);let u=ns.dot(Pc),p=is.dot(Pc);if(p>=0&&u<=p)return e.copy(s);let S=u*c-l*p;if(S<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(is,o);let f=h*p-u*d;if(f<=0&&d-h>=0&&u-p>=0)return Iu.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(Iu,o);let g=1/(f+S+m);return a=S*g,o=m*g,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),ho.subVectors(this.max,Js),rs.subVectors(t.a,Js),ss.subVectors(t.b,Js),as.subVectors(t.c,Js),ar.subVectors(ss,rs),or.subVectors(as,ss),Tr.subVectors(rs,as);let e=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Tr.z,Tr.y,ar.z,0,-ar.x,or.z,0,-or.x,Tr.z,0,-Tr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Tr.y,Tr.x,0];return!Uc(e,rs,ss,as,ho)||(e=[1,0,0,0,1,0,0,0,1],!Uc(e,rs,ss,as,ho))?!1:(uo.crossVectors(ar,or),e=[uo.x,uo.y,uo.z],Uc(e,rs,ss,as,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new st,new st,new st,new st,new st,new st,new st,new st],Si=new st,co=new ci,rs=new st,ss=new st,as=new st,ar=new st,or=new st,Tr=new st,Js=new st,ho=new st,uo=new st,Ar=new st;function Uc(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ar.fromArray(i,s);let o=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=t.dot(Ar),c=e.dot(Ar),h=n.dot(Ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Sn=new st,fo=new Pt,yp=0,ai=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ff(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Of(t,this.array)}};var ua=class extends ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends ai{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=new ci,Ks=new st,Fc=new st,hr=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ks,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Fc)),this.expandByPoint(Ks.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bp=0,gi=new je,Oc=new tn,os=new st,si=new ci,$s=new ci,Cn=new st,Ke=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(si.min,$s.min),si.expandByPoint(Cn),Cn.addVectors(si.max,$s.max),si.expandByPoint(Cn)):(si.expandByPoint($s.min),si.expandByPoint($s.max))}si.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Cn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Cn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Cn.add(os)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new st,l[C]=new st;let h=new st,d=new st,m=new st,u=new Pt,p=new Pt,S=new Pt,f=new st,g=new st;function b(C,T,R){c[C]=c[T]=c[R]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),m.fromBufferAttribute(n,R),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,T),S.fromBufferAttribute(s,R),d.sub(h),m.sub(h),p.sub(u),S.sub(u);let U=1/(p.x*S.y-S.x*p.y);isFinite(U)&&(f.copy(d).multiplyScalar(S.y).addScaledVector(m,-p.y).multiplyScalar(U),g.copy(m).multiplyScalar(p.x).addScaledVector(d,-S.x).multiplyScalar(U),o[C].add(f),o[T].add(f),o[R].add(f),l[C].add(g),l[T].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,T=M.length;C<T;++C){let R=M[C],U=R.start,J=R.count;for(let F=U,D=U+J;F<D;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new st,E=new st,y=new st,_=new st;function x(C){y.fromBufferAttribute(r,C),_.copy(y);let T=o[C];v.copy(T),v.sub(y.multiplyScalar(y.dot(T))).normalize(),E.crossVectors(_,T);let U=E.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,T=n.count;C<T;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new st,s=new st,a=new st,o=new st,l=new st,c=new st,h=new st,d=new st;if(t)for(let m=0,u=t.count;m<u;m+=3){let p=t.getX(m+0),S=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,m=new c.constructor(l.length*h),u=0,p=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let g=0;g<h;g++)m[p++]=c[u++]}return new ai(m,h,d)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bc=new st,Sp=new st,Ep=new Re,Xn=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Bc.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Bc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ep.getNormalMatrix(t),r=this.coplanarPoint(Bc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,Ji=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Is,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new st,zc=new st,po=new st,mo=new st,Ki=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){zc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(zc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),d,m,u,p;if(h>0)if(d=a*l-o,m=a*o-l,p=s*h,d>=0)if(m>=-p)if(m<=p){let S=1/h;d*=S,m*=S,u=d*(d+a*m+2*o)+m*(a*d+m+2*l)+c}else m=s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m=-s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m<=-p?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c):m<=p?(d=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zc).addScaledVector(po,m),u}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(o=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,m=t.y-a.y,u=t.z-a.z,p=e.x-a.x,S=e.y-a.y,f=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),_,x,C,T,R,U,J,F,D,H,k,L;if(v>=E&&v>=y?(C=l,U=d,D=p,L=g,l>=0?(_=c,x=h,T=m,R=u,J=S,F=f,H=b,k=M):(_=h,x=c,T=u,R=m,J=f,F=S,H=M,k=b)):E>=y?(C=c,U=m,D=S,L=b,c>=0?(_=h,x=l,T=u,R=d,J=f,F=p,H=M,k=g):(_=l,x=h,T=d,R=u,J=p,F=f,H=g,k=M)):(C=h,U=u,D=f,L=M,h>=0?(_=l,x=c,T=d,R=m,J=p,F=S,H=g,k=b):(_=c,x=l,T=m,R=d,J=S,F=p,H=b,k=g)),C===0)return null;let B=_/C,tt=x/C,W=1/C,rt=T-B*U,lt=R-tt*U,V=J-B*D,I=F-tt*D,Y=H-B*L,et=k-tt*L,nt=Y*I-et*V,ct=rt*et-lt*Y,ht=V*lt-I*rt;if(r){if(nt<0||ct<0||ht<0)return null}else if((nt<0||ct<0||ht<0)&&(nt>0||ct>0||ht>0))return null;let dt=nt+ct+ht;if(dt===0)return null;let vt=W*(nt*U+ct*D+ht*L);return(dt>0?vt<0:vt>0)?null:this.at(vt/dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wo=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pu=new je,Rr=new Ki,go=new hr,Lu=new st,_o=new st,vo=new st,xo=new st,kc=new st,yo=new st,Du=new st,Mo=new st,Te=class extends tn{constructor(t=new Ke,e=new Wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(kc.fromBufferAttribute(d,t),a?yo.addScaledVector(kc,h):yo.addScaledVector(kc.sub(e),h))}e.add(yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),Rr.copy(t.ray).recast(t.near),!(go.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(go,Lu)===null||Rr.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);r=bo(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);r=bo(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=v,_=v+1,x=v+2;r=bo(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=f,M=f+1,v=f+2;r=bo(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function Tp(i,t,e,n,r,s,a,o){let l;if(t.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===vr,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,_o),i.getVertexPosition(l,vo),i.getVertexPosition(c,xo);let h=Tp(i,t,e,n,_o,vo,xo,Du);if(h){let d=new st;cr.getBarycoord(Du,_o,vo,xo,d),r&&(h.uv=cr.getInterpolatedAttribute(r,o,l,c,d,new Pt)),s&&(h.uv1=cr.getInterpolatedAttribute(s,o,l,c,d,new Pt)),a&&(h.normal=cr.getInterpolatedAttribute(a,o,l,c,d,new st),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new st,materialIndex:0};cr.getNormal(_o,vo,xo,m.normal),h.face=m,h.barycoord=d}return h}var da=class extends Zn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=In,h=In,d,m){super(null,a,o,l,c,h,r,s,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends ai{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new je,Nu=new je,So=[],Uu=new ci,Ap=new je,qs=new Te,js=new hr,_n=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Uu.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),js.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ls),Nu.multiplyMatrices(n,ls),qs.matrixWorld=Nu,qs.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=s,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(r*this.count),r,this.count,yl,yi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cr=new hr,Rp=new Pt(.5,.5),Eo=new st,ur=class{constructor(t=new Xn,e=new Xn,n=new Xn,r=new Xn,s=new Xn,a=new Xn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],m=s[6],u=s[7],p=s[8],S=s[9],f=s[10],g=s[11],b=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,u-h,g-p,E-b).normalize(),r[1].setComponents(c+a,u+h,g+p,E+b).normalize(),r[2].setComponents(c+o,u+d,g+S,E+M).normalize(),r[3].setComponents(c-o,u-d,g-S,E-M).normalize(),n)r[4].setComponents(l,m,f,v).normalize(),r[5].setComponents(c-l,u-m,g-f,E-v).normalize();else if(r[4].setComponents(c-l,u-m,g-f,E-v).normalize(),e===vi)r[5].setComponents(c+l,u+m,g+f,E+v).normalize();else if(e===ms)r[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=Rp.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Eo.x=r.normal.x>0?t.max.x:t.min.x,Eo.y=r.normal.y>0?t.max.y:t.min.y,Eo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new je,Xo=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Fu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ur),n[r].setFromProjectionMatrix(Fu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ur),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pa=class extends Zn{constructor(t=[],e=Or,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Zn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Zn{constructor(t,e,n=Ti,r,s,a,o=In,l=In,c,h=Zi,d=1){if(h!==Zi&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends $i{constructor(t,e=Ti,n=Or,r,s,a=In,o=In,l,c=Zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends Ke{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],m=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function p(S,f,g,b,M,v,E,y,_,x,C){let T=v/_,R=E/x,U=v/2,J=E/2,F=y/2,D=_+1,H=x+1,k=0,L=0,B=new st;for(let tt=0;tt<H;tt++){let W=tt*R-J;for(let rt=0;rt<D;rt++){let lt=rt*T-U;B[S]=lt*b,B[f]=W*M,B[g]=F,c.push(B.x,B.y,B.z),B[S]=0,B[f]=0,B[g]=y>0?1:-1,h.push(B.x,B.y,B.z),d.push(rt/_),d.push(1-tt/x),k+=1}}for(let tt=0;tt<x;tt++)for(let W=0;W<_;W++){let rt=m+W+D*tt,lt=m+W+D*(tt+1),V=m+(W+1)+D*(tt+1),I=m+(W+1)+D*tt;l.push(rt,lt,I),l.push(lt,V,I),L+=6}o.addGroup(u,L,C),u+=L,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class i extends Ke{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],m=[],u=[],p=0,S=[],f=n/2,g=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(u,2));function b(){let v=new st,E=new st,y=0,_=(e-t)/n;for(let x=0;x<=s;x++){let C=[],T=x/s,R=T*(e-t)+t;for(let U=0;U<=r;U++){let J=U/r,F=J*l+o,D=Math.sin(F),H=Math.cos(F);E.x=R*D,E.y=-T*n+f,E.z=R*H,d.push(E.x,E.y,E.z),v.set(D,_,H).normalize(),m.push(v.x,v.y,v.z),u.push(J,1-T),C.push(p++)}S.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){let T=S[C][x],R=S[C+1][x],U=S[C+1][x+1],J=S[C][x+1];(t>0||C!==0)&&(h.push(T,R,J),y+=3),(e>0||C!==s-1)&&(h.push(R,U,J),y+=3)}c.addGroup(g,y,0),g+=y}function M(v){let E=p,y=new Pt,_=new st,x=0,C=v===!0?t:e,T=v===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,f*T,0),m.push(0,T,0),u.push(.5,.5),p++;let R=p;for(let U=0;U<=r;U++){let F=U/r*l+o,D=Math.cos(F),H=Math.sin(F);_.x=C*H,_.y=f*T,_.z=C*D,d.push(_.x,_.y,_.z),m.push(0,T,0),y.x=D*.5+.5,y.y=H*.5*T+.5,u.push(y.x,y.y),p++}for(let U=0;U<r;U++){let J=E+U,F=R+U;v===!0?h.push(F,F+1,J):h.push(F+1,F,J),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class i extends qi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class i extends Ke{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new st,v=new st,E=new st;for(let y=0;y<e.length;y+=3)u(e[y+0],M),u(e[y+1],v),u(e[y+2],E),l(M,v,E,b)}function l(b,M,v,E){let y=E+1,_=[];for(let x=0;x<=y;x++){_[x]=[];let C=b.clone().lerp(v,x/y),T=M.clone().lerp(v,x/y),R=y-x;for(let U=0;U<=R;U++)U===0&&x===y?_[x][U]=C:_[x][U]=C.clone().lerp(T,U/R)}for(let x=0;x<y;x++)for(let C=0;C<2*(y-x)-1;C++){let T=Math.floor(C/2);C%2===0?(m(_[x][T+1]),m(_[x+1][T]),m(_[x][T])):(m(_[x][T+1]),m(_[x+1][T+1]),m(_[x+1][T]))}}function c(b){let M=new st;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(b),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let b=new st;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];let v=f(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(v,1-E)}p(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],E=a[b+4],y=Math.max(M,v,E),_=Math.min(M,v,E);y>.9&&_<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function m(b){s.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let b=new st,M=new st,v=new st,E=new st,y=new Pt,_=new Pt,x=new Pt;for(let C=0,T=0;C<s.length;C+=9,T+=6){b.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),v.set(s[C+6],s[C+7],s[C+8]),y.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),E.copy(b).add(M).add(v).divideScalar(3);let R=f(E);S(y,T+0,b,R),S(_,T+2,M,R),S(x,T+4,v,R)}}function S(b,M,v,E){E<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Pt:new st);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new st,r=[],s=[],a=[],o=new st,l=new je;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new st)}s[0]=new st,a[0]=new st;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ne(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ne(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends hi{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends bs{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Ou=new st,Bu=new st,Gc=new Ph,Vc=new Ph,Hc=new Ph,Jo=class extends hi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new st){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Bu.subVectors(r[0],r[1]).add(r[0]),c=Bu);let d=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Ou.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),S=Math.pow(d.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);S<1e-4&&(S=1),p<1e-4&&(p=S),f<1e-4&&(f=S),Gc.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,p,S,f),Vc.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,p,S,f),Hc.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,p,S,f)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),Vc.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),Hc.initCatmullRom(c.z,d.z,m.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Hc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new st().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zu(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Cp(i,t){let e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function ia(i,t,e,n){return Cp(i,t)+Ip(i,e)+Pp(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Dp(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function ra(i,t,e,n,r){return Lp(i,t)+Dp(i,e)+Np(i,n)+Up(i,r)}var va=class extends hi{constructor(t=new Pt,e=new Pt,n=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,r.x,s.x,a.x,o.x),ra(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends hi{constructor(t=new st,e=new st,n=new st,r=new st){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new st){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ra(t,r.x,s.x,a.x,o.x),ra(t,r.y,s.y,a.y,o.y),ra(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends hi{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends hi{constructor(t=new st,e=new st){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends hi{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ia(t,r.x,s.x,a.x),ia(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends hi{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(ia(t,r.x,s.x,a.x),ia(t,r.y,s.y,a.y),ia(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(zu(o,l.x,c.x,h.x,d.x),zu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Jo,CubicBezierCurve:va,CubicBezierCurve3:Ko,EllipseCurve:bs,LineCurve:xa,LineCurve3:$o,QuadraticBezierCurve:ya,QuadraticBezierCurve3:qo,SplineCurve:Ma}),jo=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Kc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ji=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ya(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new va(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r),new Pt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new bs(t,e,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ui=class extends ji{constructor(t){super(t),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ji().fromJSON(r))}return this}};function Fp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=zf(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Gp(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let m=e;m<r;m+=e){let u=i[m],p=i[m+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ba(s,a,e,o,l,c,0),a}function zf(i,t,e,n,r){let s;if(r===jp(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=ku(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=ku(a/n|0,i[a],i[a+1],s);return s&&Ss(s,s.next)&&(Ea(s),s=s.next),s}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ss(e,e.next)||hn(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Yp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Bp(i,n,r,s):Op(i)){t.push(l.i,i.i,c.i),Ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zp(Lr(i),t),ba(i,t,e,n,r,s,2)):a===2&&kp(i,t,e,n,r,s):ba(Lr(i),t,e,n,r,s,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(hn(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=u&&Qs(r,o,s,l,a,c,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(hn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,m=a.y,u=Math.min(o,l,c),p=Math.min(h,d,m),S=Math.max(o,l,c),f=Math.max(h,d,m),g=$c(u,p,t,e,n),b=$c(S,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=b;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&Qs(o,h,l,d,c,m,M.x,M.y)&&hn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&Qs(o,h,l,d,c,m,v.x,v.y)&&hn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&Qs(o,h,l,d,c,m,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&Qs(o,h,l,d,c,m,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ss(n,r)&&Gf(n,e,e.next,r)&&Sa(n,r)&&Sa(r,n)&&(t.push(n.i,e.i,r.i),Ea(e),Ea(e.next),e=i=r),e=e.next}while(e!==i);return Lr(e)}function kp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let l=Vf(a,o);a=Lr(a,a.next),l=Lr(l,l.next),ba(a,t,e,n,r,s,0),ba(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Gp(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=zf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Jp(c))}r.sort(Vp);for(let s=0;s<r.length;s++)e=Hp(r[s],e);return e}function Vp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Hp(i,t){let e=Wp(i,t);if(!e)return t;let n=Vf(e,i);return Lr(n,n.next),Lr(e,e.next)}function Wp(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Ss(i,e))return e;do{if(Ss(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kf(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);Sa(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Xp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Xp(i,t){return hn(i.prev,i,t.prev)<0&&hn(t.next,i,i.next)<0}function Yp(i,t,e,n){let r=i;do r.z===0&&(r.z=$c(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Zp(r)}function Zp(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kf(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Qs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&kf(i,t,e,n,r,s,a,o)}function Kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(Sa(i,t)&&Sa(t,i)&&qp(i,t)&&(hn(i.prev,i,t.prev)||hn(i,t.prev,t))||Ss(i,t)&&hn(i.prev,i,i.next)>0&&hn(t.prev,t,t.next)>0)}function hn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ss(i,t){return i.x===t.x&&i.y===t.y}function Gf(i,t,e,n){let r=To(hn(i,t,e)),s=To(hn(i,t,n)),a=To(hn(e,n,i)),o=To(hn(e,n,t));return!!(r!==s&&a!==o||r===0&&wo(i,e,t)||s===0&&wo(i,n,t)||a===0&&wo(e,i,n)||o===0&&wo(e,t,n))}function wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function To(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return hn(i.prev,i,i.next)<0?hn(i,t,i.next)>=0&&hn(i,i.prev,t)>=0:hn(i,t,i.prev)<0||hn(i,i.next,t)<0}function qp(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vf(i,t){let e=qc(i.i,i.x,i.y),n=qc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ku(i,t,e,n){let r=qc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var jc=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Gu(t),Vu(n,t);let a=t.length;e.forEach(Gu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Vu(n,e[l]);let o=jc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Es=class i extends Ke{constructor(t=new ui([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(r,3)),this.setAttribute("uv",new le(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qp,M,v=!1,E,y,_,x;if(g){M=g.getSpacedPoints(h),v=!0,m=!1;let P=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,P),y=new st,_=new st,x=new st}m||(f=0,u=0,p=0,S=0);let C=o.extractPoints(c),T=C.shape,R=C.holes;if(!Li.isClockWise(T)){T=T.reverse();for(let P=0,G=R.length;P<G;P++){let w=R[P];Li.isClockWise(w)&&(R[P]=w.reverse())}}function J(P){let w=10000000000000001e-36,z=P[0];for(let Q=1;Q<=P.length;Q++){let ut=Q%P.length,gt=P[ut],Tt=gt.x-z.x,Dt=gt.y-z.y,Lt=Tt*Tt+Dt*Dt,Z=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(z.x),Math.abs(z.y)),Me=w*Z*Z;if(Lt<=Me){P.splice(ut,1),Q--;continue}z=gt}}J(T),R.forEach(J);let F=R.length,D=T;for(let P=0;P<F;P++){let G=R[P];T=T.concat(G)}function H(P,G,w){return G||be("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(G,w)}let k=T.length;function L(P,G,w){let z,Q,ut,gt=P.x-G.x,Tt=P.y-G.y,Dt=w.x-P.x,Lt=w.y-P.y,Z=gt*gt+Tt*Tt,Me=gt*Lt-Tt*Dt;if(Math.abs(Me)>Number.EPSILON){let Ut=Math.sqrt(Z),fe=Math.sqrt(Dt*Dt+Lt*Lt),Bt=G.x-Tt/Ut,We=G.y+gt/Ut,ne=w.x-Lt/fe,ve=w.y+Dt/fe,X=((ne-Bt)*Lt-(ve-We)*Dt)/(gt*Lt-Tt*Dt);z=Bt+gt*X-P.x,Q=We+Tt*X-P.y;let N=z*z+Q*Q;if(N<=2)return new Pt(z,Q);ut=Math.sqrt(N/2)}else{let Ut=!1;gt>Number.EPSILON?Dt>Number.EPSILON&&(Ut=!0):gt<-Number.EPSILON?Dt<-Number.EPSILON&&(Ut=!0):Math.sign(Tt)===Math.sign(Lt)&&(Ut=!0),Ut?(z=-Tt,Q=gt,ut=Math.sqrt(Z)):(z=gt,Q=Tt,ut=Math.sqrt(Z/2))}return new Pt(z/ut,Q/ut)}let B=[];for(let P=0,G=D.length,w=G-1,z=P+1;P<G;P++,w++,z++)w===G&&(w=0),z===G&&(z=0),B[P]=L(D[P],D[w],D[z]);let tt=[],W,rt=B.concat();for(let P=0,G=F;P<G;P++){let w=R[P];W=[];for(let z=0,Q=w.length,ut=Q-1,gt=z+1;z<Q;z++,ut++,gt++)ut===Q&&(ut=0),gt===Q&&(gt=0),W[z]=L(w[z],w[ut],w[gt]);tt.push(W),rt=rt.concat(W)}let lt;if(f===0)lt=Li.triangulateShape(D,R);else{let P=[],G=[];for(let w=0;w<f;w++){let z=w/f,Q=u*Math.cos(z*Math.PI/2),ut=p*Math.sin(z*Math.PI/2)+S;for(let gt=0,Tt=D.length;gt<Tt;gt++){let Dt=H(D[gt],B[gt],ut);ct(Dt.x,Dt.y,-Q),z===0&&P.push(Dt)}for(let gt=0,Tt=F;gt<Tt;gt++){let Dt=R[gt];W=tt[gt];let Lt=[];for(let Z=0,Me=Dt.length;Z<Me;Z++){let Ut=H(Dt[Z],W[Z],ut);ct(Ut.x,Ut.y,-Q),z===0&&Lt.push(Ut)}z===0&&G.push(Lt)}}lt=Li.triangulateShape(P,G)}let V=lt.length,I=p+S;for(let P=0;P<k;P++){let G=m?H(T[P],rt[P],I):T[P];v?(_.copy(E.normals[0]).multiplyScalar(G.x),y.copy(E.binormals[0]).multiplyScalar(G.y),x.copy(M[0]).add(_).add(y),ct(x.x,x.y,x.z)):ct(G.x,G.y,0)}for(let P=1;P<=h;P++)for(let G=0;G<k;G++){let w=m?H(T[G],rt[G],I):T[G];v?(_.copy(E.normals[P]).multiplyScalar(w.x),y.copy(E.binormals[P]).multiplyScalar(w.y),x.copy(M[P]).add(_).add(y),ct(x.x,x.y,x.z)):ct(w.x,w.y,d/h*P)}for(let P=f-1;P>=0;P--){let G=P/f,w=u*Math.cos(G*Math.PI/2),z=p*Math.sin(G*Math.PI/2)+S;for(let Q=0,ut=D.length;Q<ut;Q++){let gt=H(D[Q],B[Q],z);ct(gt.x,gt.y,d+w)}for(let Q=0,ut=R.length;Q<ut;Q++){let gt=R[Q];W=tt[Q];for(let Tt=0,Dt=gt.length;Tt<Dt;Tt++){let Lt=H(gt[Tt],W[Tt],z);v?ct(Lt.x,Lt.y+M[h-1].y,M[h-1].x+w):ct(Lt.x,Lt.y,d+w)}}}Y(),et();function Y(){let P=r.length/3;if(m){let G=0,w=k*G;for(let z=0;z<V;z++){let Q=lt[z];ht(Q[2]+w,Q[1]+w,Q[0]+w)}G=h+f*2,w=k*G;for(let z=0;z<V;z++){let Q=lt[z];ht(Q[0]+w,Q[1]+w,Q[2]+w)}}else{for(let G=0;G<V;G++){let w=lt[G];ht(w[2],w[1],w[0])}for(let G=0;G<V;G++){let w=lt[G];ht(w[0]+k*h,w[1]+k*h,w[2]+k*h)}}n.addGroup(P,r.length/3-P,0)}function et(){let P=r.length/3,G=0;nt(D,G),G+=D.length;for(let w=0,z=R.length;w<z;w++){let Q=R[w];nt(Q,G),G+=Q.length}n.addGroup(P,r.length/3-P,1)}function nt(P,G){let w=P.length;for(;--w>=0;){let z=w,Q=w-1;Q<0&&(Q=P.length-1);for(let ut=0,gt=h+f*2;ut<gt;ut++){let Tt=k*ut,Dt=k*(ut+1),Lt=G+z+Tt,Z=G+Q+Tt,Me=G+Q+Dt,Ut=G+z+Dt;dt(Lt,Z,Me,Ut)}}}function ct(P,G,w){l.push(P),l.push(G),l.push(w)}function ht(P,G,w){vt(P),vt(G),vt(w);let z=r.length/3,Q=b.generateTopUV(n,r,z-3,z-2,z-1);j(Q[0]),j(Q[1]),j(Q[2])}function dt(P,G,w,z){vt(P),vt(G),vt(z),vt(G),vt(w),vt(z);let Q=r.length/3,ut=b.generateSideWallUV(n,r,Q-6,Q-3,Q-2,Q-1);j(ut[0]),j(ut[1]),j(ut[3]),j(ut[1]),j(ut[2]),j(ut[3])}function vt(P){r.push(l[P*3+0]),r.push(l[P*3+1]),r.push(l[P*3+2])}function j(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Kc[r.type]().fromJSON(r)),new i(n,t.options)}},Qp={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Pt(s,a),new Pt(o,l),new Pt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],m=t[r*3],u=t[r*3+1],p=t[r*3+2],S=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pt(a,1-l),new Pt(c,1-d),new Pt(m,1-p),new Pt(S,1-g)]:[new Pt(o,1-l),new Pt(h,1-d),new Pt(u,1-p),new Pt(f,1-g)]}};function tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wa=class i extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ta=class i extends Ke{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ne(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new st,m=new Pt,u=new st,p=new st,S=new st,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,p.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(p)}for(let b=0;b<=e;b++){let M=n+b*h*r,v=Math.sin(M),E=Math.cos(M);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*v,d.y=t[y].y,d.z=t[y].x*E,a.push(d.x,d.y,d.z),m.x=b/e,m.y=y/(t.length-1),o.push(m.x,m.y);let _=l[3*y+0]*v,x=l[3*y+1],C=l[3*y+0]*E;c.push(_,x,C)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let v=M+b*t.length,E=v,y=v+t.length,_=v+t.length+1,x=v+1;s.push(E,y,x),s.push(_,x,y)}this.setIndex(s),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class i extends Ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=t/o,m=e/l,u=[],p=[],S=[],f=[];for(let g=0;g<h;g++){let b=g*m-a;for(let M=0;M<c;M++){let v=M*d-s;p.push(v,-b,0),S.push(0,0,1),f.push(M/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,v=b+c*(g+1),E=b+1+c*(g+1),y=b+1+c*g;u.push(M,v,y),u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(S,3)),this.setAttribute("uv",new le(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dr=class i extends Ke{constructor(t=new ui([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(s,3)),this.setAttribute("uv",new le(a,2));function c(h){let d=r.length/3,m=h.extractPoints(e),u=m.shape,p=m.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=p.length;f<g;f++){let b=p[f];Li.isClockWise(b)===!0&&(p[f]=b.reverse())}let S=Li.triangulateShape(u,p);for(let f=0,g=p.length;f<g;f++){let b=p[f];u=u.concat(b)}for(let f=0,g=u.length;f<g;f++){let b=u[f];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let f=0,g=S.length;f<g;f++){let b=S[f],M=b[0]+d,v=b[1]+d,E=b[2]+d;n.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return em(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Hu(r))r.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Hu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let r in n)t[r]=n[r]}return t}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var Hf={clone:kr,merge:Wn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new st().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ln().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Re().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pr=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tl=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends mr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:s=t,o=2*e-n;break;case Jc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=t,l=2*n-e;break;case Jc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,p=(n-e)/(r-e),S=p*p,f=S*p,g=-m*f+2*m*S-m*p,b=(1+m)*f+(-1.5-2*m)*S+(-.5+m)*p+1,M=(-1-u)*f+(1.5+u)*S+.5*p,v=u*f-u*S;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+b*a[c+E]+M*a[l+E]+v*a[d+E];return s}},il=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),d=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*d+a[l+m]*h;return s}},rl=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},sl=class extends mr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(r-e),S=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*S+a[l+f]*p;return s}let m=o*2,u=t-1;for(let p=0;p!==o;++p){let S=a[c+p],f=a[l+p],g=u*m+p*2,b=d[g],M=d[g+1],v=t*m+p*2,E=h[v],y=h[v+1],_=am(n,e,b,E,r);s[p]=Wf(_,S,M,y,f)}return s}};function Wf(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function sm(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function am(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Wf(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=sm(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var fi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ao(t.settings)&&(n.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ye("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ao(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ao(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){be("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Jd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){be("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Io,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*n,m=d-n,u=d+n;for(let p=0;p!==n;++p){let S=e[d+p];if(S!==e[m+p]||S!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ao(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ko;var gr=class extends fi{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=sa;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};al.prototype.ValueTypeName="color";var ol=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};ol.prototype.ValueTypeName="number";var ll=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ra=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends fi{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=sa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new hl,ul=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wc=new je,Yu=new st,Zu=new st,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ro=new st,Co=new oi,Pi=new st,Pa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ro,Co,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ro,Co,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new st,Ju=new Pt,Ku=new Pt,Vn=class extends Pa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,Ku),e.subVectors(Ku,Ju)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qc=class extends Ia{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends ws{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Da=class extends Pa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},th=class extends Ia{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var hs=-90,us=1,As=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vn(hs,us,t,e);r.layers=this.layers,this.add(r);let s=new Vn(hs,us,t,e);s.layers=this.layers,this.add(s);let a=new Vn(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new Vn(hs,us,t,e);o.layers=this.layers,this.add(o);let l=new Vn(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new Vn(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,m,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dh="\\[\\]\\.:\\/",om=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",lm="[^"+Dh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",Nh),hm=/(WCOD+)?/.source.replace("WCOD",lm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),dm=new RegExp("^"+cm+hm+um+fm+"$"),pm=["material","materials","bones","map"],eh=class{constructor(t,e,n){let r=n||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},an=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);pm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;be("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=eh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var $u=new je,Dr=class{constructor(t,e,n=0,r=1/0){this.ray=new Ki(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,n=[]){return nh(t,this,n,e),n.sort(qu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)nh(t[r],this,n,e);return n.sort(qu),n}};function qu(i,t){return i.distance-t.distance}function nh(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)nh(s[a],t,e,!0)}}var Rs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ih=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Na=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uh(i,t,e,n){let r=mm(n);switch(e){case Mh:return i*t;case yl:return i*t/r.components*r.byteLength;case Ml:return i*t/r.components*r.byteLength;case xr:return i*t*2/r.components*r.byteLength;case bl:return i*t*2/r.components*r.byteLength;case bh:return i*t*3/r.components*r.byteLength;case Ri:return i*t*4/r.components*r.byteLength;case Sl:return i*t*4/r.components*r.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case El:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ga:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mm(i){switch(i){case $n:case _h:return{byteLength:1,components:1};case Ls:case vh:case Ai:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case Ti:case _l:case yi:return{byteLength:4,components:1};case xh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dd(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function bm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let m=0;for(let u=1;u<d.length;u++){let p=d[m],S=d[u];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++m,d[m]=S)}d.length=m+1;for(let u=0,p=d.length;u<p;u++){let S=d[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Sm,alphahash_pars_fragment:Em,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:$m,emissivemap_pars_fragment:qm,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:r0,fog_vertex:s0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:x0,lights_physical_pars_fragment:y0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:k0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:$0,packing:q0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:sg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:Mg,background_vert:bg,background_frag:Sg,backgroundCube_vert:Eg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Ig,distance_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:kg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:Yg,meshphysical_frag:Zg,meshtoon_vert:Jg,meshtoon_frag:Kg,points_vert:$g,points_frag:qg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:t1,sprite_frag:e1},te={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Oi={basic:{uniforms:Wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Wn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Wn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Wn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new he(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Wn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Wn([te.points,te.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Wn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Wn([te.common,te.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Wn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Wn([te.sprite,te.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Wn([te.common,te.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Wn([te.lights,te.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Oi.physical={uniforms:Wn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var tc={r:0,b:0,g:0},n1=new je,pd=new Re;pd.set(-1,0,0,0,1,0,0,0,1);function i1(i,t,e,n,r,s){let a=new he(0),o=r===!0?0:1,l,c,h=null,d=0,m=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(b){let M=!1,v=u(b);v===null?f(a,o):v&&v.isColor&&(f(v,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new Te(new Pn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:kr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=He.getTransfer(v.colorSpace)!==Je,(h!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Te(new Ln(2,2),new Ni({name:"BackgroundMaterial",uniforms:kr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=He.getTransfer(v.colorSpace)!==Je,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(tc,Lh(i)),e.buffers.color.setClear(tc.r,tc.g,tc.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:p,addToRenderList:S,dispose:g}}function r1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(R,U,J,F,D){let H=!1,k=d(R,F,J,U);s!==k&&(s=k,c(s.object)),H=u(R,F,J,D),H&&p(R,F,J,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(R,U,J,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,U,J,F){let D=F.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let k=R.isInstancedMesh===!0?R.id:0,L=H[k];L===void 0&&(L={},H[k]=L);let B=L[J.id];B===void 0&&(B={},L[J.id]=B);let tt=B[D];return tt===void 0&&(tt=m(l()),B[D]=tt),tt}function m(R){let U=[],J=[],F=[];for(let D=0;D<e;D++)U[D]=0,J[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:F,object:R,attributes:{},index:null}}function u(R,U,J,F){let D=s.attributes,H=U.attributes,k=0,L=J.getAttributes();for(let B in L)if(L[B].location>=0){let W=D[B],rt=H[B];if(rt===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),W===void 0||W.attribute!==rt||rt&&W.data!==rt.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function p(R,U,J,F){let D={},H=U.attributes,k=0,L=J.getAttributes();for(let B in L)if(L[B].location>=0){let W=H[B];W===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));let rt={};rt.attribute=W,W&&W.data&&(rt.data=W.data),D[B]=rt,k++}s.attributes=D,s.attributesNum=k,s.index=F}function S(){let R=s.newAttributes;for(let U=0,J=R.length;U<J;U++)R[U]=0}function f(R){g(R,0)}function g(R,U){let J=s.newAttributes,F=s.enabledAttributes,D=s.attributeDivisors;J[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),D[R]!==U&&(i.vertexAttribDivisor(R,U),D[R]=U)}function b(){let R=s.newAttributes,U=s.enabledAttributes;for(let J=0,F=U.length;J<F;J++)U[J]!==R[J]&&(i.disableVertexAttribArray(J),U[J]=0)}function M(R,U,J,F,D,H,k){k===!0?i.vertexAttribIPointer(R,U,J,D,H):i.vertexAttribPointer(R,U,J,F,D,H)}function v(R,U,J,F){S();let D=F.attributes,H=J.getAttributes(),k=U.defaultAttributeValues;for(let L in H){let B=H[L];if(B.location>=0){let tt=D[L];if(tt===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){let W=tt.normalized,rt=tt.itemSize,lt=t.get(tt);if(lt===void 0)continue;let V=lt.buffer,I=lt.type,Y=lt.bytesPerElement,et=I===i.INT||I===i.UNSIGNED_INT||tt.gpuType===_l;if(tt.isInterleavedBufferAttribute){let nt=tt.data,ct=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,ht=tt.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt,nt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<B.locationSize;dt++)f(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let dt=0;dt<B.locationSize;dt++)M(B.location+dt,rt/B.locationSize,I,W,ct*Y,(ht+rt/B.locationSize*dt)*Y,et)}else{if(tt.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let nt=0;nt<B.locationSize;nt++)f(B.location+nt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let nt=0;nt<B.locationSize;nt++)M(B.location+nt,rt/B.locationSize,I,W,rt*Y,rt/B.locationSize*nt*Y,et)}}else if(k!==void 0){let W=k[L];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}b()}function E(){C();for(let R in n){let U=n[R];for(let J in U){let F=U[J];for(let D in F){let H=F[D];for(let k in H)h(H[k].object),delete H[k];delete F[D]}}delete n[R]}}function y(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let J in U){let F=U[J];for(let D in F){let H=F[D];for(let k in H)h(H[k].object),delete H[k];delete F[D]}}delete n[R.id]}function _(R){for(let U in n){let J=n[U];for(let F in J){let D=J[F];if(D[R.id]===void 0)continue;let H=D[R.id];for(let k in H)h(H[k].object),delete H[k];delete D[R.id]}}}function x(R){for(let U in n){let J=n[U],F=R.isInstancedMesh===!0?R.id:0,D=J[F];if(D!==void 0){for(let H in D){let k=D[H];for(let L in k)h(k[L].object),delete k[L];delete D[H]}delete J[F],Object.keys(J).length===0&&delete n[U]}}}function C(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function s1(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function a1(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==yi&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function o1(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Xn,o=new Re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let u=d.length!==0||m||n!==0||r;return r=m,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){e=h(d,m,0)},this.setState=function(d,m,u){let p=d.clippingPlanes,S=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,M=b*4,v=g.clippingState||null;l.value=v,v=h(p,m,M,u);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,m,u,p){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,p!==!0||f===null){let g=u+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,v=u;M!==S;++M,v+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Ya=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new pa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Ur});s.uniforms.tEquirect.value=e;let a=new Te(r,s),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Yn),new As(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Yf=256,l1=3,c1=20,md=256,gd=16,h1=3,u1=new st,f1=new he,Ns=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new Te(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=u1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(f1));let f=new As(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,Ch(t))}_fromTexture(t,e){t.mapping===Or||t.mapping===Ps?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zf(t,!1,!1),n=Math.log2(t)-l1;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Or||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d1(),this._integrationMaterial=p1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-h1)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Zf(i,t,e){return new Ya(i,{minFilter:Qi,generateMipmaps:t,type:Ai,colorSpace:aa,depthBuffer:e})}function Za(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:e,side:Bn,blending:Ur,depthTest:!1,depthWrite:!1})}function d1(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function p1(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function m1(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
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
	`)}function Jf(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g1(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===pl||u===ml)if(t.has(m)){let p=t.get(m).texture;return o(p,m.mapping)}else{let p=m.image;if(p&&p.height>0){let S=new Ya(p.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,p=u===pl||u===ml,S=u===Or||u===Ps;if(p||S){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Ns(i)),f=p?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let b=m.image;return p&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Ns(i)),f=p?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===pl?m.mapping=Or:u===ml&&(m.mapping=Ps),m}function l(m){let u=0,p=6;for(let S=0;S<p;S++)m[S]!==void 0&&u++;return u===p}function c(m){let u=m.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function _1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ta("WebGLRenderer: "+n+" extension not supported."),r}}}function v1(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let S=s.get(p);S&&(t.remove(S),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function d(p){let S=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,M=f.count>=65535?fa:ua,v=new M(Math.ceil(b/3)*6,1),E=v.array;if(S!==null){let _=S.array;g=S.version;for(let x=0,C=0;x<b;x+=3){let T=_[x+0],R=_[x+1],U=_[x+2];E[C++]=T,E[C++]=R,E[C++]=R,E[C++]=U,E[C++]=U,E[C++]=T}}else{g=f.version;for(let _=0,x=0;_<b;_+=3){let C=_+0,T=_+1,R=_+2;E[x++]=C,E[x++]=T,E[x++]=T,E[x++]=R,E[x++]=R,E[x++]=C}}v.version=g;let y=s.get(p);y&&t.remove(y),s.set(p,v)}function m(p){let S=s.get(p);if(S){let f=p.index;f!==null&&S.version<f.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let S=r[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function x1(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),e.update(m,n,1)}function c(d,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,d*a,u),e.update(m,n,u))}function h(d,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,u);let S=0;for(let f=0;f<u;f++)S+=m[f];e.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function y1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:be("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function M1(i,t,e){let n=new WeakMap,r=new ln;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*d),_=new ca(y,v,E,d);_.type=yi,_.needsUpdate=!0;let x=M*4;for(let T=0;T<d;T++){let R=f[T],U=g[T],J=b[T],F=v*E*4*T;for(let D=0;D<R.count;D++){let H=D*x;u===!0&&(r.fromBufferAttribute(R,D),y[F+H+0]=r.x,y[F+H+1]=r.y,y[F+H+2]=r.z,y[F+H+3]=0),p===!0&&(r.fromBufferAttribute(U,D),y[F+H+4]=r.x,y[F+H+5]=r.y,y[F+H+6]=r.z,y[F+H+7]=0),S===!0&&(r.fromBufferAttribute(J,D),y[F+H+8]=r.x,y[F+H+9]=r.y,y[F+H+10]=r.z,y[F+H+11]=J.itemSize===4?r.w:1)}}m={count:d,texture:_,size:new Pt(v,E)},n.set(o,m),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function b1(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,m=t.get(c,d);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var S1={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[Ua]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function E1(i,t,e,n,r,s){let a=new li(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Te(h,d),u=new Da(-1,1,1,-1,0,1),p=null,S=null,f=!1,g,b=null,M=[],v=!1;this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let _=0;_<M.length;_++){let x=M[_];x.setSize&&x.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,_=a.height;M.length>0&&o===null&&(o=new li(y,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new li(y,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&M.some(C=>C.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new $i(y,_),s===!0&&(c.format=tr,c.type=Br)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let C=0;C<M.length;C++){let T=M[C];T.setSize&&T.setSize(y,_),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,y){if(f||E.toneMapping===Ui&&M.length===0)return!1;if(b=y,y!==null){let _=y.width,x=y.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=g,f=!0;let _=a,x=o;for(let C=0;C<M.length;C++){let T=M[C];T.enabled!==!1&&(T.render(E,x,_,y),T.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(p!==E.outputColorSpace||S!==E.toneMapping){p=E.outputColorSpace,S=E.toneMapping,d.defines={},He.getTransfer(p)===Je&&(d.defines.SRGB_TRANSFER="");let C=S1[S];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(m,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var _d=new Zn,vd=new $i(1,1),xd=new ga(1),yd=new ca,Md=new Ho,bd=new pa,$f=[],qf=[],jf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);function Us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=$f[r];if(s===void 0&&(s=new Float32Array(r),$f[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),An(e,n)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),An(e,n)}}function P1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),An(e,n)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function F1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function rc(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function k1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=rc(vd):s=_d,e.setTexture2D(t||s,r)}function G1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Md,r)}function V1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=rc(xd):s=bd,e.setTextureCube(t||s,r)}function H1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||yd,r)}function W1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}function X1(i,t){i.uniform1fv(this.addr,t)}function Y1(i,t){let e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function Z1(i,t){let e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function J1(i,t){let e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function K1(i,t){let e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $1(i,t){let e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q1(i,t){let e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j1(i,t){i.uniform1iv(this.addr,t)}function Q1(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function r_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function a_(i,t,e){let n=this.cache,r=t.length,s=ic(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(vd):a=_d;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function o_(i,t,e){let n=this.cache,r=t.length,s=ic(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Md,s[a])}function l_(i,t,e){let n=this.cache,r=t.length,s=ic(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(xd):a=bd;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function c_(i,t,e){let n=this.cache,r=t.length,s=ic(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||yd,s[a])}function h_(i){switch(i){case 5126:return X1;case 35664:return Y1;case 35665:return Z1;case 35666:return J1;case 35674:return K1;case 35675:return $1;case 35676:return q1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return r_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W1(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,r=n.length;for(Fh.lastIndex=0;;){let s=Fh.exec(n),a=Fh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ed(e,c===void 0?new Bh(o,i,t):new zh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),ed(e,d)),e=d}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var id=new Re;function m_(i){He._getMatrix(id,He.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(He.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+p_(i.getShaderSource(t),o)}else return s}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[hh]:"Linear",[uh]:"Reinhard",[fh]:"Cineon",[Ua]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[dh]:"Custom"};function v_(i,t){let e=__[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new st;function x_(){He.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xa(i){return i!==""}function sd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(S_,E_)}function E_(i,t){let e=Fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(w_,T_)}function T_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var A_={[Nr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function R_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Ps]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[dl]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=I_(e),d=L_(e),m=y_(e),u=M_(s),p=r.createProgram(),S,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xa).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xa).join(`
`),f.length>0&&(f+=`
`)):(S=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),f=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Fe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),a=Gh(a),a=sd(a,e),a=ad(a,e),o=Gh(o),o=sd(o,e),o=ad(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+S+a,M=g+f+o,v=nd(r,r.VERTEX_SHADER,b),E=nd(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,E),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(T){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(p)||"",U=r.getShaderInfoLog(v)||"",J=r.getShaderInfoLog(E)||"",F=R.trim(),D=U.trim(),H=J.trim(),k=!0,L=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,v,E);else{let B=rd(r,v,"vertex"),tt=rd(r,E,"fragment");be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+B+`
`+tt)}else F!==""?ye("WebGLProgram: Program Info Log:",F):(D===""||H==="")&&(L=!1);L&&(T.diagnostics={runnable:k,programLog:F,vertexShader:{log:D,prefix:S},fragmentShader:{log:H,prefix:f}})}r.deleteShader(v),r.deleteShader(E),_=new Ds(r,p),x=b_(r,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,f_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var N_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hh(t),e.set(t,n)),n}},Hh=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(i){return i===xr||i===Ga||i===Va}function F_(i,t,e,n,r,s){let a=new xs,o=new Vh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,C,T,R,U){let J=T.fog,F=R.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||D,H),L=m[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&ye("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=tt!==void 0?tt.length:0,rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let lt,V,I,Y;if(L){let jt=Oi[L];lt=jt.vertexShader,V=jt.fragmentShader}else{lt=_.vertexShader,V=_.fragmentShader;let jt=o.getVertexShaderStage(_),Xe=o.getFragmentShaderStage(_);o.update(_,jt,Xe),I=jt.id,Y=Xe.id}let et=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ct=R.isInstancedMesh===!0,ht=R.isBatchedMesh===!0,dt=!!_.map,vt=!!_.matcap,j=!!k,P=j&&k.isPMREMTexture===!0,G=!!_.aoMap,w=!!_.lightMap,z=!!_.bumpMap&&_.wireframe===!1,Q=!!_.normalMap,ut=!!_.displacementMap,gt=!!_.emissiveMap,Tt=!!_.metalnessMap,Dt=!!_.roughnessMap,Lt=_.anisotropy>0,Z=_.clearcoat>0,Me=_.diffuseRoughness>0,Ut=_.dispersion>0,fe=_.retroreflectivity>0,Bt=_.iridescence>0,We=_.sheen>0,ne=_.transmission>0,ve=Lt&&!!_.anisotropyMap,X=Z&&!!_.clearcoatMap,N=Z&&!!_.clearcoatNormalMap,pt=Z&&!!_.clearcoatRoughnessMap,Nt=Me&&!!_.diffuseRoughnessMap,Rt=Bt&&!!_.iridescenceMap,Zt=Bt&&!!_.iridescenceThicknessMap,Jt=We&&!!_.sheenColorMap,bt=We&&!!_.sheenRoughnessMap,St=!!_.specularMap,Vt=!!_.specularColorMap,it=!!_.specularIntensityMap,At=ne&&!!_.transmissionMap,xt=ne&&!!_.thicknessMap,Wt=!!_.gradientMap,zt=!!_.alphaMap,Xt=_.alphaTest>0,ue=!!_.alphaHash,Se=!!_.extensions,Ft=Ui;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let de=P?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ae={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:V,defines:_.defines,customVertexShaderID:I,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ht,batchingColor:ht&&R._colorsTexture!==null,instancing:ct,instancingColor:ct&&R.instanceColor!==null,instancingMorph:ct&&R.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:vt,envMap:j,envMapMode:j&&k.mapping,envMapPMREM:P,envMapMaxLod:P?de.length-1:null,envMapSize:P?de[0].width:null,aoMap:G,lightMap:w,bumpMap:z,normalMap:Q,displacementMap:ut,emissiveMap:gt,normalMapObjectSpace:Q&&_.normalMapType===Ef,normalMapTangentSpace:Q&&_.normalMapType===Ha,packedNormalMap:Q&&_.normalMapType===Ha&&U_(_.normalMap.format),metalnessMap:Tt,roughnessMap:Dt,anisotropy:Lt,anisotropyMap:ve,clearcoat:Z,clearcoatMap:X,clearcoatNormalMap:N,clearcoatRoughnessMap:pt,diffuseRoughness:Me,diffuseRoughnessMap:Nt,dispersion:Ut,retroreflection:fe,iridescence:Bt,iridescenceMap:Rt,iridescenceThicknessMap:Zt,sheen:We,sheenColorMap:Jt,sheenRoughnessMap:bt,specularMap:St,specularColorMap:Vt,specularIntensityMap:it,transmission:ne,transmissionMap:At,thicknessMap:xt,gradientMap:Wt,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:zt,alphaTest:Xt,alphaHash:ue,combine:_.combine,mapUv:dt&&u(_.map.channel),aoMapUv:G&&u(_.aoMap.channel),lightMapUv:w&&u(_.lightMap.channel),bumpMapUv:z&&u(_.bumpMap.channel),normalMapUv:Q&&u(_.normalMap.channel),displacementMapUv:ut&&u(_.displacementMap.channel),emissiveMapUv:gt&&u(_.emissiveMap.channel),metalnessMapUv:Tt&&u(_.metalnessMap.channel),roughnessMapUv:Dt&&u(_.roughnessMap.channel),anisotropyMapUv:ve&&u(_.anisotropyMap.channel),clearcoatMapUv:X&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:N&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&u(_.sheenRoughnessMap.channel),specularMapUv:St&&u(_.specularMap.channel),specularColorMapUv:Vt&&u(_.specularColorMap.channel),specularIntensityMapUv:it&&u(_.specularIntensityMap.channel),transmissionMapUv:At&&u(_.transmissionMap.channel),thicknessMapUv:xt&&u(_.thicknessMap.channel),alphaMapUv:zt&&u(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Q||Lt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(dt||zt),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&Q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:rt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:U.filter(jt=>jt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_e,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)x.push(C),x.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(f(x,_),g(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let x=m[_.type],C;if(x){let T=Oi[x];C=Hf.clone(T.uniforms)}else C=_.uniforms;return C}function M(_,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new D_(i,x,_,r),c.push(C),h.set(x,C)),C}function v(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function O_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function B_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,p,S,f,g){let b=i[t];return b===void 0?(b={id:m.id,object:m,geometry:u,material:p,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:f,group:g},i[t]=b):(b.id=m.id,b.object=m,b.geometry=u,b.material=p,b.materialVariant=a(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=f,b.group=g),t++,b}function l(m,u,p,S,f,g,b){b.reversedDepth===!0&&(f=-f);let M=o(m,u,p,S,f,g);p.transmission>0?n.push(M):p.transparent===!0?r.push(M):e.push(M)}function c(m,u,p,S,f,g){let b=o(m,u,p,S,f,g);p.transmission>0?n.unshift(b):p.transparent===!0?r.unshift(b):e.unshift(b)}function h(m,u){e.length>1&&e.sort(m||B_),n.length>1&&n.sort(u||cd),r.length>1&&r.sort(u||cd)}function d(){for(let m=t,u=i.length;m<u;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function z_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new hd,i.set(n,[a])):r>=s.length?(a=new hd,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new he};break;case"SpotLight":e={position:new st,direction:new st,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new k_,e=G_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new st);let r=new st,s=new je,a=new je;function o(c){let h=0,d=0,m=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,p=0,S=0,f=0,g=0,b=0,M=0,v=0,E=0,y=0,_=0,x=0,C=0,T=0;c.sort(H_);for(let U=0,J=c.length;U<J;U++){let F=c[U],D=F.color,H=F.intensity,k=F.distance,L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===xr?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=D.r*H,d+=D.g*H,m+=D.b*H;else if(F.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(F.sh.coefficients[B],H);T++}else if(F.isSunLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let tt=F.shadow,W=e.get(F);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=L;let rt=tt.getViewportCount();for(let lt=0;lt<rt;lt++)n.sunShadowMatrix[S+lt]=tt.getMatrix(lt),n.sunShadowCascade[S+lt]=tt._cascadeData[lt];S+=rt,p++}n.sun[u]=B,u++}else if(F.isDirectionalLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let tt=F.shadow,W=e.get(F);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=F.shadow.matrix,E++}n.directional[f]=B,f++}else if(F.isSpotLight){let B=t.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(D).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,n.spot[b]=B;let tt=F.shadow;if(F.map&&(n.spotLightMap[x]=F.map,x++,tt.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[b]=tt.matrix,F.castShadow){let W=e.get(F);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=L,_++}b++}else if(F.isRectAreaLight){let B=t.get(F);B.color.copy(D).multiplyScalar(H),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=B,M++}else if(F.isPointLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){let tt=F.shadow,W=e.get(F);W.shadowIntensity=tt.intensity,W.shadowBias=tt.bias,W.shadowNormalBias=tt.normalBias,W.shadowRadius=tt.radius,W.shadowMapSize=tt.mapSize,W.shadowCameraNear=tt.camera.near,W.shadowCameraFar=tt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=F.shadow.matrix,y++}n.point[g]=B,g++}else if(F.isHemisphereLight){let B=t.get(F);B.skyColor.copy(F.color).multiplyScalar(H),B.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=m;let R=n.hash;(R.sunLength!==u||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==x||R.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=f,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,R.sunLength=u,R.directionalLength=f,R.pointLength=g,R.spotLength=b,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=x,R.numLightProbes=T,n.version=V_++)}function l(c,h){let d=0,m=0,u=0,p=0,S=0,f=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let v=c[b];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function ud(i){let t=new W_(i),e=[],n=[],r=[];function s(d){h.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),r.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new ud(i),t.set(r,[o])):s>=a.length?(o=new ud(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`,J_=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],K_=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],fd=new je,Wa=new st,Oh=new st;function $_(i,t,e){let n=new ur,r=new Pt,s=new Pt,a=new ln,o=new tl,l=new el,c={},h=e.maxTextureSize,d={[vr]:Bn,[Bn]:vr,[_e]:_e},m=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Te(p,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let g=this.type;this.render=function(y,_,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===tf&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ur),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let J=g!==this.type;J&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(D=>D.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,D=y.length;F<D;F++){let H=y[F],k=H.shadow;if(k===void 0){ye("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let L=k.getFrameExtents();r.multiply(L),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/L.x),r.x=s.x*L.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/L.y),r.y=s.y*L.y,k.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||J===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Cs){if(H.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new li(r.x,r.y,{format:xr,type:Ai,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new $i(r.x,r.y,yi),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}else H.isPointLight?(k.map=new Ya(r.x),k.map.depthTexture=new ga(r.x,Ti)):(k.map=new li(r.x,r.y),k.map.depthTexture=new $i(r.x,r.y,Ti)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===Nr?(k.map.depthTexture.compareFunction=B?Eh:Sh,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,x);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let rt=0;rt<tt;rt++){let lt=k.getCamera(rt);if(H.isPointLight){let V=k.camera,I=k.matrix,Y=H.distance||V.far;Y!==V.far&&(V.far=Y,V.updateProjectionMatrix()),Wa.setFromMatrixPosition(H.matrixWorld),V.position.copy(Wa),Oh.copy(V.position),Oh.add(J_[rt]),V.up.copy(K_[rt]),V.lookAt(Oh),V.updateMatrixWorld(),I.makeTranslation(-Wa.x,-Wa.y,-Wa.z),fd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(fd,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(k.map),i.clear());let V=k.getViewport(rt);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),U.viewport(a)}n=k.getFrustum(rt),v(_,x,lt,H,W,this.type)}k.isPointLightShadow!==!0&&this.type===Cs&&b(k,x),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,T,R)};function b(y,_){let x=t.update(S);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new li(r.x,r.y,{format:xr,type:Ai}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,x,m,S,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,x,u,S,null)}function M(y,_,x,C){let T=null,R=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)T=R;else if(T=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=T.uuid,J=_.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let D=F[J];D===void 0&&(D=T.clone(),F[J]=D,_.addEventListener("dispose",E)),T=D}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Cs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=x}return T}function v(y,_,x,C,T,R){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Cs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let F=t.update(y),D=y.material;if(Array.isArray(D)){let H=F.groups;for(let k=0,L=H.length;k<L;k++){let B=H[k],tt=D[B.materialIndex];if(tt&&tt.visible){let W=M(y,tt,C,R);y.onBeforeShadow(i,y,_,x,F,W,B),i.renderBufferDirect(x,null,F,W,y,B),y.onAfterShadow(i,y,_,x,F,W,B)}}}else if(D.visible){let H=M(y,D,C,R);y.onBeforeShadow(i,y,_,x,F,H,null),i.renderBufferDirect(x,null,F,H,y,null),y.onAfterShadow(i,y,_,x,F,H,null)}}let J=y.children;for(let F=0,D=J.length;F<D;F++)v(J[F],_,x,C,T,R)}function E(y){y.target.removeEventListener("dispose",E);for(let x in c){let C=c[x],T=y.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function q_(i,t){function e(){let it=!1,At=new ln,xt=null,Wt=new ln(0,0,0,0);return{setMask:function(zt){xt!==zt&&!it&&(i.colorMask(zt,zt,zt,zt),xt=zt)},setLocked:function(zt){it=zt},setClear:function(zt,Xt,ue,Se,Ft){Ft===!0&&(zt*=Se,Xt*=Se,ue*=Se),At.set(zt,Xt,ue,Se),Wt.equals(At)===!1&&(i.clearColor(zt,Xt,ue,Se),Wt.copy(At))},reset:function(){it=!1,xt=null,Wt.set(-1,0,0,0)}}}function n(){let it=!1,At=!1,xt=null,Wt=null,zt=null;return{setReversed:function(Xt){if(At!==Xt){let ue=t.get("EXT_clip_control");Xt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),At=Xt;let Se=zt;zt=null,this.setClear(Se)}},getReversed:function(){return At},setTest:function(Xt){Xt?nt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Xt){xt!==Xt&&!it&&(i.depthMask(Xt),xt=Xt)},setFunc:function(Xt){if(At&&(Xt=Uf[Xt]),Wt!==Xt){switch(Xt){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=Xt}},setLocked:function(Xt){it=Xt},setClear:function(Xt){zt!==Xt&&(zt=Xt,At&&(Xt=1-Xt),i.clearDepth(Xt))},reset:function(){it=!1,xt=null,Wt=null,zt=null,At=!1}}}function r(){let it=!1,At=null,xt=null,Wt=null,zt=null,Xt=null,ue=null,Se=null,Ft=null;return{setTest:function(de){it||(de?nt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(de){At!==de&&!it&&(i.stencilMask(de),At=de)},setFunc:function(de,Ae,jt){(xt!==de||Wt!==Ae||zt!==jt)&&(i.stencilFunc(de,Ae,jt),xt=de,Wt=Ae,zt=jt)},setOp:function(de,Ae,jt){(Xt!==de||ue!==Ae||Se!==jt)&&(i.stencilOp(de,Ae,jt),Xt=de,ue=Ae,Se=jt)},setLocked:function(de){it=de},setClear:function(de){Ft!==de&&(i.clearStencil(de),Ft=de)},reset:function(){it=!1,At=null,xt=null,Wt=null,zt=null,Xt=null,ue=null,Se=null,Ft=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},d={},m={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new he(0,0,0),C=0,T=!1,R=null,U=null,J=null,F=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,L=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=L>=1):B.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=L>=2);let tt=null,W={},rt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),V=new ln().fromArray(rt),I=new ln().fromArray(lt);function Y(it,At,xt,Wt){let zt=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(it,Xt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<xt;ue++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(At+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Xt}let et={};et[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(ds),z(!1),Q(rh),nt(i.CULL_FACE),G(Ur);function nt(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ct(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function ht(it,At){return m[it]!==At?(i.bindFramebuffer(it,At),m[it]=At,it===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=At),it===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=At),!0):!1}function dt(it,At){let xt=p,Wt=!1;if(it){xt=u.get(At),xt===void 0&&(xt=[],u.set(At,xt));let zt=it.textures;if(xt.length!==zt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,ue=zt.length;Xt<ue;Xt++)xt[Xt]=i.COLOR_ATTACHMENT0+Xt;xt.length=zt.length,Wt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(xt)}function vt(it){return S!==it?(i.useProgram(it),S=it,!0):!1}let j={[Fr]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};j[sf]=i.MIN,j[af]=i.MAX;let P={[of]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function G(it,At,xt,Wt,zt,Xt,ue,Se,Ft,de){if(it===Ur){f===!0&&(ct(i.BLEND),f=!1);return}if(f===!1&&(nt(i.BLEND),f=!0),it!==ef){if(it!==g||de!==T){if((b!==Fr||E!==Fr)&&(i.blendEquation(i.FUNC_ADD),b=Fr,E=Fr),de)switch(it){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFunc(i.ONE,i.ONE);break;case ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",it);break}else switch(it){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ah:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",it);break}M=null,v=null,y=null,_=null,x.set(0,0,0),C=0,g=it,T=de}return}zt=zt||At,Xt=Xt||xt,ue=ue||Wt,(At!==b||zt!==E)&&(i.blendEquationSeparate(j[At],j[zt]),b=At,E=zt),(xt!==M||Wt!==v||Xt!==y||ue!==_)&&(i.blendFuncSeparate(P[xt],P[Wt],P[Xt],P[ue]),M=xt,v=Wt,y=Xt,_=ue),(Se.equals(x)===!1||Ft!==C)&&(i.blendColor(Se.r,Se.g,Se.b,Ft),x.copy(Se),C=Ft),g=it,T=!1}function w(it,At){it.side===_e?ct(i.CULL_FACE):nt(i.CULL_FACE);let xt=it.side===Bn;At&&(xt=!xt),z(xt),it.blending===Is&&it.transparent===!1?G(Ur):G(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),a.setFunc(it.depthFunc),a.setTest(it.depthTest),a.setMask(it.depthWrite),s.setMask(it.colorWrite);let Wt=it.stencilWrite;o.setTest(Wt),Wt&&(o.setMask(it.stencilWriteMask),o.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),o.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),gt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(it){R!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),R=it)}function Q(it){it!==ju?(nt(i.CULL_FACE),it!==U&&(it===rh?i.cullFace(i.BACK):it===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),U=it}function ut(it){it!==J&&(k&&i.lineWidth(it),J=it)}function gt(it,At,xt){it?(nt(i.POLYGON_OFFSET_FILL),(F!==At||D!==xt)&&(F=At,D=xt,a.getReversed()&&(At=-At,xt=-xt),i.polygonOffset(At,xt))):ct(i.POLYGON_OFFSET_FILL)}function Tt(it){it?nt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Dt(it){it===void 0&&(it=i.TEXTURE0+H-1),tt!==it&&(i.activeTexture(it),tt=it)}function Lt(it,At,xt){xt===void 0&&(tt===null?xt=i.TEXTURE0+H-1:xt=tt);let Wt=W[xt];Wt===void 0&&(Wt={type:void 0,texture:void 0},W[xt]=Wt),(Wt.type!==it||Wt.texture!==At)&&(tt!==xt&&(i.activeTexture(xt),tt=xt),i.bindTexture(it,At||et[it]),Wt.type=it,Wt.texture=At)}function Z(){let it=W[tt];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(it){be("WebGLState:",it)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(it){be("WebGLState:",it)}}function fe(){try{i.texSubImage2D(...arguments)}catch(it){be("WebGLState:",it)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(it){be("WebGLState:",it)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(it){be("WebGLState:",it)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(it){be("WebGLState:",it)}}function ve(){try{i.texStorage2D(...arguments)}catch(it){be("WebGLState:",it)}}function X(){try{i.texStorage3D(...arguments)}catch(it){be("WebGLState:",it)}}function N(){try{i.texImage2D(...arguments)}catch(it){be("WebGLState:",it)}}function pt(){try{i.texImage3D(...arguments)}catch(it){be("WebGLState:",it)}}function Nt(it){return d[it]!==void 0?d[it]:i.getParameter(it)}function Rt(it,At){d[it]!==At&&(i.pixelStorei(it,At),d[it]=At)}function Zt(it){V.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),V.copy(it))}function Jt(it){I.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),I.copy(it))}function bt(it,At){let xt=c.get(At);xt===void 0&&(xt=new WeakMap,c.set(At,xt));let Wt=xt.get(it);Wt===void 0&&(Wt=i.getUniformBlockIndex(At,it.name),i.uniformBlockBinding(At,Wt,Wt),xt.set(it,Wt))}function St(it,At,xt){let zt=c.get(At).get(it);l[zt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,xt),l[zt]=xt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,W={},m={},l={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new he(0,0,0),C=0,T=!1,R=null,U=null,J=null,F=null,D=null,V.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:nt,disable:ct,bindFramebuffer:ht,drawBuffers:dt,useProgram:vt,setBlending:G,setMaterial:w,setFlipSided:z,setCullFace:Q,setLineWidth:ut,setPolygonOffset:gt,setScissorTest:Tt,activeTexture:Dt,bindTexture:Lt,unbindTexture:Z,compressedTexImage2D:Me,compressedTexImage3D:Ut,texImage2D:N,texImage3D:pt,pixelStorei:Rt,getParameter:Nt,updateUBOMapping:bt,uniformBlockBinding:St,texStorage2D:ve,texStorage3D:X,texSubImage2D:fe,texSubImage3D:Bt,compressedTexSubImage2D:We,compressedTexSubImage3D:ne,scissor:Zt,viewport:Jt,reset:Vt}}function j_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,d=new Set,m,u=new WeakMap,p=new Set,S=new FinalizationRegistry(X=>p.delete(X)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(X,N){return f?new OffscreenCanvas(X,N):la("canvas")}function b(X,N,pt){let Nt=1,Rt=ve(X);if((Rt.width>pt||Rt.height>pt)&&(Nt=pt/Math.max(Rt.width,Rt.height)),Nt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Zt=Math.floor(Nt*Rt.width),Jt=Math.floor(Nt*Rt.height);m===void 0&&(m=g(Zt,Jt));let bt=N?g(Zt,Jt):m;return bt.width=Zt,bt.height=Jt,bt.getContext("2d").drawImage(X,0,0,Zt,Jt),ye("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+Zt+"x"+Jt+")."),bt}else return"data"in X&&ye("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),X;return X}function M(X){return X.generateMipmaps}function v(X){i.generateMipmap(X)}function E(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(X,N,pt,Nt,Rt,Zt=!1){if(X!==null){if(i[X]!==void 0)return i[X];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Jt;Nt&&(Jt=t.get("EXT_texture_norm16"),Jt||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=N;if(N===i.RED&&(pt===i.FLOAT&&(bt=i.R32F),pt===i.HALF_FLOAT&&(bt=i.R16F),pt===i.UNSIGNED_BYTE&&(bt=i.R8),pt===i.UNSIGNED_SHORT&&Jt&&(bt=Jt.R16_EXT),pt===i.SHORT&&Jt&&(bt=Jt.R16_SNORM_EXT)),N===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(bt=i.R8UI),pt===i.UNSIGNED_SHORT&&(bt=i.R16UI),pt===i.UNSIGNED_INT&&(bt=i.R32UI),pt===i.BYTE&&(bt=i.R8I),pt===i.SHORT&&(bt=i.R16I),pt===i.INT&&(bt=i.R32I)),N===i.RG&&(pt===i.FLOAT&&(bt=i.RG32F),pt===i.HALF_FLOAT&&(bt=i.RG16F),pt===i.UNSIGNED_BYTE&&(bt=i.RG8),pt===i.UNSIGNED_SHORT&&Jt&&(bt=Jt.RG16_EXT),pt===i.SHORT&&Jt&&(bt=Jt.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(pt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),pt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),pt===i.UNSIGNED_INT&&(bt=i.RG32UI),pt===i.BYTE&&(bt=i.RG8I),pt===i.SHORT&&(bt=i.RG16I),pt===i.INT&&(bt=i.RG32I)),N===i.RGB_INTEGER&&(pt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),pt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),pt===i.UNSIGNED_INT&&(bt=i.RGB32UI),pt===i.BYTE&&(bt=i.RGB8I),pt===i.SHORT&&(bt=i.RGB16I),pt===i.INT&&(bt=i.RGB32I)),N===i.RGBA_INTEGER&&(pt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),pt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),pt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),pt===i.BYTE&&(bt=i.RGBA8I),pt===i.SHORT&&(bt=i.RGBA16I),pt===i.INT&&(bt=i.RGBA32I)),N===i.RGB&&(pt===i.UNSIGNED_SHORT&&Jt&&(bt=Jt.RGB16_EXT),pt===i.SHORT&&Jt&&(bt=Jt.RGB16_SNORM_EXT),pt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),pt===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),N===i.RGBA){let St=Zt?oa:He.getTransfer(Rt);pt===i.FLOAT&&(bt=i.RGBA32F),pt===i.HALF_FLOAT&&(bt=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(bt=St===Je?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT&&Jt&&(bt=Jt.RGBA16_EXT),pt===i.SHORT&&Jt&&(bt=Jt.RGBA16_SNORM_EXT),pt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function _(X,N){let pt;return X?N===null||N===Ti||N===Br?pt=i.DEPTH24_STENCIL8:N===yi?pt=i.DEPTH32F_STENCIL8:N===Ls&&(pt=i.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Ti||N===Br?pt=i.DEPTH_COMPONENT24:N===yi?pt=i.DEPTH_COMPONENT32F:N===Ls&&(pt=i.DEPTH_COMPONENT16),pt}function x(X,N){return M(X)===!0||X.isFramebufferTexture&&X.minFilter!==In&&X.minFilter!==Yn?Math.log2(Math.max(N.width,N.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?N.mipmaps.length:1}function C(X){let N=new WeakRef(X);n.get(X).__ref=N,p.add(N),S.register(X,N,N)}function T(X){let N=n.get(X).__ref;N!==void 0&&(p.delete(N),S.unregister(N))}function R(X){J(X.target)}function U(X){F(X.target)}function J(X){X.removeEventListener("dispose",R),T(X),H(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&d.delete(X)}function F(X){X.removeEventListener("dispose",U),T(X),L(X)}function D(){for(let X of p){let N=X.deref();N!==void 0&&(N.isRenderTarget===!0?F(N):J(N))}p.clear(),d.clear()}function H(X){let N=n.get(X);if(N.__webglInit===void 0)return;let pt=X.source,Nt=u.get(pt);if(Nt){let Rt=Nt[N.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&k(X),Object.keys(Nt).length===0&&u.delete(pt)}n.remove(X)}function k(X){let N=n.get(X);i.deleteTexture(N.__webglTexture);let pt=X.source,Nt=u.get(pt);delete Nt[N.__cacheKey],a.memory.textures--}function L(X){let N=n.get(X);N.__depthDisposeCallback&&N.__depthDisposeCallback();let pt=X.depthTexture;if(pt&&pt.renderTarget===X&&J(pt),X.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(N.__webglFramebuffer[Rt]))for(let Zt=0;Zt<N.__webglFramebuffer[Rt].length;Zt++)i.deleteFramebuffer(N.__webglFramebuffer[Rt][Zt]);else i.deleteFramebuffer(N.__webglFramebuffer[Rt]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Rt])}else{if(Array.isArray(N.__webglFramebuffer))for(let Rt=0;Rt<N.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(N.__webglFramebuffer[Rt]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Rt=0;Rt<N.__webglColorRenderbuffer.length;Rt++)N.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Rt]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let Nt=X.textures;for(let Rt=0,Zt=Nt.length;Rt<Zt;Rt++){let Jt=n.get(Nt[Rt]);Jt.__webglTexture&&(i.deleteTexture(Jt.__webglTexture),a.memory.textures--),n.remove(Nt[Rt])}n.remove(X)}let B=0;function tt(){B=0}function W(){return B}function rt(X){B=X}function lt(){let X=B;return X>=r.maxTextures&&ye("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,X}function V(X){let N=[];return N.push(X.wrapS),N.push(X.wrapT),N.push(X.wrapR||0),N.push(X.magFilter),N.push(X.minFilter),N.push(X.anisotropy),N.push(X.internalFormat),N.push(X.format),N.push(X.type),N.push(X.generateMipmaps),N.push(X.mipmapsAutoUpdate),N.push(X.premultiplyAlpha),N.push(X.flipY),N.push(X.unpackAlignment),N.push(X.colorSpace),N.join()}function I(X,N){let pt=n.get(X);if(X.isVideoTexture&&We(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&pt.__version!==X.version){let Nt=X.image;if(Nt===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{w(pt,X,N);return}}else X.isExternalTexture&&(pt.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+N)}function Y(X,N){let pt=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&pt.__version!==X.version){w(pt,X,N);return}else X.isExternalTexture&&(pt.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+N)}function et(X,N){let pt=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&pt.__version!==X.version){w(pt,X,N);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+N)}function nt(X,N){let pt=n.get(X);if(X.version>0&&pt.__version!==X.version){z(pt,X,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+N)}let ct={[ps]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},ht={[In]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Fa]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[gl]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},dt={[Tf]:i.NEVER,[wh]:i.ALWAYS,[Af]:i.LESS,[Sh]:i.LEQUAL,[Rf]:i.EQUAL,[Eh]:i.GEQUAL,[Cf]:i.GREATER,[If]:i.NOTEQUAL};function vt(X,N){if(N.type===yi&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===Yn||N.magFilter===gl||N.magFilter===Fa||N.magFilter===Qi||N.minFilter===Yn||N.minFilter===gl||N.minFilter===Fa||N.minFilter===Qi)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(X,i.TEXTURE_WRAP_S,ct[N.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,ct[N.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,ct[N.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,ht[N.magFilter]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,ht[N.minFilter]),N.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,dt[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===In||N.minFilter!==Fa&&N.minFilter!==Qi||N.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function j(X,N){let pt=!1;X.__webglInit===void 0&&(X.__webglInit=!0,N.addEventListener("dispose",R),C(N));let Nt=N.source,Rt=u.get(Nt);Rt===void 0&&(Rt={},u.set(Nt,Rt));let Zt=V(N);if(Zt!==X.__cacheKey){Rt[Zt]===void 0&&(Rt[Zt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),Rt[Zt].usedTimes++;let Jt=Rt[X.__cacheKey];Jt!==void 0&&(Rt[X.__cacheKey].usedTimes--,Jt.usedTimes===0&&k(N)),X.__cacheKey=Zt,X.__webglTexture=Rt[Zt].texture}return pt}function P(X,N,pt){return Math.floor(Math.floor(X/pt)/N)}function G(X,N,pt,Nt){let Zt=X.updateRanges;if(Zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,pt,Nt,N.data);else{Zt.sort((it,At)=>it.start-At.start);let Jt=0;for(let it=1;it<Zt.length;it++){let At=Zt[Jt],xt=Zt[it],Wt=At.start+At.count,zt=P(xt.start,N.width,4),Xt=P(At.start,N.width,4);xt.start<=Wt+1&&zt===Xt&&P(xt.start+xt.count-1,N.width,4)===zt?At.count=Math.max(At.count,xt.start+xt.count-At.start):(++Jt,Zt[Jt]=xt)}Zt.length=Jt+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let it=0,At=Zt.length;it<At;it++){let xt=Zt[it],Wt=Math.floor(xt.start/4),zt=Math.ceil(xt.count/4),Xt=Wt%N.width,ue=Math.floor(Wt/N.width),Se=zt,Ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ue),e.texSubImage2D(i.TEXTURE_2D,0,Xt,ue,Se,Ft,pt,Nt,N.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function w(X,N,pt){let Nt=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Nt=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Nt=i.TEXTURE_3D);let Rt=j(X,N),Zt=N.source;e.bindTexture(Nt,X.__webglTexture,i.TEXTURE0+pt);let Jt=n.get(Zt);if(Zt.version!==Jt.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+pt),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let Ft=He.getPrimaries(He.workingColorSpace),de=N.colorSpace===er?null:He.getPrimaries(N.colorSpace),Ae=N.colorSpace===er||Ft===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let St=b(N.image,!1,r.maxTextureSize);St=ne(N,St);let Vt=s.convert(N.format,N.colorSpace),it=s.convert(N.type),At=y(N.internalFormat,Vt,it,N.normalized,N.colorSpace,N.isVideoTexture);vt(Nt,N);let xt,Wt=N.mipmaps,zt=N.isVideoTexture!==!0,Xt=Jt.__version===void 0||Rt===!0,ue=Zt.dataReady,Se=x(N,St);if(N.isDepthTexture)At=_(N.format===tr,N.type),Xt&&(zt?e.texStorage2D(i.TEXTURE_2D,1,At,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,At,St.width,St.height,0,Vt,it,null));else if(N.isDataTexture)if(Wt.length>0){zt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Se,At,Wt[0].width,Wt[0].height);for(let Ft=0,de=Wt.length;Ft<de;Ft++)xt=Wt[Ft],zt?ue&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,xt.width,xt.height,Vt,it,xt.data):e.texImage2D(i.TEXTURE_2D,Ft,At,xt.width,xt.height,0,Vt,it,xt.data);N.generateMipmaps=!1}else zt?(Xt&&e.texStorage2D(i.TEXTURE_2D,Se,At,St.width,St.height),ue&&G(N,St,Vt,it)):e.texImage2D(i.TEXTURE_2D,0,At,St.width,St.height,0,Vt,it,St.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){zt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,At,Wt[0].width,Wt[0].height,St.depth);for(let Ft=0,de=Wt.length;Ft<de;Ft++)if(xt=Wt[Ft],N.format!==Ri)if(Vt!==null)if(zt){if(ue)if(N.layerUpdates.size>0){let Ae=Uh(xt.width,xt.height,N.format,N.type);for(let jt of N.layerUpdates){let Xe=xt.data.subarray(jt*Ae/xt.data.BYTES_PER_ELEMENT,(jt+1)*Ae/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,jt,xt.width,xt.height,1,Vt,Xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,xt.width,xt.height,St.depth,Vt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,At,xt.width,xt.height,St.depth,0,xt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?ue&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,xt.width,xt.height,St.depth,Vt,it,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,At,xt.width,xt.height,St.depth,0,Vt,it,xt.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{zt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Se,At,Wt[0].width,Wt[0].height);for(let Ft=0,de=Wt.length;Ft<de;Ft++)xt=Wt[Ft],N.format!==Ri?Vt!==null?zt?ue&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,xt.width,xt.height,Vt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,At,xt.width,xt.height,0,xt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?ue&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,xt.width,xt.height,Vt,it,xt.data):e.texImage2D(i.TEXTURE_2D,Ft,At,xt.width,xt.height,0,Vt,it,xt.data)}else if(N.isDataArrayTexture)if(zt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Se,At,St.width,St.height,St.depth),ue)if(N.layerUpdates.size>0){let Ft=Uh(St.width,St.height,N.format,N.type);for(let de of N.layerUpdates){let Ae=St.data.subarray(de*Ft/St.data.BYTES_PER_ELEMENT,(de+1)*Ft/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,St.width,St.height,1,Vt,it,Ae)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Vt,it,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,St.width,St.height,St.depth,0,Vt,it,St.data);else if(N.isData3DTexture)zt?(Xt&&e.texStorage3D(i.TEXTURE_3D,Se,At,St.width,St.height,St.depth),ue&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Vt,it,St.data)):e.texImage3D(i.TEXTURE_3D,0,At,St.width,St.height,St.depth,0,Vt,it,St.data);else if(N.isFramebufferTexture){if(Xt)if(zt)e.texStorage2D(i.TEXTURE_2D,Se,At,St.width,St.height);else{let Ft=St.width,de=St.height;for(let Ae=0;Ae<Se;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,At,Ft,de,0,Vt,it,null),Ft>>=1,de>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in i){let Ft=i.canvas;if(Ft.hasAttribute("layoutsubtree")||Ft.setAttribute("layoutsubtree","true"),St.parentNode!==Ft){Ft.appendChild(St),d.add(N),Ft.onpaint=de=>{let Ae=de.changedElements;for(let jt of d)Ae.includes(jt.image)&&(jt.needsUpdate=!0)},Ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,St);else{let Ae=i.RGBA,jt=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,jt,Xe,St)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(zt&&Xt){let Ft=ve(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Se,At,Ft.width,Ft.height)}for(let Ft=0,de=Wt.length;Ft<de;Ft++)xt=Wt[Ft],zt?ue&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Vt,it,xt):e.texImage2D(i.TEXTURE_2D,Ft,At,Vt,it,xt);N.generateMipmaps=!1}else if(zt){if(Xt){let Ft=ve(St);e.texStorage2D(i.TEXTURE_2D,Se,At,Ft.width,Ft.height)}ue&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,it,St)}else e.texImage2D(i.TEXTURE_2D,0,At,Vt,it,St);M(N)&&N.mipmapsAutoUpdate===!0&&v(Nt),Jt.__version=Zt.version,N.onUpdate&&N.onUpdate(N)}X.__version=N.version}function z(X,N,pt){if(N.image.length!==6)return;let Nt=j(X,N),Rt=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+pt);let Zt=n.get(Rt);if(Rt.version!==Zt.__version||Nt===!0){e.activeTexture(i.TEXTURE0+pt);let Jt=He.getPrimaries(He.workingColorSpace),bt=N.colorSpace===er?null:He.getPrimaries(N.colorSpace),St=N.colorSpace===er||Jt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Vt=N.isCompressedTexture||N.image[0].isCompressedTexture,it=N.image[0]&&N.image[0].isDataTexture,At=[];for(let jt=0;jt<6;jt++)!Vt&&!it?At[jt]=b(N.image[jt],!0,r.maxCubemapSize):At[jt]=it?N.image[jt].image:N.image[jt],At[jt]=ne(N,At[jt]);let xt=At[0],Wt=s.convert(N.format,N.colorSpace),zt=s.convert(N.type),Xt=y(N.internalFormat,Wt,zt,N.normalized,N.colorSpace),ue=N.isVideoTexture!==!0,Se=Zt.__version===void 0||Nt===!0,Ft=Rt.dataReady,de=x(N,xt);vt(i.TEXTURE_CUBE_MAP,N);let Ae;if(N.isDepthTexture){if(Xt=_(N.format===tr,N.type),Se)if(ue)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Xt,xt.width,xt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Xt,xt.width,xt.height,0,Wt,zt,null)}else if(Vt){ue&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Xt,xt.width,xt.height);for(let jt=0;jt<6;jt++){Ae=At[jt].mipmaps;for(let Xe=0;Xe<Ae.length;Xe++){let vn=Ae[Xe];N.format!==Ri?Wt!==null?ue?Ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,0,0,vn.width,vn.height,Wt,vn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,Xt,vn.width,vn.height,0,vn.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,0,0,vn.width,vn.height,Wt,zt,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe,Xt,vn.width,vn.height,0,Wt,zt,vn.data)}}}else{if(Ae=N.mipmaps,ue&&Se){Ae.length>0&&de++;let jt=ve(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Xt,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(it){ue?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,At[jt].width,At[jt].height,Wt,zt,At[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Xt,At[jt].width,At[jt].height,0,Wt,zt,At[jt].data);for(let Xe=0;Xe<Ae.length;Xe++){let ti=Ae[Xe].image[jt].image;ue?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,0,0,ti.width,ti.height,Wt,zt,ti.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,Xt,ti.width,ti.height,0,Wt,zt,ti.data)}}else{ue?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Wt,zt,At[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Xt,Wt,zt,At[jt]);for(let Xe=0;Xe<Ae.length;Xe++){let vn=Ae[Xe];ue?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,0,0,Wt,zt,vn.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Xe+1,Xt,Wt,zt,vn.image[jt])}}}M(N)&&N.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Zt.__version=Rt.version,N.onUpdate&&N.onUpdate(N)}X.__version=N.version}function Q(X,N,pt,Nt,Rt,Zt){let Jt=s.convert(pt.format,pt.colorSpace),bt=s.convert(pt.type),St=y(pt.internalFormat,Jt,bt,pt.normalized,pt.colorSpace),Vt=n.get(N),it=n.get(pt);if(it.__renderTarget=N,!Vt.__hasExternalTextures){let At=Math.max(1,N.width>>Zt),xt=Math.max(1,N.height>>Zt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,Zt,St,At,xt,N.depth,0,Jt,bt,null):e.texImage2D(Rt,Zt,St,At,xt,0,Jt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),Bt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,Rt,it.__webglTexture,0,fe(N)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Nt,Rt,it.__webglTexture,Zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(X,N,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,X),N.depthBuffer){let Nt=N.depthTexture,Rt=Nt&&Nt.isDepthTexture?Nt.type:null,Zt=_(N.stencilBuffer,Rt),Jt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(N),Zt,N.width,N.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(N),Zt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Jt,i.RENDERBUFFER,X)}else{let Nt=N.textures;for(let Rt=0;Rt<Nt.length;Rt++){let Zt=Nt[Rt],Jt=s.convert(Zt.format,Zt.colorSpace),bt=s.convert(Zt.type),St=y(Zt.internalFormat,Jt,bt,Zt.normalized,Zt.colorSpace);Bt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(N),St,N.width,N.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(N),St,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,St,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(X,N,pt){let Nt=N.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(N.depthTexture);Rt.__renderTarget=N;let Zt=Nt?N.depthTexture.image[0]:N.depthTexture.image;(!Rt.__webglTexture||Zt.width!==N.width||Zt.height!==N.height)&&(Zt.width=N.width,Zt.height=N.height,N.depthTexture.needsUpdate=!0),Nt?nt(N.depthTexture,0):I(N.depthTexture,0);let Jt=Rt.__webglTexture,bt=fe(N),St=Nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+pt:i.TEXTURE_2D,Vt=N.depthTexture.format===tr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===Zi)Bt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,St,Jt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,St,Jt,0);else if(N.depthTexture.format===tr)Bt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,St,Jt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,St,Jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(X){let N=n.get(X),pt=X.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==X.depthTexture){let Nt=X.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Nt){let Rt=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Nt.removeEventListener("dispose",Rt)};Nt.addEventListener("dispose",Rt),N.__depthDisposeCallback=Rt}N.__boundDepthTexture=Nt}if(X.depthTexture&&!N.__autoAllocateDepthBuffer)if(pt)for(let Nt=0;Nt<6;Nt++)gt(N.__webglFramebuffer[Nt],X,Nt);else X.texture.mipmaps.length>0?gt(N.__webglFramebuffer[0],X,0):gt(N.__webglFramebuffer,X,0);else if(pt){N.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[Nt]),N.__webglDepthbuffer[Nt]===void 0)N.__webglDepthbuffer[Nt]=i.createRenderbuffer(),ut(N.__webglDepthbuffer[Nt],X,!1);else{let Rt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=N.__webglDepthbuffer[Nt];i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Zt)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),ut(N.__webglDepthbuffer,X,!1);else{let Rt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(X,N,pt){let Nt=n.get(X);N!==void 0&&Q(Nt.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Tt(X)}function Lt(X){let N=X.texture,pt=n.get(X),Nt=n.get(N);X.addEventListener("dispose",U),C(X);let Rt=X.textures,Zt=X.isWebGLCubeRenderTarget===!0,Jt=Rt.length>1;if(Jt||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture()),Nt.__version=N.version,a.memory.textures++),Zt){pt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(N.mipmaps.length>0){pt.__webglFramebuffer[bt]=[];for(let St=0;St<N.mipmaps.length;St++)pt.__webglFramebuffer[bt][St]=i.createFramebuffer()}else pt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(N.mipmaps.length>0){pt.__webglFramebuffer=[];for(let bt=0;bt<N.mipmaps.length;bt++)pt.__webglFramebuffer[bt]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(Jt)for(let bt=0,St=Rt.length;bt<St;bt++){let Vt=n.get(Rt[bt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(X.samples>0&&Bt(X)===!1){pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let bt=0;bt<Rt.length;bt++){let St=Rt[bt];pt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[bt]);let Vt=s.convert(St.format,St.colorSpace),it=s.convert(St.type),At=y(St.internalFormat,Vt,it,St.normalized,St.colorSpace,X.isXRRenderTarget===!0),xt=fe(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,At,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(pt.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Zt){e.bindTexture(i.TEXTURE_CUBE_MAP,Nt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,N);for(let bt=0;bt<6;bt++)if(N.mipmaps.length>0)for(let St=0;St<N.mipmaps.length;St++)Q(pt.__webglFramebuffer[bt][St],X,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,St);else Q(pt.__webglFramebuffer[bt],X,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);M(N)?v(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}else if(Jt){for(let bt=0,St=Rt.length;bt<St;bt++){let Vt=Rt[bt],it=n.get(Vt),At=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(At=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,it.__webglTexture),vt(At,Vt),Q(pt.__webglFramebuffer,X,Vt,i.COLOR_ATTACHMENT0+bt,At,0),M(Vt)&&v(At)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(bt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Nt.__webglTexture),vt(bt,N),N.mipmaps.length>0)for(let St=0;St<N.mipmaps.length;St++)Q(pt.__webglFramebuffer[St],X,N,i.COLOR_ATTACHMENT0,bt,St);else Q(pt.__webglFramebuffer,X,N,i.COLOR_ATTACHMENT0,bt,0);M(N)?v(bt):N.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&Tt(X)}function Z(X){let N=X.textures;for(let pt=0,Nt=N.length;pt<Nt;pt++){let Rt=N[pt];if(M(Rt)&&Rt.mipmapsAutoUpdate===!0){let Zt=E(X),Jt=n.get(Rt).__webglTexture;e.bindTexture(Zt,Jt),v(Zt),e.unbindTexture()}}}let Me=[];function Ut(X){if(X.samples>0){if(Bt(X)===!1){let N=X.textures,pt=X.width,Nt=X.height,Rt=i.COLOR_BUFFER_BIT,Zt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(X),bt=N.length>1;if(bt)for(let Vt=0;Vt<N.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Vt=0;Vt<N.length;Vt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);let it=n.get(N[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,pt,Nt,0,0,pt,Nt,Rt,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Vt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&Me.push(Zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Vt=0;Vt<N.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Vt]);let it=n.get(N[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){let N=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function fe(X){return Math.min(r.maxSamples,X.samples)}function Bt(X){let N=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function We(X){let N=a.render.frame;h.get(X)!==N&&(h.set(X,N),X.update())}function ne(X,N){let pt=X.colorSpace,Nt=X.format,Rt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||pt!==aa&&pt!==er&&(He.getTransfer(pt)===Je?(Nt!==Ri||Rt!==$n)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",pt)),N}function ve(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=tt,this.getTextureUnits=W,this.setTextureUnits=rt,this.setTexture2D=I,this.setTexture2DArray=Y,this.setTexture3D=et,this.setTextureCube=nt,this.rebindTextures=Dt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Bt,this.dispose=D}function Q_(i,t){function e(n,r=er){let s,a=He.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===vh)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Ri)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===ka)if(a===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===wl||n===Tl||n===Al)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===El)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Ga||n===Dl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Rl||n===Cl)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Il)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return s.COMPRESSED_R11_EAC;if(n===Ll)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return s.COMPRESSED_RG11_EAC;if(n===Dl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===Yl||n===Zl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Nl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===$l)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jl)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===jl||n===Va||n===Ql)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ql)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Ei{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,m=null,u=null,p=null,S=typeof XRWebGLBinding<"u",f=new Wh,g={},b=e.getContextAttributes(),M=null,v=null,E=[],y=[],_=new Pt,x=null,C=null,T=new Vn;T.viewport=new ln;let R=new Vn;R.viewport=new ln;let U=[T,R],J=new fl,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let I=E[V];return I===void 0&&(I=new ys,E[V]=I),I.getTargetRaySpace()},this.getControllerGrip=function(V){let I=E[V];return I===void 0&&(I=new ys,E[V]=I),I.getGripSpace()},this.getHand=function(V){let I=E[V];return I===void 0&&(I=new ys,E[V]=I),I.getHandSpace()};function H(V){let I=y.indexOf(V.inputSource);if(I===-1)return;let Y=E[I];Y!==void 0&&(Y.update(V.inputSource,V.frame,c||a),Y.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",L);for(let V=0;V<E.length;V++){let I=y[V];I!==null&&(y[V]=null,E[V].disconnect(I))}F=null,D=null,f.reset();for(let V in g)delete g[V];if(t.setRenderTarget(M),u=null,m=null,d=null,r=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,et=null,nt=null;b.depth&&(nt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=b.stencil?tr:Zi,et=b.stencil?Br:Ti);let ct={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(ct),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new li(m.textureWidth,m.textureHeight,{format:Ri,type:$n,depthTexture:new $i(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Y),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new li(u.framebufferWidth,u.framebufferHeight,{format:Ri,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(V){for(let I=0;I<V.removed.length;I++){let Y=V.removed[I],et=y.indexOf(Y);et>=0&&(y[et]=null,E[et].disconnect(Y))}for(let I=0;I<V.added.length;I++){let Y=V.added[I],et=y.indexOf(Y);if(et===-1){for(let ct=0;ct<E.length;ct++)if(ct>=y.length){y.push(Y),et=ct;break}else if(y[ct]===null){y[ct]=Y,et=ct;break}if(et===-1)break}let nt=E[et];nt&&nt.connect(Y)}}function B(V,I){I===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(I.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let I=V.near,Y=V.far;f.texture!==null&&(f.depthNear>0&&(I=f.depthNear),f.depthFar>0&&(Y=f.depthFar)),J.near=R.near=T.near=I,J.far=R.far=T.far=Y,(F!==J.near||D!==J.far)&&(r.updateRenderState({depthNear:J.near,depthFar:J.far}),F=J.near,D=J.far),J.layers.mask=V.layers.mask|6,T.layers.mask=J.layers.mask&-5,R.layers.mask=J.layers.mask&-3;let et=V.parent,nt=J.cameras;B(J,et);for(let ct=0;ct<nt.length;ct++)B(nt[ct],et);J.projectionMatrix.copy(T.projectionMatrix),J.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),tt(V,J,et)};function tt(V,I,Y){Y===null?V.matrix.copy(I.matrixWorld):(V.matrix.copy(Y.matrixWorld),V.matrix.invert(),V.matrix.multiply(I.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=_s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(V){l=V,m!==null&&(m.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(J)},this.getCameraTexture=function(V){return g[V]};let W=null;function rt(V,I){if(h=I.getViewerPose(c||a),p=I,h!==null){let Y=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let et=!1;Y.length!==J.cameras.length&&(J.cameras.length=0,et=!0);for(let dt=0;dt<Y.length;dt++){let vt=Y[dt],j=null;if(u!==null)j=u.getViewport(vt);else{let G=d.getViewSubImage(m,vt);j=G.viewport,dt===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let P=U[dt];P===void 0&&(P=new Vn,P.layers.enable(dt),P.viewport=new ln,U[dt]=P),P.matrix.fromArray(vt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(vt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(j.x,j.y,j.width,j.height),dt===0&&(J.matrix.copy(P.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),et===!0&&J.cameras.push(P)}let nt=r.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let dt=d.getDepthInformation(Y[0]);dt&&dt.isValid&&dt.texture&&f.init(dt,r.renderState)}if(nt&&nt.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let dt=0;dt<Y.length;dt++){let vt=Y[dt].camera;if(vt){let j=g[vt];j||(j=new _a,g[vt]=j);let P=d.getCameraImage(vt);j.sourceTexture=P}}}}for(let Y=0;Y<E.length;Y++){let et=y[Y],nt=E[Y];et!==null&&nt!==void 0&&nt.update(et,I,c||a)}W&&W(V,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}let lt=new dd;lt.setAnimationLoop(rt),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}},nv=new je,Sd=new Re;Sd.set(-1,0,0,0,1,0,0,0,1);function iv(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Lh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,b,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),d(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),p(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),S(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,M):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Bn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Bn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Sd),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function S(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rv(i,t,e,n){let r={},s={};function a(b,M){let v=M.program;n.uniformBlockBinding(b,v,r[b.id])}function o(b,M){let v=r[b.id];v===void 0&&(p(b),v=l(b),r[b.id]=v,b.addEventListener("dispose",f));let E=M.program;n.updateUBOMapping(b,E);let y=t.render.frame;s[b.id]!==y&&(c(b),s[b.id]=y)}function l(b){let M=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=r[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=v.length;y<_;y++){let x=v[y];if(Array.isArray(x))for(let C=0,T=x.length;C<T;C++)h(x[C],y,C,E);else h(x,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,v,E){if(m(b,M,v,E)===!0){let y=b.__offset,_=b.value;if(Array.isArray(_)){let x=0;for(let C=0;C<_.length;C++){let T=_[C],R=S(T,!0);d(T,b.__data,x),x+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function m(b,M,v,E){let y=b.value,_=M+"_"+v;if(Array.isArray(y)){E[_]===void 0&&(E[_]=[]);let x=E[_],C=!1;for(let T=0;T<y.length;T++)u(y[T],x,T)===!0&&(C=!0);return C}return u(y,E,_)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let E=M[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let M=b.uniforms,v=0,E=16;for(let _=0,x=M.length;_<x;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,R=C.length;T<R;T++){let U=C[T],J=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(M[_])||Array.isArray(U.value),D=v;for(let k=0,L=J.length;k<L;k++){let B=J[k],tt=S(B,F),W=v%E,rt=W%tt.boundary,lt=W+rt;v+=rt,lt!==0&&E-lt<tt.storage&&(v+=E-lt),k===0&&(D=v),v+=tt.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let y=v%E;return y>0&&(v+=E-y),b.__size=v,b.__cache={},this}function S(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let M=b.target;M.removeEventListener("dispose",f),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function av(){return Fi===null&&(Fi=new da(sv,16,16,xr,Ai),Fi.name="DFG_LUT",Fi.minFilter=Yn,Fi.magFilter=Yn,Fi.wrapS=_i,Fi.wrapT=_i,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var nc=class{constructor(t={}){let{canvas:e=Lf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:u=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let S=u,f=new Set([Sl,bl,Ml]),g=new Set([$n,Ti,Ls,Br,vl,xl]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,_=[],x=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,U=null,J=null,F=null,D=null;this._outputColorSpace=On;let H=0,k=0,L=null,B=-1,tt=null,W=new ln,rt=new ln,lt=null,V=new he(0),I=0,Y=e.width,et=e.height,nt=1,ct=null,ht=null,dt=new ln(0,0,Y,et),vt=new ln(0,0,Y,et),j=!1,P=new ur,G=new Xo,w=!1,z=!1,Q=new je,ut=new st,gt=new ln,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Lt(){return L===null?nt:1}let Z=n;function Me(O,at){return e.getContext(O,at)}let Ut,fe,Bt,We,ne,ve,X,N,pt,Nt,Rt,Zt,Jt,bt,St,Vt,it,At,xt,Wt,zt,Xt,ue;try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",jt,!1),Z===null){let at="webgl2";if(Z=Me(at,O),Z===null)throw Me(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(O){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),be("WebGLRenderer: "+O.message),O}function Se(){Ut=new _1(Z),Ut.init(),zt=new Q_(Z,Ut),fe=new a1(Z,Ut,t,zt),Bt=new q_(Z,Ut),fe.reversedDepthBuffer&&m&&Bt.buffers.depth.setReversed(!0),J=Z.createFramebuffer(),F=Z.createFramebuffer(),D=Z.createFramebuffer(),We=new y1(Z),ne=new O_,ve=new j_(Z,Ut,Bt,ne,fe,zt,We),X=new g1(T),N=new bm(Z),Xt=new r1(Z,N),pt=new v1(Z,N,We,Xt),Nt=new b1(Z,pt,N,Xt,We),At=new M1(Z,fe,ve),St=new o1(ne),Rt=new F_(T,X,Ut,fe,Xt,St),Zt=new iv(T,ne),Jt=new z_,bt=new X_(Ut),it=new i1(T,X,Bt,Nt,p,l),Vt=new $_(T,Nt,fe),ue=new rv(Z,We,fe,Bt),xt=new s1(Z,Ut,We),Wt=new x1(Z,Ut,We),We.programs=Rt.programs,T.capabilities=fe,T.extensions=Ut,T.properties=ne,T.renderLists=Jt,T.shadowMap=Vt,T.state=Bt,T.info=We}S!==$n&&(C=new E1(S,e.width,e.height,o,r,s));let Ft=new Xh(T,Z);this.xr=Ft,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let O=Ut.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Ut.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(O){O!==void 0&&(nt=O,this.setSize(Y,et,!1))},this.getSize=function(O){return O.set(Y,et)},this.setSize=function(O,at,_t=!0){if(Ft.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=O,et=at,e.width=Math.floor(O*nt),e.height=Math.floor(at*nt),_t===!0&&(e.style.width=O+"px",e.style.height=at+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.getDrawingBufferSize=function(O){return O.set(Y*nt,et*nt).floor()},this.setDrawingBufferSize=function(O,at,_t){Y=O,et=at,nt=_t,e.width=Math.floor(O*_t),e.height=Math.floor(at*_t),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(S===$n){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(W)},this.getViewport=function(O){return O.copy(dt)},this.setViewport=function(O,at,_t,ft){O.isVector4?dt.set(O.x,O.y,O.z,O.w):dt.set(O,at,_t,ft),Bt.viewport(W.copy(dt).multiplyScalar(Lt()).round())},this.getScissor=function(O){return O.copy(vt)},this.setScissor=function(O,at,_t,ft){O.isVector4?vt.set(O.x,O.y,O.z,O.w):vt.set(O,at,_t,ft),Bt.scissor(rt.copy(vt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(O){Bt.setScissorTest(j=O)},this.setOpaqueSort=function(O){ct=O},this.setTransparentSort=function(O){ht=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,_t=!0){let ft=0;if(O){let mt=!1;if(L!==null){let Kt=L.texture.format;mt=f.has(Kt)}if(mt){let Kt=L.texture.type,se=g.has(Kt),Yt=it.getClearColor(),$t=it.getClearAlpha(),oe=Yt.r,Ee=Yt.g,Oe=Yt.b;se?(b[0]=oe,b[1]=Ee,b[2]=Oe,b[3]=$t,Z.clearBufferuiv(Z.COLOR,0,b)):(M[0]=oe,M[1]=Ee,M[2]=Oe,M[3]=$t,Z.clearBufferiv(Z.COLOR,0,M))}else ft|=Z.COLOR_BUFFER_BIT}at&&(ft|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ft|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&Z.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),U=O},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),it.dispose(),Jt.dispose(),bt.dispose(),ve.dispose(),ne.dispose(),X.dispose(),Nt.dispose(),pt.dispose(),Xt.dispose(),ue.dispose(),Rt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",ks),Ft.removeEventListener("sessionend",bn),Dn.stop()};function de(O){O.preventDefault(),Ah("WebGLRenderer: Context Lost."),R=!0}function Ae(){Ah("WebGLRenderer: Context Restored."),R=!1;let O=We.autoReset,at=Vt.enabled,_t=Vt.autoUpdate,ft=Vt.needsUpdate,mt=Vt.type;Se(),We.autoReset=O,Vt.enabled=at,Vt.autoUpdate=_t,Vt.needsUpdate=ft,Vt.type=mt}function jt(O){be("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Xe(O){let at=O.target;at.removeEventListener("dispose",Xe),vn(at)}function vn(O){ti(O),ne.remove(O)}function ti(O){let at=ne.get(O).programs;at!==void 0&&(at.forEach(function(_t){Rt.releaseProgram(_t)}),O.isShaderMaterial&&Rt.releaseShaderCache(O))}this.renderBufferDirect=function(O,at,_t,ft,mt,Kt){at===null&&(at=Tt);let se=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Yt=pc(O,at,_t,ft,mt);Bt.setMaterial(ft,se);let $t=_t.index,oe=1;if(ft.wireframe===!0){if($t=pt.getWireframeAttribute(_t),$t===void 0)return;oe=2}let Ee=_t.drawRange,Oe=_t.attributes.position,ae=Ee.start*oe,Be=(Ee.start+Ee.count)*oe;Kt!==null&&(ae=Math.max(ae,Kt.start*oe),Be=Math.min(Be,(Kt.start+Kt.count)*oe)),$t!==null?(ae=Math.max(ae,0),Be=Math.min(Be,$t.count)):Oe!=null&&(ae=Math.max(ae,0),Be=Math.min(Be,Oe.count));let $e=Be-ae;if($e<0||$e===1/0)return;Xt.setup(mt,ft,Yt,_t,$t);let qe,Ye=xt;if($t!==null&&(qe=N.get($t),Ye=Wt,Ye.setIndex(qe)),mt.isMesh)ft.wireframe===!0?(Bt.setLineWidth(ft.wireframeLinewidth*Lt()),Ye.setMode(Z.LINES)):Ye.setMode(Z.TRIANGLES);else if(mt.isLine){let rn=ft.linewidth;rn===void 0&&(rn=1),Bt.setLineWidth(rn*Lt()),mt.isLineSegments?Ye.setMode(Z.LINES):mt.isLineLoop?Ye.setMode(Z.LINE_LOOP):Ye.setMode(Z.LINE_STRIP)}else mt.isPoints?Ye.setMode(Z.POINTS):mt.isSprite&&Ye.setMode(Z.TRIANGLES);if(mt.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Ye.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let rn=mt._multiDrawStarts,ie=mt._multiDrawCounts,pn=mt._multiDrawCount,ze=$t?N.get($t).bytesPerElement:1,Ci=ne.get(ft).currentProgram.getUniforms();for(let xn=0;xn<pn;xn++)Ci.setValue(Z,"_gl_DrawID",xn),Ye.render(rn[xn]/ze,ie[xn])}else if(mt.isInstancedMesh)Ye.renderInstances(ae,$e,mt.count);else if(_t.isInstancedBufferGeometry){let rn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,ie=Math.min(_t.instanceCount,rn);Ye.renderInstances(ae,$e,ie)}else Ye.render(ae,$e)};function Xr(O,at,_t,ft){U!==null&&O.isNodeMaterial&&U.setObject(ft,O),w===!0&&St.setState(O,_t,!1),O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=Bn,O.needsUpdate=!0,zi(O,at,ft),O.side=vr,O.needsUpdate=!0,zi(O,at,ft),O.side=_e):zi(O,at,ft)}this.compile=function(O,at,_t=null){_t===null&&(_t=O),U!==null&&U.renderStart(O,at,_t),y=bt.get(_t),y.init(at),x.push(y),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(at.layers)&&(y.pushLight(mt),mt.castShadow&&y.pushShadow(mt))}),O!==_t&&O.traverseVisible(function(mt){mt.isLight&&mt.layers.test(at.layers)&&(y.pushLight(mt),mt.castShadow&&y.pushShadow(mt))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),z=this.localClippingEnabled,w=St.init(this.clippingPlanes,z),w===!0&&St.setGlobalState(this.clippingPlanes,at),U!==null&&Vt.render(y.state.shadowsArray,_t,at);let ft=new Set;return O.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Kt=mt.material;if(Kt)if(Array.isArray(Kt))for(let se=0;se<Kt.length;se++){let Yt=Kt[se];Xr(Yt,_t,at,mt),ft.add(Yt)}else Xr(Kt,_t,at,mt),ft.add(Kt)}),y=x.pop(),U!==null&&U.renderEnd(),ft},this.compileAsync=function(O,at,_t=null){let ft=this.compile(O,at,_t);return new Promise(mt=>{function Kt(){if(ft.forEach(function(se){let $t=ne.get(se).currentProgram;($t===void 0||$t.isReady())&&ft.delete(se)}),ft.size===0){mt(O);return}setTimeout(Kt,10)}Ut.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Yr=null;function Ja(O){Yr&&Yr(O)}function ks(){Dn.stop()}function bn(){Dn.start()}let Dn=new dd;Dn.setAnimationLoop(Ja),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(O){Yr=O,Ft.setAnimationLoop(O),O===null?Dn.stop():Dn.start()},Ft.addEventListener("sessionstart",ks),Ft.addEventListener("sessionend",bn),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(O,at);let _t=Ft.enabled===!0&&Ft.isPresenting===!0,ft=C!==null&&(L===null||_t)&&C.begin(T,L);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(at),at=Ft.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,at,L),y=bt.get(O,x.length),y.init(at),y.state.textureUnits=ve.getTextureUnits(),x.push(y),Q.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?G.setFromArrayCamera(at):P.setFromProjectionMatrix(Q,vi,at.reversedDepth),z=this.localClippingEnabled,w=St.init(this.clippingPlanes,z),E=Jt.get(O,_.length),E.init(),_.push(E),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let se=T.xr.getDepthSensingMesh();se!==null&&Gs(se,at,-1/0,T.sortObjects)}Gs(O,at,0,T.sortObjects),E.finish(),U!==null&&U.updateLights(y.state.lightsArray),T.sortObjects===!0&&E.sort(ct,ht),Dt=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,Dt&&it.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),w===!0&&St.beginShadows();let mt=y.state.shadowsArray;if(Vt.render(mt,O,at),w===!0&&St.endShadows(),(ft&&C.hasRenderPass())===!1){let se=E.opaque,Yt=E.transmissive;if(y.setupLights(),at.isArrayCamera){let $t=at.cameras;if(Yt.length>0)for(let oe=0,Ee=$t.length;oe<Ee;oe++){let Oe=$t[oe];$a(se,Yt,O,Oe)}Dt&&it.render(O);for(let oe=0,Ee=$t.length;oe<Ee;oe++){let Oe=$t[oe];Ka(E,O,Oe,Oe.viewport)}}else Yt.length>0&&$a(se,Yt,O,at),Dt&&it.render(O),Ka(E,O,at)}L!==null&&k===0&&(ve.updateMultisampleRenderTarget(L),ve.updateRenderTargetMipmap(L)),ft&&C.end(T),O.isScene===!0&&O.onAfterRender(T,O,at),Xt.resetDefaultState(),B=-1,tt=null,x.pop(),x.length>0?(y=x[x.length-1],ve.setTextureUnits(y.state.textureUnits),w===!0&&St.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,U!==null&&U.renderEnd()};function Gs(O,at,_t,ft){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)_t=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)y.pushLight(O),O.castShadow&&y.pushShadow(O);else if(O.isSprite){let se=at.isArrayCamera?G:P;if(!O.frustumCulled||O.intersectsFrustum(se)){ft&&gt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Q);let Yt=Nt.update(O),$t=O.material;$t.visible&&E.push(O,Yt,$t,_t,gt.z,null,at)}}else if(O.isMesh||O.isLine||O.isPoints){let se=at.isArrayCamera?G:P;if(!O.frustumCulled||O.intersectsFrustum(se)){let Yt=Nt.update(O),$t=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),gt.copy(O.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),gt.copy(Yt.boundingSphere.center)),gt.applyMatrix4(O.matrixWorld).applyMatrix4(Q)),Array.isArray($t)){let oe=Yt.groups;for(let Ee=0,Oe=oe.length;Ee<Oe;Ee++){let ae=oe[Ee],Be=$t[ae.materialIndex];Be&&Be.visible&&E.push(O,Yt,Be,_t,gt.z,ae,at)}}else $t.visible&&E.push(O,Yt,$t,_t,gt.z,null,at)}}}let Kt=O.children;for(let se=0,Yt=Kt.length;se<Yt;se++)Gs(Kt[se],at,_t,ft)}function Ka(O,at,_t,ft){let{opaque:mt,transmissive:Kt,transparent:se}=O;y.setupLightsView(_t),w===!0&&St.setGlobalState(T.clippingPlanes,_t),ft&&Bt.viewport(W.copy(ft)),mt.length>0&&br(mt,at,_t),Kt.length>0&&br(Kt,at,_t),se.length>0&&br(se,at,_t),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function $a(O,at,_t,ft){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ft.id]===void 0){let ae=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ft.id]=new li(1,1,{generateMipmaps:!0,type:ae?Ai:$n,minFilter:Qi,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let Kt=y.state.transmissionRenderTarget[ft.id],se=ft.viewport||W;Kt.setSize(se.z*T.transmissionResolutionScale,se.w*T.transmissionResolutionScale);let Yt=T.getRenderTarget(),$t=T.getActiveCubeFace(),oe=T.getActiveMipmapLevel();T.setRenderTarget(Kt),T.getClearColor(V),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),Dt&&it.render(_t);let Ee=T.toneMapping;T.toneMapping=Ui;let Oe=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),w===!0&&St.setGlobalState(T.clippingPlanes,ft),br(O,_t,ft),ve.updateMultisampleRenderTarget(Kt),ve.updateRenderTargetMipmap(Kt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Be=0,$e=at.length;Be<$e;Be++){let qe=at[Be],{object:Ye,geometry:rn,material:ie,group:pn}=qe;if(ie.side===_e&&Ye.layers.test(ft.layers)){let ze=ie.side;ie.side=Bn,ie.needsUpdate=!0,Vs(Ye,_t,ft,rn,ie,pn),ie.side=ze,ie.needsUpdate=!0,ae=!0}}ae===!0&&(ve.updateMultisampleRenderTarget(Kt),ve.updateRenderTargetMipmap(Kt))}T.setRenderTarget(Yt,$t,oe),T.setClearColor(V,I),Oe!==void 0&&(ft.viewport=Oe),T.toneMapping=Ee}function br(O,at,_t){let ft=at.isScene===!0?at.overrideMaterial:null;for(let mt=0,Kt=O.length;mt<Kt;mt++){let se=O[mt],{object:Yt,geometry:$t,group:oe}=se,Ee=se.material;Ee.allowOverride===!0&&ft!==null&&(Ee=ft),Yt.layers.test(_t.layers)&&Vs(Yt,at,_t,$t,Ee,oe)}}function Vs(O,at,_t,ft,mt,Kt){U!==null&&mt.isNodeMaterial&&U.setObject(O,mt),O.onBeforeRender(T,at,_t,ft,mt,Kt),O.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),mt.onBeforeRender(T,at,_t,ft,O,Kt),mt.transparent===!0&&mt.side===_e&&mt.forceSinglePass===!1?(mt.side=Bn,mt.needsUpdate=!0,T.renderBufferDirect(_t,at,ft,mt,O,Kt),mt.side=vr,mt.needsUpdate=!0,T.renderBufferDirect(_t,at,ft,mt,O,Kt),mt.side=_e):T.renderBufferDirect(_t,at,ft,mt,O,Kt),O.onAfterRender(T,at,_t,ft,mt,Kt)}function qa(O){let at=0;for(let _t of O)_t.texture!==null&&at++;return at}function zi(O,at,_t){at.isScene!==!0&&(at=Tt);let ft=ne.get(O),mt=y.state.lights,Kt=y.state.shadowsArray,se=mt.state.version,Yt=Rt.getParameters(O,mt.state,Kt,at,_t,y.state.lightProbeGridArray),$t=Rt.getProgramCacheKey(Yt),oe=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,ft.fog=at.fog;let Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ft.envMap=X.get(O.envMap||ft.environment,Ee),ft.envMapRotation=ft.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,oe===void 0&&(O.addEventListener("dispose",Xe),oe=new Map,ft.programs=oe,ft.programVariants=new Map);let Oe=oe.get($t);if(Oe!==void 0){if(ft.currentProgram===Oe&&ft.lightsStateVersion===se)return Sr(O,Yt),Oe}else Yt.uniforms=Rt.getUniforms(O),U!==null&&O.isNodeMaterial&&U.build(O,_t,Yt),O.onBeforeCompile(Yt,T),Oe=Rt.acquireProgram(Yt,$t),oe.set($t,Oe),ft.uniforms=Yt.uniforms;let ae=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ae.clippingPlanes=St.uniform),Sr(O,Yt),ft.needsLights=Qa(O),ft.lightsStateVersion=se,ft.needsLights&&(ae.ambientLightColor.value=mt.state.ambient,ae.lightProbe.value=mt.state.probe,ae.sunLights.value=mt.state.sun,ae.sunLightShadows.value=mt.state.sunShadow,ae.directionalLights.value=mt.state.directional,ae.directionalLightShadows.value=mt.state.directionalShadow,ae.spotLights.value=mt.state.spot,ae.spotLightShadows.value=mt.state.spotShadow,ae.rectAreaLights.value=mt.state.rectArea,ae.ltc_1.value=mt.state.rectAreaLTC1,ae.ltc_2.value=mt.state.rectAreaLTC2,ae.pointLights.value=mt.state.point,ae.pointLightShadows.value=mt.state.pointShadow,ae.hemisphereLights.value=mt.state.hemi,ae.sunShadowMatrix.value=mt.state.sunShadowMatrix,ae.sunShadowCascade.value=mt.state.sunShadowCascade,ae.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ae.spotLightMatrix.value=mt.state.spotLightMatrix,ae.spotLightMap.value=mt.state.spotLightMap,ae.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=qa(y.state.lightProbeGridArray),ft.currentProgram=Oe,ft.uniformsList=null,Oe}function ja(O,at,_t,ft,mt){let Kt=ne.get(O),se=Kt.currentProgram.id+","+ft+","+mt,Yt=Kt.programVariants.get(se);return Yt===void 0?(Yt=zi(O,at,_t),Kt.programVariants.set(se,Yt)):(Kt.currentProgram=Yt,Kt.uniformsList=null,Kt.outputColorSpace=ft,Kt.toneMapping=mt),Yt}function Hs(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=Ds.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function Sr(O,at){let _t=ne.get(O);_t.outputColorSpace=at.outputColorSpace,_t.batching=at.batching,_t.batchingColor=at.batchingColor,_t.instancing=at.instancing,_t.instancingColor=at.instancingColor,_t.instancingMorph=at.instancingMorph,_t.skinning=at.skinning,_t.morphTargets=at.morphTargets,_t.morphNormals=at.morphNormals,_t.morphColors=at.morphColors,_t.morphTargetsCount=at.morphTargetsCount,_t.numClippingPlanes=at.numClippingPlanes,_t.numIntersection=at.numClipIntersection,_t.vertexAlphas=at.vertexAlphas,_t.vertexTangents=at.vertexTangents,_t.toneMapping=at.toneMapping}function pc(O,at,_t,ft,mt){at.isScene!==!0&&(at=Tt),ve.resetTextureUnits();let Kt=at.fog,se=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?at.environment:null,Yt=L===null?T.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:He.workingColorSpace,$t=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,oe=X.get(ft.envMap||se,$t),Ee=ft.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Oe=!!_t.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ae=!!_t.morphAttributes.position,Be=!!_t.morphAttributes.normal,$e=!!_t.morphAttributes.color,qe=Ui;ft.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qe=T.toneMapping);let Ye=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,rn=Ye!==void 0?Ye.length:0,ie=ne.get(ft),pn=y.state.lights;if(w===!0&&(z===!0||O!==tt)){let en=O===tt&&ft.id===B;St.setState(ft,O,en)}let ze=!1,Ci=!1;ft.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==pn.state.version||mt.isBatchedMesh&&ie.batching===!1||!mt.isBatchedMesh&&ie.batching===!0||mt.isBatchedMesh&&ie.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&ie.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&ie.instancing===!1||!mt.isInstancedMesh&&ie.instancing===!0||mt.isSkinnedMesh&&ie.skinning===!1||!mt.isSkinnedMesh&&ie.skinning===!0||mt.isInstancedMesh&&ie.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&ie.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&ie.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&ie.instancingMorph===!1&&mt.morphTexture!==null||ie.envMap!==oe||ft.fog===!0&&ie.fog!==Kt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==St.numPlanes||ie.numIntersection!==St.numIntersection)||ie.vertexAlphas!==Ee||ie.vertexTangents!==Oe||ie.morphTargets!==ae||ie.morphNormals!==Be||ie.morphColors!==$e||ie.morphTargetsCount!==rn||ie.numLightProbeGrids!==qa(y.state.lightProbeGridArray)?ze=!0:(ie.outputColorSpace!==Yt||ie.toneMapping!==qe)&&(Ci=!0):(ze=!0,ie.__version=ft.version);let xn=ie.currentProgram;(ze===!0||Ci===!0)&&(xn=Ci===!0?ja(ft,at,mt,Yt,qe):zi(ft,at,mt),U&&ft.isNodeMaterial&&U.onUpdateProgram(ft,xn,ie));let nr=!1,ei=!1,ni=!1,ke=xn.getUniforms(),cn=ie.uniforms;if(Bt.useProgram(xn.program)&&(nr=!0,ei=!0,ni=!0),ft.id!==B&&(B=ft.id,ei=!0),nr||tt!==O){Bt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),ke.setValue(Z,"projectionMatrix",O.projectionMatrix),ke.setValue(Z,"viewMatrix",O.matrixWorldInverse);let yn=ke.map.cameraPosition;yn!==void 0&&yn.setValue(Z,ut.setFromMatrixPosition(O.matrixWorld)),fe.logarithmicDepthBuffer&&ke.setValue(Z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&ke.setValue(Z,"isOrthographic",O.isOrthographicCamera===!0),tt!==O&&(tt=O,ei=!0,ni=!0)}if(ie.needsLights&&(pn.state.sunShadowMap.length>0&&ke.setValue(Z,"sunShadowMap",pn.state.sunShadowMap,ve),pn.state.directionalShadowMap.length>0&&ke.setValue(Z,"directionalShadowMap",pn.state.directionalShadowMap,ve),pn.state.spotShadowMap.length>0&&ke.setValue(Z,"spotShadowMap",pn.state.spotShadowMap,ve),pn.state.pointShadowMap.length>0&&ke.setValue(Z,"pointShadowMap",pn.state.pointShadowMap,ve)),mt.isSkinnedMesh){ke.setOptional(Z,mt,"bindMatrix"),ke.setOptional(Z,mt,"bindMatrixInverse");let en=mt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ke.setValue(Z,"boneTexture",en.boneTexture,ve))}mt.isBatchedMesh&&(ke.setOptional(Z,mt,"batchingTexture"),ke.setValue(Z,"batchingTexture",mt._matricesTexture,ve),ke.setOptional(Z,mt,"batchingIdTexture"),ke.setValue(Z,"batchingIdTexture",mt._indirectTexture,ve),ke.setOptional(Z,mt,"batchingColorTexture"),mt._colorsTexture!==null&&ke.setValue(Z,"batchingColorTexture",mt._colorsTexture,ve));let Jn=_t.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&At.update(mt,_t,xn),(ei||ie.receiveShadow!==mt.receiveShadow)&&(ie.receiveShadow=mt.receiveShadow,ke.setValue(Z,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&at.environment!==null&&(cn.envMapIntensity.value=at.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=av()),ei){if(ke.setValue(Z,"toneMappingExposure",T.toneMappingExposure),ie.needsLights&&dn(cn,ni),Kt&&ft.fog===!0&&Zt.refreshFogUniforms(cn,Kt),Zt.refreshMaterialUniforms(cn,ft,nt,et,y.state.transmissionRenderTarget[O.id]),ie.needsLights&&ie.numLightProbeGrids>0){let en=v,yn=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(en.textures[yn]=mi.texture,en.min[yn]=mi.boundingBox.min,en.max[yn]=mi.boundingBox.max,en.resolution[yn]=mi.resolution,yn++);for(let mi in en)en[mi].length=yn;cn.probesSH.value=en.textures,cn.probesMin.value=en.min,cn.probesMax.value=en.max,cn.probesResolution.value=en.resolution}Ds.upload(Z,Hs(ie),cn,ve)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ds.upload(Z,Hs(ie),cn,ve),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&ke.setValue(Z,"center",mt.center),ke.setValue(Z,"modelViewMatrix",mt.modelViewMatrix),ke.setValue(Z,"normalMatrix",mt.normalMatrix),ke.setValue(Z,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let en=ft.uniformsGroups;for(let yn=0,mi=en.length;yn<mi;yn++){let to=en[yn];ue.update(to,xn),ue.bind(to,xn)}}return xn}function dn(O,at){O.ambientLightColor.needsUpdate=at,O.lightProbe.needsUpdate=at,O.sunLights.needsUpdate=at,O.sunLightShadows.needsUpdate=at,O.directionalLights.needsUpdate=at,O.directionalLightShadows.needsUpdate=at,O.pointLights.needsUpdate=at,O.pointLightShadows.needsUpdate=at,O.spotLights.needsUpdate=at,O.spotLightShadows.needsUpdate=at,O.rectAreaLights.needsUpdate=at,O.hemisphereLights.needsUpdate=at}function Qa(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,at,_t){let ft=ne.get(O);ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),ne.get(O.texture).__webglTexture=at,ne.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:_t,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let _t=ne.get(O);_t.__webglFramebuffer=at,_t.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(O,at=0,_t=0){L=O,H=at,k=_t;let ft=null,mt=!1,Kt=!1;if(O){let Yt=ne.get(O);if(Yt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(Z.FRAMEBUFFER,Yt.__webglFramebuffer),W.copy(O.viewport),rt.copy(O.scissor),lt=O.scissorTest,Bt.viewport(W),Bt.scissor(rt),Bt.setScissorTest(lt),B=-1;return}else if(Yt.__webglFramebuffer===void 0)ve.setupRenderTarget(O);else if(Yt.__hasExternalTextures)ve.rebindTextures(O,ne.get(O.texture).__webglTexture,ne.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ee=O.depthTexture;if(Yt.__boundDepthTexture!==Ee){if(Ee!==null&&ne.has(Ee)&&(O.width!==Ee.image.width||O.height!==Ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(O)}}let $t=O.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Kt=!0);let oe=ne.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(oe[at])?ft=oe[at][_t]:ft=oe[at],mt=!0):O.samples>0&&ve.useMultisampledRTT(O)===!1?ft=ne.get(O).__webglMultisampledFramebuffer:Array.isArray(oe)?ft=oe[_t]:ft=oe,W.copy(O.viewport),rt.copy(O.scissor),lt=O.scissorTest}else W.copy(dt).multiplyScalar(nt).floor(),rt.copy(vt).multiplyScalar(nt).floor(),lt=j;if(_t!==0&&(ft=J),Bt.bindFramebuffer(Z.FRAMEBUFFER,ft)&&Bt.drawBuffers(O,ft),Bt.viewport(W),Bt.scissor(rt),Bt.setScissorTest(lt),mt){let Yt=ne.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+at,Yt.__webglTexture,_t)}else if(Kt){let Yt=at;for(let $t=0;$t<O.textures.length;$t++){let oe=ne.get(O.textures[$t]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+$t,oe.__webglTexture,_t,Yt)}}else if(O!==null&&_t!==0){let Yt=ne.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Yt.__webglTexture,_t)}B=-1};function Zr(O){let at=ne.get(O);return(at.__readFormat!==O.format||at.__readType!==O.type)&&(at.__readFormat=O.format,at.__readType=O.type,at.__formatReadable=fe.textureFormatReadable(O.format),at.__typeReadable=fe.textureTypeReadable(O.type)),at}this.readRenderTargetPixels=function(O,at,_t,ft,mt,Kt,se,Yt=0){if(!(O&&O.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&se!==void 0&&($t=$t[se],Array.isArray($t)&&($t=$t[0])),$t){Bt.bindFramebuffer(Z.FRAMEBUFFER,$t);try{let oe=O.textures[Yt],Ee=oe.format,Oe=oe.type;O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Yt);let ae=Zr(oe);if(ae.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=O.width-ft&&_t>=0&&_t<=O.height-mt&&Z.readPixels(at,_t,ft,mt,zt.convert(Ee),zt.convert(Oe),Kt)}finally{let oe=L!==null?ne.get(L).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(O,at,_t,ft,mt,Kt,se,Yt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&se!==void 0&&($t=$t[se],Array.isArray($t)&&($t=$t[0])),$t)if(at>=0&&at<=O.width-ft&&_t>=0&&_t<=O.height-mt){Bt.bindFramebuffer(Z.FRAMEBUFFER,$t);let oe=O.textures[Yt],Ee=oe.format,Oe=oe.type;O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Yt);let ae=Zr(oe);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Be),Z.bufferData(Z.PIXEL_PACK_BUFFER,Kt.byteLength,Z.STREAM_READ),Z.readPixels(at,_t,ft,mt,zt.convert(Ee),zt.convert(Oe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let $e=L!==null?ne.get(L).__webglFramebuffer:null;Bt.bindFramebuffer(Z.FRAMEBUFFER,$e);let qe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Nf(Z,qe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Be),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Kt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Be),Z.deleteSync(qe),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,at=null,_t=0){let ft=Math.pow(2,-_t),mt=Math.floor(O.image.width*ft),Kt=Math.floor(O.image.height*ft),se=at!==null?at.x:0,Yt=at!==null?at.y:0;ve.setTexture2D(O,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,_t,0,0,se,Yt,mt,Kt),Bt.unbindTexture()},this.copyTextureToTexture=function(O,at,_t=null,ft=null,mt=0,Kt=0){let se,Yt,$t,oe,Ee,Oe,ae,Be,$e,qe=O.isCompressedTexture?O.mipmaps[Kt]:O.image;if(_t!==null)se=_t.max.x-_t.min.x,Yt=_t.max.y-_t.min.y,$t=_t.isBox3?_t.max.z-_t.min.z:1,oe=_t.min.x,Ee=_t.min.y,Oe=_t.isBox3?_t.min.z:0;else{let ke=Math.pow(2,-mt);se=Math.floor(qe.width*ke),Yt=Math.floor(qe.height*ke),O.isDataArrayTexture?$t=qe.depth:O.isData3DTexture?$t=Math.floor(qe.depth*ke):$t=1,oe=0,Ee=0,Oe=0}ft!==null?(ae=ft.x,Be=ft.y,$e=ft.z):(ae=0,Be=0,$e=0);let Ye=zt.convert(at.format),rn=zt.convert(at.type),ie;at.isData3DTexture?(ve.setTexture3D(at,0),ie=Z.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(ve.setTexture2DArray(at,0),ie=Z.TEXTURE_2D_ARRAY):(ve.setTexture2D(at,0),ie=Z.TEXTURE_2D),Bt.activeTexture(Z.TEXTURE0),Bt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,at.flipY),Bt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),Bt.pixelStorei(Z.UNPACK_ALIGNMENT,at.unpackAlignment);let pn=Bt.getParameter(Z.UNPACK_ROW_LENGTH),ze=Bt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ci=Bt.getParameter(Z.UNPACK_SKIP_PIXELS),xn=Bt.getParameter(Z.UNPACK_SKIP_ROWS),nr=Bt.getParameter(Z.UNPACK_SKIP_IMAGES);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,qe.width),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qe.height),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,oe),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,Ee),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Oe);let ei=O.isDataArrayTexture||O.isData3DTexture,ni=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let ke=ne.get(O),cn=ne.get(at),Jn=ne.get(ke.__renderTarget),en=ne.get(cn.__renderTarget);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let yn=0;yn<$t;yn++)ei&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(O).__webglTexture,mt,Oe+yn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ne.get(at).__webglTexture,Kt,$e+yn)),Z.blitFramebuffer(oe,Ee,oe+se,Ee+Yt,ae,Be,ae+se,Be+Yt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(mt!==0||O.isRenderTargetTexture||ne.has(O)){let ke=ne.get(O),cn=ne.get(at);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,F),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,D);for(let Jn=0;Jn<$t;Jn++)ei?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ke.__webglTexture,mt,Oe+Jn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ke.__webglTexture,mt),ni?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,cn.__webglTexture,Kt,$e+Jn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,cn.__webglTexture,Kt),mt!==0?Z.blitFramebuffer(oe,Ee,oe+se,Ee+Yt,ae,Be,ae+se,Be+Yt,Z.COLOR_BUFFER_BIT,Z.NEAREST):ni?Z.copyTexSubImage3D(ie,Kt,ae,Be,$e+Jn,oe,Ee,se,Yt):Z.copyTexSubImage2D(ie,Kt,ae,Be,oe,Ee,se,Yt);Bt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ni?O.isDataTexture||O.isData3DTexture?Z.texSubImage3D(ie,Kt,ae,Be,$e,se,Yt,$t,Ye,rn,qe.data):at.isCompressedArrayTexture?Z.compressedTexSubImage3D(ie,Kt,ae,Be,$e,se,Yt,$t,Ye,qe.data):Z.texSubImage3D(ie,Kt,ae,Be,$e,se,Yt,$t,Ye,rn,qe):O.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Kt,ae,Be,se,Yt,Ye,rn,qe.data):O.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Kt,ae,Be,qe.width,qe.height,Ye,qe.data):Z.texSubImage2D(Z.TEXTURE_2D,Kt,ae,Be,se,Yt,Ye,rn,qe);Bt.pixelStorei(Z.UNPACK_ROW_LENGTH,pn),Bt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ze),Bt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ci),Bt.pixelStorei(Z.UNPACK_SKIP_ROWS,xn),Bt.pixelStorei(Z.UNPACK_SKIP_IMAGES,nr),Kt===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&Z.generateMipmap(ie),Bt.unbindTexture()},this.initRenderTarget=function(O){ne.get(O).__webglFramebuffer===void 0&&ve.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ve.setTextureCube(O,0):O.isData3DTexture?ve.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ve.setTexture2DArray(O,0):ve.setTexture2D(O,0),Bt.unbindTexture()},this.resetState=function(){H=0,k=0,L=null,Bt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),e.unpackColorSpace=He._getUnpackColorSpace()}};var Ed={type:"change"},Zh={type:"start"},Td={type:"end"},sc=new Ki,wd=new Xn,ov=Math.cos(70*Hn.DEG2RAD),Rn=new st,qn=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6,ac=class extends Na{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new st,this.cursor=new st,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xi.ROTATE,MIDDLE:xi.DOLLY,RIGHT:xi.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new st,this._lastQuaternion=new oi,this._lastTargetPosition=new st,this._quat=new oi().setFromUnitVectors(t.up,new st(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rs,this._sphericalDelta=new Rs,this._scale=1,this._panOffset=new st,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new st,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=hv.bind(this),this._onContextMenu=_v.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=vv.bind(this),this._interceptControlUp=xv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ed),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Rn.copy(e).sub(this.target),Rn.applyQuaternion(this._quat),this._spherical.setFromVector3(Rn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),r<-Math.PI?r+=qn:r>Math.PI&&(r-=qn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Rn.setFromSpherical(this._spherical),Rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Rn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new st(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new st(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<ov?this.object.lookAt(this.target):(wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(wd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(Ed),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Rn.setFromMatrixColumn(e,0),Rn.multiplyScalar(-t),this._panOffset.add(Rn)}_panUp(t,e){this.screenSpacePanning===!0?Rn.setFromMatrixColumn(e,1):(Rn.setFromMatrixColumn(e,0),Rn.crossVectors(this.object.up,Rn)),Rn.multiplyScalar(t),this._panOffset.add(Rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Rn.copy(r).sub(this.target);let s=Rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Td),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Zh)}function fv(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Td))}function pv(i){this.enabled!==!1&&this._handleKeyDown(i)}function mv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wi.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case wi.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Zh)}function gv(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function _v(i){this.enabled!==!1&&i.preventDefault()}function vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jh=new Xn,oc=new Dr,Fs=new Pt,Kh=new st,lc=class extends ac{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:xi.PAN,MIDDLE:xi.DOLLY,RIGHT:xi.ROTATE},this.touches={ONE:wi.PAN,TWO:wi.DOLLY_ROTATE},this._panWorldStart=new st}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Jh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Fs.x=(t.clientX-n.left)/n.width*2-1,Fs.y=-((t.clientY-n.top)/n.height)*2+1,oc.setFromCamera(Fs,this.object),oc.ray.intersectPlane(Jh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Fs.x=(t.clientX-n.left)/n.width*2-1,Fs.y=-((t.clientY-n.top)/n.height)*2+1,oc.setFromCamera(Fs,this.object),oc.ray.intersectPlane(Jh,Kh)&&(Kh.sub(this._panWorldStart),this._panOffset.copy(Kh).negate(),this.update())}};var cc=class extends Pr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pn;t.deleteAttribute("uv");let e=new pr({side:Bn}),n=new pr,r=new La(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Te(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new _n(t,n,6),o=new tn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Te(t,Os(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Te(t,Os(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Te(t,Os(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Te(t,Os(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let m=new Te(t,Os(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Te(t,Os(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Os(i){return new Aa({color:0,emissive:16777215,emissiveIntensity:i})}function yr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],m=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[m].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Ad(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<d;++m){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][m]);let p=Ad(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ad(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ai(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let m=0,u=h.count;m<u;m++)for(let p=0;p<e;p++){let S=h.getComponent(m,p);o.setComponent(m+d,p,S)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function Cd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),S=m*p;for(let g=0;g<s;g++){let b=n?n.getX(g):g,M="";for(let v=0,E=o.length;v<E;v++){let y=o[v],_=i.getAttribute(y),x=_.itemSize;for(let C=0;C<x;C++)M+=`${Math.trunc(_[d[C]](b)*p+S)},`}M in e?h.push(e[M]):(l.push(b),e[M]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,Rd(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(b=>Rd(b,l,c));return f.setIndex(h),f}function Rd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Qh={aniso:8,scene:null};function jn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function pe(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new ma(a);return o.colorSpace=On,o.anisotropy=Qh.aniso,o.wrapS=o.wrapT=s?_i:ps,o.repeat.set(n||1,r||1),o}function re(i,t){var e=new pr(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function jh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function Ld(i,t,e){var n=jh(t,i),r=jh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var hc=new he;function Ge(){this.p=[],this.n=[],this.c=[]}Ge.prototype={tri:function(i,t,e,n){var r=Ld(i,t,e);hc.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(hc.r,hc.g,hc.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],d=[i,e,s],m=[i,n,r],u=[t,n,r],p=[t,n,s],S=[i,n,s];return this.quad(d,h,p,S,a),this.quad(c,l,m,u,a),this.quad(h,c,u,p,a),this.quad(l,d,S,m,a),this.quad(S,p,u,m,o||a),this.quad(l,c,h,d,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=jh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],d=function(m,u,p){return[m[0]+l[0]*u+h[0]*p,m[1]+l[1]*u+h[1]*p,m[2]+l[2]*u+h[2]*p]};return this.quad(d(i,-1,-1),d(i,1,-1),d(t,1,-1),d(t,-1,-1),n),this.quad(d(i,1,-1),d(i,1,1),d(t,1,1),d(t,1,-1),n),this.quad(d(i,1,1),d(i,-1,1),d(t,-1,1),d(t,1,1),n),this.quad(d(i,-1,1),d(i,-1,-1),d(t,-1,-1),d(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Ke;t.setAttribute("position",new le(this.p,3)),t.setAttribute("normal",new le(this.n,3)),t.setAttribute("color",new le(this.c,3));var e=new Te(t,re("#ffffff",Object.assign({vertexColors:!0,side:_e,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Ue(){this.p=[],this.n=[],this.u=[]}Ue.prototype={tri:function(i,t,e,n,r,s){var a=Ld(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Ke;e.setAttribute("position",new le(this.p,3)),e.setAttribute("normal",new le(this.n,3)),e.setAttribute("uv",new le(this.u,2));var n=new Te(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var $h=null,Id={};function Bs(i){return $h=$h||pe(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),Id[i]=Id[i]||re(i,{map:$h,transparent:!0,depthWrite:!1,side:_e,roughness:.6})}var qh=null,Pd={};function tu(i){return qh=qh||pe(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),Pd[i]=Pd[i]||re(i,{map:qh,transparent:!0,alphaTest:.35,side:_e,roughness:.8})}function nn(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var wt=13,un="#f1efea";var Gr="#38342f",pi="#c4680f",fc="#c4232a";function Qn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Bi(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Bi.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function d(D,H,k,L){Qn(s,h.x(D),h.y(L),(H-D)*r,(L-k)*r,n.dark)}function m(D,H,k,L,B){h.rect(D,H,k,L,B)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;d(t-o/2,t-o/2+u-.2,l+2.6,l+8),d(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),d(t-o/2+u+.1,t+o/2,l+.1,l+8),d(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var p=o*.38,S=n.flip?t+o/2-p:t-o/2,f=n.flip?t-o/2:t-o/2+p+.45;d(S,S+p,l+2.7,l+7.7),d(S,S+p,l+8.15,l+c),d(S,S+p,l+.2,l+2.3),d(f,f+o-p-.45,l+.2,l+2.3),d(f,f+o-p-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var b=t-o/2+g*o/3+(g?.22:0),M=t-o/2+(g+1)*o/3-(g<2?.22:0);d(b,M,l+.2,l+2.3),d(b,M,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,E=t-v/2-.35,y=t+v/2+.35;d(t-o/2,E,l+.2,l+3.1),d(t-o/2,E,l+3.6,l+c),d(y,t+o/2,l+.2,l+3.1),d(y,t+o/2,l+3.6,l+c),d(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),d(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),d(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,x=n.flip?t+o/2-_:t-o/2,C=n.flip?t-o/2:t-o/2+_+.4,T=o-_-.4;d(x+.35,x+_-.35,l+.4,l+3.1),d(x+.35,x+_-.35,l+3.6,l+8.2),d(x+.35,x+_-.35,l+8.8,l+c-.2),d(C,C+T,l+.2,l+3.1),d(C,C+T,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var R=n.md;R?(d(t-o/2,t+o/2,R+.2,n.y1),n.two?(d(t-o/2,t-.18,n.y0,R-.2),d(t+.18,t+o/2,n.y0,R-.2)):d(t-o/2,t+o/2,n.y0,R-.2)):(d(t-o/2,t-.18,n.y0,n.y1),d(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),d(t-o/2,t-.2,e+4,e+10.2),d(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var U=0;U<3;U++){var J=t-o/2+U*o/3+.18,F=J+o/3-.36;d(J,F,e+1,e+3.6),d(J,F,e+3.95,e+9),d(J,F,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),d(t-o/2,t-.15,e+1.8,e+8),d(t+.15,t+o/2,e+1.8,e+8),d(t-o/2,t-.15,e+8.35,e+10.8),d(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Qn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=jn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return pe(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var Vr="#332b2c";function Mr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*wt,l=new Ge,c={},h=new tn,d=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),d.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Ue},m.sideU=function(u,p){return(u>0?p-.5:.5-p)*s},m.side=function(u,p,S,f){var g=new Bi(s,o,f||0,r);S(g);var b=null,M=new Ue,v=o+(f||0),E={P:g,T:M,uv:function(y,_){return[y/s,_/v]},q:function(y,_,x,C,T){var R=function(J){return u>0?J-s/2:s/2-J},U=p+(u>0?T||0:-(T||0));M.quad([R(y),x,U],[R(_),x,U],[R(_),C,U],[R(y),C,U],E.uv(y,x),E.uv(_,x),E.uv(_,C),E.uv(y,C))},t:function(y,_,x,C){var T=function(U){return u>0?U-s/2:s/2-U},R=p+(u>0?C:-C);M.tri([T(y[0]),y[1],R],[T(_[0]),_[1],R],[T(x[0]),x[1],R],E.uv(y[0],y[1]),E.uv(_[0],_[1]),E.uv(x[0],x[1]))},done:function(y){m.add(M.mesh(re("#ffffff",Object.assign({map:g.tex(),side:_e,roughness:.7},y||{}))))}};return E},m.balcony=function(u,p,S,f,g,b,M,v){v=v||{};var E=u>0?p-s/2:s/2-p,y=u*a/2,_=u*(a/2+g),x=m.rail(M||n.rail||"#2f3133");l.box(E-f/2,E+f/2,S-1.3,S,Math.min(y,_),Math.max(y,_),b),nn(x,[E-f/2,S,_-u*.2],[E+f/2,S,_-u*.2],4.7),v.open||(nn(x,[E-f/2,S,y],[E-f/2,S,_],4.7),nn(x,[E+f/2,S,y],[E+f/2,S,_],4.7))},m.fin=function(u,p,S,f,g,b,M){var v=u>0?p-s/2:s/2-p,E=u*a/2,y=u*(a/2+g);M=M||.9,l.box(v-M/2,v+M/2,S,f,Math.min(E,y),Math.max(E,y),b)},m.entrance=function(u,p,S,f){f=f||{};var g=u>0?p-s/2:s/2-p,b=u*a/2,M=f.d||7,v=f.w||12,E=function(_){return b+u*_},y=function(_,x,C,T,R,U,J,F){l.box(_,x,C,T,Math.min(E(R),E(U)),Math.max(E(R),E(U)),J,F)};y(g-v/2,g+v/2,S+11.2,S+12.1,0,M,f.canopy||"#2f3235"),f.posts&&(y(g-v/2,g-v/2+.7,S,S+11.2,M-.8,M,f.posts),y(g+v/2-.7,g+v/2,S,S+11.2,M-.8,M,f.posts)),y(g-v/2-1,g+v/2+1,S,S+1.1,0,M+.6,"#c9c5bc","#d9d5cc"),y(g-v/2-1,g+v/2+1,S,S+.55,M+.6,M+2.2,"#bdb9b0","#cfcbc2"),f.side&&(y(g-v/2-.2,g-v/2+.8,S,S+12,0,1.6,f.side),y(g+v/2-.8,g+v/2+.2,S,S+12,0,1.6,f.side))},m.roof=function(u){var p=u.x0===void 0?-s/2:u.x0,S=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,b=u.rh,M=1.1,v=new Ue,E=a/2,y=b/E,_=g-f*y+.9,x=g+b+.9,C=p-(u.end0||0),T=S+(u.end1||0);function R(U,J,F,D,H,k){var L=Math.hypot(J[0]-U[0],J[1]-U[1],J[2]-U[2]),B=Math.hypot(D[0]-U[0],D[1]-U[1],D[2]-U[2]);k=k||[[0,0],[L/10,0],[L/10,B/10],[0,B/10]],v.quad(U,J,F,D,k[0],k[1],k[2],k[3]),l.skirt(U,J,F,D,M,H||u.edge||"#5b5550")}[1,-1].forEach(function(U){var J=(u.gables||[]).filter(function(L){return L.sd===U}).sort(function(L,B){return L.x-B.x}),F=[C];J.forEach(function(L){L.kn!==void 0&&F.push(L.x-L.hw-.2,L.x+L.hw+.2)}),F.push(T);for(var D=0;D+1<F.length;D++){var H=D%2?E-.6:E+f,k=D%2?g+.6*y+.9:_;F[D+1]-F[D]>.3&&R([F[D],k,U*H],[F[D+1],k,U*H],[F[D+1],x,0],[F[D],x,0]),!(D%2)&&u.gutter&&l.box(F[D],F[D+1],_-1.5,_-.4,Math.min(U*(E+f),U*(E+f+.8)),Math.max(U*(E+f),U*(E+f+.8)),u.gutter)}J.forEach(function(L){var B=L.kn||0,tt=L.h,W=L.dy||0,rt=L.eo||3.2,lt=U*(E+5),V=tt/L.hw,I=Math.min(x,g+W+B+tt+1.5),Y=g+W+B,et=I-V*(L.hw+rt),nt=function(ht){return U*Math.max(0,(x-ht)/y-.5)},ct=Math.hypot(L.hw+rt,I-et)/10;Y>g&&[-1,1].forEach(function(ht){var dt=L.x+ht*L.hw,vt=Math.max(0,E-(Y-g)/y);l.tri([dt,g,U*E],[dt,Y,U*E],[dt,Y,U*vt],L.col||"#46474a")}),[-1,1].forEach(function(ht){var dt=nt(et),vt=nt(I),j=L.x+ht*(L.hw+rt);R([j,et,lt],[L.x,I,lt],[L.x,I,vt],[j,et,dt],L.edge,[[0,0],[0,ct],[Math.abs(lt-vt)/10,ct],[Math.abs(lt-dt)/10,0]])})})}),m.add(v.mesh(re(u.color,{map:i.roofTex(u.tex||"tile"),side:_e,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,p){var S=u*s/2,f=p.E||o,g=p.rh||0,b=p.y0===void 0?-e.z:p.y0,M=a/2,v=g/M,E=p.par?2:0;if(l.quad([S,b,M],[S,b,-M],[S,f+E,-M],[S,f+E,M],p.col),g&&l.tri([S,f+E,-M],[S,f+g+E,0],[S,f+E,M],p.col),p.plinth){var y=S+u*.15;l.quad([y,b,M],[y,b,-M],[y,p.ph||8,-M],[y,p.ph||8,M],p.plinth)}p.num&&m.num(p.num,S+u*.5,f-(p.ny||6),p.nz===void 0?M-9:p.nz,u,p.ns),p.par&&[-1,1].forEach(function(_){var x=M+(p.pe===void 0?1.4:p.pe),C=f+E-(x-M)*v;l.slab([S-u*1.5,C,_*x],[S+u*.02,C,_*x],[S+u*.02,f+g+E,0],[S-u*1.5,f+g+E,0],3.4,p.col),l.slab([S-u*1.8,C+.75,_*(x+.2)],[S+u*.5,C+.75,_*(x+.2)],[S+u*.5,f+g+E+.75,0],[S-u*1.8,f+g+E+.75,0],.75,p.par)})},m.num=function(u,p,S,f,g,b){b=b||1;var M=new Te(new Ln(11.6*b,8.7*b),re("#ffffff",{map:i.numTex(u),transparent:!0,side:_e}));M.position.set(p,S,f),M.rotation.y=g*Math.PI/2,M.castShadow=!1,M.userData.keep=1,m.add(M)},m.chimney=function(u,p,S,f,g,b,M){var v=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(p)*v;if(l.box(u-S/2,u+S/2,E-6,E+g,p-f/2,p+f/2,b),l.box(u-S/2-.5,u+S/2+.5,E+g,E+g+.9,p-f/2-.5,p+f/2+.5,M||"#3a3634"),i.brick&&b==="#8a5a48")for(var y=-S/2+.8;y<S/2;y+=1.6)l.box(u+y-.2,u+y+.2,E-5,E+g,p-f/2-.12,p+f/2+.12,"#5d3b30")},m.terraces=function(u,p,S,f){f=f||{};var g=f.y||0,b=u*a/2,M=function(v,E,y,_,x,C,T,R){var U=b+u*x,J=b+u*C;l.box(Math.min(v,E),Math.max(v,E),y,_,Math.min(U,J),Math.max(U,J),T,R)};p.forEach(function(v){var E=m.sideU(u,v[0]),y=m.sideU(u,v[1]),_=Math.max(1,Math.round(Math.abs(y-E)/(f.step||16)));M(E,y,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&M(E,y,g,g+.85,f.deck||5,S,"#6d9a4a","#79a854");for(var x=0;x<=_;x++){var C=E+(y-E)*x/_;M(C-.35,C+.35,g,g+(f.ph||5),0,f.pd||S,f.part||"#e9e7e2")}f.hedge&&M(E,y,g,g+f.hedge,S-2.8,S,"#47702f","#5a8a3a"),f.front&&nn(m.rail(f.front),[E,g+.8,b+u*S],[y,g+.8,b+u*S],f.fh||4.6)})},m.cage=function(u,p,S,f){var g=u*s/2,b="#34373a",M=function(_){return g+u*_},v=function(_,x,C,T,R,U){l.box(Math.min(M(_),M(x)),Math.max(M(_),M(x)),C,T,R,U,b)};[-1.1,1.1].forEach(function(_){v(1,1.35,S,f,p+_-.16,p+_+.16)});for(var E=S+1;E<f;E+=1.5)v(1.05,1.25,E,E+.22,p-1.1,p+1.1);for(var y=S+8;y<=f;y+=3.4)v(1,4,y,y+.3,p-1.7,p-1.45),v(1,4,y,y+.3,p+1.45,p+1.7),v(3.8,4.05,y,y+.3,p-1.7,p+1.7);[-1.6,0,1.6].forEach(function(_){v(3.8,4.05,S+8,f,p+_-.12,p+_+.12)})},m.fire=function(u,p,S,f,g){var b=u*s/2,M="#2b2e32",v=function(F){return b+u*F},E=6.4,y=3.1,_=function(F,D,H,k,L,B){l.box(Math.min(v(F),v(D)),Math.max(v(F),v(D)),H,k,Math.min(L,B),Math.max(L,B),M)},x=function(F,D,H,k,L,B,tt){l.bar([v(F),D,H],[v(k),L,B],tt,M)};function C(F,D,H,k,L,B){B=B===void 0?L:B,[2.4,4.6].forEach(function(Y){x(F,L+Y,D,H,B+Y,k,.3)});for(var tt=0,W=Math.max(1,Math.round(Math.hypot(H-F,k-D)/5));tt<=W;tt++){var rt=tt/W,lt=F+(H-F)*rt,V=D+(k-D)*rt,I=L+(B-L)*rt;x(lt,I,V,lt,I+4.7,V,.32)}}function T(F,D){x(.2,D-6,F,E-.5,D-.4,F,.5)}if(f.length<2){_(.2,E,f[0]-.5,f[0],p,S),C(E,p,E,S,f[0]),C(.3,p,E,p,f[0]),C(.3,S,E,S,f[0]),T(p+1,f[0]),T(S-1,f[0]);return}var R=g>0?p:S,U=g>0?S:p,J=U>R?1:-1;f.forEach(function(F,D){if(!D){_(.2,E,F-.5,F,R-J*1,R+J*8.5),C(E,R-J,E,R+J*4.5,F),C(.3,R-J,E,R-J,F),C(.3,R+J*8.5,y,R+J*8.5,F),T(R,F),T(R+J*7.5,F);return}_(.2,y,F-.5,F,R,U),_(y,E,F-.5,F,U-J*9,U),C(E,U-J*9,E,U,F),C(.3,U,E,U,F),C(y,R+J*6,y,U-J*9,F),T(U-J,F),T(U-J*8,F),D<f.length-1?(_(y,E,F-.5,F,R,R+J*5.5),C(E,R,E,R+J*5,F),C(.3,R,E,R,F),T(R+J,F)):C(.3,R,y,R,F);for(var H=f[D-1],k=R+J*5.2,L=U-J*9,B=9,tt=0;tt<B;tt++){var W=(tt+.5)/B,rt=k+(L-k)*W,lt=H+(F-H)*W;_(y+.3,E-.2,lt,lt+.3,rt-.8,rt+.8)}[y+.25,E-.15].forEach(function(V){x(V,H,k,V,F,L,.5)}),C(E-.15,k,E-.15,L,H,F)})},m.pit=function(u,p,S,f,g){var b=u*s/2,M=function(x){return b+u*x},v=f-S,E=new Ue,y=pe(Math.round(v*7),Math.round(p*7),function(x,C,T){x.fillStyle="#2f3132",x.fillRect(0,0,C,T),g.forEach(function(R){for(var U=Math.max(4,Math.round(Math.abs(R[1]-R[0])/1.7)),J=R[1]>R[0]?1:-1,F=Math.abs(R[1]-R[0])/U,D=0;D<U;D++){var H=1-D/U,k=Math.round(62+118*H),L=R[0]-S+J*D*F;x.fillStyle="rgb("+k+","+Math.round(k*.97)+","+Math.round(k*.92)+")",x.fillRect(Math.min(L,L+J*F)*7,0,F*7+1,T),x.fillStyle="rgba(0,0,0,.35)",x.fillRect((J>0?L+F-.3:L-F)*7,0,2,T)}})},1,1,!0);E.quad([M(.1),.66,S],[M(.1),.66,f],[M(p),.66,f],[M(p),.66,S],[0,0],[1,0],[1,1],[0,1]),m.add(E.mesh(re("#ffffff",{map:y,side:_e}),!1)),l.box(Math.min(M(p),M(p+.8)),Math.max(M(p),M(p+.8)),0,1.3,S,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");nn(_,[M(p+.4),1.2,S],[M(p+.4),1.2,f],4.4),[S,f].forEach(function(x){g.some(function(C){return Math.abs(C[0]-x)<4})||(l.box(Math.min(M(0),M(p)),Math.max(M(0),M(p)),0,1.3,x-.4,x+.4,"#a7a299"),nn(_,[M(.2),1.2,x],[M(p+.4),1.2,x],4.4))})},m.stack=function(u,p,S,f,g,b,M,v){var E=a/2,y=n.rh,_=p*(S-g/2),x=p*(S+g/2),C=o+y*(1-(S+g/2)/E)-1,T=o+y+b;if(l.box(u-f/2,u+f/2,C,T,Math.min(_,x),Math.max(_,x),M),l.box(u-f/2-.5,u+f/2+.5,T,T+.8,Math.min(_,x)-.5,Math.max(_,x)+.5,v||"#26262a"),n.plank)for(var R=_;Math.abs(R-_)<g;R+=p*1.5)[-1,1].forEach(function(J){l.box(u+J*f/2-.12,u+J*f/2+.12,C,T,Math.min(R,R+p*.5),Math.max(R,R+p*.5),n.plank)});if(n.plank)for(var U=-f/2+.4;U<f/2;U+=1.3)[_,x].forEach(function(J){l.box(u+U,u+U+.5,C,T,J-.12,J+.12,n.plank)})},m.party=function(u,p,S){var f=a/2,g=n.rh,b=2.4,M=g/f;[-1,1].forEach(function(v){l.slab([u-p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o+g+2.1,0],[u-p/2,o+g+2.1,0],1.6,S)})},m.strip=function(u,p,S,f,g,b,M){var v=(p+S)/2,E=u>0?p-s/2:s/2-p,y=u>0?S-s/2:s/2-S,_=u*a/2,x=u*(a/2+g);l.box(Math.min(E,y),Math.max(E,y),f-1.3,f,Math.min(_,x),Math.max(_,x),b);var C=m.rail(M||n.rail||"#2f3133");nn(C,[E,f,x-u*.2],[y,f,x-u*.2],4.7),[E,y].forEach(function(T){nn(C,[T,f,_],[T,f,x],4.7)})},m.boards=function(u,p,S,f,g,b){var M=m.sideU(u,p),v=m.sideU(u,S),E=u*(a/2+f);if(M>v){var y=M;M=v,v=y}l.box(M,v,g,g+1.4,E-.5,E+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(T){l.box(M,v,g+T,g+T+.75,E-.2,E+.2,b)});for(var _=0,x=Math.max(1,Math.round((v-M)/9));_<=x;_++){var C=M+(v-M)*_/x;l.box(C-.3,C+.3,g,g+6.2,E-.4,E+.4,b)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var p=c[u].mesh(Bs(u),!1);p.receiveShadow=!1,p.userData.keep=1,m.add(p)}),{group:h,meshes:d,top:o+(n.rh||14)}},m}function Hr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var d=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(d-t),r+17),p=Math.min(c(m-t),r+17),S=r+(h[2]?.7:1.4);function f(M){n.beginPath(),n.moveTo(i.x(d+M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(p-M)),n.lineTo(i.x(d+M),i.y(u-M)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),Qn(n,i.x(d),i.y(Math.max(u,p)),h[1]*i.S,(Math.max(u,p)-S)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(u,p)-1.6;i.rect(g-.22,g+.22,S,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(d,m,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(d,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Wr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function zs(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||Gr,acc:t||pi,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function yv(i,t,e){var n=Mr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,Gr);var p=a.map(function(S,f){return[f?(a[f-1]+S)/2:0,f<13?(S+a[f+1])/2:1]});a.forEach(function(S,f){o[f]||u.rect(p[f][0]*r,p[f][1]*r,wt,wt*4,un),(f===6||f===7)&&u.rect(p[f][0]*r,p[f][1]*r,wt*2,wt*3,pi)}),a.forEach(function(S,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",S*r,g*wt,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,p){for(var S=1;S<5;S++)S===1&&p<3||n.balcony(1,u*r,S*wt+.6,12.6,o[p]?4:5.4,o[p]?"#4b4744":p===3||p===10?pi:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(p){n.fin(1,a[u]*r+p*6.8,u===1?wt:0,s,2.6,"#38342f",1.4)})}),eu(n,i,-r/2-4,uc(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),nn(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[uc(r),12.6,n.zs+8.6],4.7),nn(n.rail("#2f3133"),[uc(r),12.6,n.zs],[uc(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],d=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,Gr),u.rect(0,r,wt,wt*4,un),c.forEach(function(p,S){for(var f=S===3||S===10,g=0;g<5;g++)f?g&&u.opening("t",p*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*wt+1,y1:g*wt+11,md:g*wt+4.6,two:1}):u.opening("d",p*r,g*wt,{frame:"#f4f4f2",dark:2});f&&u.door(p*r,0,{portal:"#ffffff"})}),h.forEach(function(p){Hr(u,p*r,zs(s))})},18);d.q(0,r,0,s,0),h.forEach(function(u){Wr(d,u*r,zs(s),.2),n.balcony(-1,u*r,s+.4,23,6,pi),n.fin(-1,u*r,s,s+11,5.8,pi,1.4)}),d.done(),c.forEach(function(u,p){if(p===3||p===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var S=1;S<5;S++)n.balcony(-1,u*r,S*wt+.6,12.6,5.4,p===2||p===4?pi:p>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:Vr,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Gr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),Fd(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,p){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),p%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,p%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function uc(i){return-i/2+.212*i}function eu(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,d=i.S,m=o>a?1:-1,u=function(g){return pe(Math.max(64,Math.round(g*d)),Math.round(h*d),function(b,M,v){b.fillStyle=l.fascia,b.fillRect(0,0,M,v);var E=l.fh*d;Qn(b,0,E,M,v-E-.7*d,l.glass||!0),b.fillStyle=l.frame||"#26282b";for(var y=0;y<=g;y+=l.mull)b.fillRect(y*d-d*.25,E,d*.5,v);b.fillRect(0,E+(v-E)*.24,M,d*.35),b.fillRect(0,v-.8*d,M,d),l.draw&&g>40&&l.draw(b,d,g,h)},1,1,!0)},p=new Ue;p.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(p.mesh(re("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:_e})));var S=new Ue,f=Math.abs(o-a);[e,n].forEach(function(g){S.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(S.mesh(re("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:_e}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function Mv(i,t,e){var n=Mr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,Gr),f.rect(0,r,wt,wt*4,un),a.forEach(function(g,b){for(var M=0;M<5;M++)o[b]?M&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:M*wt+1,y1:M*wt+11,md:M*wt+4.6,two:1}):f.opening("d",g*r,M*wt,{frame:"#f4f4f2",dark:2,w:7});o[b]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Hr(f,g*r,zs(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Wr(h,f*r,zs(s),.2),n.balcony(1,f*r,s+.4,23,6,pi),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,f*r,b*wt+.6,12.4,5.4,l[g]?pi:b===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var d="t d p d t d p d t d p d t".split(" "),m=[];d.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,b=0;b<g;b++)m.push([f,b])});var u=m.length,p=r/u,S=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,Gr),m.forEach(function(g,b){g[0]!=="d"&&f.rect(b*p,(b+1)*p,wt,wt*4,un),g[0]==="p"&&f.rect(b*p,(b+1)*p,wt*2,wt*3,pi)}),m.forEach(function(g,b){for(var M=0;M<5;M++)f.opening("d",(b+.5)*p,M*wt,{frame:"#f4f4f2",dark:2,w:7})})});return S.q(0,r,0,s,0),S.done(),m.forEach(function(f,g){for(var b=1;b<5;b++)n.balcony(-1,(g+.5)*p,b*wt+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?pi:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(M){n.fin(-1,(g+M)*p,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:p,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:Vr,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Gr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:wt,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),Iv(n,f),Fd(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var b=g%3?15:9;n.stack(f*r,-1,b/2+4,2.8,b,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function bv(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=Mr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var d=c.H,m=d-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var p="#e6e3de",S="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function b(L,B,tt){var W=B[1];L.opening(W==="v"?"v":"a",B[0]*h,tt*wt,{frame:p,dark:2,flip:W==="b"})}var M=c.side(1,c.zs,function(L){L.rect(0,h,0,d,un),L.rect(.7144*h,.779*h,wt,wt*3,f),g.forEach(function(B){for(var tt=0;tt<4;tt++)b(L,B,tt)})});M.q(0,h,0,d,0),M.done();function v(L,B,tt){for(var W=0;W<4;W++){for(var rt=W*wt+.6,lt=0;lt+1<B.length;lt++)c.balcony(L,(B[lt]+B[lt+1])/2*h,rt,(B[lt+1]-B[lt])*h,5.4,W&&tt[lt]?pi:"#f1efea",S,{open:1});[B[0],B[B.length-1]].forEach(function(I,Y){var et=I*h+(Y?-.15:.15),nt=L>0?et-h/2:h/2-et;nn(c.rail(S),[nt,rt,L*n/2],[nt,rt,L*(n/2+5.4)],4.7)})}for(var V=1;V+1<B.length;V++)c.fin(L,B[V]*h,0,d,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,wt,wt*3+.6,5.6,f,1.3),c.fin(1,.7144*h,wt,wt*3,5.2,f,.8),c.fin(1,.779*h,wt,wt*3,5.2,f,.8);var E=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],y=[.292,.72],_=c.side(-1,c.zy,function(L){L.rect(0,h,0,d,un),[[.2423,.295],[.7207,.772]].forEach(function(B){L.rect(B[0]*h,B[1]*h,0,d,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(B){L.stripes(B[0]*h,B[1]*h,0,d,u,"#443829",1.4)}),E.forEach(function(B){for(var tt=0;tt<4;tt++)if(B[1]==="s"){var W=B[0]*h,rt=tt*wt+1.6;L.rect(W-2.9,W+2.9,rt,rt+7.6,p),Qn(L.g,L.x(W-2.5),L.y(rt+7.2),2.3*L.S,6.8*L.S,2),Qn(L.g,L.x(W+.2),L.y(rt+7.2),2.3*L.S,6.8*L.S,2)}else b(L,B,tt)}),y.forEach(function(B){Hr(L,B*h,zs(m,pi,un,p))})},18);_.q(0,h,0,d,0),y.forEach(function(L){Wr(_,L*h,zs(m),.2),c.balcony(-1,L*h,m+.4,31,6.4,"#f1efea",S),c.fin(-1,L*h,m,m+13,6,pi,1.4)}),_.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,wt*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:Vr,edge:"#2c2527",end0:.5,end1:.5,gables:y.map(function(L){return{sd:-1,x:c.sideU(-1,L),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:un}})}),[-1,1].forEach(function(L){c.end(L,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(L){for(var B=0;B<L[1];B++)c.chimney(L[0]*h+(B-1)*1.2,11-B*6.4,3.3,3.5,5.4-(B===1?1.4:0),"#453430","#2d211e");L[1]>1&&c.chimney(L[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var x=pe(Math.round(h*c.S),Math.round(l*c.S),function(L,B,tt){var W={S:c.S,H:l,top:0,g:L,x:Bi.prototype.x,y:Bi.prototype.y,rect:Bi.prototype.rect,door:Bi.prototype.door};W.rect(0,h,0,l,"#857c74");function rt(V,I){W.rect(V*h-I/2-.4,V*h+I/2+.4,5.6,13.4,p),Qn(L,W.x(V*h-I/2),W.y(13),I*c.S,7*c.S,2),W.rect(V*h-.2,V*h+.2,5.6,13.4,p)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(V){W.rect(V[0]*h,V[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(V){W.rect(V[0]*h,V[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(V){rt(V,6)}),W.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var lt=1;lt<15;lt+=1.1)W.rect(.15*h,.192*h,lt,lt+.16,"#523d2c");W.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),W.rect(.199*h,.238*h,0,15.2,"#e6a22e"),W.rect(.715*h,.775*h,0,15.2,"#e6a22e"),W.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),W.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),W.door(.25*h,0,{portal:"#857c74",h:10,w:4}),W.door(.665*h,0,{portal:"#857c74",h:10,w:4}),W.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),C=new Ue;C.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(C.mesh(re("#ffffff",{map:x,side:_e}))),[[.206,23],[.712,35]].forEach(function(L){var B=h/2-L[0]*h,tt=B-L[1]/2,W=B+L[1]/2,rt=c.zy,lt=rt-10.4,V=-l+15.2,I="#f4f2ee",Y=function(nt,ct,ht,dt,vt,j,P,G){c.sol.box(nt,ct,ht,dt,Math.min(vt,j),Math.max(vt,j),P,G)};Y(tt,W,V,V+1.3,lt,lt+1,I),Y(tt,W,V,V+1.3,rt-.8,rt,I),Y(tt,tt+1,V,V+1.3,rt,lt,I),Y(W-1,W,V,V+1.3,rt,lt,I);for(var et=tt+1.4;et<W-1.4;et+=1.5)Y(et,et+.7,V+.3,V+.9,rt-.8,lt+1,"#4a4440");Y(tt,tt+1.1,-l,V,lt,lt+1.1,I),Y(tt-1,W+1,-l,-l+.7,rt,lt-.6,"#c9c5bc","#d9d5cc")});var T=c.zs+e.wid-n,R=-l,U=24,J=pe(2048,Math.round(U*2048/h),function(L,B,tt){var W=B/h,rt=function(Y){return tt-Y*W};L.fillStyle="#62564b",L.fillRect(0,0,B,tt),L.fillStyle="#4b423a";for(var lt=0;lt<B;lt+=15*W)L.fillRect(lt,0,2,tt);L.fillRect(0,rt(18.6),B,2),Qn(L,0,rt(13.4),B,12.6*W,3),L.fillStyle="#3f3833";for(var V=0;V<=26;V++)L.fillRect(V*B/26-2,rt(13.4),V%4?4:16,13.4*W);L.fillRect(0,rt(13.6),B,5),L.fillRect(0,rt(10.6),B,3);function I(Y,et){L.fillStyle="#93693f",L.fillRect(Y*B,rt(13.4),(et-Y)*B,13.4*W),L.fillStyle="rgba(50,30,15,.35)";for(var nt=0;nt<13;nt+=1)L.fillRect(Y*B,rt(nt),(et-Y)*B,2)}L.fillStyle="#4b423a",L.fillRect(0,rt(2.2),.81*B,2.2*W),I(.283,.362),[.2,.445].forEach(function(Y){I(Y-.021,Y+.021),L.fillStyle="#2d2824",L.fillRect((Y-.021)*B,rt(13.4),.042*B,3*W),L.fillRect((Y-.012)*B,rt(10.4),.024*B,10.4*W),Qn(L,(Y-.0095)*B,rt(9.6),.019*B,9.2*W,3),L.fillStyle="#d7dadb",L.fillRect((Y-.008)*B,rt(6.2),3,3*W),L.font="700 "+2*W+"px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("\u21166",Y*B,rt(12))}),L.strokeStyle="#cfd3d4",L.lineWidth=3,L.strokeRect(.862*B,rt(10),.093*B,10*W),L.fillStyle="#cfd3d4",[.893,.924].forEach(function(Y){L.fillRect(Y*B-1,rt(13),3,13*W)}),L.fillStyle="#f4f4f2",L.font="700 "+4.6*W+"px Arial, sans-serif",L.textAlign="right",L.textBaseline="middle",L.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",B*.985,rt(18.8))},1,1,!0),F=new Ue,D=pe(1024,192,function(L,B,tt){var W=tt/U;L.fillStyle="#62564b",L.fillRect(0,0,B,tt),Qn(L,0,tt-13.4*W,B,12.6*W,3),L.fillStyle="#3f3833";for(var rt=0;rt<=8;rt++)L.fillRect(rt*B/8-4,tt-13.4*W,8,tt);L.fillRect(0,tt-13.6*W,B,5)},1,1,!0);F.quad([-h/2,R,T],[h/2,R,T],[h/2,R+U,T],[-h/2,R+U,T],[0,0],[1,0],[1,1],[0,1]),c.add(F.mesh(re("#ffffff",{map:J,roughness:.4,metalness:.1,side:_e})));var H=new Ue;[-1,1].forEach(function(L){H.quad([L*h/2,R,c.zs-1],[L*h/2,R,T],[L*h/2,R+U,T],[L*h/2,R+U,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(H.mesh(re("#ffffff",{map:D,roughness:.4,metalness:.1,side:_e}))),c.sol.quad([-h/2,R+U-4,c.zs],[h/2,R+U-4,c.zs],[h/2,R+U-4,T],[-h/2,R+U-4,T],"#5d534b"),c.sol.box(-h/2,h/2,R+U-4,R+U,T-1.4,T-.1,"#6b5f54"),[-1,1].forEach(function(L){c.sol.box(L*h/2-.7,L*h/2+.7,R+U-4,R+U,c.zs,T-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,R+U-1,R+U+8,T-14,T-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(L){c.sol.box(L[0],L[0]+14,R+U-4,R+U+1.5,c.zs+L[1],c.zs+L[1]+8,"#a7abad")});var k=new Te(new Ln(37,14.4),re("#ffffff",{map:pe(740,288,function(L,B,tt){L.clearRect(0,0,B,tt),L.font="italic 900 262px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.lineJoin="miter",L.lineWidth=14,L.fillStyle=L.strokeStyle="#8f1109";for(var W=18;W>0;W-=2)L.fillText("\u0410\u0422\u0411",B/2+W,tt*.53+W*.5),L.strokeText("\u0410\u0422\u0411",B/2+W,tt*.53+W*.5);L.fillStyle=L.strokeStyle="#ee2418",L.fillText("\u0410\u0422\u0411",B/2-4,tt*.53),L.strokeText("\u0410\u0422\u0411",B/2-4,tt*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return k.position.set(h/2-20,R+U+5,T+.5),k.userData.keep=1,c.add(k),[.2-.5,.445-.5].forEach(function(L){c.sol.box(L*h-5.4,L*h+5.4,R,R+.7,T,T+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(L*h-7,L*h+7,R+13.5,R+14.2,T,T+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,R,R+.6,T,T+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,R+13.5,R+14.2,T-34,T-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,R,R+13.4,T-32,T-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,R,R+10,T-30,T-25,"#2d2824"),c.done()}var Sv={frame:"#f7f7f5",dark:4};function Mn(i){return Object.assign({},Sv,i)}function Ev(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,d=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(p){p&&Qn(o,i.x(h+(u?.3:0)),i.y(p[1]),(d-h-(u?.6:0))*i.S,(p[1]-p[0])*i.S,4)})})}function wv(i,t,e){var n=16.4,r=Mr(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d=17.4,m=30.4,u=3.8,p=a+16.4,S="#f1efea",f=-s/2,g=13.2,b=16.5,M=21,v="#434b55",E=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function y(I,Y){for(var et=0;et<4;et++)I.opening("e",Y*s,et*wt+.3,Mn({w:8.8,hh:10.6}))}function _(I,Y){I.rect(Y-(m-d)/2,Y+(m-d)/2,0,p,un);for(var et=0;et<5;et++)I.opening("e",Y,et*wt+(et===4?1.4:.3),Mn({w:7.6,hh:10.6}));I.rect(Y+5.2,Y+5.7,0,p-2,"#dcdad5")}var x=r.side(1,r.zs,function(I){I.rect(0,s,0,a,un),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(et){I.rect(et[0]*s,et[1]*s,wt*3,a,h),I.rect(et[0]*s,et[1]*s,0,wt-1,h)}),E.forEach(function(et){var nt=et[1]*s;if(et[0]==="r")for(var ct=1;ct<4;ct++)I.rect(nt-6.6,nt+6.6,ct*wt,ct*wt+12.2,fc)}),I.rect(.7705*s,.7785*s,wt*2,a,"#e8c420"),E.forEach(function(et){if(et[0]==="c")return y(I,et[1]);for(var nt=0;nt<4;nt++)I.opening(et[0]==="h"&&nt?"h":"e",et[1]*s,nt*wt,Mn({w:et[0]==="h"&&nt?7.4:9.2}))});for(var Y=0;Y<4;Y++)I.opening("h",d-4.4,Y*wt,Mn({w:6.8,flip:1}));_(I,(d+m)/2)},17);x.q(m-.1,s,0,a,0),x.q(7,d+.1,0,a,0),x.q(d,m,0,p,u),E.forEach(function(I){var Y=I[1]*s;I[0]==="c"&&(x.q(Y-7,Y+7,0,a-1.2,2.6),r.sol.box(Y-s/2-7,Y-s/2+7,0,a-1.25,r.zs,r.zs+2.55,un))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(I){for(var Y=1;Y<4;Y++)r.strip(1,I[0]*s,I[1]*s,Y*wt+.5,5.2,S)}),x.done();var C=-s/2+.373*s,T=-s/2+.562*s;eu(r,i,f-g,C,-13,-.05,r.zs-1,r.zs+b,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(I,Y,et){[[.27,5],[.58,5],[.83,5]].forEach(function(nt){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(ct,ht){I.fillStyle=ct,I.fillRect((nt[0]*et+ht*4)*Y,1.1*Y,3.6*Y,.7*Y)})}),I.fillStyle="#e02a2e",I.font="900 "+2.7*Y+"px Arial",I.textBaseline="middle",I.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*Y,1.5*Y),I.fillStyle="#e9ecee",[30,33.6].forEach(function(nt){I.fillRect(nt*Y,4*Y,.3*Y,9*Y)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(nt){I.fillStyle=nt[1],I.fillRect(nt[0]*Y,6*Y,3*Y,4*Y)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+b-.4]],[[f-g+.4,r.zs+b-.4],[C,r.zs+b-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(I){nn(r.rail("#2f3133"),[I[0][0],0,I[0][1]],[I[1][0],0,I[1][1]],4.7)});var R=f-g-.08,U=pe(Math.round((l+b)*r.S),Math.round(13*r.S),function(I,Y,et){var nt={S:r.S,g:I,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(dt){return(13-dt)*this.S}},ct=l/2;nt.rect(0,l+b,0,13,"#43474d"),nt.rect(0,l+b,12,13,"#2c2f34"),nt.rect(ct-33,ct-17,0,10.6,"#30343a"),nt.rect(ct-32,ct-17.8,0,10,"#1b1d20"),nt.rect(ct-32,ct-17.8,7,10,"#3c4148");for(var ht=7.4;ht<10;ht+=.7)nt.rect(ct-32,ct-17.8,ht,ht+.15,"#2c3036");[[ct-7,8,11.6,6.6],[ct-7,.8,7.6,6.6],[ct+19,7.4,11.6,5.4],[ct+33,7.4,11.4,5]].forEach(function(dt){nt.rect(dt[0],dt[0]+dt[3],dt[1],dt[2],"#d9dcdc"),I.fillStyle="#5d6368",I.beginPath(),I.arc(nt.x(dt[0]+dt[3]*.4),nt.y((dt[1]+dt[2])/2),Math.min(dt[2]-dt[1],dt[3])*.36*nt.S,0,7),I.fill()})},1,1,!0),J=new Ue;J.quad([R,-13,r.zy],[R,-13,r.zs+b],[R,0,r.zs+b],[R,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(J.mesh(re("#ffffff",{map:U,side:_e}))),eu(r,i,C,T,-13,4.2,r.zs-1,r.zs+b+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(I,Y,et){I.strokeStyle="rgba(120,95,50,.35)",I.lineWidth=Math.max(1,.1*Y);for(var nt=0;nt<et;nt+=4.4)I.beginPath(),I.moveTo(nt*Y,0),I.lineTo(nt*Y,6.4*Y),I.stroke();I.beginPath(),I.moveTo(0,3.2*Y),I.lineTo(et*Y,3.2*Y),I.stroke(),I.fillStyle="#1b1d20",I.fillRect(6*Y,1.6*Y,15*Y,3*Y),I.fillRect(27*Y,1.6*Y,12.6*Y,3*Y),I.fillStyle="#fff",I.font="900 "+2.2*Y+"px Arial",I.textAlign="center",I.textBaseline="middle",I.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*Y,3.2*Y),I.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*Y,3.2*Y,11.6*Y),I.fillStyle="#e8d9b0";for(var ct=7;ct<10;ct+=.9)I.fillRect(1.2*Y,ct*Y,(et-14)*Y,.42*Y);I.fillStyle="#efb51e",I.fillRect((et-6.6)*Y,7*Y,5.4*Y,9.6*Y),I.fillStyle="#f7f3e6",I.fillRect((et-6.2)*Y,7.4*Y,4.6*Y,1.7*Y)}});var F=r.zs+b,D=C-27;r.sol.slab([D,-2.6,F],[C,-2.6,F],[C,-4.2,F+9],[D,-4.2,F+9],.5,"#eadfc8");for(var H=D;H<C-.1;H+=1.8)r.sol.box(H,H+1.5,-5.4,-4.2,F+8.8,F+9,H%3.6<1.8?"#f3ead7":"#dccfb2");[D+.4,(D+C)/2,C-.6].forEach(function(I){r.sol.box(I-.3,I+.3,-13,-4.4,F+8.2,F+8.8,"#8a7a5e"),r.sol.box(I-1.3,I+1.3,-11,-5,F+8,F+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var k=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],L=[.232,.735],B={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},tt=r.side(-1,r.zy,function(I){I.rect(0,s,0,a,un),[[.424,.4975],[.5025,.572]].forEach(function(et){I.rect(et[0]*s,et[1]*s,wt*3,a,h),I.rect(et[0]*s,et[1]*s,0,wt-1,h)}),L.forEach(function(et){var nt=et*s;I.rect(nt-25,nt+25,wt*3,a,h),I.rect(nt-6,nt+6,wt*.95,a,fc),I.rect(nt-8.6,nt+8.6,0,wt*.95,"#fbfbfa"),Hr(I,nt,B)}),k.forEach(function(et){var nt=et[1]*s;if(et[0]==="c")return y(I,et[1]);if(et[0]==="t")Ud(I,nt,4),I.door(nt,0,{portal:"#ffffff",w:6.4});else for(var ct=0;ct<4;ct++)I.opening(et[0],nt,ct*wt,Mn({w:et[0]==="h"?7.4:9.6,flip:et[2]}))});for(var Y=0;Y<4;Y++)I.opening("h",s-d+4.4,Y*wt,Mn({w:6.8}));_(I,s-(d+m)/2)},19);tt.q(0,s-m+.1,0,a,0),tt.q(s-d-.1,s-7,0,a,0),tt.q(s-m,s-d,0,p,u),L.forEach(function(I){Wr(tt,I*s,B,.2),r.strip(-1,I*s-11.3,I*s+11.3,o+.4,5.6,S),r.entrance(-1,I*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),k.forEach(function(I){var Y=I[1]*s,et=s/2-Y;I[0]==="c"&&(tt.q(Y-7,Y+7,0,a-1.2,2.6),r.sol.box(et-7,et+7,0,a-1.25,r.zy-2.55,r.zy,un))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(I){for(var Y=1;Y<4;Y++)r.strip(-1,I[0]*s,I[1]*s,Y*wt+.5,5.2,S)}),tt.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var W=pe(Math.round(M*2*12),Math.round((a+4)*12),function(I,Y,et){var nt={S:12,g:I,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(ct){return(a+4-ct)*this.S}};nt.rect(0,M*2,0,a+4,un),[-1,1].forEach(function(ct){for(var ht=0;ht<4;ht++)Ev(nt,M+ct*11.4,ht*wt+.7,14,11.2,c)})},1,1,!0),rt=new Ue;rt.quad([f-.05,0,-M],[f-.05,0,M],[f-.05,a+4,M],[f-.05,a+4,-M],[0,0],[1,0],[1,1],[0,1]),r.add(rt.mesh(re("#ffffff",{map:W,side:_e}))),r.sol.box(f,f+d,0,a+4,-M,M,un,"#8d9092"),r.sol.box(f+d,f+m,0,p,r.zy-u+.05,r.zs+u-.05,un,"#8d9092"),r.sol.box(f+d-.3,f+m+.3,p,p+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(I){var Y=function(ut,gt){return[Math.min(I*ut,I*gt),Math.max(I*ut,I*gt)]},et=Y(M-.2,l/2-.05),nt=Y(M,l/2+4.6);r.sol.box(f+7,f+d+.2,0,a-1.4,et[0],et[1],un);for(var ct=1;ct<4;ct++)r.sol.box(f-2.2,f+d,ct*wt-1.2,ct*wt,nt[0],nt[1],"#f4f3f0"),nn(r.rail("#2f3133"),[f-2,ct*wt,I*M],[f-2,ct*wt,I*(l/2+4.4)],4.7),nn(r.rail("#2f3133"),[f-2,ct*wt,I*(l/2+4.4)],[f+d,ct*wt,I*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+d,a-1.6,a+4.8,nt[0],nt[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+d,a+4.8,a+5.2,nt[0]-.2,nt[1]+.2,"#5b5f64");var ht=3.1,dt=18.3,vt=wt*3-1.4,j=a+15.3,P=f-3,G=function(ut,gt,Tt,Dt,Lt,Z,Me){var Ut=Y(Lt,Z);r.sol.box(ut,gt,Tt,Dt,Ut[0],Ut[1],Me)};G(P,f,vt,a+4,ht,ht+1.5,v),G(P,f,vt,a+4,dt-1.5,dt,v),G(P,f,vt,vt+1.5,ht,dt,v),G(P,f+4,a+4,j,ht,ht+1.5,v),G(P,f+4,a+4,j,dt-1.5,dt,v),G(P,f+4,j-1.4,j,ht,dt,v),G(f-1.1,f-.1,a-.8,a+5,ht+1.4,dt-1.4,"#3d444d"),G(f-2.4,f-1.6,a+.2,j-1.4,(ht+dt)/2-.35,(ht+dt)/2+.35,v);for(var w=a-.4;w<j-1.8;w+=1.18)G(f-2.3,f-1.4,w,w+.42,ht+1.4,dt-1.4,"#4a525c");r.sol.bar([f-1.8,j-1.6,I*(I>0,dt-2)],[f+3.4,a+4.4,I*(dt-5)],.7,v),G(f+4,f+d,j-1.4,j,ht,ht+1.2,v),G(f+4,f+d,j-1.4,j,dt-1.2,dt,v);for(var z=f+1.2;z<f+d-.6;z+=1.5)G(z,z+.55,j-1,j-.35,ht+1,dt-1,"#4a525c");for(var Q=a+5;Q<j-1.6;Q+=1.3)G(f+d-5.4,f+d,Q,Q+.45,dt-.9,dt-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,wt+.3,wt*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,wt*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:Vr,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:L.map(function(I){return{sd:-1,x:r.sideU(-1,I),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,wt*1.2,a+16),r.fire(1,-18,-8,[wt*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var lt=n/(l/2),V=function(I,Y,et,nt,ct){for(var ht=Math.round((Y-I)/6.4),dt=0;dt<ht;dt++){var vt=I+(Y-I)*dt/ht+.12,j=I+(Y-I)*(dt+1)/ht-.12,P=[vt,a+n-ct*lt+1.9,et*ct],G=[j,a+n-ct*lt+1.9,et*ct],w=[j,a+n-nt*lt+1.9,et*nt],z=[vt,a+n-nt*lt+1.9,et*nt];et>0?r.sol.slab(P,G,w,z,.5,dt%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(z,w,G,P,.5,dt%2?"#2a3a56":"#263450","#c9ced2")}};return V(f+m+22,f+m+66,1,24,38),V(f+m+72,f+m+104,1,24,38),V(-s/2+.53*s,-s/2+.64*s,1,24,38),V(-s/2+.66*s,s/2-8,1,24,38),V(s*.024,s*.108,-1,15,33),V(-s*.104,-s*.026,-1,15,33),V(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(I){r.stack(I[0]*s,1,I[1],2.8,I[2],I[4],"#46322d","#2d211e"),I[3]&&r.stack(I[0]*s+4.4,1,I[1]-2,2.8,I[2]*.7,I[4]+.5,"#46322d","#2d211e"),r.stack(I[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function Ud(i,t,e){for(var n=e-1;n>0;n--){var r=n*wt;n===e-1?i.opening("t",t,0,Mn({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,Mn({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,Mn({y0:r+1.2,y1:r+7}))}}function Tv(i,t,e){var n=15,r=Mr(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d="#f1efea",m;function u(v,E){for(var y=0;y<3;y++)v.opening("e",E*s,y*wt+.3,Mn({w:8.8,hh:10.6}))}var p=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],S=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(v){v.rect(0,s,0,a,un),[[.437,.4975],[.5025,.563]].forEach(function(E){v.rect(E[0]*s,E[1]*s,wt*2,a,h),v.rect(E[0]*s,E[1]*s,0,wt-1,h)}),S.forEach(function(E){var y=E*s;v.rect(y-25,y+25,wt*2,a,h),v.rect(y-6,y+6,wt*.95,a,fc),v.rect(y-8.6,y+8.6,0,wt*.95,"#fbfbfa"),Hr(v,y,f)}),p.forEach(function(E){var y=E[1]*s;if(E[0]==="c")return u(v,E[1]);if(E[0]==="t")Ud(v,y,3),v.door(y,0,{portal:"#ffffff",w:6.4});else for(var _=0;_<3;_++)v.opening(E[0],y,_*wt,Mn({w:E[0]==="h"?7.4:9.6,flip:E[2]}))})},18);g.q(0,s,0,a,0),S.forEach(function(v){Wr(g,v*s,f,.2),r.strip(1,v*s-11.3,v*s+11.3,o+.4,5.6,d),r.entrance(1,v*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),p.forEach(function(v){var E=v[1]*s;v[0]==="c"&&(g.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(E-s/2-7,E-s/2+7,0,a-1.25,r.zs,r.zs+2.55,un))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(1,v[0]*s,v[1]*s,E*wt+.5,5.2,d)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var b=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],M=r.side(-1,r.zy,function(v){v.rect(0,s,0,a,un),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(E){v.rect(E[0]*s,E[1]*s,wt*2,a,h),v.rect(E[0]*s,E[1]*s,0,wt-1,h)}),b.forEach(function(E){var y=E[1]*s;if(E[0]==="r")for(var _=1;_<3;_++)v.rect(y-6.6,y+6.6,_*wt,_*wt+12.2,fc)}),b.forEach(function(E){if(E[0]==="c")return u(v,E[1]);for(var y=0;y<3;y++)v.opening(E[0]==="h"&&y?"h":"e",E[1]*s,y*wt,Mn({w:E[0]==="h"&&y?7.4:9.2}))})});return M.q(0,s,0,a,0),b.forEach(function(v){var E=v[1]*s,y=s/2-E;v[0]==="c"&&(M.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(y-7,y+7,0,a-1.25,r.zy-2.55,r.zy,un))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(-1,v[0]*s,v[1]*s,E*wt+.5,5.2,d)}),M.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"}),r.roof({rh:n,ov:3.6,color:Vr,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:S.map(function(v){return{sd:1,x:r.sideU(1,v),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(v){r.stack(v[0]*s,-1,v[1],3,v[2],7,"#46322d","#2d211e"),v[3]&&r.stack(v[0]*s+4.4,-1,v[1]-3,3,v[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(v[0])-.245)>.1&&r.stack(v[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function Av(i,t,e){var n=Mr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",d="#cb2418",m=14,u=r/m;function p(y,_){_.forEach(function(x){for(var C=1;C<3;C++)n.strip(y,x[0]*u+.3,x[1]*u-.3,C*wt+.5,5.4,h);for(var T=Math.ceil(x[0]+.5);T<x[1];T++)n.fin(y,T*u,0,wt*2+5.2,5.2,h,.8)})}var S={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(R){y.rect(R*u,(R+1)*u,wt*2,s,l),y.rect(R*u,(R+1)*u,0,wt-.8,l)}),[3,10].forEach(function(R){y.rect((R+.06)*u,(R+.94)*u,wt,wt*2-.9,d),y.rect((R+.06)*u,(R+.94)*u,wt*2,s,d)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var x=0;x<3;x++){var C=S[_]||(_===3||_===10)&&x;y.opening(C?"h":"e",(_+.5)*u,x*wt,Mn({w:C?7.4:9.6,flip:_>6}))}y.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var T=1.2;T<11;T+=.9)y.rect(11.5*u-4.9,11.5*u+4.9,T,T+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(y){var _=y*u-r/2,x=n.zs+5.1;n.sol.bar([_,wt*2+5,x],[_,s-1.1,x],.34,"#26282c"),n.sol.bar([_,s-1.3,x],[_,s-1.3,n.zs],.34,"#26282c")});var g=new Ue;nn(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),nn(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var b=g.mesh(tu("#ffffff"),!0);b.userData.keep=1,n.add(b),p(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var M=[3.5/14,10.5/14],v={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},E=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(T){y.rect(T*u,(T+1)*u,wt*2,s,l)}),[6,7].forEach(function(T){y.rect(T*u,(T+1)*u,0,wt-.8,l)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),M.forEach(function(T){var R=T*r;y.rect(R-24,R+24,wt*2,s,l),Hr(y,R,v),y.rect(R-7.3,R+7.3,0,a,d),y.rect(R-2.9,R+2.9,wt,a,c),y.opening("t",R,0,Mn({w:4.4,y0:wt*2-1.4,y1:wt*2+9.6,md:wt*2+2.6,two:1})),y.opening("t",R,0,Mn({w:4.8,y0:wt+.8,y1:wt+7})),y.door(R,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var x={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],C=0;C<3;C++)y.opening(x?"h":"e",(_+.5)*u,C*wt,Mn({w:x?7.4:9.6,flip:_%2}))},19);return E.q(0,r,0,s,0),M.forEach(function(y){Wr(E,y*r,v,.2),n.strip(-1,y*r-11,y*r+11,a+.4,6,h),n.entrance(-1,y*r,0,{canopy:"#26292c",w:13,d:7})}),E.done(),p(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:Vr,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:M.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(y){n.end(y,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(y,-3.5,wt*1.25,s+16),n.fire(y,-9,-1,[wt*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(y){n.stack(y[0]*r,1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(y){n.stack(y[0]*r,-1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.done()}function Rv(i,t,e){var n=Mr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",d="#3f302b",m="#3b3e42",u="#2b2d30",p=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function S(y,_,x,C){y.stripes(_,x,C*wt+.2,(C+1)*wt-(C===2?0:.8),d,"#2f231f",1)}var f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,un),[.206,.69].forEach(function(_){y.rect(_*r-6.4,_*r+6.4,0,wt*2,l),y.rect(_*r-6.4,_*r+6.4,wt*2,s,h)}),y.rect(.362*r,.513*r,0,wt,"#5a5a5e"),y.rect(.362*r,.513*r,wt,wt*2,h),y.rect(.362*r,.513*r,wt*2,s,l),y.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,x){y.rect(_*r-1.9,_*r+1.9,wt,wt*2,h),(x===1||x===2)&&y.rect(_*r-1.9,_*r+1.9,wt*2,s,l)}),S(y,.031*r-6.4,.031*r-3.9,2),S(y,.4*r+3.9,.4*r+6.6,2),S(y,.475*r-6.6,.475*r-3.9,2),S(y,.93*r+3.9,.93*r+7.6,2),S(y,.93*r-7.4,.93*r-3.9,1),p.forEach(function(_,x){for(var C=0;C<3;C++)y.opening(_[0]==="e"||!C?"e":"h",_[1]*r,C*wt,Mn({w:_[0]==="e"?9.8:C?7.2:8.6,flip:x>6&&x%2}))})});f.q(0,r,0,s,0),f.done(),p.forEach(function(y){for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(1,y[1]*r-_,y[1]*r+_,x*wt+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],b=[.26,.765],M={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,un),y.rect(.442*r,.597*r,0,wt-.6,d),y.rect(.505*r,.535*r,wt*2,s,c),y.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),b.forEach(function(_){y.rect(_*r-22,_*r+22,0,s,c),Hr(y,_*r,M)}),g.forEach(function(_){if(_[0]==="n"){var x=_[1]*r,C=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;y.rect(x-6,x+6,wt,wt*2-.4,h),y.stripes(x-6,x+6,0,wt-.8,d,"#2f231f",1)}_[0]==="e"&&y.rect(_[1]*r-5.2,_[1]*r+5.2,wt*2-2,wt*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var x=g[_[0]][1]*r,C=_[1]>0;S(y,C?x-6.4:x+3.9,C?x-3.9:x+6.4,2),S(y,C?x+3.9:x-6.4,C?x+6.4:x-3.9,1)}),g.forEach(function(_,x){var C=_[1]*r;if(_[0]==="t")y.opening("t",C,0,Mn({w:5.4,y0:25.6,y1:33.6,md:31})),y.opening("t",C,0,Mn({w:5.4,y0:20.2,y1:23.8})),y.opening("t",C,0,Mn({w:5.4,y0:13.4,y1:18.8})),y.door(C,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var T=0;T<3;T++)y.opening(_[0]==="e"||!T?"e":"h",C,T*wt,Mn({w:_[0]==="e"?9.8:T?7.2:8.6,flip:x%2}))})},19);v.q(0,r,0,s,0),b.forEach(function(y){Wr(v,y*r,M,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,y*r+_-4,y*r+_+4,a+.4,3,m,u)}),n.entrance(-1,y*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(y){if(y[0]!=="t")for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(-1,y[1]*r-_,y[1]*r+_,x*wt+.4,3,m,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(y){n.boards(-1,y[0],y[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:Vr,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(y){n.end(y,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:y<0?27:-14,pe:3.2}),n.fire(y,-13,17,[7,17.5,29.5],y<0?1:-1),n.cage(y,y<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var E=new Te(new Ln(8.4,6),re("#ffffff",{map:pe(224,160,function(y,_,x){y.fillStyle="#2b2e32",y.fillRect(0,0,_,x),y.fillStyle="#f7f7f5",y.fillRect(6,6,_-12,x-12),y.strokeStyle="#a02034",y.lineWidth=5,y.beginPath(),y.moveTo(24,62),y.lineTo(78,26),y.lineTo(200,26),y.lineTo(200,108),y.stroke(),y.fillStyle="#a02034",y.font="700 46px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("Smart",106,62),y.font="700 24px Arial, sans-serif",y.fillText("HOUSE",108,94),y.fillStyle="#26282b",y.font="700 25px Arial, sans-serif",y.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:_e}));return E.position.set(-r/2-.7,12,32),E.rotation.y=-Math.PI/2,E.userData.keep=1,n.add(E),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(y){n.stack(y[0]*r,1,y[1],y[4],y[2],y[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(y){n.stack(y*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var Dd={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},Nd=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function di(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,d=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,p=d+.2,S=d+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)Qn(i.g,i.x(p),i.y(f[g+1]-(g+2<f.length?.2:0)),(S-p)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);d+=u}}function Cv(i,t,e){var n=Mr(i,t,e,{floors:30/wt,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,d="#f2efe8",m="#573628",u="#4c3025",p=n.zy,S=p+6.65,f=p-1.6,g=function(P){return r/2-P};function b(P,G,w,z,Q,ut){ut&&P.stripes(G,w,z,Q,Dd[ut][0],Dd[ut][1],1.74)}function M(P,G,w,z,Q,ut,gt,Tt){o.box(Math.min(g(P),g(G)),Math.max(g(P),g(G)),w,z,Math.min(Q,ut),Math.max(Q,ut),gt,Tt)}var v=n.side(1,n.zs,function(P){P.rect(0,r,0,h,d);for(var G=0;G<s;G++){var w=(G+.5)*a;b(P,w-11.8,w+11.8,l,h,"br"),di(P,w-9.5,w-.55,l+.6,l+11.6,2,l+8.9),di(P,w+.55,w+9.5,l+.6,l+11.6,2,l+8.9),P.rect(w-.55,w+.55,l+.2,l+12,"#f7f7f5"),di(P,w-9.5,w+9.5,.9,12,4,9.1),P.rect(G*a+1,G*a+1.55,0,c,"#d9d5ca")}},7);v.q(0,r,0,c+.6,0);for(var E=0;E<s;E++){var y=(E+.5)*a;v.t([y-11.8,c+.4],[y+11.8,c+.4],[y,36.3],.06)}var _=n.side(-1,p,function(P){P.rect(0,r,0,h,d),Nd.forEach(function(G,w){var z=w*a,Q=G.t==="open"||G.t==="half",ut=Q?19:26.4,gt=z+27.6,Tt=Math.min(z+32.5,r),Dt=G.wall||d,Lt;for(b(P,gt,Tt,1.4,c+2,G.rec),di(P,gt+.6,Tt-.6,6,12.6,1,10.3),di(P,gt+.6,Tt-.6,21,27.8,1,25.3),P.rect(z+ut,Tt,0,1.4,"#4b362c"),P.rect(z+2.6,z+ut,0,l,Dt),P.rect(z+2.6,z+ut,0,1.4,"#4b362c"),b(P,z+2.6,z+5.9,1.4,l,G.pil),(G.t!=="glass"||!G.sash)&&b(P,z+17,z+19,1.4,l,G.pil),P.rect(z+5.7,z+17.2,0,13.4,"#f6f6f4"),P.rect(z+6,z+17,13.1,l,"#e2dfd7"),G.gar&&P.rect(z+7.6,z+16.2,0,11.6,G.gar),Lt=.7;Lt<12.6;Lt+=.74)P.rect(z+(G.gar?7.6:6.2),z+(G.gar?16.2:16.7),Lt,Lt+.13,G.gar?"#3a2620":"#c9cdce");if(Q?(P.rect(z+21.9,z+26.3,.9,11.4,"#f2efe8"),P.rect(z+22.3,z+25.9,.9,11,"#4a2d22"),P.rect(z+23,z+25.2,6.6,10.2,"#5f3d2e")):di(P,z+20.9,z+24.9,6,12.6,1,10.3),G.up&&b(P,z+2.6,z+5.6,l,c,G.up),G.t==="open")b(P,z+5.6,z+8.6,l,c,"br"),di(P,z+9.2,z+17,l+.8,28.2,3,25.2),b(P,z+17.6,z+21.6,l,c,"br"),di(P,z+22.6,z+25,l+2,28.2,1,25.2);else if(G.t==="half")di(P,z+7.6,z+16.2,16.4,28.2,2,25),b(P,z+18.6,z+22.8,l,c,"br"),di(P,z+23.4,z+25.4,l+.8,27,1,24.4);else if(P.rect(z+5.6,z+25.6,l,c,Dt),G.sash?di(P,z+6.5,z+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):di(P,z+6.5,z+16.2,15.6,29.4,3,26.3,{lo:19.6}),P.rect(z+17.6,z+25.6,l,19.9,G.low),G.t==="siding")for(P.rect(z+17.6,z+25.6,19.9,c,u),Lt=20.8;Lt<c;Lt+=.95)P.rect(z+17.6,z+25.6,Lt,Lt+.12,"#38221a");else G.sash&&P.rect(z+17,z+18.7,19.9,c,u),di(P,z+19,z+24.9,20.3,29.4,2,26.3)})},7);function x(P,G,w,z,Q,ut,gt){_.T.quad([g(P),z,G],[g(P),z,w],[g(P),Q,w],[g(P),Q,G],_.uv(ut,z),_.uv(gt,z),_.uv(gt,Q),_.uv(ut,Q))}_.q(0,r,0,33.6,p-S);var C=new Ue,T="#3d3c3c",R="#f3f0ea";function U(P,G,w,z,Q,ut,gt){[-1,1].forEach(function(Tt){var Dt=[P+Tt*G,Q,w],Lt=[P,z,w],Z=[P,z,ut],Me=[P+Tt*G,Q,gt],Ut=Math.hypot(G,z-Q)/10;C.quad(Dt,Lt,Z,Me,[0,0],[0,Ut],[Math.abs(w-ut)/10,Ut],[Math.abs(w-gt)/10,0]),o.skirt(Dt,Lt,Z,Me,1.55,R),o.bar([Dt[0],Dt[1]+.02,w],[Lt[0],Lt[1]+.02,w],.55,T)})}Nd.forEach(function(P,G){var w=G*a,z=P.t==="open"||P.t==="half",Q=z?19:26.4,ut=P.t==="open"?0:P.t==="half"?18.6:25.6,gt=P.wall||d;if(_.q(w+2.6,w+Q,0,l,0),_.q(w+2.6,w+5.6,l,c+.6,0),x(w+2.6,S,p,0,c+.6,w+2.7,w+5.4),z?x(w+Q,S,p,0,l,w+17.2,w+18.8):(o.quad([g(w+Q),0,S],[g(w+Q),0,p],[g(w+Q),l,p],[g(w+Q),l,S],P.side),M(w+Q-.1,w+Q+.22,.9,11.2,S+-1.2,p+1.2,"#24262b")),M(w+5.6,w+25.6,l-.7,l,f,S,"#e6e2d9"),ut&&(_.q(w+5.6,w+ut,l,c+.4,1.6),o.quad([g(w+5.6),l,p],[g(w+5.6),l,f],[g(w+5.6),c,f],[g(w+5.6),c,p],gt),P.t==="half"?o.quad([g(w+ut),l,S],[g(w+ut),l,f],[g(w+ut),c,f],[g(w+ut),c,S],d):x(w+ut,S,f,l,c+.4,w+(P.t==="siding"?17.8:18.9),w+25.4)),z){var Tt=P.t==="open"?15.4:18.6;M(w+Tt,w+25.6,l,19.8,f,f+.8,d),M(w+24.8,w+25.6,l,19.8,f,S,d),P.t==="open"&&(M(w+5.6,w+Tt,l,l+1.1,f,f+.8,d),[16.4,17.4,18.4,19.4].forEach(function(Z){M(w+5.6,w+Tt,Z,Z+.5,f+.1,f+.4,"#3d2a22"),M(w+5.6,w+5.9,Z,Z+.5,f,S,"#3d2a22")}),[5.7,9,12.2,15].forEach(function(Z){M(w+Z,w+Z+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}M(w+4.7,w+26.5,30.1,31.2,f-1,f,m),M(w+25.6,w+26.5,30.1,31.2,f,S,m),z&&M(w+5.6,w+25.6,30.4,31,f,S,"#4a3125"),[4.7,25.6].forEach(function(Z){M(w+Z,w+Z+.9,13.3,31.2,f-1,f-.1,m)}),M(w+25.6,w+26.5,13.3,14.2,f-1,f+4.6,m);var Dt=g(w+12),Lt=f-3.1;U(Dt,11.6,Lt,37,32,-18.8,-29),o.tri([Dt-11,31,f+.5],[Dt+11,31,f+.5],[Dt,36,f+.5],"#efebe1"),[-1,1].forEach(function(Z){o.box(Math.min(Dt+Z*11.6,Dt+Z*7.4),Math.max(Dt+Z*11.6,Dt+Z*7.4),31,31.9,Lt,f+.5,R)}),M(w+Q,Math.min(w+33,r),0,.55,S,p,"#bcb6aa","#cbc5b9"),P.sash&&M(w+26.4,w+32.9,13.5,14.2,p-.5,p+.3,m),z?M(w+19.4,w+27.2,0,.9,S,S-4.4,"#b7b3aa","#c6c2b8"):(M(w+26.4,w+31.4,0,.9,S,p+.4,"#8d8a84","#bdb9b0"),M(w+26.4,w+30,0,.45,p+.4,p-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function(Z){o.bar([g(w+31.2),Z+.9,S-1],[g(w+31.2),Z+.9,p+.6],.3,"#2c2c2e")}))}),_.done(),v.done();for(var J=0;J<s;J++)(function(P){var G=n.zs,w=G+6,z="#38302b",Q,ut;for(o.box(P-11.8,P+11.8,l-1.7,l,G,w,"#f4f1ea"),o.box(P-12,P+12,l-2.6,l-1.7,w-.7,w+.2,m),Q=-1;Q<2;Q+=2)o.box(P+Q*11.6-.4,P+Q*11.6+.4,l-2.6,l-1.7,G,w,m),o.box(P+Q*11.6-.5,P+Q*11.6+.5,l-2.6,c+.9,w-.7,w+.3,m),o.box(P+Q*11.6-.35,P+Q*11.6+.35,29,30,G,w,m),o.box(P+Q*11.6-.35,P+Q*11.6+.35,l+4.3,l+5,G,w,"#6b4433");o.box(P-11.6,P+11.6,29,30.1,w-.6,w+.2,m),o.box(P-11.6,P+11.6,l+4.3,l+5,w-.5,w+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(gt){o.bar([P-11.6,l+gt,w-.2],[P+11.6,l+gt,w-.2],.16,z),[-1,1].forEach(function(Tt){o.bar([P+Tt*11.6,l+gt,G],[P+Tt*11.6,l+gt,w],.16,z)})}),[-7,-2.4,2.4,7].forEach(function(gt){o.box(P+gt-.18,P+gt+.18,l,l+4.4,w-.4,w,z)}),U(P,13.1,w+1.6,37,31.7,4.6,31.4)})(-r/2+(J+.5)*a);var F=-r/2-2.2,D=r/2+2.2,H=40.4,k=-12,L=8.2/16.4,B=9.1/45.6;function tt(P,G,w,z,Q){var ut=H-Math.abs(w-k)*(z>0?B:L),gt=[P,ut,w],Tt=[G,ut,w],Dt=[G,H,k],Lt=[P,H,k],Z=Math.hypot(H-ut,k-w)/10;C.quad(gt,Tt,Dt,Lt,[P/10,0],[G/10,0],[G/10,Z],[P/10,Z]),Q&&(o.skirt(gt,Tt,Dt,Lt,1.2,R),o.box(P,G,ut-1.4,ut-.3,Math.min(w,w+z*.8),Math.max(w,w+z*.8),"#eceae4"))}tt(F,D,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,S,"#f3f0ea");for(var W=0;W<=s;W++){var rt=W?-r/2+(W-.5)*a+13:F,lt=W<s?-r/2+(W+.5)*a-13:D;tt(rt,lt,33.6,1,1),o.box(rt,lt,30.6,31,n.zs,33.6,"#f3f0ea"),W<s&&tt(lt,lt+26,n.zs-.3,1)}n.add(C.mesh(re("#4a4a4e",{map:i.roofTex("tile"),side:_e}))),[-1,1].forEach(function(P){for(var G=P*r/2,w=[[0,S],[0,n.zs],[31,n.zs],[H-1,k],[33.4,S]],z=1;z<4;z++)o.tri([G,w[0][0],w[0][1]],[G,w[z][0],w[z][1]],[G,w[z+1][0],w[z+1][1]],"#f1eee7")});function V(P,G,w,z,Q,ut,gt){gt=gt||1.4,o.box(P-gt,P+gt,z,Q,G,w,"#f1eee6"),o.box(P-gt-.45,P+gt+.45,Q,Q+.5,G-.45,w+.45,"#4b4441");for(var Tt=0;Tt<ut;Tt++){var Dt=G+(w-G)*(Tt+.5)/ut,Lt=Math.min(.5,(w-G)/ut*.32);[-1,1].forEach(function(Z){o.quad([P+Z*(gt+.05),Q-2.3,Dt-Lt],[P+Z*(gt+.05),Q-2.3,Dt+Lt],[P+Z*(gt+.05),Q-.6,Dt+Lt],[P+Z*(gt+.05),Q-.6,Dt-Lt],"#3b3735")})}}for(var I=0;I<s;I++){var Y=-r/2+I*a+(I?.3:1.9);V(Y,-11.8,2.2,34,51,7),V(Y,6.6,11,32,50.6,3),V(Y,21.6,25.2,30,43.4,1),V(-r/2+(I+1)*a-17.6,-9.6,-6.2,34,51.2,1)}V(r/2-1.9,21.6,25.2,30,43.4,1);for(var et=0;et<s;et++){var nt=et*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(P){var G=L,w=-21,z=-17.4,Q=function(ut){return 32.2+(ut+28.4)*G+.35};o.quad([g(nt+P[0]),Q(w),w],[g(nt+P[0]+P[1]),Q(w),w],[g(nt+P[0]+P[1]),Q(z),z],[g(nt+P[0]),Q(z),z],"#a9bcc6")})}for(var ct=n.zs+31,ht=new Ue,dt=0;dt<=s;dt++)nn(ht,[-r/2+dt*a,0,n.zs+5],[-r/2+dt*a,0,ct],4.8);nn(ht,[-r/2,0,ct],[r/2,0,ct],4.8);var vt=ht.mesh(tu("#ffffff"),!0);vt.userData.keep=1,n.add(vt),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function j(P,G){o.box(P-.2,P+.2,.6,10.6,G-.2,G+.2,"#8a8780");for(var w=4.6,z=[[P-w,9,G-w],[P+w,9,G-w],[P+w,9,G+w],[P-w,9,G+w]],Q=0;Q<4;Q++)o.tri(z[Q],z[(Q+1)%4],[P,11.4,G],"#f8f6f1");o.box(P-1.8,P+1.8,3,3.3,G-1.8,G+1.8,"#b98f62")}return j(-r/2+5.5*a-3,n.zs+20),j(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),j(-r/2+2.5*a,n.zs+20),n.done()}function Iv(i,t){var e=i.L,n=i.W,r=pe(96,128,function(d,m,u){var p=jn(17);d.fillStyle="#77726c",d.fillRect(0,0,m,u);for(var S=0;S<150;S++)d.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][S%5],d.beginPath(),d.ellipse(p()*m,p()*u,5+p()*6,3.5+p()*4,p()*3,0,7),d.fill()},1,1),s=new Ue,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(d){s.quad([d[0][0],0,d[0][1]],[d[1][0],0,d[1][1]],[d[1][0],h,d[1][1]],[d[0][0],h,d[0][1]],[0,0],[d[2],0],[d[2],1],[0,1])}),i.add(s.mesh(re("#ffffff",{map:r,side:_e}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function Fd(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function Od(i,t,e){var n={b31:wv,b33:Av,b35:Rv,b37:Tv,b21:Cv,b41:bv,b43:yv,b45:Mv};Object.keys(n).forEach(function(r){if(!(e&&r!==e)){i.obj=r;var s=n[r](i,r,Object.assign({},t[r])),a=s.group;i.anchor(r,a.position.x,a.position.y+s.top+6,a.position.z)}}),i.obj=null}var dc={};Yd(dc,{buses:()=>Gv,city:()=>Kv,fades:()=>Dv,fences:()=>Nv,furniture:()=>zv,hedges:()=>Uv,layers:()=>Pv,makeGround:()=>iu,mall:()=>Zv,marks:()=>Lv,passages:()=>Ov,port:()=>Jv,site43:()=>Hv,stairs:()=>Bv,stops:()=>kv,thujas:()=>Fv,yard:()=>Vv});function iu(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),d=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=d;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],d=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(d){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/d,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/d;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function Pv(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(d){var m=new ui;d.o.forEach(function(E,y){y?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),d.h.forEach(function(E){var y=new ji;E.forEach(function(_,x){x?y.lineTo(_[0],_[1]):y.moveTo(_[0],_[1])}),m.holes.push(y)});var u=null;d.z&&(u={},d.o.forEach(function(E,y){u[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=d.z[y]}),(d.zh||[]).forEach(function(E,y){E.forEach(function(_,x){u[Math.round(d.h[y][x][0]*10)+","+Math.round(d.h[y][x][1]*10)]=_})}));for(var p=new dr(m),S=p.attributes.position,f=p.index.array,g=0;g<f.length;g++){var b=g-g%3+2-g%3,M=S.getX(f[b]),v=S.getY(f[b]);r.push(i.vx(M),(u&&u[Math.round(M*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((M-i.cx)*a,-(v-i.cy)*a):s.push(M*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Ke;c.setAttribute("position",new le(r,3)),c.setAttribute("normal",new le(o,3)),c.setAttribute("uv",new le(s,2));var h=new Te(c,re("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new he("#ffffff")},i.register(n.id,h))}})}function Lv(i,t){(t.lines.dis||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new le([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new le([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Te(a,re("#74bcae",{side:_e}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new le([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new le([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Te(a,re("#46b7ab",{side:_e}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||re("#ffffff",{map:pe(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new Te(new Ln(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||re("#ffffff",{map:pe(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new Te(new Ln(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var p=u[2]-u[0],S=u[3]-u[1],f=Math.hypot(p,S)||1,g=-S/f*a/2,b=p/f*a/2,M=i.gy(u[0],u[1])+o,v=i.gy(u[2],u[3])+o,E=[i.vx(u[0]+g),M,i.vz(u[1]+b)],y=[i.vx(u[2]+g),v,i.vz(u[3]+b)],_=[i.vx(u[2]-g),v,i.vz(u[3]-b)],x=[i.vx(u[0]-g),M,i.vz(u[1]-b)];[E,y,_,E,_,x].forEach(function(C){c.push(C[0],C[1],C[2]),h.push(0,1,0)})});var d=new Ke;d.setAttribute("position",new le(c,3)),d.setAttribute("normal",new le(h,3));var m=new Te(d,re(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function Dv(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,d,m,u,p){for(var S=[],f=[],g=[],b=[],M=0;M<l;M++){var v=[[M,h],[M,d],[M+1,d],[M,h],[M+1,d],[M+1,h]].map(function(_){var x=_[0]/l,C=e.a[0]+a*s*x-o*_[1],T=e.a[1]+o*s*x+a*_[1];return[i.vx(C),i.gy(C,T)+p,i.vz(T),1-x*x*(3-2*x),C*u,T*u]});v.forEach(function(_){S.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),b.push(0,1,0)})}var E=new Ke;E.setAttribute("position",new le(S,3)),E.setAttribute("normal",new le(b,3)),E.setAttribute("color",new le(f,4)),E.setAttribute("uv",new le(g,2));var y=new Te(E,re("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:_e}));y.receiveShadow=!0,i.scene.add(y)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Nv(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new Ge,r={},s=new Ue,a=pe(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var d=0;d<64;d+=10)h.fillRect(0,d,64,3);h.fillRect(0,0,4,64)},1,1),o=new Ue;t.fences.forEach(function(h){if(h[4]==="stone"){var d=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),p=i.vz(h[3]),S=Math.hypot(u-d,p-m),f=Math.max(1,Math.round(S/10.5)),g=i.gy(h[0],h[1]),b=-(p-m)/S*.7,M=(u-d)/S*.7,v=function(vt,j,P,G){n.slab([d+b*P,vt+j,m+M*P],[u+b*P,vt+j,p+M*P],[u-b*P,vt+j,p-M*P],[d-b*P,vt+j,m-M*P],j,G)};v(g-1,11.6,1,"#918a80");for(var E=0;E<6;E++)v(g+1.1+E*1.6,.22,1.08,"#766f66");v(g+10.6,.6,1.5,"#6f6961");for(var y=0;y<=f;y++){var _=d+(u-d)*y/f,x=m+(p-m)*y/f;n.box(_-1.15,_+1.15,g-1,g+12,x-1.15,x+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,x-1.7,x+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var C=Math.hypot(h[2]-h[0],h[3]-h[1]),T=h[4]==="gate"?1:Math.max(1,Math.round(C/17)),R=-(h[3]-h[1])/C*.6,U=(h[2]-h[0])/C*.6,J=function(vt,j,P){var G=h[0]+(h[2]-h[0])*vt,w=h[1]+(h[3]-h[1])*vt;return[i.vx(G+R*j),i.gy(G,w)+P,i.vz(w+U*j)]},F=function(vt,j,P,G,w,z,Q){n.slab(J(vt,w,P),J(j,w,P),J(j,-w,P),J(vt,-w,P),G,z,Q)},D=0;D<T;D++){var H=D/T,k=(D+1)/T;h[4]==="gate"?(F(H,k,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(vt){F(H,k,vt,.14,.52,"#4d2f20")})):(F(H,k,6.4,7.4,1,"#e8dfcd","#dcc598"),F(H,k,6.9,.5,1.45,"#eee7d9"),F(H,k,3.2,.12,1.03,"#c2a97b"))}for(var L=0;L<=T;L++){var B=J(L/T,0,0),tt=1.25;n.box(B[0]-tt,B[0]+tt,B[1]-1,B[1]+8,B[2]-tt,B[2]+tt,"#dac294"),n.box(B[0]-tt-.4,B[0]+tt+.4,B[1]+8,B[1]+8.5,B[2]-tt-.4,B[2]+tt+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(vt){var j=tt+.2;n.tri([B[0]+vt[0]*j,B[1]+8.5,B[2]+vt[1]*j],[B[0]+vt[2]*j,B[1]+8.5,B[2]+vt[3]*j],[B[0],B[1]+9.5,B[2]],"#e3dac9")})}return}for(var W=e[h[4]],rt=Math.hypot(h[2]-h[0],h[3]-h[1]),lt=Math.max(1,Math.ceil(rt/(h[4]==="mesh"?11.4:16))),V=[],I=0;I<=lt;I++){var Y=h[0]+(h[2]-h[0])*I/lt,et=h[1]+(h[3]-h[1])*I/lt;V.push([i.vx(Y),i.gy(Y,et),i.vz(et)])}for(var nt=0;nt<lt;nt++){var ct=V[nt],ht=V[nt+1];h[4]==="slat"?o.quad(ct,ht,[ht[0],ht[1]+W[0],ht[2]],[ct[0],ct[1]+W[0],ct[2]],[0,0],[1,0],[1,1],[0,1]):nn(h[4]==="mesh"?s:r[W[1]]=r[W[1]]||new Ue,ct,ht,W[0]);var dt=h[4]==="mesh"?.5:.35;n.box(ct[0]-dt,ct[0]+dt,ct[1],ct[1]+W[0]+.5,ct[2]-dt,ct[2]+dt,W[1]),h[4]==="mesh"&&nt===lt-1&&n.box(ht[0]-dt,ht[0]+dt,ht[1],ht[1]+W[0]+.5,ht[2]-dt,ht[2]+dt,W[1])}});var l=pe(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var d=2;d<128;d+=9.14)h.fillRect(d,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(re("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:_e,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var d=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,p=i.gy(h[0],h[1]),S=[i.vx(h[0]),p+.3,i.vz(h[1])],f=[S[0]+Math.cos(u)*(m-.8),p+.3,S[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,d)}),nn(r[d]=r[d]||new Ue,S,f,6.6),n.bar([S[0],p+6.9,S[2]],[f[0],p+6.9,f[2]],.45,d),n.bar([S[0],p+.5,S[2]],[f[0],p+.5,f[2]],.45,d),n.bar([f[0],p+.3,f[2]],[f[0],p+7,f[2]],.45,d)}),i.put(o.mesh(re("#ffffff",{map:a,side:_e}))),Object.keys(r).forEach(function(h){var d=r[h].mesh(Bs(h),!1);d.receiveShadow=!1,i.put(d)}),i.put(n.mesh())}function Uv(i,t){var e=new Ge,n=jn(9),r=pe(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Ue;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,d=a[4]/2,m=0;m<l;m++){var u=m*o/l,p=(m+1)*o/l,S=a[5]*(.94+n()*.12),f=function(x,C){var T=a[0]+c*x-h*C,R=a[1]+h*x+c*C;return[i.vx(T),i.gy(a[0]+c*x,a[1]+h*x),i.vz(R)]},g=f(u,-d),b=f(p,-d),M=f(p,d),v=f(u,d),E=function(x){return[x[0],x[1]+S,x[2]]},y=(p-u)/7,_=S/7;s.quad(v,M,E(M),E(v),[0,0],[y,0],[y,_],[0,_]),s.quad(b,g,E(g),E(b),[0,0],[y,0],[y,_],[0,_]),s.quad(E(v),E(M),E(b),E(g),[0,0],[y,0],[y,d/3.5],[0,d/3.5]),s.quad(g,v,E(v),E(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(M,b,E(b),E(M),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(re("#ffffff",{map:r,side:_e})))}function Fv(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new Pt(c[0],c[1])}),r=new Ta(n,7),s=new _n(r,re("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new tn,o=new he,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function Ov(i,t){for(var e=t.gap33,n=En(i,e,e.z),r=new Ge,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,d=function(k,L){return[c-h*Math.cos(k),2.6+(l-2.6)*Math.sin(k),L]},m=jn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var p=0;p<8;p++)r.bar(d(p*Math.PI/8,u),d((p+1)*Math.PI/8,u),.35,s)}for(var S=0;S<=8;S+=1){var f=d(S*Math.PI/8,-19),g=d(S*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var b=0;b<74;b++)for(var M=m()*m()*1.9+(b%3?0:1.1),v=-19.4+m()*16.8,E=d(M,v),y=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][b%3],x=E[1]+.35,C=y*.9,T=0;T<6;T++){var R=T/6*6.2832+b,U=(T+1)/6*6.2832+b;r.tri([E[0],x+.9,v],[E[0]+C*Math.cos(R),x-.2,v+C*Math.sin(R)],[E[0]+C*Math.cos(U),x-.2,v+C*Math.sin(U)],_),r.tri([E[0],x-.9,v],[E[0]+C*Math.cos(R),x-.2,v+C*Math.sin(R)],[E[0]+C*Math.cos(U),x-.2,v+C*Math.sin(U)],_)}fn(i,n,r.mesh());var J=pe(320,160,function(k){k.clearRect(0,0,320,160);for(var L=0;L<26;L++)for(var B=8+L*12+m()*8,tt=160,W=10+Math.floor(m()*26),rt=0;rt<W;rt++)k.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(L+rt)%4],k.beginPath(),k.arc(B,tt,2.4+m()*2.8,0,7),k.fill(),B+=(m()-.5)*8,tt-=3.4+m()*2},1,1,!0),F=new Ue,D=-e.w/2+.35;F.quad([D,.5,34],[D,.5,-6],[D,15,-6],[D,15,34],[0,0],[1,0],[1,1],[0,1]);var H=F.mesh(re("#ffffff",{map:J,transparent:!0,alphaTest:.4,side:_e}),!1);fn(i,n,H)}function Bv(i,t){var e=new Ge,n=new Ue,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],d=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),p=Math.max(6,Math.round((h-d)/.72)),S=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],b=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,M=c-(m==="t"?b:0);function v(V,I,Y){return[i.vx(o[0]+S*V-f*I),Y,i.vz(o[1]+f*V+S*I)]}function E(V){return h+(d-h)*V/u+.7}for(var y=0;y<p;y++){var _=u*y/p,x=u*(y+1)/p,C=E(_),T=E(x);e.quad(v(_,-M,C),v(x,-M,C),v(x,M,C),v(_,M,C),g[0]),e.quad(v(x,-M,C),v(x,-M,T-.1),v(x,M,T-.1),v(x,M,C),g[1])}if(m==="r"){var R=jn(77),U=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],J=Math.round(u/1.9);[-1,1].forEach(function(V){for(var I=0;I<J;I++){var Y=u*I/J,et=u*(I+1)/J,nt=E(Y)+1.5+R()*.35,ct=E(et)+1.5+R()*.35,ht=V*M,dt=V*(M+b),vt=U[Math.floor(R()*6)],j=U[Math.floor(R()*6)],P=U[Math.floor(R()*6)],G=(nt+E(Y)-1)/2;e.quad(v(Y,ht,nt),v(et,ht,ct),v(et,dt,ct),v(Y,dt,nt),P),[[ht,vt,j],[dt,j,vt]].forEach(function(w){e.quad(v(Y,w[0],G),v(et,w[0],G+ct-nt),v(et,w[0],ct),v(Y,w[0],nt),w[1]),e.quad(v(Y,w[0],nt-7),v(et,w[0],ct-7),v(et,w[0],G+ct-nt),v(Y,w[0],G),w[2])}),I===J-1&&e.quad(v(et,ht,ct-6),v(et,dt,ct-6),v(et,dt,ct),v(et,ht,ct),j),I||e.quad(v(Y,ht,nt-6),v(Y,dt,nt-6),v(Y,dt,nt),v(Y,ht,nt),vt)}});var F=h+.5;[-1,1].forEach(function(V){var I=v(-1.2,V*(M+.8),0);e.box(I[0]-1.25,I[0]+1.25,F-1,F+11,I[2]-1.25,I[2]+1.25,"#5d6166","#777b80")});var D=v(-1.2,-M+.5,F+.5),H=v(-1.2,M-.5,F+.5);nn(n,D,H,8.4),[0,8.6].forEach(function(V){e.bar([D[0],D[1]+V,D[2]],[H[0],H[1]+V,H[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(V){var I=V*M,Y=V*(M+b),et=m==="t"?1:m==="w"?.1:1.4,nt=v(-.6,I,h+.7+et),ct=v(u+.4,I,d+.7+et),ht=v(u+.4,Y,d+.7+et),dt=v(-.6,Y,h+.7+et),vt=m==="t"?"#efe9db":"#efeeea";e.quad(nt,ct,ht,dt,vt),[[nt,ct],[dt,ht]].forEach(function(j){e.quad([j[0][0],j[0][1]-5,j[0][2]],[j[1][0],j[1][1]-5,j[1][2]],j[1],j[0],vt)}),e.quad([ct[0],ct[1]-5,ct[2]],[ht[0],ht[1]-5,ht[2]],ht,ct,vt)});function k(V,I){var Y=v(0,V,h+5.5),et=v(u,V,d+5.5);e.bar(Y,et,.5,r),I&&e.bar([Y[0],Y[1]-2.2,Y[2]],[et[0],et[1]-2.2,et[2]],.3,r);for(var nt=0;nt<=5;nt++){var ct=v(u*nt/5,V,0),ht=E(u*nt/5)-.6;e.box(ct[0]-.25,ct[0]+.25,ht,ht+5.4,ct[2]-.25,ct[2]+.25,r)}}if(m==="t"){k(0,0);var L=u+2.4,B=d+.5;[1.5,2.7,3.9,5].forEach(function(V){e.bar(v(L,-c+.6,B+V),v(L,c-.6,B+V),V>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(V){var I=v(L,V,0);e.box(I[0]-.28,I[0]+.28,B,B+5.2,I[2]-.28,I[2]+.28,r)})}else k(-c+.5,1),k(c-.5,1);if(m==="w"){var tt="#1f5a40",W=h+.7,rt=v(-1.6,-c-.4,W),lt=v(-1.6,c+.4,W);[rt,lt].forEach(function(V){e.box(V[0]-.4,V[0]+.4,W-1,W+10.4,V[2]-.4,V[2]+.4,tt)}),e.bar([rt[0],W+10,rt[2]],[lt[0],W+10,lt[2]],.7,tt),e.bar([rt[0],W+5,rt[2]],[lt[0],W+5,lt[2]],.35,tt),nn(n,[rt[0],W+.4,rt[2]],[lt[0],W+.4,lt[2]],9.2)}});var s=n.mesh(Bs("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],d=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,p){var S=h[(p+1)%4];e.quad(m(u),m(S),d(S),d(u),"#a8a196")}),e.quad(d(h[0]),d(h[1]),d(h[2]),d(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),d=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,p=0;p<m;p++)e.bar([l+h*p*u,o+4.4,c+d*p*u],[l+h*(p+1)*u,o+4.4,c+d*(p+1)*u],.7,p%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+d*a[3]),o+4.2,c+d*a[3]-.7,c+d*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function zv(i,t){(t.chargers||[]).forEach(function(o){var l=En(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new Ge,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(d,m){c.box(.9,1.5,d-.25,d+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,d-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),fn(i,l,c.mesh())});var e=new tn,n=yr([new qi(.35,.5,30,6).translate(0,15,0),new Pn(6,.5,.6).translate(0,30,2.4).rotateY(0),new Pn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new _n(n,re("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=yr([new Pn(8,.5,2.2).translate(0,2.1,0),new Pn(8,2,.4).translate(0,3.4,-1.1),new Pn(.6,2,2).translate(-3,1,0),new Pn(.6,2,2).translate(3,1,0)]),a=new _n(s,re("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function kv(i,t){(t.stops||[]).forEach(function(e,n){var r=En(i,{c:e,ang:e[2]},0),s=new Ge,a=new Ue;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(re("#a9cbd8",{transparent:!0,opacity:.42,side:_e,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),fn(i,r,s.mesh(),n?null:"bus-stop")})}function Gv(i,t){(t.buses||[]).forEach(function(e){var n=En(i,{c:e,ang:e[2]},0),r=new Ge,s=25,a=5.6,o=pe(512,128,function(c,h,d){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,d),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,d-12,h,12)},1,1,!0),l=new Ue;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var d=0;d<10;d++){var m=d/10*6.2832,u=(d+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(re("#ffffff",{map:o,side:_e})))})}function En(i,t,e){var n=new tn;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function fn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Vv(i,t){var e=new Ge,n=new Ue,r=pe(512,256,function(D,H,k){var L=H/22,B=function(W){return k-W*k/13},tt=function(W,rt,lt,V,I){D.fillStyle=I,D.fillRect(W*L,B(V),(rt-W)*L,(V-lt)*k/13)};tt(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(W){var rt=W[0];if(W[1]){tt(rt,rt+4.4,0,3,"#50362c");for(var lt=.6;lt<3;lt+=.75)tt(rt,rt+4.4,lt,lt+.12,"#382520")}tt(rt,rt+4.4,2.9,11,"#8a5538"),[[rt+.45,rt+2.05],[rt+2.35,rt+3.95]].forEach(function(V){var I=D.createLinearGradient(0,B(10.6),0,B(3.3));I.addColorStop(0,"#9fb2bd"),I.addColorStop(.5,"#647783"),I.addColorStop(1,"#3f4e58"),D.fillStyle=I,D.fillRect(V[0]*L,B(10.6),(V[1]-V[0])*L,(10.6-3.3)*k/13)})})},1,1),s=new Ue;function a(D,H){var k=Math.cos(D.ang),L=Math.sin(D.ang);return function(B,tt,W){return[i.vx(D.c[0]+k*B-L*W),H+tt,i.vz(D.c[1]+L*B+k*W)]}}function o(D,H,k){var L=k[4],B=L?k[2]:k[0],tt=L?k[3]:k[1],W=L?k[0]:k[2],rt=L?k[1]:k[3],lt=3,V=(rt-W)/2+lt,I=(W+rt)/2,Y=Math.min(V*.47,13),et=function(P,G,w){return L?D(w,G,P):D(P,G,w)},nt=B-lt,ct=tt+lt,ht=k[5]?nt:nt+V,dt=k[6]?ct:ct-V,vt=Math.hypot(V,Y)/10;ht>dt&&(ht=dt=(ht+dt)/2);var j=H+Y;return[-1,1].forEach(function(P){var G=I+P*V;n.quad(et(nt,H,G),et(ct,H,G),et(dt,j,I),et(ht,j,I),[nt/10,0],[ct/10,0],[dt/10,vt],[ht/10,vt]),e.quad(et(nt,H,G),et(ct,H,G),et(ct,H-1,G),et(nt,H-1,G),"#f3eee4"),e.bar(et(nt,H+.1,G),et(ct,H+.1,G),.8,"#4a342c")}),[[nt,ht,k[5],1],[ct,dt,k[6],-1]].forEach(function(P){var G=P[0],w=G+P[3]*1.5;if(!P[2]){n.tri(et(G,H,I-V),et(G,H,I+V),et(P[1],j,I),[0,0],[V/5,0],[V/10,vt]),e.quad(et(G,H,I-V),et(G,H,I+V),et(G,H-1,I+V),et(G,H-1,I-V),"#f3eee4"),e.bar(et(G,H+.1,I-V),et(G,H+.1,I+V),.8,"#4a342c");return}e.tri(et(w,H-.2,I-V+1.6),et(w,H-.2,I+V-1.6),et(w,j-1.2,I),"#553a2f"),[-1,1].forEach(function(z){e.quad(et(G,H,I+z*V),et(G,j,I),et(G,j-1.6,I),et(G,H-1.4,I+z*V),"#f6f2ea"),e.bar(et(G,H+.1,I+z*V),et(G,j+.1,I),.6,"#4a342c"),e.quad(et(G,H-1.4,I+z*V),et(G,j-1.6,I),et(w,j-1.6,I),et(w,H-1.4,I+z*V),"#ece6da"),e.quad(et(G,H-1.4,I+z*V),et(G,H-1.4,I+z*(V-4)),et(G,H+.2,I+z*(V-4)),et(G,H,I+z*V),"#f6f2ea")})}),e.quad(et(nt,H-.3,I-V),et(ct,H-.3,I-V),et(ct,H-.3,I+V),et(nt,H-.3,I+V),"#efe9dd"),{y:j,a:(ht+dt)/2,l:dt-ht,b:I,P:et}}function l(D,H,k,L,B,tt,W){var rt=D(H,0,k);e.box(rt[0]-tt,rt[0]+tt,rt[1]+L,rt[1]+B,rt[2]-W,rt[2]+W,"#4b3833"),e.box(rt[0]-tt-.35,rt[0]+tt+.35,rt[1]+B,rt[1]+B+.5,rt[2]-W-.35,rt[2]+W+.35,"#372925");for(var lt=0;lt<3;lt++)e.box(rt[0]-tt-.08,rt[0]+tt+.08,rt[1]+B-2.2+lt*.7,rt[1]+B-1.9+lt*.7,rt[2]-W-.08,rt[2]+W+.08,"#2b201d")}function c(D,H){if(D){var k=function(L,B,tt){return[i.vx(D[0]+D[2]*L+D[4]*tt),H+B,i.vz(D[1]+D[3]*L+D[5]*tt)]};e.quad(k(-2.3,.9,.15),k(2.3,.9,.15),k(2.3,10,.15),k(-2.3,10,.15),"#5a3626"),e.quad(k(-2.9,.9,.1),k(2.9,.9,.1),k(2.9,10.6,.1),k(-2.9,10.6,.1),"#f3eee4"),e.slab(k(-5.6,.9,0),k(5.6,.9,0),k(5.6,.9,5.4),k(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(k(-5.8,13,.1),k(5.8,13,.1),k(5.8,10.9,6),k(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(L){e.bar(k(L,.9,5),k(L,11,5),.6,"#5a3a2d")})}}function h(D,H,k,L){for(var B=0;B<D.length;B++){var tt=D[B],W=D[(B+1)%D.length],rt=Math.max(1,Math.round(Math.hypot(W[0]-tt[0],W[1]-tt[1])/22)),lt=[i.vx(tt[0]),H-6,i.vz(tt[1])],V=[i.vx(W[0]),H-6,i.vz(W[1])];e.quad(lt,V,[V[0],H,V[2]],[lt[0],H,lt[2]],"#8d8478"),s.quad([lt[0],H,lt[2]],[V[0],H,V[2]],[V[0],H+k,V[2]],[lt[0],H+k,lt[2]],[0,0],[rt,0],[rt,L],[0,L])}}t.cottages.forEach(function(D,H){h(D.poly,D.z,26,2);var k=a(D.r,D.z),L=D.q.map(function(B){return o(k,26,B)})[0];l(L.P,L.a-Math.min(L.l*.3,9),L.b+4,28,L.y+6,1.5,2.1),l(L.P,L.a+Math.min(L.l*.32,10),L.b-5,27,L.y+2.4,1.3,1.6),c(D.p,D.z)}),d("cottages");function d(D){[e.mesh(),s.mesh(re("#ffffff",{map:r,side:_e})),n.mesh(re("#5e483e",{map:i.roofTex("tile"),side:_e}))].forEach(function(H){H&&(H.userData={id:D,part:D},i.scene.add(H),i.register(D,H))}),e=new Ge,s=new Ue,n=new Ue}var m=t.priv,u=Math.cos(m.ang),p=Math.sin(m.ang),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(D){var H=D[0]*m.len/2,k=D[1]*m.wid/2;return[m.c[0]+u*H-p*k,m.c[1]+p*H+u*k]});h(S,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),d("pool-eco");var b=t.locker,M=En(i,{c:[b[0],b[1]],ang:b[3]},b[2]),v=pe(192,216,function(D,H,k){D.fillStyle="#2c3138",D.fillRect(0,0,H,k),D.strokeStyle="#1b1f24",D.lineWidth=3;var L=H*.58;D.beginPath(),D.moveTo(L,0),D.lineTo(L,k),[.27,.42,.6].forEach(function(B){D.moveTo(0,k*B),D.lineTo(L,k*B)}),[.2,.4,.6,.8].forEach(function(B){D.moveTo(L,k*B),D.lineTo(H,k*B)}),D.stroke(),D.fillStyle="#ffffff",D.textAlign="center",D.font="700 21px Arial",D.fillText("\u041D\u041E\u0412\u0410",L/2,28),D.fillText("\u041F\u041E\u0428\u0422\u0410",L/2,50),D.font="700 27px Arial",D.fillText("61146",L/2,84),D.fillStyle="#d5232d",D.fillRect(L-34,97,26,26),D.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(B){D.fillRect(B[0],B[1],B[2],4)})},1,1,!0),E=new Ge;E.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),E.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),E.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),fn(i,M,E.mesh(),"np-locker");var y=new Ue;[[-1,-1.96],[1,1.96]].forEach(function(D){y.quad([-D[0]*4.7,.6,D[1]],[D[0]*4.7,.6,D[1]],[D[0]*4.7,10.6,D[1]],[-D[0]*4.7,10.6,D[1]],[0,0],[1,0],[1,1],[0,1])}),fn(i,M,y.mesh(re("#ffffff",{map:v,side:_e})),"np-locker");var _=t.tramp,x=En(i,{c:_,ang:-.168},_[2]),C=new Ge,T=13,R=8.6,U=new Ue,J=[[-T,-R],[-T/3,-R],[T/3,-R],[T,-R],[T,R],[T/3,R],[-T/3,R],[-T,R]];C.box(-T,T,3,3.5,-R,R,"#2b3a8c","#2f6fd0"),C.box(-T+1.7,T-1.7,3.5,3.7,-R+1.7,R-1.7,"#1c1e21"),C.box(-T+1.7,-T+2.6,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),C.box(T-2.6,T-1.7,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),J.forEach(function(D,H){for(var k=0;k<14;k+=1.4)C.box(D[0]-.42,D[0]+.42,k,k+1.4,D[1]-.42,D[1]+.42,Math.round(k/1.4)%2?"#ffffff":"#d8242e");for(var L=J[(H+1)%8],B=Math.hypot(L[0]-D[0],L[1]-D[1]),tt=Math.round(B/1.7),W=0;W<tt;W++){var rt=[D[0]+(L[0]-D[0])*W/tt,14,D[1]+(L[1]-D[1])*W/tt],lt=[D[0]+(L[0]-D[0])*(W+1)/tt,14,D[1]+(L[1]-D[1])*(W+1)/tt];C.bar(rt,lt,.8,W%2?"#ffffff":"#d8242e")}ru(U,[D[0],3.8,D[1]],[L[0],3.8,L[1]],10)}),C.bar([T+4,0,0],[T,3.2,0],.7,"#8d9398"),fn(i,x,C.mesh(),"trampoline");var F=U.mesh(i.net("#dfe3e2",.75),!1);F.receiveShadow=!1,x.add(F),Bd(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function Bd(i,t,e,n,r){var s=En(i,t,e+.8),a=new Ge,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",d="#f2c230",m="#2f6fd0",u="#3f9a4a",p="#8a5a3a",S="#7d4fb0";function f(w,z,Q,ut,gt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(Tt){a.box(w+Tt[0]-.4,w+Tt[0]+.4,0,14.5,z+Tt[1]-.4,z+Tt[1]+.4,Q)}),a.box(w-3.8,w+3.8,6,6.6,z-3.8,z+3.8,"#b98b5a"),[-1,1].forEach(function(Tt){a.box(w-3.8,w+3.8,7,9,z+Tt*3.7-.2,z+Tt*3.7+.2,ut)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(Tt,Dt,Lt){var Z=Lt[(Dt+1)%4];a.tri([w+Tt[0],14,z+Tt[1]],[w+Z[0],14,z+Z[1]],[w,14+gt,z],c?"#d4733a":ut)})}function g(w,z,Q,ut,gt){a.slab([w-1.5*(ut?1:0),6.8,z-1.5*(Q?1:0)],[w+1.5*(ut?1:0),6.8,z+1.5*(Q?1:0)],[w+Q+1.5*(ut?1:0),1.2,z+ut+1.5*(Q?1:0)],[w+Q-1.5*(ut?1:0),1.2,z+ut-1.5*(Q?1:0)],.8,gt)}function b(w,z,Q,ut){[-1,1].forEach(function(gt){[-1,1].forEach(function(Tt){a.bar([w+gt*Q/2,0,z+Tt*3.2],[w+gt*Q/2,11.4,z],.8,ut)})}),a.bar([w-Q/2,11.4,z],[w+Q/2,11.4,z],.8,d),[-.24,.24].forEach(function(gt){[-1.2,1.2].forEach(function(Tt){a.bar([w+gt*Q+Tt,11.2,z],[w+gt*Q+Tt,3,z],.18,"#3a3f44")}),a.box(w+gt*Q-1.7,w+gt*Q+1.7,2.6,3.1,z-.9,z+.9,gt>0?m:h)})}function M(w,z,Q){a.box(w-4,w+4,1.8,2.4,z-1.1,z+1.1,p),a.box(w-4,w+4,2.6,4.6,z+.9*Q,z+1.3*Q,p),a.box(w-3.2,w-2.6,0,1.8,z-1,z+1,"#33373b"),a.box(w+2.6,w+3.2,0,1.8,z-1,z+1,"#33373b")}if(c){var v=-o*.3,E=-3;f(v,E,"#5a3626",d,6),f(v+14,E-2,"#5a3626",d,8),f(v+27,E+1,"#5a3626",d,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(w){for(var z=7,Q=0;Q<z;Q++){var ut=w[0]+(w[1]-w[0])*Q/z,gt=w[0]+(w[1]-w[0])*(Q+1)/z,Tt=function(Dt){var Lt=(Dt-w[0])/(w[1]-w[0]);return 6.3+Math.sin(Lt*3.1416)*1.3};a.slab([v+ut,Tt(ut),E+w[2]-2],[v+gt-.1,Tt(gt),E+w[2]-2],[v+gt-.1,Tt(gt),E+w[2]+2],[v+ut,Tt(ut),E+w[2]+2],.5,Q%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Dt){[2.2,3.8].forEach(function(Lt){a.bar([v+ut,Tt(ut)+Lt,E+w[2]+Dt],[v+gt,Tt(gt)+Lt,E+w[2]+Dt],.35,d)})})}});var y=[v+14,E+7.4];a.cyl(y[0],y[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var x=-1.6+_*.36,C=x+.36,T=6.6-_*.39,R=T-.39,U=function(w,z,Q){return[y[0]+z*Math.cos(w),Q,y[1]+z*Math.sin(w)]};a.slab(U(x,1.6,T),U(C,1.6,R),U(C,4.4,R),U(x,4.4,T),.5,h),a.slab(U(x,4.3,T+1.2),U(C,4.3,R+1.2),U(C,4.7,R+1.2),U(x,4.7,T+1.2),1.4,"#b7252b")}g(v+27,E+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(w){a.bar([v+27+w,7.6,E+5],[v+27+w,2,E+15],.5,d)}),g(v-4,E,-8,0,"#b98b5a");var J=o*.24,F=-l*.22,D=34;a.bar([J-D/2,12,F],[J+D/2,12,F],.9,d),[-1,1].forEach(function(w){[-1,1].forEach(function(z){a.bar([J+w*D/2,0,F+z*3.6],[J+w*D/2,12,F],.8,m)}),[3,6,9].forEach(function(z){var Q=3.6*(1-z/12);a.bar([J+w*D/2,z,F-Q],[J+w*D/2,z,F+Q],.5,m)}),[-1,1].forEach(function(z){a.bar([J+w*D/6,0,F+z*3.6],[J+w*D/6,12,F],.8,h)})}),[-D/3,D/3].forEach(function(w){[-3,3].forEach(function(z){a.bar([J+w+z,11.8,F],[J+w+z,3,F-1.6],.35,"#e0722a"),a.bar([J+w+z,11.8,F],[J+w+z,3,F+1.6],.35,"#e0722a")}),[-1,1].forEach(function(z){a.box(J+w-2.8,J+w+2.8,3,3.5,F+z*1.8-.9,F+z*1.8+.9,h),a.box(J+w-2.8,J+w+2.8,3.5,6,F+z*2.7-.2,F+z*2.7+.2,h)}),a.box(J+w-2.4,J+w+2.4,1.6,1.9,F-1.6,F+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(w){[-.9,.9].forEach(function(z){a.bar([J+w+z,11.8,F],[J+w+z,3.2,F],.18,"#3a3f44")}),a.box(J+w-1.2,J+w+1.2,2.8,3.2,F-.8,F+.8,w>0?m:h)});var H=o*.3,k=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(w){a.box(H+w[0]-.4,H+w[0]+.4,0,10.5,k+w[1]-.4,k+w[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(w){a.bar([H+w[0],10.3,k+w[1]],[H+w[2],10.3,k+w[3]],.5,"#4a4f54")}),a.box(H-7,H-6.4,.4,9.4,k-3.4,k+3.4,h);for(var L=0;L<9;L++)a.box(H-6.4,H-6,1.4+L%3*2.8,2.2+L%3*2.8,k-2.4+Math.floor(L/3)*2,k-1.6+Math.floor(L/3)*2,[d,"#ffffff",m][L%3]);for(var B=-6;B<=6;B+=2)a.bar([H+B,0,k-4],[H+B,10.3,k-4],.2,"#2b2e31");for(var tt=2;tt<10;tt+=2)a.bar([H-7,tt,k-4],[H+7,tt,k-4],.2,"#2b2e31");M(0,l*.38,1),M(-o*.32,l*.38,1)}else{var W="#4a5fc0",rt="#d3264f",lt="#b9cc3a",V=-52,I=3.6;f(V,I,W,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(w){a.box(V+9+w[0]-.4,V+9+w[0]+.4,0,10.4,I+w[1]-.4,I+w[1]+.4,S)}),a.box(V+5.2,V+12.8,6,6.6,I-3.8,I+3.8,"#b98b5a"),a.box(V+5.2,V+12.8,7,9.2,I-3.9,I-3.5,rt),g(V,I+4,0,8.6,lt),g(V+12.8,I,9,0,rt),a.cyl(V+9,I+6.4,1.5,1.5,0,6.5,S,10),a.tri([V+5,10.4,I-4],[V+13,10.4,I-4],[V+9,14,I-4],"#5f7fd6"),a.tri([V+5,10.4,I+4],[V+13,10.4,I+4],[V+9,14,I+4],"#5f7fd6"),a.quad([V+5,10.4,I-4],[V+9,14,I-4],[V+9,14,I+4],[V+5,10.4,I+4],"#4d6cc8"),a.quad([V+13,10.4,I-4],[V+9,14,I-4],[V+9,14,I+4],[V+13,10.4,I+4],"#7391e2");var Y=-27,et=-3;a.box(Y-2,Y+1.6,5.4,6,et-1.8,et+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(w){a.box(Y+w[0]-.3,Y+w[0]+.3,0,9,et+w[1]-.3,et+w[1]+.3,rt)}),a.slab([Y+1.6,5.8,et-1.4],[Y+1.6,5.8,et+1.4],[Y+10.4,1,et+1.4],[Y+10.4,1,et-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(w){a.bar([Y+1.6,6.8,et+w],[Y+10.4,1.8,et+w],.5,rt),a.bar([Y-5,0,et+w],[Y-2,5.6,et+w],.5,m)});for(var nt=1;nt<5;nt++)a.box(Y-5+nt*.62-.2,Y-5+nt*.62+.3,nt*1.15,nt*1.15+.35,et-1.5,et+1.5,d);for(var ct=-26,ht=9.4,dt=0;dt<12;dt++){var vt=dt/12*6.2832,j=(dt+1)/12*6.2832;a.tri([ct,2,ht],[ct+5.6*Math.cos(vt),1.8,ht+5.6*Math.sin(vt)],[ct+5.6*Math.cos(j),1.8,ht+5.6*Math.sin(j)],[rt,"#ffffff",m,"#ffffff",d,"#ffffff",S,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][dt]),a.bar([ct+5.5*Math.cos(vt),4.6,ht+5.5*Math.sin(vt)],[ct+5.5*Math.cos(j),4.6,ht+5.5*Math.sin(j)],.35,dt%2?m:rt),dt%3===0&&a.bar([ct+5.5*Math.cos(vt),1.8,ht+5.5*Math.sin(vt)],[ct+5.5*Math.cos(vt),4.6,ht+5.5*Math.sin(vt)],.35,m)}a.cyl(ct,ht,.5,.5,0,4.4,"#8d9398"),b(-7,-1.6,15,m),[-1,1].forEach(function(w){a.bar([-7+w*7.5,0,-1.6-3.2],[-7+w*7.5,0,-1.6+3.2],.5,d)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(w,z){var Q=Math.cos(w[2]),ut=Math.sin(w[2]),gt=function(Lt,Z){return[w[0]+Q*Lt-ut*Z,w[1]+ut*Lt+Q*Z]};a.poly([gt(-4.6,-.6),gt(4.6,-.6),gt(4.6,.6),gt(-4.6,.6)],0,10.4,z===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var Tt=0;Tt<9;Tt++){var Dt=gt(-3.4+Tt%3*3.2+(Tt>2&&Tt<6?1:0),.75);a.box(Dt[0]-.5,Dt[0]+.5,1.6+Math.floor(Tt/3)*3,2.5+Math.floor(Tt/3)*3,Dt[1]-.35,Dt[1]+.35,[rt,d,u,"#ffffff","#e8742a"][(Tt+z)%5])}});var P=9,G=3.8;a.box(P-8,P+1,1.2,4.6,G-2,G+2,u),a.box(P+1,P+6,1.2,3.6,G-2.2,G+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(w){a.box(P+w[0]-.3,P+w[0]+.3,3.6,8.4,G+w[1]-.3,G+w[1]+.3,"#2f7f3b")}),a.box(P+.4,P+6.6,8.4,9.2,G-2.8,G+2.8,u),a.cyl(P-6,G,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(P-8.4,P-8,1.6,4,G-1.6,G+1.6,d),[-6.4,-3,3.4].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(P+w,G+z,1.1,1.1,.2,2.3,d)})}),a.box(P+7.4,P+13,1.2,3.8,G-2,G+2,"#4fb05b"),[8.8,11.8].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(P+w,G+z,1.1,1.1,.2,2.3,d)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(w){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(z,Q){var ut=-1.6+Q*.8;w[2]?a.box(w[0]+ut-.3,w[0]+ut+.3,2.1,2.5,w[1]-4.6,w[1]+4.6,z):a.box(w[0]-4.6,w[0]+4.6,2.1,2.5,w[1]+ut-.3,w[1]+ut+.3,z)}),[-3.4,3.4].forEach(function(z){w[2]?a.box(w[0]-1.6,w[0]+1.6,0,2.1,w[1]+z-.3,w[1]+z+.3,"#4a4f54"):a.box(w[0]+z-.3,w[0]+z+.3,0,2.1,w[1]-1.6,w[1]+1.6,"#4a4f54")})})}fn(i,s,a.mesh(),n)}function Hv(i,t){var e=t.s43,n,r;r=En(i,e.pool,0),n=new Ge;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(j){n.box(j[0],j[1],0,1.5,j[2],j[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(j){[-1,1].forEach(function(P){n.bar([j[0]+P,1.4,j[1]+1.2],[j[0]+P,4.2,j[1]+.6],.3,"#c5cace"),n.bar([j[0]+P,4.2,j[1]+.6],[j[0]+P,1,j[1]-1],.3,"#c5cace")})});function l(j,P,G,w){var z=Math.cos(G),Q=Math.sin(G),ut=function(gt,Tt,Dt){return[j+z*gt-Q*Dt,Tt,P+Q*gt+z*Dt]};n.slab(ut(-3.6,2,-1.45),ut(1.6,2,-1.45),ut(1.6,2,1.45),ut(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(ut(1.6,2,-1.45),ut(4.4,4.3,-1.45),ut(4.4,4.3,1.45),ut(1.6,2,1.45),.6,w?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(ut(-3.2,2.3,-1.2),ut(1.4,2.3,-1.2),ut(1.4,2.3,1.2),ut(-3.2,2.3,1.2),.3,w?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(gt){[-1.1,1.1].forEach(function(Tt){var Dt=ut(gt,0,Tt);n.box(Dt[0]-.2,Dt[0]+.2,.6,1.8,Dt[2]-.2,Dt[2]+.2,"#9aa0a5")})})}function c(j,P,G){G=G||5.6,n.box(j-.25,j+.25,.6,12,P-.25,P+.25,"#8d9398"),[[-G,-G],[G,-G],[G,G],[-G,G]].forEach(function(w,z,Q){var ut=Q[(z+1)%4],gt=[j+w[0],9.6,P+w[1]],Tt=[j+ut[0],9.6,P+ut[1]];n.tri(gt,Tt,[j,12.6,P],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][z]),n.quad([gt[0],8.7,gt[2]],[Tt[0],8.7,Tt[2]],Tt,gt,"#cdd5da"),n.tri([j,9.5,P],[Tt[0],9.5,Tt[2]],[gt[0],9.5,gt[2]],"#b9c1c6")})}function h(j,P,G){var w=Math.abs(Math.cos(G))>.5,z=w?4.4:3.6,Q=w?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(ut){n.box(j+ut[0]*z-.3,j+ut[0]*z+.3,.6,9.4,P+ut[1]*Q-.3,P+ut[1]*Q+.3,"#f2f0ea")}),n.box(j-z-.5,j+z+.5,9.4,10,P-Q-.5,P+Q+.5,"#fbfaf6"),n.box(j-z+.6,j+z-.6,1,2.6,P-Q+.8,P+Q-.8,"#e9e5da","#ffffff"),n.box(j-z+.4,j+z-.4,2.6,4.6,P-Q+.4,P-Q+1,"#d9d4c7")}var d=s+6,m;for(m=0;m<4;m++)c(-d+(m+.5)*2*d/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-d+2+m*(2*d-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(j){c(j,a+9,4.9)}),m=0;m<14;m++){var u=-d+1+m*(2*d-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),fn(i,r,n.mesh(),"pool"),Bd(i,e.kids2,0,"kids2","pool"),Wv(i,e.cafe);for(var p=En(i,e.cafe,0),S=new Ge,f=e.cafe.len/2,g=e.cafe.wid/2,b=Math.sin(e.cafe.ang)>=0?1:-1,M=0;M<5;M++){var v=b*(-f*.78+M*f*.38),E=b*(g+5.2);S.box(v-1.5,v+1.5,3.6,4,E-1.5,E+1.5,"#8d9499","#b4babd"),S.box(v-.25,v+.25,.6,3.6,E-.25,E+.25,"#6d7479"),[-2.6,2.6].forEach(function(j){S.box(v-.9,v+.9,.6,2.3,E+j-.8,E+j+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(j,P){S.box(Math.min(b*(f-1),b*(f+3+P*2.2)),Math.max(b*(f-1),b*(f+3+P*2.2)),0,j[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),S.box(Math.min(b*(f+.4),b*(f+2.6)),Math.max(b*(f+.4),b*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(j){var P=b*(f+5),G=b*(g+3)+j*1.9;[-1.7,1.7].forEach(function(w){for(var z=0;z<8;z++)S.bar([P+w+1.1*Math.cos(z*.7854),1.7+1.1*Math.sin(z*.7854),G],[P+w+1.1*Math.cos(z*.7854+.7854),1.7+1.1*Math.sin(z*.7854+.7854),G],.2,"#2b2e32")}),S.bar([P-1.7,1.7,G],[P-.3,3.2,G],.22,"#33567a"),S.bar([P-.3,3.2,G],[P+1.2,3.4,G],.22,"#33567a"),S.bar([P+1.2,3.8,G],[P+1.7,1.7,G],.22,"#33567a")}),fn(i,p,S.mesh(),"cafe"),r=En(i,e.terrace,0),n=new Ge;for(var y=e.terrace.len/2,_=e.terrace.wid/2,x=_,C=0;C<5;C++){var T=-y+(C+.5)*2*y/5;c(T,x-8.4,y/5-.7),[-1,1].forEach(function(j){n.box(T-4,T+4,1,2.8,x-8.4+j*5-.9,x-8.4+j*5+.9,"#8a6a4c","#e9e2d2")}),n.box(T-2,T+2,3,3.5,x-10,x-6.8,"#7a5a3f"),n.box(T-.3,T+.3,1,3,x-8.7,x-8.1,"#54483d")}n.box(-y,y,.9,5,x-.9,x,"#e9eaea","#f6f6f4");for(var R=0;R<5;R++){var U=-y+(R+.5)*2*y/5,J=-_+9;n.cyl(U,J,.3,.3,.8,3.3,"#7d858b",6),n.cyl(U,J,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(j){var P=j*1.5708+.6;n.box(U+4*Math.cos(P)-.9,U+4*Math.cos(P)+.9,.8,2.5,J+4*Math.sin(P)-.9,J+4*Math.sin(P)+.9,"#9aa3a9","#c7ced2")})}fn(i,r,n.mesh(),"cafe"),Xv(i,e.field),n=new Ge;var F=e.bbq[0].map(function(j){return[i.vx(j[0]),i.vz(j[1])]}),D=function(j,P){var G=F[0][0]*(1-j)+F[1][0]*j,w=F[0][1]*(1-j)+F[1][1]*j,z=F[3][0]*(1-j)+F[2][0]*j,Q=F[3][1]*(1-j)+F[2][1]*j;return[G*(1-P)+z*P,w*(1-P)+Q*P]};[.18,.4,.62,.84].forEach(function(j,P){var G=D(j,.62);n.box(G[0]-5,G[0]+5,2.9,3.5,G[1]-1.7,G[1]+1.7,"#ffffff"),n.box(G[0]-4,G[0]-3.4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),n.box(G[0]+3.4,G[0]+4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),[-1,1].forEach(function(w){n.box(G[0]-4.6,G[0]+4.6,1.8,2.2,G[1]+w*3.3-.7,G[1]+w*3.3+.7,"#a0714a")}),P%2&&H(G[0],G[1])});function H(j,P){n.box(j-.2,j+.2,3,11,P-.2,P+.2,"#8d9398"),n.box(j-5,j+5,11,11.5,P-4,P+4,"#ffffff")}var k=D(.22,.05),L=D(.8,.05);n.bar([k[0],1.2,k[1]],[L[0],1.2,L[1]],2.2,"#cbbf a6".replace(" ",""));for(var B=0;B<5;B++)n.bar([k[0],2.6+B*1.6,k[1]],[L[0],2.6+B*1.6,L[1]],1.55,B%2?"#d8ccb2":"#c6b99c");n.bar([k[0],10.4,k[1]],[L[0],10.4,L[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(j){var P=D(j,.16);n.box(P[0]-3,P[0]+3,.8,4.2,P[1]-1.4,P[1]+1.4,"#7f7a72","#33363a"),n.box(P[0]+1.4,P[0]+2.8,4.2,10,P[1]-1.1,P[1]+.5,"#8e877d"),n.box(P[0]-2.4,P[0]+1,4.2,4.6,P[1]-1,P[1]+1,"#c2512a")});var tt=n.mesh();tt.userData={id:"bbq"},i.scene.add(tt),i.register("bbq",tt),r=En(i,{c:e.plaza,ang:0},0),n=new Ge,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var W=0;W<20;W++)if(W%5!==0){var rt=W/20*6.2832,lt=(W+1)/20*6.2832;n.slab([7.4*Math.cos(rt),2.8,7.4*Math.sin(rt)],[7.4*Math.cos(lt),2.8,7.4*Math.sin(lt)],[5.6*Math.cos(lt),2.8,5.6*Math.sin(lt)],[5.6*Math.cos(rt),2.8,5.6*Math.sin(rt)],1.8,"#9a6a44")}e.ham.forEach(function(j,P){var G=j[0]-e.plaza[0],w=j[1]-e.plaza[1],z=-.825*5.4,Q=.565*5.4,ut=.565*1.7,gt=.825*1.7;[-1,1].forEach(function(fe){n.bar([G+fe*z,.8,w+fe*Q],[G+fe*z*1.22,8.2,w+fe*Q*1.22],.55,"#6b4a33")});for(var Tt=0;Tt<6;Tt++){var Dt=function(fe){return[G+z*(fe/3-1),2.8+3.4*Math.pow(fe/3-1,2),w+Q*(fe/3-1)]},Lt=Dt(Tt),Z=Dt(Tt+1),Me=.35+.65*Math.sin(Tt/6*3.1416),Ut=.35+.65*Math.sin((Tt+1)/6*3.1416);n.quad([Lt[0]+ut*Me,Lt[1],Lt[2]+gt*Me],[Z[0]+ut*Ut,Z[1],Z[2]+gt*Ut],[Z[0]-ut*Ut,Z[1],Z[2]-gt*Ut],[Lt[0]-ut*Me,Lt[1],Lt[2]-gt*Me],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][P%4])}}),fn(i,r,n.mesh()),e.swg.forEach(function(j){var P=En(i,{c:j,ang:j[2]},0),G=new Ge;[-4.4,4.4].forEach(function(w){[-1,1].forEach(function(z){G.bar([w,.8,z*2.6],[w,8.6,z*.7],.5,"#e9e6df")})}),G.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),G.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),G.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(w){G.bar([w,8.6,0],[w,3,.6],.22,"#7d858b")}),fn(i,P,G.mesh())});var V=En(i,e.gym,.9),I=new Ge;[-7,0,7].forEach(function(j,P){var G=P%2?"#e0b23a":"#2f7d4f";I.box(j-.5,j+.5,0,7.4,-.5,.5,G),I.box(j-1.9,j+1.9,6.6,7.2,-.3,.3,G),P===1?(I.bar([j,3,0],[j,1,2.8],.5,"#3a3f44"),I.box(j-1.6,j+1.6,.8,1.2,2,3.6,"#3a3f44")):(I.box(j-1.1,j+1.1,2.2,2.7,1.2,3,"#3a3f44"),I.bar([j,2.4,0],[j,2.4,2],.5,"#3a3f44"),I.box(j-1,j+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),fn(i,V,I.mesh()),e.cano.forEach(function(j,P){var G=En(i,j,0),w=new Ge,z=j.len/2+1.5,Q=j.wid/2+2,ut=12.4,gt=Math.round(j.len/23);w.slab([-z,ut+1.8,-Q],[z,ut+1.8,-Q],[z,ut+.4,Q],[-z,ut+.4,Q],1,"#69615d","#2f3235");for(var Tt=0;Tt<=gt;Tt++){var Dt=-z+1+Tt*(2*z-2)/gt;w.box(Dt-.5,Dt+.5,0,ut+.6,-Q+1,-Q+2,"#2f3235"),w.box(Dt-.5,Dt+.5,0,ut-.4,Q-5,Q-4,"#2f3235"),w.box(Dt-.35,Dt+.35,ut-.9,ut-.2,-Q+1,Q-.5,"#2f3235")}for(var Lt=0;Lt<2*z;Lt+=2.4)w.quad([-z+Lt,ut+1.95,-Q],[-z+Lt+.5,ut+1.95,-Q],[-z+Lt+.5,ut+.55,Q],[-z+Lt,ut+.55,Q],"#57504c");if(P){w.box(-z+1.5,z-2,0,9.6,Q-3.4,Q-2.4,"#d9cfbb","#cfc4ae");for(var Z=1.8;Z<9;Z+=2)w.box(-z+1.5,z-2,Z,Z+.14,Q-2.45,Q-2.3,"#b9ad97");var Me=new Te(new Ln(22,4.4),re("#ffffff",{map:pe(512,104,function(ne,ve,X){ne.fillStyle="#3a2c22",ne.fillRect(0,0,ve,X),ne.fillStyle="#fff",ne.font="700 74px Arial",ne.textAlign="center",ne.textBaseline="middle",ne.fillText("PARKING",ve/2,X*.54)},1,1,!0)}));Me.position.set(z+.6,ut+2.6,0),Me.rotation.y=Math.PI/2,G.add(Me),w.box(z-.2,z+.5,ut+.4,ut+4.8,-11.2,11.2,"#3a2c22")}if(!P){w.box(z-.6,z+.8,0,ut+.2,-Q-1,Q+1.6,"#4a4138");for(var Ut=0;Ut<20;Ut++)for(var fe=0;fe<6;fe++){var Bt=-Q+1.9+Ut*(2*Q-3)/19,We=function(ne){return Bt+.42*Math.sin(ne*1.15+Ut*.35)};w.bar([z+.95,2.3+fe*.9,We(fe)],[z+.95,3.2+fe*.9,We(fe+1)],.42,Ut%2?"#d9a93a":"#ecc868")}w.box(z+.7,z+.9,2,7.8,-Q+.8,Q-.2,"#2b2724")}G.add(w.mesh())});var Y=En(i,{c:e.kpp,ang:e.kpp[2]},.55),et=new Ge;et.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),et.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),et.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(j){et.box(-3.2,3.2,4.4,8.4,Math.min(j*3.9,j*4.05),Math.max(j*3.9,j*4.05),"#54483a"),et.box(-.15,.15,4.4,8.4,Math.min(j*4,j*4.15),Math.max(j*4,j*4.15),"#c9c3bd")}),et.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),et.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),fn(i,Y,et.mesh()),r=En(i,e.wash,0),n=new Ge,s=e.wash.len/2,a=e.wash.wid/2;var nt="#453b34",ct="#7d7167",ht=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,nt,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[ht-3.6,ht+3.6],[s-1.6,s]].forEach(function(j){n.box(j[0],j[1],0,11.4,a-1.6,a+.6,ct)}),[-s,s-1].forEach(function(j){n.box(j,j+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(ht-.5,ht+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(ht-1.9,ht+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var dt=-2.6;dt<2.7;dt+=.7)n.box(ht+dt,ht+dt+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,ht-3.6],[ht+3.6,s-1.6]].forEach(function(j){for(var P=9.2;P<11.2;P+=.7)n.box(j[0],j[1],P,P+.28,a-.2,a+.3,"#5d6468");var G=(j[0]+j[1])/2;n.box(G-3.4,G+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(j[0]+.2,j[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var w=j[0];w<j[1];w+=1.6)n.box(w,w+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),fn(i,r,n.mesh(),"wash");var vt=new Te(new Ln(2*s,5),re("#ffffff",{map:pe(1024,120,function(j,P,G){j.fillStyle="#453b34",j.fillRect(0,0,P,G),j.fillStyle="#f3efe8",j.font='500 56px "Segoe UI", Arial, sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("Self-service car wash",P*.5,G*.42),j.fillStyle="#e08a2a",j.font="700 40px Arial, sans-serif",j.fillText("1",P*.22,G*.82),j.fillText("2",P*.76,G*.82)},1,1,!0)}));vt.position.set(0,14.7,a+1.75),fn(i,r,vt,"wash"),Yv(i,e.dogs)}function Wv(i,t){var e=En(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Ge,l=new Ue,c=(a-s)/r,h=-1,d=Math.sin(t.ang);h=d>=0?1:-1,[-1,1].forEach(function(b){o.quad([-n,0,b*r],[n,0,b*r],[n,s,b*r],[-n,s,b*r],"#dde1e4");for(var M=1;M<14;M++){var v=-n+M*n/7;o.box(v-.1,v+.1,.6,s-.3,b*r-.1,b*r+.12*b,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,b*r-.1,b*r+.3*b,"#565c62")});var m=pe(256,384,function(b,M,v){f(b,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.font="500 30px Arial",b.fillText("CAFE",M*.64,v*.5),b.font="italic 900 54px Arial",b.fillText("43",M*.64,v*.605)},1,1,!0),u=pe(256,384,f,1,1,!0),p=h*(n-1.2),S=new Ue;function f(b,M,v){var E=b.createLinearGradient(0,0,0,v);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),b.fillStyle=E,b.fillRect(0,0,M,v),b.fillStyle="#3a332d";for(var y=0;y<=M;y+=42)b.fillRect(y-2,0,5,v);[.62,.81].forEach(function(_){b.fillRect(0,v*_,M,5)}),b.fillStyle="#ffffff",b.fillRect(M*.36,v*.7,M*.28,5),b.fillRect(M*.36,v*.7,5,v),b.fillRect(M*.64,v*.7,5,v)}S.quad([-p,0,-h*r],[-p,0,h*r],[-p,s,h*r],[-p,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),S.tri([-p,s,-h*r],[-p,s,h*r],[-p,a,0],[0,s/a],[1,s/a],[.5,1]),fn(i,e,S.mesh(re("#ffffff",{map:u,roughness:.12,metalness:.4,side:_e})),"cafe"),l.quad([p,0,h*r],[p,0,-h*r],[p,s,-h*r],[p,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([p,s,h*r],[p,s,-h*r],[p,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(b){if(o.slab([-g,s-c*1.4,b*(r+1.4)],[g,s-c*1.4,b*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(x){o.slab([x*g-.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,a+1.4,0],[x*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(x*g-.9,x*g+.9,0,s,b*(r+.6)-.8,b*(r+.6)+.8,"#fbfbf8")}),b===h)for(var M=-n+1.6;M<n-5;M+=7.2)for(var v=0;v<2;v++){var E=.16+v*.4,y=E+.34,_=function(x,C){return[x,s-c*1.4+(a+1-s+c*1.4)*C+.5,b*(r+1.4)*(1-C)]};o.slab(_(M,E),_(M+6.4,E),_(M+6.4,y),_(M,y),.4,"#7f8cc0","#e6e9ee")}}),fn(i,e,o.mesh(),"cafe"),fn(i,e,l.mesh(re("#ffffff",{map:m,roughness:.12,metalness:.4,side:_e})),"cafe")}function Xv(i,t){var e=En(i,t,0),n=t.len/2,r=t.wid/2,s=new Ue,a=new Ge,o=function(p,S,f,g){a.quad([p,1.1,f],[S,1.1,f],[S,1.1,g],[p,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,d=(c+1)/24*6.2832,m=function(p,S){return[p*Math.cos(S),1.1,p*Math.sin(S)]};a.quad(m(5,h),m(5,d),m(4.6,d),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(p){var S=function(y,_,x,C,T){for(var R=0;R<T;R++){var U=x+(C-x)*R/T,J=x+(C-x)*(R+1)/T,F=function(D,H){return[y-p*D*Math.cos(H),1.1,D*Math.sin(H)]};a.quad(F(_,U),F(_,J),F(_-l,J),F(_-l,U),"#f6f6f2")}},f=p*(n-1.5),g=p*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(y){o(Math.min(g,f),Math.max(g,f),y-l/2,y+l/2)}),S(g,3.8,-1.5708,1.5708,12),S(p*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(y){o(Math.min(p*(n-4),f),Math.max(p*(n-4),f),y-l/2,y+l/2)});for(var b=0;b<8;b++){var M=b/8*6.2832,v=(b+1)/8*6.2832,E=p*(n-2.6);a.bar([E+1.1*Math.cos(M),13,1.1*Math.sin(M)],[E+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(y){a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,.8,9,y-.3,y+.3,"#ffffff")}),a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(p*(n-.6)-.15,p*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(p){var S=Math.hypot(p[2]-p[0],p[3]-p[1]),f=Math.round(S/12);ru(s,[p[0],.8,p[1]],[p[2],.8,p[3]],17);for(var g=0;g<f;g++){var b=p[0]+(p[2]-p[0])*g/f,M=p[1]+(p[3]-p[1])*g/f;a.box(b-.24,b+.24,0,18.4,M-.24,M+.24,"#3f5348")}a.box(Math.min(p[0],p[2])-.2,Math.max(p[0],p[2])+.2,17.6,18,Math.min(p[1],p[3])-.2,Math.max(p[1],p[3])+.2,"#3f5348"),a.cyl(p[0],p[1],.5,.4,0,34,"#c5cace",6),a.box(p[0]-2,p[0]+2,33,35,p[1]-.6,p[1]+.6,"#eef1f2")}),fn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function ru(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function Yv(i,t){var e=En(i,t,0),n=t.len/2,r=t.wid/2,s=new Ge,a=new Ue,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,x,C,T){nn(a,[_,.8,x],[C,.8,T],7),s.box(_-.35,_+.35,0,8.4,x-.35,x+.35,o),s.box(C-.35,C+.35,0,8.4,T-.35,T+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),nn(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var x=-n*.25+_*4.4;s.box(x-.2,x+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(x-.2,x+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(x-.15,x+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var d=0;d<6;d++)s.box(n*.14+d*1.8,n*.14+d*1.8+.35,.8,4.6,r*.5,r*.5+.35,d%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,p=(m+1)/8*3.1416,S=function(_,x){return[_,.9+2*Math.sin(x),-r*.3+2*Math.cos(x)]};s.quad(S(-n*.3,u),S(n*.06,u),S(n*.06,p),S(-n*.3,p),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],b=function(_,x,C,T,R){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(U){for(var J=[_+(g[0]*U[0]+f[0]*U[1])*C,x+(g[1]*U[0]+f[1]*U[1])*C],F=16,D=function(k){var L=Math.cos(k)*U[2]*C,B=Math.sin(k)*U[3]*C;return[J[0]+g[0]*L+f[0]*B,R,J[1]+g[1]*L+f[1]*B]},H=0;H<F;H++)s.tri([J[0],R,J[1]],D(H/F*6.2832),D((H+1)/F*6.2832),T)})};b(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function M(_,x,C,T,R,U){var J=Math.cos(C),F=Math.sin(C),D=function(H,k,L,B,tt,W,rt){var lt=function(V,I){return[_+(J*V-F*I)*U,.95+B*U,x+(F*V+J*I)*U]};s.slab(lt(H,tt),lt(k,tt),lt(k,W),lt(H,W),(B-L)*U,rt)};D(-1.9,1.7,1.5,3,-.65,.65,T),D(1.5,3,2.7,4.2,-.6,.6,T),D(3,3.8,2.8,3.4,-.35,.35,R),D(1.6,2.1,4.2,4.8,-.6,-.2,R),D(1.6,2.1,4.2,4.8,.2,.6,R),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(H){D(H[0],H[0]+.5,0,1.6,H[1],H[1]+.4,T)}),D(-2.8,-1.8,2.8,3.2,-.2,.2,R)}M(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),M(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),M(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=pe(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(x){_.beginPath(),_.ellipse(x[0],x[1],x[2],x[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),E=new Te(new Ln(10.4,7.2),re("#ffffff",{map:v,side:_e}));E.position.set(n*.3,7.6,r+1.1),fn(i,e,E,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),fn(i,e,s.mesh(),"dogs");var y=a.mesh(Bs(o),!1);y.receiveShadow=!1,e.add(y)}function Zv(i,t){for(var e=t.m33.poly,n=38,r=new Ge,s=new Ue,a=pe(512,256,function(b,M,v){b.fillStyle="#eff0ee",b.fillRect(0,0,M,v),b.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<M;E+=42)b.fillRect(E,0,2,v);b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v*.2),b.fillRect(0,v*.62,M,v*.035),b.fillStyle="#9a9d9f",b.fillRect(0,v*.92,M,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var d=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(d+30+u*34,d+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(d+b[0],d+b[0]+16,n-2,n+6,m+b[1],m+b[1]+11,"#a7abad")});var p=i.vz(521.5),S=i.vx(1480);r.box(S-40,S+40,0,27,p-2,p+7,"#2e9b4a"),r.box(S-33,S+33,0,19,p+6.6,p+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(S-33+f*11-.4,S-33+f*11+.4,0,19,p+7.2,p+7.8,"#e9eceb");r.box(S-46,S+46,0,.8,p,p+16,"#cfcbc2","#d9d5cb");var g=pe(1024,200,function(b,M,v){b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",M*.25,v*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",M*.68,v*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",M*.68,v*.7)},1,1,!0);[[S,33,p+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var M=new Te(new Ln(b[4],b[4]*.195),re("#ffffff",{map:g,side:_e}));M.position.set(b[0],b[1],b[2]),M.rotation.y=b[3],M.userData={id:"m33"},i.scene.add(M),i.register("m33",M)}),[s.mesh(re("#ffffff",{map:a,side:_e})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function Jv(i,t){var e=13,n=new Ge,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,E,y){return pe(128,64,function(_){if(_.fillStyle=v,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",y){_.fillRect(0,16,128,30),_.fillStyle=E,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var x=0;x<128;x+=21)_.fillRect(x,16,3,30)}else[10,74].forEach(function(C){_.fillStyle="#ffffff",_.fillRect(C,13,44,36),_.fillStyle=E,_.fillRect(C+3,16,18,30),_.fillRect(C+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return pe(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var E=0;E<128;E+=21)v.fillRect(E,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var E=v.fl*e,y=v.poly,_=r[v.st]=r[v.st]||new Ue,x=y.map(function(Ut){return[i.vx(Ut[0]),i.vz(Ut[1])]}),C=v.st==="hall",T=0;T<x.length;T++){var R=x[T],U=x[(T+1)%x.length],J=Math.max(.4,Math.hypot(U[0]-R[0],U[1]-R[1])/(C?40:30)),F=C?1:v.fl;_.quad([R[0],0,R[1]],[U[0],0,U[1]],[U[0],E,U[1]],[R[0],E,R[1]],[0,0],[J,0],[J,F],[0,F])}if(C){var D=[x[0],x[1],x[5],x[6]],H=function(Ut,fe,Bt){return[Ut[0]+(fe[0]-Ut[0])*Bt,Ut[1]+(fe[1]-Ut[1])*Bt]},k=function(Ut,fe,Bt){var We=H(H(D[0],D[1],fe),H(D[3],D[2],fe),Ut);return[We[0],Bt,We[1]]};n.poly(x,E-.1,E+1.6,"#d5d4ce","#6f767c"),n.quad(k(.03,.06,E+1.8),k(.97,.06,E+1.8),k(.97,.2,E+1.8),k(.03,.2,E+1.8),"#4d545a"),n.quad(k(.02,.2,E+1.9),k(.98,.2,E+1.9),k(.98,.3,E+1.9),k(.02,.3,E+1.9),"#c3c8ca");for(var L=0;L<=11;L++)n.bar(k(.03+L*.0855,0,E*.35),k(.03+L*.0855,.2,E+2.2),1.5,"#c9cccc");for(var B=1;B<9;B++)n.bar(k(B/9,.32,E+1.8),k(B/9,.98,E+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var tt=x[0],W=null,rt=[0,1].map(function(Ut){return Math.hypot(x[(Ut+1)%4][0]-x[Ut][0],x[(Ut+1)%4][1]-x[Ut][1])});C&&(x=[x[0],x[1],x[5],x[6]]),v.id==="west"&&(x=x.slice(0,4)),v.id==="ne"&&(x=[x[0],x[1],x[2],x[3]]);var lt=[0,1,2,3].map(function(Ut){return Math.hypot(x[(Ut+1)%4][0]-x[Ut][0],x[(Ut+1)%4][1]-x[Ut][1])}),V=lt[0]+lt[2]>lt[1]+lt[3]?0:1,I=function(Ut){return x[(Ut+V)%4]},Y=[(I(0)[0]+I(3)[0])/2,(I(0)[1]+I(3)[1])/2],et=[(I(1)[0]+I(2)[0])/2,(I(1)[1]+I(2)[1])/2],nt=C?7:6,ct=function(Ut,fe){return[Ut[0]+(Ut[0]-fe[0])*.035,E+.2,Ut[1]+(Ut[1]-fe[1])*.035]},ht=[(Y[0]+et[0])/2,(Y[1]+et[1])/2];n.slab(ct(I(0),ht),ct(I(1),ht),[et[0],E+nt,et[1]],[Y[0],E+nt,Y[1]],.8,l[v.st]),n.slab(ct(I(3),ht),ct(I(2),ht),[et[0],E+nt,et[1]],[Y[0],E+nt,Y[1]],.8,l[v.st]),n.tri([I(0)[0],E,I(0)[1]],[I(3)[0],E,I(3)[1]],[Y[0],E+nt,Y[1]],"#e8e0c8"),n.tri([I(1)[0],E,I(1)[1]],[I(2)[0],E,I(2)[1]],[et[0],E+nt,et[1]],"#e8e0c8");for(var dt=1;dt<(C?14:9);dt++){var vt=dt/(C?14:9),j=function(Ut,fe){return[Ut[0]+(fe[0]-Ut[0])*vt,Ut[1]+(fe[1]-Ut[1])*vt]},P=j(I(0),I(1)),G=j(Y,et),w=j(I(3),I(2));n.bar([P[0],E+.5,P[1]],[G[0],E+nt+.3,G[1]],.5,C?"#545b61":"#c9a24f"),n.bar([w[0],E+.5,w[1]],[G[0],E+nt+.3,G[1]],.5,C?"#545b61":"#c9a24f")}}else if(n.poly(x,E-.1,E+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var z=1;z<8;z++){var Q=z/8,ut=function(Ut,fe){return[Ut[0]+(fe[0]-Ut[0])*Q,Ut[1]+(fe[1]-Ut[1])*Q]},gt=ut(x[0],x[1]),Tt=ut(x[3],x[2]);n.bar([gt[0],E+3,gt[1]],[Tt[0],E+3,Tt[1]],2.4,z%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Dt=x[0],Lt=x[1],Z=(Dt[0]+Lt[0])/2,Me=(Dt[1]+Lt[1])/2;n.box(Z-4.5,Z+4.5,9.6,10.4,Me-5,Me+5,"#4a5158"),n.box(Z-3,Z+3,0,9,Me-1.2,Me+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var E=r[v].mesh(re("#ffffff",{map:s[v],side:_e}));E.userData={id:c,part:"all"},i.scene.add(E),i.register(c,E)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function d(v,E){var y=En(i,v,0),_=new Ge,x=v.len/2,C=v.wid/2,T=.62,R=E.l||x-4,U=E.w||C-4,J=E.line||"#f4f4f0";function F(W,rt,lt,V,I,Y){_.quad([W,I,lt],[rt,I,lt],[rt,I,V],[W,I,V],Y)}function D(W,rt,lt,V){F(W,rt,lt,V,1,J)}function H(W,rt,lt,V){for(var I=0,Y=26;I<Y;I++){var et=lt+(V-lt)*I/Y,nt=lt+(V-lt)*(I+1)/Y,ct=function(ht,dt){return[W+dt*Math.cos(ht),1,dt*Math.sin(ht)]};_.quad(ct(et,rt),ct(nt,rt),ct(nt,rt-T),ct(et,rt-T),J)}}if(F(-x,x,-C,C,.6,E.base),E.inner&&F(-R-8,R+8,-U-6,U+6,.78,E.inner),D(-R,R,-U,-U+T),D(-R,R,U-T,U),D(-R,-R+T,-U,U),D(R-T,R,-U,U),E.foot)D(-T/2,T/2,-U,U),H(0,13.4,0,6.2832),F(-.8,.8,-.8,.8,1.02,J),H(-R,26,-1.5708,1.5708),H(R,26,1.5708,4.7124),[-1,1].forEach(function(W){[-6.7,6.7].forEach(function(rt){_.box(W*R-.3,W*R+.3,.6,9.6,rt-.3,rt+.3,"#fff"),_.bar([W*R,9.4,rt],[W*(R+4.6),.8,rt],.4,"#d9dcdc")}),_.box(W*R-.3,W*R+.3,9,9.6,-7,7,"#fff")});else{var k=18.4,L=28.6;D(-R,R,-k,-k+T),D(-R,R,k-T,k),[-L,L].forEach(function(W){D(W-T/2,W+T/2,-k,k)}),D(-L,L,-T/2,T/2),_.box(-.2,.2,.8,4.6,-U-3,U+3,"#33383c"),_.box(-.3,.3,4.4,5,-U-3,U+3,"#fff");var B=new Ue;[[-x,-C,x,-C],[x,-C,x,C],[x,C,-x,C],[-x,C,-x,-C]].forEach(function(W){ru(B,[W[0],0,W[1]],[W[2],0,W[3]],13)}),y.add(B.mesh(i.net("#6d8f7a",.45),!1))}var tt=_.mesh();y.add(tt),tt.userData={id:c,part:"all"},i.register(c,tt)}d(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),d(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),d(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),p=i.vz(m[1]),S=new Ge,f=0;f<28;f++){var g=f/28*6.2832,b=(f+1)/28*6.2832,M=function(v,E,y){return[u+E*Math.cos(v),y,p+E*Math.sin(v)]};S.quad(M(g,17,1.8),M(b,17,1.8),M(b,17,.4),M(g,17,.4),"#ece8df"),S.quad(M(g,17,1.8),M(b,17,1.8),M(b,14.6,1.8),M(g,14.6,1.8),"#f3f0e8"),S.tri(M(g,14.6,1.7),M(b,14.6,1.7),[u,1.7,p],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(S.bar(M(g,40,4.6),M(b,40,4.6),.9,"#f1eee6"),S.bar(M(g,40,.4),M(g,40,4.6),.8,"#e6e2d8"))}i.put(S.mesh())}function Kv(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return pe(512,256,function(l,c,h){var d=jn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var p=0;p<4;p++)for(var S=0;S<4;S++){var f=p*m,g=S*u;if(p===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var b=d()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),b){l.fillStyle="#f2f2ee";for(var M=0;M<=4;M++)l.fillRect(f+11+M*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var v=p===3?62:48,E=f+(m-v)/2;l.fillStyle="#ffffff",l.fillRect(E-4,g+13,v+8,u-28);var y=l.createLinearGradient(0,g+15,0,g+u-17);y.addColorStop(0,"#a3b8c3"),y.addColorStop(1,"#465965"),l.fillStyle=y,l.fillRect(E,g+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(E+v/2-1.5,g+14,3,u-30),d()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+v+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Ge;o[a.pal]=new Ue;for(var c=n[a.pal],h=a.f*e+6,d=a.poly.map(function(Q){return[i.vx(Q[0]),i.vz(Q[1])]}),m=d.length,u=o[a.pal],p=0,S=0;S<m;S++){var f=d[S],g=d[(S+1)%m];p+=f[0]*g[1]-g[0]*f[1]}for(var b=0;b<m;b++){var M=d[b],v=d[(b+1)%m],E=Math.hypot(v[0]-M[0],v[1]-M[1]),y=Math.max(1,Math.round(E/15))/4;E<11?l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],c[0]):u.quad([M[0],6,M[1]],[v[0],6,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],[0,0],[y,0],[y,a.f/4],[0,a.f/4]),l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],6,v[1]],[M[0],6,M[1]],"#a79b8c");var _=(v[1]-M[1])/E*(p>0?1:-1),x=-(v[0]-M[0])/E*(p>0?1:-1);l.slab([M[0]+_*2,h+3.4,M[1]+x*2],[v[0]+_*2,h+3.4,v[1]+x*2],[v[0]-_*1.2,h+3.4,v[1]-x*1.2],[M[0]-_*1.2,h+3.4,M[1]-x*1.2],3.6,c[2]);var C=Math.max(1,Math.round(E/15));if(E>40)for(var T=1;T<C;T+=4){var R=(T+.1)/C,U=(T+.9)/C,J=function(Q,ut){return[M[0]+(v[0]-M[0])*Q+_*ut,M[1]+(v[1]-M[1])*Q+x*ut]},F=J(R,0),D=J(R,3),H=J(U,3),k=J(U,0),L=(T+.1)/4,B=(T+.9)/4;u.quad([D[0],6,D[1]],[H[0],6,H[1]],[H[0],h-1,H[1]],[D[0],h-1,D[1]],[L,0],[B,0],[B,a.f/4],[L,a.f/4]),l.quad([F[0],6,F[1]],[D[0],6,D[1]],[D[0],h-1,D[1]],[F[0],h-1,F[1]],c[1]),l.quad([H[0],6,H[1]],[k[0],6,k[1]],[k[0],h-1,k[1]],[H[0],h-1,H[1]],c[1]),l.quad([F[0],h-1,F[1]],[D[0],h-1,D[1]],[H[0],h-1,H[1]],[k[0],h-1,k[1]],"#8d8f8f")}}var tt=new ui;d.forEach(function(Q,ut){ut?tt.lineTo(Q[0],Q[1]):tt.moveTo(Q[0],Q[1])});for(var W=new dr(tt),rt=W.attributes.position,lt=W.index.array,V=0;V<lt.length;V+=3)l.tri([rt.getX(lt[V]),h,rt.getY(lt[V])],[rt.getX(lt[V+1]),h,rt.getY(lt[V+1])],[rt.getX(lt[V+2]),h,rt.getY(lt[V+2])],"#a6a6a2");for(var I=0;I<m;I++){var Y=d[I],et=d[(I+1)%m],nt=Math.hypot(et[0]-Y[0],et[1]-Y[1]);if(!(nt<90))for(var ct=-(et[1]-Y[1])/nt*(p>0?1:-1),ht=(et[0]-Y[0])/nt*(p>0?1:-1),dt=0;dt<Math.round(nt/95);dt++){var vt=(dt+.5)/Math.round(nt/95),j=Y[0]+(et[0]-Y[0])*vt+ct*24,P=Y[1]+(et[1]-Y[1])*vt+ht*24;nu(d,j,P)&&nu(d,j+10,P+8)&&nu(d,j-10,P-8)&&l.box(j-8,j+8,h,h+9,P-6,P+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(Q){if(Q[3]===a.id){var ut=i.vx(Q[0]),gt=i.vz(Q[1]),Tt=Math.cos(Q[2]),Dt=Math.sin(Q[2]),Lt=function(Z,Me){return[ut+Tt*Z-Dt*Me,gt+Dt*Z+Tt*Me]};l.poly([Lt(3,-5),Lt(9,-5),Lt(9,5),Lt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Lt(3,-3.2),Lt(3.4,-3.2),Lt(3.4,3.2),Lt(3,3.2)],0,8.4,"#5a4336"),l.poly([Lt(.5,-5),Lt(9,-5),Lt(9,5),Lt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var G=[i.put(o[a.pal].mesh(re("#ffffff",{map:r[a.pal],side:_e,roughness:.85}))),i.put(l.mesh())],w=d.map(function(Q){return Q[0]}),z=d.map(function(Q){return Q[1]});i.cityB.push({m:G,o:1,min:[Math.min.apply(0,w)-6,0,Math.min.apply(0,z)-6],max:[Math.max.apply(0,w)+6,h+8,Math.max.apply(0,z)+6]})});var s=new Ge;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function nu(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(A,K){return(K||document).querySelector(A)},e=function(A,K){return Array.prototype.slice.call((K||document).querySelectorAll(A))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),d=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},p=null,S=null,f="all",g=function(){},b=function(){};c.forEach(function(A){u[A.getAttribute("data-gp-obj")]=A.getAttribute("data-status")||""});var M;try{M=new nc({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{M=null}if(!M||!M.getContext()){i.classList.add("is-nogl"),au(null);return}var v=d.matches||(navigator.hardwareConcurrency||8)<=4;M.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1.6:2)),M.outputColorSpace=On,M.toneMapping=Ua,M.toneMappingExposure=1,M.shadowMap.enabled=!0,M.shadowMap.type=Nr,M.shadowMap.autoUpdate=!1,M.setClearColor(0,0),M.domElement.className="gp__gl",M.domElement.setAttribute("aria-hidden","true"),r.insertBefore(M.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:M.info,get scene(){return y},get camera(){return x},get controls(){return U},view:function(A,K,$,q,ot){var Et=new st(A,0,K);U.target.copy(Et),x.position.set(A+$*Math.sin(ot)*Math.sin(q),$*Math.cos(ot),K+$*Math.sin(ot)*Math.cos(q)),U.update(),I=!0},tile:function(A,K,$,q,ot,Et){M.setPixelRatio(1),M.setSize(ot,Et,!1),oe(),x.aspect=A/K,x.setViewOffset(A,K,$,q,ot,Et),x.updateProjectionMatrix(),M.render(y,x);var yt=M.domElement.toDataURL("image/png");return x.clearViewOffset(),x.updateProjectionMatrix(),yt},quality:function(){C.shadow.mapSize.set(8192,8192),C.shadow.map&&C.shadow.map.dispose(),C.shadow.map=null,M.shadowMap.needsUpdate=!0},project:function(A,K){x.aspect=A/K,x.clearViewOffset(),x.updateProjectionMatrix(),y.updateMatrixWorld(!0);var $={parts:{},pins:{},tags:{},dirs:{}},q=new st;function ot(Et){return Et.project(x),[+((Et.x*.5+.5)*A).toFixed(1),+((-Et.y*.5+.5)*K).toFixed(1)]}return Object.keys(W).forEach(function(Et){W[Et].forEach(function(yt){if(!(yt.isInstancedMesh||!yt.geometry||!yt.geometry.attributes.position))for(var Ht=Et+"|"+(yt.userData.part||Et),Ct=yt.geometry.attributes.position,It=$.parts[Ht]=$.parts[Ht]||[],Ot=Math.max(1,Math.floor(Ct.count/400)),ee=0;ee<Ct.count;ee+=Ot)q.fromBufferAttribute(Ct,ee).applyMatrix4(yt.matrixWorld),It.push(ot(q))})}),Object.keys(rt).forEach(function(Et){$.pins[Et]=ot(rt[Et].clone())}),Object.keys(lt).forEach(function(Et){$.tags[Et]=ot(lt[Et].clone())}),Object.keys(H.extdir||{}).forEach(function(Et){var yt=H.extdir[Et],Ht=rt.b41.clone(),Ct=rt.b41.clone();Ct.x+=yt[0]*400,Ct.z+=yt[1]*400;var It=ot(Ht),Ot=ot(Ct);$.dirs[Et]=+Math.atan2(Ot[1]-It[1],Ot[0]-It[0]).toFixed(3)}),$}});var E=new he("#e4ebef"),y=new Pr;y.fog=new ha(E,4200,10500);function _(){y.environment=new Ns(M).fromScene(new cc,.04).texture}_(),y.environmentIntensity=.5;var x=new Vn(30,1,10,16e3);y.add(new Ca(14543350,6251088,.75));var C=new Ts(16772300,2.9);C.position.set(-1250,1150,900),C.castShadow=!0,C.shadow.mapSize.set(v?2048:4096,v?2048:4096);var T=C.shadow.camera;T.left=-2700,T.right=2700,T.top=1500,T.bottom=-1500,T.near=100,T.far=5200,C.shadow.bias=-3e-4,C.shadow.normalBias=2.2,y.add(C),y.add(C.target);var R=new Ts(14279922,.95);R.position.set(620,330,-1300),y.add(R);var U=new lc(x,M.domElement);U.enableDamping=!0,U.dampingFactor=.09,U.minDistance=160,U.maxDistance=5200,U.minPolarAngle=.12,U.maxPolarAngle=1.25,U.zoomToCursor=!0,U.zoomSpeed=1.2;var J=U._updateZoomParameters;U._updateZoomParameters=function(A,K){var $=this._pointers.length>1;J.call(this,A-($?window.scrollX:0),K-($?window.scrollY:0))};var F=U._pan;U._pan=function(A,K){F.call(this,A,K/Math.max(.35,Math.cos(this.getPolarAngle())))},M.domElement.style.touchAction="pan-y",U.touches.TWO=2;var D=null;r.addEventListener("touchmove",function(A){if(A.touches.length!==2){D=null;return}A.cancelable&&A.preventDefault();var K=A.touches[0],$=A.touches[1],q=Math.atan2($.clientY-K.clientY,$.clientX-K.clientX);if(!D){D={g:q,sum:0,on:!1};return}var ot=Math.atan2(Math.sin(q-D.g),Math.cos(q-D.g));D.g=q,D.sum+=ot,!D.on&&Math.abs(D.sum)>.12&&(D.on=!0),D.on&&U._rotateLeft(-ot)},{passive:!1}),["touchstart","touchend","touchcancel"].forEach(function(A){r.addEventListener(A,function(){D=null},{passive:!0})});var H,k,L,B=1600,tt=[],W={},rt={},lt={},V=e(".gp-tag",i),I=!0;function Y(A,K,$,q,ot,Et){return function(yt,Ht,Ct){var It=jn(ot||3);yt.fillStyle=A,yt.fillRect(0,0,Ht,Ct);for(var Ot=0;Ot<$;Ot++){var ee=(It()-.5)*K;yt.fillStyle="rgba("+(ee>0?"255,255,255,":"0,0,0,")+Math.abs(ee).toFixed(3)+")",yt.fillRect(It()*Ht,It()*Ct,q*(.5+It()),q*(.5+It()))}Et&&Et(yt,Ht,Ct,It)}}function et(A,K,$,q){return Y(A,.12,900,2,9,function(ot,Et,yt){ot.strokeStyle=K,ot.lineWidth=1.5;for(var Ht=0;Ht<=yt;Ht+=q)ot.beginPath(),ot.moveTo(0,Ht),ot.lineTo(Et,Ht),ot.stroke();for(var Ct=0;Ct*q<yt;Ct++)for(var It=Ct%2*$/2;It<=Et;It+=$)ot.beginPath(),ot.moveTo(It,Ct*q),ot.lineTo(It,Ct*q+q),ot.stroke()})}var nt={};function ct(){nt.grass=pe(256,256,Y("#80a458",.2,5e3,2.2,5),1/70,1/70),nt.meadow=pe(1024,1024,Y("#84a259",.15,26e3,2.4,6,function(A,K,$,q){for(var ot=0;ot<46;ot++){var Et=q()*K,yt=q()*$,Ht=60+q()*190,Ct=q(),It=A.createRadialGradient(Et,yt,0,Et,yt,Ht),Ot=Ct<.35?"166,170,98":Ct<.7?"110,146,72":"132,160,84";It.addColorStop(0,"rgba("+Ot+",.5)"),It.addColorStop(1,"rgba("+Ot+",0)");for(var ee=-K;ee<=K;ee+=K)for(var kt=-$;kt<=$;kt+=$)A.save(),A.translate(ee,kt),A.fillStyle=It,A.fillRect(Et-Ht,yt-Ht,Ht*2,Ht*2),A.restore()}}),1,1),nt.asphalt=pe(256,256,Y("#5f6368",.14,6e3,1.6,8),1/60,1/60),nt.road=pe(256,256,Y("#5f6368",.14,6e3,1.6,8),1/60,1/60),nt.paving=pe(256,256,et("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),nt.deck=pe(256,256,et("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),nt.sand=pe(256,256,Y("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),nt.court=pe(256,256,Y("#79b356",.07,1500,2,11,function(A,K,$){A.fillStyle="rgba(255,255,255,.09)";for(var q=0;q<K;q+=64)A.fillRect(q,0,32,$)}),1/36,1/36),nt.lawn=pe(256,256,Y("#7ba453",.2,5e3,2,15),1,1),nt.pavers=pe(256,256,et("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),nt.wood=pe(256,256,Y("#b08a62",.12,2500,2,16,function(A,K,$){A.fillStyle="rgba(70,45,25,.35)";for(var q=0;q<$;q+=21)A.fillRect(0,q,K,2)}),1,1),nt.stone=pe(256,256,et("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),nt.curb=pe(32,32,Y("#d3cfc6",.06,60,2,21),1,1),nt.dirt=pe(256,256,Y("#bfa980",.18,6e3,2.4,17),1,1),nt.dogs=pe(256,256,Y("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(A){nt[A].repeat.set(1,1)}),nt.gravel=pe(256,256,Y("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function ht(A){return A-k}function dt(A){return-(A-L)}function vt(A){return A-L}function j(A){var K=new ui;return A.forEach(function($,q){q?K.lineTo(ht($[0]),dt($[1])):K.moveTo(ht($[0]),dt($[1]))}),K}function P(A,K){var $=j(A);return(K||[]).forEach(function(q){var ot=new ji;q.forEach(function(Et,yt){yt?ot.lineTo(ht(Et[0]),dt(Et[1])):ot.moveTo(ht(Et[0]),dt(Et[1]))}),$.holes.push(ot)}),$}function G(A,K,$){if(!A.length)return null;var q=new dr(A);q.rotateX(-Math.PI/2);var ot=new Te(q,K);return ot.position.y=$,ot.receiveShadow=!0,y.add(ot),ot}function w(A,K,$,q){var ot=[];A.forEach(function(Ht){var Ct=ht(Ht[0]),It=vt(Ht[1]),Ot=ht(Ht[2]),ee=vt(Ht[3]),kt=Ot-Ct,Ie=ee-It,Mt=Math.hypot(kt,Ie)||1,ge=-Ie/Mt*K/2,Pe=kt/Mt*K/2;ot.push(Ct+ge,$,It+Pe,Ot+ge,$,ee+Pe,Ot-ge,$,ee-Pe,Ct+ge,$,It+Pe,Ot-ge,$,ee-Pe,Ct-ge,$,It-Pe)});var Et=new Ke;Et.setAttribute("position",new le(ot,3)),Et.computeVertexNormals();var yt=new Te(Et,q);return yt.receiveShadow=!0,y.add(yt),yt}var z={},Q={},ut=null,gt=function(){return 0},Tt={TX:nt,vx:ht,vz:vt,lite:v,brick:!v,get scene(){return y},get cx(){return k},get cy(){return L},gy:function(A,K){return gt(A,K)},put:function(A){return A&&y.add(A),A},register:function(A,K){Jt(A,K)},anchor:function(A,K,$,q){rt[A]=new st(K,$,q)},net:function(A,K){return ut=ut||pe(64,64,function($){$.clearRect(0,0,64,64),$.strokeStyle="#fff",$.lineWidth=5;for(var q=0;q<=64;q+=32)$.beginPath(),$.moveTo(q,0),$.lineTo(q,64),$.stroke(),$.beginPath(),$.moveTo(0,q),$.lineTo(64,q),$.stroke()},1,1),re(A,{map:ut,transparent:!0,opacity:K,depthWrite:!1,side:_e})},roofTex:function(A){return z[A]=z[A]||(A==="seam"?pe(128,128,function(K,$,q){K.fillStyle="#ffffff",K.fillRect(0,0,$,q);for(var ot=0;ot<$;ot+=32)K.fillStyle="rgba(0,0,0,.35)",K.fillRect(ot,0,3,q),K.fillStyle="rgba(255,255,255,.6)",K.fillRect(ot+3,0,2,q)},1,1):pe(256,256,function(K,$,q){var ot=jn(4);K.fillStyle="#f4f2ee",K.fillRect(0,0,$,q);for(var Et=0;Et<16;Et++)for(var yt=0;yt<12;yt++)K.fillStyle="rgba(0,0,0,"+(ot()*.13).toFixed(3)+")",K.fillRect(yt*21.3+Et%2*10,Et*16,20,15);K.fillStyle="rgba(0,0,0,.16)";for(var Ht=0;Ht<q;Ht+=16)K.fillRect(0,Ht,$,2)},1,1))},numTex:function(A){return Q[A]=Q[A]||pe(256,192,function(K,$,q){K.clearRect(0,0,$,q),K.font="900 166px Arial, sans-serif",K.textAlign="center",K.textBaseline="middle",K.fillStyle="#7f1226";for(var ot=11;ot>0;ot--)K.fillText(A,$/2-ot,q*.53+ot);K.fillStyle="#cf2340",K.fillText(A,$/2,q*.53)},1,1,!0)}};function Dt(A){H=A,k=A.center[0],L=A.center[1],Qh.aniso=Math.min(8,M.capabilities.getMaxAnisotropy()),gt=iu(A.tin),C.target.position.set(ht(1e3),0,150),C.position.copy(C.target.position).add(new st(-1050,1450,1e3));var K=[ct,function(){ve(A)},function(){N(A)},function(){pt(A)}],$=function(q){K.push(q)};return["layers","fades","marks"].forEach(function(q){$(function(){dc[q](Tt,A)})}),$(function(){A.water.forEach(function(Et){var yt=G([j(Et.q)],re("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),Et.z+1.15);yt.userData={id:Et.id,flat:!0,base:new he("#2fa6cc")},Jt(Et.id,yt)});var q=A.water[0],ot=new Ge;q.q.forEach(function(Et,yt){var Ht=q.q[(yt+1)%4];ot.bar([ht(Et[0]),q.z+1.1,vt(Et[1])],[ht(Ht[0]),q.z+1.1,vt(Ht[1])],1.6,"#f4f1ea")}),y.add(ot.mesh())}),["b31","b33","b35","b37","b21","b41","b43","b45"].forEach(function(q){$(function(){Od(Tt,A.houses,q)})}),["yard","site43","mall","port","city","stairs","fences","hedges","thujas","passages","furniture","stops","buses"].forEach(function(q){$(function(){dc[q](Tt,A)})}),$(function(){Nt(A)}),$(function(){Rt(A)}),$(function(){Object.keys(A.anchors).forEach(function(q){var ot=A.anchors[q];rt[q]=new st(ht(ot[0]),ot[2],vt(ot[1]))}),Object.keys(A.tags).forEach(function(q){var ot=A.tags[q];lt[q]=new st(ht(ot[0]),ot[2],vt(ot[1]))})}),K.reduce(function(q,ot){return q.then(function(){return ot(),Lt()})},Promise.resolve())}function Lt(){return new Promise(function(A){var K=new MessageChannel;K.port1.onmessage=function(){K.port1.close(),A()},K.port2.postMessage(0)})}var Z=null;function Me(A){var K=Z.wl;if(A<=K[0][1])return K[0][0];for(var $=1;$<K.length;$++)if(A<=K[$][1]){var q=(A-K[$-1][1])/(K[$][1]-K[$-1][1]);return K[$-1][0]+q*(K[$][0]-K[$-1][0])}return K[K.length-1][0]}function Ut(A){var K=Z.H,$=Z.B,q=Z.C;if(A<=0)return-K-4-Math.min(-A,300)*.06;if(A<=$)return-K-4+6*A/$;if(A<=$+q){var ot=(A-$)/q;return ot=ot*ot*(3-2*ot),-K+2+(K-2)*ot}return 0}var fe=-7e3,Bt=8200,We=-4600,ne=5600;function ve(A){Z=A.coast;for(var K=Z.B+Z.C,$=[],q=We;q<=ne;q+=30)$.push(q);var ot=new ui;$.forEach(function(zn,Er){var wr=ht(Me(zn)+K),on=-vt(zn);Er?ot.lineTo(wr,on):ot.moveTo(wr,on)}),ot.lineTo(ht(Bt),-vt(ne)),ot.lineTo(ht(Bt),-vt(We));var Et=nt.meadow.clone();Et.repeat.set(1/900,1/900),Et.needsUpdate=!0,G([ot],re("#ffffff",{map:Et}),-.6);var yt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],Ht=[],Ct=[],It=[],Ot=[],ee=new he,kt=jn(77),Ie=new he("#e8d6a6"),Mt=new he("#c9b78c"),ge=new he("#5f8c8a"),Pe=new he("#c4a273"),Ve=new he("#7f8d52"),Qe=new he("#8aa35b");$.forEach(function(zn){var Er=Me(zn),wr=Math.sin(zn/37)*.5+Math.sin(zn/13.7+1.3)*.5;yt.forEach(function(on){var Ys=Ut(on);if(on>Z.B&&on<K&&(Ys+=wr*2.2*Math.sin(Math.PI*(on-Z.B)/Z.C)),Ht.push(ht(Er+on),Ys,vt(zn)),It.push((Er+on)/60,zn/60),on<-60)ee.copy(ge).lerp(Mt,Math.max(0,(on+900)/840)*.6);else if(on<Z.B*.62)ee.copy(Mt).lerp(Ie,Math.max(0,(on+60)/(60+Z.B*.62)));else if(on<Z.B+4)ee.copy(Ie);else if(on<K-4){var Hd=(on-Z.B)/Z.C,Wd=Math.sin(on*.9+zn*.004)*.5+.5;ee.copy(Pe).lerp(Ve,Hd>.78?.75:.12+.2*Wd+(kt()-.5)*.15)}else ee.copy(Qe);Ct.push(ee.r,ee.g,ee.b)})});for(var Qt=yt.length,xe=0;xe<$.length-1;xe++)for(var we=0;we<Qt-1;we++){var me=xe*Qt+we,Ce=me+1,Gt=me+Qt,ce=Gt+1;Ot.push(me,Gt,Ce,Ce,Gt,ce)}var qt=new Ke;if(qt.setAttribute("position",new le(Ht,3)),qt.setAttribute("color",new le(Ct,3)),qt.setAttribute("uv",new le(It,2)),qt.setIndex(Ot),qt.computeVertexNormals(),qt.attributes.normal.getY(0)<0){for(var Le=0;Le<Ot.length;Le+=3){var mn=Ot[Le+1];Ot[Le+1]=Ot[Le+2],Ot[Le+2]=mn}qt.setIndex(Ot),qt.computeVertexNormals()}nt.terr=nt.terr||pe(256,256,Y("#ffffff",.12,6e3,1.8,41),1,1);var wn=new Te(qt,re("#ffffff",{vertexColors:!0,map:nt.terr}));wn.receiveShadow=!0,y.add(wn);var Nn=pe(256,256,function(zn,Er,wr){zn.fillStyle="#ffffff",zn.fillRect(0,0,Er,wr);for(var on=jn(5),Ys=0;Ys<140;Ys++)zn.fillStyle="rgba(255,255,255,"+(.25+on()*.3)+")",zn.globalAlpha=1,zn.fillStyle=on()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",zn.fillRect(on()*Er,on()*wr,10+on()*40,1.5+on()*2)},1/140,1/140),sn=new Ln(14e3,ne-We);sn.rotateX(-Math.PI/2);for(var Kn=sn.attributes.uv,Un=0;Un<Kn.count;Un++)Kn.setXY(Un,Kn.getX(Un)*14e3,Kn.getY(Un)*(ne-We));var ii=new Te(sn,re("#2a7fb0",{map:Nn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));ii.position.set(ht(Me(400)-7e3+20),-Z.H-.5,vt((We+ne)/2)),ii.renderOrder=2,y.add(ii);for(var ki=[],De=Z.B*.58,gn=We;gn<ne;gn+=30){var Ii=Me(gn)+De,Fn=Me(gn+30)+De,ir=2.2+Math.sin(gn/50)*1.2,qr=-Z.H-.25;ki.push(ht(Ii-ir),qr,vt(gn),ht(Fn-ir),qr,vt(gn+30),ht(Fn+1),qr,vt(gn+30),ht(Ii-ir),qr,vt(gn),ht(Fn+1),qr,vt(gn+30),ht(Ii+1),qr,vt(gn))}var Mc=new Ke;Mc.setAttribute("position",new le(ki,3)),Mc.computeVertexNormals();var _u=new Te(Mc,re("#ffffff",{transparent:!0,opacity:.7,side:_e,depthWrite:!1}));_u.renderOrder=3,y.add(_u)}function X(A){var K={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[A],$=K.length<2;return pe(256,256,Y(K[0],.12,4e3,1.6,A.length*7,function(q,ot,Et,yt){if($)for(var Ht=0;Ht<(A==="dry"?900:1500);Ht++){q.fillStyle=A==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][Ht%2]:A==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][Ht%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][Ht%3];var Ct=1.5+yt()*2.5;q.fillRect(yt()*ot,yt()*Et,Ct,Ct)}else for(var It=0;It<Et;It+=8)q.fillStyle=K[1],q.fillRect(0,It,ot,3),q.fillStyle=K[2],q.fillRect(0,It+4,ot,2);if(A==="yellow"||A==="flower")for(var Ot=0;Ot<900;Ot++)q.fillStyle=A==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",q.fillRect(yt()*ot,Math.floor(yt()*Et/8)*8+1,2,2);if(A==="steppe")for(var ee=0;ee<400;ee++)q.fillStyle=yt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",q.fillRect(yt()*ot,yt()*Et,3,3)}),1/150,1/150)}function N(A){var K={};A.fields.forEach(function(q){q.c||(K[q.k]=K[q.k]||[]).push(j(q.o))});var $={};A.fields.forEach(function(q){if(!q.c)return;var ot=$[q.k]=$[q.k]||{p:[],c:[],u:[]},Et=[[0,.9],[.5,.8],[.8,.35],[1,0]],yt=q.o.length;function Ht(Ot,ee){var kt=q.o[Ot%yt],Ie=q.c[0]+(kt[0]-q.c[0])*ee[0],Mt=q.c[1]+(kt[1]-q.c[1])*ee[0];ot.p.push(ht(Ie),-.4,vt(Mt)),ot.c.push(1,1,1,ee[1]),ot.u.push(Ie,Mt)}for(var Ct=0;Ct<yt;Ct++)for(var It=0;It<3;It++)Ht(Ct+1,Et[It+1]),Ht(Ct,Et[It+1]),Ht(Ct,Et[It]),It&&(Ht(Ct+1,Et[It]),Ht(Ct+1,Et[It+1]),Ht(Ct,Et[It]))}),Object.keys($).forEach(function(q){for(var ot=$[q],Et=new Ke,yt=[],Ht=0;Ht<ot.p.length/3;Ht++)yt.push(0,1,0);Et.setAttribute("position",new le(ot.p,3)),Et.setAttribute("normal",new le(yt,3)),Et.setAttribute("color",new le(ot.c,4)),Et.setAttribute("uv",new le(ot.u,2));var Ct=new Te(Et,re("#ffffff",{map:X(q),vertexColors:!0,transparent:!0,depthWrite:!1,side:_e}));Ct.receiveShadow=!0,y.add(Ct)}),Object.keys(K).forEach(function(q){G(K[q],re("#ffffff",{map:X(q)}),-.25)})}function pt(A){var K=A.descent;if(K){var $=Me(K.y),q=K.x0-$,ot=K.x1-$,Et=30,yt=(q-ot)/Et,Ht=new Pn(yt+.6,2.2,K.w);Ht.translate(0,-1.1,0);var Ct=new _n(Ht,re("#e9e5dc",{roughness:.8}),Et),It=new Pn(yt+.6,4.5,1.4);It.translate(0,.6,0);for(var Ot=new _n(It,re("#cfcac0"),Et*2),ee=new tn,kt=0;kt<Et;kt++){var Ie=q-(kt+.5)*yt,Mt=Ut(Ie)+.9;ee.position.set(ht($+Ie),Mt,vt(K.y)),ee.rotation.set(0,0,0),ee.updateMatrix(),Ct.setMatrixAt(kt,ee.matrix),[-1,1].forEach(function(ge,Pe){ee.position.set(ht($+Ie),Mt,vt(K.y+ge*(K.w/2+.7))),ee.updateMatrix(),Ot.setMatrixAt(kt*2+Pe,ee.matrix)})}Ct.castShadow=Ct.receiveShadow=Ot.castShadow=!0,y.add(Ct),y.add(Ot),Jt("sea-descent",Ct),Ct.userData={id:"sea-descent"}}}function Nt(A){var K=jn(21);function $(Gt){for(var ce=[],qt=0;qt<Gt;qt++){var Le=.5+K()*.32,mn=new wa(Le,1);mn.deleteAttribute("normal"),mn.deleteAttribute("uv"),mn=Cd(mn),mn.translate((K()-.5)*.75,(K()-.35)*.6,(K()-.5)*.75),ce.push(mn)}for(var wn=yr(ce),Nn=wn.attributes.position,sn=0;sn<Nn.count;sn++){var Kn=Nn.getX(sn),Un=Nn.getY(sn),ii=Nn.getZ(sn),ki=1+.09*Math.sin(Kn*9.1+Un*4.3)*Math.cos(ii*7.7-Un*3.1);Nn.setXYZ(sn,Kn*ki,Un*ki,ii*ki)}return wn.computeVertexNormals(),wn}function q(){return yr([new fr(.45,.42,8).translate(0,.5,0),new fr(.38,.36,8).translate(0,.68,0),new fr(.28,.3,8).translate(0,.84,0),new fr(.15,.22,7).translate(0,.98,0)])}var ot=A.trees,Et=ot.filter(function(Gt){return!Gt[3]}),yt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],Ht=ot.filter(function(Gt){return Gt[3]===1}),Ct=ot.filter(function(Gt){return Gt[3]===2||Gt[3]===4}),It=ot.filter(function(Gt){return Gt[3]===3}),Ot=Ht.filter(function(Gt,ce){return ce%10>-1}),ee=Ht.filter(function(Gt,ce){return ce%10<0}),kt=new tn,Ie=new he,Mt=new qi(.5,.75,1,6);Mt.translate(0,.5,0);var ge=new _n(Mt,re("#5a4431"),ot.length-Ct.length),Pe=new _n($(5),re("#ffffff",{roughness:.95}),Et.length),Ve=new _n($(2),re("#ffffff",{roughness:.95}),ee.length),Qe=new _n(q(),re("#ffffff",{roughness:.95,flatShading:!0}),Ot.length),Qt=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],xe=0;Et.forEach(function(Gt,ce){var qt=Gt[2]*1.25,Le=6+qt*.7;kt.position.set(ht(Gt[0]),gt(Gt[0],Gt[1]),vt(Gt[1])),kt.rotation.set(0,ce*1.7,0),kt.scale.set(qt*.12,Le,qt*.12),kt.updateMatrix(),ge.setMatrixAt(xe++,kt.matrix),kt.position.y+=Le+qt*.7,kt.scale.set(qt,qt*1.05,qt),kt.updateMatrix(),Pe.setMatrixAt(ce,kt.matrix),Pe.setColorAt(ce,Ie.set(yt[ce*7%yt.length]))}),ee.forEach(function(Gt,ce){var qt=19+Gt[2]*2.3,Le=6.4+Gt[2]*.6;kt.position.set(ht(Gt[0]),gt(Gt[0],Gt[1]),vt(Gt[1])),kt.rotation.set(0,ce*2.3,0),kt.scale.set(Le*.09,qt*.86,Le*.09),kt.updateMatrix(),ge.setMatrixAt(xe++,kt.matrix),kt.position.y+=qt-Le*.5,kt.scale.set(Le,Le*.8,Le),kt.updateMatrix(),Ve.setMatrixAt(ce,kt.matrix),Ve.setColorAt(ce,Ie.set(Qt[ce*3%Qt.length]))}),Ot.forEach(function(Gt,ce){var qt=22+Gt[2]*3,Le=Gt[2]*1.6;kt.position.set(ht(Gt[0]),gt(Gt[0],Gt[1]),vt(Gt[1])),kt.rotation.set(0,ce*2.1,0),kt.scale.set(Le*.07,qt*.5,Le*.07),kt.updateMatrix(),ge.setMatrixAt(xe++,kt.matrix),kt.position.y+=-qt*.12,kt.scale.set(Le,qt,Le),kt.updateMatrix(),Qe.setMatrixAt(ce,kt.matrix),Qe.setColorAt(ce,Ie.set(Qt[ce*5%Qt.length]))});var we=new _n($(3),re("#ffffff",{roughness:1}),Ct.length),me=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Ct.forEach(function(Gt,ce){var qt=Gt[2]*1.25;kt.position.set(ht(Gt[0]),(Gt[4]===void 0?gt(Gt[0],Gt[1]):Gt[4])+qt*.42,vt(Gt[1])),kt.rotation.set(0,ce*1.3,0),kt.scale.set(qt,qt*.72,qt),kt.updateMatrix(),we.setMatrixAt(ce,kt.matrix),we.setColorAt(ce,Ie.set(Gt[3]===4?yt[ce%yt.length]:me[ce*3%me.length]))});var Ce=new _n($(4),re("#ffffff",{roughness:.95}),It.length);It.forEach(function(Gt,ce){var qt=Gt[2]*1.1,Le=8;kt.position.set(ht(Gt[0]),gt(Gt[0],Gt[1]),vt(Gt[1])),kt.rotation.set(0,ce*2.7,0),kt.scale.set(qt*.1,Le,qt*.1),kt.updateMatrix(),ge.setMatrixAt(xe++,kt.matrix),kt.position.y+=Le+qt*1.9,kt.scale.set(qt*.62,qt*2.5,qt*.62),kt.updateMatrix(),Ce.setMatrixAt(ce,kt.matrix),Ce.setColorAt(ce,Ie.set(yt[ce*5%yt.length]))}),[ge,Pe,Ve,Qe,we,Ce].forEach(function(Gt){Gt.castShadow=!0,Gt.receiveShadow=!0,y.add(Gt)})}function Rt(A){if(!A.cars.length)return;function K(Qt,xe,we){var me=new ui;Qt.forEach(function(Gt,ce){ce?me.lineTo(Gt[0],Gt[1]):me.moveTo(Gt[0],Gt[1])});var Ce=new Es(me,{depth:xe,bevelEnabled:!!we,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Ce.translate(0,0,-xe/2),Ce}function $(){var Qt=new ui;Qt.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(we){for(var me=0;me<=6;me++){var Ce=Math.PI-me*Math.PI/6;Qt.lineTo(we+3*Math.cos(Ce),1.5+3*Math.sin(Ce))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(we){Qt.lineTo(we[0],we[1])});var xe=new Es(Qt,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return xe.translate(0,0,-4.8),xe}function q(Qt){var xe=[],we=[],me=[],Ce=[],Gt=new he;Qt.forEach(function(qt){var Le=[qt[1][0]-qt[0][0],qt[1][1]-qt[0][1],qt[1][2]-qt[0][2]],mn=[qt[2][0]-qt[0][0],qt[2][1]-qt[0][1],qt[2][2]-qt[0][2]],wn=[Le[1]*mn[2]-Le[2]*mn[1],Le[2]*mn[0]-Le[0]*mn[2],Le[0]*mn[1]-Le[1]*mn[0]],Nn=Math.hypot(wn[0],wn[1],wn[2])||1;Gt.set(qt[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(sn){xe.push(qt[sn][0],qt[sn][1],qt[sn][2]),we.push(wn[0]/Nn,wn[1]/Nn,wn[2]/Nn),me.push(0,0),Ce.push(Gt.r,Gt.g,Gt.b)})});var ce=new Ke;return ce.setAttribute("position",new le(xe,3)),ce.setAttribute("normal",new le(we,3)),ce.setAttribute("uv",new le(me,2)),Qt[0][4]&&ce.setAttribute("color",new le(Ce,3)),ce}function ot(Qt,xe,we,me,Ce,Gt,ce,qt){var Le=[xe,we,me],mn=[xe,we,-me],wn=[Qt,we,-me],Nn=[Qt,we,me],sn=[Gt,ce,qt],Kn=[Gt,ce,-qt],Un=[Ce,ce,-qt],ii=[Ce,ce,qt];return[[Le,mn,Kn,sn],[mn,wn,Un,Kn],[wn,Nn,ii,Un],[Nn,Le,sn,ii],[sn,Kn,Un,ii]]}function Et(Qt,xe,we,me,Ce){var Gt=[[Qt,6.3,Ce*5.03],[xe,6.3,Ce*5.03],[me,9.6,Ce*4.13],[we,9.6,Ce*4.13]];return Ce>0?Gt:[Gt[1],Gt[0],Gt[3],Gt[2]]}var yt=[];[1,-1].forEach(function(Qt){yt.push(Et(-9.7,-7.6,-6.2,-5.3,Qt),Et(-2.3,-1.6,-2.1,-1.5,Qt),Et(6.6,7.2,1.3,1.9,Qt))});var Ht=yr([$(),q(ot(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(yt))]),Ct=q(ot(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),It=yr([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(Qt){return new qi(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(Qt[0],2.3,Qt[1]).toNonIndexed()}));function Ot(Qt,xe,we,me,Ce,Gt,ce){var qt=[[Qt,xe,Ce],[Qt,xe,me],[Qt,we,me],[Qt,we,Ce],Gt];return ce>0?qt:[qt[1],qt[0],qt[3],qt[2],Gt]}var ee=[Ot(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),Ot(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),Ot(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),Ot(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),Ot(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),Ot(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(Qt){for(var xe=0;xe<3;xe++){var we=xe*Math.PI/3,me=1.35,Ce=Qt[1]*5.6,Gt=function(qt){return[Qt[0]+me*Math.cos(qt),2.3+me*Math.sin(qt),Ce]},ce=[[Qt[0],2.3,Ce],Gt(we*2),Gt(we*2+Math.PI/3),Gt(we*2+2*Math.PI/3),"#aab0b5"];ee.push(Qt[1]>0?ce:[ce[0],ce[3],ce[2],ce[1],ce[4]])}});var kt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],Ie=new _n(Ht,re("#ffffff",{roughness:.36,metalness:.22}),A.cars.length),Mt=new _n(Ct,re("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),A.cars.length),ge=new _n(It,re("#1b1d20"),A.cars.length),Pe=new _n(q(ee),re("#ffffff",{vertexColors:!0,roughness:.4}),A.cars.length),Ve=new tn,Qe=new he;A.cars.forEach(function(Qt,xe){Ve.position.set(ht(Qt[0]),gt(Qt[0],Qt[1])+.4,vt(Qt[1])),Ve.rotation.set(0,-Qt[2],0),Ve.scale.set(.74,.8,.76);var we=Math.cos(Qt[2]),me=Math.sin(Qt[2]);Ve.rotation.z=Math.atan2(gt(Qt[0]+we*8,Qt[1]+me*8)-gt(Qt[0]-we*8,Qt[1]-me*8),16),Ve.rotation.order="YXZ",Ve.updateMatrix(),Ie.setMatrixAt(xe,Ve.matrix),Mt.setMatrixAt(xe,Ve.matrix),ge.setMatrixAt(xe,Ve.matrix),Pe.setMatrixAt(xe,Ve.matrix),Ie.setColorAt(xe,Qe.set(kt[Qt[3]]))}),[Ie,Mt,ge].forEach(function(Qt){Qt.castShadow=!0,y.add(Qt)}),y.add(Pe)}function Zt(A,K){for(var $=0,q=0,ot=0,Et=0,yt=A.length;Et<yt;Et++){var Ht=A[Et],Ct=A[(Et+1)%yt],It=Ht[0]*Ct[1]-Ct[0]*Ht[1];$+=It,q+=(Ht[0]+Ct[0])*It,ot+=(Ht[1]+Ct[1])*It}return Math.abs($)<1e-6?(q=A[0][0],ot=A[0][1]):(q/=3*$,ot/=3*$),new st(ht(q),K,vt(ot))}function Jt(A,K){(W[A]=W[A]||[]).push(K),tt.push(K)}var bt=0,St=0,Vt=0,it=0;function At(){return{w:r.clientWidth,h:r.clientHeight}}var xt=new st(1e9,0,0),Wt=0,zt;function Xt(){var A=At(),K=x.position.distanceTo(xt)<2;M.setSize(A.w,A.h,!1),x.aspect=A.w/A.h,Se(),I=!0,Wt&&Wt!==A.w&&(K&&!S&&ks(Xr(ti())),clearTimeout(zt),zt=setTimeout(function(){S&&(it=Math.max(0,ja()-56),St=d.matches?0:s.offsetWidth+32,zi(S),I=!0)},250)),Wt=A.w}function ue(A,K){var $=At();x.aspect=$.w/$.h,A>.5||K>.5?x.setViewOffset($.w+A,$.h+K,A,K,$.w,$.h):x.clearViewOffset(),x.zoom=$.h/($.h+(K>.5?K:0)),x.updateProjectionMatrix()}function Se(){ue(bt,Vt)}var Ft=Hn.degToRad(15.5),de=.8,Ae=new st(Math.sin(de)*Math.sin(Ft),Math.cos(de),Math.sin(de)*Math.cos(Ft)),jt=-1400,Xe=3560;function vn(A,K,$,q,ot){return{target:new st(A,0,K),dist:$,dir:new st(Math.sin(ot)*Math.sin(q),Math.cos(ot),Math.sin(ot)*Math.cos(q))}}function ti(){if(d.matches)return vn(300,100,4400,1.42,1.02);var A=At(),K=A.w-St;if(m.matches&&A.w/A.h<1.9)return vn(280,60,4100,1.08,1.03);var $=K/A.h,q=Math.tan(Hn.degToRad(x.fov/2)),ot=(Xe-jt)/2,Et=(ot+40)/(q*$),yt=620/q;return{target:new st(ht((jt+Xe)/2),0,-40),dist:Math.min(U.maxDistance,Math.max(Et,yt))}}function Xr(A){return xt.copy(A.target).addScaledVector(A.dir||Ae,A.dist),A}function Yr(){var A=Xr(ti());Dn(A.target,A.dist,A.dir||Ae)}function Ja(){b(),Yr()}function ks(A){U.target.copy(A.target),x.position.copy(A.target).addScaledVector(A.dir||Ae,A.dist),x.lookAt(A.target),U.update(),I=!0}var bn=null;function Dn(A,K,$){var q=$||x.position.clone().sub(U.target).normalize(),ot={t:U.target.clone(),p:x.position.clone()},Et={t:A.clone(),p:A.clone().addScaledVector(q,K)};if(n){U.target.copy(Et.t),x.position.copy(Et.p),U.update(),I=!0;return}bn={from:ot,to:Et,t0:performance.now(),dur:950}}function Gs(A){return A<.5?4*A*A*A:1-Math.pow(-2*A+2,3)/2}function Ka(){var A=U.target,K=Hn.clamp(A.x,ht(-1900),ht(4300)),$=Hn.clamp(A.z,-1300,1500);if(K!==A.x||$!==A.z||A.y!==0){var q=new st(K-A.x,-A.y,$-A.z);A.add(q),x.position.add(q)}}function $a(A){var K=new ci;return(W[A]||[]).forEach(function($){K.expandByObject($)}),K}var br={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function Vs(A){var K=$a(A),$={"sea-descent":[1.35,1,800,-300],sea:[1.15,1.08,760,0]}[A];if($&&rt[A]){Dn(new st(rt[A].x+$[3],0,rt[A].z),$[2],new st(Math.sin($[1])*Math.sin($[0]),Math.cos($[1]),Math.sin($[1])*Math.cos($[0])));return}if(K.isEmpty()){if(rt[A])var q=br[A];Dn(new st(rt[A].x,0,rt[A].z),q?340:520,q&&new st(Math.sin(q[1])*Math.sin(q[0]),Math.cos(q[1]),Math.sin(q[1])*Math.cos(q[0])));return}var ot=K.getCenter(new st);ot.y=0;var Et=K.getSize(new st),yt=br[A],Ht=Hn.clamp(Math.max(Et.x,Et.z)*2.4+(yt?220:260),yt?300:380,1500);Dn(ot,Ht,yt&&new st(Math.sin(yt[1])*Math.sin(yt[0]),Math.cos(yt[1]),Math.sin(yt[1])*Math.cos(yt[0])))}function qa(A){var K=l.filter(function(q){return q.getAttribute("data-gp-open")===A})[0],$=K&&K.querySelector(".gp-pin__name");return Math.max(40,$?(44+$.scrollWidth)/2+8:0)}function zi(A){var K=rt[A],$=At(),q=St,ot=qa(A);if(K){ue(q,it),dn.copy(K).project(x);var Et=(dn.x*.5+.5)*$.w,yt=(-dn.y*.5+.5)*$.h;Se(),(Et<ot||Et>$.w-q-Math.max(ot,q?90:40)||yt<40||yt>$.h-it-40)&&Dn(new st(K.x,0,K.z),x.position.distanceTo(U.target))}}function ja(){if(!d.matches||document.fullscreenElement)return 0;var A=document.querySelector(".header"),K=(A?A.offsetHeight:60)+8,$=r.getBoundingClientRect(),q=window.innerHeight-10-s.offsetHeight,ot=$.top;return Math.min($.bottom,q)-Math.max(ot,K)<Math.min($.height,q-K)-4&&(window.scrollBy({top:ot-K,behavior:n?"auto":"smooth"}),ot=K),Math.max(0,Math.min($.height-90,ot+$.height-q))}function Hs(A){var K=At(),$=A.map(function(Ot){return rt[Ot]}).filter(Boolean),q=new st(1e9,0,1e9),ot=new st(-1e9,0,-1e9),Et,yt,Ht,Ct=ti().dir||Ae;if(!$.length)return;function It(Ot,ee){return $.every(function(kt){dn.copy(kt).project(Ot);var Ie=(dn.x*.5+.5)*K.w,Mt=(-dn.y*.5+.5)*K.h;return dn.z<1&&Ie>ee&&Ie<K.w-ee&&Mt>ee&&Mt<K.h-ee})}if(!It(x,24)){for($.forEach(function(Ot){q.x=Math.min(q.x,Ot.x),q.z=Math.min(q.z,Ot.z),ot.x=Math.max(ot.x,Ot.x),ot.z=Math.max(ot.z,Ot.z)}),Et=q.clone().add(ot).multiplyScalar(.5),yt=x.clone(),yt.clearViewOffset(),yt.zoom=1,yt.aspect=K.w/K.h,yt.updateProjectionMatrix(),Ht=520;Ht<U.maxDistance&&(yt.position.copy(Et).addScaledVector(Ct,Ht),yt.lookAt(Et),yt.updateMatrixWorld(),!It(yt,62));Ht*=1.06);Dn(Et,Math.min(Ht,U.maxDistance),Ct)}}function Sr(A){var K=bn?bn.to.t:U.target,$=bn?bn.to.p:x.position,q=$.clone().sub(K);Dn(K.clone(),Hn.clamp(q.length()*A,U.minDistance,U.maxDistance),q.normalize())}var pc=1300,dn=new st,Qa=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],Zr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],O=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var A=[],K=-168;K<=168;K+=21)for(var $=-120;$<=120;$+=20)A.push([K,$]);O=O.concat(A.sort(function(q,ot){return Math.hypot(q[0],q[1])-Math.hypot(ot[0],ot[1])}))})();function at(A){var K=A.classList,$=i.classList;return!K.contains("gp-pin--infra")||K.contains("is-active")||$.contains("is-detail")||$.contains("is-infra")}function _t(A){var K=performance.now(),$=A.className;return(A._c!==$||!(K-A._t<250))&&(A._bw=A.offsetWidth,A._bh=A.offsetHeight,A._c=$,A._t=K),A}var ft=0,mt=[];function Kt(A){return performance.now()-ft>250&&(mt=[],ft=performance.now(),e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(K){var $=K.getBoundingClientRect();$.width&&mt.push([$.left-A.left,$.top-A.top,$.right-A.left,$.bottom-A.top])})),mt}function se(A,K){var $=K.getBoundingClientRect(),q=Kt($).slice(),ot=[],Et=q.length,yt=A.filter(function(Mt){return!Mt.el.classList.contains("gp-pin--ext")&&!Mt.el.classList.contains("is-active")&&at(Mt.el)});yt.forEach(function(Mt){_t(Mt.el),Mt.h=Mt.el._bh,Mt.w=Mt.el._bw,Mt.x0=Mt.x,Mt.y0=Mt.y});function Ht(Mt,ge){for(var Pe=0,Ve=!0;Pe<Et;Pe++){var Qe=q[Pe],Qt=Mt.w/2+3,xe=Mt.h/2+3;if(!(Mt.x+Qt<=Qe[0]||Mt.x-Qt>=Qe[2]||Mt.y+xe<=Qe[1]||Mt.y-xe>=Qe[3])){var we=[[Qe[0]-Qt,Mt.y],[Qe[2]+Qt,Mt.y],[Mt.x,Qe[1]-xe],[Mt.x,Qe[3]+xe]].filter(function(me){return Math.hypot(me[0]-Mt.x0,me[1]-Mt.y0)<=ge&&me[0]>=Qt&&me[0]<=$.width-Qt&&me[1]>=xe&&me[1]<=$.height-xe}).sort(function(me,Ce){return Math.hypot(me[0]-Mt.x,me[1]-Mt.y)-Math.hypot(Ce[0]-Mt.x,Ce[1]-Mt.y)})[0];we?(Mt.x=we[0],Mt.y=we[1],Mt.mv=1):Ve=!1}}return Ve}var Ct=A.filter(function(Mt){return Mt.el.classList.contains("is-active")&&!Mt.el.classList.contains("gp-pin--ext")})[0],It=0,Ot=0;Ct&&(Ct.el.classList.remove("is-off"),Ct.el._c=0,_t(Ct.el),It=Ct.el._bw/2,Ot=Ct.el._bh/2,Ct.w=It*2,Ct.h=Ot*2,Ct.x0=Ct.x,Ct.y0=Ct.y,Ct.x>0&&Ct.x<$.width&&(Ct.x=Math.max(It+4,Math.min($.width-It-4,Ct.x)),Ht(Ct,130),(Ct.x!==Ct.x0||Ct.y!==Ct.y0)&&(Ct.el.style.transform="translate3d("+Ct.x.toFixed(1)+"px,"+Ct.y.toFixed(1)+"px,0) translate(-50%,-50%)")));for(var ee=0,kt=!0;ee<40&&kt;ee++)kt=!1,yt.forEach(function(Mt,ge){for(var Pe=ge+1;Pe<yt.length;Pe++){var Ve=yt[Pe],Qe=Ve.x-Mt.x,Qt=Ve.y-Mt.y,xe=Math.pow(Math.pow(Math.abs(Qe)*2/(Mt.w+Ve.w),2.6)+Math.pow(Math.abs(Qt)*2/(Mt.h+Ve.h),2.6),1/2.6)||.1,we=1.03-xe;we<=.02||(Qe*=we/xe/2,Qt*=we/xe/2,Mt.x-=Qe,Mt.y-=Qt,Ve.x+=Qe,Ve.y+=Qt,Mt.mv=Ve.mv=1,kt=!0)}}),Ct&&yt.forEach(function(Mt){var ge=Mt.y-Ct.y,Pe=Ot+Mt.h/2+2;Math.abs(Mt.x-Ct.x)<It+Mt.w/2-1&&Math.abs(ge)<Pe-1&&(Mt.y=Ct.y+(ge<0?-1:1)*Pe,Mt.mv=1,kt=!0)}),yt.forEach(function(Mt){var ge=Mt.x,Pe=Mt.y;Mt.gone=!Ht(Mt,64),Math.abs(Mt.x-ge)+Math.abs(Mt.y-Pe)>.5&&(kt=!0)});yt.forEach(function(Mt){Mt.el.classList.contains("is-off")!==Mt.gone&&Mt.el.classList.toggle("is-off",Mt.gone)}),yt.forEach(function(Mt){Mt.mv&&(Mt.el.style.transform="translate3d("+Mt.x.toFixed(1)+"px,"+Mt.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),A.forEach(function(Mt){if(Mt.el.classList.contains("gp-pin--ext")){ot.push(Mt);return}if(!(!at(Mt.el)||Mt.gone)){_t(Mt.el);var ge=Mt.el._bw,Pe=Mt.el._bh;q.push([Mt.x-ge/2,Mt.y-Pe/2,Mt.x+ge/2,Mt.y+Pe/2])}});var Ie=function(Mt){return Mt.el.classList.contains("is-active")?0:1};return ot.sort(function(Mt,ge){return Ie(Mt)-Ie(ge)||Qa.indexOf(Mt.el.getAttribute("data-gp-open"))-Qa.indexOf(ge.el.getAttribute("data-gp-open"))}),ot.forEach(function(Mt){var ge=Mt.el;if(!Ie(Mt)){ge.classList.remove("is-off","is-collapsed"),_t(ge);var Pe=ge._bw/2+6,Ve=ge._bh/2+6,Qe=Math.max(Pe,Math.min($.width-Pe,Mt.x)),Qt=Math.max(Ve,Math.min($.height-Ve,Mt.y));q.slice(0,Et).forEach(function(De){Qe-Pe<De[2]&&Qe+Pe>De[0]&&Qt-Ve<De[3]&&Qt+Ve>De[1]&&(De[2]<$.width/2&&De[2]-De[0]<80?Qe=De[2]+Pe:Qt=De[1]<$.height/2?De[3]+Ve:De[1]-Ve)}),ge.style.transform="translate3d("+Qe.toFixed(1)+"px,"+Qt.toFixed(1)+"px,0) translate(-50%,-50%)",q.push([Qe-Pe,Qt-Ve,Qe+Pe,Qt+Ve]);return}ge.classList.contains("is-collapsed")||(_t(ge),ge._w=ge._bw,ge._h=ge._bh);for(var xe=ge._w||120,we=ge._h||36,me=0,Ce=0,Gt=!0,ce=0;ce<Zr.length&&Gt;ce++){me=Zr[ce][0]*xe,Ce=Zr[ce][1];var qt=[Mt.x+me-xe/2-3,Mt.y+Ce-we/2-3,Mt.x+me+xe/2+3,Mt.y+Ce+we/2+3];Gt=qt[0]<0||qt[1]<0||qt[2]>$.width||qt[3]>$.height||q.some(function(De){return qt[0]<De[2]&&qt[2]>De[0]&&qt[1]<De[3]&&qt[3]>De[1]})}var Le=!1,mn=ge.querySelector(".gp-pin__dir")?33:20;if(Gt&&Mt.alts){var wn=function(De,gn,Ii){return!(De[0]-gn<0||De[1]-Ii<0||De[0]+gn>$.width||De[1]+Ii>$.height||q.some(function(Fn){return De[0]-gn<Fn[2]&&De[0]+gn>Fn[0]&&De[1]-Ii<Fn[3]&&De[1]+Ii>Fn[1]}))},Nn=Mt.alts().sort(function(De,gn){return Math.hypot(De[0]-Mt.x,De[1]-Mt.y)-Math.hypot(gn[0]-Mt.x,gn[1]-Mt.y)}),sn=Nn.filter(function(De){return wn(De,xe/2+3,we/2+3)})[0];Gt=!sn,sn=sn||Nn.filter(function(De){return wn(De,22,20)})[0],sn?(me=sn[0]-Mt.x,Ce=sn[1]-Mt.y):Le=!0}else if(Gt){me=Ce=0;var Kn=function(De,gn,Ii){var Fn=[Mt.x+De-mn,Mt.y+gn-18,Mt.x+De+mn,Mt.y+gn+18];return Fn[0]<0||Fn[1]<0||Fn[2]>$.width||Fn[3]>$.height||q.slice(0,Ii).some(function(ir){return Fn[0]<ir[2]&&Fn[2]>ir[0]&&Fn[1]<ir[3]&&Fn[3]>ir[1]})},Un=O.filter(function(De){return!Kn(De[0],De[1],q.length)})[0];Un?(me=Un[0],Ce=Un[1]):Le=Kn(0,0,Et)}if(ge.classList.toggle("is-off",Le),!Le){ge.classList.contains("is-collapsed")!==Gt&&ge.classList.toggle("is-collapsed",Gt),(me||Ce)&&(ge.style.transform="translate3d("+(Mt.x+me).toFixed(1)+"px,"+(Mt.y+Ce).toFixed(1)+"px,0) translate(-50%,-50%)");var ii=Gt?mn*2-2:xe,ki=Gt?34:we;q.push([Mt.x+me-ii/2,Mt.y+Ce-ki/2,Mt.x+me+ii/2,Mt.y+Ce+ki/2])}}),q}var Yt=new st,$t=new st;function oe(){var A=Hn.clamp(x.position.distanceTo(U.target)*.045,10,240);Math.abs(A-x.near)>x.near*.1&&(x.near=A,x.updateProjectionMatrix())}function Ee(){oe();var A=At(),K=x.position.distanceTo(U.target),$=null,q=[];rt.b41&&(Yt.copy(rt.b41).project(x),$={x:(Yt.x*.5+.5)*A.w,y:(-Yt.y*.5+.5)*A.h}),i.classList.toggle("is-detail",K<pc);var ot=d.matches&&K>3700&&f!=="infra";i.classList.toggle("is-far",ot),l.forEach(function(yt){var Ht=rt[yt.getAttribute("data-gp-open")];if(Ht){dn.copy(Ht).project(x);var Ct=(dn.x*.5+.5)*A.w,It=(-dn.y*.5+.5)*A.h,Ot=dn.z>1||Ct<-40||Ct>A.w+40||It<-40||It>A.h+40,ee=yt.getAttribute("data-gp-open")==="sea"&&H.seaAlt;ee&&(Ot=dn.z>1),yt.classList.toggle("is-off",Ot),Ot&&(yt.style.transform="translate3d(-400px,-400px,0)"),Ot||(yt.style.transform="translate3d("+Ct.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)",!yt.classList.contains("is-dim")&&(!ot||!yt.classList.contains("gp-pin--far")||yt.classList.contains("is-active"))&&q.push({el:yt,x:Ct,y:It,alts:ee?function(){return H.seaAlt.map(function(Ie){return dn.set(ht(Ie[0]),Ie[2],vt(Ie[1])).project(x),[(dn.x*.5+.5)*A.w,(-dn.y*.5+.5)*A.h,dn.z]}).filter(function(Ie){return Ie[2]<1})}:null}));var kt=$&&!Ot&&H.extdir&&H.extdir[yt.getAttribute("data-gp-open")];kt&&($t.copy(rt.b41),$t.x+=kt[0]*400,$t.z+=kt[1]*400,$t.project(x),yt.style.setProperty("--rot",Math.atan2(-$t.y*.5*A.h-$.y+.5*A.h,($t.x*.5+.5)*A.w-$.x).toFixed(3)+"rad"))}});var Et=se(q,r)||[];V.forEach(function(yt){var Ht=lt[yt.getAttribute("data-tag")];if(Ht){dn.copy(Ht).project(x);var Ct=(dn.x*.5+.5)*A.w,It=(-dn.y*.5+.5)*A.h,Ot=(yt._w=_t(yt)._bw||yt._w||120)/2+8,ee=dn.z>1||Ct<Ot||Ct>A.w-Ot||It<14||It>A.h-14||Et.some(function(kt){return Ct-Ot<kt[2]&&Ct+Ot>kt[0]&&It-9<kt[3]&&It+9>kt[1]});yt.classList.toggle("is-off",ee),ee||(yt.style.transform="translate3d("+Ct.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var Oe=new he("#25b1ce"),ae=new he("#c9cdc8"),Be=new he(.36,.37,.36);function $e(A){return f==="all"||(u[A]||"").split(" ").indexOf(f)>-1}var qe=null;function Ye(){Object.keys(W).forEach(function(A){var K=$e(A),$=A===S?.42:A===p?.26:0;W[A].forEach(function(q){(Array.isArray(q.material)?q.material:[q.material]).forEach(function(ot){q.userData.flat?ot.color.copy(q.userData.base).lerp(Oe,$?$+.25:0):ot.emissive.copy(Oe).multiplyScalar($*.1);var Et=ot.userData.c0=ot.userData.c0||ot.color.clone();if(!q.userData.flat){if(ot.userData.tr){q.visible=K;return}ot.color.copy(Et),K||(q.userData.keep?ot.color.copy(ae):(ot.color.multiplyScalar(.3),ot.emissive.add(Be)))}}),q.castShadow=!q.userData.flat&&!q.userData.keep})}),l.forEach(function(A){A.classList.toggle("is-dim",!$e(A.getAttribute("data-gp-open")))}),qe!==f&&(qe=f,M.shadowMap.needsUpdate=!0),I=!0}var rn=new Dr,ie=new Pt,pn=null,ze=null;function Ci(A){var K=M.domElement.getBoundingClientRect();ie.set((A.clientX-K.left)/K.width*2-1,-((A.clientY-K.top)/K.height)*2+1),rn.setFromCamera(ie,x);for(var $=rn.intersectObjects(tt,!1),q=0;q<$.length;q++){var ot=$[q].object.userData.id;if(ot&&$e(ot))return ot}return null}var xn={},nr=!1;M.domElement.addEventListener("pointerdown",function(A){xn[A.pointerId]=1,Object.keys(xn).length>1&&(nr=!0),pn=A.button===0&&!nr?{x:A.clientX,y:A.clientY}:null,bn=null}),M.domElement.addEventListener("pointermove",function(A){A.pointerType!=="mouse"||A.buttons||(ze=A)}),M.domElement.addEventListener("pointerleave",function(){ze=null,ke(null)}),M.domElement.addEventListener("pointerup",function(A){if(!pn||ni||Math.hypot(A.clientX-pn.x,A.clientY-pn.y)>6){pn=null;return}pn=null;var K=Ci(A);K?g(K):d.matches||b()});var ei={},ni=!1;r.addEventListener("pointerdown",function(A){A.button===0&&A.target.closest&&A.target.closest(".gp-pin")&&(ei[A.pointerId]={x:A.clientX,y:A.clientY})}),document.addEventListener("pointermove",function(A){var K=ei[A.pointerId];if(!(!K||Math.hypot(A.clientX-K.x,A.clientY-K.y)<6)){delete ei[A.pointerId],ni=!0;var $=new PointerEvent("pointerdown",{pointerId:A.pointerId,pointerType:A.pointerType,isPrimary:A.isPrimary,button:0,buttons:1,clientX:A.clientX,clientY:A.clientY,bubbles:!1,cancelable:!0});Object.defineProperty($,"pageX",{value:A.pageX}),Object.defineProperty($,"pageY",{value:A.pageY}),M.domElement.dispatchEvent($)}}),["pointerup","pointercancel"].forEach(function(A){document.addEventListener(A,function(K){delete ei[K.pointerId],delete xn[K.pointerId],Object.keys(xn).length||(nr=!1),ni&&setTimeout(function(){ni=!1},0)})}),M.domElement.addEventListener("dblclick",function(A){var K=M.domElement.getBoundingClientRect(),$=new st;ie.set((A.clientX-K.left)/K.width*2-1,-((A.clientY-K.top)/K.height)*2+1),rn.setFromCamera(ie,x);var q=rn.ray.origin,ot=rn.ray.direction;ot.y>-.02||($.copy(q).addScaledVector(ot,-q.y/ot.y),Dn($,Hn.clamp(x.position.distanceTo(U.target)*.55,U.minDistance,U.maxDistance)))});function ke(A){A!==p&&(p&&cn(p,"is-hover",!1),p=A,A&&cn(A,"is-hover",!0),M.domElement.style.cursor=A?"pointer":"",Ye())}function cn(A,K,$){c.concat(l).forEach(function(q){var ot=q.getAttribute("data-gp-obj")||q.getAttribute("data-gp-open");ot===A&&q.classList.toggle(K,$)})}function Jn(A,K,$){var q=M.domElement.getBoundingClientRect();ie.set((A-q.left)/q.width*2-1,-((K-q.top)/q.height)*2+1),rn.setFromCamera(ie,x);var ot=rn.ray.origin,Et=rn.ray.direction,yt=Et.y<-.02?-ot.y/Et.y:1e5;U.zoomSpeed=$*Hn.clamp(yt/x.position.distanceTo(U.target),.35,1.6)}function en(A){var K=A.touches[0],$=A.touches[1];Jn((K.clientX+$.clientX)/2,(K.clientY+$.clientY)/2,1)}r.addEventListener("touchmove",function(A){A.touches.length===2&&en(A)},{passive:!0,capture:!0});var yn;function mi(){o.classList.add("is-visible"),clearTimeout(yn),yn=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("transitionend",function(A){A.propertyName==="max-width"&&Ee()}),r.addEventListener("scroll",function(){r.scrollLeft=r.scrollTop=0}),r.addEventListener("focusin",function(A){var K=A.target.closest(".gp-pin");K&&K.matches(":focus-visible")&&zi(K.getAttribute("data-gp-open"))}),r.addEventListener("wheel",function(A){U.enableZoom=!!(A.ctrlKey||A.metaKey),U.enableZoom&&Jn(A.clientX,A.clientY,1.2),U.enableZoom?bn=null:mi()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(A){(A.ctrlKey||A.metaKey)&&(A.preventDefault(),!(A.target===M.domElement||!A.isTrusted)&&(U.enableZoom=!0,bn=null,M.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:A.deltaX,deltaY:A.deltaY,deltaMode:A.deltaMode,clientX:A.clientX,clientY:A.clientY,ctrlKey:A.ctrlKey,metaKey:A.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1});var to=0;r.addEventListener("touchstart",function(A){U.enableZoom=!0,A.touches.length===2&&en(A),A.touches.length===1&&!A.target.closest(".gp-pin")&&to++<3&&mi()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(A){var K=A.key,$=x.position.distanceTo(U.target)*.12,q=new st().subVectors(U.target,x.position).setY(0).normalize(),ot=new st(-q.z,0,q.x),Et=null;if(K==="ArrowUp")Et=q.multiplyScalar($);else if(K==="ArrowDown")Et=q.multiplyScalar(-$);else if(K==="ArrowLeft")Et=ot.multiplyScalar(-$);else if(K==="ArrowRight")Et=ot.multiplyScalar($);else if(K==="+"||K==="="){Sr(.7),A.preventDefault();return}else if(K==="-"||K==="_"){Sr(1.4),A.preventDefault();return}else if(K==="0"){Ja(),A.preventDefault();return}Et&&(A.preventDefault(),Dn(U.target.clone().add(Et),x.position.distanceTo(U.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){Sr(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){Sr(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",Ja);var eo=t("[data-gp-fullscreen]",i);eo&&document.fullscreenEnabled&&i.requestFullscreen&&(eo.hidden=!1,eo.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){eo.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function su(){try{return decodeURIComponent(location.hash.slice(1))}catch{return""}}function au(A){var K=!1,$=!1,q=null;function ot(It,Ot){var ee=c.filter(function(Mt){return Mt.getAttribute("data-gp-obj")===It})[0];if(ee){$e(It)||Ht("all");var kt=document.activeElement;kt&&kt.closest&&kt.closest(".gp-pin, .gp-obj__btn")&&(q=kt),K=!!(Ot&&Ot.mouse),$=!!(Ot&&Ot.key),S&&cn(S,"is-active",!1),S=It,cn(It,"is-active",!0);var Ie=t("[data-gp-info]",ee).cloneNode(!0);Ie.hidden=!1,Ie.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(Ie),s.hidden=!1,s.scrollTop=0,it=Math.max(0,ja()-56),A&&(St=d.matches?0:s.offsetWidth+32,A.paint(),Ot&&Ot.fly?A.flyTo(It):A.ensureVisible(It),setTimeout(A.paint,340)),Ot&&Ot.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+It),Et()}}function Et(){e(".gp-switch__btn, .gp__state a",i).forEach(function(It){It.hash=S?"#"+S:""})}function yt(It){if(!S)return null;cn(S,"is-active",!1);var Ot=S;S=null;var ee=s.contains(document.activeElement)||document.activeElement===document.body,kt=q||(d.matches||$)&&t('.gp-obj[data-gp-obj="'+Ot+'"] .gp-obj__btn');return q=null,s.hidden=!0,It&&It.key==="Escape"&&K&&kt===document.activeElement?kt.blur():ee&&kt&&kt.focus({preventScroll:!$}),Et(),St=it=0,A&&(A.paint(),setTimeout(A.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),Ot}g=ot,b=yt,t("[data-gp-close]",s).addEventListener("click",yt),document.addEventListener("keydown",function(It){It.key==="Escape"&&S&&!document.querySelector("dialog[open]")&&yt(It)}),l.forEach(function(It){var Ot=It.getAttribute("data-gp-open");It.addEventListener("click",function(ee){ni||ot(Ot,{mouse:ee.detail>0})}),It.addEventListener("mouseenter",function(){A&&A.hover(Ot)}),It.addEventListener("mouseleave",function(){A&&A.hover(null)})}),c.forEach(function(It){var Ot=It.getAttribute("data-gp-obj");t(".gp-obj__btn",It).addEventListener("click",function(ee){var kt=ee.detail===0;ot(Ot,{fly:!0,focus:d.matches||kt,key:kt});var Ie=i.getBoundingClientRect().top;!d.matches&&(Ie<0||Ie>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),It.addEventListener("mouseenter",function(){A&&A.hover(Ot)}),It.addEventListener("mouseleave",function(){A&&A.hover(null)})});function Ht(It){f=It,h.forEach(function(Ot){var ee=Ot.getAttribute("data-gp-filter")===It;Ot.classList.toggle("is-active",ee),Ot.setAttribute("aria-pressed",String(ee))}),c.forEach(function(Ot){Ot.classList.toggle("is-dim",!$e(Ot.getAttribute("data-gp-obj")))}),S&&!$e(S)&&yt(),A&&A.paint(),i.classList.toggle("is-infra",f==="infra"),A&&f!=="all"&&f!=="infra"&&!S&&A.fitTo(Object.keys(u).filter($e)),A&&f==="infra"&&A.overview()}h.forEach(function(It){It.addEventListener("click",function(){Ht(It.getAttribute("data-gp-filter"))})});var Ct=su();Ct&&u.hasOwnProperty(Ct)&&setTimeout(function(){ot(Ct,{fly:!0})},400),window.addEventListener("hashchange",function(){var It=su();It&&u.hasOwnProperty(It)?ot(It,{fly:!0}):It||yt()})}var mc=!0;new IntersectionObserver(function(A){mc=A[0].isIntersecting,mc&&(I=!0)}).observe(i),new ResizeObserver(Xt).observe(r),U.addEventListener("change",function(){I=!0});var ou=0,Jr=16.7;function gc(A){return n?1:1-Math.pow(1-A,Jr/16.7)}var lu=M.getPixelRatio(),no=!0,io=0,cu=0,_c=0,vc=16,ro=16,xc=0,hu=0;function zd(){++xc<3||io<0||(no?(vc+=(Jr-vc)*.12,_c=Hn.clamp(_c+(Jr>28?1:-1),0,10),_c>8&&(io=1)):(ro=cu?ro+(Jr-ro)*.12:Jr,++cu===20&&ro>vc*.85&&(io=-1)))}function uu(A){no!==A&&(no=A,M.setPixelRatio(A?lu:Math.max(.75,lu*.66)))}var Ws=new Ki,Xs=new ci,fu=new st,du=new st,so=new st,Kr=null;function kd(){var A=(Tt.cityB||[])[0];A&&(Kr=A.m.map(function(K){var $=new Te(K.geometry,K.material.clone());return $.material.transparent=!0,$.material.opacity=0,$.material.depthWrite=!1,$.receiveShadow=K.receiveShadow,$.frustumCulled=!1,$.position.copy(K.position),y.add($),$}))}function Gd(){Kr&&(Kr.drawn?(Kr.forEach(function(q){q.visible=!1}),Kr=null):Kr.drawn=!0);var A=U.target,K=x.position.distanceTo(A),$=K*Math.tan(Hn.degToRad(x.fov/2))*x.aspect;du.set(1,0,0).applyQuaternion(x.quaternion),(Tt.cityB||[]).forEach(function(q){var ot=!1;if(K<1700&&A.z<q.max[2]-60){Xs.min.fromArray(q.min),Xs.max.fromArray(q.max);for(var Et=-4;Et<=4&&!ot;Et++)if(so.copy(A).addScaledVector(du,Et*$*.2),so.y=12,!Xs.containsPoint(so)){Ws.origin.copy(x.position),Ws.direction.subVectors(so,x.position);var yt=Ws.direction.length();Ws.direction.normalize(),ot=Xs.containsPoint(x.position)||!!Ws.intersectBox(Xs,fu)&&fu.distanceTo(x.position)<yt}}var Ht=ot?0:1;Math.abs(q.o-Ht)<.01&&q.o===Ht||(q.o=Math.abs(q.o-Ht)<.02||n?Ht:q.o+(Ht-q.o)*gc(.2),q.m.forEach(function(Ct){var It=q.o<1;Ct.material.transparent!==It&&(Ct.material.transparent=It,Ct.material.needsUpdate=!0),Ct.material.opacity=q.o,Ct.material.depthWrite=!It,Ct.visible!==q.o>0&&(Ct.visible=q.o>0,M.shadowMap.needsUpdate=!0)}),I=!0)})}function pu(A){if(requestAnimationFrame(pu),Jr=Math.min(500,A-ou),ou=A,!!mc){if(bn){var K=Math.min(1,(A-bn.t0)/bn.dur),$=Gs(K);U.target.lerpVectors(bn.from.t,bn.to.t,$),x.position.lerpVectors(bn.from.p,bn.to.p,$),K>=1&&(bn=null),I=!0}Math.abs(Vt-it)>.5?(Vt+=(it-Vt)*gc(.18),Se(),I=!0):Vt!==it&&(Vt=it,Se(),I=!0),Math.abs(bt-St)>.5?(bt+=(St-bt)*gc(.18),Se(),I=!0):bt!==St&&(bt=St,Se(),I=!0),U.update()&&(I=!0),Ka(),ze&&(ke(Ci(ze)),ze=null),I?(zd(),uu(!(io>0&&xc>2)),hu=A):(xc=0,!no&&A-hu>130&&(uu(!0),I=!0)),I&&(I=!1,Gd(),M.render(y,x),Ee())}}var yc;M.domElement.addEventListener("webglcontextlost",function(){clearTimeout(yc),yc=setTimeout(function(){i.classList.add("is-nogl"),document.fullscreenElement&&document.exitFullscreen()},4e3)}),M.domElement.addEventListener("webglcontextrestored",function(){clearTimeout(yc),i.classList.remove("is-nogl"),_(),M.shadowMap.needsUpdate=I=!0}),document.addEventListener("visibilitychange",function(){document.hidden||(I=!0)});function mu(A){var K=window.AbortController&&new AbortController,$=K&&setTimeout(function(){K.abort()},4e4);return fetch(i.getAttribute("data-gp-src"),K?{signal:K.signal}:{}).then(function(q){if(!q.ok)throw new Error("HTTP "+q.status);return q.json()}).then(function(q){return clearTimeout($),q},function(q){if(clearTimeout($),!A)throw q;return new Promise(function(ot){setTimeout(ot,1500)}).then(function(){return mu(A-1)})})}var gu=!1;function $r(A){return function(){if(gu)return A.apply(null,arguments)}}au({paint:$r(Ye),flyTo:$r(Vs),ensureVisible:$r(zi),fitTo:$r(Hs),hover:$r(ke),overview:$r(Yr)});function Vd(){return window.performance&&performance.mark&&performance.mark("gp-built"),M.compileAsync?Promise.race([M.compileAsync(y,x).catch(function(){}),new Promise(function(A){setTimeout(A,5e3)})]):null}mu(2).then(function(A){return Dt(A)}).then(function(){return Xt(),ks(Xr(ti())),Ye(),kd(),Vd()}).then(function(){i.classList.add("is-ready"),gu=!0,bn=null,y.updateMatrixWorld(!0),S?Vs(S):f!=="all"&&f!=="infra"&&Hs(Object.keys(u).filter($e)),requestAnimationFrame(pu)}).catch(function(A){console.warn("\u0413\u0435\u043D\u043F\u043B\u0430\u043D 3D:",A),i.classList.add("is-nogl")})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
