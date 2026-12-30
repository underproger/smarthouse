/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tu=0,Hc=1,Au=2;var Dr=1,Ru=2,ws=3,_r=0,Fn=1,ge=2,Nr=0,Ts=1,Wc=2,Xc=3,Yc=4,Cu=5;var Ur=100,Iu=101,Pu=102,Lu=103,Du=104,Nu=200,Uu=201,Fu=202,Ou=203,Zc=204,Jc=205,Bu=206,zu=207,ku=208,Gu=209,Vu=210,Hu=211,Wu=212,Xu=213,Yu=214,Mo=0,bo=1,So=2,cs=3,Eo=4,wo=5,To=6,Ao=7,nl=0,Zu=1,Ju=2,Ui=0,Kc=1,$c=2,qc=3,Ia=4,jc=5,Qc=6,th=7;var eh=300,Fr=301,As=302,il=303,rl=304,hs=1e3,gi=1001,Ro=1002,Pn=1003,Ku=1004;var Pa=1005;var Yn=1006,sl=1007;var Qi=1008;var $n=1009,nh=1010,ih=1011,Rs=1012,al=1013,Ai=1014,xi=1015,Ri=1016,ol=1017,ll=1018,Or=1020,rh=35902,sh=35899,ah=1021,oh=1022,Ci=1023,Zi=1026,tr=1027,cl=1028,hl=1029,vr=1030,ul=1031;var fl=1033,La=33776,Da=33777,Na=33778,Ua=33779,dl=35840,pl=35841,ml=35842,gl=35843,_l=36196,vl=37492,xl=37496,yl=37488,Ml=37489,Fa=37490,bl=37491,Sl=37808,El=37809,wl=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Gl=36284,Oa=36285,Vl=36286;var ta=2300,Co=2301,xo=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var $u=3200;var Ba=0,qu=1,er="",Un="srgb",ea="srgb-linear",na="linear",Je="srgb";var yo=7680;var ju=519,Qu=512,tf=513,ef=514,lh=515,nf=516,rf=517,ch=518,hh=519,sf=35044;var uh="300 es",_i=2e3,us=2001;function Dd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=ia("canvas");return i.style.display="block",i}var Yh={},fs=null;function fh(...i){let t="THREE."+i.shift();fs?fs("log",t,...i):console.log(t,...i)}function of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=of(i);let t="THREE."+i.shift();if(fs)fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=of(i);let t="THREE."+i.shift();if(fs)fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ks(...i){let t=i.join(" ");t in Yh||(Yh[t]=!0,xe(...i))}function lf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var cf={[Mo]:Mo,[So]:To,[Eo]:Eo,[cs]:wo,[bo]:bo,[To]:So,[Ao]:Ao,[wo]:cs},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,$s=Math.PI/180,ds=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function Ud(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function Od(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*$s}function Yd(i){return i*ds}function Zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kd(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),p=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*d,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(i,t){if(t.constructor===Float32Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uf(i,t){if(t.constructor===Float32Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jn={DEG2RAD:$s,RAD2DEG:ds,generateUUID:Br,clamp:Le,euclideanModulo:dh,mapLinear:Ud,inverseLerp:Fd,lerp:qs,damp:Od,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:Xd,radToDeg:Yd,isPowerOfTwo:Zd,ceilPowerOfTwo:Jd,floorPowerOfTwo:ph,setQuaternionFromProperEuler:Kd,normalize:uf,denormalize:hf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],m=s[a+0],u=s[a+1],p=s[a+2],S=s[a+3];if(d!==S||l!==m||c!==u||h!==p){let f=l*m+c*u+h*p+d*S;f<0&&(m=-m,u=-u,p=-p,S=-S,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],m=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*m,t[e+1]=l*p+h*m+c*d-o*u,t[e+2]=c*p+h*u+o*m-l*d,t[e+3]=h*p-o*d-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),m=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"YXZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"ZXY":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"ZYX":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"YZX":this._x=m*h*d+c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d-m*u*p;break;case"XZY":this._x=m*h*d-c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d+m*u*p;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],m=n+o+d;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new nt,Jh=new si,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],p=n[8],S=r[0],f=r[3],g=r[6],b=r[1],M=r[4],v=r[7],E=r[2],y=r[5],_=r[8];return s[0]=a*S+o*b+l*E,s[3]=a*f+o*M+l*y,s[6]=a*g+o*v+l*_,s[1]=c*S+h*b+d*E,s[4]=c*f+h*M+d*y,s[7]=c*g+h*v+d*_,s[2]=m*S+u*b+p*E,s[5]=m*f+u*M+p*y,s[8]=m*g+u*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,m=o*l-h*s,u=c*s-a*l,p=e*d+n*m+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=d*S,t[1]=(r*c-h*n)*S,t[2]=(o*n-r*a)*S,t[3]=m*S,t[4]=(h*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new Me,Kh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?na:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var ze=$d();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Jr===void 0&&(Jr=ia("canvas")),Jr.width=t.width,Jr.height=t.height;let r=Jr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(cc(r[a].image)):s.push(cc(r[a]))}else s=cc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var jd=0,hc=new nt,Zn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gi,r=gi,s=Yn,a=Qi,o=Ci,l=$n,c=i.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Br(),this.name="",this.source=new ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=eh;Zn.DEFAULT_ANISOTROPY=1;var on=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],p=l[9],S=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-S)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+S)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,E=(g+1)/2,y=(h+m)/4,_=(d+S)/4,x=(p+f)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=y/n,s=_/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=y/r,s=x/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=x/s),this.set(n,r,s,e),this}let b=Math.sqrt((f-p)*(f-p)+(d-S)*(d-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(f-p)/b,this.y=(d-S)/b,this.z=(m-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new on(0,0,t,e),this.scissorTest=!1,this.viewport=new on(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Zn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ps(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends Zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f)}set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=m,g[3]=u,g[7]=p,g[11]=S,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Kr.setFromMatrixColumn(t,0).length(),s=1/Kr.setFromMatrixColumn(t,1).length(),a=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=m-S*c,e[9]=-o*l,e[2]=S-m*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m+S*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m-S*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=S-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=m*c+S,e[1]=l*d,e[5]=S*c+m,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=S-m*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=m-S*d}else if(t.order==="XZY"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=m*d+S,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=S*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tp)}lookAt(t,e,n){let r=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ir.crossVectors(n,ni),ir.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ir.crossVectors(n,ni)),ir.normalize(),Ka.crossVectors(ni,ir),r[0]=ir.x,r[4]=Ka.x,r[8]=ni.x,r[1]=ir.y,r[5]=Ka.y,r[9]=ni.y,r[2]=ir.z,r[6]=Ka.z,r[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],p=n[2],S=n[6],f=n[10],g=n[14],b=n[3],M=n[7],v=n[11],E=n[15],y=r[0],_=r[4],x=r[8],R=r[12],T=r[1],A=r[5],F=r[9],Z=r[13],D=r[2],U=r[6],H=r[10],k=r[14],L=r[3],B=r[7],J=r[11],W=r[15];return s[0]=a*y+o*T+l*D+c*L,s[4]=a*_+o*A+l*U+c*B,s[8]=a*x+o*F+l*H+c*J,s[12]=a*R+o*Z+l*k+c*W,s[1]=h*y+d*T+m*D+u*L,s[5]=h*_+d*A+m*U+u*B,s[9]=h*x+d*F+m*H+u*J,s[13]=h*R+d*Z+m*k+u*W,s[2]=p*y+S*T+f*D+g*L,s[6]=p*_+S*A+f*U+g*B,s[10]=p*x+S*F+f*H+g*J,s[14]=p*R+S*Z+f*k+g*W,s[3]=b*y+M*T+v*D+E*L,s[7]=b*_+M*A+v*U+E*B,s[11]=b*x+M*F+v*H+E*J,s[15]=b*R+M*Z+v*k+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],m=t[10],u=t[14],p=t[3],S=t[7],f=t[11],g=t[15],b=l*u-c*m,M=o*u-c*d,v=o*m-l*d,E=a*u-c*h,y=a*m-l*h,_=a*d-o*h;return e*(S*b-f*M+g*v)-n*(p*b-f*E+g*y)+r*(p*M-S*E+g*_)-s*(p*v-S*y+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],m=t[10],u=t[11],p=t[12],S=t[13],f=t[14],g=t[15],b=e*o-n*a,M=e*l-r*a,v=e*c-s*a,E=n*l-r*o,y=n*c-s*o,_=r*c-s*l,x=h*S-d*p,R=h*f-m*p,T=h*g-u*p,A=d*f-m*S,F=d*g-u*S,Z=m*g-u*f,D=b*Z-M*F+v*A+E*T-y*R+_*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*Z-l*F+c*A)*U,t[1]=(r*F-n*Z-s*A)*U,t[2]=(S*_-f*y+g*E)*U,t[3]=(m*y-d*_-u*E)*U,t[4]=(l*T-a*Z-c*R)*U,t[5]=(e*Z-r*T+s*R)*U,t[6]=(f*v-p*_-g*M)*U,t[7]=(h*_-m*v+u*M)*U,t[8]=(a*F-o*T+c*x)*U,t[9]=(n*T-e*F-s*x)*U,t[10]=(p*y-S*v+g*b)*U,t[11]=(d*v-h*y-u*b)*U,t[12]=(o*R-a*A-l*x)*U,t[13]=(e*A-n*R+r*x)*U,t[14]=(S*M-p*E-f*b)*U,t[15]=(h*E-d*M+m*b)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,m=s*c,u=s*h,p=s*d,S=a*h,f=a*d,g=o*d,b=l*c,M=l*h,v=l*d,E=n.x,y=n.y,_=n.z;return r[0]=(1-(S+g))*E,r[1]=(u+v)*E,r[2]=(p-M)*E,r[3]=0,r[4]=(u-v)*y,r[5]=(1-(m+g))*y,r[6]=(f+b)*y,r[7]=0,r[8]=(p+M)*_,r[9]=(f-b)*_,r[10]=(1-(m+S))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Kr.set(r[0],r[1],r[2]).length(),o=Kr.set(r[4],r[5],r[6]).length(),l=Kr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,d=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=_i,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),p,S;if(l)p=s/(a-s),S=a*s/(a-s);else if(o===_i)p=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===us)p=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),p,S;if(l)p=1/(a-s),S=a/(a-s);else if(o===_i)p=-2/(a-s),S=-(a+s)/(a-s);else if(o===us)p=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Kr=new nt,bi=new qe,Qd=new nt(0,0,0),tp=new nt(1,1,1),ir=new nt,Ka=new nt,ni=new nt,qh=new qe,jh=new si,Di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Le(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ep=0,Qh=new nt,$r=new si,Gi=new qe,$a=new nt,Vs=new nt,np=new nt,ip=new si,tu=new nt(1,0,0),eu=new nt(0,1,0),nu=new nt(0,0,1),iu={type:"added"},rp={type:"removed"},qr={type:"childadded",child:null},uc={type:"childremoved",child:null},Qe=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Di,n=new si,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new Me}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Vs,$a,this.up):Gi.lookAt($a,Vs,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(Gi),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),qr.child=t,this.dispatchEvent(qr),qr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),m=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new nt(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cr=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),g=this._getHandJoint(c,S);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&m>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},qa={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ze.workingColorSpace){if(t=dh(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=fc(a,s,t+1/3),this.g=fc(a,s,t),this.b=fc(a,s,t-1/3)}return ze.colorSpaceToWorking(this,r),this}setStyle(t,e=Un){function n(s){s!==void 0&&parseFloat(s)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=ff[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return ze.workingToColorSpace(kn.copy(this),t),Math.round(Le(kn.r*255,0,255))*65536+Math.round(Le(kn.g*255,0,255))*256+Math.round(Le(kn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(kn.copy(this),e);let n=kn.r,r=kn.g,s=kn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=Un){ze.workingToColorSpace(kn.copy(this),t);let e=kn.r,n=kn.g,r=kn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(qa);let n=qs(rr.h,qa.h,e),r=qs(rr.s,qa.s,e),s=qs(rr.l,qa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new fe;fe.NAMES=ff;var sa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new fe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new nt,Vi=new nt,dc=new nt,Hi=new nt,jr=new nt,Qr=new nt,ru=new nt,pc=new nt,mc=new nt,gc=new nt,_c=new on,vc=new on,xc=new on,lr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Si.subVectors(t,e),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Si.subVectors(r,e),Vi.subVectors(n,e),dc.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(Vi),l=Si.dot(dc),c=Vi.dot(Vi),h=Vi.dot(dc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,p=(a*h-o*l)*m;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return _c.setScalar(0),vc.setScalar(0),xc.setScalar(0),_c.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(_c,s.x),a.addScaledVector(vc,s.y),a.addScaledVector(xc,s.z),a}static isFrontFacing(t,e,n,r){return Si.subVectors(n,e),Vi.subVectors(t,e),Si.cross(Vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),Si.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;jr.subVectors(r,n),Qr.subVectors(s,n),pc.subVectors(t,n);let l=jr.dot(pc),c=Qr.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,r);let h=jr.dot(mc),d=Qr.dot(mc);if(h>=0&&d<=h)return e.copy(r);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(jr,a);gc.subVectors(t,s);let u=jr.dot(gc),p=Qr.dot(gc);if(p>=0&&u<=p)return e.copy(s);let S=u*c-l*p;if(S<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Qr,o);let f=h*p-u*d;if(f<=0&&d-h>=0&&u-p>=0)return ru.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(ru,o);let g=1/(f+S+m);return a=S*g,o=m*g,e.copy(n).addScaledVector(jr,a).addScaledVector(Qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Qa.subVectors(this.max,Hs),ts.subVectors(t.a,Hs),es.subVectors(t.b,Hs),ns.subVectors(t.c,Hs),sr.subVectors(es,ts),ar.subVectors(ns,es),wr.subVectors(ts,ns);let e=[0,-sr.z,sr.y,0,-ar.z,ar.y,0,-wr.z,wr.y,sr.z,0,-sr.x,ar.z,0,-ar.x,wr.z,0,-wr.x,-sr.y,sr.x,0,-ar.y,ar.x,0,-wr.y,wr.x,0];return!yc(e,ts,es,ns,Qa)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,ts,es,ns,Qa))?!1:(to.crossVectors(sr,ar),e=[to.x,to.y,to.z],yc(e,ts,es,ns,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ei=new nt,ja=new oi,ts=new nt,es=new nt,ns=new nt,sr=new nt,ar=new nt,wr=new nt,Hs=new nt,Qa=new nt,to=new nt,Tr=new nt;function yc(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Tr.fromArray(i,s);let o=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=t.dot(Tr),c=e.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new nt,eo=new Pt,ap=0,ri=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uf(t,this.array)}};var aa=class extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}},op=new oi,Ws=new nt,Mc=new nt,cr=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ws,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Mc)),this.expandByPoint(Ws.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lp=0,mi=new qe,bc=new Qe,is=new nt,ii=new oi,Xs=new oi,In=new nt,Ke=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dd(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(ii.min,Xs.min),ii.expandByPoint(In),In.addVectors(ii.max,Xs.max),ii.expandByPoint(In)):(ii.expandByPoint(Xs.min),ii.expandByPoint(Xs.max))}ii.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)In.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(In));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),In.add(is)),r=Math.max(r,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new nt,l[R]=new nt;let h=new nt,d=new nt,m=new nt,u=new Pt,p=new Pt,S=new Pt,f=new nt,g=new nt;function b(R,T,A){c[R]=c[T]=c[A]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),m.fromBufferAttribute(n,A),u.fromBufferAttribute(s,R),p.fromBufferAttribute(s,T),S.fromBufferAttribute(s,A),d.sub(h),m.sub(h),p.sub(u),S.sub(u);let F=1/(p.x*S.y-S.x*p.y);isFinite(F)&&(f.copy(d).multiplyScalar(S.y).addScaledVector(m,-p.y).multiplyScalar(F),g.copy(m).multiplyScalar(p.x).addScaledVector(d,-S.x).multiplyScalar(F),o[R].add(f),o[T].add(f),o[A].add(f),l[R].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let A=M[R],F=A.start,Z=A.count;for(let D=F,U=F+Z;D<U;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new nt,E=new nt,y=new nt,_=new nt;function x(R){y.fromBufferAttribute(r,R),_.copy(y);let T=o[R];v.copy(T),v.sub(y.multiplyScalar(y.dot(T))).normalize(),E.crossVectors(_,T);let F=E.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,T=n.count;R<T;++R)c[R]&&x(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new nt,s=new nt,a=new nt,o=new nt,l=new nt,c=new nt,h=new nt,d=new nt;if(t)for(let m=0,u=t.count;m<u;m+=3){let p=t.getX(m+0),S=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,m=new c.constructor(l.length*h),u=0,p=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let g=0;g<h;g++)m[p++]=c[u++]}return new ri(m,h,d)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new nt,cp=new nt,hp=new Me,Xn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Sc.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Sc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hp.getNormalMatrix(t),r=this.coplanarPoint(Sc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},up=0,Ji=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ts,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new nt,Ec=new nt,no=new nt,io=new nt,Ki=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ec.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Ec);let s=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),h=Math.abs(1-a*a),d,m,u,p;if(h>0)if(d=a*l-o,m=a*o-l,p=s*h,d>=0)if(m>=-p)if(m<=p){let S=1/h;d*=S,m*=S,u=d*(d+a*m+2*o)+m*(a*d+m+2*l)+c}else m=s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m=-s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m<=-p?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c):m<=p?(d=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ec).addScaledVector(no,m),u}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(o=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,m=t.y-a.y,u=t.z-a.z,p=e.x-a.x,S=e.y-a.y,f=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),_,x,R,T,A,F,Z,D,U,H,k,L;if(v>=E&&v>=y?(R=l,F=d,U=p,L=g,l>=0?(_=c,x=h,T=m,A=u,Z=S,D=f,H=b,k=M):(_=h,x=c,T=u,A=m,Z=f,D=S,H=M,k=b)):E>=y?(R=c,F=m,U=S,L=b,c>=0?(_=h,x=l,T=u,A=d,Z=f,D=p,H=M,k=g):(_=l,x=h,T=d,A=u,Z=p,D=f,H=g,k=M)):(R=h,F=u,U=f,L=M,h>=0?(_=l,x=c,T=d,A=m,Z=p,D=S,H=g,k=b):(_=c,x=l,T=m,A=d,Z=S,D=p,H=b,k=g)),R===0)return null;let B=_/R,J=x/R,W=1/R,st=T-B*F,ot=A-J*F,G=Z-B*U,C=D-J*U,X=H-B*L,Q=k-J*L,q=X*C-Q*G,ct=st*Q-ot*X,ut=G*ot-C*st;if(r){if(q<0||ct<0||ut<0)return null}else if((q<0||ct<0||ut<0)&&(q>0||ct>0||ut>0))return null;let dt=q+ct+ut;if(dt===0)return null;let Rt=W*(q*F+ct*U+ut*L);return(dt>0?Rt<0:Rt>0)?null:this.at(Rt/dt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Do=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new qe,Ar=new Ki,ro=new cr,au=new nt,so=new nt,ao=new nt,oo=new nt,wc=new nt,lo=new nt,ou=new nt,co=new nt,be=class extends Qe{constructor(t=new Ke,e=new Do){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(wc.fromBufferAttribute(d,t),a?lo.addScaledVector(wc,h):lo.addScaledVector(wc.sub(e),h))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),Ar.copy(t.ray).recast(t.near),!(ro.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(ro,au)===null||Ar.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(su.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);r=ho(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);r=ho(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=v,_=v+1,x=v+2;r=ho(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=f,M=f+1,v=f+2;r=ho(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function fp(i,t,e,n,r,s,a,o){let l;if(t.side===Fn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===_r,o),l===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,so),i.getVertexPosition(l,ao),i.getVertexPosition(c,oo);let h=fp(i,t,e,n,so,ao,oo,ou);if(h){let d=new nt;lr.getBarycoord(ou,so,ao,oo,d),r&&(h.uv=lr.getInterpolatedAttribute(r,o,l,c,d,new Pt)),s&&(h.uv1=lr.getInterpolatedAttribute(s,o,l,c,d,new Pt)),a&&(h.normal=lr.getInterpolatedAttribute(a,o,l,c,d,new nt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new nt,materialIndex:0};lr.getNormal(so,ao,oo,m.normal),h.face=m,h.barycoord=d}return h}var la=class extends Zn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Pn,h=Pn,d,m){super(null,a,o,l,c,h,r,s,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends ri{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new qe,lu=new qe,uo=[],cu=new oi,dp=new qe,Ys=new be,Zs=new cr,fn=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),cu.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Zs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,rs),lu.multiplyMatrices(n,rs),Ys.matrixWorld=lu,Ys.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=s,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(r*this.count),r,this.count,cl,xi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rr=new cr,pp=new Pt(.5,.5),fo=new nt,hr=class{constructor(t=new Xn,e=new Xn,n=new Xn,r=new Xn,s=new Xn,a=new Xn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],m=s[6],u=s[7],p=s[8],S=s[9],f=s[10],g=s[11],b=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,u-h,g-p,E-b).normalize(),r[1].setComponents(c+a,u+h,g+p,E+b).normalize(),r[2].setComponents(c+o,u+d,g+S,E+M).normalize(),r[3].setComponents(c-o,u-d,g-S,E-M).normalize(),n)r[4].setComponents(l,m,f,v).normalize(),r[5].setComponents(c-l,u-m,g-f,E-v).normalize();else if(r[4].setComponents(c-l,u-m,g-f,E-v).normalize(),e===_i)r[5].setComponents(c+l,u+m,g+f,E+v).normalize();else if(e===us)r[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=pp.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(fo.x=r.normal.x>0?t.max.x:t.min.x,fo.y=r.normal.y>0?t.max.y:t.min.y,fo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new qe,No=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new hr),n[r].setFromProjectionMatrix(hu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new hr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ca=class extends Zn{constructor(t=[],e=Fr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ha=class extends Zn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Zn{constructor(t,e,n=Ai,r,s,a,o=Pn,l=Pn,c,h=Zi,d=1){if(h!==Zi&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends $i{constructor(t,e=Ai,n=Fr,r,s,a=Pn,o=Pn,l,c=Zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ln=class i extends Ke{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],m=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function p(S,f,g,b,M,v,E,y,_,x,R){let T=v/_,A=E/x,F=v/2,Z=E/2,D=y/2,U=_+1,H=x+1,k=0,L=0,B=new nt;for(let J=0;J<H;J++){let W=J*A-Z;for(let st=0;st<U;st++){let ot=st*T-F;B[S]=ot*b,B[f]=W*M,B[g]=D,c.push(B.x,B.y,B.z),B[S]=0,B[f]=0,B[g]=y>0?1:-1,h.push(B.x,B.y,B.z),d.push(st/_),d.push(1-J/x),k+=1}}for(let J=0;J<x;J++)for(let W=0;W<_;W++){let st=m+W+U*J,ot=m+W+U*(J+1),G=m+(W+1)+U*(J+1),C=m+(W+1)+U*J;l.push(st,ot,C),l.push(ot,G,C),L+=6}o.addGroup(u,L,R),u+=L,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class i extends Ke{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],m=[],u=[],p=0,S=[],f=n/2,g=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(u,2));function b(){let v=new nt,E=new nt,y=0,_=(e-t)/n;for(let x=0;x<=s;x++){let R=[],T=x/s,A=T*(e-t)+t;for(let F=0;F<=r;F++){let Z=F/r,D=Z*l+o,U=Math.sin(D),H=Math.cos(D);E.x=A*U,E.y=-T*n+f,E.z=A*H,d.push(E.x,E.y,E.z),v.set(U,_,H).normalize(),m.push(v.x,v.y,v.z),u.push(Z,1-T),R.push(p++)}S.push(R)}for(let x=0;x<r;x++)for(let R=0;R<s;R++){let T=S[R][x],A=S[R+1][x],F=S[R+1][x+1],Z=S[R][x+1];(t>0||R!==0)&&(h.push(T,A,Z),y+=3),(e>0||R!==s-1)&&(h.push(A,F,Z),y+=3)}c.addGroup(g,y,0),g+=y}function M(v){let E=p,y=new Pt,_=new nt,x=0,R=v===!0?t:e,T=v===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,f*T,0),m.push(0,T,0),u.push(.5,.5),p++;let A=p;for(let F=0;F<=r;F++){let D=F/r*l+o,U=Math.cos(D),H=Math.sin(D);_.x=R*H,_.y=f*T,_.z=R*U,d.push(_.x,_.y,_.z),m.push(0,T,0),y.x=U*.5+.5,y.y=H*.5*T+.5,u.push(y.x,y.y),p++}for(let F=0;F<r;F++){let Z=E+F,D=A+F;v===!0?h.push(D,D+1,Z):h.push(D+1,D,Z),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ur=class i extends qi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uo=class i extends Ke{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new nt,v=new nt,E=new nt;for(let y=0;y<e.length;y+=3)u(e[y+0],M),u(e[y+1],v),u(e[y+2],E),l(M,v,E,b)}function l(b,M,v,E){let y=E+1,_=[];for(let x=0;x<=y;x++){_[x]=[];let R=b.clone().lerp(v,x/y),T=M.clone().lerp(v,x/y),A=y-x;for(let F=0;F<=A;F++)F===0&&x===y?_[x][F]=R:_[x][F]=R.clone().lerp(T,F/A)}for(let x=0;x<y;x++)for(let R=0;R<2*(y-x)-1;R++){let T=Math.floor(R/2);R%2===0?(m(_[x][T+1]),m(_[x+1][T]),m(_[x][T])):(m(_[x][T+1]),m(_[x+1][T+1]),m(_[x+1][T]))}}function c(b){let M=new nt;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(b),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let b=new nt;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];let v=f(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(v,1-E)}p(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],E=a[b+4],y=Math.max(M,v,E),_=Math.min(M,v,E);y>.9&&_<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function m(b){s.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let b=new nt,M=new nt,v=new nt,E=new nt,y=new Pt,_=new Pt,x=new Pt;for(let R=0,T=0;R<s.length;R+=9,T+=6){b.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),v.set(s[R+6],s[R+7],s[R+8]),y.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),E.copy(b).add(M).add(v).divideScalar(3);let A=f(E);S(y,T+0,b,A),S(_,T+2,M,A),S(x,T+4,v,A)}}function S(b,M,v,E){E<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Pt:new nt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,r=[],s=[],a=[],o=new nt,l=new qe;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new nt)}s[0]=new nt,a[0]=new nt;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Le(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Le(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends li{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fo=class extends vs{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var uu=new nt,fu=new nt,Tc=new gh,Ac=new gh,Rc=new gh,Oo=class extends li{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new nt){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(fu.subVectors(r[0],r[1]).add(r[0]),c=fu);let d=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(uu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=uu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),S=Math.pow(d.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);S<1e-4&&(S=1),p<1e-4&&(p=S),f<1e-4&&(f=S),Tc.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,p,S,f),Ac.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,p,S,f),Rc.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,p,S,f)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),Ac.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),Rc.initCatmullRom(c.z,d.z,m.z,h.z,this.tension));return n.set(Tc.calc(l),Ac.calc(l),Rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new nt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function du(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function mp(i,t){let e=1-i;return e*e*t}function gp(i,t){return 2*(1-i)*i*t}function _p(i,t){return i*i*t}function js(i,t,e,n){return mp(i,t)+gp(i,e)+_p(i,n)}function vp(i,t){let e=1-i;return e*e*e*t}function xp(i,t){let e=1-i;return 3*e*e*i*t}function yp(i,t){return 3*(1-i)*i*i*t}function Mp(i,t){return i*i*i*t}function Qs(i,t,e,n,r){return vp(i,t)+xp(i,e)+yp(i,n)+Mp(i,r)}var da=class extends li{constructor(t=new Pt,e=new Pt,n=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,r.x,s.x,a.x,o.x),Qs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends li{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,r.x,s.x,a.x,o.x),Qs(t,r.y,s.y,a.y,o.y),Qs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends li{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends li{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends li{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(js(t,r.x,s.x,a.x),js(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends li{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(js(t,r.x,s.x,a.x),js(t,r.y,s.y,a.y),js(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(du(o,l.x,c.x,h.x,d.x),du(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}},Nc=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:Oo,CubicBezierCurve:da,CubicBezierCurve3:Bo,EllipseCurve:vs,LineCurve:pa,LineCurve3:zo,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ko,SplineCurve:ga}),Go=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Nc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ji=class extends Go{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ma(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new da(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r),new Pt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new vs(t,e,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ci=class extends ji{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ji().fromJSON(r))}return this}};function bp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=df(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Ap(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let m=e;m<r;m+=e){let u=i[m],p=i[m+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return _a(s,a,e,o,l,c,0),a}function df(i,t,e,n,r){let s;if(r===Bp(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=pu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=pu(a/n|0,i[a],i[a+1],s);return s&&xs(s,s.next)&&(xa(s),s=s.next),s}function Pr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xs(e,e.next)||ln(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _a(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Lp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Ep(i,n,r,s):Sp(i)){t.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=wp(Pr(i),t),_a(i,t,e,n,r,s,2)):a===2&&Tp(i,t,e,n,r,s):_a(Pr(i),t,e,n,r,s,1);break}}}function Sp(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=u&&Js(r,o,s,l,a,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ep(i,t,e,n){let r=i.prev,s=i,a=i.next;if(ln(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,m=a.y,u=Math.min(o,l,c),p=Math.min(h,d,m),S=Math.max(o,l,c),f=Math.max(h,d,m),g=Uc(u,p,t,e,n),b=Uc(S,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=b;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&Js(o,h,l,d,c,m,M.x,M.y)&&ln(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&Js(o,h,l,d,c,m,v.x,v.y)&&ln(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&Js(o,h,l,d,c,m,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&Js(o,h,l,d,c,m,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function wp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!xs(n,r)&&mf(n,e,e.next,r)&&va(n,r)&&va(r,n)&&(t.push(n.i,e.i,r.i),xa(e),xa(e.next),e=i=r),e=e.next}while(e!==i);return Pr(e)}function Tp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Up(a,o)){let l=gf(a,o);a=Pr(a,a.next),l=Pr(l,l.next),_a(a,t,e,n,r,s,0),_a(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Ap(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=df(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Np(c))}r.sort(Rp);for(let s=0;s<r.length;s++)e=Cp(r[s],e);return e}function Rp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Cp(i,t){let e=Ip(i,t);if(!e)return t;let n=gf(e,i);return Pr(n,n.next),Pr(e,e.next)}function Ip(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(xs(i,e))return e;do{if(xs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);va(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Pp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Pp(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function Lp(i,t,e,n){let r=i;do r.z===0&&(r.z=Uc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Dp(r)}function Dp(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function Uc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Js(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&pf(i,t,e,n,r,s,a,o)}function Up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fp(i,t)&&(va(i,t)&&va(t,i)&&Op(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||xs(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xs(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let r=mo(ln(i,t,e)),s=mo(ln(i,t,n)),a=mo(ln(e,n,i)),o=mo(ln(e,n,t));return!!(r!==s&&a!==o||r===0&&po(i,e,t)||s===0&&po(i,n,t)||a===0&&po(e,i,n)||o===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function Fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function Op(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=Fc(i.i,i.x,i.y),n=Fc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function pu(i,t,e,n){let r=Fc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Oc=class{static triangulate(t,e,n=2){return bp(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];mu(t),gu(n,t);let a=t.length;e.forEach(mu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,gu(n,e[l]);let o=Oc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function mu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ys=class i extends Ke{constructor(t=new ci([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:zp,M,v=!1,E,y,_,x;if(g){M=g.getSpacedPoints(h),v=!0,m=!1;let I=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,I),y=new nt,_=new nt,x=new nt}m||(f=0,u=0,p=0,S=0);let R=o.extractPoints(c),T=R.shape,A=R.holes;if(!Li.isClockWise(T)){T=T.reverse();for(let I=0,V=A.length;I<V;I++){let w=A[I];Li.isClockWise(w)&&(A[I]=w.reverse())}}function Z(I){let w=10000000000000001e-36,z=I[0];for(let K=1;K<=I.length;K++){let lt=K%I.length,_t=I[lt],xt=_t.x-z.x,Ct=_t.y-z.y,Lt=xt*xt+Ct*Ct,$=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(z.x),Math.abs(z.y)),Se=w*$*$;if(Lt<=Se){I.splice(lt,1),K--;continue}z=_t}}Z(T),A.forEach(Z);let D=A.length,U=T;for(let I=0;I<D;I++){let V=A[I];T=T.concat(V)}function H(I,V,w){return V||ye("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(V,w)}let k=T.length;function L(I,V,w){let z,K,lt,_t=I.x-V.x,xt=I.y-V.y,Ct=w.x-I.x,Lt=w.y-I.y,$=_t*_t+xt*xt,Se=_t*Lt-xt*Ct;if(Math.abs(Se)>Number.EPSILON){let Nt=Math.sqrt($),ae=Math.sqrt(Ct*Ct+Lt*Lt),zt=V.x-xt/Nt,Xe=V.y+_t/Nt,oe=w.x-Lt/ae,_e=w.y+Ct/ae,Y=((oe-zt)*Lt-(_e-Xe)*Ct)/(_t*Lt-xt*Ct);z=zt+_t*Y-I.x,K=Xe+xt*Y-I.y;let N=z*z+K*K;if(N<=2)return new Pt(z,K);lt=Math.sqrt(N/2)}else{let Nt=!1;_t>Number.EPSILON?Ct>Number.EPSILON&&(Nt=!0):_t<-Number.EPSILON?Ct<-Number.EPSILON&&(Nt=!0):Math.sign(xt)===Math.sign(Lt)&&(Nt=!0),Nt?(z=-xt,K=_t,lt=Math.sqrt($)):(z=_t,K=xt,lt=Math.sqrt($/2))}return new Pt(z/lt,K/lt)}let B=[];for(let I=0,V=U.length,w=V-1,z=I+1;I<V;I++,w++,z++)w===V&&(w=0),z===V&&(z=0),B[I]=L(U[I],U[w],U[z]);let J=[],W,st=B.concat();for(let I=0,V=D;I<V;I++){let w=A[I];W=[];for(let z=0,K=w.length,lt=K-1,_t=z+1;z<K;z++,lt++,_t++)lt===K&&(lt=0),_t===K&&(_t=0),W[z]=L(w[z],w[lt],w[_t]);J.push(W),st=st.concat(W)}let ot;if(f===0)ot=Li.triangulateShape(U,A);else{let I=[],V=[];for(let w=0;w<f;w++){let z=w/f,K=u*Math.cos(z*Math.PI/2),lt=p*Math.sin(z*Math.PI/2)+S;for(let _t=0,xt=U.length;_t<xt;_t++){let Ct=H(U[_t],B[_t],lt);ct(Ct.x,Ct.y,-K),z===0&&I.push(Ct)}for(let _t=0,xt=D;_t<xt;_t++){let Ct=A[_t];W=J[_t];let Lt=[];for(let $=0,Se=Ct.length;$<Se;$++){let Nt=H(Ct[$],W[$],lt);ct(Nt.x,Nt.y,-K),z===0&&Lt.push(Nt)}z===0&&V.push(Lt)}}ot=Li.triangulateShape(I,V)}let G=ot.length,C=p+S;for(let I=0;I<k;I++){let V=m?H(T[I],st[I],C):T[I];v?(_.copy(E.normals[0]).multiplyScalar(V.x),y.copy(E.binormals[0]).multiplyScalar(V.y),x.copy(M[0]).add(_).add(y),ct(x.x,x.y,x.z)):ct(V.x,V.y,0)}for(let I=1;I<=h;I++)for(let V=0;V<k;V++){let w=m?H(T[V],st[V],C):T[V];v?(_.copy(E.normals[I]).multiplyScalar(w.x),y.copy(E.binormals[I]).multiplyScalar(w.y),x.copy(M[I]).add(_).add(y),ct(x.x,x.y,x.z)):ct(w.x,w.y,d/h*I)}for(let I=f-1;I>=0;I--){let V=I/f,w=u*Math.cos(V*Math.PI/2),z=p*Math.sin(V*Math.PI/2)+S;for(let K=0,lt=U.length;K<lt;K++){let _t=H(U[K],B[K],z);ct(_t.x,_t.y,d+w)}for(let K=0,lt=A.length;K<lt;K++){let _t=A[K];W=J[K];for(let xt=0,Ct=_t.length;xt<Ct;xt++){let Lt=H(_t[xt],W[xt],z);v?ct(Lt.x,Lt.y+M[h-1].y,M[h-1].x+w):ct(Lt.x,Lt.y,d+w)}}}X(),Q();function X(){let I=r.length/3;if(m){let V=0,w=k*V;for(let z=0;z<G;z++){let K=ot[z];ut(K[2]+w,K[1]+w,K[0]+w)}V=h+f*2,w=k*V;for(let z=0;z<G;z++){let K=ot[z];ut(K[0]+w,K[1]+w,K[2]+w)}}else{for(let V=0;V<G;V++){let w=ot[V];ut(w[2],w[1],w[0])}for(let V=0;V<G;V++){let w=ot[V];ut(w[0]+k*h,w[1]+k*h,w[2]+k*h)}}n.addGroup(I,r.length/3-I,0)}function Q(){let I=r.length/3,V=0;q(U,V),V+=U.length;for(let w=0,z=A.length;w<z;w++){let K=A[w];q(K,V),V+=K.length}n.addGroup(I,r.length/3-I,1)}function q(I,V){let w=I.length;for(;--w>=0;){let z=w,K=w-1;K<0&&(K=I.length-1);for(let lt=0,_t=h+f*2;lt<_t;lt++){let xt=k*lt,Ct=k*(lt+1),Lt=V+z+xt,$=V+K+xt,Se=V+K+Ct,Nt=V+z+Ct;dt(Lt,$,Se,Nt)}}}function ct(I,V,w){l.push(I),l.push(V),l.push(w)}function ut(I,V,w){Rt(I),Rt(V),Rt(w);let z=r.length/3,K=b.generateTopUV(n,r,z-3,z-2,z-1);j(K[0]),j(K[1]),j(K[2])}function dt(I,V,w,z){Rt(I),Rt(V),Rt(z),Rt(V),Rt(w),Rt(z);let K=r.length/3,lt=b.generateSideWallUV(n,r,K-6,K-3,K-2,K-1);j(lt[0]),j(lt[1]),j(lt[3]),j(lt[1]),j(lt[2]),j(lt[3])}function Rt(I){r.push(l[I*3+0]),r.push(l[I*3+1]),r.push(l[I*3+2])}function j(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Nc[r.type]().fromJSON(r)),new i(n,t.options)}},zp={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Pt(s,a),new Pt(o,l),new Pt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],m=t[r*3],u=t[r*3+1],p=t[r*3+2],S=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pt(a,1-l),new Pt(c,1-d),new Pt(m,1-p),new Pt(S,1-g)]:[new Pt(o,1-l),new Pt(h,1-d),new Pt(u,1-p),new Pt(f,1-g)]}};function kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ya=class i extends Uo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ma=class i extends Ke{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Le(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new nt,m=new Pt,u=new nt,p=new nt,S=new nt,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,p.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(p)}for(let b=0;b<=e;b++){let M=n+b*h*r,v=Math.sin(M),E=Math.cos(M);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*v,d.y=t[y].y,d.z=t[y].x*E,a.push(d.x,d.y,d.z),m.x=b/e,m.y=y/(t.length-1),o.push(m.x,m.y);let _=l[3*y+0]*v,x=l[3*y+1],R=l[3*y+0]*E;c.push(_,x,R)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let v=M+b*t.length,E=v,y=v+t.length,_=v+t.length+1,x=v+1;s.push(E,y,x),s.push(_,x,y)}this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Dn=class i extends Ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=t/o,m=e/l,u=[],p=[],S=[],f=[];for(let g=0;g<h;g++){let b=g*m-a;for(let M=0;M<c;M++){let v=M*d-s;p.push(v,-b,0),S.push(0,0,1),f.push(M/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,v=b+c*(g+1),E=b+1+c*(g+1),y=b+1+c*g;u.push(M,v,y),u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fr=class i extends Ke{constructor(t=new ci([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(s,3)),this.setAttribute("uv",new ce(a,2));function c(h){let d=r.length/3,m=h.extractPoints(e),u=m.shape,p=m.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=p.length;f<g;f++){let b=p[f];Li.isClockWise(b)===!0&&(p[f]=b.reverse())}let S=Li.triangulateShape(u,p);for(let f=0,g=p.length;f<g;f++){let b=p[f];u=u.concat(b)}for(let f=0,g=u.length;f<g;f++){let b=u[f];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let f=0,g=S.length;f<g;f++){let b=S[f],M=b[0]+d,v=b[1]+d,E=b[2]+d;n.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function Gp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(_u(r))r.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(_u(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=zr(i[e]);for(let r in n)t[r]=n[r]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var _f={clone:zr,merge:Vn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=Vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new on().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(r.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ba=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ho=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends pr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:s=t,o=2*e-n;break;case Dc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=t,l=2*n-e;break;case Dc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,p=(n-e)/(r-e),S=p*p,f=S*p,g=-m*f+2*m*S-m*p,b=(1+m)*f+(-1.5-2*m)*S+(-.5+m)*p+1,M=(-1-u)*f+(1.5+u)*S+.5*p,v=u*f-u*S;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+b*a[c+E]+M*a[l+E]+v*a[d+E];return s}},Yo=class extends pr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),d=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*d+a[l+m]*h;return s}},Zo=class extends pr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Jo=class extends pr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(r-e),S=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*S+a[l+f]*p;return s}let m=o*2,u=t-1;for(let p=0;p!==o;++p){let S=a[c+p],f=a[l+p],g=u*m+p*2,b=d[g],M=d[g+1],v=t*m+p*2,E=h[v],y=h[v+1],_=Yp(n,e,b,E,r);s[p]=vf(_,S,M,y,f)}return s}};function vf(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Xp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Yp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=vf(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Xp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var hi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(e,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),go(t.settings)&&(n.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;go(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;go(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Nd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*n,m=d-n,u=d+n;for(let p=0;p!==n;++p){let S=e[d+p];if(S!==e[m+p]||S!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,go(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Co;var mr=class extends hi{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ta;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends hi{constructor(t,e,n,r){super(t,e,n,r)}};Ko.prototype.ValueTypeName="color";var $o=class extends hi{constructor(t,e,n,r){super(t,e,n,r)}};$o.prototype.ValueTypeName="number";var qo=class extends pr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(s,0,a,c-o,a,c,l);return s}},Sa=class extends hi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends hi{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ta;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends hi{constructor(t,e,n,r){super(t,e,n,r)}};jo.prototype.ValueTypeName="vector";var Qo=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Qo,tl=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Ms{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cc=new qe,yu=new nt,Mu=new nt,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_o=new nt,vo=new si,Pi=new nt,Ta=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,vo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_o,vo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,vo,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new nt,bu=new Pt,Su=new Pt,Gn=class extends Ta{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Su),e.subVectors(Su,bu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bc=class extends wa{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Aa=class extends Ms{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ra=class extends Ta{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends wa{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var as=-90,os=1,Ss=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(as,os,t,e);r.layers=this.layers,this.add(r);let s=new Gn(as,os,t,e);s.layers=this.layers,this.add(s);let a=new Gn(as,os,t,e);a.layers=this.layers,this.add(a);let o=new Gn(as,os,t,e);o.layers=this.layers,this.add(o);let l=new Gn(as,os,t,e);l.layers=this.layers,this.add(l);let c=new Gn(as,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===us)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,m,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},el=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",Zp=new RegExp("["+vh+"]","g"),xh="[^"+vh+"]",Jp="[^"+vh.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",xh),$p=/(WCOD+)?/.source.replace("WCOD",Jp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Qp=new RegExp("^"+Kp+$p+qp+jp+"$"),tm=["material","materials","bones","map"],kc=class{constructor(t,e,n){let r=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);tm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=kc;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Eu=new qe,Lr=class{constructor(t,e,n=0,r=1/0){this.ray=new Ki(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return Gc(t,this,n,e),n.sort(wu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Gc(t[r],this,n,e);return n.sort(wu),n}};function wu(i,t){return i.distance-t.distance}function Gc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Gc(s[a],t,e,!0)}}var Es=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Ca=class extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yh(i,t,e,n){let r=em(n);switch(e){case ah:return i*t;case cl:return i*t/r.components*r.byteLength;case hl:return i*t/r.components*r.byteLength;case vr:return i*t*2/r.components*r.byteLength;case ul:return i*t*2/r.components*r.byteLength;case oh:return i*t*3/r.components*r.byteLength;case Ci:return i*t*4/r.components*r.byteLength;case fl:return i*t*4/r.components*r.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case vl:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case Fa:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case $n:case nh:return{byteLength:1,components:1};case Rs:case ih:case Ri:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Ai:case al:case xi:return{byteLength:4,components:1};case rh:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gf(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function lm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let m=0;for(let u=1;u<d.length;u++){let p=d[m],S=d[u];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++m,d[m]=S)}d.length=m+1;for(let u=0,p=d.length;u<p;u++){let S=d[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
}`,o0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:_m,batching_vertex:vm,begin_vertex:xm,beginnormal_vertex:ym,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Pm,common:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:t0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:$m,lights_lambert_fragment:qm,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:r0,lights_physical_fragment:s0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:l0,lights_fragment_end:c0,lightprobes_pars_fragment:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:_0,map_particle_pars_fragment:v0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:b0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:z0,dithering_fragment:k0,dithering_pars_fragment:G0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:$0,skinnormal_vertex:q0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:rg,uv_pars_vertex:sg,uv_vertex:ag,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:_g,equirect_vert:vg,equirect_frag:xg,linedashed_vert:yg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:Eg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Fg,points_frag:Og,shadow_vert:Bg,shadow_frag:zg,sprite_vert:kg,sprite_frag:Gg},jt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Oi={basic:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Vn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Vn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Vn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new fe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Vn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Vn([jt.points,jt.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Vn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Vn([jt.common,jt.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Vn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Vn([jt.sprite,jt.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Vn([jt.common,jt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Vn([jt.lights,jt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Oi.physical={uniforms:Vn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Hl={r:0,b:0,g:0},Vg=new qe,Vf=new Me;Vf.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t,e,n,r,s){let a=new fe(0),o=r===!0?0:1,l,c,h=null,d=0,m=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(b){let M=!1,v=u(b);v===null?f(a,o):v&&v.isColor&&(f(v,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new be(new Ln(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:zr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=ze.getTransfer(v.colorSpace)!==Je,(h!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new be(new Dn(2,2),new Ni({name:"BackgroundMaterial",uniforms:zr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ze.getTransfer(v.colorSpace)!==Je,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(Hl,_h(i)),e.buffers.color.setClear(Hl.r,Hl.g,Hl.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:p,addToRenderList:S,dispose:g}}function Wg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(A,F,Z,D,U){let H=!1,k=d(A,D,Z,F);s!==k&&(s=k,c(s.object)),H=u(A,D,Z,U),H&&p(A,D,Z,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(A,F,Z,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,F,Z,D){let U=D.wireframe===!0,H=n[F.id];H===void 0&&(H={},n[F.id]=H);let k=A.isInstancedMesh===!0?A.id:0,L=H[k];L===void 0&&(L={},H[k]=L);let B=L[Z.id];B===void 0&&(B={},L[Z.id]=B);let J=B[U];return J===void 0&&(J=m(l()),B[U]=J),J}function m(A){let F=[],Z=[],D=[];for(let U=0;U<e;U++)F[U]=0,Z[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:D,object:A,attributes:{},index:null}}function u(A,F,Z,D){let U=s.attributes,H=F.attributes,k=0,L=Z.getAttributes();for(let B in L)if(L[B].location>=0){let W=U[B],st=H[B];if(st===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(st=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(st=A.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;k++}return s.attributesNum!==k||s.index!==D}function p(A,F,Z,D){let U={},H=F.attributes,k=0,L=Z.getAttributes();for(let B in L)if(L[B].location>=0){let W=H[B];W===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(W=A.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),U[B]=st,k++}s.attributes=U,s.attributesNum=k,s.index=D}function S(){let A=s.newAttributes;for(let F=0,Z=A.length;F<Z;F++)A[F]=0}function f(A){g(A,0)}function g(A,F){let Z=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;Z[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),U[A]!==F&&(i.vertexAttribDivisor(A,F),U[A]=F)}function b(){let A=s.newAttributes,F=s.enabledAttributes;for(let Z=0,D=F.length;Z<D;Z++)F[Z]!==A[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function M(A,F,Z,D,U,H,k){k===!0?i.vertexAttribIPointer(A,F,Z,U,H):i.vertexAttribPointer(A,F,Z,D,U,H)}function v(A,F,Z,D){S();let U=D.attributes,H=Z.getAttributes(),k=F.defaultAttributeValues;for(let L in H){let B=H[L];if(B.location>=0){let J=U[L];if(J===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let W=J.normalized,st=J.itemSize,ot=t.get(J);if(ot===void 0)continue;let G=ot.buffer,C=ot.type,X=ot.bytesPerElement,Q=C===i.INT||C===i.UNSIGNED_INT||J.gpuType===al;if(J.isInterleavedBufferAttribute){let q=J.data,ct=q.isInterleavedBuffer===!0?q.stride:q.itemSize,ut=J.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt,q.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let dt=0;dt<B.locationSize;dt++)f(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let dt=0;dt<B.locationSize;dt++)M(B.location+dt,st/B.locationSize,C,W,ct*X,(ut+st/B.locationSize*dt)*X,Q)}else{if(J.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)g(B.location+q,J.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let q=0;q<B.locationSize;q++)f(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<B.locationSize;q++)M(B.location+q,st/B.locationSize,C,W,st*X,st/B.locationSize*q*X,Q)}}else if(k!==void 0){let W=k[L];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}b()}function E(){R();for(let A in n){let F=n[A];for(let Z in F){let D=F[Z];for(let U in D){let H=D[U];for(let k in H)h(H[k].object),delete H[k];delete D[U]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let F=n[A.id];for(let Z in F){let D=F[Z];for(let U in D){let H=D[U];for(let k in H)h(H[k].object),delete H[k];delete D[U]}}delete n[A.id]}function _(A){for(let F in n){let Z=n[F];for(let D in Z){let U=Z[D];if(U[A.id]===void 0)continue;let H=U[A.id];for(let k in H)h(H[k].object),delete H[k];delete U[A.id]}}}function x(A){for(let F in n){let Z=n[F],D=A.isInstancedMesh===!0?A.id:0,U=Z[D];if(U!==void 0){for(let H in U){let k=U[H];for(let L in k)h(k[L].object),delete k[L];delete U[H]}delete Z[D],Object.keys(Z).length===0&&delete n[F]}}}function R(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function Xg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Yg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==xi&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function Zg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Xn,o=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let u=d.length!==0||m||n!==0||r;return r=m,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){e=h(d,m,0)},this.setState=function(d,m,u){let p=d.clippingPlanes,S=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,M=b*4,v=g.clippingState||null;l.value=v,v=h(p,m,M,u);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,m,u,p){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,p!==!0||f===null){let g=u+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,v=u;M!==S;++M,v+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Ga=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ca(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ln(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Nr});s.uniforms.tEquirect.value=e;let a=new be(r,s),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Yn),new Ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},yf=256,Jg=3,Kg=20,Hf=256,Wf=16,$g=3,qg=new nt,jg=new fe,Is=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new be(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=qg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(jg));let f=new Ss(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,ph(t))}_fromTexture(t,e){t.mapping===Fr||t.mapping===As?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-Jg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Fr||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=t1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Wf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$g)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Mf(i,t,e){return new Ga(i,{minFilter:Qi,generateMipmaps:t,type:Ri,colorSpace:ea,depthBuffer:e})}function Va(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:e,side:Fn,blending:Nr,depthTest:!1,depthWrite:!1})}function Qg(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function t1(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function e1(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function bf(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n1(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===il||u===rl)if(t.has(m)){let p=t.get(m).texture;return o(p,m.mapping)}else{let p=m.image;if(p&&p.height>0){let S=new Ga(p.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,p=u===il||u===rl,S=u===Fr||u===As;if(p||S){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Is(i)),f=p?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let b=m.image;return p&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Is(i)),f=p?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===il?m.mapping=Fr:u===rl&&(m.mapping=As),m}function l(m){let u=0,p=6;for(let S=0;S<p;S++)m[S]!==void 0&&u++;return u===p}function c(m){let u=m.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function i1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ks("WebGLRenderer: "+n+" extension not supported."),r}}}function r1(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let S=s.get(p);S&&(t.remove(S),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function d(p){let S=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,M=f.count>=65535?oa:aa,v=new M(Math.ceil(b/3)*6,1),E=v.array;if(S!==null){let _=S.array;g=S.version;for(let x=0,R=0;x<b;x+=3){let T=_[x+0],A=_[x+1],F=_[x+2];E[R++]=T,E[R++]=A,E[R++]=A,E[R++]=F,E[R++]=F,E[R++]=T}}else{g=f.version;for(let _=0,x=0;_<b;_+=3){let R=_+0,T=_+1,A=_+2;E[x++]=R,E[x++]=T,E[x++]=T,E[x++]=A,E[x++]=A,E[x++]=R}}v.version=g;let y=s.get(p);y&&t.remove(y),s.set(p,v)}function m(p){let S=s.get(p);if(S){let f=p.index;f!==null&&S.version<f.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let S=r[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function s1(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),e.update(m,n,1)}function c(d,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,d*a,u),e.update(m,n,u))}function h(d,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,u);let S=0;for(let f=0;f<u;f++)S+=m[f];e.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function o1(i,t,e){let n=new WeakMap,r=new on;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==d){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*d),_=new ra(y,v,E,d);_.type=xi,_.needsUpdate=!0;let x=M*4;for(let T=0;T<d;T++){let A=f[T],F=g[T],Z=b[T],D=v*E*4*T;for(let U=0;U<A.count;U++){let H=U*x;u===!0&&(r.fromBufferAttribute(A,U),y[D+H+0]=r.x,y[D+H+1]=r.y,y[D+H+2]=r.z,y[D+H+3]=0),p===!0&&(r.fromBufferAttribute(F,U),y[D+H+4]=r.x,y[D+H+5]=r.y,y[D+H+6]=r.z,y[D+H+7]=0),S===!0&&(r.fromBufferAttribute(Z,U),y[D+H+8]=r.x,y[D+H+9]=r.y,y[D+H+10]=r.z,y[D+H+11]=Z.itemSize===4?r.w:1)}}m={count:d,texture:_,size:new Pt(v,E)},n.set(o,m),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function l1(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,m=t.get(c,d);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var c1={[Kc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function h1(i,t,e,n,r,s){let a=new ai(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new be(h,d),u=new Ra(-1,1,1,-1,0,1),p=null,S=null,f=!1,g,b=null,M=[],v=!1;this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let _=0;_<M.length;_++){let x=M[_];x.setSize&&x.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,_=a.height;M.length>0&&o===null&&(o=new ai(y,_,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new ai(y,_,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&M.some(R=>R.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new $i(y,_),s===!0&&(c.format=tr,c.type=Or)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let R=0;R<M.length;R++){let T=M[R];T.setSize&&T.setSize(y,_),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,y){if(f||E.toneMapping===Ui&&M.length===0)return!1;if(b=y,y!==null){let _=y.width,x=y.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=g,f=!0;let _=a,x=o;for(let R=0;R<M.length;R++){let T=M[R];T.enabled!==!1&&(T.render(E,x,_,y),T.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(p!==E.outputColorSpace||S!==E.toneMapping){p=E.outputColorSpace,S=E.toneMapping,d.defines={},ze.getTransfer(p)===Je&&(d.defines.SRGB_TRANSFER="");let R=c1[S];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(m,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Xf=new Zn,Yf=new $i(1,1),Zf=new ua(1),Jf=new ra,Kf=new Lo,$f=new ca,Ef=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ef[r];if(s===void 0&&(s=new Float32Array(r),Ef[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),Tn(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),Tn(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Tn(e,n)}}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function Zl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function T1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Zl(Yf):s=Xf,e.setTexture2D(t||s,r)}function A1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Kf,r)}function R1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Zl(Zf):s=$f,e.setTextureCube(t||s,r)}function C1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Jf,r)}function I1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return E1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(i,t){i.uniform1fv(this.addr,t)}function L1(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function N1(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function U1(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F1(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O1(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function B1(i,t){i.uniform1iv(this.addr,t)}function z1(i,t){i.uniform2iv(this.addr,t)}function k1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function W1(i,t){i.uniform3uiv(this.addr,t)}function X1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,r=t.length,s=Yl(e,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zl(Yf):a=Xf;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function Z1(i,t,e){let n=this.cache,r=t.length,s=Yl(e,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Kf,s[a])}function J1(i,t,e){let n=this.cache,r=t.length,s=Yl(e,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zl(Zf):a=$f;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function K1(i,t,e){let n=this.cache,r=t.length,s=Yl(e,r);wn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Jf,s[a])}function $1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return k1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return H1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function q1(i,t,e){let n=i.name,r=n.length;for(Mh.lastIndex=0;;){let s=Mh.exec(n),a=Mh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Cf(e,c===void 0?new Sh(o,i,t):new Eh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new wh(o),Cf(e,d)),e=d}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);q1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function If(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,Q1=0;function t_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pf=new Me;function e_(i){ze._getMatrix(Pf,ze.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+t_(i.getShaderSource(t),o)}else return s}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i_={[Kc]:"Linear",[$c]:"Reinhard",[qc]:"Cineon",[Ia]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[jc]:"Custom"};function r_(i,t){let e=i_[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wl=new nt;function s_(){ze.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),t=Wl.y.toFixed(4),e=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ka(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(c_,h_)}function h_(i,t){let e=Fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(u_,f_)}function f_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var d_={[Dr]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function p_(i){return d_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[As]:"ENVMAP_MODE_REFRACTION"};function g_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[nl]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function v_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function x_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=p_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(e),d=v_(e),m=a_(e),u=o_(s),p=r.createProgram(),S,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ka).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ka).join(`
`),f.length>0&&(f+=`
`)):(S=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),f=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Fe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=Th(a),a=Df(a,e),a=Nf(a,e),o=Th(o),o=Df(o,e),o=Nf(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+S+a,M=g+f+o,v=If(r,r.VERTEX_SHADER,b),E=If(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,E),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(T){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(p)||"",F=r.getShaderInfoLog(v)||"",Z=r.getShaderInfoLog(E)||"",D=A.trim(),U=F.trim(),H=Z.trim(),k=!0,L=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,v,E);else{let B=Lf(r,v,"vertex"),J=Lf(r,E,"fragment");ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+B+`
`+J)}else D!==""?xe("WebGLProgram: Program Info Log:",D):(U===""||H==="")&&(L=!1);L&&(T.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:S},fragmentShader:{log:H,prefix:f}})}r.deleteShader(v),r.deleteShader(E),_=new Cs(r,p),x=l_(r,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,j1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var y_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function M_(i){return i===vr||i===Fa||i===Oa}function b_(i,t,e,n,r,s){let a=new ms,o=new Ah,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,R,T,A,F){let Z=T.fog,D=A.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||U,H),L=m[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&xe("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=J!==void 0?J.length:0,st=0;D.morphAttributes.position!==void 0&&(st=1),D.morphAttributes.normal!==void 0&&(st=2),D.morphAttributes.color!==void 0&&(st=3);let ot,G,C,X;if(L){let Kt=Oi[L];ot=Kt.vertexShader,G=Kt.fragmentShader}else{ot=_.vertexShader,G=_.fragmentShader;let Kt=o.getVertexShaderStage(_),He=o.getFragmentShaderStage(_);o.update(_,Kt,He),C=Kt.id,X=He.id}let Q=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ct=A.isInstancedMesh===!0,ut=A.isBatchedMesh===!0,dt=!!_.map,Rt=!!_.matcap,j=!!k,I=j&&k.isPMREMTexture===!0,V=!!_.aoMap,w=!!_.lightMap,z=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,lt=!!_.displacementMap,_t=!!_.emissiveMap,xt=!!_.metalnessMap,Ct=!!_.roughnessMap,Lt=_.anisotropy>0,$=_.clearcoat>0,Se=_.diffuseRoughness>0,Nt=_.dispersion>0,ae=_.retroreflectivity>0,zt=_.iridescence>0,Xe=_.sheen>0,oe=_.transmission>0,_e=Lt&&!!_.anisotropyMap,Y=$&&!!_.clearcoatMap,N=$&&!!_.clearcoatNormalMap,pt=$&&!!_.clearcoatRoughnessMap,Ut=Se&&!!_.diffuseRoughnessMap,Tt=zt&&!!_.iridescenceMap,Bt=zt&&!!_.iridescenceThicknessMap,Gt=Xe&&!!_.sheenColorMap,yt=Xe&&!!_.sheenRoughnessMap,bt=!!_.specularMap,Wt=!!_.specularColorMap,it=!!_.specularIntensityMap,wt=oe&&!!_.transmissionMap,Mt=oe&&!!_.thicknessMap,Xt=!!_.gradientMap,Ft=!!_.alphaMap,Ht=_.alphaTest>0,he=!!_.alphaHash,Ee=!!_.extensions,Ot=Ui;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let pe=I?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ae={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:G,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ut,batchingColor:ut&&A._colorsTexture!==null,instancing:ct,instancingColor:ct&&A.instanceColor!==null,instancingMorph:ct&&A.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:Rt,envMap:j,envMapMode:j&&k.mapping,envMapPMREM:I,envMapMaxLod:I?pe.length-1:null,envMapSize:I?pe[0].width:null,aoMap:V,lightMap:w,bumpMap:z,normalMap:K,displacementMap:lt,emissiveMap:_t,normalMapObjectSpace:K&&_.normalMapType===qu,normalMapTangentSpace:K&&_.normalMapType===Ba,packedNormalMap:K&&_.normalMapType===Ba&&M_(_.normalMap.format),metalnessMap:xt,roughnessMap:Ct,anisotropy:Lt,anisotropyMap:_e,clearcoat:$,clearcoatMap:Y,clearcoatNormalMap:N,clearcoatRoughnessMap:pt,diffuseRoughness:Se,diffuseRoughnessMap:Ut,dispersion:Nt,retroreflection:ae,iridescence:zt,iridescenceMap:Tt,iridescenceThicknessMap:Bt,sheen:Xe,sheenColorMap:Gt,sheenRoughnessMap:yt,specularMap:bt,specularColorMap:Wt,specularIntensityMap:it,transmission:oe,transmissionMap:wt,thicknessMap:Mt,gradientMap:Xt,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Ht,alphaHash:he,combine:_.combine,mapUv:dt&&u(_.map.channel),aoMapUv:V&&u(_.aoMap.channel),lightMapUv:w&&u(_.lightMap.channel),bumpMapUv:z&&u(_.bumpMap.channel),normalMapUv:K&&u(_.normalMap.channel),displacementMapUv:lt&&u(_.displacementMap.channel),emissiveMapUv:_t&&u(_.emissiveMap.channel),metalnessMapUv:xt&&u(_.metalnessMap.channel),roughnessMapUv:Ct&&u(_.roughnessMap.channel),anisotropyMapUv:_e&&u(_.anisotropyMap.channel),clearcoatMapUv:Y&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:N&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:yt&&u(_.sheenRoughnessMap.channel),specularMapUv:bt&&u(_.specularMap.channel),specularColorMapUv:Wt&&u(_.specularColorMap.channel),specularIntensityMapUv:it&&u(_.specularIntensityMap.channel),transmissionMapUv:wt&&u(_.transmissionMap.channel),thicknessMapUv:Mt&&u(_.thicknessMap.channel),alphaMapUv:Ft&&u(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(K||Lt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(dt||Ft),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:st,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&ze.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:_t&&_.emissiveMap.isVideoTexture===!0&&ze.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ge,flipSided:_.side===Fn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&_.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)x.push(R),x.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(f(x,_),g(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let x=m[_.type],R;if(x){let T=Oi[x];R=_f.clone(T.uniforms)}else R=_.uniforms;return R}function M(_,x){let R=h.get(x);return R!==void 0?++R.usedTimes:(R=new x_(i,x,_,r),c.push(R),h.set(x,R)),R}function v(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function S_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,p,S,f,g){let b=i[t];return b===void 0?(b={id:m.id,object:m,geometry:u,material:p,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:f,group:g},i[t]=b):(b.id=m.id,b.object=m,b.geometry=u,b.material=p,b.materialVariant=a(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=f,b.group=g),t++,b}function l(m,u,p,S,f,g,b){b.reversedDepth===!0&&(f=-f);let M=o(m,u,p,S,f,g);p.transmission>0?n.push(M):p.transparent===!0?r.push(M):e.push(M)}function c(m,u,p,S,f,g){let b=o(m,u,p,S,f,g);p.transmission>0?n.unshift(b):p.transparent===!0?r.unshift(b):e.unshift(b)}function h(m,u){e.length>1&&e.sort(m||E_),n.length>1&&n.sort(u||Of),r.length>1&&r.sort(u||Of)}function d(){for(let m=t,u=i.length;m<u;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function w_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Bf,i.set(n,[a])):r>=s.length?(a=new Bf,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new fe};break;case"SpotLight":e={position:new nt,direction:new nt,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){let t=new T_,e=A_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let r=new nt,s=new qe,a=new qe;function o(c){let h=0,d=0,m=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,p=0,S=0,f=0,g=0,b=0,M=0,v=0,E=0,y=0,_=0,x=0,R=0,T=0;c.sort(C_);for(let F=0,Z=c.length;F<Z;F++){let D=c[F],U=D.color,H=D.intensity,k=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vr?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*H,d+=U.g*H,m+=U.b*H;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],H);T++}else if(D.isSunLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=L;let st=J.getViewportCount();for(let ot=0;ot<st;ot++)n.sunShadowMatrix[S+ot]=J.getMatrix(ot),n.sunShadowCascade[S+ot]=J._cascadeData[ot];S+=st,p++}n.sun[u]=B,u++}else if(D.isDirectionalLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=D.shadow.matrix,E++}n.directional[f]=B,f++}else if(D.isSpotLight){let B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(U).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[b]=B;let J=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,J.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[b]=J.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=L,_++}b++}else if(D.isRectAreaLight){let B=t.get(D);B.color.copy(U).multiplyScalar(H),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=B,M++}else if(D.isPointLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let J=D.shadow,W=e.get(D);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=B,g++}else if(D.isHemisphereLight){let B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(H),B.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=m;let A=n.hash;(A.sunLength!==u||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==x||A.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=f,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-R,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,A.sunLength=u,A.directionalLength=f,A.pointLength=g,A.spotLength=b,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=x,A.numLightProbes=T,n.version=R_++)}function l(c,h){let d=0,m=0,u=0,p=0,S=0,f=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let v=c[b];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function zf(i){let t=new I_(i),e=[],n=[],r=[];function s(d){h.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),r.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new zf(i),t.set(r,[o])):s>=a.length?(o=new zf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,N_=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],U_=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],kf=new qe,za=new nt,bh=new nt;function F_(i,t,e){let n=new hr,r=new Pt,s=new Pt,a=new on,o=new Ho,l=new Wo,c={},h=e.maxTextureSize,d={[_r]:Fn,[Fn]:_r,[ge]:ge},m=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new be(p,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(y,_,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Ru&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Nr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=g!==this.type;Z&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=y.length;D<U;D++){let H=y[D],k=H.shadow;if(k===void 0){xe("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let L=k.getFrameExtents();r.multiply(L),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/L.x),r.x=s.x*L.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/L.y),r.y=s.y*L.y,k.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||Z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ws){if(H.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ai(r.x,r.y,{format:vr,type:Ri,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new $i(r.x,r.y,xi),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn}else H.isPointLight?(k.map=new Ga(r.x),k.map.depthTexture=new ua(r.x,Ai)):(k.map=new ai(r.x,r.y),k.map.depthTexture=new $i(r.x,r.y,Ai)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===Dr?(k.map.depthTexture.compareFunction=B?ch:lh,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pn,k.map.depthTexture.magFilter=Pn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,x);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let st=0;st<J;st++){let ot=k.getCamera(st);if(H.isPointLight){let G=k.camera,C=k.matrix,X=H.distance||G.far;X!==G.far&&(G.far=X,G.updateProjectionMatrix()),za.setFromMatrixPosition(H.matrixWorld),G.position.copy(za),bh.copy(G.position),bh.add(N_[st]),G.up.copy(U_[st]),G.lookAt(bh),G.updateMatrixWorld(),C.makeTranslation(-za.x,-za.y,-za.z),kf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kf,G.coordinateSystem,G.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,st),i.clear();else{st===0&&(i.setRenderTarget(k.map),i.clear());let G=k.getViewport(st);a.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),F.viewport(a)}n=k.getFrustum(st),v(_,x,ot,H,W,this.type)}k.isPointLightShadow!==!0&&this.type===ws&&b(k,x),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(R,T,A)};function b(y,_){let x=t.update(S);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new ai(r.x,r.y,{format:vr,type:Ri}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,x,m,S,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,x,u,S,null)}function M(y,_,x,R){let T=null,A=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)T=A;else if(T=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=T.uuid,Z=_.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let U=D[Z];U===void 0&&(U=T.clone(),D[Z]=U,_.addEventListener("dispose",E)),T=U}if(T.visible=_.visible,T.wireframe=_.wireframe,R===ws?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=x}return T}function v(y,_,x,R,T,A){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===ws)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let D=t.update(y),U=y.material;if(Array.isArray(U)){let H=D.groups;for(let k=0,L=H.length;k<L;k++){let B=H[k],J=U[B.materialIndex];if(J&&J.visible){let W=M(y,J,R,A);y.onBeforeShadow(i,y,_,x,D,W,B),i.renderBufferDirect(x,null,D,W,y,B),y.onAfterShadow(i,y,_,x,D,W,B)}}}else if(U.visible){let H=M(y,U,R,A);y.onBeforeShadow(i,y,_,x,D,H,null),i.renderBufferDirect(x,null,D,H,y,null),y.onAfterShadow(i,y,_,x,D,H,null)}}let Z=y.children;for(let D=0,U=Z.length;D<U;D++)v(Z[D],_,x,R,T,A)}function E(y){y.target.removeEventListener("dispose",E);for(let x in c){let R=c[x],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function O_(i,t){function e(){let it=!1,wt=new on,Mt=null,Xt=new on(0,0,0,0);return{setMask:function(Ft){Mt!==Ft&&!it&&(i.colorMask(Ft,Ft,Ft,Ft),Mt=Ft)},setLocked:function(Ft){it=Ft},setClear:function(Ft,Ht,he,Ee,Ot){Ot===!0&&(Ft*=Ee,Ht*=Ee,he*=Ee),wt.set(Ft,Ht,he,Ee),Xt.equals(wt)===!1&&(i.clearColor(Ft,Ht,he,Ee),Xt.copy(wt))},reset:function(){it=!1,Mt=null,Xt.set(-1,0,0,0)}}}function n(){let it=!1,wt=!1,Mt=null,Xt=null,Ft=null;return{setReversed:function(Ht){if(wt!==Ht){let he=t.get("EXT_clip_control");Ht?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),wt=Ht;let Ee=Ft;Ft=null,this.setClear(Ee)}},getReversed:function(){return wt},setTest:function(Ht){Ht?q(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Ht){Mt!==Ht&&!it&&(i.depthMask(Ht),Mt=Ht)},setFunc:function(Ht){if(wt&&(Ht=cf[Ht]),Xt!==Ht){switch(Ht){case Mo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Ht}},setLocked:function(Ht){it=Ht},setClear:function(Ht){Ft!==Ht&&(Ft=Ht,wt&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){it=!1,Mt=null,Xt=null,Ft=null,wt=!1}}}function r(){let it=!1,wt=null,Mt=null,Xt=null,Ft=null,Ht=null,he=null,Ee=null,Ot=null;return{setTest:function(pe){it||(pe?q(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(pe){wt!==pe&&!it&&(i.stencilMask(pe),wt=pe)},setFunc:function(pe,Ae,Kt){(Mt!==pe||Xt!==Ae||Ft!==Kt)&&(i.stencilFunc(pe,Ae,Kt),Mt=pe,Xt=Ae,Ft=Kt)},setOp:function(pe,Ae,Kt){(Ht!==pe||he!==Ae||Ee!==Kt)&&(i.stencilOp(pe,Ae,Kt),Ht=pe,he=Ae,Ee=Kt)},setLocked:function(pe){it=pe},setClear:function(pe){Ot!==pe&&(i.clearStencil(pe),Ot=pe)},reset:function(){it=!1,wt=null,Mt=null,Xt=null,Ft=null,Ht=null,he=null,Ee=null,Ot=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},d={},m={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new fe(0,0,0),R=0,T=!1,A=null,F=null,Z=null,D=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,L=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=L>=1):B.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=L>=2);let J=null,W={},st=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),G=new on().fromArray(st),C=new on().fromArray(ot);function X(it,wt,Mt,Xt){let Ft=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(it,Ht),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<Mt;he++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(wt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Ht}let Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(cs),z(!1),K(Hc),q(i.CULL_FACE),V(Nr);function q(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ct(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function ut(it,wt){return m[it]!==wt?(i.bindFramebuffer(it,wt),m[it]=wt,it===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=wt),it===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function dt(it,wt){let Mt=p,Xt=!1;if(it){Mt=u.get(wt),Mt===void 0&&(Mt=[],u.set(wt,Mt));let Ft=it.textures;if(Mt.length!==Ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,he=Ft.length;Ht<he;Ht++)Mt[Ht]=i.COLOR_ATTACHMENT0+Ht;Mt.length=Ft.length,Xt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(Mt)}function Rt(it){return S!==it?(i.useProgram(it),S=it,!0):!1}let j={[Ur]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};j[Lu]=i.MIN,j[Du]=i.MAX;let I={[Nu]:i.ZERO,[Uu]:i.ONE,[Fu]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function V(it,wt,Mt,Xt,Ft,Ht,he,Ee,Ot,pe){if(it===Nr){f===!0&&(ct(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),it!==Cu){if(it!==g||pe!==T){if((b!==Ur||E!==Ur)&&(i.blendEquation(i.FUNC_ADD),b=Ur,E=Ur),pe)switch(it){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",it);break}else switch(it){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",it);break}M=null,v=null,y=null,_=null,x.set(0,0,0),R=0,g=it,T=pe}return}Ft=Ft||wt,Ht=Ht||Mt,he=he||Xt,(wt!==b||Ft!==E)&&(i.blendEquationSeparate(j[wt],j[Ft]),b=wt,E=Ft),(Mt!==M||Xt!==v||Ht!==y||he!==_)&&(i.blendFuncSeparate(I[Mt],I[Xt],I[Ht],I[he]),M=Mt,v=Xt,y=Ht,_=he),(Ee.equals(x)===!1||Ot!==R)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ot),x.copy(Ee),R=Ot),g=it,T=!1}function w(it,wt){it.side===ge?ct(i.CULL_FACE):q(i.CULL_FACE);let Mt=it.side===Fn;wt&&(Mt=!Mt),z(Mt),it.blending===Ts&&it.transparent===!1?V(Nr):V(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),a.setFunc(it.depthFunc),a.setTest(it.depthTest),a.setMask(it.depthWrite),s.setMask(it.colorWrite);let Xt=it.stencilWrite;o.setTest(Xt),Xt&&(o.setMask(it.stencilWriteMask),o.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),o.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),_t(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(it){A!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),A=it)}function K(it){it!==Tu?(q(i.CULL_FACE),it!==F&&(it===Hc?i.cullFace(i.BACK):it===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),F=it}function lt(it){it!==Z&&(k&&i.lineWidth(it),Z=it)}function _t(it,wt,Mt){it?(q(i.POLYGON_OFFSET_FILL),(D!==wt||U!==Mt)&&(D=wt,U=Mt,a.getReversed()&&(wt=-wt,Mt=-Mt),i.polygonOffset(wt,Mt))):ct(i.POLYGON_OFFSET_FILL)}function xt(it){it?q(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Ct(it){it===void 0&&(it=i.TEXTURE0+H-1),J!==it&&(i.activeTexture(it),J=it)}function Lt(it,wt,Mt){Mt===void 0&&(J===null?Mt=i.TEXTURE0+H-1:Mt=J);let Xt=W[Mt];Xt===void 0&&(Xt={type:void 0,texture:void 0},W[Mt]=Xt),(Xt.type!==it||Xt.texture!==wt)&&(J!==Mt&&(i.activeTexture(Mt),J=Mt),i.bindTexture(it,wt||Q[it]),Xt.type=it,Xt.texture=wt)}function $(){let it=W[J];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function ae(){try{i.texSubImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function zt(){try{i.texSubImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function _e(){try{i.texStorage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function Y(){try{i.texStorage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function N(){try{i.texImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function pt(){try{i.texImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function Ut(it){return d[it]!==void 0?d[it]:i.getParameter(it)}function Tt(it,wt){d[it]!==wt&&(i.pixelStorei(it,wt),d[it]=wt)}function Bt(it){G.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),G.copy(it))}function Gt(it){C.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),C.copy(it))}function yt(it,wt){let Mt=c.get(wt);Mt===void 0&&(Mt=new WeakMap,c.set(wt,Mt));let Xt=Mt.get(it);Xt===void 0&&(Xt=i.getUniformBlockIndex(wt,it.name),i.uniformBlockBinding(wt,Xt,Xt),Mt.set(it,Xt))}function bt(it,wt,Mt){let Ft=c.get(wt).get(it);l[Ft]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Mt),l[Ft]=Mt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,W={},m={},l={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new fe(0,0,0),R=0,T=!1,A=null,F=null,Z=null,D=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:ct,bindFramebuffer:ut,drawBuffers:dt,useProgram:Rt,setBlending:V,setMaterial:w,setFlipSided:z,setCullFace:K,setLineWidth:lt,setPolygonOffset:_t,setScissorTest:xt,activeTexture:Ct,bindTexture:Lt,unbindTexture:$,compressedTexImage2D:Se,compressedTexImage3D:Nt,texImage2D:N,texImage3D:pt,pixelStorei:Tt,getParameter:Ut,updateUBOMapping:yt,uniformBlockBinding:bt,texStorage2D:_e,texStorage3D:Y,texSubImage2D:ae,texSubImage3D:zt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:oe,scissor:Bt,viewport:Gt,reset:Wt}}function B_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,d=new Set,m,u=new WeakMap,p=new Set,S=new FinalizationRegistry(Y=>p.delete(Y)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,N){return f?new OffscreenCanvas(Y,N):ia("canvas")}function b(Y,N,pt){let Ut=1,Tt=_e(Y);if((Tt.width>pt||Tt.height>pt)&&(Ut=pt/Math.max(Tt.width,Tt.height)),Ut<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Bt=Math.floor(Ut*Tt.width),Gt=Math.floor(Ut*Tt.height);m===void 0&&(m=g(Bt,Gt));let yt=N?g(Bt,Gt):m;return yt.width=Bt,yt.height=Gt,yt.getContext("2d").drawImage(Y,0,0,Bt,Gt),xe("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+Bt+"x"+Gt+")."),yt}else return"data"in Y&&xe("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),Y;return Y}function M(Y){return Y.generateMipmaps}function v(Y){i.generateMipmap(Y)}function E(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Y,N,pt,Ut,Tt,Bt=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let Gt;Ut&&(Gt=t.get("EXT_texture_norm16"),Gt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=N;if(N===i.RED&&(pt===i.FLOAT&&(yt=i.R32F),pt===i.HALF_FLOAT&&(yt=i.R16F),pt===i.UNSIGNED_BYTE&&(yt=i.R8),pt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.R16_EXT),pt===i.SHORT&&Gt&&(yt=Gt.R16_SNORM_EXT)),N===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(yt=i.R8UI),pt===i.UNSIGNED_SHORT&&(yt=i.R16UI),pt===i.UNSIGNED_INT&&(yt=i.R32UI),pt===i.BYTE&&(yt=i.R8I),pt===i.SHORT&&(yt=i.R16I),pt===i.INT&&(yt=i.R32I)),N===i.RG&&(pt===i.FLOAT&&(yt=i.RG32F),pt===i.HALF_FLOAT&&(yt=i.RG16F),pt===i.UNSIGNED_BYTE&&(yt=i.RG8),pt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RG16_EXT),pt===i.SHORT&&Gt&&(yt=Gt.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(pt===i.UNSIGNED_BYTE&&(yt=i.RG8UI),pt===i.UNSIGNED_SHORT&&(yt=i.RG16UI),pt===i.UNSIGNED_INT&&(yt=i.RG32UI),pt===i.BYTE&&(yt=i.RG8I),pt===i.SHORT&&(yt=i.RG16I),pt===i.INT&&(yt=i.RG32I)),N===i.RGB_INTEGER&&(pt===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),pt===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),pt===i.UNSIGNED_INT&&(yt=i.RGB32UI),pt===i.BYTE&&(yt=i.RGB8I),pt===i.SHORT&&(yt=i.RGB16I),pt===i.INT&&(yt=i.RGB32I)),N===i.RGBA_INTEGER&&(pt===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),pt===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),pt===i.UNSIGNED_INT&&(yt=i.RGBA32UI),pt===i.BYTE&&(yt=i.RGBA8I),pt===i.SHORT&&(yt=i.RGBA16I),pt===i.INT&&(yt=i.RGBA32I)),N===i.RGB&&(pt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RGB16_EXT),pt===i.SHORT&&Gt&&(yt=Gt.RGB16_SNORM_EXT),pt===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),pt===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),N===i.RGBA){let bt=Bt?na:ze.getTransfer(Tt);pt===i.FLOAT&&(yt=i.RGBA32F),pt===i.HALF_FLOAT&&(yt=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(yt=bt===Je?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RGBA16_EXT),pt===i.SHORT&&Gt&&(yt=Gt.RGBA16_SNORM_EXT),pt===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function _(Y,N){let pt;return Y?N===null||N===Ai||N===Or?pt=i.DEPTH24_STENCIL8:N===xi?pt=i.DEPTH32F_STENCIL8:N===Rs&&(pt=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Ai||N===Or?pt=i.DEPTH_COMPONENT24:N===xi?pt=i.DEPTH_COMPONENT32F:N===Rs&&(pt=i.DEPTH_COMPONENT16),pt}function x(Y,N){return M(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Pn&&Y.minFilter!==Yn?Math.log2(Math.max(N.width,N.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?N.mipmaps.length:1}function R(Y){let N=new WeakRef(Y);n.get(Y).__ref=N,p.add(N),S.register(Y,N,N)}function T(Y){let N=n.get(Y).__ref;N!==void 0&&(p.delete(N),S.unregister(N))}function A(Y){Z(Y.target)}function F(Y){D(Y.target)}function Z(Y){Y.removeEventListener("dispose",A),T(Y),H(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&d.delete(Y)}function D(Y){Y.removeEventListener("dispose",F),T(Y),L(Y)}function U(){for(let Y of p){let N=Y.deref();N!==void 0&&(N.isRenderTarget===!0?D(N):Z(N))}p.clear(),d.clear()}function H(Y){let N=n.get(Y);if(N.__webglInit===void 0)return;let pt=Y.source,Ut=u.get(pt);if(Ut){let Tt=Ut[N.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&k(Y),Object.keys(Ut).length===0&&u.delete(pt)}n.remove(Y)}function k(Y){let N=n.get(Y);i.deleteTexture(N.__webglTexture);let pt=Y.source,Ut=u.get(pt);delete Ut[N.__cacheKey],a.memory.textures--}function L(Y){let N=n.get(Y);N.__depthDisposeCallback&&N.__depthDisposeCallback();let pt=Y.depthTexture;if(pt&&pt.renderTarget===Y&&Z(pt),Y.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(N.__webglFramebuffer[Tt]))for(let Bt=0;Bt<N.__webglFramebuffer[Tt].length;Bt++)i.deleteFramebuffer(N.__webglFramebuffer[Tt][Bt]);else i.deleteFramebuffer(N.__webglFramebuffer[Tt]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Tt])}else{if(Array.isArray(N.__webglFramebuffer))for(let Tt=0;Tt<N.__webglFramebuffer.length;Tt++)i.deleteFramebuffer(N.__webglFramebuffer[Tt]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Tt=0;Tt<N.__webglColorRenderbuffer.length;Tt++)N.__webglColorRenderbuffer[Tt]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Tt]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let Ut=Y.textures;for(let Tt=0,Bt=Ut.length;Tt<Bt;Tt++){let Gt=n.get(Ut[Tt]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),a.memory.textures--),n.remove(Ut[Tt])}n.remove(Y)}let B=0;function J(){B=0}function W(){return B}function st(Y){B=Y}function ot(){let Y=B;return Y>=r.maxTextures&&xe("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,Y}function G(Y){let N=[];return N.push(Y.wrapS),N.push(Y.wrapT),N.push(Y.wrapR||0),N.push(Y.magFilter),N.push(Y.minFilter),N.push(Y.anisotropy),N.push(Y.internalFormat),N.push(Y.format),N.push(Y.type),N.push(Y.generateMipmaps),N.push(Y.mipmapsAutoUpdate),N.push(Y.premultiplyAlpha),N.push(Y.flipY),N.push(Y.unpackAlignment),N.push(Y.colorSpace),N.join()}function C(Y,N){let pt=n.get(Y);if(Y.isVideoTexture&&Xe(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&pt.__version!==Y.version){let Ut=Y.image;if(Ut===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{w(pt,Y,N);return}}else Y.isExternalTexture&&(pt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+N)}function X(Y,N){let pt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&pt.__version!==Y.version){w(pt,Y,N);return}else Y.isExternalTexture&&(pt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+N)}function Q(Y,N){let pt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&pt.__version!==Y.version){w(pt,Y,N);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+N)}function q(Y,N){let pt=n.get(Y);if(Y.version>0&&pt.__version!==Y.version){z(pt,Y,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+N)}let ct={[hs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},ut={[Pn]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},dt={[Qu]:i.NEVER,[hh]:i.ALWAYS,[tf]:i.LESS,[lh]:i.LEQUAL,[ef]:i.EQUAL,[ch]:i.GEQUAL,[nf]:i.GREATER,[rf]:i.NOTEQUAL};function Rt(Y,N){if(N.type===xi&&t.has("OES_texture_float_linear")===!1&&(N.magFilter===Yn||N.magFilter===sl||N.magFilter===Pa||N.magFilter===Qi||N.minFilter===Yn||N.minFilter===sl||N.minFilter===Pa||N.minFilter===Qi)&&xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,ct[N.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,ct[N.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,ct[N.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,ut[N.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,ut[N.minFilter]),N.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,dt[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Pn||N.minFilter!==Pa&&N.minFilter!==Qi||N.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function j(Y,N){let pt=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,N.addEventListener("dispose",A),R(N));let Ut=N.source,Tt=u.get(Ut);Tt===void 0&&(Tt={},u.set(Ut,Tt));let Bt=G(N);if(Bt!==Y.__cacheKey){Tt[Bt]===void 0&&(Tt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),Tt[Bt].usedTimes++;let Gt=Tt[Y.__cacheKey];Gt!==void 0&&(Tt[Y.__cacheKey].usedTimes--,Gt.usedTimes===0&&k(N)),Y.__cacheKey=Bt,Y.__webglTexture=Tt[Bt].texture}return pt}function I(Y,N,pt){return Math.floor(Math.floor(Y/pt)/N)}function V(Y,N,pt,Ut){let Bt=Y.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,pt,Ut,N.data);else{Bt.sort((it,wt)=>it.start-wt.start);let Gt=0;for(let it=1;it<Bt.length;it++){let wt=Bt[Gt],Mt=Bt[it],Xt=wt.start+wt.count,Ft=I(Mt.start,N.width,4),Ht=I(wt.start,N.width,4);Mt.start<=Xt+1&&Ft===Ht&&I(Mt.start+Mt.count-1,N.width,4)===Ft?wt.count=Math.max(wt.count,Mt.start+Mt.count-wt.start):(++Gt,Bt[Gt]=Mt)}Bt.length=Gt+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),Wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let it=0,wt=Bt.length;it<wt;it++){let Mt=Bt[it],Xt=Math.floor(Mt.start/4),Ft=Math.ceil(Mt.count/4),Ht=Xt%N.width,he=Math.floor(Xt/N.width),Ee=Ft,Ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,he),e.texSubImage2D(i.TEXTURE_2D,0,Ht,he,Ee,Ot,pt,Ut,N.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function w(Y,N,pt){let Ut=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Ut=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Ut=i.TEXTURE_3D);let Tt=j(Y,N),Bt=N.source;e.bindTexture(Ut,Y.__webglTexture,i.TEXTURE0+pt);let Gt=n.get(Bt);if(Bt.version!==Gt.__version||Tt===!0){if(e.activeTexture(i.TEXTURE0+pt),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let Ot=ze.getPrimaries(ze.workingColorSpace),pe=N.colorSpace===er?null:ze.getPrimaries(N.colorSpace),Ae=N.colorSpace===er||Ot===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let bt=b(N.image,!1,r.maxTextureSize);bt=oe(N,bt);let Wt=s.convert(N.format,N.colorSpace),it=s.convert(N.type),wt=y(N.internalFormat,Wt,it,N.normalized,N.colorSpace,N.isVideoTexture);Rt(Ut,N);let Mt,Xt=N.mipmaps,Ft=N.isVideoTexture!==!0,Ht=Gt.__version===void 0||Tt===!0,he=Bt.dataReady,Ee=x(N,bt);if(N.isDepthTexture)wt=_(N.format===tr,N.type),Ht&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,wt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,wt,bt.width,bt.height,0,Wt,it,null));else if(N.isDataTexture)if(Xt.length>0){Ft&&Ht&&e.texStorage2D(i.TEXTURE_2D,Ee,wt,Xt[0].width,Xt[0].height);for(let Ot=0,pe=Xt.length;Ot<pe;Ot++)Mt=Xt[Ot],Ft?he&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Wt,it,Mt.data):e.texImage2D(i.TEXTURE_2D,Ot,wt,Mt.width,Mt.height,0,Wt,it,Mt.data);N.generateMipmaps=!1}else Ft?(Ht&&e.texStorage2D(i.TEXTURE_2D,Ee,wt,bt.width,bt.height),he&&V(N,bt,Wt,it)):e.texImage2D(i.TEXTURE_2D,0,wt,bt.width,bt.height,0,Wt,it,bt.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Ft&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,wt,Xt[0].width,Xt[0].height,bt.depth);for(let Ot=0,pe=Xt.length;Ot<pe;Ot++)if(Mt=Xt[Ot],N.format!==Ci)if(Wt!==null)if(Ft){if(he)if(N.layerUpdates.size>0){let Ae=yh(Mt.width,Mt.height,N.format,N.type);for(let Kt of N.layerUpdates){let He=Mt.data.subarray(Kt*Ae/Mt.data.BYTES_PER_ELEMENT,(Kt+1)*Ae/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,Kt,Mt.width,Mt.height,1,Wt,He)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Mt.width,Mt.height,bt.depth,Wt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,wt,Mt.width,Mt.height,bt.depth,0,Mt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?he&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Mt.width,Mt.height,bt.depth,Wt,it,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,wt,Mt.width,Mt.height,bt.depth,0,Wt,it,Mt.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Ft&&Ht&&e.texStorage2D(i.TEXTURE_2D,Ee,wt,Xt[0].width,Xt[0].height);for(let Ot=0,pe=Xt.length;Ot<pe;Ot++)Mt=Xt[Ot],N.format!==Ci?Wt!==null?Ft?he&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,wt,Mt.width,Mt.height,0,Mt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?he&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Wt,it,Mt.data):e.texImage2D(i.TEXTURE_2D,Ot,wt,Mt.width,Mt.height,0,Wt,it,Mt.data)}else if(N.isDataArrayTexture)if(Ft){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,wt,bt.width,bt.height,bt.depth),he)if(N.layerUpdates.size>0){let Ot=yh(bt.width,bt.height,N.format,N.type);for(let pe of N.layerUpdates){let Ae=bt.data.subarray(pe*Ot/bt.data.BYTES_PER_ELEMENT,(pe+1)*Ot/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,bt.width,bt.height,1,Wt,it,Ae)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Wt,it,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,bt.width,bt.height,bt.depth,0,Wt,it,bt.data);else if(N.isData3DTexture)Ft?(Ht&&e.texStorage3D(i.TEXTURE_3D,Ee,wt,bt.width,bt.height,bt.depth),he&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Wt,it,bt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,bt.width,bt.height,bt.depth,0,Wt,it,bt.data);else if(N.isFramebufferTexture){if(Ht)if(Ft)e.texStorage2D(i.TEXTURE_2D,Ee,wt,bt.width,bt.height);else{let Ot=bt.width,pe=bt.height;for(let Ae=0;Ae<Ee;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,wt,Ot,pe,0,Wt,it,null),Ot>>=1,pe>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in i){let Ot=i.canvas;if(Ot.hasAttribute("layoutsubtree")||Ot.setAttribute("layoutsubtree","true"),bt.parentNode!==Ot){Ot.appendChild(bt),d.add(N),Ot.onpaint=pe=>{let Ae=pe.changedElements;for(let Kt of d)Ae.includes(Kt.image)&&(Kt.needsUpdate=!0)},Ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,bt);else{let Ae=i.RGBA,Kt=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,Kt,He,bt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(Ft&&Ht){let Ot=_e(Xt[0]);e.texStorage2D(i.TEXTURE_2D,Ee,wt,Ot.width,Ot.height)}for(let Ot=0,pe=Xt.length;Ot<pe;Ot++)Mt=Xt[Ot],Ft?he&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Wt,it,Mt):e.texImage2D(i.TEXTURE_2D,Ot,wt,Wt,it,Mt);N.generateMipmaps=!1}else if(Ft){if(Ht){let Ot=_e(bt);e.texStorage2D(i.TEXTURE_2D,Ee,wt,Ot.width,Ot.height)}he&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,it,bt)}else e.texImage2D(i.TEXTURE_2D,0,wt,Wt,it,bt);M(N)&&N.mipmapsAutoUpdate===!0&&v(Ut),Gt.__version=Bt.version,N.onUpdate&&N.onUpdate(N)}Y.__version=N.version}function z(Y,N,pt){if(N.image.length!==6)return;let Ut=j(Y,N),Tt=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+pt);let Bt=n.get(Tt);if(Tt.version!==Bt.__version||Ut===!0){e.activeTexture(i.TEXTURE0+pt);let Gt=ze.getPrimaries(ze.workingColorSpace),yt=N.colorSpace===er?null:ze.getPrimaries(N.colorSpace),bt=N.colorSpace===er||Gt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Wt=N.isCompressedTexture||N.image[0].isCompressedTexture,it=N.image[0]&&N.image[0].isDataTexture,wt=[];for(let Kt=0;Kt<6;Kt++)!Wt&&!it?wt[Kt]=b(N.image[Kt],!0,r.maxCubemapSize):wt[Kt]=it?N.image[Kt].image:N.image[Kt],wt[Kt]=oe(N,wt[Kt]);let Mt=wt[0],Xt=s.convert(N.format,N.colorSpace),Ft=s.convert(N.type),Ht=y(N.internalFormat,Xt,Ft,N.normalized,N.colorSpace),he=N.isVideoTexture!==!0,Ee=Bt.__version===void 0||Ut===!0,Ot=Tt.dataReady,pe=x(N,Mt);Rt(i.TEXTURE_CUBE_MAP,N);let Ae;if(N.isDepthTexture){if(Ht=_(N.format===tr,N.type),Ee)if(he)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,Mt.width,Mt.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ht,Mt.width,Mt.height,0,Xt,Ft,null)}else if(Wt){he&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ht,Mt.width,Mt.height);for(let Kt=0;Kt<6;Kt++){Ae=wt[Kt].mipmaps;for(let He=0;He<Ae.length;He++){let un=Ae[He];N.format!==Ci?Xt!==null?he?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He,0,0,un.width,un.height,Xt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He,Ht,un.width,un.height,0,un.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He,0,0,un.width,un.height,Xt,Ft,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He,Ht,un.width,un.height,0,Xt,Ft,un.data)}}}else{if(Ae=N.mipmaps,he&&Ee){Ae.length>0&&pe++;let Kt=_e(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ht,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if(it){he?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,wt[Kt].width,wt[Kt].height,Xt,Ft,wt[Kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ht,wt[Kt].width,wt[Kt].height,0,Xt,Ft,wt[Kt].data);for(let He=0;He<Ae.length;He++){let yi=Ae[He].image[Kt].image;he?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He+1,0,0,yi.width,yi.height,Xt,Ft,yi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He+1,Ht,yi.width,yi.height,0,Xt,Ft,yi.data)}}else{he?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Xt,Ft,wt[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Ht,Xt,Ft,wt[Kt]);for(let He=0;He<Ae.length;He++){let un=Ae[He];he?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He+1,0,0,Xt,Ft,un.image[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,He+1,Ht,Xt,Ft,un.image[Kt])}}}M(N)&&N.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Bt.__version=Tt.version,N.onUpdate&&N.onUpdate(N)}Y.__version=N.version}function K(Y,N,pt,Ut,Tt,Bt){let Gt=s.convert(pt.format,pt.colorSpace),yt=s.convert(pt.type),bt=y(pt.internalFormat,Gt,yt,pt.normalized,pt.colorSpace),Wt=n.get(N),it=n.get(pt);if(it.__renderTarget=N,!Wt.__hasExternalTextures){let wt=Math.max(1,N.width>>Bt),Mt=Math.max(1,N.height>>Bt);Tt===i.TEXTURE_3D||Tt===i.TEXTURE_2D_ARRAY?e.texImage3D(Tt,Bt,bt,wt,Mt,N.depth,0,Gt,yt,null):e.texImage2D(Tt,Bt,bt,wt,Mt,0,Gt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),zt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,Tt,it.__webglTexture,0,ae(N)):(Tt===i.TEXTURE_2D||Tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ut,Tt,it.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(Y,N,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),N.depthBuffer){let Ut=N.depthTexture,Tt=Ut&&Ut.isDepthTexture?Ut.type:null,Bt=_(N.stencilBuffer,Tt),Gt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(N),Bt,N.width,N.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(N),Bt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,Y)}else{let Ut=N.textures;for(let Tt=0;Tt<Ut.length;Tt++){let Bt=Ut[Tt],Gt=s.convert(Bt.format,Bt.colorSpace),yt=s.convert(Bt.type),bt=y(Bt.internalFormat,Gt,yt,Bt.normalized,Bt.colorSpace);zt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(N),bt,N.width,N.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(N),bt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,bt,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(Y,N,pt){let Ut=N.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Tt=n.get(N.depthTexture);Tt.__renderTarget=N;let Bt=Ut?N.depthTexture.image[0]:N.depthTexture.image;(!Tt.__webglTexture||Bt.width!==N.width||Bt.height!==N.height)&&(Bt.width=N.width,Bt.height=N.height,N.depthTexture.needsUpdate=!0),Ut?q(N.depthTexture,0):C(N.depthTexture,0);let Gt=Tt.__webglTexture,yt=ae(N),bt=Ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+pt:i.TEXTURE_2D,Wt=N.depthTexture.format===tr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===Zi)zt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,bt,Gt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,bt,Gt,0);else if(N.depthTexture.format===tr)zt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,bt,Gt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,bt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(Y){let N=n.get(Y),pt=Y.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==Y.depthTexture){let Ut=Y.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Ut){let Tt=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Ut.removeEventListener("dispose",Tt)};Ut.addEventListener("dispose",Tt),N.__depthDisposeCallback=Tt}N.__boundDepthTexture=Ut}if(Y.depthTexture&&!N.__autoAllocateDepthBuffer)if(pt)for(let Ut=0;Ut<6;Ut++)_t(N.__webglFramebuffer[Ut],Y,Ut);else Y.texture.mipmaps.length>0?_t(N.__webglFramebuffer[0],Y,0):_t(N.__webglFramebuffer,Y,0);else if(pt){N.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[Ut]),N.__webglDepthbuffer[Ut]===void 0)N.__webglDepthbuffer[Ut]=i.createRenderbuffer(),lt(N.__webglDepthbuffer[Ut],Y,!1);else{let Tt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=N.__webglDepthbuffer[Ut];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Bt)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),lt(N.__webglDepthbuffer,Y,!1);else{let Tt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(Y,N,pt){let Ut=n.get(Y);N!==void 0&&K(Ut.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&xt(Y)}function Lt(Y){let N=Y.texture,pt=n.get(Y),Ut=n.get(N);Y.addEventListener("dispose",F),R(Y);let Tt=Y.textures,Bt=Y.isWebGLCubeRenderTarget===!0,Gt=Tt.length>1;if(Gt||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture()),Ut.__version=N.version,a.memory.textures++),Bt){pt.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(N.mipmaps.length>0){pt.__webglFramebuffer[yt]=[];for(let bt=0;bt<N.mipmaps.length;bt++)pt.__webglFramebuffer[yt][bt]=i.createFramebuffer()}else pt.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(N.mipmaps.length>0){pt.__webglFramebuffer=[];for(let yt=0;yt<N.mipmaps.length;yt++)pt.__webglFramebuffer[yt]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let yt=0,bt=Tt.length;yt<bt;yt++){let Wt=n.get(Tt[yt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&zt(Y)===!1){pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let yt=0;yt<Tt.length;yt++){let bt=Tt[yt];pt.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt]);let Wt=s.convert(bt.format,bt.colorSpace),it=s.convert(bt.type),wt=y(bt.internalFormat,Wt,it,bt.normalized,bt.colorSpace,Y.isXRRenderTarget===!0),Mt=ae(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,wt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(pt.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ut.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,N);for(let yt=0;yt<6;yt++)if(N.mipmaps.length>0)for(let bt=0;bt<N.mipmaps.length;bt++)K(pt.__webglFramebuffer[yt][bt],Y,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt);else K(pt.__webglFramebuffer[yt],Y,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);M(N)?v(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let yt=0,bt=Tt.length;yt<bt;yt++){let Wt=Tt[yt],it=n.get(Wt),wt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(wt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,it.__webglTexture),Rt(wt,Wt),K(pt.__webglFramebuffer,Y,Wt,i.COLOR_ATTACHMENT0+yt,wt,0),M(Wt)&&v(wt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(yt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Ut.__webglTexture),Rt(yt,N),N.mipmaps.length>0)for(let bt=0;bt<N.mipmaps.length;bt++)K(pt.__webglFramebuffer[bt],Y,N,i.COLOR_ATTACHMENT0,yt,bt);else K(pt.__webglFramebuffer,Y,N,i.COLOR_ATTACHMENT0,yt,0);M(N)?v(yt):N.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&xt(Y)}function $(Y){let N=Y.textures;for(let pt=0,Ut=N.length;pt<Ut;pt++){let Tt=N[pt];if(M(Tt)&&Tt.mipmapsAutoUpdate===!0){let Bt=E(Y),Gt=n.get(Tt).__webglTexture;e.bindTexture(Bt,Gt),v(Bt),e.unbindTexture()}}}let Se=[];function Nt(Y){if(Y.samples>0){if(zt(Y)===!1){let N=Y.textures,pt=Y.width,Ut=Y.height,Tt=i.COLOR_BUFFER_BIT,Bt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(Y),yt=N.length>1;if(yt)for(let Wt=0;Wt<N.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Wt=0;Wt<N.length;Wt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Tt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Tt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);let it=n.get(N[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,pt,Ut,0,0,pt,Ut,Tt,i.NEAREST),l===!0&&(Se.length=0,Se.push(i.COLOR_ATTACHMENT0+Wt),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&Se.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Wt=0;Wt<N.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);let it=n.get(N[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let N=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function ae(Y){return Math.min(r.maxSamples,Y.samples)}function zt(Y){let N=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Xe(Y){let N=a.render.frame;h.get(Y)!==N&&(h.set(Y,N),Y.update())}function oe(Y,N){let pt=Y.colorSpace,Ut=Y.format,Tt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||pt!==ea&&pt!==er&&(ze.getTransfer(pt)===Je?(Ut!==Ci||Tt!==$n)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",pt)),N}function _e(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=J,this.getTextureUnits=W,this.setTextureUnits=st,this.setTexture2D=C,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Ct,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=zt,this.dispose=U}function z_(i,t){function e(n,r=er){let s,a=ze.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Ci)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===vr)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(a===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===La)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===La)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===xl||n===yl||n===Ml||n===Fa||n===bl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===vl)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return s.COMPRESSED_R11_EAC;if(n===Ml)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return s.COMPRESSED_RG11_EAC;if(n===bl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ol)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Gl||n===Oa||n===Vl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===kl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:k_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends wi{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,m=null,u=null,p=null,S=typeof XRWebGLBinding<"u",f=new Ch,g={},b=e.getContextAttributes(),M=null,v=null,E=[],y=[],_=new Pt,x=null,R=null,T=new Gn;T.viewport=new on;let A=new Gn;A.viewport=new on;let F=[T,A],Z=new el,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let C=E[G];return C===void 0&&(C=new gs,E[G]=C),C.getTargetRaySpace()},this.getControllerGrip=function(G){let C=E[G];return C===void 0&&(C=new gs,E[G]=C),C.getGripSpace()},this.getHand=function(G){let C=E[G];return C===void 0&&(C=new gs,E[G]=C),C.getHandSpace()};function H(G){let C=y.indexOf(G.inputSource);if(C===-1)return;let X=E[C];X!==void 0&&(X.update(G.inputSource,G.frame,c||a),X.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",L);for(let G=0;G<E.length;G++){let C=y[G];C!==null&&(y[G]=null,E[G].disconnect(C))}D=null,U=null,f.reset();for(let G in g)delete g[G];if(t.setRenderTarget(M),u=null,m=null,d=null,r=null,v=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Q=null,q=null;b.depth&&(q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=b.stencil?tr:Zi,Q=b.stencil?Or:Ai);let ct={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(ct),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new ai(m.textureWidth,m.textureHeight,{format:Ci,type:$n,depthTexture:new $i(m.textureWidth,m.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let X={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ai(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(G){for(let C=0;C<G.removed.length;C++){let X=G.removed[C],Q=y.indexOf(X);Q>=0&&(y[Q]=null,E[Q].disconnect(X))}for(let C=0;C<G.added.length;C++){let X=G.added[C],Q=y.indexOf(X);if(Q===-1){for(let ct=0;ct<E.length;ct++)if(ct>=y.length){y.push(X),Q=ct;break}else if(y[ct]===null){y[ct]=X,Q=ct;break}if(Q===-1)break}let q=E[Q];q&&q.connect(X)}}function B(G,C){C===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(C.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let C=G.near,X=G.far;f.texture!==null&&(f.depthNear>0&&(C=f.depthNear),f.depthFar>0&&(X=f.depthFar)),Z.near=A.near=T.near=C,Z.far=A.far=T.far=X,(D!==Z.near||U!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,U=Z.far),Z.layers.mask=G.layers.mask|6,T.layers.mask=Z.layers.mask&-5,A.layers.mask=Z.layers.mask&-3;let Q=G.parent,q=Z.cameras;B(Z,Q);for(let ct=0;ct<q.length;ct++)B(q[ct],Q);Z.projectionMatrix.copy(T.projectionMatrix),Z.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),J(G,Z,Q)};function J(G,C,X){X===null?G.matrix.copy(C.matrixWorld):(G.matrix.copy(X.matrixWorld),G.matrix.invert(),G.matrix.multiply(C.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ds*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(G){l=G,m!==null&&(m.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(G){return g[G]};let W=null;function st(G,C){if(h=C.getViewerPose(c||a),p=C,h!==null){let X=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Q=!1;X.length!==Z.cameras.length&&(Z.cameras.length=0,Q=!0);for(let dt=0;dt<X.length;dt++){let Rt=X[dt],j=null;if(u!==null)j=u.getViewport(Rt);else{let V=d.getViewSubImage(m,Rt);j=V.viewport,dt===0&&(t.setRenderTargetTextures(v,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(v))}let I=F[dt];I===void 0&&(I=new Gn,I.layers.enable(dt),I.viewport=new on,F[dt]=I),I.matrix.fromArray(Rt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Rt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(j.x,j.y,j.width,j.height),dt===0&&(Z.matrix.copy(I.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Q===!0&&Z.cameras.push(I)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let dt=d.getDepthInformation(X[0]);dt&&dt.isValid&&dt.texture&&f.init(dt,r.renderState)}if(q&&q.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let dt=0;dt<X.length;dt++){let Rt=X[dt].camera;if(Rt){let j=g[Rt];j||(j=new fa,g[Rt]=j);let I=d.getCameraImage(Rt);j.sourceTexture=I}}}}for(let X=0;X<E.length;X++){let Q=y[X],q=E[X];Q!==null&&q!==void 0&&q.update(Q,C,c||a)}W&&W(G,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),p=null}let ot=new Gf;ot.setAnimationLoop(st),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},V_=new qe,qf=new Me;qf.set(-1,0,0,0,1,0,0,0,1);function H_(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,_h(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,b,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),d(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),p(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),S(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,M):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Fn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Fn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(qf),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function S(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function W_(i,t,e,n){let r={},s={};function a(b,M){let v=M.program;n.uniformBlockBinding(b,v,r[b.id])}function o(b,M){let v=r[b.id];v===void 0&&(p(b),v=l(b),r[b.id]=v,b.addEventListener("dispose",f));let E=M.program;n.updateUBOMapping(b,E);let y=t.render.frame;s[b.id]!==y&&(c(b),s[b.id]=y)}function l(b){let M=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=r[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=v.length;y<_;y++){let x=v[y];if(Array.isArray(x))for(let R=0,T=x.length;R<T;R++)h(x[R],y,R,E);else h(x,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,v,E){if(m(b,M,v,E)===!0){let y=b.__offset,_=b.value;if(Array.isArray(_)){let x=0;for(let R=0;R<_.length;R++){let T=_[R],A=S(T,!0);d(T,b.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function m(b,M,v,E){let y=b.value,_=M+"_"+v;if(Array.isArray(y)){E[_]===void 0&&(E[_]=[]);let x=E[_],R=!1;for(let T=0;T<y.length;T++)u(y[T],x,T)===!0&&(R=!0);return R}return u(y,E,_)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let E=M[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let M=b.uniforms,v=0,E=16;for(let _=0,x=M.length;_<x;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,A=R.length;T<A;T++){let F=R[T],Z=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(M[_])||Array.isArray(F.value),U=v;for(let k=0,L=Z.length;k<L;k++){let B=Z[k],J=S(B,D),W=v%E,st=W%J.boundary,ot=W+st;v+=st,ot!==0&&E-ot<J.storage&&(v+=E-ot),k===0&&(U=v),v+=J.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((v-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let y=v%E;return y>0&&(v+=E-y),b.__size=v,b.__cache={},this}function S(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let M=b.target;M.removeEventListener("dispose",f),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Y_(){return Fi===null&&(Fi=new la(X_,16,16,vr,Ri),Fi.name="DFG_LUT",Fi.minFilter=Yn,Fi.magFilter=Yn,Fi.wrapS=gi,Fi.wrapT=gi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Xl=class{constructor(t={}){let{canvas:e=af(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:u=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let S=u,f=new Set([fl,ul,hl]),g=new Set([$n,Ai,Rs,Or,ol,ll]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,_=[],x=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,F=null,Z=null,D=null,U=null;this._outputColorSpace=Un;let H=0,k=0,L=null,B=-1,J=null,W=new on,st=new on,ot=null,G=new fe(0),C=0,X=e.width,Q=e.height,q=1,ct=null,ut=null,dt=new on(0,0,X,Q),Rt=new on(0,0,X,Q),j=!1,I=new hr,V=new No,w=!1,z=!1,K=new qe,lt=new nt,_t=new on,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Lt(){return L===null?q:1}let $=n;function Se(O,at){return e.getContext(O,at)}let Nt,ae,zt,Xe,oe,_e,Y,N,pt,Ut,Tt,Bt,Gt,yt,bt,Wt,it,wt,Mt,Xt,Ft,Ht,he;try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),$===null){let at="webgl2";if($=Se(at,O),$===null)throw Se(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(O){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),ye("WebGLRenderer: "+O.message),O}function Ee(){Nt=new i1($),Nt.init(),Ft=new z_($,Nt),ae=new Yg($,Nt,t,Ft),zt=new O_($,Nt),ae.reversedDepthBuffer&&m&&zt.buffers.depth.setReversed(!0),Z=$.createFramebuffer(),D=$.createFramebuffer(),U=$.createFramebuffer(),Xe=new a1($),oe=new S_,_e=new B_($,Nt,zt,oe,ae,Ft,Xe),Y=new n1(T),N=new lm($),Ht=new Wg($,N),pt=new r1($,N,Xe,Ht),Ut=new l1($,pt,N,Ht,Xe),wt=new o1($,ae,_e),bt=new Zg(oe),Tt=new b_(T,Y,Nt,ae,Ht,bt),Bt=new H_(T,oe),Gt=new w_,yt=new P_(Nt),it=new Hg(T,Y,zt,Ut,p,l),Wt=new F_(T,Ut,ae),he=new W_($,Xe,ae,zt),Mt=new Xg($,Nt,Xe),Xt=new s1($,Nt,Xe),Xe.programs=Tt.programs,T.capabilities=ae,T.extensions=Nt,T.properties=oe,T.renderLists=Gt,T.shadowMap=Wt,T.state=zt,T.info=Xe}S!==$n&&(R=new h1(S,e.width,e.height,o,r,s));let Ot=new Ih(T,$);this.xr=Ot,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let O=Nt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Nt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(O){O!==void 0&&(q=O,this.setSize(X,Q,!1))},this.getSize=function(O){return O.set(X,Q)},this.setSize=function(O,at,vt=!0){if(Ot.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}X=O,Q=at,e.width=Math.floor(O*q),e.height=Math.floor(at*q),vt===!0&&(e.style.width=O+"px",e.style.height=at+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.getDrawingBufferSize=function(O){return O.set(X*q,Q*q).floor()},this.setDrawingBufferSize=function(O,at,vt){X=O,Q=at,q=vt,e.width=Math.floor(O*vt),e.height=Math.floor(at*vt),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(S===$n){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(W)},this.getViewport=function(O){return O.copy(dt)},this.setViewport=function(O,at,vt,ft){O.isVector4?dt.set(O.x,O.y,O.z,O.w):dt.set(O,at,vt,ft),zt.viewport(W.copy(dt).multiplyScalar(Lt()).round())},this.getScissor=function(O){return O.copy(Rt)},this.setScissor=function(O,at,vt,ft){O.isVector4?Rt.set(O.x,O.y,O.z,O.w):Rt.set(O,at,vt,ft),zt.scissor(st.copy(Rt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(O){zt.setScissorTest(j=O)},this.setOpaqueSort=function(O){ct=O},this.setTransparentSort=function(O){ut=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,vt=!0){let ft=0;if(O){let mt=!1;if(L!==null){let Vt=L.texture.format;mt=f.has(Vt)}if(mt){let Vt=L.texture.type,ee=g.has(Vt),Yt=it.getClearColor(),Jt=it.getClearAlpha(),ne=Yt.r,ve=Yt.g,Ie=Yt.b;ee?(b[0]=ne,b[1]=ve,b[2]=Ie,b[3]=Jt,$.clearBufferuiv($.COLOR,0,b)):(M[0]=ne,M[1]=ve,M[2]=Ie,M[3]=Jt,$.clearBufferiv($.COLOR,0,M))}else ft|=$.COLOR_BUFFER_BIT}at&&(ft|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ft|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&$.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),F=O},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),it.dispose(),Gt.dispose(),yt.dispose(),_e.dispose(),oe.dispose(),Y.dispose(),Ut.dispose(),pt.dispose(),Ht.dispose(),he.dispose(),Tt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Ha),Ot.removeEventListener("sessionend",Wa),Ii.stop()};function pe(O){O.preventDefault(),fh("WebGLRenderer: Context Lost."),A=!0}function Ae(){fh("WebGLRenderer: Context Restored."),A=!1;let O=Xe.autoReset,at=Wt.enabled,vt=Wt.autoUpdate,ft=Wt.needsUpdate,mt=Wt.type;Ee(),Xe.autoReset=O,Wt.enabled=at,Wt.autoUpdate=vt,Wt.needsUpdate=ft,Wt.type=mt}function Kt(O){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function He(O){let at=O.target;at.removeEventListener("dispose",He),un(at)}function un(O){yi(O),oe.remove(O)}function yi(O){let at=oe.get(O).programs;at!==void 0&&(at.forEach(function(vt){Tt.releaseProgram(vt)}),O.isShaderMaterial&&Tt.releaseShaderCache(O))}this.renderBufferDirect=function(O,at,vt,ft,mt,Vt){at===null&&(at=xt);let ee=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Yt=Za(O,at,vt,ft,mt);zt.setMaterial(ft,ee);let Jt=vt.index,ne=1;if(ft.wireframe===!0){if(Jt=pt.getWireframeAttribute(vt),Jt===void 0)return;ne=2}let ve=vt.drawRange,Ie=vt.attributes.position,ie=ve.start*ne,Pe=(ve.start+ve.count)*ne;Vt!==null&&(ie=Math.max(ie,Vt.start*ne),Pe=Math.min(Pe,(Vt.start+Vt.count)*ne)),Jt!==null?(ie=Math.max(ie,0),Pe=Math.min(Pe,Jt.count)):Ie!=null&&(ie=Math.max(ie,0),Pe=Math.min(Pe,Ie.count));let nn=Pe-ie;if(nn<0||nn===1/0)return;Ht.setup(mt,ft,Yt,vt,Jt);let Ze,We=Mt;if(Jt!==null&&(Ze=N.get(Jt),We=Xt,We.setIndex(Ze)),mt.isMesh)ft.wireframe===!0?(zt.setLineWidth(ft.wireframeLinewidth*Lt()),We.setMode($.LINES)):We.setMode($.TRIANGLES);else if(mt.isLine){let bn=ft.linewidth;bn===void 0&&(bn=1),zt.setLineWidth(bn*Lt()),mt.isLineSegments?We.setMode($.LINES):mt.isLineLoop?We.setMode($.LINE_LOOP):We.setMode($.LINE_STRIP)}else mt.isPoints?We.setMode($.POINTS):mt.isSprite&&We.setMode($.TRIANGLES);if(mt.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))We.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let bn=mt._multiDrawStarts,re=mt._multiDrawCounts,Rn=mt._multiDrawCount,ke=Jt?N.get(Jt).bytesPerElement:1,ki=oe.get(ft).currentProgram.getUniforms();for(let dn=0;dn<Rn;dn++)ki.setValue($,"_gl_DrawID",dn),We.render(bn[dn]/ke,re[dn])}else if(mt.isInstancedMesh)We.renderInstances(ie,nn,mt.count);else if(vt.isInstancedBufferGeometry){let bn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,re=Math.min(vt.instanceCount,bn);We.renderInstances(ie,nn,re)}else We.render(ie,nn)};function Mn(O,at,vt,ft){F!==null&&O.isNodeMaterial&&F.setObject(ft,O),w===!0&&bt.setState(O,vt,!1),O.transparent===!0&&O.side===ge&&O.forceSinglePass===!1?(O.side=Fn,O.needsUpdate=!0,tn(O,at,ft),O.side=_r,O.needsUpdate=!0,tn(O,at,ft),O.side=ge):tn(O,at,ft)}this.compile=function(O,at,vt=null){vt===null&&(vt=O),F!==null&&F.renderStart(O,at,vt),y=yt.get(vt),y.init(at),x.push(y),vt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(at.layers)&&(y.pushLight(mt),mt.castShadow&&y.pushShadow(mt))}),O!==vt&&O.traverseVisible(function(mt){mt.isLight&&mt.layers.test(at.layers)&&(y.pushLight(mt),mt.castShadow&&y.pushShadow(mt))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),z=this.localClippingEnabled,w=bt.init(this.clippingPlanes,z),w===!0&&bt.setGlobalState(this.clippingPlanes,at),F!==null&&Wt.render(y.state.shadowsArray,vt,at);let ft=new Set;return O.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Vt=mt.material;if(Vt)if(Array.isArray(Vt))for(let ee=0;ee<Vt.length;ee++){let Yt=Vt[ee];Mn(Yt,vt,at,mt),ft.add(Yt)}else Mn(Vt,vt,at,mt),ft.add(Vt)}),y=x.pop(),F!==null&&F.renderEnd(),ft},this.compileAsync=function(O,at,vt=null){let ft=this.compile(O,at,vt);return new Promise(mt=>{function Vt(){if(ft.forEach(function(ee){let Jt=oe.get(ee).currentProgram;(Jt===void 0||Jt.isReady())&&ft.delete(ee)}),ft.size===0){mt(O);return}setTimeout(Vt,10)}Nt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Kn=null;function nc(O){Kn&&Kn(O)}function Ha(){Ii.stop()}function Wa(){Ii.start()}let Ii=new Gf;Ii.setAnimationLoop(nc),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(O){Kn=O,Ot.setAnimationLoop(O),O===null?Ii.stop():Ii.start()},Ot.addEventListener("sessionstart",Ha),Ot.addEventListener("sessionend",Wa),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(O,at);let vt=Ot.enabled===!0&&Ot.isPresenting===!0,ft=R!==null&&(L===null||vt)&&R.begin(T,L);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(at),at=Ot.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,at,L),y=yt.get(O,x.length),y.init(at),y.state.textureUnits=_e.getTextureUnits(),x.push(y),K.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?V.setFromArrayCamera(at):I.setFromProjectionMatrix(K,_i,at.reversedDepth),z=this.localClippingEnabled,w=bt.init(this.clippingPlanes,z),E=Gt.get(O,_.length),E.init(),_.push(E),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let ee=T.xr.getDepthSensingMesh();ee!==null&&Fs(ee,at,-1/0,T.sortObjects)}Fs(O,at,0,T.sortObjects),E.finish(),F!==null&&F.updateLights(y.state.lightsArray),T.sortObjects===!0&&E.sort(ct,ut),Ct=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Ct&&it.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),w===!0&&bt.beginShadows();let mt=y.state.shadowsArray;if(Wt.render(mt,O,at),w===!0&&bt.endShadows(),(ft&&R.hasRenderPass())===!1){let ee=E.opaque,Yt=E.transmissive;if(y.setupLights(),at.isArrayCamera){let Jt=at.cameras;if(Yt.length>0)for(let ne=0,ve=Jt.length;ne<ve;ne++){let Ie=Jt[ne];Bs(ee,Yt,O,Ie)}Ct&&it.render(O);for(let ne=0,ve=Jt.length;ne<ve;ne++){let Ie=Jt[ne];Os(E,O,Ie,Ie.viewport)}}else Yt.length>0&&Bs(ee,Yt,O,at),Ct&&it.render(O),Os(E,O,at)}L!==null&&k===0&&(_e.updateMultisampleRenderTarget(L),_e.updateRenderTargetMipmap(L)),ft&&R.end(T),O.isScene===!0&&O.onAfterRender(T,O,at),Ht.resetDefaultState(),B=-1,J=null,x.pop(),x.length>0?(y=x[x.length-1],_e.setTextureUnits(y.state.textureUnits),w===!0&&bt.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function Fs(O,at,vt,ft){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)vt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)y.pushLight(O),O.castShadow&&y.pushShadow(O);else if(O.isSprite){let ee=at.isArrayCamera?V:I;if(!O.frustumCulled||O.intersectsFrustum(ee)){ft&&_t.setFromMatrixPosition(O.matrixWorld).applyMatrix4(K);let Yt=Ut.update(O),Jt=O.material;Jt.visible&&E.push(O,Yt,Jt,vt,_t.z,null,at)}}else if(O.isMesh||O.isLine||O.isPoints){let ee=at.isArrayCamera?V:I;if(!O.frustumCulled||O.intersectsFrustum(ee)){let Yt=Ut.update(O),Jt=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),_t.copy(O.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),_t.copy(Yt.boundingSphere.center)),_t.applyMatrix4(O.matrixWorld).applyMatrix4(K)),Array.isArray(Jt)){let ne=Yt.groups;for(let ve=0,Ie=ne.length;ve<Ie;ve++){let ie=ne[ve],Pe=Jt[ie.materialIndex];Pe&&Pe.visible&&E.push(O,Yt,Pe,vt,_t.z,ie,at)}}else Jt.visible&&E.push(O,Yt,Jt,vt,_t.z,null,at)}}}let Vt=O.children;for(let ee=0,Yt=Vt.length;ee<Yt;ee++)Fs(Vt[ee],at,vt,ft)}function Os(O,at,vt,ft){let{opaque:mt,transmissive:Vt,transparent:ee}=O;y.setupLightsView(vt),w===!0&&bt.setGlobalState(T.clippingPlanes,vt),ft&&zt.viewport(W.copy(ft)),mt.length>0&&Wr(mt,at,vt),Vt.length>0&&Wr(Vt,at,vt),ee.length>0&&Wr(ee,at,vt),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Bs(O,at,vt,ft){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ft.id]===void 0){let ie=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ft.id]=new ai(1,1,{generateMipmaps:!0,type:ie?Ri:$n,minFilter:Qi,samples:Math.max(4,ae.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Vt=y.state.transmissionRenderTarget[ft.id],ee=ft.viewport||W;Vt.setSize(ee.z*T.transmissionResolutionScale,ee.w*T.transmissionResolutionScale);let Yt=T.getRenderTarget(),Jt=T.getActiveCubeFace(),ne=T.getActiveMipmapLevel();T.setRenderTarget(Vt),T.getClearColor(G),C=T.getClearAlpha(),C<1&&T.setClearColor(16777215,.5),T.clear(),Ct&&it.render(vt);let ve=T.toneMapping;T.toneMapping=Ui;let Ie=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),w===!0&&bt.setGlobalState(T.clippingPlanes,ft),Wr(O,vt,ft),_e.updateMultisampleRenderTarget(Vt),_e.updateRenderTargetMipmap(Vt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Pe=0,nn=at.length;Pe<nn;Pe++){let Ze=at[Pe],{object:We,geometry:bn,material:re,group:Rn}=Ze;if(re.side===ge&&We.layers.test(ft.layers)){let ke=re.side;re.side=Fn,re.needsUpdate=!0,Mr(We,vt,ft,bn,re,Rn),re.side=ke,re.needsUpdate=!0,ie=!0}}ie===!0&&(_e.updateMultisampleRenderTarget(Vt),_e.updateRenderTargetMipmap(Vt))}T.setRenderTarget(Yt,Jt,ne),T.setClearColor(G,C),Ie!==void 0&&(ft.viewport=Ie),T.toneMapping=ve}function Wr(O,at,vt){let ft=at.isScene===!0?at.overrideMaterial:null;for(let mt=0,Vt=O.length;mt<Vt;mt++){let ee=O[mt],{object:Yt,geometry:Jt,group:ne}=ee,ve=ee.material;ve.allowOverride===!0&&ft!==null&&(ve=ft),Yt.layers.test(vt.layers)&&Mr(Yt,at,vt,Jt,ve,ne)}}function Mr(O,at,vt,ft,mt,Vt){F!==null&&mt.isNodeMaterial&&F.setObject(O,mt),O.onBeforeRender(T,at,vt,ft,mt,Vt),O.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),mt.onBeforeRender(T,at,vt,ft,O,Vt),mt.transparent===!0&&mt.side===ge&&mt.forceSinglePass===!1?(mt.side=Fn,mt.needsUpdate=!0,T.renderBufferDirect(vt,at,ft,mt,O,Vt),mt.side=_r,mt.needsUpdate=!0,T.renderBufferDirect(vt,at,ft,mt,O,Vt),mt.side=ge):T.renderBufferDirect(vt,at,ft,mt,O,Vt),O.onAfterRender(T,at,vt,ft,mt,Vt)}function Xa(O){let at=0;for(let vt of O)vt.texture!==null&&at++;return at}function tn(O,at,vt){at.isScene!==!0&&(at=xt);let ft=oe.get(O),mt=y.state.lights,Vt=y.state.shadowsArray,ee=mt.state.version,Yt=Tt.getParameters(O,mt.state,Vt,at,vt,y.state.lightProbeGridArray),Jt=Tt.getProgramCacheKey(Yt),ne=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,ft.fog=at.fog;let ve=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ft.envMap=Y.get(O.envMap||ft.environment,ve),ft.envMapRotation=ft.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,ne===void 0&&(O.addEventListener("dispose",He),ne=new Map,ft.programs=ne,ft.programVariants=new Map);let Ie=ne.get(Jt);if(Ie!==void 0){if(ft.currentProgram===Ie&&ft.lightsStateVersion===ee)return Yr(O,Yt),Ie}else Yt.uniforms=Tt.getUniforms(O),F!==null&&O.isNodeMaterial&&F.build(O,vt,Yt),O.onBeforeCompile(Yt,T),Ie=Tt.acquireProgram(Yt,Jt),ne.set(Jt,Ie),ft.uniforms=Yt.uniforms;let ie=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ie.clippingPlanes=bt.uniform),Yr(O,Yt),ft.needsLights=zs(O),ft.lightsStateVersion=ee,ft.needsLights&&(ie.ambientLightColor.value=mt.state.ambient,ie.lightProbe.value=mt.state.probe,ie.sunLights.value=mt.state.sun,ie.sunLightShadows.value=mt.state.sunShadow,ie.directionalLights.value=mt.state.directional,ie.directionalLightShadows.value=mt.state.directionalShadow,ie.spotLights.value=mt.state.spot,ie.spotLightShadows.value=mt.state.spotShadow,ie.rectAreaLights.value=mt.state.rectArea,ie.ltc_1.value=mt.state.rectAreaLTC1,ie.ltc_2.value=mt.state.rectAreaLTC2,ie.pointLights.value=mt.state.point,ie.pointLightShadows.value=mt.state.pointShadow,ie.hemisphereLights.value=mt.state.hemi,ie.sunShadowMatrix.value=mt.state.sunShadowMatrix,ie.sunShadowCascade.value=mt.state.sunShadowCascade,ie.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ie.spotLightMatrix.value=mt.state.spotLightMatrix,ie.spotLightMap.value=mt.state.spotLightMap,ie.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=Xa(y.state.lightProbeGridArray),ft.currentProgram=Ie,ft.uniformsList=null,Ie}function Ya(O,at,vt,ft,mt){let Vt=oe.get(O),ee=Vt.currentProgram.id+","+ft+","+mt,Yt=Vt.programVariants.get(ee);return Yt===void 0?(Yt=tn(O,at,vt),Vt.programVariants.set(ee,Yt)):(Vt.currentProgram=Yt,Vt.uniformsList=null,Vt.outputColorSpace=ft,Vt.toneMapping=mt),Yt}function Xr(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=Cs.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function Yr(O,at){let vt=oe.get(O);vt.outputColorSpace=at.outputColorSpace,vt.batching=at.batching,vt.batchingColor=at.batchingColor,vt.instancing=at.instancing,vt.instancingColor=at.instancingColor,vt.instancingMorph=at.instancingMorph,vt.skinning=at.skinning,vt.morphTargets=at.morphTargets,vt.morphNormals=at.morphNormals,vt.morphColors=at.morphColors,vt.morphTargetsCount=at.morphTargetsCount,vt.numClippingPlanes=at.numClippingPlanes,vt.numIntersection=at.numClipIntersection,vt.vertexAlphas=at.vertexAlphas,vt.vertexTangents=at.vertexTangents,vt.toneMapping=at.toneMapping}function Za(O,at,vt,ft,mt){at.isScene!==!0&&(at=xt),_e.resetTextureUnits();let Vt=at.fog,ee=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?at.environment:null,Yt=L===null?T.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ze.workingColorSpace,Jt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ne=Y.get(ft.envMap||ee,Jt),ve=ft.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Ie=!!vt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ie=!!vt.morphAttributes.position,Pe=!!vt.morphAttributes.normal,nn=!!vt.morphAttributes.color,Ze=Ui;ft.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ze=T.toneMapping);let We=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,bn=We!==void 0?We.length:0,re=oe.get(ft),Rn=y.state.lights;if(w===!0&&(z===!0||O!==J)){let $e=O===J&&ft.id===B;bt.setState(ft,O,$e)}let ke=!1,ki=!1;ft.version===re.__version?re.needsLights&&re.lightsStateVersion!==Rn.state.version||mt.isBatchedMesh&&re.batching===!1||!mt.isBatchedMesh&&re.batching===!0||mt.isBatchedMesh&&re.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&re.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&re.instancing===!1||!mt.isInstancedMesh&&re.instancing===!0||mt.isSkinnedMesh&&re.skinning===!1||!mt.isSkinnedMesh&&re.skinning===!0||mt.isInstancedMesh&&re.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&re.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&re.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&re.instancingMorph===!1&&mt.morphTexture!==null||re.envMap!==ne||ft.fog===!0&&re.fog!==Vt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==bt.numPlanes||re.numIntersection!==bt.numIntersection)||re.vertexAlphas!==ve||re.vertexTangents!==Ie||re.morphTargets!==ie||re.morphNormals!==Pe||re.morphColors!==nn||re.morphTargetsCount!==bn||re.numLightProbeGrids!==Xa(y.state.lightProbeGridArray)?ke=!0:(re.outputColorSpace!==Yt||re.toneMapping!==Ze)&&(ki=!0):(ke=!0,re.__version=ft.version);let dn=re.currentProgram;(ke===!0||ki===!0)&&(dn=ki===!0?Ya(ft,at,mt,Yt,Ze):tn(ft,at,mt),F&&ft.isNodeMaterial&&F.onUpdateProgram(ft,dn,re));let br=!1,di=!1,Mi=!1,Be=dn.getUniforms(),vn=re.uniforms;if(zt.useProgram(dn.program)&&(br=!0,di=!0,Mi=!0),ft.id!==B&&(B=ft.id,di=!0),br||J!==O){zt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Be.setValue($,"projectionMatrix",O.projectionMatrix),Be.setValue($,"viewMatrix",O.matrixWorldInverse);let sn=Be.map.cameraPosition;sn!==void 0&&sn.setValue($,lt.setFromMatrixPosition(O.matrixWorld)),ae.logarithmicDepthBuffer&&Be.setValue($,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Be.setValue($,"isOrthographic",O.isOrthographicCamera===!0),J!==O&&(J=O,di=!0,Mi=!0)}if(re.needsLights&&(Rn.state.sunShadowMap.length>0&&Be.setValue($,"sunShadowMap",Rn.state.sunShadowMap,_e),Rn.state.directionalShadowMap.length>0&&Be.setValue($,"directionalShadowMap",Rn.state.directionalShadowMap,_e),Rn.state.spotShadowMap.length>0&&Be.setValue($,"spotShadowMap",Rn.state.spotShadowMap,_e),Rn.state.pointShadowMap.length>0&&Be.setValue($,"pointShadowMap",Rn.state.pointShadowMap,_e)),mt.isSkinnedMesh){Be.setOptional($,mt,"bindMatrix"),Be.setOptional($,mt,"bindMatrixInverse");let $e=mt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Be.setValue($,"boneTexture",$e.boneTexture,_e))}mt.isBatchedMesh&&(Be.setOptional($,mt,"batchingTexture"),Be.setValue($,"batchingTexture",mt._matricesTexture,_e),Be.setOptional($,mt,"batchingIdTexture"),Be.setValue($,"batchingIdTexture",mt._indirectTexture,_e),Be.setOptional($,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Be.setValue($,"batchingColorTexture",mt._colorsTexture,_e));let Hn=vt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&wt.update(mt,vt,dn),(di||re.receiveShadow!==mt.receiveShadow)&&(re.receiveShadow=mt.receiveShadow,Be.setValue($,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&at.environment!==null&&(vn.envMapIntensity.value=at.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Y_()),di){if(Be.setValue($,"toneMappingExposure",T.toneMappingExposure),re.needsLights&&ic(vn,Mi),Vt&&ft.fog===!0&&Bt.refreshFogUniforms(vn,Vt),Bt.refreshMaterialUniforms(vn,ft,q,Q,y.state.transmissionRenderTarget[O.id]),re.needsLights&&re.numLightProbeGrids>0){let $e=v,sn=0;for(let pi of y.state.lightProbeGridArray)pi.texture!==null&&($e.textures[sn]=pi.texture,$e.min[sn]=pi.boundingBox.min,$e.max[sn]=pi.boundingBox.max,$e.resolution[sn]=pi.resolution,sn++);for(let pi in $e)$e[pi].length=sn;vn.probesSH.value=$e.textures,vn.probesMin.value=$e.min,vn.probesMax.value=$e.max,vn.probesResolution.value=$e.resolution}Cs.upload($,Xr(re),vn,_e)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Cs.upload($,Xr(re),vn,_e),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Be.setValue($,"center",mt.center),Be.setValue($,"modelViewMatrix",mt.modelViewMatrix),Be.setValue($,"normalMatrix",mt.normalMatrix),Be.setValue($,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let $e=ft.uniformsGroups;for(let sn=0,pi=$e.length;sn<pi;sn++){let ks=$e[sn];he.update(ks,dn),he.bind(ks,dn)}}return dn}function ic(O,at){O.ambientLightColor.needsUpdate=at,O.lightProbe.needsUpdate=at,O.sunLights.needsUpdate=at,O.sunLightShadows.needsUpdate=at,O.directionalLights.needsUpdate=at,O.directionalLightShadows.needsUpdate=at,O.pointLights.needsUpdate=at,O.pointLightShadows.needsUpdate=at,O.spotLights.needsUpdate=at,O.spotLightShadows.needsUpdate=at,O.rectAreaLights.needsUpdate=at,O.hemisphereLights.needsUpdate=at}function zs(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,at,vt){let ft=oe.get(O);ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),oe.get(O.texture).__webglTexture=at,oe.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:vt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let vt=oe.get(O);vt.__webglFramebuffer=at,vt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(O,at=0,vt=0){L=O,H=at,k=vt;let ft=null,mt=!1,Vt=!1;if(O){let Yt=oe.get(O);if(Yt.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer($.FRAMEBUFFER,Yt.__webglFramebuffer),W.copy(O.viewport),st.copy(O.scissor),ot=O.scissorTest,zt.viewport(W),zt.scissor(st),zt.setScissorTest(ot),B=-1;return}else if(Yt.__webglFramebuffer===void 0)_e.setupRenderTarget(O);else if(Yt.__hasExternalTextures)_e.rebindTextures(O,oe.get(O.texture).__webglTexture,oe.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ve=O.depthTexture;if(Yt.__boundDepthTexture!==ve){if(ve!==null&&oe.has(ve)&&(O.width!==ve.image.width||O.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(O)}}let Jt=O.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Vt=!0);let ne=oe.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ne[at])?ft=ne[at][vt]:ft=ne[at],mt=!0):O.samples>0&&_e.useMultisampledRTT(O)===!1?ft=oe.get(O).__webglMultisampledFramebuffer:Array.isArray(ne)?ft=ne[vt]:ft=ne,W.copy(O.viewport),st.copy(O.scissor),ot=O.scissorTest}else W.copy(dt).multiplyScalar(q).floor(),st.copy(Rt).multiplyScalar(q).floor(),ot=j;if(vt!==0&&(ft=Z),zt.bindFramebuffer($.FRAMEBUFFER,ft)&&zt.drawBuffers(O,ft),zt.viewport(W),zt.scissor(st),zt.setScissorTest(ot),mt){let Yt=oe.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+at,Yt.__webglTexture,vt)}else if(Vt){let Yt=at;for(let Jt=0;Jt<O.textures.length;Jt++){let ne=oe.get(O.textures[Jt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Jt,ne.__webglTexture,vt,Yt)}}else if(O!==null&&vt!==0){let Yt=oe.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Yt.__webglTexture,vt)}B=-1};function zi(O){let at=oe.get(O);return(at.__readFormat!==O.format||at.__readType!==O.type)&&(at.__readFormat=O.format,at.__readType=O.type,at.__formatReadable=ae.textureFormatReadable(O.format),at.__typeReadable=ae.textureTypeReadable(O.type)),at}this.readRenderTargetPixels=function(O,at,vt,ft,mt,Vt,ee,Yt=0){if(!(O&&O.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=oe.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ee!==void 0&&(Jt=Jt[ee],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){zt.bindFramebuffer($.FRAMEBUFFER,Jt);try{let ne=O.textures[Yt],ve=ne.format,Ie=ne.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Yt);let ie=zi(ne);if(ie.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=O.width-ft&&vt>=0&&vt<=O.height-mt&&$.readPixels(at,vt,ft,mt,Ft.convert(ve),Ft.convert(Ie),Vt)}finally{let ne=L!==null?oe.get(L).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(O,at,vt,ft,mt,Vt,ee,Yt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=oe.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ee!==void 0&&(Jt=Jt[ee],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(at>=0&&at<=O.width-ft&&vt>=0&&vt<=O.height-mt){zt.bindFramebuffer($.FRAMEBUFFER,Jt);let ne=O.textures[Yt],ve=ne.format,Ie=ne.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Yt);let ie=zi(ne);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Pe),$.bufferData($.PIXEL_PACK_BUFFER,Vt.byteLength,$.STREAM_READ),$.readPixels(at,vt,ft,mt,Ft.convert(ve),Ft.convert(Ie),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let nn=L!==null?oe.get(L).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,nn);let Ze=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await lf($,Ze,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Pe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Vt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Pe),$.deleteSync(Ze),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,at=null,vt=0){let ft=Math.pow(2,-vt),mt=Math.floor(O.image.width*ft),Vt=Math.floor(O.image.height*ft),ee=at!==null?at.x:0,Yt=at!==null?at.y:0;_e.setTexture2D(O,0),$.copyTexSubImage2D($.TEXTURE_2D,vt,0,0,ee,Yt,mt,Vt),zt.unbindTexture()},this.copyTextureToTexture=function(O,at,vt=null,ft=null,mt=0,Vt=0){let ee,Yt,Jt,ne,ve,Ie,ie,Pe,nn,Ze=O.isCompressedTexture?O.mipmaps[Vt]:O.image;if(vt!==null)ee=vt.max.x-vt.min.x,Yt=vt.max.y-vt.min.y,Jt=vt.isBox3?vt.max.z-vt.min.z:1,ne=vt.min.x,ve=vt.min.y,Ie=vt.isBox3?vt.min.z:0;else{let Be=Math.pow(2,-mt);ee=Math.floor(Ze.width*Be),Yt=Math.floor(Ze.height*Be),O.isDataArrayTexture?Jt=Ze.depth:O.isData3DTexture?Jt=Math.floor(Ze.depth*Be):Jt=1,ne=0,ve=0,Ie=0}ft!==null?(ie=ft.x,Pe=ft.y,nn=ft.z):(ie=0,Pe=0,nn=0);let We=Ft.convert(at.format),bn=Ft.convert(at.type),re;at.isData3DTexture?(_e.setTexture3D(at,0),re=$.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(_e.setTexture2DArray(at,0),re=$.TEXTURE_2D_ARRAY):(_e.setTexture2D(at,0),re=$.TEXTURE_2D),zt.activeTexture($.TEXTURE0),zt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,at.flipY),zt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),zt.pixelStorei($.UNPACK_ALIGNMENT,at.unpackAlignment);let Rn=zt.getParameter($.UNPACK_ROW_LENGTH),ke=zt.getParameter($.UNPACK_IMAGE_HEIGHT),ki=zt.getParameter($.UNPACK_SKIP_PIXELS),dn=zt.getParameter($.UNPACK_SKIP_ROWS),br=zt.getParameter($.UNPACK_SKIP_IMAGES);zt.pixelStorei($.UNPACK_ROW_LENGTH,Ze.width),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ze.height),zt.pixelStorei($.UNPACK_SKIP_PIXELS,ne),zt.pixelStorei($.UNPACK_SKIP_ROWS,ve),zt.pixelStorei($.UNPACK_SKIP_IMAGES,Ie);let di=O.isDataArrayTexture||O.isData3DTexture,Mi=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let Be=oe.get(O),vn=oe.get(at),Hn=oe.get(Be.__renderTarget),$e=oe.get(vn.__renderTarget);zt.bindFramebuffer($.READ_FRAMEBUFFER,Hn.__webglFramebuffer),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let sn=0;sn<Jt;sn++)di&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(O).__webglTexture,mt,Ie+sn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(at).__webglTexture,Vt,nn+sn)),$.blitFramebuffer(ne,ve,ne+ee,ve+Yt,ie,Pe,ie+ee,Pe+Yt,$.DEPTH_BUFFER_BIT,$.NEAREST);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(mt!==0||O.isRenderTargetTexture||oe.has(O)){let Be=oe.get(O),vn=oe.get(at);zt.bindFramebuffer($.READ_FRAMEBUFFER,D),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,U);for(let Hn=0;Hn<Jt;Hn++)di?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Be.__webglTexture,mt,Ie+Hn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Be.__webglTexture,mt),Mi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,vn.__webglTexture,Vt,nn+Hn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vn.__webglTexture,Vt),mt!==0?$.blitFramebuffer(ne,ve,ne+ee,ve+Yt,ie,Pe,ie+ee,Pe+Yt,$.COLOR_BUFFER_BIT,$.NEAREST):Mi?$.copyTexSubImage3D(re,Vt,ie,Pe,nn+Hn,ne,ve,ee,Yt):$.copyTexSubImage2D(re,Vt,ie,Pe,ne,ve,ee,Yt);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Mi?O.isDataTexture||O.isData3DTexture?$.texSubImage3D(re,Vt,ie,Pe,nn,ee,Yt,Jt,We,bn,Ze.data):at.isCompressedArrayTexture?$.compressedTexSubImage3D(re,Vt,ie,Pe,nn,ee,Yt,Jt,We,Ze.data):$.texSubImage3D(re,Vt,ie,Pe,nn,ee,Yt,Jt,We,bn,Ze):O.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Vt,ie,Pe,ee,Yt,We,bn,Ze.data):O.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Vt,ie,Pe,Ze.width,Ze.height,We,Ze.data):$.texSubImage2D($.TEXTURE_2D,Vt,ie,Pe,ee,Yt,We,bn,Ze);zt.pixelStorei($.UNPACK_ROW_LENGTH,Rn),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,ke),zt.pixelStorei($.UNPACK_SKIP_PIXELS,ki),zt.pixelStorei($.UNPACK_SKIP_ROWS,dn),zt.pixelStorei($.UNPACK_SKIP_IMAGES,br),Vt===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&$.generateMipmap(re),zt.unbindTexture()},this.initRenderTarget=function(O){oe.get(O).__webglFramebuffer===void 0&&_e.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?_e.setTextureCube(O,0):O.isData3DTexture?_e.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?_e.setTexture2DArray(O,0):_e.setTexture2D(O,0),zt.unbindTexture()},this.resetState=function(){H=0,k=0,L=null,zt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var jf={type:"change"},Lh={type:"start"},td={type:"end"},Jl=new Ki,Qf=new Xn,Z_=Math.cos(70*Jn.DEG2RAD),An=new nt,qn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ph=1e-6,Kl=class extends Ca{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vi.ROTATE,MIDDLE:vi.DOLLY,RIGHT:vi.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new si,this._lastTargetPosition=new nt,this._quat=new si().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Es,this._sphericalDelta=new Es,this._scale=1,this._panOffset=new nt,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new nt,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=K_.bind(this),this._onPointerDown=J_.bind(this),this._onPointerUp=$_.bind(this),this._onContextMenu=iv.bind(this),this._onMouseWheel=Q_.bind(this),this._onKeyDown=tv.bind(this),this._onTouchStart=ev.bind(this),this._onTouchMove=nv.bind(this),this._onMouseDown=q_.bind(this),this._onMouseMove=j_.bind(this),this._interceptControlDown=rv.bind(this),this._interceptControlUp=sv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jf),this.update(),this.state=Ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;An.copy(e).sub(this.target),An.applyQuaternion(this._quat),this._spherical.setFromVector3(An),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),r<-Math.PI?r+=qn:r>Math.PI&&(r-=qn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(An.setFromSpherical(this._spherical),An.applyQuaternion(this._quatInverse),e.copy(this.target).add(An),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=An.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new nt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=An.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<Z_?this.object.lookAt(this.target):(Qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(Qf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ph||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ph||this._lastTargetPosition.distanceToSquared(this.target)>Ph?(this.dispatchEvent(jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){An.setFromMatrixColumn(e,0),An.multiplyScalar(-t),this._panOffset.add(An)}_panUp(t,e){this.screenSpacePanning===!0?An.setFromMatrixColumn(e,1):(An.setFromMatrixColumn(e,0),An.crossVectors(this.object.up,An)),An.multiplyScalar(t),this._panOffset.add(An)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;An.copy(r).sub(this.target);let s=An.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function J_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function K_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(td),this.state=Ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ye.DOLLY;break;case vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}break;case vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Lh)}function j_(i){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Q_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(i.preventDefault(),this.dispatchEvent(Lh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(td))}function tv(i){this.enabled!==!1&&this._handleKeyDown(i)}function ev(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1){this.state=Ye.NONE;break}this._handleTouchStartRotate(i),this.state=Ye.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1){this.state=Ye.NONE;break}this._handleTouchStartPan(i),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ye.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Lh)}function nv(i){switch(this._trackPointer(i),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ye.NONE}}function iv(i){this.enabled!==!1&&i.preventDefault()}function rv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dh=new Xn,$l=new Lr,Ls=new Pt,Nh=new nt,ql=class extends Kl{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:vi.PAN,MIDDLE:vi.DOLLY,RIGHT:vi.ROTATE},this.touches={ONE:Ti.PAN,TWO:Ti.DOLLY_ROTATE},this._panWorldStart=new nt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Dh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Ls.x=(t.clientX-n.left)/n.width*2-1,Ls.y=-((t.clientY-n.top)/n.height)*2+1,$l.setFromCamera(Ls,this.object),$l.ray.intersectPlane(Dh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Ls.x=(t.clientX-n.left)/n.width*2-1,Ls.y=-((t.clientY-n.top)/n.height)*2+1,$l.setFromCamera(Ls,this.object),$l.ray.intersectPlane(Dh,Nh)&&(Nh.sub(this._panWorldStart),this._panOffset.copy(Nh).negate(),this.update())}};var jl=class extends Ir{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ln;t.deleteAttribute("uv");let e=new dr({side:Fn}),n=new dr,r=new Aa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new fn(t,n,6),o=new Qe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new be(t,Ds(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new be(t,Ds(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new be(t,Ds(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new be(t,Ds(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let m=new be(t,Ds(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new be(t,Ds(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ds(i){return new ba({color:0,emissive:16777215,emissiveIntensity:i})}function xr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],m=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[m].attributes.position.count}l.setIndex(d)}for(let h in s){let d=ed(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<d;++m){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][m]);let p=ed(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ed(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ri(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let m=0,u=h.count;m<u;m++)for(let p=0;p<e;p++){let S=h.getComponent(m,p);o.setComponent(m+d,p,S)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function id(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),S=m*p;for(let g=0;g<s;g++){let b=n?n.getX(g):g,M="";for(let v=0,E=o.length;v<E;v++){let y=o[v],_=i.getAttribute(y),x=_.itemSize;for(let R=0;R<x;R++)M+=`${Math.trunc(_[d[R]](b)*p+S)},`}M in e?h.push(e[M]):(l.push(b),e[M]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,nd(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(b=>nd(b,l,c));return f.setIndex(h),f}function nd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Bh={aniso:8,scene:null};function jn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function de(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new ha(a);return o.colorSpace=Un,o.anisotropy=Bh.aniso,o.wrapS=o.wrapT=s?gi:hs,o.repeat.set(n||1,r||1),o}function te(i,t){var e=new dr(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function Oh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function ad(i,t,e){var n=Oh(t,i),r=Oh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Ql=new fe;function Oe(){this.p=[],this.n=[],this.c=[]}Oe.prototype={tri:function(i,t,e,n){var r=ad(i,t,e);Ql.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Ql.r,Ql.g,Ql.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],d=[i,e,s],m=[i,n,r],u=[t,n,r],p=[t,n,s],S=[i,n,s];return this.quad(d,h,p,S,a),this.quad(c,l,m,u,a),this.quad(h,c,u,p,a),this.quad(l,d,S,m,a),this.quad(S,p,u,m,o||a),this.quad(l,c,h,d,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=Oh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],d=function(m,u,p){return[m[0]+l[0]*u+h[0]*p,m[1]+l[1]*u+h[1]*p,m[2]+l[2]*u+h[2]*p]};return this.quad(d(i,-1,-1),d(i,1,-1),d(t,1,-1),d(t,-1,-1),n),this.quad(d(i,1,-1),d(i,1,1),d(t,1,1),d(t,1,-1),n),this.quad(d(i,1,1),d(i,-1,1),d(t,-1,1),d(t,1,1),n),this.quad(d(i,-1,1),d(i,-1,-1),d(t,-1,-1),d(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Ke;t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("color",new ce(this.c,3));var e=new be(t,te("#ffffff",Object.assign({vertexColors:!0,side:ge,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function De(){this.p=[],this.n=[],this.u=[]}De.prototype={tri:function(i,t,e,n,r,s){var a=ad(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Ke;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("normal",new ce(this.n,3)),e.setAttribute("uv",new ce(this.u,2));var n=new be(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var Uh=null,rd={};function Ns(i){return Uh=Uh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),rd[i]=rd[i]||te(i,{map:Uh,transparent:!0,depthWrite:!1,side:ge,roughness:.6})}var Fh=null,sd={};function zh(i){return Fh=Fh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),sd[i]=sd[i]||te(i,{map:Fh,transparent:!0,alphaTest:.35,side:ge,roughness:.8})}function en(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var St=13,cn="#f1efea";var kr="#38342f",fi="#c4680f",ec="#c4232a";function Qn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Bi(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Bi.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function d(U,H,k,L){Qn(s,h.x(U),h.y(L),(H-U)*r,(L-k)*r,n.dark)}function m(U,H,k,L,B){h.rect(U,H,k,L,B)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;d(t-o/2,t-o/2+u-.2,l+2.6,l+8),d(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),d(t-o/2+u+.1,t+o/2,l+.1,l+8),d(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var p=o*.38,S=n.flip?t+o/2-p:t-o/2,f=n.flip?t-o/2:t-o/2+p+.45;d(S,S+p,l+2.7,l+7.7),d(S,S+p,l+8.15,l+c),d(S,S+p,l+.2,l+2.3),d(f,f+o-p-.45,l+.2,l+2.3),d(f,f+o-p-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var b=t-o/2+g*o/3+(g?.22:0),M=t-o/2+(g+1)*o/3-(g<2?.22:0);d(b,M,l+.2,l+2.3),d(b,M,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,E=t-v/2-.35,y=t+v/2+.35;d(t-o/2,E,l+.2,l+3.1),d(t-o/2,E,l+3.6,l+c),d(y,t+o/2,l+.2,l+3.1),d(y,t+o/2,l+3.6,l+c),d(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),d(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),d(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,x=n.flip?t+o/2-_:t-o/2,R=n.flip?t-o/2:t-o/2+_+.4,T=o-_-.4;d(x+.35,x+_-.35,l+.4,l+3.1),d(x+.35,x+_-.35,l+3.6,l+8.2),d(x+.35,x+_-.35,l+8.8,l+c-.2),d(R,R+T,l+.2,l+3.1),d(R,R+T,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var A=n.md;A?(d(t-o/2,t+o/2,A+.2,n.y1),n.two?(d(t-o/2,t-.18,n.y0,A-.2),d(t+.18,t+o/2,n.y0,A-.2)):d(t-o/2,t+o/2,n.y0,A-.2)):(d(t-o/2,t-.18,n.y0,n.y1),d(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),d(t-o/2,t-.2,e+4,e+10.2),d(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var F=0;F<3;F++){var Z=t-o/2+F*o/3+.18,D=Z+o/3-.36;d(Z,D,e+1,e+3.6),d(Z,D,e+3.95,e+9),d(Z,D,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),d(t-o/2,t-.15,e+1.8,e+8),d(t+.15,t+o/2,e+1.8,e+8),d(t-o/2,t-.15,e+8.35,e+10.8),d(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Qn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=jn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return de(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var Gr="#332b2c";function yr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*St,l=new Oe,c={},h=new Qe,d=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),d.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new De},m.sideU=function(u,p){return(u>0?p-.5:.5-p)*s},m.side=function(u,p,S,f){var g=new Bi(s,o,f||0,r);S(g);var b=null,M=new De,v=o+(f||0),E={P:g,T:M,uv:function(y,_){return[y/s,_/v]},q:function(y,_,x,R,T){var A=function(Z){return u>0?Z-s/2:s/2-Z},F=p+(u>0?T||0:-(T||0));M.quad([A(y),x,F],[A(_),x,F],[A(_),R,F],[A(y),R,F],E.uv(y,x),E.uv(_,x),E.uv(_,R),E.uv(y,R))},t:function(y,_,x,R){var T=function(F){return u>0?F-s/2:s/2-F},A=p+(u>0?R:-R);M.tri([T(y[0]),y[1],A],[T(_[0]),_[1],A],[T(x[0]),x[1],A],E.uv(y[0],y[1]),E.uv(_[0],_[1]),E.uv(x[0],x[1]))},done:function(y){m.add(M.mesh(te("#ffffff",Object.assign({map:g.tex(),side:ge,roughness:.7},y||{}))))}};return E},m.balcony=function(u,p,S,f,g,b,M,v){v=v||{};var E=u>0?p-s/2:s/2-p,y=u*a/2,_=u*(a/2+g),x=m.rail(M||n.rail||"#2f3133");l.box(E-f/2,E+f/2,S-1.3,S,Math.min(y,_),Math.max(y,_),b),en(x,[E-f/2,S,_-u*.2],[E+f/2,S,_-u*.2],4.7),v.open||(en(x,[E-f/2,S,y],[E-f/2,S,_],4.7),en(x,[E+f/2,S,y],[E+f/2,S,_],4.7))},m.fin=function(u,p,S,f,g,b,M){var v=u>0?p-s/2:s/2-p,E=u*a/2,y=u*(a/2+g);M=M||.9,l.box(v-M/2,v+M/2,S,f,Math.min(E,y),Math.max(E,y),b)},m.entrance=function(u,p,S,f){f=f||{};var g=u>0?p-s/2:s/2-p,b=u*a/2,M=f.d||7,v=f.w||12,E=function(_){return b+u*_},y=function(_,x,R,T,A,F,Z,D){l.box(_,x,R,T,Math.min(E(A),E(F)),Math.max(E(A),E(F)),Z,D)};y(g-v/2,g+v/2,S+11.2,S+12.1,0,M,f.canopy||"#2f3235"),f.posts&&(y(g-v/2,g-v/2+.7,S,S+11.2,M-.8,M,f.posts),y(g+v/2-.7,g+v/2,S,S+11.2,M-.8,M,f.posts)),y(g-v/2-1,g+v/2+1,S,S+1.1,0,M+.6,"#c9c5bc","#d9d5cc"),y(g-v/2-1,g+v/2+1,S,S+.55,M+.6,M+2.2,"#bdb9b0","#cfcbc2"),f.side&&(y(g-v/2-.2,g-v/2+.8,S,S+12,0,1.6,f.side),y(g+v/2-.8,g+v/2+.2,S,S+12,0,1.6,f.side))},m.roof=function(u){var p=u.x0===void 0?-s/2:u.x0,S=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,b=u.rh,M=1.1,v=new De,E=a/2,y=b/E,_=g-f*y+.9,x=g+b+.9,R=p-(u.end0||0),T=S+(u.end1||0);function A(F,Z,D,U,H,k){var L=Math.hypot(Z[0]-F[0],Z[1]-F[1],Z[2]-F[2]),B=Math.hypot(U[0]-F[0],U[1]-F[1],U[2]-F[2]);k=k||[[0,0],[L/10,0],[L/10,B/10],[0,B/10]],v.quad(F,Z,D,U,k[0],k[1],k[2],k[3]),l.skirt(F,Z,D,U,M,H||u.edge||"#5b5550")}[1,-1].forEach(function(F){var Z=(u.gables||[]).filter(function(L){return L.sd===F}).sort(function(L,B){return L.x-B.x}),D=[R];Z.forEach(function(L){L.kn!==void 0&&D.push(L.x-L.hw-.2,L.x+L.hw+.2)}),D.push(T);for(var U=0;U+1<D.length;U++){var H=U%2?E-.6:E+f,k=U%2?g+.6*y+.9:_;D[U+1]-D[U]>.3&&A([D[U],k,F*H],[D[U+1],k,F*H],[D[U+1],x,0],[D[U],x,0]),!(U%2)&&u.gutter&&l.box(D[U],D[U+1],_-1.5,_-.4,Math.min(F*(E+f),F*(E+f+.8)),Math.max(F*(E+f),F*(E+f+.8)),u.gutter)}Z.forEach(function(L){var B=L.kn||0,J=L.h,W=L.dy||0,st=L.eo||3.2,ot=F*(E+5),G=J/L.hw,C=Math.min(x,g+W+B+J+1.5),X=g+W+B,Q=C-G*(L.hw+st),q=function(ut){return F*Math.max(0,(x-ut)/y-.5)},ct=Math.hypot(L.hw+st,C-Q)/10;X>g&&[-1,1].forEach(function(ut){var dt=L.x+ut*L.hw,Rt=Math.max(0,E-(X-g)/y);l.tri([dt,g,F*E],[dt,X,F*E],[dt,X,F*Rt],L.col||"#46474a")}),[-1,1].forEach(function(ut){var dt=q(Q),Rt=q(C),j=L.x+ut*(L.hw+st);A([j,Q,ot],[L.x,C,ot],[L.x,C,Rt],[j,Q,dt],L.edge,[[0,0],[0,ct],[Math.abs(ot-Rt)/10,ct],[Math.abs(ot-dt)/10,0]])})})}),m.add(v.mesh(te(u.color,{map:i.roofTex(u.tex||"tile"),side:ge,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,p){var S=u*s/2,f=p.E||o,g=p.rh||0,b=p.y0===void 0?-e.z:p.y0,M=a/2,v=g/M,E=p.par?2:0;if(l.quad([S,b,M],[S,b,-M],[S,f+E,-M],[S,f+E,M],p.col),g&&l.tri([S,f+E,-M],[S,f+g+E,0],[S,f+E,M],p.col),p.plinth){var y=S+u*.15;l.quad([y,b,M],[y,b,-M],[y,p.ph||8,-M],[y,p.ph||8,M],p.plinth)}p.num&&m.num(p.num,S+u*.5,f-(p.ny||6),p.nz===void 0?M-9:p.nz,u,p.ns),p.par&&[-1,1].forEach(function(_){var x=M+(p.pe===void 0?1.4:p.pe),R=f+E-(x-M)*v;l.slab([S-u*1.5,R,_*x],[S+u*.02,R,_*x],[S+u*.02,f+g+E,0],[S-u*1.5,f+g+E,0],3.4,p.col),l.slab([S-u*1.8,R+.75,_*(x+.2)],[S+u*.5,R+.75,_*(x+.2)],[S+u*.5,f+g+E+.75,0],[S-u*1.8,f+g+E+.75,0],.75,p.par)})},m.num=function(u,p,S,f,g,b){b=b||1;var M=new be(new Dn(11.6*b,8.7*b),te("#ffffff",{map:i.numTex(u),transparent:!0,side:ge}));M.position.set(p,S,f),M.rotation.y=g*Math.PI/2,M.castShadow=!1,M.userData.keep=1,m.add(M)},m.chimney=function(u,p,S,f,g,b,M){var v=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(p)*v;if(l.box(u-S/2,u+S/2,E-6,E+g,p-f/2,p+f/2,b),l.box(u-S/2-.5,u+S/2+.5,E+g,E+g+.9,p-f/2-.5,p+f/2+.5,M||"#3a3634"),i.brick&&b==="#8a5a48")for(var y=-S/2+.8;y<S/2;y+=1.6)l.box(u+y-.2,u+y+.2,E-5,E+g,p-f/2-.12,p+f/2+.12,"#5d3b30")},m.terraces=function(u,p,S,f){f=f||{};var g=f.y||0,b=u*a/2,M=function(v,E,y,_,x,R,T,A){var F=b+u*x,Z=b+u*R;l.box(Math.min(v,E),Math.max(v,E),y,_,Math.min(F,Z),Math.max(F,Z),T,A)};p.forEach(function(v){var E=m.sideU(u,v[0]),y=m.sideU(u,v[1]),_=Math.max(1,Math.round(Math.abs(y-E)/(f.step||16)));M(E,y,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&M(E,y,g,g+.85,f.deck||5,S,"#6d9a4a","#79a854");for(var x=0;x<=_;x++){var R=E+(y-E)*x/_;M(R-.35,R+.35,g,g+(f.ph||5),0,f.pd||S,f.part||"#e9e7e2")}f.hedge&&M(E,y,g,g+f.hedge,S-2.8,S,"#47702f","#5a8a3a"),f.front&&en(m.rail(f.front),[E,g+.8,b+u*S],[y,g+.8,b+u*S],f.fh||4.6)})},m.cage=function(u,p,S,f){var g=u*s/2,b="#34373a",M=function(_){return g+u*_},v=function(_,x,R,T,A,F){l.box(Math.min(M(_),M(x)),Math.max(M(_),M(x)),R,T,A,F,b)};[-1.1,1.1].forEach(function(_){v(1,1.35,S,f,p+_-.16,p+_+.16)});for(var E=S+1;E<f;E+=1.5)v(1.05,1.25,E,E+.22,p-1.1,p+1.1);for(var y=S+8;y<=f;y+=3.4)v(1,4,y,y+.3,p-1.7,p-1.45),v(1,4,y,y+.3,p+1.45,p+1.7),v(3.8,4.05,y,y+.3,p-1.7,p+1.7);[-1.6,0,1.6].forEach(function(_){v(3.8,4.05,S+8,f,p+_-.12,p+_+.12)})},m.fire=function(u,p,S,f,g){var b=u*s/2,M="#2b2e32",v=function(D){return b+u*D},E=6.4,y=3.1,_=function(D,U,H,k,L,B){l.box(Math.min(v(D),v(U)),Math.max(v(D),v(U)),H,k,Math.min(L,B),Math.max(L,B),M)},x=function(D,U,H,k,L,B,J){l.bar([v(D),U,H],[v(k),L,B],J,M)};function R(D,U,H,k,L,B){B=B===void 0?L:B,[2.4,4.6].forEach(function(X){x(D,L+X,U,H,B+X,k,.3)});for(var J=0,W=Math.max(1,Math.round(Math.hypot(H-D,k-U)/5));J<=W;J++){var st=J/W,ot=D+(H-D)*st,G=U+(k-U)*st,C=L+(B-L)*st;x(ot,C,G,ot,C+4.7,G,.32)}}function T(D,U){x(.2,U-6,D,E-.5,U-.4,D,.5)}if(f.length<2){_(.2,E,f[0]-.5,f[0],p,S),R(E,p,E,S,f[0]),R(.3,p,E,p,f[0]),R(.3,S,E,S,f[0]),T(p+1,f[0]),T(S-1,f[0]);return}var A=g>0?p:S,F=g>0?S:p,Z=F>A?1:-1;f.forEach(function(D,U){if(!U){_(.2,E,D-.5,D,A-Z*1,A+Z*8.5),R(E,A-Z,E,A+Z*4.5,D),R(.3,A-Z,E,A-Z,D),R(.3,A+Z*8.5,y,A+Z*8.5,D),T(A,D),T(A+Z*7.5,D);return}_(.2,y,D-.5,D,A,F),_(y,E,D-.5,D,F-Z*9,F),R(E,F-Z*9,E,F,D),R(.3,F,E,F,D),R(y,A+Z*6,y,F-Z*9,D),T(F-Z,D),T(F-Z*8,D),U<f.length-1?(_(y,E,D-.5,D,A,A+Z*5.5),R(E,A,E,A+Z*5,D),R(.3,A,E,A,D),T(A+Z,D)):R(.3,A,y,A,D);for(var H=f[U-1],k=A+Z*5.2,L=F-Z*9,B=9,J=0;J<B;J++){var W=(J+.5)/B,st=k+(L-k)*W,ot=H+(D-H)*W;_(y+.3,E-.2,ot,ot+.3,st-.8,st+.8)}[y+.25,E-.15].forEach(function(G){x(G,H,k,G,D,L,.5)}),R(E-.15,k,E-.15,L,H,D)})},m.pit=function(u,p,S,f,g){var b=u*s/2,M=function(x){return b+u*x},v=f-S,E=new De,y=de(Math.round(v*7),Math.round(p*7),function(x,R,T){x.fillStyle="#2f3132",x.fillRect(0,0,R,T),g.forEach(function(A){for(var F=Math.max(4,Math.round(Math.abs(A[1]-A[0])/1.7)),Z=A[1]>A[0]?1:-1,D=Math.abs(A[1]-A[0])/F,U=0;U<F;U++){var H=1-U/F,k=Math.round(62+118*H),L=A[0]-S+Z*U*D;x.fillStyle="rgb("+k+","+Math.round(k*.97)+","+Math.round(k*.92)+")",x.fillRect(Math.min(L,L+Z*D)*7,0,D*7+1,T),x.fillStyle="rgba(0,0,0,.35)",x.fillRect((Z>0?L+D-.3:L-D)*7,0,2,T)}})},1,1,!0);E.quad([M(.1),.66,S],[M(.1),.66,f],[M(p),.66,f],[M(p),.66,S],[0,0],[1,0],[1,1],[0,1]),m.add(E.mesh(te("#ffffff",{map:y,side:ge}),!1)),l.box(Math.min(M(p),M(p+.8)),Math.max(M(p),M(p+.8)),0,1.3,S,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");en(_,[M(p+.4),1.2,S],[M(p+.4),1.2,f],4.4),[S,f].forEach(function(x){g.some(function(R){return Math.abs(R[0]-x)<4})||(l.box(Math.min(M(0),M(p)),Math.max(M(0),M(p)),0,1.3,x-.4,x+.4,"#a7a299"),en(_,[M(.2),1.2,x],[M(p+.4),1.2,x],4.4))})},m.stack=function(u,p,S,f,g,b,M,v){var E=a/2,y=n.rh,_=p*(S-g/2),x=p*(S+g/2),R=o+y*(1-(S+g/2)/E)-1,T=o+y+b;if(l.box(u-f/2,u+f/2,R,T,Math.min(_,x),Math.max(_,x),M),l.box(u-f/2-.5,u+f/2+.5,T,T+.8,Math.min(_,x)-.5,Math.max(_,x)+.5,v||"#26262a"),n.plank)for(var A=_;Math.abs(A-_)<g;A+=p*1.5)[-1,1].forEach(function(Z){l.box(u+Z*f/2-.12,u+Z*f/2+.12,R,T,Math.min(A,A+p*.5),Math.max(A,A+p*.5),n.plank)});if(n.plank)for(var F=-f/2+.4;F<f/2;F+=1.3)[_,x].forEach(function(Z){l.box(u+F,u+F+.5,R,T,Z-.12,Z+.12,n.plank)})},m.party=function(u,p,S){var f=a/2,g=n.rh,b=2.4,M=g/f;[-1,1].forEach(function(v){l.slab([u-p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o+g+2.1,0],[u-p/2,o+g+2.1,0],1.6,S)})},m.strip=function(u,p,S,f,g,b,M){var v=(p+S)/2,E=u>0?p-s/2:s/2-p,y=u>0?S-s/2:s/2-S,_=u*a/2,x=u*(a/2+g);l.box(Math.min(E,y),Math.max(E,y),f-1.3,f,Math.min(_,x),Math.max(_,x),b);var R=m.rail(M||n.rail||"#2f3133");en(R,[E,f,x-u*.2],[y,f,x-u*.2],4.7),[E,y].forEach(function(T){en(R,[T,f,_],[T,f,x],4.7)})},m.boards=function(u,p,S,f,g,b){var M=m.sideU(u,p),v=m.sideU(u,S),E=u*(a/2+f);if(M>v){var y=M;M=v,v=y}l.box(M,v,g,g+1.4,E-.5,E+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(T){l.box(M,v,g+T,g+T+.75,E-.2,E+.2,b)});for(var _=0,x=Math.max(1,Math.round((v-M)/9));_<=x;_++){var R=M+(v-M)*_/x;l.box(R-.3,R+.3,g,g+6.2,E-.4,E+.4,b)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var p=c[u].mesh(Ns(u),!1);p.receiveShadow=!1,p.userData.keep=1,m.add(p)}),{group:h,meshes:d,top:o+(n.rh||14)}},m}function Vr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var d=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(d-t),r+17),p=Math.min(c(m-t),r+17),S=r+(h[2]?.7:1.4);function f(M){n.beginPath(),n.moveTo(i.x(d+M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(p-M)),n.lineTo(i.x(d+M),i.y(u-M)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),Qn(n,i.x(d),i.y(Math.max(u,p)),h[1]*i.S,(Math.max(u,p)-S)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(u,p)-1.6;i.rect(g-.22,g+.22,S,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(d,m,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(d,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Hr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function Us(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||kr,acc:t||fi,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function av(i,t,e){var n=yr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,kr);var p=a.map(function(S,f){return[f?(a[f-1]+S)/2:0,f<13?(S+a[f+1])/2:1]});a.forEach(function(S,f){o[f]||u.rect(p[f][0]*r,p[f][1]*r,St,St*4,cn),(f===6||f===7)&&u.rect(p[f][0]*r,p[f][1]*r,St*2,St*3,fi)}),a.forEach(function(S,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",S*r,g*St,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,p){for(var S=1;S<5;S++)S===1&&p<3||n.balcony(1,u*r,S*St+.6,12.6,o[p]?4:5.4,o[p]?"#4b4744":p===3||p===10?fi:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(p){n.fin(1,a[u]*r+p*6.8,u===1?St:0,s,2.6,"#38342f",1.4)})}),kh(n,i,-r/2-4,tc(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),en(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[tc(r),12.6,n.zs+8.6],4.7),en(n.rail("#2f3133"),[tc(r),12.6,n.zs],[tc(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],d=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,kr),u.rect(0,r,St,St*4,cn),c.forEach(function(p,S){for(var f=S===3||S===10,g=0;g<5;g++)f?g&&u.opening("t",p*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*St+1,y1:g*St+11,md:g*St+4.6,two:1}):u.opening("d",p*r,g*St,{frame:"#f4f4f2",dark:2});f&&u.door(p*r,0,{portal:"#ffffff"})}),h.forEach(function(p){Vr(u,p*r,Us(s))})},18);d.q(0,r,0,s,0),h.forEach(function(u){Hr(d,u*r,Us(s),.2),n.balcony(-1,u*r,s+.4,23,6,fi),n.fin(-1,u*r,s,s+11,5.8,fi,1.4)}),d.done(),c.forEach(function(u,p){if(p===3||p===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var S=1;S<5;S++)n.balcony(-1,u*r,S*St+.6,12.6,5.4,p===2||p===4?fi:p>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:Gr,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:kr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),hd(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,p){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),p%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,p%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function tc(i){return-i/2+.212*i}function kh(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,d=i.S,m=o>a?1:-1,u=function(g){return de(Math.max(64,Math.round(g*d)),Math.round(h*d),function(b,M,v){b.fillStyle=l.fascia,b.fillRect(0,0,M,v);var E=l.fh*d;Qn(b,0,E,M,v-E-.7*d,l.glass||!0),b.fillStyle=l.frame||"#26282b";for(var y=0;y<=g;y+=l.mull)b.fillRect(y*d-d*.25,E,d*.5,v);b.fillRect(0,E+(v-E)*.24,M,d*.35),b.fillRect(0,v-.8*d,M,d),l.draw&&g>40&&l.draw(b,d,g,h)},1,1,!0)},p=new De;p.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(p.mesh(te("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:ge})));var S=new De,f=Math.abs(o-a);[e,n].forEach(function(g){S.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(S.mesh(te("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:ge}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function ov(i,t,e){var n=yr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,kr),f.rect(0,r,St,St*4,cn),a.forEach(function(g,b){for(var M=0;M<5;M++)o[b]?M&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:M*St+1,y1:M*St+11,md:M*St+4.6,two:1}):f.opening("d",g*r,M*St,{frame:"#f4f4f2",dark:2,w:7});o[b]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Vr(f,g*r,Us(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Hr(h,f*r,Us(s),.2),n.balcony(1,f*r,s+.4,23,6,fi),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,f*r,b*St+.6,12.4,5.4,l[g]?fi:b===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var d="t d p d t d p d t d p d t".split(" "),m=[];d.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,b=0;b<g;b++)m.push([f,b])});var u=m.length,p=r/u,S=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,kr),m.forEach(function(g,b){g[0]!=="d"&&f.rect(b*p,(b+1)*p,St,St*4,cn),g[0]==="p"&&f.rect(b*p,(b+1)*p,St*2,St*3,fi)}),m.forEach(function(g,b){for(var M=0;M<5;M++)f.opening("d",(b+.5)*p,M*St,{frame:"#f4f4f2",dark:2,w:7})})});return S.q(0,r,0,s,0),S.done(),m.forEach(function(f,g){for(var b=1;b<5;b++)n.balcony(-1,(g+.5)*p,b*St+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?fi:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(M){n.fin(-1,(g+M)*p,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:p,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:Gr,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:kr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:St,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),gv(n,f),hd(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var b=g%3?15:9;n.stack(f*r,-1,b/2+4,2.8,b,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function lv(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=yr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var d=c.H,m=d-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var p="#e6e3de",S="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function b(L,B,J){var W=B[1];L.opening(W==="v"?"v":"a",B[0]*h,J*St,{frame:p,dark:2,flip:W==="b"})}var M=c.side(1,c.zs,function(L){L.rect(0,h,0,d,cn),L.rect(.7144*h,.779*h,St,St*3,f),g.forEach(function(B){for(var J=0;J<4;J++)b(L,B,J)})});M.q(0,h,0,d,0),M.done();function v(L,B,J){for(var W=0;W<4;W++){for(var st=W*St+.6,ot=0;ot+1<B.length;ot++)c.balcony(L,(B[ot]+B[ot+1])/2*h,st,(B[ot+1]-B[ot])*h,5.4,W&&J[ot]?fi:"#f1efea",S,{open:1});[B[0],B[B.length-1]].forEach(function(C,X){var Q=C*h+(X?-.15:.15),q=L>0?Q-h/2:h/2-Q;en(c.rail(S),[q,st,L*n/2],[q,st,L*(n/2+5.4)],4.7)})}for(var G=1;G+1<B.length;G++)c.fin(L,B[G]*h,0,d,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,St,St*3+.6,5.6,f,1.3),c.fin(1,.7144*h,St,St*3,5.2,f,.8),c.fin(1,.779*h,St,St*3,5.2,f,.8);var E=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],y=[.292,.72],_=c.side(-1,c.zy,function(L){L.rect(0,h,0,d,cn),[[.2423,.295],[.7207,.772]].forEach(function(B){L.rect(B[0]*h,B[1]*h,0,d,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(B){L.stripes(B[0]*h,B[1]*h,0,d,u,"#443829",1.4)}),E.forEach(function(B){for(var J=0;J<4;J++)if(B[1]==="s"){var W=B[0]*h,st=J*St+1.6;L.rect(W-2.9,W+2.9,st,st+7.6,p),Qn(L.g,L.x(W-2.5),L.y(st+7.2),2.3*L.S,6.8*L.S,2),Qn(L.g,L.x(W+.2),L.y(st+7.2),2.3*L.S,6.8*L.S,2)}else b(L,B,J)}),y.forEach(function(B){Vr(L,B*h,Us(m,fi,cn,p))})},18);_.q(0,h,0,d,0),y.forEach(function(L){Hr(_,L*h,Us(m),.2),c.balcony(-1,L*h,m+.4,31,6.4,"#f1efea",S),c.fin(-1,L*h,m,m+13,6,fi,1.4)}),_.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,St*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:Gr,edge:"#2c2527",end0:.5,end1:.5,gables:y.map(function(L){return{sd:-1,x:c.sideU(-1,L),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:cn}})}),[-1,1].forEach(function(L){c.end(L,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(L){for(var B=0;B<L[1];B++)c.chimney(L[0]*h+(B-1)*1.2,11-B*6.4,3.3,3.5,5.4-(B===1?1.4:0),"#453430","#2d211e");L[1]>1&&c.chimney(L[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var x=de(Math.round(h*c.S),Math.round(l*c.S),function(L,B,J){var W={S:c.S,H:l,top:0,g:L,x:Bi.prototype.x,y:Bi.prototype.y,rect:Bi.prototype.rect,door:Bi.prototype.door};W.rect(0,h,0,l,"#857c74");function st(G,C){W.rect(G*h-C/2-.4,G*h+C/2+.4,5.6,13.4,p),Qn(L,W.x(G*h-C/2),W.y(13),C*c.S,7*c.S,2),W.rect(G*h-.2,G*h+.2,5.6,13.4,p)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(G){W.rect(G[0]*h,G[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(G){W.rect(G[0]*h,G[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(G){st(G,6)}),W.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var ot=1;ot<15;ot+=1.1)W.rect(.15*h,.192*h,ot,ot+.16,"#523d2c");W.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),W.rect(.199*h,.238*h,0,15.2,"#e6a22e"),W.rect(.715*h,.775*h,0,15.2,"#e6a22e"),W.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),W.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),W.door(.25*h,0,{portal:"#857c74",h:10,w:4}),W.door(.665*h,0,{portal:"#857c74",h:10,w:4}),W.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),R=new De;R.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(R.mesh(te("#ffffff",{map:x,side:ge}))),[[.206,23],[.712,35]].forEach(function(L){var B=h/2-L[0]*h,J=B-L[1]/2,W=B+L[1]/2,st=c.zy,ot=st-10.4,G=-l+15.2,C="#f4f2ee",X=function(q,ct,ut,dt,Rt,j,I,V){c.sol.box(q,ct,ut,dt,Math.min(Rt,j),Math.max(Rt,j),I,V)};X(J,W,G,G+1.3,ot,ot+1,C),X(J,W,G,G+1.3,st-.8,st,C),X(J,J+1,G,G+1.3,st,ot,C),X(W-1,W,G,G+1.3,st,ot,C);for(var Q=J+1.4;Q<W-1.4;Q+=1.5)X(Q,Q+.7,G+.3,G+.9,st-.8,ot+1,"#4a4440");X(J,J+1.1,-l,G,ot,ot+1.1,C),X(J-1,W+1,-l,-l+.7,st,ot-.6,"#c9c5bc","#d9d5cc")});var T=c.zs+e.wid-n,A=-l,F=24,Z=de(2048,Math.round(F*2048/h),function(L,B,J){var W=B/h,st=function(X){return J-X*W};L.fillStyle="#62564b",L.fillRect(0,0,B,J),L.fillStyle="#4b423a";for(var ot=0;ot<B;ot+=15*W)L.fillRect(ot,0,2,J);L.fillRect(0,st(18.6),B,2),Qn(L,0,st(13.4),B,12.6*W,3),L.fillStyle="#3f3833";for(var G=0;G<=26;G++)L.fillRect(G*B/26-2,st(13.4),G%4?4:16,13.4*W);L.fillRect(0,st(13.6),B,5),L.fillRect(0,st(10.6),B,3);function C(X,Q){L.fillStyle="#93693f",L.fillRect(X*B,st(13.4),(Q-X)*B,13.4*W),L.fillStyle="rgba(50,30,15,.35)";for(var q=0;q<13;q+=1)L.fillRect(X*B,st(q),(Q-X)*B,2)}L.fillStyle="#4b423a",L.fillRect(0,st(2.2),.81*B,2.2*W),C(.283,.362),[.2,.445].forEach(function(X){C(X-.021,X+.021),L.fillStyle="#2d2824",L.fillRect((X-.021)*B,st(13.4),.042*B,3*W),L.fillRect((X-.012)*B,st(10.4),.024*B,10.4*W),Qn(L,(X-.0095)*B,st(9.6),.019*B,9.2*W,3),L.fillStyle="#d7dadb",L.fillRect((X-.008)*B,st(6.2),3,3*W),L.font="700 "+2*W+"px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("\u21166",X*B,st(12))}),L.strokeStyle="#cfd3d4",L.lineWidth=3,L.strokeRect(.862*B,st(10),.093*B,10*W),L.fillStyle="#cfd3d4",[.893,.924].forEach(function(X){L.fillRect(X*B-1,st(13),3,13*W)}),L.fillStyle="#f4f4f2",L.font="700 "+4.6*W+"px Arial, sans-serif",L.textAlign="right",L.textBaseline="middle",L.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",B*.985,st(18.8))},1,1,!0),D=new De,U=de(1024,192,function(L,B,J){var W=J/F;L.fillStyle="#62564b",L.fillRect(0,0,B,J),Qn(L,0,J-13.4*W,B,12.6*W,3),L.fillStyle="#3f3833";for(var st=0;st<=8;st++)L.fillRect(st*B/8-4,J-13.4*W,8,J);L.fillRect(0,J-13.6*W,B,5)},1,1,!0);D.quad([-h/2,A,T],[h/2,A,T],[h/2,A+F,T],[-h/2,A+F,T],[0,0],[1,0],[1,1],[0,1]),c.add(D.mesh(te("#ffffff",{map:Z,roughness:.4,metalness:.1,side:ge})));var H=new De;[-1,1].forEach(function(L){H.quad([L*h/2,A,c.zs-1],[L*h/2,A,T],[L*h/2,A+F,T],[L*h/2,A+F,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(H.mesh(te("#ffffff",{map:U,roughness:.4,metalness:.1,side:ge}))),c.sol.quad([-h/2,A+F-4,c.zs],[h/2,A+F-4,c.zs],[h/2,A+F-4,T],[-h/2,A+F-4,T],"#5d534b"),c.sol.box(-h/2,h/2,A+F-4,A+F,T-1.4,T-.1,"#6b5f54"),[-1,1].forEach(function(L){c.sol.box(L*h/2-.7,L*h/2+.7,A+F-4,A+F,c.zs,T-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,A+F-1,A+F+8,T-14,T-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(L){c.sol.box(L[0],L[0]+14,A+F-4,A+F+1.5,c.zs+L[1],c.zs+L[1]+8,"#a7abad")});var k=new be(new Dn(37,14.4),te("#ffffff",{map:de(740,288,function(L,B,J){L.clearRect(0,0,B,J),L.font="italic 900 262px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.lineJoin="miter",L.lineWidth=14,L.fillStyle=L.strokeStyle="#8f1109";for(var W=18;W>0;W-=2)L.fillText("\u0410\u0422\u0411",B/2+W,J*.53+W*.5),L.strokeText("\u0410\u0422\u0411",B/2+W,J*.53+W*.5);L.fillStyle=L.strokeStyle="#ee2418",L.fillText("\u0410\u0422\u0411",B/2-4,J*.53),L.strokeText("\u0410\u0422\u0411",B/2-4,J*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return k.position.set(h/2-20,A+F+5,T+.5),k.userData.keep=1,c.add(k),[.2-.5,.445-.5].forEach(function(L){c.sol.box(L*h-5.4,L*h+5.4,A,A+.7,T,T+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(L*h-7,L*h+7,A+13.5,A+14.2,T,T+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,A,A+.6,T,T+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,A+13.5,A+14.2,T-34,T-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,A,A+13.4,T-32,T-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,A,A+10,T-30,T-25,"#2d2824"),c.done()}var cv={frame:"#f7f7f5",dark:4};function _n(i){return Object.assign({},cv,i)}function hv(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,d=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(p){p&&Qn(o,i.x(h+(u?.3:0)),i.y(p[1]),(d-h-(u?.6:0))*i.S,(p[1]-p[0])*i.S,4)})})}function uv(i,t,e){var n=16.4,r=yr(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d=17.4,m=30.4,u=3.8,p=a+16.4,S="#f1efea",f=-s/2,g=13.2,b=16.5,M=21,v="#434b55",E=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function y(C,X){for(var Q=0;Q<4;Q++)C.opening("e",X*s,Q*St+.3,_n({w:8.8,hh:10.6}))}function _(C,X){C.rect(X-(m-d)/2,X+(m-d)/2,0,p,cn);for(var Q=0;Q<5;Q++)C.opening("e",X,Q*St+(Q===4?1.4:.3),_n({w:7.6,hh:10.6}));C.rect(X+5.2,X+5.7,0,p-2,"#dcdad5")}var x=r.side(1,r.zs,function(C){C.rect(0,s,0,a,cn),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(Q){C.rect(Q[0]*s,Q[1]*s,St*3,a,h),C.rect(Q[0]*s,Q[1]*s,0,St-1,h)}),E.forEach(function(Q){var q=Q[1]*s;if(Q[0]==="r")for(var ct=1;ct<4;ct++)C.rect(q-6.6,q+6.6,ct*St,ct*St+12.2,ec)}),C.rect(.7705*s,.7785*s,St*2,a,"#e8c420"),E.forEach(function(Q){if(Q[0]==="c")return y(C,Q[1]);for(var q=0;q<4;q++)C.opening(Q[0]==="h"&&q?"h":"e",Q[1]*s,q*St,_n({w:Q[0]==="h"&&q?7.4:9.2}))});for(var X=0;X<4;X++)C.opening("h",d-4.4,X*St,_n({w:6.8,flip:1}));_(C,(d+m)/2)},17);x.q(m-.1,s,0,a,0),x.q(7,d+.1,0,a,0),x.q(d,m,0,p,u),E.forEach(function(C){var X=C[1]*s;C[0]==="c"&&(x.q(X-7,X+7,0,a-1.2,2.6),r.sol.box(X-s/2-7,X-s/2+7,0,a-1.25,r.zs,r.zs+2.55,cn))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(C){for(var X=1;X<4;X++)r.strip(1,C[0]*s,C[1]*s,X*St+.5,5.2,S)}),x.done();var R=-s/2+.373*s,T=-s/2+.562*s;kh(r,i,f-g,R,-13,-.05,r.zs-1,r.zs+b,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(C,X,Q){[[.27,5],[.58,5],[.83,5]].forEach(function(q){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(ct,ut){C.fillStyle=ct,C.fillRect((q[0]*Q+ut*4)*X,1.1*X,3.6*X,.7*X)})}),C.fillStyle="#e02a2e",C.font="900 "+2.7*X+"px Arial",C.textBaseline="middle",C.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*X,1.5*X),C.fillStyle="#e9ecee",[30,33.6].forEach(function(q){C.fillRect(q*X,4*X,.3*X,9*X)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(q){C.fillStyle=q[1],C.fillRect(q[0]*X,6*X,3*X,4*X)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+b-.4]],[[f-g+.4,r.zs+b-.4],[R,r.zs+b-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(C){en(r.rail("#2f3133"),[C[0][0],0,C[0][1]],[C[1][0],0,C[1][1]],4.7)});var A=f-g-.08,F=de(Math.round((l+b)*r.S),Math.round(13*r.S),function(C,X,Q){var q={S:r.S,g:C,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(dt){return(13-dt)*this.S}},ct=l/2;q.rect(0,l+b,0,13,"#43474d"),q.rect(0,l+b,12,13,"#2c2f34"),q.rect(ct-33,ct-17,0,10.6,"#30343a"),q.rect(ct-32,ct-17.8,0,10,"#1b1d20"),q.rect(ct-32,ct-17.8,7,10,"#3c4148");for(var ut=7.4;ut<10;ut+=.7)q.rect(ct-32,ct-17.8,ut,ut+.15,"#2c3036");[[ct-7,8,11.6,6.6],[ct-7,.8,7.6,6.6],[ct+19,7.4,11.6,5.4],[ct+33,7.4,11.4,5]].forEach(function(dt){q.rect(dt[0],dt[0]+dt[3],dt[1],dt[2],"#d9dcdc"),C.fillStyle="#5d6368",C.beginPath(),C.arc(q.x(dt[0]+dt[3]*.4),q.y((dt[1]+dt[2])/2),Math.min(dt[2]-dt[1],dt[3])*.36*q.S,0,7),C.fill()})},1,1,!0),Z=new De;Z.quad([A,-13,r.zy],[A,-13,r.zs+b],[A,0,r.zs+b],[A,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(Z.mesh(te("#ffffff",{map:F,side:ge}))),kh(r,i,R,T,-13,4.2,r.zs-1,r.zs+b+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(C,X,Q){C.strokeStyle="rgba(120,95,50,.35)",C.lineWidth=Math.max(1,.1*X);for(var q=0;q<Q;q+=4.4)C.beginPath(),C.moveTo(q*X,0),C.lineTo(q*X,6.4*X),C.stroke();C.beginPath(),C.moveTo(0,3.2*X),C.lineTo(Q*X,3.2*X),C.stroke(),C.fillStyle="#1b1d20",C.fillRect(6*X,1.6*X,15*X,3*X),C.fillRect(27*X,1.6*X,12.6*X,3*X),C.fillStyle="#fff",C.font="900 "+2.2*X+"px Arial",C.textAlign="center",C.textBaseline="middle",C.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*X,3.2*X),C.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*X,3.2*X,11.6*X),C.fillStyle="#e8d9b0";for(var ct=7;ct<10;ct+=.9)C.fillRect(1.2*X,ct*X,(Q-14)*X,.42*X);C.fillStyle="#efb51e",C.fillRect((Q-6.6)*X,7*X,5.4*X,9.6*X),C.fillStyle="#f7f3e6",C.fillRect((Q-6.2)*X,7.4*X,4.6*X,1.7*X)}});var D=r.zs+b,U=R-27;r.sol.slab([U,-2.6,D],[R,-2.6,D],[R,-4.2,D+9],[U,-4.2,D+9],.5,"#eadfc8");for(var H=U;H<R-.1;H+=1.8)r.sol.box(H,H+1.5,-5.4,-4.2,D+8.8,D+9,H%3.6<1.8?"#f3ead7":"#dccfb2");[U+.4,(U+R)/2,R-.6].forEach(function(C){r.sol.box(C-.3,C+.3,-13,-4.4,D+8.2,D+8.8,"#8a7a5e"),r.sol.box(C-1.3,C+1.3,-11,-5,D+8,D+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var k=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],L=[.232,.735],B={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},J=r.side(-1,r.zy,function(C){C.rect(0,s,0,a,cn),[[.424,.4975],[.5025,.572]].forEach(function(Q){C.rect(Q[0]*s,Q[1]*s,St*3,a,h),C.rect(Q[0]*s,Q[1]*s,0,St-1,h)}),L.forEach(function(Q){var q=Q*s;C.rect(q-25,q+25,St*3,a,h),C.rect(q-6,q+6,St*.95,a,ec),C.rect(q-8.6,q+8.6,0,St*.95,"#fbfbfa"),Vr(C,q,B)}),k.forEach(function(Q){var q=Q[1]*s;if(Q[0]==="c")return y(C,Q[1]);if(Q[0]==="t")cd(C,q,4),C.door(q,0,{portal:"#ffffff",w:6.4});else for(var ct=0;ct<4;ct++)C.opening(Q[0],q,ct*St,_n({w:Q[0]==="h"?7.4:9.6,flip:Q[2]}))});for(var X=0;X<4;X++)C.opening("h",s-d+4.4,X*St,_n({w:6.8}));_(C,s-(d+m)/2)},19);J.q(0,s-m+.1,0,a,0),J.q(s-d-.1,s-7,0,a,0),J.q(s-m,s-d,0,p,u),L.forEach(function(C){Hr(J,C*s,B,.2),r.strip(-1,C*s-11.3,C*s+11.3,o+.4,5.6,S),r.entrance(-1,C*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),k.forEach(function(C){var X=C[1]*s,Q=s/2-X;C[0]==="c"&&(J.q(X-7,X+7,0,a-1.2,2.6),r.sol.box(Q-7,Q+7,0,a-1.25,r.zy-2.55,r.zy,cn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(C){for(var X=1;X<4;X++)r.strip(-1,C[0]*s,C[1]*s,X*St+.5,5.2,S)}),J.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var W=de(Math.round(M*2*12),Math.round((a+4)*12),function(C,X,Q){var q={S:12,g:C,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(ct){return(a+4-ct)*this.S}};q.rect(0,M*2,0,a+4,cn),[-1,1].forEach(function(ct){for(var ut=0;ut<4;ut++)hv(q,M+ct*11.4,ut*St+.7,14,11.2,c)})},1,1,!0),st=new De;st.quad([f-.05,0,-M],[f-.05,0,M],[f-.05,a+4,M],[f-.05,a+4,-M],[0,0],[1,0],[1,1],[0,1]),r.add(st.mesh(te("#ffffff",{map:W,side:ge}))),r.sol.box(f,f+d,0,a+4,-M,M,cn,"#8d9092"),r.sol.box(f+d,f+m,0,p,r.zy-u+.05,r.zs+u-.05,cn,"#8d9092"),r.sol.box(f+d-.3,f+m+.3,p,p+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(C){var X=function(lt,_t){return[Math.min(C*lt,C*_t),Math.max(C*lt,C*_t)]},Q=X(M-.2,l/2-.05),q=X(M,l/2+4.6);r.sol.box(f+7,f+d+.2,0,a-1.4,Q[0],Q[1],cn);for(var ct=1;ct<4;ct++)r.sol.box(f-2.2,f+d,ct*St-1.2,ct*St,q[0],q[1],"#f4f3f0"),en(r.rail("#2f3133"),[f-2,ct*St,C*M],[f-2,ct*St,C*(l/2+4.4)],4.7),en(r.rail("#2f3133"),[f-2,ct*St,C*(l/2+4.4)],[f+d,ct*St,C*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+d,a-1.6,a+4.8,q[0],q[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+d,a+4.8,a+5.2,q[0]-.2,q[1]+.2,"#5b5f64");var ut=3.1,dt=18.3,Rt=St*3-1.4,j=a+15.3,I=f-3,V=function(lt,_t,xt,Ct,Lt,$,Se){var Nt=X(Lt,$);r.sol.box(lt,_t,xt,Ct,Nt[0],Nt[1],Se)};V(I,f,Rt,a+4,ut,ut+1.5,v),V(I,f,Rt,a+4,dt-1.5,dt,v),V(I,f,Rt,Rt+1.5,ut,dt,v),V(I,f+4,a+4,j,ut,ut+1.5,v),V(I,f+4,a+4,j,dt-1.5,dt,v),V(I,f+4,j-1.4,j,ut,dt,v),V(f-1.1,f-.1,a-.8,a+5,ut+1.4,dt-1.4,"#3d444d"),V(f-2.4,f-1.6,a+.2,j-1.4,(ut+dt)/2-.35,(ut+dt)/2+.35,v);for(var w=a-.4;w<j-1.8;w+=1.18)V(f-2.3,f-1.4,w,w+.42,ut+1.4,dt-1.4,"#4a525c");r.sol.bar([f-1.8,j-1.6,C*(C>0,dt-2)],[f+3.4,a+4.4,C*(dt-5)],.7,v),V(f+4,f+d,j-1.4,j,ut,ut+1.2,v),V(f+4,f+d,j-1.4,j,dt-1.2,dt,v);for(var z=f+1.2;z<f+d-.6;z+=1.5)V(z,z+.55,j-1,j-.35,ut+1,dt-1,"#4a525c");for(var K=a+5;K<j-1.6;K+=1.3)V(f+d-5.4,f+d,K,K+.45,dt-.9,dt-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,St+.3,St*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,St*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:Gr,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:L.map(function(C){return{sd:-1,x:r.sideU(-1,C),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,St*1.2,a+16),r.fire(1,-18,-8,[St*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var ot=n/(l/2),G=function(C,X,Q,q,ct){for(var ut=Math.round((X-C)/6.4),dt=0;dt<ut;dt++){var Rt=C+(X-C)*dt/ut+.12,j=C+(X-C)*(dt+1)/ut-.12,I=[Rt,a+n-ct*ot+1.9,Q*ct],V=[j,a+n-ct*ot+1.9,Q*ct],w=[j,a+n-q*ot+1.9,Q*q],z=[Rt,a+n-q*ot+1.9,Q*q];Q>0?r.sol.slab(I,V,w,z,.5,dt%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(z,w,V,I,.5,dt%2?"#2a3a56":"#263450","#c9ced2")}};return G(f+m+22,f+m+66,1,24,38),G(f+m+72,f+m+104,1,24,38),G(-s/2+.53*s,-s/2+.64*s,1,24,38),G(-s/2+.66*s,s/2-8,1,24,38),G(s*.024,s*.108,-1,15,33),G(-s*.104,-s*.026,-1,15,33),G(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(C){r.stack(C[0]*s,1,C[1],2.8,C[2],C[4],"#46322d","#2d211e"),C[3]&&r.stack(C[0]*s+4.4,1,C[1]-2,2.8,C[2]*.7,C[4]+.5,"#46322d","#2d211e"),r.stack(C[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function cd(i,t,e){for(var n=e-1;n>0;n--){var r=n*St;n===e-1?i.opening("t",t,0,_n({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,_n({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,_n({y0:r+1.2,y1:r+7}))}}function fv(i,t,e){var n=15,r=yr(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d="#f1efea",m;function u(v,E){for(var y=0;y<3;y++)v.opening("e",E*s,y*St+.3,_n({w:8.8,hh:10.6}))}var p=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],S=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(v){v.rect(0,s,0,a,cn),[[.437,.4975],[.5025,.563]].forEach(function(E){v.rect(E[0]*s,E[1]*s,St*2,a,h),v.rect(E[0]*s,E[1]*s,0,St-1,h)}),S.forEach(function(E){var y=E*s;v.rect(y-25,y+25,St*2,a,h),v.rect(y-6,y+6,St*.95,a,ec),v.rect(y-8.6,y+8.6,0,St*.95,"#fbfbfa"),Vr(v,y,f)}),p.forEach(function(E){var y=E[1]*s;if(E[0]==="c")return u(v,E[1]);if(E[0]==="t")cd(v,y,3),v.door(y,0,{portal:"#ffffff",w:6.4});else for(var _=0;_<3;_++)v.opening(E[0],y,_*St,_n({w:E[0]==="h"?7.4:9.6,flip:E[2]}))})},18);g.q(0,s,0,a,0),S.forEach(function(v){Hr(g,v*s,f,.2),r.strip(1,v*s-11.3,v*s+11.3,o+.4,5.6,d),r.entrance(1,v*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),p.forEach(function(v){var E=v[1]*s;v[0]==="c"&&(g.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(E-s/2-7,E-s/2+7,0,a-1.25,r.zs,r.zs+2.55,cn))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(1,v[0]*s,v[1]*s,E*St+.5,5.2,d)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var b=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],M=r.side(-1,r.zy,function(v){v.rect(0,s,0,a,cn),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(E){v.rect(E[0]*s,E[1]*s,St*2,a,h),v.rect(E[0]*s,E[1]*s,0,St-1,h)}),b.forEach(function(E){var y=E[1]*s;if(E[0]==="r")for(var _=1;_<3;_++)v.rect(y-6.6,y+6.6,_*St,_*St+12.2,ec)}),b.forEach(function(E){if(E[0]==="c")return u(v,E[1]);for(var y=0;y<3;y++)v.opening(E[0]==="h"&&y?"h":"e",E[1]*s,y*St,_n({w:E[0]==="h"&&y?7.4:9.2}))})});return M.q(0,s,0,a,0),b.forEach(function(v){var E=v[1]*s,y=s/2-E;v[0]==="c"&&(M.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(y-7,y+7,0,a-1.25,r.zy-2.55,r.zy,cn))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(-1,v[0]*s,v[1]*s,E*St+.5,5.2,d)}),M.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"}),r.roof({rh:n,ov:3.6,color:Gr,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:S.map(function(v){return{sd:1,x:r.sideU(1,v),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(v){r.stack(v[0]*s,-1,v[1],3,v[2],7,"#46322d","#2d211e"),v[3]&&r.stack(v[0]*s+4.4,-1,v[1]-3,3,v[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(v[0])-.245)>.1&&r.stack(v[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function dv(i,t,e){var n=yr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",d="#cb2418",m=14,u=r/m;function p(y,_){_.forEach(function(x){for(var R=1;R<3;R++)n.strip(y,x[0]*u+.3,x[1]*u-.3,R*St+.5,5.4,h);for(var T=Math.ceil(x[0]+.5);T<x[1];T++)n.fin(y,T*u,0,St*2+5.2,5.2,h,.8)})}var S={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(A){y.rect(A*u,(A+1)*u,St*2,s,l),y.rect(A*u,(A+1)*u,0,St-.8,l)}),[3,10].forEach(function(A){y.rect((A+.06)*u,(A+.94)*u,St,St*2-.9,d),y.rect((A+.06)*u,(A+.94)*u,St*2,s,d)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var x=0;x<3;x++){var R=S[_]||(_===3||_===10)&&x;y.opening(R?"h":"e",(_+.5)*u,x*St,_n({w:R?7.4:9.6,flip:_>6}))}y.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var T=1.2;T<11;T+=.9)y.rect(11.5*u-4.9,11.5*u+4.9,T,T+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(y){var _=y*u-r/2,x=n.zs+5.1;n.sol.bar([_,St*2+5,x],[_,s-1.1,x],.34,"#26282c"),n.sol.bar([_,s-1.3,x],[_,s-1.3,n.zs],.34,"#26282c")});var g=new De;en(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),en(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var b=g.mesh(zh("#ffffff"),!0);b.userData.keep=1,n.add(b),p(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var M=[3.5/14,10.5/14],v={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},E=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(T){y.rect(T*u,(T+1)*u,St*2,s,l)}),[6,7].forEach(function(T){y.rect(T*u,(T+1)*u,0,St-.8,l)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),M.forEach(function(T){var A=T*r;y.rect(A-24,A+24,St*2,s,l),Vr(y,A,v),y.rect(A-7.3,A+7.3,0,a,d),y.rect(A-2.9,A+2.9,St,a,c),y.opening("t",A,0,_n({w:4.4,y0:St*2-1.4,y1:St*2+9.6,md:St*2+2.6,two:1})),y.opening("t",A,0,_n({w:4.8,y0:St+.8,y1:St+7})),y.door(A,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var x={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],R=0;R<3;R++)y.opening(x?"h":"e",(_+.5)*u,R*St,_n({w:x?7.4:9.6,flip:_%2}))},19);return E.q(0,r,0,s,0),M.forEach(function(y){Hr(E,y*r,v,.2),n.strip(-1,y*r-11,y*r+11,a+.4,6,h),n.entrance(-1,y*r,0,{canopy:"#26292c",w:13,d:7})}),E.done(),p(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:Gr,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:M.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(y){n.end(y,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(y,-3.5,St*1.25,s+16),n.fire(y,-9,-1,[St*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(y){n.stack(y[0]*r,1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(y){n.stack(y[0]*r,-1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.done()}function pv(i,t,e){var n=yr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",d="#3f302b",m="#3b3e42",u="#2b2d30",p=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function S(y,_,x,R){y.stripes(_,x,R*St+.2,(R+1)*St-(R===2?0:.8),d,"#2f231f",1)}var f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,cn),[.206,.69].forEach(function(_){y.rect(_*r-6.4,_*r+6.4,0,St*2,l),y.rect(_*r-6.4,_*r+6.4,St*2,s,h)}),y.rect(.362*r,.513*r,0,St,"#5a5a5e"),y.rect(.362*r,.513*r,St,St*2,h),y.rect(.362*r,.513*r,St*2,s,l),y.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,x){y.rect(_*r-1.9,_*r+1.9,St,St*2,h),(x===1||x===2)&&y.rect(_*r-1.9,_*r+1.9,St*2,s,l)}),S(y,.031*r-6.4,.031*r-3.9,2),S(y,.4*r+3.9,.4*r+6.6,2),S(y,.475*r-6.6,.475*r-3.9,2),S(y,.93*r+3.9,.93*r+7.6,2),S(y,.93*r-7.4,.93*r-3.9,1),p.forEach(function(_,x){for(var R=0;R<3;R++)y.opening(_[0]==="e"||!R?"e":"h",_[1]*r,R*St,_n({w:_[0]==="e"?9.8:R?7.2:8.6,flip:x>6&&x%2}))})});f.q(0,r,0,s,0),f.done(),p.forEach(function(y){for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(1,y[1]*r-_,y[1]*r+_,x*St+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],b=[.26,.765],M={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,cn),y.rect(.442*r,.597*r,0,St-.6,d),y.rect(.505*r,.535*r,St*2,s,c),y.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),b.forEach(function(_){y.rect(_*r-22,_*r+22,0,s,c),Vr(y,_*r,M)}),g.forEach(function(_){if(_[0]==="n"){var x=_[1]*r,R=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;y.rect(x-6,x+6,St,St*2-.4,h),y.stripes(x-6,x+6,0,St-.8,d,"#2f231f",1)}_[0]==="e"&&y.rect(_[1]*r-5.2,_[1]*r+5.2,St*2-2,St*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var x=g[_[0]][1]*r,R=_[1]>0;S(y,R?x-6.4:x+3.9,R?x-3.9:x+6.4,2),S(y,R?x+3.9:x-6.4,R?x+6.4:x-3.9,1)}),g.forEach(function(_,x){var R=_[1]*r;if(_[0]==="t")y.opening("t",R,0,_n({w:5.4,y0:25.6,y1:33.6,md:31})),y.opening("t",R,0,_n({w:5.4,y0:20.2,y1:23.8})),y.opening("t",R,0,_n({w:5.4,y0:13.4,y1:18.8})),y.door(R,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var T=0;T<3;T++)y.opening(_[0]==="e"||!T?"e":"h",R,T*St,_n({w:_[0]==="e"?9.8:T?7.2:8.6,flip:x%2}))})},19);v.q(0,r,0,s,0),b.forEach(function(y){Hr(v,y*r,M,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,y*r+_-4,y*r+_+4,a+.4,3,m,u)}),n.entrance(-1,y*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(y){if(y[0]!=="t")for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(-1,y[1]*r-_,y[1]*r+_,x*St+.4,3,m,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(y){n.boards(-1,y[0],y[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:Gr,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(y){n.end(y,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:y<0?27:-14,pe:3.2}),n.fire(y,-13,17,[7,17.5,29.5],y<0?1:-1),n.cage(y,y<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var E=new be(new Dn(8.4,6),te("#ffffff",{map:de(224,160,function(y,_,x){y.fillStyle="#2b2e32",y.fillRect(0,0,_,x),y.fillStyle="#f7f7f5",y.fillRect(6,6,_-12,x-12),y.strokeStyle="#a02034",y.lineWidth=5,y.beginPath(),y.moveTo(24,62),y.lineTo(78,26),y.lineTo(200,26),y.lineTo(200,108),y.stroke(),y.fillStyle="#a02034",y.font="700 46px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("Smart",106,62),y.font="700 24px Arial, sans-serif",y.fillText("HOUSE",108,94),y.fillStyle="#26282b",y.font="700 25px Arial, sans-serif",y.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:ge}));return E.position.set(-r/2-.7,12,32),E.rotation.y=-Math.PI/2,E.userData.keep=1,n.add(E),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(y){n.stack(y[0]*r,1,y[1],y[4],y[2],y[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(y){n.stack(y*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var od={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},ld=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function ui(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,d=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,p=d+.2,S=d+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)Qn(i.g,i.x(p),i.y(f[g+1]-(g+2<f.length?.2:0)),(S-p)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);d+=u}}function mv(i,t,e){var n=yr(i,t,e,{floors:30/St,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,d="#f2efe8",m="#573628",u="#4c3025",p=n.zy,S=p+6.65,f=p-1.6,g=function(I){return r/2-I};function b(I,V,w,z,K,lt){lt&&I.stripes(V,w,z,K,od[lt][0],od[lt][1],1.74)}function M(I,V,w,z,K,lt,_t,xt){o.box(Math.min(g(I),g(V)),Math.max(g(I),g(V)),w,z,Math.min(K,lt),Math.max(K,lt),_t,xt)}var v=n.side(1,n.zs,function(I){I.rect(0,r,0,h,d);for(var V=0;V<s;V++){var w=(V+.5)*a;b(I,w-11.8,w+11.8,l,h,"br"),ui(I,w-9.5,w-.55,l+.6,l+11.6,2,l+8.9),ui(I,w+.55,w+9.5,l+.6,l+11.6,2,l+8.9),I.rect(w-.55,w+.55,l+.2,l+12,"#f7f7f5"),ui(I,w-9.5,w+9.5,.9,12,4,9.1),I.rect(V*a+1,V*a+1.55,0,c,"#d9d5ca")}},7);v.q(0,r,0,c+.6,0);for(var E=0;E<s;E++){var y=(E+.5)*a;v.t([y-11.8,c+.4],[y+11.8,c+.4],[y,36.3],.06)}var _=n.side(-1,p,function(I){I.rect(0,r,0,h,d),ld.forEach(function(V,w){var z=w*a,K=V.t==="open"||V.t==="half",lt=K?19:26.4,_t=z+27.6,xt=Math.min(z+32.5,r),Ct=V.wall||d,Lt;for(b(I,_t,xt,1.4,c+2,V.rec),ui(I,_t+.6,xt-.6,6,12.6,1,10.3),ui(I,_t+.6,xt-.6,21,27.8,1,25.3),I.rect(z+lt,xt,0,1.4,"#4b362c"),I.rect(z+2.6,z+lt,0,l,Ct),I.rect(z+2.6,z+lt,0,1.4,"#4b362c"),b(I,z+2.6,z+5.9,1.4,l,V.pil),(V.t!=="glass"||!V.sash)&&b(I,z+17,z+19,1.4,l,V.pil),I.rect(z+5.7,z+17.2,0,13.4,"#f6f6f4"),I.rect(z+6,z+17,13.1,l,"#e2dfd7"),V.gar&&I.rect(z+7.6,z+16.2,0,11.6,V.gar),Lt=.7;Lt<12.6;Lt+=.74)I.rect(z+(V.gar?7.6:6.2),z+(V.gar?16.2:16.7),Lt,Lt+.13,V.gar?"#3a2620":"#c9cdce");if(K?(I.rect(z+21.9,z+26.3,.9,11.4,"#f2efe8"),I.rect(z+22.3,z+25.9,.9,11,"#4a2d22"),I.rect(z+23,z+25.2,6.6,10.2,"#5f3d2e")):ui(I,z+20.9,z+24.9,6,12.6,1,10.3),V.up&&b(I,z+2.6,z+5.6,l,c,V.up),V.t==="open")b(I,z+5.6,z+8.6,l,c,"br"),ui(I,z+9.2,z+17,l+.8,28.2,3,25.2),b(I,z+17.6,z+21.6,l,c,"br"),ui(I,z+22.6,z+25,l+2,28.2,1,25.2);else if(V.t==="half")ui(I,z+7.6,z+16.2,16.4,28.2,2,25),b(I,z+18.6,z+22.8,l,c,"br"),ui(I,z+23.4,z+25.4,l+.8,27,1,24.4);else if(I.rect(z+5.6,z+25.6,l,c,Ct),V.sash?ui(I,z+6.5,z+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):ui(I,z+6.5,z+16.2,15.6,29.4,3,26.3,{lo:19.6}),I.rect(z+17.6,z+25.6,l,19.9,V.low),V.t==="siding")for(I.rect(z+17.6,z+25.6,19.9,c,u),Lt=20.8;Lt<c;Lt+=.95)I.rect(z+17.6,z+25.6,Lt,Lt+.12,"#38221a");else V.sash&&I.rect(z+17,z+18.7,19.9,c,u),ui(I,z+19,z+24.9,20.3,29.4,2,26.3)})},7);function x(I,V,w,z,K,lt,_t){_.T.quad([g(I),z,V],[g(I),z,w],[g(I),K,w],[g(I),K,V],_.uv(lt,z),_.uv(_t,z),_.uv(_t,K),_.uv(lt,K))}_.q(0,r,0,33.6,p-S);var R=new De,T="#3d3c3c",A="#f3f0ea";function F(I,V,w,z,K,lt,_t){[-1,1].forEach(function(xt){var Ct=[I+xt*V,K,w],Lt=[I,z,w],$=[I,z,lt],Se=[I+xt*V,K,_t],Nt=Math.hypot(V,z-K)/10;R.quad(Ct,Lt,$,Se,[0,0],[0,Nt],[Math.abs(w-lt)/10,Nt],[Math.abs(w-_t)/10,0]),o.skirt(Ct,Lt,$,Se,1.55,A),o.bar([Ct[0],Ct[1]+.02,w],[Lt[0],Lt[1]+.02,w],.55,T)})}ld.forEach(function(I,V){var w=V*a,z=I.t==="open"||I.t==="half",K=z?19:26.4,lt=I.t==="open"?0:I.t==="half"?18.6:25.6,_t=I.wall||d;if(_.q(w+2.6,w+K,0,l,0),_.q(w+2.6,w+5.6,l,c+.6,0),x(w+2.6,S,p,0,c+.6,w+2.7,w+5.4),z?x(w+K,S,p,0,l,w+17.2,w+18.8):(o.quad([g(w+K),0,S],[g(w+K),0,p],[g(w+K),l,p],[g(w+K),l,S],I.side),M(w+K-.1,w+K+.22,.9,11.2,S+-1.2,p+1.2,"#24262b")),M(w+5.6,w+25.6,l-.7,l,f,S,"#e6e2d9"),lt&&(_.q(w+5.6,w+lt,l,c+.4,1.6),o.quad([g(w+5.6),l,p],[g(w+5.6),l,f],[g(w+5.6),c,f],[g(w+5.6),c,p],_t),I.t==="half"?o.quad([g(w+lt),l,S],[g(w+lt),l,f],[g(w+lt),c,f],[g(w+lt),c,S],d):x(w+lt,S,f,l,c+.4,w+(I.t==="siding"?17.8:18.9),w+25.4)),z){var xt=I.t==="open"?15.4:18.6;M(w+xt,w+25.6,l,19.8,f,f+.8,d),M(w+24.8,w+25.6,l,19.8,f,S,d),I.t==="open"&&(M(w+5.6,w+xt,l,l+1.1,f,f+.8,d),[16.4,17.4,18.4,19.4].forEach(function($){M(w+5.6,w+xt,$,$+.5,f+.1,f+.4,"#3d2a22"),M(w+5.6,w+5.9,$,$+.5,f,S,"#3d2a22")}),[5.7,9,12.2,15].forEach(function($){M(w+$,w+$+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}M(w+4.7,w+26.5,30.1,31.2,f-1,f,m),M(w+25.6,w+26.5,30.1,31.2,f,S,m),z&&M(w+5.6,w+25.6,30.4,31,f,S,"#4a3125"),[4.7,25.6].forEach(function($){M(w+$,w+$+.9,13.3,31.2,f-1,f-.1,m)}),M(w+25.6,w+26.5,13.3,14.2,f-1,f+4.6,m);var Ct=g(w+12),Lt=f-3.1;F(Ct,11.6,Lt,37,32,-18.8,-29),o.tri([Ct-11,31,f+.5],[Ct+11,31,f+.5],[Ct,36,f+.5],"#efebe1"),[-1,1].forEach(function($){o.box(Math.min(Ct+$*11.6,Ct+$*7.4),Math.max(Ct+$*11.6,Ct+$*7.4),31,31.9,Lt,f+.5,A)}),M(w+K,Math.min(w+33,r),0,.55,S,p,"#bcb6aa","#cbc5b9"),I.sash&&M(w+26.4,w+32.9,13.5,14.2,p-.5,p+.3,m),z?M(w+19.4,w+27.2,0,.9,S,S-4.4,"#b7b3aa","#c6c2b8"):(M(w+26.4,w+31.4,0,.9,S,p+.4,"#8d8a84","#bdb9b0"),M(w+26.4,w+30,0,.45,p+.4,p-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function($){o.bar([g(w+31.2),$+.9,S-1],[g(w+31.2),$+.9,p+.6],.3,"#2c2c2e")}))}),_.done(),v.done();for(var Z=0;Z<s;Z++)(function(I){var V=n.zs,w=V+6,z="#38302b",K,lt;for(o.box(I-11.8,I+11.8,l-1.7,l,V,w,"#f4f1ea"),o.box(I-12,I+12,l-2.6,l-1.7,w-.7,w+.2,m),K=-1;K<2;K+=2)o.box(I+K*11.6-.4,I+K*11.6+.4,l-2.6,l-1.7,V,w,m),o.box(I+K*11.6-.5,I+K*11.6+.5,l-2.6,c+.9,w-.7,w+.3,m),o.box(I+K*11.6-.35,I+K*11.6+.35,29,30,V,w,m),o.box(I+K*11.6-.35,I+K*11.6+.35,l+4.3,l+5,V,w,"#6b4433");o.box(I-11.6,I+11.6,29,30.1,w-.6,w+.2,m),o.box(I-11.6,I+11.6,l+4.3,l+5,w-.5,w+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(_t){o.bar([I-11.6,l+_t,w-.2],[I+11.6,l+_t,w-.2],.16,z),[-1,1].forEach(function(xt){o.bar([I+xt*11.6,l+_t,V],[I+xt*11.6,l+_t,w],.16,z)})}),[-7,-2.4,2.4,7].forEach(function(_t){o.box(I+_t-.18,I+_t+.18,l,l+4.4,w-.4,w,z)}),F(I,13.1,w+1.6,37,31.7,4.6,31.4)})(-r/2+(Z+.5)*a);var D=-r/2-2.2,U=r/2+2.2,H=40.4,k=-12,L=8.2/16.4,B=9.1/45.6;function J(I,V,w,z,K){var lt=H-Math.abs(w-k)*(z>0?B:L),_t=[I,lt,w],xt=[V,lt,w],Ct=[V,H,k],Lt=[I,H,k],$=Math.hypot(H-lt,k-w)/10;R.quad(_t,xt,Ct,Lt,[I/10,0],[V/10,0],[V/10,$],[I/10,$]),K&&(o.skirt(_t,xt,Ct,Lt,1.2,A),o.box(I,V,lt-1.4,lt-.3,Math.min(w,w+z*.8),Math.max(w,w+z*.8),"#eceae4"))}J(D,U,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,S,"#f3f0ea");for(var W=0;W<=s;W++){var st=W?-r/2+(W-.5)*a+13:D,ot=W<s?-r/2+(W+.5)*a-13:U;J(st,ot,33.6,1,1),o.box(st,ot,30.6,31,n.zs,33.6,"#f3f0ea"),W<s&&J(ot,ot+26,n.zs-.3,1)}n.add(R.mesh(te("#4a4a4e",{map:i.roofTex("tile"),side:ge}))),[-1,1].forEach(function(I){for(var V=I*r/2,w=[[0,S],[0,n.zs],[31,n.zs],[H-1,k],[33.4,S]],z=1;z<4;z++)o.tri([V,w[0][0],w[0][1]],[V,w[z][0],w[z][1]],[V,w[z+1][0],w[z+1][1]],"#f1eee7")});function G(I,V,w,z,K,lt,_t){_t=_t||1.4,o.box(I-_t,I+_t,z,K,V,w,"#f1eee6"),o.box(I-_t-.45,I+_t+.45,K,K+.5,V-.45,w+.45,"#4b4441");for(var xt=0;xt<lt;xt++){var Ct=V+(w-V)*(xt+.5)/lt,Lt=Math.min(.5,(w-V)/lt*.32);[-1,1].forEach(function($){o.quad([I+$*(_t+.05),K-2.3,Ct-Lt],[I+$*(_t+.05),K-2.3,Ct+Lt],[I+$*(_t+.05),K-.6,Ct+Lt],[I+$*(_t+.05),K-.6,Ct-Lt],"#3b3735")})}}for(var C=0;C<s;C++){var X=-r/2+C*a+(C?.3:1.9);G(X,-11.8,2.2,34,51,7),G(X,6.6,11,32,50.6,3),G(X,21.6,25.2,30,43.4,1),G(-r/2+(C+1)*a-17.6,-9.6,-6.2,34,51.2,1)}G(r/2-1.9,21.6,25.2,30,43.4,1);for(var Q=0;Q<s;Q++){var q=Q*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(I){var V=L,w=-21,z=-17.4,K=function(lt){return 32.2+(lt+28.4)*V+.35};o.quad([g(q+I[0]),K(w),w],[g(q+I[0]+I[1]),K(w),w],[g(q+I[0]+I[1]),K(z),z],[g(q+I[0]),K(z),z],"#a9bcc6")})}for(var ct=n.zs+31,ut=new De,dt=0;dt<=s;dt++)en(ut,[-r/2+dt*a,0,n.zs+5],[-r/2+dt*a,0,ct],4.8);en(ut,[-r/2,0,ct],[r/2,0,ct],4.8);var Rt=ut.mesh(zh("#ffffff"),!0);Rt.userData.keep=1,n.add(Rt),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function j(I,V){o.box(I-.2,I+.2,.6,10.6,V-.2,V+.2,"#8a8780");for(var w=4.6,z=[[I-w,9,V-w],[I+w,9,V-w],[I+w,9,V+w],[I-w,9,V+w]],K=0;K<4;K++)o.tri(z[K],z[(K+1)%4],[I,11.4,V],"#f8f6f1");o.box(I-1.8,I+1.8,3,3.3,V-1.8,V+1.8,"#b98f62")}return j(-r/2+5.5*a-3,n.zs+20),j(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),j(-r/2+2.5*a,n.zs+20),n.done()}function gv(i,t){var e=i.L,n=i.W,r=de(96,128,function(d,m,u){var p=jn(17);d.fillStyle="#77726c",d.fillRect(0,0,m,u);for(var S=0;S<150;S++)d.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][S%5],d.beginPath(),d.ellipse(p()*m,p()*u,5+p()*6,3.5+p()*4,p()*3,0,7),d.fill()},1,1),s=new De,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(d){s.quad([d[0][0],0,d[0][1]],[d[1][0],0,d[1][1]],[d[1][0],h,d[1][1]],[d[0][0],h,d[0][1]],[0,0],[d[2],0],[d[2],1],[0,1])}),i.add(s.mesh(te("#ffffff",{map:r,side:ge}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function hd(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function ud(i,t){var e={b31:uv,b33:dv,b35:pv,b37:fv,b21:mv,b41:lv,b43:av,b45:ov};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function fd(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),d=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=d;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],d=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(d){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/d,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/d;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function dd(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(d){var m=new ci;d.o.forEach(function(E,y){y?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),d.h.forEach(function(E){var y=new ji;E.forEach(function(_,x){x?y.lineTo(_[0],_[1]):y.moveTo(_[0],_[1])}),m.holes.push(y)});var u=null;d.z&&(u={},d.o.forEach(function(E,y){u[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=d.z[y]}),(d.zh||[]).forEach(function(E,y){E.forEach(function(_,x){u[Math.round(d.h[y][x][0]*10)+","+Math.round(d.h[y][x][1]*10)]=_})}));for(var p=new fr(m),S=p.attributes.position,f=p.index.array,g=0;g<f.length;g++){var b=g-g%3+2-g%3,M=S.getX(f[b]),v=S.getY(f[b]);r.push(i.vx(M),(u&&u[Math.round(M*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((M-i.cx)*a,-(v-i.cy)*a):s.push(M*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Ke;c.setAttribute("position",new ce(r,3)),c.setAttribute("normal",new ce(o,3)),c.setAttribute("uv",new ce(s,2));var h=new be(c,te("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new fe("#ffffff")},i.register(n.id,h))}})}function pd(i,t){(t.lines.dis||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new ce([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ce([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new be(a,te("#74bcae",{side:ge}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new ce([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ce([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new be(a,te("#46b7ab",{side:ge}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||te("#ffffff",{map:de(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new be(new Dn(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||te("#ffffff",{map:de(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new be(new Dn(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var p=u[2]-u[0],S=u[3]-u[1],f=Math.hypot(p,S)||1,g=-S/f*a/2,b=p/f*a/2,M=i.gy(u[0],u[1])+o,v=i.gy(u[2],u[3])+o,E=[i.vx(u[0]+g),M,i.vz(u[1]+b)],y=[i.vx(u[2]+g),v,i.vz(u[3]+b)],_=[i.vx(u[2]-g),v,i.vz(u[3]-b)],x=[i.vx(u[0]-g),M,i.vz(u[1]-b)];[E,y,_,E,_,x].forEach(function(R){c.push(R[0],R[1],R[2]),h.push(0,1,0)})});var d=new Ke;d.setAttribute("position",new ce(c,3)),d.setAttribute("normal",new ce(h,3));var m=new be(d,te(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function md(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,d,m,u,p){for(var S=[],f=[],g=[],b=[],M=0;M<l;M++){var v=[[M,h],[M,d],[M+1,d],[M,h],[M+1,d],[M+1,h]].map(function(_){var x=_[0]/l,R=e.a[0]+a*s*x-o*_[1],T=e.a[1]+o*s*x+a*_[1];return[i.vx(R),i.gy(R,T)+p,i.vz(T),1-x*x*(3-2*x),R*u,T*u]});v.forEach(function(_){S.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),b.push(0,1,0)})}var E=new Ke;E.setAttribute("position",new ce(S,3)),E.setAttribute("normal",new ce(b,3)),E.setAttribute("color",new ce(f,4)),E.setAttribute("uv",new ce(g,2));var y=new be(E,te("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:ge}));y.receiveShadow=!0,i.scene.add(y)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function gd(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new Oe,r={},s=new De,a=de(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var d=0;d<64;d+=10)h.fillRect(0,d,64,3);h.fillRect(0,0,4,64)},1,1),o=new De;t.fences.forEach(function(h){if(h[4]==="stone"){var d=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),p=i.vz(h[3]),S=Math.hypot(u-d,p-m),f=Math.max(1,Math.round(S/10.5)),g=i.gy(h[0],h[1]),b=-(p-m)/S*.7,M=(u-d)/S*.7,v=function(Rt,j,I,V){n.slab([d+b*I,Rt+j,m+M*I],[u+b*I,Rt+j,p+M*I],[u-b*I,Rt+j,p-M*I],[d-b*I,Rt+j,m-M*I],j,V)};v(g-1,11.6,1,"#918a80");for(var E=0;E<6;E++)v(g+1.1+E*1.6,.22,1.08,"#766f66");v(g+10.6,.6,1.5,"#6f6961");for(var y=0;y<=f;y++){var _=d+(u-d)*y/f,x=m+(p-m)*y/f;n.box(_-1.15,_+1.15,g-1,g+12,x-1.15,x+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,x-1.7,x+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var R=Math.hypot(h[2]-h[0],h[3]-h[1]),T=h[4]==="gate"?1:Math.max(1,Math.round(R/17)),A=-(h[3]-h[1])/R*.6,F=(h[2]-h[0])/R*.6,Z=function(Rt,j,I){var V=h[0]+(h[2]-h[0])*Rt,w=h[1]+(h[3]-h[1])*Rt;return[i.vx(V+A*j),i.gy(V,w)+I,i.vz(w+F*j)]},D=function(Rt,j,I,V,w,z,K){n.slab(Z(Rt,w,I),Z(j,w,I),Z(j,-w,I),Z(Rt,-w,I),V,z,K)},U=0;U<T;U++){var H=U/T,k=(U+1)/T;h[4]==="gate"?(D(H,k,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(Rt){D(H,k,Rt,.14,.52,"#4d2f20")})):(D(H,k,6.4,7.4,1,"#e8dfcd","#dcc598"),D(H,k,6.9,.5,1.45,"#eee7d9"),D(H,k,3.2,.12,1.03,"#c2a97b"))}for(var L=0;L<=T;L++){var B=Z(L/T,0,0),J=1.25;n.box(B[0]-J,B[0]+J,B[1]-1,B[1]+8,B[2]-J,B[2]+J,"#dac294"),n.box(B[0]-J-.4,B[0]+J+.4,B[1]+8,B[1]+8.5,B[2]-J-.4,B[2]+J+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(Rt){var j=J+.2;n.tri([B[0]+Rt[0]*j,B[1]+8.5,B[2]+Rt[1]*j],[B[0]+Rt[2]*j,B[1]+8.5,B[2]+Rt[3]*j],[B[0],B[1]+9.5,B[2]],"#e3dac9")})}return}for(var W=e[h[4]],st=Math.hypot(h[2]-h[0],h[3]-h[1]),ot=Math.max(1,Math.ceil(st/(h[4]==="mesh"?11.4:16))),G=[],C=0;C<=ot;C++){var X=h[0]+(h[2]-h[0])*C/ot,Q=h[1]+(h[3]-h[1])*C/ot;G.push([i.vx(X),i.gy(X,Q),i.vz(Q)])}for(var q=0;q<ot;q++){var ct=G[q],ut=G[q+1];h[4]==="slat"?o.quad(ct,ut,[ut[0],ut[1]+W[0],ut[2]],[ct[0],ct[1]+W[0],ct[2]],[0,0],[1,0],[1,1],[0,1]):en(h[4]==="mesh"?s:r[W[1]]=r[W[1]]||new De,ct,ut,W[0]);var dt=h[4]==="mesh"?.5:.35;n.box(ct[0]-dt,ct[0]+dt,ct[1],ct[1]+W[0]+.5,ct[2]-dt,ct[2]+dt,W[1]),h[4]==="mesh"&&q===ot-1&&n.box(ut[0]-dt,ut[0]+dt,ut[1],ut[1]+W[0]+.5,ut[2]-dt,ut[2]+dt,W[1])}});var l=de(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var d=2;d<128;d+=9.14)h.fillRect(d,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(te("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:ge,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var d=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,p=i.gy(h[0],h[1]),S=[i.vx(h[0]),p+.3,i.vz(h[1])],f=[S[0]+Math.cos(u)*(m-.8),p+.3,S[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,d)}),en(r[d]=r[d]||new De,S,f,6.6),n.bar([S[0],p+6.9,S[2]],[f[0],p+6.9,f[2]],.45,d),n.bar([S[0],p+.5,S[2]],[f[0],p+.5,f[2]],.45,d),n.bar([f[0],p+.3,f[2]],[f[0],p+7,f[2]],.45,d)}),i.put(o.mesh(te("#ffffff",{map:a,side:ge}))),Object.keys(r).forEach(function(h){var d=r[h].mesh(Ns(h),!1);d.receiveShadow=!1,i.put(d)}),i.put(n.mesh())}function _d(i,t){var e=new Oe,n=jn(9),r=de(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new De;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,d=a[4]/2,m=0;m<l;m++){var u=m*o/l,p=(m+1)*o/l,S=a[5]*(.94+n()*.12),f=function(x,R){var T=a[0]+c*x-h*R,A=a[1]+h*x+c*R;return[i.vx(T),i.gy(a[0]+c*x,a[1]+h*x),i.vz(A)]},g=f(u,-d),b=f(p,-d),M=f(p,d),v=f(u,d),E=function(x){return[x[0],x[1]+S,x[2]]},y=(p-u)/7,_=S/7;s.quad(v,M,E(M),E(v),[0,0],[y,0],[y,_],[0,_]),s.quad(b,g,E(g),E(b),[0,0],[y,0],[y,_],[0,_]),s.quad(E(v),E(M),E(b),E(g),[0,0],[y,0],[y,d/3.5],[0,d/3.5]),s.quad(g,v,E(v),E(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(M,b,E(b),E(M),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(te("#ffffff",{map:r,side:ge})))}function vd(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new Pt(c[0],c[1])}),r=new Ma(n,7),s=new fn(r,te("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new Qe,o=new fe,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function xd(i,t){for(var e=t.gap33,n=yn(i,e,e.z),r=new Oe,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,d=function(k,L){return[c-h*Math.cos(k),2.6+(l-2.6)*Math.sin(k),L]},m=jn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var p=0;p<8;p++)r.bar(d(p*Math.PI/8,u),d((p+1)*Math.PI/8,u),.35,s)}for(var S=0;S<=8;S+=1){var f=d(S*Math.PI/8,-19),g=d(S*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var b=0;b<74;b++)for(var M=m()*m()*1.9+(b%3?0:1.1),v=-19.4+m()*16.8,E=d(M,v),y=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][b%3],x=E[1]+.35,R=y*.9,T=0;T<6;T++){var A=T/6*6.2832+b,F=(T+1)/6*6.2832+b;r.tri([E[0],x+.9,v],[E[0]+R*Math.cos(A),x-.2,v+R*Math.sin(A)],[E[0]+R*Math.cos(F),x-.2,v+R*Math.sin(F)],_),r.tri([E[0],x-.9,v],[E[0]+R*Math.cos(A),x-.2,v+R*Math.sin(A)],[E[0]+R*Math.cos(F),x-.2,v+R*Math.sin(F)],_)}hn(i,n,r.mesh());var Z=de(320,160,function(k){k.clearRect(0,0,320,160);for(var L=0;L<26;L++)for(var B=8+L*12+m()*8,J=160,W=10+Math.floor(m()*26),st=0;st<W;st++)k.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(L+st)%4],k.beginPath(),k.arc(B,J,2.4+m()*2.8,0,7),k.fill(),B+=(m()-.5)*8,J-=3.4+m()*2},1,1,!0),D=new De,U=-e.w/2+.35;D.quad([U,.5,34],[U,.5,-6],[U,15,-6],[U,15,34],[0,0],[1,0],[1,1],[0,1]);var H=D.mesh(te("#ffffff",{map:Z,transparent:!0,alphaTest:.4,side:ge}),!1);hn(i,n,H)}function yd(i,t){var e=new Oe,n=new De,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],d=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),p=Math.max(6,Math.round((h-d)/.72)),S=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],b=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,M=c-(m==="t"?b:0);function v(G,C,X){return[i.vx(o[0]+S*G-f*C),X,i.vz(o[1]+f*G+S*C)]}function E(G){return h+(d-h)*G/u+.7}for(var y=0;y<p;y++){var _=u*y/p,x=u*(y+1)/p,R=E(_),T=E(x);e.quad(v(_,-M,R),v(x,-M,R),v(x,M,R),v(_,M,R),g[0]),e.quad(v(x,-M,R),v(x,-M,T-.1),v(x,M,T-.1),v(x,M,R),g[1])}if(m==="r"){var A=jn(77),F=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],Z=Math.round(u/1.9);[-1,1].forEach(function(G){for(var C=0;C<Z;C++){var X=u*C/Z,Q=u*(C+1)/Z,q=E(X)+1.5+A()*.35,ct=E(Q)+1.5+A()*.35,ut=G*M,dt=G*(M+b),Rt=F[Math.floor(A()*6)],j=F[Math.floor(A()*6)],I=F[Math.floor(A()*6)],V=(q+E(X)-1)/2;e.quad(v(X,ut,q),v(Q,ut,ct),v(Q,dt,ct),v(X,dt,q),I),[[ut,Rt,j],[dt,j,Rt]].forEach(function(w){e.quad(v(X,w[0],V),v(Q,w[0],V+ct-q),v(Q,w[0],ct),v(X,w[0],q),w[1]),e.quad(v(X,w[0],q-7),v(Q,w[0],ct-7),v(Q,w[0],V+ct-q),v(X,w[0],V),w[2])}),C===Z-1&&e.quad(v(Q,ut,ct-6),v(Q,dt,ct-6),v(Q,dt,ct),v(Q,ut,ct),j),C||e.quad(v(X,ut,q-6),v(X,dt,q-6),v(X,dt,q),v(X,ut,q),Rt)}});var D=h+.5;[-1,1].forEach(function(G){var C=v(-1.2,G*(M+.8),0);e.box(C[0]-1.25,C[0]+1.25,D-1,D+11,C[2]-1.25,C[2]+1.25,"#5d6166","#777b80")});var U=v(-1.2,-M+.5,D+.5),H=v(-1.2,M-.5,D+.5);en(n,U,H,8.4),[0,8.6].forEach(function(G){e.bar([U[0],U[1]+G,U[2]],[H[0],H[1]+G,H[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(G){var C=G*M,X=G*(M+b),Q=m==="t"?1:m==="w"?.1:1.4,q=v(-.6,C,h+.7+Q),ct=v(u+.4,C,d+.7+Q),ut=v(u+.4,X,d+.7+Q),dt=v(-.6,X,h+.7+Q),Rt=m==="t"?"#efe9db":"#efeeea";e.quad(q,ct,ut,dt,Rt),[[q,ct],[dt,ut]].forEach(function(j){e.quad([j[0][0],j[0][1]-5,j[0][2]],[j[1][0],j[1][1]-5,j[1][2]],j[1],j[0],Rt)}),e.quad([ct[0],ct[1]-5,ct[2]],[ut[0],ut[1]-5,ut[2]],ut,ct,Rt)});function k(G,C){var X=v(0,G,h+5.5),Q=v(u,G,d+5.5);e.bar(X,Q,.5,r),C&&e.bar([X[0],X[1]-2.2,X[2]],[Q[0],Q[1]-2.2,Q[2]],.3,r);for(var q=0;q<=5;q++){var ct=v(u*q/5,G,0),ut=E(u*q/5)-.6;e.box(ct[0]-.25,ct[0]+.25,ut,ut+5.4,ct[2]-.25,ct[2]+.25,r)}}if(m==="t"){k(0,0);var L=u+2.4,B=d+.5;[1.5,2.7,3.9,5].forEach(function(G){e.bar(v(L,-c+.6,B+G),v(L,c-.6,B+G),G>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(G){var C=v(L,G,0);e.box(C[0]-.28,C[0]+.28,B,B+5.2,C[2]-.28,C[2]+.28,r)})}else k(-c+.5,1),k(c-.5,1);if(m==="w"){var J="#1f5a40",W=h+.7,st=v(-1.6,-c-.4,W),ot=v(-1.6,c+.4,W);[st,ot].forEach(function(G){e.box(G[0]-.4,G[0]+.4,W-1,W+10.4,G[2]-.4,G[2]+.4,J)}),e.bar([st[0],W+10,st[2]],[ot[0],W+10,ot[2]],.7,J),e.bar([st[0],W+5,st[2]],[ot[0],W+5,ot[2]],.35,J),en(n,[st[0],W+.4,st[2]],[ot[0],W+.4,ot[2]],9.2)}});var s=n.mesh(Ns("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],d=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,p){var S=h[(p+1)%4];e.quad(m(u),m(S),d(S),d(u),"#a8a196")}),e.quad(d(h[0]),d(h[1]),d(h[2]),d(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),d=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,p=0;p<m;p++)e.bar([l+h*p*u,o+4.4,c+d*p*u],[l+h*(p+1)*u,o+4.4,c+d*(p+1)*u],.7,p%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+d*a[3]),o+4.2,c+d*a[3]-.7,c+d*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function Md(i,t){(t.chargers||[]).forEach(function(o){var l=yn(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new Oe,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(d,m){c.box(.9,1.5,d-.25,d+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,d-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),hn(i,l,c.mesh())});var e=new Qe,n=xr([new qi(.35,.5,30,6).translate(0,15,0),new Ln(6,.5,.6).translate(0,30,2.4).rotateY(0),new Ln(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new fn(n,te("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=xr([new Ln(8,.5,2.2).translate(0,2.1,0),new Ln(8,2,.4).translate(0,3.4,-1.1),new Ln(.6,2,2).translate(-3,1,0),new Ln(.6,2,2).translate(3,1,0)]),a=new fn(s,te("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function bd(i,t){(t.stops||[]).forEach(function(e,n){var r=yn(i,{c:e,ang:e[2]},0),s=new Oe,a=new De;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(te("#a9cbd8",{transparent:!0,opacity:.42,side:ge,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),hn(i,r,s.mesh(),n?null:"bus-stop")})}function Sd(i,t){(t.buses||[]).forEach(function(e){var n=yn(i,{c:e,ang:e[2]},0),r=new Oe,s=25,a=5.6,o=de(512,128,function(c,h,d){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,d),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,d-12,h,12)},1,1,!0),l=new De;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var d=0;d<10;d++){var m=d/10*6.2832,u=(d+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(te("#ffffff",{map:o,side:ge})))})}function yn(i,t,e){var n=new Qe;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function hn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Ed(i,t){var e=new Oe,n=new De,r=de(512,256,function(U,H,k){var L=H/22,B=function(W){return k-W*k/13},J=function(W,st,ot,G,C){U.fillStyle=C,U.fillRect(W*L,B(G),(st-W)*L,(G-ot)*k/13)};J(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(W){var st=W[0];if(W[1]){J(st,st+4.4,0,3,"#50362c");for(var ot=.6;ot<3;ot+=.75)J(st,st+4.4,ot,ot+.12,"#382520")}J(st,st+4.4,2.9,11,"#8a5538"),[[st+.45,st+2.05],[st+2.35,st+3.95]].forEach(function(G){var C=U.createLinearGradient(0,B(10.6),0,B(3.3));C.addColorStop(0,"#9fb2bd"),C.addColorStop(.5,"#647783"),C.addColorStop(1,"#3f4e58"),U.fillStyle=C,U.fillRect(G[0]*L,B(10.6),(G[1]-G[0])*L,(10.6-3.3)*k/13)})})},1,1),s=new De;function a(U,H){var k=Math.cos(U.ang),L=Math.sin(U.ang);return function(B,J,W){return[i.vx(U.c[0]+k*B-L*W),H+J,i.vz(U.c[1]+L*B+k*W)]}}function o(U,H,k){var L=k[4],B=L?k[2]:k[0],J=L?k[3]:k[1],W=L?k[0]:k[2],st=L?k[1]:k[3],ot=3,G=(st-W)/2+ot,C=(W+st)/2,X=Math.min(G*.47,13),Q=function(I,V,w){return L?U(w,V,I):U(I,V,w)},q=B-ot,ct=J+ot,ut=k[5]?q:q+G,dt=k[6]?ct:ct-G,Rt=Math.hypot(G,X)/10;ut>dt&&(ut=dt=(ut+dt)/2);var j=H+X;return[-1,1].forEach(function(I){var V=C+I*G;n.quad(Q(q,H,V),Q(ct,H,V),Q(dt,j,C),Q(ut,j,C),[q/10,0],[ct/10,0],[dt/10,Rt],[ut/10,Rt]),e.quad(Q(q,H,V),Q(ct,H,V),Q(ct,H-1,V),Q(q,H-1,V),"#f3eee4"),e.bar(Q(q,H+.1,V),Q(ct,H+.1,V),.8,"#4a342c")}),[[q,ut,k[5],1],[ct,dt,k[6],-1]].forEach(function(I){var V=I[0],w=V+I[3]*1.5;if(!I[2]){n.tri(Q(V,H,C-G),Q(V,H,C+G),Q(I[1],j,C),[0,0],[G/5,0],[G/10,Rt]),e.quad(Q(V,H,C-G),Q(V,H,C+G),Q(V,H-1,C+G),Q(V,H-1,C-G),"#f3eee4"),e.bar(Q(V,H+.1,C-G),Q(V,H+.1,C+G),.8,"#4a342c");return}e.tri(Q(w,H-.2,C-G+1.6),Q(w,H-.2,C+G-1.6),Q(w,j-1.2,C),"#553a2f"),[-1,1].forEach(function(z){e.quad(Q(V,H,C+z*G),Q(V,j,C),Q(V,j-1.6,C),Q(V,H-1.4,C+z*G),"#f6f2ea"),e.bar(Q(V,H+.1,C+z*G),Q(V,j+.1,C),.6,"#4a342c"),e.quad(Q(V,H-1.4,C+z*G),Q(V,j-1.6,C),Q(w,j-1.6,C),Q(w,H-1.4,C+z*G),"#ece6da"),e.quad(Q(V,H-1.4,C+z*G),Q(V,H-1.4,C+z*(G-4)),Q(V,H+.2,C+z*(G-4)),Q(V,H,C+z*G),"#f6f2ea")})}),e.quad(Q(q,H-.3,C-G),Q(ct,H-.3,C-G),Q(ct,H-.3,C+G),Q(q,H-.3,C+G),"#efe9dd"),{y:j,a:(ut+dt)/2,l:dt-ut,b:C,P:Q}}function l(U,H,k,L,B,J,W){var st=U(H,0,k);e.box(st[0]-J,st[0]+J,st[1]+L,st[1]+B,st[2]-W,st[2]+W,"#4b3833"),e.box(st[0]-J-.35,st[0]+J+.35,st[1]+B,st[1]+B+.5,st[2]-W-.35,st[2]+W+.35,"#372925");for(var ot=0;ot<3;ot++)e.box(st[0]-J-.08,st[0]+J+.08,st[1]+B-2.2+ot*.7,st[1]+B-1.9+ot*.7,st[2]-W-.08,st[2]+W+.08,"#2b201d")}function c(U,H){if(U){var k=function(L,B,J){return[i.vx(U[0]+U[2]*L+U[4]*J),H+B,i.vz(U[1]+U[3]*L+U[5]*J)]};e.quad(k(-2.3,.9,.15),k(2.3,.9,.15),k(2.3,10,.15),k(-2.3,10,.15),"#5a3626"),e.quad(k(-2.9,.9,.1),k(2.9,.9,.1),k(2.9,10.6,.1),k(-2.9,10.6,.1),"#f3eee4"),e.slab(k(-5.6,.9,0),k(5.6,.9,0),k(5.6,.9,5.4),k(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(k(-5.8,13,.1),k(5.8,13,.1),k(5.8,10.9,6),k(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(L){e.bar(k(L,.9,5),k(L,11,5),.6,"#5a3a2d")})}}function h(U,H,k,L){for(var B=0;B<U.length;B++){var J=U[B],W=U[(B+1)%U.length],st=Math.max(1,Math.round(Math.hypot(W[0]-J[0],W[1]-J[1])/22)),ot=[i.vx(J[0]),H-6,i.vz(J[1])],G=[i.vx(W[0]),H-6,i.vz(W[1])];e.quad(ot,G,[G[0],H,G[2]],[ot[0],H,ot[2]],"#8d8478"),s.quad([ot[0],H,ot[2]],[G[0],H,G[2]],[G[0],H+k,G[2]],[ot[0],H+k,ot[2]],[0,0],[st,0],[st,L],[0,L])}}t.cottages.forEach(function(U,H){h(U.poly,U.z,26,2);var k=a(U.r,U.z),L=U.q.map(function(B){return o(k,26,B)})[0];l(L.P,L.a-Math.min(L.l*.3,9),L.b+4,28,L.y+6,1.5,2.1),l(L.P,L.a+Math.min(L.l*.32,10),L.b-5,27,L.y+2.4,1.3,1.6),c(U.p,U.z)}),d("cottages");function d(U){[e.mesh(),s.mesh(te("#ffffff",{map:r,side:ge})),n.mesh(te("#5e483e",{map:i.roofTex("tile"),side:ge}))].forEach(function(H){H&&(H.userData={id:U,part:U},i.scene.add(H),i.register(U,H))}),e=new Oe,s=new De,n=new De}var m=t.priv,u=Math.cos(m.ang),p=Math.sin(m.ang),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(U){var H=U[0]*m.len/2,k=U[1]*m.wid/2;return[m.c[0]+u*H-p*k,m.c[1]+p*H+u*k]});h(S,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),d("pool-eco");var b=t.locker,M=yn(i,{c:[b[0],b[1]],ang:b[3]},b[2]),v=de(192,216,function(U,H,k){U.fillStyle="#2c3138",U.fillRect(0,0,H,k),U.strokeStyle="#1b1f24",U.lineWidth=3;var L=H*.58;U.beginPath(),U.moveTo(L,0),U.lineTo(L,k),[.27,.42,.6].forEach(function(B){U.moveTo(0,k*B),U.lineTo(L,k*B)}),[.2,.4,.6,.8].forEach(function(B){U.moveTo(L,k*B),U.lineTo(H,k*B)}),U.stroke(),U.fillStyle="#ffffff",U.textAlign="center",U.font="700 21px Arial",U.fillText("\u041D\u041E\u0412\u0410",L/2,28),U.fillText("\u041F\u041E\u0428\u0422\u0410",L/2,50),U.font="700 27px Arial",U.fillText("61146",L/2,84),U.fillStyle="#d5232d",U.fillRect(L-34,97,26,26),U.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(B){U.fillRect(B[0],B[1],B[2],4)})},1,1,!0),E=new Oe;E.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),E.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),E.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),hn(i,M,E.mesh(),"np-locker");var y=new De;[[-1,-1.96],[1,1.96]].forEach(function(U){y.quad([-U[0]*4.7,.6,U[1]],[U[0]*4.7,.6,U[1]],[U[0]*4.7,10.6,U[1]],[-U[0]*4.7,10.6,U[1]],[0,0],[1,0],[1,1],[0,1])}),hn(i,M,y.mesh(te("#ffffff",{map:v,side:ge})),"np-locker");var _=t.tramp,x=yn(i,{c:_,ang:-.168},_[2]),R=new Oe,T=13,A=8.6,F=new De,Z=[[-T,-A],[-T/3,-A],[T/3,-A],[T,-A],[T,A],[T/3,A],[-T/3,A],[-T,A]];R.box(-T,T,3,3.5,-A,A,"#2b3a8c","#2f6fd0"),R.box(-T+1.7,T-1.7,3.5,3.7,-A+1.7,A-1.7,"#1c1e21"),R.box(-T+1.7,-T+2.6,3.5,3.8,-A+1.7,A-1.7,"#f2c230"),R.box(T-2.6,T-1.7,3.5,3.8,-A+1.7,A-1.7,"#f2c230"),Z.forEach(function(U,H){for(var k=0;k<14;k+=1.4)R.box(U[0]-.42,U[0]+.42,k,k+1.4,U[1]-.42,U[1]+.42,Math.round(k/1.4)%2?"#ffffff":"#d8242e");for(var L=Z[(H+1)%8],B=Math.hypot(L[0]-U[0],L[1]-U[1]),J=Math.round(B/1.7),W=0;W<J;W++){var st=[U[0]+(L[0]-U[0])*W/J,14,U[1]+(L[1]-U[1])*W/J],ot=[U[0]+(L[0]-U[0])*(W+1)/J,14,U[1]+(L[1]-U[1])*(W+1)/J];R.bar(st,ot,.8,W%2?"#ffffff":"#d8242e")}Vh(F,[U[0],3.8,U[1]],[L[0],3.8,L[1]],10)}),R.bar([T+4,0,0],[T,3.2,0],.7,"#8d9398"),hn(i,x,R.mesh(),"trampoline");var D=F.mesh(i.net("#dfe3e2",.75),!1);D.receiveShadow=!1,x.add(D),wd(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function wd(i,t,e,n,r){var s=yn(i,t,e+.8),a=new Oe,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",d="#f2c230",m="#2f6fd0",u="#3f9a4a",p="#8a5a3a",S="#7d4fb0";function f(w,z,K,lt,_t){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(xt){a.box(w+xt[0]-.4,w+xt[0]+.4,0,14.5,z+xt[1]-.4,z+xt[1]+.4,K)}),a.box(w-3.8,w+3.8,6,6.6,z-3.8,z+3.8,"#b98b5a"),[-1,1].forEach(function(xt){a.box(w-3.8,w+3.8,7,9,z+xt*3.7-.2,z+xt*3.7+.2,lt)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(xt,Ct,Lt){var $=Lt[(Ct+1)%4];a.tri([w+xt[0],14,z+xt[1]],[w+$[0],14,z+$[1]],[w,14+_t,z],c?"#d4733a":lt)})}function g(w,z,K,lt,_t){a.slab([w-1.5*(lt?1:0),6.8,z-1.5*(K?1:0)],[w+1.5*(lt?1:0),6.8,z+1.5*(K?1:0)],[w+K+1.5*(lt?1:0),1.2,z+lt+1.5*(K?1:0)],[w+K-1.5*(lt?1:0),1.2,z+lt-1.5*(K?1:0)],.8,_t)}function b(w,z,K,lt){[-1,1].forEach(function(_t){[-1,1].forEach(function(xt){a.bar([w+_t*K/2,0,z+xt*3.2],[w+_t*K/2,11.4,z],.8,lt)})}),a.bar([w-K/2,11.4,z],[w+K/2,11.4,z],.8,d),[-.24,.24].forEach(function(_t){[-1.2,1.2].forEach(function(xt){a.bar([w+_t*K+xt,11.2,z],[w+_t*K+xt,3,z],.18,"#3a3f44")}),a.box(w+_t*K-1.7,w+_t*K+1.7,2.6,3.1,z-.9,z+.9,_t>0?m:h)})}function M(w,z,K){a.box(w-4,w+4,1.8,2.4,z-1.1,z+1.1,p),a.box(w-4,w+4,2.6,4.6,z+.9*K,z+1.3*K,p),a.box(w-3.2,w-2.6,0,1.8,z-1,z+1,"#33373b"),a.box(w+2.6,w+3.2,0,1.8,z-1,z+1,"#33373b")}if(c){var v=-o*.3,E=-3;f(v,E,"#5a3626",d,6),f(v+14,E-2,"#5a3626",d,8),f(v+27,E+1,"#5a3626",d,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(w){for(var z=7,K=0;K<z;K++){var lt=w[0]+(w[1]-w[0])*K/z,_t=w[0]+(w[1]-w[0])*(K+1)/z,xt=function(Ct){var Lt=(Ct-w[0])/(w[1]-w[0]);return 6.3+Math.sin(Lt*3.1416)*1.3};a.slab([v+lt,xt(lt),E+w[2]-2],[v+_t-.1,xt(_t),E+w[2]-2],[v+_t-.1,xt(_t),E+w[2]+2],[v+lt,xt(lt),E+w[2]+2],.5,K%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Ct){[2.2,3.8].forEach(function(Lt){a.bar([v+lt,xt(lt)+Lt,E+w[2]+Ct],[v+_t,xt(_t)+Lt,E+w[2]+Ct],.35,d)})})}});var y=[v+14,E+7.4];a.cyl(y[0],y[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var x=-1.6+_*.36,R=x+.36,T=6.6-_*.39,A=T-.39,F=function(w,z,K){return[y[0]+z*Math.cos(w),K,y[1]+z*Math.sin(w)]};a.slab(F(x,1.6,T),F(R,1.6,A),F(R,4.4,A),F(x,4.4,T),.5,h),a.slab(F(x,4.3,T+1.2),F(R,4.3,A+1.2),F(R,4.7,A+1.2),F(x,4.7,T+1.2),1.4,"#b7252b")}g(v+27,E+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(w){a.bar([v+27+w,7.6,E+5],[v+27+w,2,E+15],.5,d)}),g(v-4,E,-8,0,"#b98b5a");var Z=o*.24,D=-l*.22,U=34;a.bar([Z-U/2,12,D],[Z+U/2,12,D],.9,d),[-1,1].forEach(function(w){[-1,1].forEach(function(z){a.bar([Z+w*U/2,0,D+z*3.6],[Z+w*U/2,12,D],.8,m)}),[3,6,9].forEach(function(z){var K=3.6*(1-z/12);a.bar([Z+w*U/2,z,D-K],[Z+w*U/2,z,D+K],.5,m)}),[-1,1].forEach(function(z){a.bar([Z+w*U/6,0,D+z*3.6],[Z+w*U/6,12,D],.8,h)})}),[-U/3,U/3].forEach(function(w){[-3,3].forEach(function(z){a.bar([Z+w+z,11.8,D],[Z+w+z,3,D-1.6],.35,"#e0722a"),a.bar([Z+w+z,11.8,D],[Z+w+z,3,D+1.6],.35,"#e0722a")}),[-1,1].forEach(function(z){a.box(Z+w-2.8,Z+w+2.8,3,3.5,D+z*1.8-.9,D+z*1.8+.9,h),a.box(Z+w-2.8,Z+w+2.8,3.5,6,D+z*2.7-.2,D+z*2.7+.2,h)}),a.box(Z+w-2.4,Z+w+2.4,1.6,1.9,D-1.6,D+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(w){[-.9,.9].forEach(function(z){a.bar([Z+w+z,11.8,D],[Z+w+z,3.2,D],.18,"#3a3f44")}),a.box(Z+w-1.2,Z+w+1.2,2.8,3.2,D-.8,D+.8,w>0?m:h)});var H=o*.3,k=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(w){a.box(H+w[0]-.4,H+w[0]+.4,0,10.5,k+w[1]-.4,k+w[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(w){a.bar([H+w[0],10.3,k+w[1]],[H+w[2],10.3,k+w[3]],.5,"#4a4f54")}),a.box(H-7,H-6.4,.4,9.4,k-3.4,k+3.4,h);for(var L=0;L<9;L++)a.box(H-6.4,H-6,1.4+L%3*2.8,2.2+L%3*2.8,k-2.4+Math.floor(L/3)*2,k-1.6+Math.floor(L/3)*2,[d,"#ffffff",m][L%3]);for(var B=-6;B<=6;B+=2)a.bar([H+B,0,k-4],[H+B,10.3,k-4],.2,"#2b2e31");for(var J=2;J<10;J+=2)a.bar([H-7,J,k-4],[H+7,J,k-4],.2,"#2b2e31");M(0,l*.38,1),M(-o*.32,l*.38,1)}else{var W="#4a5fc0",st="#d3264f",ot="#b9cc3a",G=-52,C=3.6;f(G,C,W,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(w){a.box(G+9+w[0]-.4,G+9+w[0]+.4,0,10.4,C+w[1]-.4,C+w[1]+.4,S)}),a.box(G+5.2,G+12.8,6,6.6,C-3.8,C+3.8,"#b98b5a"),a.box(G+5.2,G+12.8,7,9.2,C-3.9,C-3.5,st),g(G,C+4,0,8.6,ot),g(G+12.8,C,9,0,st),a.cyl(G+9,C+6.4,1.5,1.5,0,6.5,S,10),a.tri([G+5,10.4,C-4],[G+13,10.4,C-4],[G+9,14,C-4],"#5f7fd6"),a.tri([G+5,10.4,C+4],[G+13,10.4,C+4],[G+9,14,C+4],"#5f7fd6"),a.quad([G+5,10.4,C-4],[G+9,14,C-4],[G+9,14,C+4],[G+5,10.4,C+4],"#4d6cc8"),a.quad([G+13,10.4,C-4],[G+9,14,C-4],[G+9,14,C+4],[G+13,10.4,C+4],"#7391e2");var X=-27,Q=-3;a.box(X-2,X+1.6,5.4,6,Q-1.8,Q+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(w){a.box(X+w[0]-.3,X+w[0]+.3,0,9,Q+w[1]-.3,Q+w[1]+.3,st)}),a.slab([X+1.6,5.8,Q-1.4],[X+1.6,5.8,Q+1.4],[X+10.4,1,Q+1.4],[X+10.4,1,Q-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(w){a.bar([X+1.6,6.8,Q+w],[X+10.4,1.8,Q+w],.5,st),a.bar([X-5,0,Q+w],[X-2,5.6,Q+w],.5,m)});for(var q=1;q<5;q++)a.box(X-5+q*.62-.2,X-5+q*.62+.3,q*1.15,q*1.15+.35,Q-1.5,Q+1.5,d);for(var ct=-26,ut=9.4,dt=0;dt<12;dt++){var Rt=dt/12*6.2832,j=(dt+1)/12*6.2832;a.tri([ct,2,ut],[ct+5.6*Math.cos(Rt),1.8,ut+5.6*Math.sin(Rt)],[ct+5.6*Math.cos(j),1.8,ut+5.6*Math.sin(j)],[st,"#ffffff",m,"#ffffff",d,"#ffffff",S,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][dt]),a.bar([ct+5.5*Math.cos(Rt),4.6,ut+5.5*Math.sin(Rt)],[ct+5.5*Math.cos(j),4.6,ut+5.5*Math.sin(j)],.35,dt%2?m:st),dt%3===0&&a.bar([ct+5.5*Math.cos(Rt),1.8,ut+5.5*Math.sin(Rt)],[ct+5.5*Math.cos(Rt),4.6,ut+5.5*Math.sin(Rt)],.35,m)}a.cyl(ct,ut,.5,.5,0,4.4,"#8d9398"),b(-7,-1.6,15,m),[-1,1].forEach(function(w){a.bar([-7+w*7.5,0,-1.6-3.2],[-7+w*7.5,0,-1.6+3.2],.5,d)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(w,z){var K=Math.cos(w[2]),lt=Math.sin(w[2]),_t=function(Lt,$){return[w[0]+K*Lt-lt*$,w[1]+lt*Lt+K*$]};a.poly([_t(-4.6,-.6),_t(4.6,-.6),_t(4.6,.6),_t(-4.6,.6)],0,10.4,z===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var xt=0;xt<9;xt++){var Ct=_t(-3.4+xt%3*3.2+(xt>2&&xt<6?1:0),.75);a.box(Ct[0]-.5,Ct[0]+.5,1.6+Math.floor(xt/3)*3,2.5+Math.floor(xt/3)*3,Ct[1]-.35,Ct[1]+.35,[st,d,u,"#ffffff","#e8742a"][(xt+z)%5])}});var I=9,V=3.8;a.box(I-8,I+1,1.2,4.6,V-2,V+2,u),a.box(I+1,I+6,1.2,3.6,V-2.2,V+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(w){a.box(I+w[0]-.3,I+w[0]+.3,3.6,8.4,V+w[1]-.3,V+w[1]+.3,"#2f7f3b")}),a.box(I+.4,I+6.6,8.4,9.2,V-2.8,V+2.8,u),a.cyl(I-6,V,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(I-8.4,I-8,1.6,4,V-1.6,V+1.6,d),[-6.4,-3,3.4].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(I+w,V+z,1.1,1.1,.2,2.3,d)})}),a.box(I+7.4,I+13,1.2,3.8,V-2,V+2,"#4fb05b"),[8.8,11.8].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(I+w,V+z,1.1,1.1,.2,2.3,d)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(w){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(z,K){var lt=-1.6+K*.8;w[2]?a.box(w[0]+lt-.3,w[0]+lt+.3,2.1,2.5,w[1]-4.6,w[1]+4.6,z):a.box(w[0]-4.6,w[0]+4.6,2.1,2.5,w[1]+lt-.3,w[1]+lt+.3,z)}),[-3.4,3.4].forEach(function(z){w[2]?a.box(w[0]-1.6,w[0]+1.6,0,2.1,w[1]+z-.3,w[1]+z+.3,"#4a4f54"):a.box(w[0]+z-.3,w[0]+z+.3,0,2.1,w[1]-1.6,w[1]+1.6,"#4a4f54")})})}hn(i,s,a.mesh(),n)}function Td(i,t){var e=t.s43,n,r;r=yn(i,e.pool,0),n=new Oe;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(j){n.box(j[0],j[1],0,1.5,j[2],j[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(j){[-1,1].forEach(function(I){n.bar([j[0]+I,1.4,j[1]+1.2],[j[0]+I,4.2,j[1]+.6],.3,"#c5cace"),n.bar([j[0]+I,4.2,j[1]+.6],[j[0]+I,1,j[1]-1],.3,"#c5cace")})});function l(j,I,V,w){var z=Math.cos(V),K=Math.sin(V),lt=function(_t,xt,Ct){return[j+z*_t-K*Ct,xt,I+K*_t+z*Ct]};n.slab(lt(-3.6,2,-1.45),lt(1.6,2,-1.45),lt(1.6,2,1.45),lt(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(lt(1.6,2,-1.45),lt(4.4,4.3,-1.45),lt(4.4,4.3,1.45),lt(1.6,2,1.45),.6,w?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(lt(-3.2,2.3,-1.2),lt(1.4,2.3,-1.2),lt(1.4,2.3,1.2),lt(-3.2,2.3,1.2),.3,w?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(_t){[-1.1,1.1].forEach(function(xt){var Ct=lt(_t,0,xt);n.box(Ct[0]-.2,Ct[0]+.2,.6,1.8,Ct[2]-.2,Ct[2]+.2,"#9aa0a5")})})}function c(j,I,V){V=V||5.6,n.box(j-.25,j+.25,.6,12,I-.25,I+.25,"#8d9398"),[[-V,-V],[V,-V],[V,V],[-V,V]].forEach(function(w,z,K){var lt=K[(z+1)%4],_t=[j+w[0],9.6,I+w[1]],xt=[j+lt[0],9.6,I+lt[1]];n.tri(_t,xt,[j,12.6,I],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][z]),n.quad([_t[0],8.7,_t[2]],[xt[0],8.7,xt[2]],xt,_t,"#cdd5da"),n.tri([j,9.5,I],[xt[0],9.5,xt[2]],[_t[0],9.5,_t[2]],"#b9c1c6")})}function h(j,I,V){var w=Math.abs(Math.cos(V))>.5,z=w?4.4:3.6,K=w?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(lt){n.box(j+lt[0]*z-.3,j+lt[0]*z+.3,.6,9.4,I+lt[1]*K-.3,I+lt[1]*K+.3,"#f2f0ea")}),n.box(j-z-.5,j+z+.5,9.4,10,I-K-.5,I+K+.5,"#fbfaf6"),n.box(j-z+.6,j+z-.6,1,2.6,I-K+.8,I+K-.8,"#e9e5da","#ffffff"),n.box(j-z+.4,j+z-.4,2.6,4.6,I-K+.4,I-K+1,"#d9d4c7")}var d=s+6,m;for(m=0;m<4;m++)c(-d+(m+.5)*2*d/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-d+2+m*(2*d-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(j){c(j,a+9,4.9)}),m=0;m<14;m++){var u=-d+1+m*(2*d-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),hn(i,r,n.mesh(),"pool"),wd(i,e.kids2,0,"kids2","pool"),_v(i,e.cafe);for(var p=yn(i,e.cafe,0),S=new Oe,f=e.cafe.len/2,g=e.cafe.wid/2,b=Math.sin(e.cafe.ang)>=0?1:-1,M=0;M<5;M++){var v=b*(-f*.78+M*f*.38),E=b*(g+5.2);S.box(v-1.5,v+1.5,3.6,4,E-1.5,E+1.5,"#8d9499","#b4babd"),S.box(v-.25,v+.25,.6,3.6,E-.25,E+.25,"#6d7479"),[-2.6,2.6].forEach(function(j){S.box(v-.9,v+.9,.6,2.3,E+j-.8,E+j+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(j,I){S.box(Math.min(b*(f-1),b*(f+3+I*2.2)),Math.max(b*(f-1),b*(f+3+I*2.2)),0,j[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),S.box(Math.min(b*(f+.4),b*(f+2.6)),Math.max(b*(f+.4),b*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(j){var I=b*(f+5),V=b*(g+3)+j*1.9;[-1.7,1.7].forEach(function(w){for(var z=0;z<8;z++)S.bar([I+w+1.1*Math.cos(z*.7854),1.7+1.1*Math.sin(z*.7854),V],[I+w+1.1*Math.cos(z*.7854+.7854),1.7+1.1*Math.sin(z*.7854+.7854),V],.2,"#2b2e32")}),S.bar([I-1.7,1.7,V],[I-.3,3.2,V],.22,"#33567a"),S.bar([I-.3,3.2,V],[I+1.2,3.4,V],.22,"#33567a"),S.bar([I+1.2,3.8,V],[I+1.7,1.7,V],.22,"#33567a")}),hn(i,p,S.mesh(),"cafe"),r=yn(i,e.terrace,0),n=new Oe;for(var y=e.terrace.len/2,_=e.terrace.wid/2,x=_,R=0;R<5;R++){var T=-y+(R+.5)*2*y/5;c(T,x-8.4,y/5-.7),[-1,1].forEach(function(j){n.box(T-4,T+4,1,2.8,x-8.4+j*5-.9,x-8.4+j*5+.9,"#8a6a4c","#e9e2d2")}),n.box(T-2,T+2,3,3.5,x-10,x-6.8,"#7a5a3f"),n.box(T-.3,T+.3,1,3,x-8.7,x-8.1,"#54483d")}n.box(-y,y,.9,5,x-.9,x,"#e9eaea","#f6f6f4");for(var A=0;A<5;A++){var F=-y+(A+.5)*2*y/5,Z=-_+9;n.cyl(F,Z,.3,.3,.8,3.3,"#7d858b",6),n.cyl(F,Z,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(j){var I=j*1.5708+.6;n.box(F+4*Math.cos(I)-.9,F+4*Math.cos(I)+.9,.8,2.5,Z+4*Math.sin(I)-.9,Z+4*Math.sin(I)+.9,"#9aa3a9","#c7ced2")})}hn(i,r,n.mesh(),"cafe"),vv(i,e.field),n=new Oe;var D=e.bbq[0].map(function(j){return[i.vx(j[0]),i.vz(j[1])]}),U=function(j,I){var V=D[0][0]*(1-j)+D[1][0]*j,w=D[0][1]*(1-j)+D[1][1]*j,z=D[3][0]*(1-j)+D[2][0]*j,K=D[3][1]*(1-j)+D[2][1]*j;return[V*(1-I)+z*I,w*(1-I)+K*I]};[.18,.4,.62,.84].forEach(function(j,I){var V=U(j,.62);n.box(V[0]-5,V[0]+5,2.9,3.5,V[1]-1.7,V[1]+1.7,"#ffffff"),n.box(V[0]-4,V[0]-3.4,.8,2.9,V[1]-1,V[1]+1,"#c9c5bc"),n.box(V[0]+3.4,V[0]+4,.8,2.9,V[1]-1,V[1]+1,"#c9c5bc"),[-1,1].forEach(function(w){n.box(V[0]-4.6,V[0]+4.6,1.8,2.2,V[1]+w*3.3-.7,V[1]+w*3.3+.7,"#a0714a")}),I%2&&H(V[0],V[1])});function H(j,I){n.box(j-.2,j+.2,3,11,I-.2,I+.2,"#8d9398"),n.box(j-5,j+5,11,11.5,I-4,I+4,"#ffffff")}var k=U(.22,.05),L=U(.8,.05);n.bar([k[0],1.2,k[1]],[L[0],1.2,L[1]],2.2,"#cbbf a6".replace(" ",""));for(var B=0;B<5;B++)n.bar([k[0],2.6+B*1.6,k[1]],[L[0],2.6+B*1.6,L[1]],1.55,B%2?"#d8ccb2":"#c6b99c");n.bar([k[0],10.4,k[1]],[L[0],10.4,L[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(j){var I=U(j,.16);n.box(I[0]-3,I[0]+3,.8,4.2,I[1]-1.4,I[1]+1.4,"#7f7a72","#33363a"),n.box(I[0]+1.4,I[0]+2.8,4.2,10,I[1]-1.1,I[1]+.5,"#8e877d"),n.box(I[0]-2.4,I[0]+1,4.2,4.6,I[1]-1,I[1]+1,"#c2512a")});var J=n.mesh();J.userData={id:"bbq"},i.scene.add(J),i.register("bbq",J),r=yn(i,{c:e.plaza,ang:0},0),n=new Oe,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var W=0;W<20;W++)if(W%5!==0){var st=W/20*6.2832,ot=(W+1)/20*6.2832;n.slab([7.4*Math.cos(st),2.8,7.4*Math.sin(st)],[7.4*Math.cos(ot),2.8,7.4*Math.sin(ot)],[5.6*Math.cos(ot),2.8,5.6*Math.sin(ot)],[5.6*Math.cos(st),2.8,5.6*Math.sin(st)],1.8,"#9a6a44")}e.ham.forEach(function(j,I){var V=j[0]-e.plaza[0],w=j[1]-e.plaza[1],z=-.825*5.4,K=.565*5.4,lt=.565*1.7,_t=.825*1.7;[-1,1].forEach(function(ae){n.bar([V+ae*z,.8,w+ae*K],[V+ae*z*1.22,8.2,w+ae*K*1.22],.55,"#6b4a33")});for(var xt=0;xt<6;xt++){var Ct=function(ae){return[V+z*(ae/3-1),2.8+3.4*Math.pow(ae/3-1,2),w+K*(ae/3-1)]},Lt=Ct(xt),$=Ct(xt+1),Se=.35+.65*Math.sin(xt/6*3.1416),Nt=.35+.65*Math.sin((xt+1)/6*3.1416);n.quad([Lt[0]+lt*Se,Lt[1],Lt[2]+_t*Se],[$[0]+lt*Nt,$[1],$[2]+_t*Nt],[$[0]-lt*Nt,$[1],$[2]-_t*Nt],[Lt[0]-lt*Se,Lt[1],Lt[2]-_t*Se],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][I%4])}}),hn(i,r,n.mesh()),e.swg.forEach(function(j){var I=yn(i,{c:j,ang:j[2]},0),V=new Oe;[-4.4,4.4].forEach(function(w){[-1,1].forEach(function(z){V.bar([w,.8,z*2.6],[w,8.6,z*.7],.5,"#e9e6df")})}),V.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),V.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),V.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(w){V.bar([w,8.6,0],[w,3,.6],.22,"#7d858b")}),hn(i,I,V.mesh())});var G=yn(i,e.gym,.9),C=new Oe;[-7,0,7].forEach(function(j,I){var V=I%2?"#e0b23a":"#2f7d4f";C.box(j-.5,j+.5,0,7.4,-.5,.5,V),C.box(j-1.9,j+1.9,6.6,7.2,-.3,.3,V),I===1?(C.bar([j,3,0],[j,1,2.8],.5,"#3a3f44"),C.box(j-1.6,j+1.6,.8,1.2,2,3.6,"#3a3f44")):(C.box(j-1.1,j+1.1,2.2,2.7,1.2,3,"#3a3f44"),C.bar([j,2.4,0],[j,2.4,2],.5,"#3a3f44"),C.box(j-1,j+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),hn(i,G,C.mesh()),e.cano.forEach(function(j,I){var V=yn(i,j,0),w=new Oe,z=j.len/2+1.5,K=j.wid/2+2,lt=12.4,_t=Math.round(j.len/23);w.slab([-z,lt+1.8,-K],[z,lt+1.8,-K],[z,lt+.4,K],[-z,lt+.4,K],1,"#69615d","#2f3235");for(var xt=0;xt<=_t;xt++){var Ct=-z+1+xt*(2*z-2)/_t;w.box(Ct-.5,Ct+.5,0,lt+.6,-K+1,-K+2,"#2f3235"),w.box(Ct-.5,Ct+.5,0,lt-.4,K-5,K-4,"#2f3235"),w.box(Ct-.35,Ct+.35,lt-.9,lt-.2,-K+1,K-.5,"#2f3235")}for(var Lt=0;Lt<2*z;Lt+=2.4)w.quad([-z+Lt,lt+1.95,-K],[-z+Lt+.5,lt+1.95,-K],[-z+Lt+.5,lt+.55,K],[-z+Lt,lt+.55,K],"#57504c");if(I){w.box(-z+1.5,z-2,0,9.6,K-3.4,K-2.4,"#d9cfbb","#cfc4ae");for(var $=1.8;$<9;$+=2)w.box(-z+1.5,z-2,$,$+.14,K-2.45,K-2.3,"#b9ad97");var Se=new be(new Dn(22,4.4),te("#ffffff",{map:de(512,104,function(oe,_e,Y){oe.fillStyle="#3a2c22",oe.fillRect(0,0,_e,Y),oe.fillStyle="#fff",oe.font="700 74px Arial",oe.textAlign="center",oe.textBaseline="middle",oe.fillText("PARKING",_e/2,Y*.54)},1,1,!0)}));Se.position.set(z+.6,lt+2.6,0),Se.rotation.y=Math.PI/2,V.add(Se),w.box(z-.2,z+.5,lt+.4,lt+4.8,-11.2,11.2,"#3a2c22")}if(!I){w.box(z-.6,z+.8,0,lt+.2,-K-1,K+1.6,"#4a4138");for(var Nt=0;Nt<20;Nt++)for(var ae=0;ae<6;ae++){var zt=-K+1.9+Nt*(2*K-3)/19,Xe=function(oe){return zt+.42*Math.sin(oe*1.15+Nt*.35)};w.bar([z+.95,2.3+ae*.9,Xe(ae)],[z+.95,3.2+ae*.9,Xe(ae+1)],.42,Nt%2?"#d9a93a":"#ecc868")}w.box(z+.7,z+.9,2,7.8,-K+.8,K-.2,"#2b2724")}V.add(w.mesh())});var X=yn(i,{c:e.kpp,ang:e.kpp[2]},.55),Q=new Oe;Q.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),Q.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),Q.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(j){Q.box(-3.2,3.2,4.4,8.4,Math.min(j*3.9,j*4.05),Math.max(j*3.9,j*4.05),"#54483a"),Q.box(-.15,.15,4.4,8.4,Math.min(j*4,j*4.15),Math.max(j*4,j*4.15),"#c9c3bd")}),Q.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),Q.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),hn(i,X,Q.mesh()),r=yn(i,e.wash,0),n=new Oe,s=e.wash.len/2,a=e.wash.wid/2;var q="#453b34",ct="#7d7167",ut=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,q,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[ut-3.6,ut+3.6],[s-1.6,s]].forEach(function(j){n.box(j[0],j[1],0,11.4,a-1.6,a+.6,ct)}),[-s,s-1].forEach(function(j){n.box(j,j+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(ut-.5,ut+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(ut-1.9,ut+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var dt=-2.6;dt<2.7;dt+=.7)n.box(ut+dt,ut+dt+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,ut-3.6],[ut+3.6,s-1.6]].forEach(function(j){for(var I=9.2;I<11.2;I+=.7)n.box(j[0],j[1],I,I+.28,a-.2,a+.3,"#5d6468");var V=(j[0]+j[1])/2;n.box(V-3.4,V+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(j[0]+.2,j[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var w=j[0];w<j[1];w+=1.6)n.box(w,w+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),hn(i,r,n.mesh(),"wash");var Rt=new be(new Dn(2*s,5),te("#ffffff",{map:de(1024,120,function(j,I,V){j.fillStyle="#453b34",j.fillRect(0,0,I,V),j.fillStyle="#f3efe8",j.font='500 56px "Segoe UI", Arial, sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("Self-service car wash",I*.5,V*.42),j.fillStyle="#e08a2a",j.font="700 40px Arial, sans-serif",j.fillText("1",I*.22,V*.82),j.fillText("2",I*.76,V*.82)},1,1,!0)}));Rt.position.set(0,14.7,a+1.75),hn(i,r,Rt,"wash"),xv(i,e.dogs)}function _v(i,t){var e=yn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Oe,l=new De,c=(a-s)/r,h=-1,d=Math.sin(t.ang);h=d>=0?1:-1,[-1,1].forEach(function(b){o.quad([-n,0,b*r],[n,0,b*r],[n,s,b*r],[-n,s,b*r],"#dde1e4");for(var M=1;M<14;M++){var v=-n+M*n/7;o.box(v-.1,v+.1,.6,s-.3,b*r-.1,b*r+.12*b,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,b*r-.1,b*r+.3*b,"#565c62")});var m=de(256,384,function(b,M,v){f(b,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.font="500 30px Arial",b.fillText("CAFE",M*.64,v*.5),b.font="italic 900 54px Arial",b.fillText("43",M*.64,v*.605)},1,1,!0),u=de(256,384,f,1,1,!0),p=h*(n-1.2),S=new De;function f(b,M,v){var E=b.createLinearGradient(0,0,0,v);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),b.fillStyle=E,b.fillRect(0,0,M,v),b.fillStyle="#3a332d";for(var y=0;y<=M;y+=42)b.fillRect(y-2,0,5,v);[.62,.81].forEach(function(_){b.fillRect(0,v*_,M,5)}),b.fillStyle="#ffffff",b.fillRect(M*.36,v*.7,M*.28,5),b.fillRect(M*.36,v*.7,5,v),b.fillRect(M*.64,v*.7,5,v)}S.quad([-p,0,-h*r],[-p,0,h*r],[-p,s,h*r],[-p,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),S.tri([-p,s,-h*r],[-p,s,h*r],[-p,a,0],[0,s/a],[1,s/a],[.5,1]),hn(i,e,S.mesh(te("#ffffff",{map:u,roughness:.12,metalness:.4,side:ge})),"cafe"),l.quad([p,0,h*r],[p,0,-h*r],[p,s,-h*r],[p,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([p,s,h*r],[p,s,-h*r],[p,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(b){if(o.slab([-g,s-c*1.4,b*(r+1.4)],[g,s-c*1.4,b*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(x){o.slab([x*g-.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,a+1.4,0],[x*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(x*g-.9,x*g+.9,0,s,b*(r+.6)-.8,b*(r+.6)+.8,"#fbfbf8")}),b===h)for(var M=-n+1.6;M<n-5;M+=7.2)for(var v=0;v<2;v++){var E=.16+v*.4,y=E+.34,_=function(x,R){return[x,s-c*1.4+(a+1-s+c*1.4)*R+.5,b*(r+1.4)*(1-R)]};o.slab(_(M,E),_(M+6.4,E),_(M+6.4,y),_(M,y),.4,"#7f8cc0","#e6e9ee")}}),hn(i,e,o.mesh(),"cafe"),hn(i,e,l.mesh(te("#ffffff",{map:m,roughness:.12,metalness:.4,side:ge})),"cafe")}function vv(i,t){var e=yn(i,t,0),n=t.len/2,r=t.wid/2,s=new De,a=new Oe,o=function(p,S,f,g){a.quad([p,1.1,f],[S,1.1,f],[S,1.1,g],[p,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,d=(c+1)/24*6.2832,m=function(p,S){return[p*Math.cos(S),1.1,p*Math.sin(S)]};a.quad(m(5,h),m(5,d),m(4.6,d),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(p){var S=function(y,_,x,R,T){for(var A=0;A<T;A++){var F=x+(R-x)*A/T,Z=x+(R-x)*(A+1)/T,D=function(U,H){return[y-p*U*Math.cos(H),1.1,U*Math.sin(H)]};a.quad(D(_,F),D(_,Z),D(_-l,Z),D(_-l,F),"#f6f6f2")}},f=p*(n-1.5),g=p*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(y){o(Math.min(g,f),Math.max(g,f),y-l/2,y+l/2)}),S(g,3.8,-1.5708,1.5708,12),S(p*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(y){o(Math.min(p*(n-4),f),Math.max(p*(n-4),f),y-l/2,y+l/2)});for(var b=0;b<8;b++){var M=b/8*6.2832,v=(b+1)/8*6.2832,E=p*(n-2.6);a.bar([E+1.1*Math.cos(M),13,1.1*Math.sin(M)],[E+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(y){a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,.8,9,y-.3,y+.3,"#ffffff")}),a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(p*(n-.6)-.15,p*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(p){var S=Math.hypot(p[2]-p[0],p[3]-p[1]),f=Math.round(S/12);Vh(s,[p[0],.8,p[1]],[p[2],.8,p[3]],17);for(var g=0;g<f;g++){var b=p[0]+(p[2]-p[0])*g/f,M=p[1]+(p[3]-p[1])*g/f;a.box(b-.24,b+.24,0,18.4,M-.24,M+.24,"#3f5348")}a.box(Math.min(p[0],p[2])-.2,Math.max(p[0],p[2])+.2,17.6,18,Math.min(p[1],p[3])-.2,Math.max(p[1],p[3])+.2,"#3f5348"),a.cyl(p[0],p[1],.5,.4,0,34,"#c5cace",6),a.box(p[0]-2,p[0]+2,33,35,p[1]-.6,p[1]+.6,"#eef1f2")}),hn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function Vh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function xv(i,t){var e=yn(i,t,0),n=t.len/2,r=t.wid/2,s=new Oe,a=new De,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,x,R,T){en(a,[_,.8,x],[R,.8,T],7),s.box(_-.35,_+.35,0,8.4,x-.35,x+.35,o),s.box(R-.35,R+.35,0,8.4,T-.35,T+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),en(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var x=-n*.25+_*4.4;s.box(x-.2,x+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(x-.2,x+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(x-.15,x+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var d=0;d<6;d++)s.box(n*.14+d*1.8,n*.14+d*1.8+.35,.8,4.6,r*.5,r*.5+.35,d%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,p=(m+1)/8*3.1416,S=function(_,x){return[_,.9+2*Math.sin(x),-r*.3+2*Math.cos(x)]};s.quad(S(-n*.3,u),S(n*.06,u),S(n*.06,p),S(-n*.3,p),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],b=function(_,x,R,T,A){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(F){for(var Z=[_+(g[0]*F[0]+f[0]*F[1])*R,x+(g[1]*F[0]+f[1]*F[1])*R],D=16,U=function(k){var L=Math.cos(k)*F[2]*R,B=Math.sin(k)*F[3]*R;return[Z[0]+g[0]*L+f[0]*B,A,Z[1]+g[1]*L+f[1]*B]},H=0;H<D;H++)s.tri([Z[0],A,Z[1]],U(H/D*6.2832),U((H+1)/D*6.2832),T)})};b(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function M(_,x,R,T,A,F){var Z=Math.cos(R),D=Math.sin(R),U=function(H,k,L,B,J,W,st){var ot=function(G,C){return[_+(Z*G-D*C)*F,.95+B*F,x+(D*G+Z*C)*F]};s.slab(ot(H,J),ot(k,J),ot(k,W),ot(H,W),(B-L)*F,st)};U(-1.9,1.7,1.5,3,-.65,.65,T),U(1.5,3,2.7,4.2,-.6,.6,T),U(3,3.8,2.8,3.4,-.35,.35,A),U(1.6,2.1,4.2,4.8,-.6,-.2,A),U(1.6,2.1,4.2,4.8,.2,.6,A),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(H){U(H[0],H[0]+.5,0,1.6,H[1],H[1]+.4,T)}),U(-2.8,-1.8,2.8,3.2,-.2,.2,A)}M(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),M(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),M(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=de(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(x){_.beginPath(),_.ellipse(x[0],x[1],x[2],x[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),E=new be(new Dn(10.4,7.2),te("#ffffff",{map:v,side:ge}));E.position.set(n*.3,7.6,r+1.1),hn(i,e,E,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),hn(i,e,s.mesh(),"dogs");var y=a.mesh(Ns(o),!1);y.receiveShadow=!1,e.add(y)}function Ad(i,t){for(var e=t.m33.poly,n=38,r=new Oe,s=new De,a=de(512,256,function(b,M,v){b.fillStyle="#eff0ee",b.fillRect(0,0,M,v),b.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<M;E+=42)b.fillRect(E,0,2,v);b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v*.2),b.fillRect(0,v*.62,M,v*.035),b.fillStyle="#9a9d9f",b.fillRect(0,v*.92,M,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var d=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(d+30+u*34,d+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(d+b[0],d+b[0]+16,n-2,n+6,m+b[1],m+b[1]+11,"#a7abad")});var p=i.vz(521.5),S=i.vx(1480);r.box(S-40,S+40,0,27,p-2,p+7,"#2e9b4a"),r.box(S-33,S+33,0,19,p+6.6,p+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(S-33+f*11-.4,S-33+f*11+.4,0,19,p+7.2,p+7.8,"#e9eceb");r.box(S-46,S+46,0,.8,p,p+16,"#cfcbc2","#d9d5cb");var g=de(1024,200,function(b,M,v){b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",M*.25,v*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",M*.68,v*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",M*.68,v*.7)},1,1,!0);[[S,33,p+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var M=new be(new Dn(b[4],b[4]*.195),te("#ffffff",{map:g,side:ge}));M.position.set(b[0],b[1],b[2]),M.rotation.y=b[3],M.userData={id:"m33"},i.scene.add(M),i.register("m33",M)}),[s.mesh(te("#ffffff",{map:a,side:ge})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function Rd(i,t){var e=13,n=new Oe,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,E,y){return de(128,64,function(_){if(_.fillStyle=v,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",y){_.fillRect(0,16,128,30),_.fillStyle=E,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var x=0;x<128;x+=21)_.fillRect(x,16,3,30)}else[10,74].forEach(function(R){_.fillStyle="#ffffff",_.fillRect(R,13,44,36),_.fillStyle=E,_.fillRect(R+3,16,18,30),_.fillRect(R+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return de(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var E=0;E<128;E+=21)v.fillRect(E,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var E=v.fl*e,y=v.poly,_=r[v.st]=r[v.st]||new De,x=y.map(function(Nt){return[i.vx(Nt[0]),i.vz(Nt[1])]}),R=v.st==="hall",T=0;T<x.length;T++){var A=x[T],F=x[(T+1)%x.length],Z=Math.max(.4,Math.hypot(F[0]-A[0],F[1]-A[1])/(R?40:30)),D=R?1:v.fl;_.quad([A[0],0,A[1]],[F[0],0,F[1]],[F[0],E,F[1]],[A[0],E,A[1]],[0,0],[Z,0],[Z,D],[0,D])}if(R){var U=[x[0],x[1],x[5],x[6]],H=function(Nt,ae,zt){return[Nt[0]+(ae[0]-Nt[0])*zt,Nt[1]+(ae[1]-Nt[1])*zt]},k=function(Nt,ae,zt){var Xe=H(H(U[0],U[1],ae),H(U[3],U[2],ae),Nt);return[Xe[0],zt,Xe[1]]};n.poly(x,E-.1,E+1.6,"#d5d4ce","#6f767c"),n.quad(k(.03,.06,E+1.8),k(.97,.06,E+1.8),k(.97,.2,E+1.8),k(.03,.2,E+1.8),"#4d545a"),n.quad(k(.02,.2,E+1.9),k(.98,.2,E+1.9),k(.98,.3,E+1.9),k(.02,.3,E+1.9),"#c3c8ca");for(var L=0;L<=11;L++)n.bar(k(.03+L*.0855,0,E*.35),k(.03+L*.0855,.2,E+2.2),1.5,"#c9cccc");for(var B=1;B<9;B++)n.bar(k(B/9,.32,E+1.8),k(B/9,.98,E+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var J=x[0],W=null,st=[0,1].map(function(Nt){return Math.hypot(x[(Nt+1)%4][0]-x[Nt][0],x[(Nt+1)%4][1]-x[Nt][1])});R&&(x=[x[0],x[1],x[5],x[6]]),v.id==="west"&&(x=x.slice(0,4)),v.id==="ne"&&(x=[x[0],x[1],x[2],x[3]]);var ot=[0,1,2,3].map(function(Nt){return Math.hypot(x[(Nt+1)%4][0]-x[Nt][0],x[(Nt+1)%4][1]-x[Nt][1])}),G=ot[0]+ot[2]>ot[1]+ot[3]?0:1,C=function(Nt){return x[(Nt+G)%4]},X=[(C(0)[0]+C(3)[0])/2,(C(0)[1]+C(3)[1])/2],Q=[(C(1)[0]+C(2)[0])/2,(C(1)[1]+C(2)[1])/2],q=R?7:6,ct=function(Nt,ae){return[Nt[0]+(Nt[0]-ae[0])*.035,E+.2,Nt[1]+(Nt[1]-ae[1])*.035]},ut=[(X[0]+Q[0])/2,(X[1]+Q[1])/2];n.slab(ct(C(0),ut),ct(C(1),ut),[Q[0],E+q,Q[1]],[X[0],E+q,X[1]],.8,l[v.st]),n.slab(ct(C(3),ut),ct(C(2),ut),[Q[0],E+q,Q[1]],[X[0],E+q,X[1]],.8,l[v.st]),n.tri([C(0)[0],E,C(0)[1]],[C(3)[0],E,C(3)[1]],[X[0],E+q,X[1]],"#e8e0c8"),n.tri([C(1)[0],E,C(1)[1]],[C(2)[0],E,C(2)[1]],[Q[0],E+q,Q[1]],"#e8e0c8");for(var dt=1;dt<(R?14:9);dt++){var Rt=dt/(R?14:9),j=function(Nt,ae){return[Nt[0]+(ae[0]-Nt[0])*Rt,Nt[1]+(ae[1]-Nt[1])*Rt]},I=j(C(0),C(1)),V=j(X,Q),w=j(C(3),C(2));n.bar([I[0],E+.5,I[1]],[V[0],E+q+.3,V[1]],.5,R?"#545b61":"#c9a24f"),n.bar([w[0],E+.5,w[1]],[V[0],E+q+.3,V[1]],.5,R?"#545b61":"#c9a24f")}}else if(n.poly(x,E-.1,E+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var z=1;z<8;z++){var K=z/8,lt=function(Nt,ae){return[Nt[0]+(ae[0]-Nt[0])*K,Nt[1]+(ae[1]-Nt[1])*K]},_t=lt(x[0],x[1]),xt=lt(x[3],x[2]);n.bar([_t[0],E+3,_t[1]],[xt[0],E+3,xt[1]],2.4,z%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Ct=x[0],Lt=x[1],$=(Ct[0]+Lt[0])/2,Se=(Ct[1]+Lt[1])/2;n.box($-4.5,$+4.5,9.6,10.4,Se-5,Se+5,"#4a5158"),n.box($-3,$+3,0,9,Se-1.2,Se+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var E=r[v].mesh(te("#ffffff",{map:s[v],side:ge}));E.userData={id:c,part:"all"},i.scene.add(E),i.register(c,E)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function d(v,E){var y=yn(i,v,0),_=new Oe,x=v.len/2,R=v.wid/2,T=.62,A=E.l||x-4,F=E.w||R-4,Z=E.line||"#f4f4f0";function D(W,st,ot,G,C,X){_.quad([W,C,ot],[st,C,ot],[st,C,G],[W,C,G],X)}function U(W,st,ot,G){D(W,st,ot,G,1,Z)}function H(W,st,ot,G){for(var C=0,X=26;C<X;C++){var Q=ot+(G-ot)*C/X,q=ot+(G-ot)*(C+1)/X,ct=function(ut,dt){return[W+dt*Math.cos(ut),1,dt*Math.sin(ut)]};_.quad(ct(Q,st),ct(q,st),ct(q,st-T),ct(Q,st-T),Z)}}if(D(-x,x,-R,R,.6,E.base),E.inner&&D(-A-8,A+8,-F-6,F+6,.78,E.inner),U(-A,A,-F,-F+T),U(-A,A,F-T,F),U(-A,-A+T,-F,F),U(A-T,A,-F,F),E.foot)U(-T/2,T/2,-F,F),H(0,13.4,0,6.2832),D(-.8,.8,-.8,.8,1.02,Z),H(-A,26,-1.5708,1.5708),H(A,26,1.5708,4.7124),[-1,1].forEach(function(W){[-6.7,6.7].forEach(function(st){_.box(W*A-.3,W*A+.3,.6,9.6,st-.3,st+.3,"#fff"),_.bar([W*A,9.4,st],[W*(A+4.6),.8,st],.4,"#d9dcdc")}),_.box(W*A-.3,W*A+.3,9,9.6,-7,7,"#fff")});else{var k=18.4,L=28.6;U(-A,A,-k,-k+T),U(-A,A,k-T,k),[-L,L].forEach(function(W){U(W-T/2,W+T/2,-k,k)}),U(-L,L,-T/2,T/2),_.box(-.2,.2,.8,4.6,-F-3,F+3,"#33383c"),_.box(-.3,.3,4.4,5,-F-3,F+3,"#fff");var B=new De;[[-x,-R,x,-R],[x,-R,x,R],[x,R,-x,R],[-x,R,-x,-R]].forEach(function(W){Vh(B,[W[0],0,W[1]],[W[2],0,W[3]],13)}),y.add(B.mesh(i.net("#6d8f7a",.45),!1))}var J=_.mesh();y.add(J),J.userData={id:c,part:"all"},i.register(c,J)}d(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),d(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),d(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),p=i.vz(m[1]),S=new Oe,f=0;f<28;f++){var g=f/28*6.2832,b=(f+1)/28*6.2832,M=function(v,E,y){return[u+E*Math.cos(v),y,p+E*Math.sin(v)]};S.quad(M(g,17,1.8),M(b,17,1.8),M(b,17,.4),M(g,17,.4),"#ece8df"),S.quad(M(g,17,1.8),M(b,17,1.8),M(b,14.6,1.8),M(g,14.6,1.8),"#f3f0e8"),S.tri(M(g,14.6,1.7),M(b,14.6,1.7),[u,1.7,p],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(S.bar(M(g,40,4.6),M(b,40,4.6),.9,"#f1eee6"),S.bar(M(g,40,.4),M(g,40,4.6),.8,"#e6e2d8"))}i.put(S.mesh())}function Cd(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return de(512,256,function(l,c,h){var d=jn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var p=0;p<4;p++)for(var S=0;S<4;S++){var f=p*m,g=S*u;if(p===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var b=d()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),b){l.fillStyle="#f2f2ee";for(var M=0;M<=4;M++)l.fillRect(f+11+M*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var v=p===3?62:48,E=f+(m-v)/2;l.fillStyle="#ffffff",l.fillRect(E-4,g+13,v+8,u-28);var y=l.createLinearGradient(0,g+15,0,g+u-17);y.addColorStop(0,"#a3b8c3"),y.addColorStop(1,"#465965"),l.fillStyle=y,l.fillRect(E,g+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(E+v/2-1.5,g+14,3,u-30),d()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+v+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Oe;o[a.pal]=new De;for(var c=n[a.pal],h=a.f*e+6,d=a.poly.map(function(K){return[i.vx(K[0]),i.vz(K[1])]}),m=d.length,u=o[a.pal],p=0,S=0;S<m;S++){var f=d[S],g=d[(S+1)%m];p+=f[0]*g[1]-g[0]*f[1]}for(var b=0;b<m;b++){var M=d[b],v=d[(b+1)%m],E=Math.hypot(v[0]-M[0],v[1]-M[1]),y=Math.max(1,Math.round(E/15))/4;E<11?l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],c[0]):u.quad([M[0],6,M[1]],[v[0],6,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],[0,0],[y,0],[y,a.f/4],[0,a.f/4]),l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],6,v[1]],[M[0],6,M[1]],"#a79b8c");var _=(v[1]-M[1])/E*(p>0?1:-1),x=-(v[0]-M[0])/E*(p>0?1:-1);l.slab([M[0]+_*2,h+3.4,M[1]+x*2],[v[0]+_*2,h+3.4,v[1]+x*2],[v[0]-_*1.2,h+3.4,v[1]-x*1.2],[M[0]-_*1.2,h+3.4,M[1]-x*1.2],3.6,c[2]);var R=Math.max(1,Math.round(E/15));if(E>40)for(var T=1;T<R;T+=4){var A=(T+.1)/R,F=(T+.9)/R,Z=function(K,lt){return[M[0]+(v[0]-M[0])*K+_*lt,M[1]+(v[1]-M[1])*K+x*lt]},D=Z(A,0),U=Z(A,3),H=Z(F,3),k=Z(F,0),L=(T+.1)/4,B=(T+.9)/4;u.quad([U[0],6,U[1]],[H[0],6,H[1]],[H[0],h-1,H[1]],[U[0],h-1,U[1]],[L,0],[B,0],[B,a.f/4],[L,a.f/4]),l.quad([D[0],6,D[1]],[U[0],6,U[1]],[U[0],h-1,U[1]],[D[0],h-1,D[1]],c[1]),l.quad([H[0],6,H[1]],[k[0],6,k[1]],[k[0],h-1,k[1]],[H[0],h-1,H[1]],c[1]),l.quad([D[0],h-1,D[1]],[U[0],h-1,U[1]],[H[0],h-1,H[1]],[k[0],h-1,k[1]],"#8d8f8f")}}var J=new ci;d.forEach(function(K,lt){lt?J.lineTo(K[0],K[1]):J.moveTo(K[0],K[1])});for(var W=new fr(J),st=W.attributes.position,ot=W.index.array,G=0;G<ot.length;G+=3)l.tri([st.getX(ot[G]),h,st.getY(ot[G])],[st.getX(ot[G+1]),h,st.getY(ot[G+1])],[st.getX(ot[G+2]),h,st.getY(ot[G+2])],"#a6a6a2");for(var C=0;C<m;C++){var X=d[C],Q=d[(C+1)%m],q=Math.hypot(Q[0]-X[0],Q[1]-X[1]);if(!(q<90))for(var ct=-(Q[1]-X[1])/q*(p>0?1:-1),ut=(Q[0]-X[0])/q*(p>0?1:-1),dt=0;dt<Math.round(q/95);dt++){var Rt=(dt+.5)/Math.round(q/95),j=X[0]+(Q[0]-X[0])*Rt+ct*24,I=X[1]+(Q[1]-X[1])*Rt+ut*24;Gh(d,j,I)&&Gh(d,j+10,I+8)&&Gh(d,j-10,I-8)&&l.box(j-8,j+8,h,h+9,I-6,I+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(K){if(K[3]===a.id){var lt=i.vx(K[0]),_t=i.vz(K[1]),xt=Math.cos(K[2]),Ct=Math.sin(K[2]),Lt=function($,Se){return[lt+xt*$-Ct*Se,_t+Ct*$+xt*Se]};l.poly([Lt(3,-5),Lt(9,-5),Lt(9,5),Lt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Lt(3,-3.2),Lt(3.4,-3.2),Lt(3.4,3.2),Lt(3,3.2)],0,8.4,"#5a4336"),l.poly([Lt(.5,-5),Lt(9,-5),Lt(9,5),Lt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var V=[i.put(o[a.pal].mesh(te("#ffffff",{map:r[a.pal],side:ge,roughness:.85}))),i.put(l.mesh())],w=d.map(function(K){return K[0]}),z=d.map(function(K){return K[1]});i.cityB.push({m:V,o:1,min:[Math.min.apply(0,w)-6,0,Math.min.apply(0,z)-6],max:[Math.max.apply(0,w)+6,h+8,Math.max.apply(0,z)+6]})});var s=new Oe;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function Gh(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(P,tt){return(tt||document).querySelector(P)},e=function(P,tt){return Array.prototype.slice.call((tt||document).querySelectorAll(P))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),d=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},p=null,S=null,f="all",g=function(){},b=function(){};c.forEach(function(P){u[P.getAttribute("data-gp-obj")]=P.getAttribute("data-status")||""});var M;try{M=new Xl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{M=null}if(!M||!M.getContext()){i.classList.add("is-nogl"),di(null);return}var v=d.matches||(navigator.hardwareConcurrency||8)<=4;M.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1.6:2)),M.outputColorSpace=Un,M.toneMapping=Ia,M.toneMappingExposure=1,M.shadowMap.enabled=!0,M.shadowMap.type=Dr,M.shadowMap.autoUpdate=!1,M.setClearColor(0,0),M.domElement.className="gp__gl",M.domElement.setAttribute("aria-hidden","true"),r.insertBefore(M.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:M.info,get scene(){return y},get camera(){return x},get controls(){return F},view:function(P,tt,rt,et,ht){var Et=new nt(P,0,tt);F.target.copy(Et),x.position.set(P+rt*Math.sin(ht)*Math.sin(et),rt*Math.cos(ht),tt+rt*Math.sin(ht)*Math.cos(et)),F.update(),ot=!0},tile:function(P,tt,rt,et,ht,Et){M.setPixelRatio(1),M.setSize(ht,Et,!1),O(),x.aspect=P/tt,x.setViewOffset(P,tt,rt,et,ht,Et),x.updateProjectionMatrix(),M.render(y,x);var gt=M.domElement.toDataURL("image/png");return x.clearViewOffset(),x.updateProjectionMatrix(),gt},quality:function(){R.shadow.mapSize.set(8192,8192),R.shadow.map&&R.shadow.map.dispose(),R.shadow.map=null,M.shadowMap.needsUpdate=!0},project:function(P,tt){x.aspect=P/tt,x.clearViewOffset(),x.updateProjectionMatrix(),y.updateMatrixWorld(!0);var rt={parts:{},pins:{},tags:{},dirs:{}},et=new nt;function ht(Et){return Et.project(x),[+((Et.x*.5+.5)*P).toFixed(1),+((-Et.y*.5+.5)*tt).toFixed(1)]}return Object.keys(B).forEach(function(Et){B[Et].forEach(function(gt){if(!(gt.isInstancedMesh||!gt.geometry||!gt.geometry.attributes.position))for(var It=Et+"|"+(gt.userData.part||Et),Dt=gt.geometry.attributes.position,kt=rt.parts[It]=rt.parts[It]||[],Qt=Math.max(1,Math.floor(Dt.count/400)),ue=0;ue<Dt.count;ue+=Qt)et.fromBufferAttribute(Dt,ue).applyMatrix4(gt.matrixWorld),kt.push(ht(et))})}),Object.keys(J).forEach(function(Et){rt.pins[Et]=ht(J[Et].clone())}),Object.keys(W).forEach(function(Et){rt.tags[Et]=ht(W[Et].clone())}),Object.keys(D.extdir||{}).forEach(function(Et){var gt=D.extdir[Et],It=J.b41.clone(),Dt=J.b41.clone();Dt.x+=gt[0]*400,Dt.z+=gt[1]*400;var kt=ht(It),Qt=ht(Dt);rt.dirs[Et]=+Math.atan2(Qt[1]-kt[1],Qt[0]-kt[0]).toFixed(3)}),rt}});var E=new fe("#e4ebef"),y=new Ir;y.fog=new sa(E,4200,10500);function _(){y.environment=new Is(M).fromScene(new jl,.04).texture}_(),y.environmentIntensity=.5;var x=new Gn(30,1,10,16e3);y.add(new Ea(14543350,6251088,.75));var R=new bs(16772300,2.9);R.position.set(-1250,1150,900),R.castShadow=!0,R.shadow.mapSize.set(v?2048:4096,v?2048:4096);var T=R.shadow.camera;T.left=-2700,T.right=2700,T.top=1500,T.bottom=-1500,T.near=100,T.far=5200,R.shadow.bias=-3e-4,R.shadow.normalBias=2.2,y.add(R),y.add(R.target);var A=new bs(14279922,.95);A.position.set(620,330,-1300),y.add(A);var F=new ql(x,M.domElement);F.enableDamping=!0,F.dampingFactor=.09,F.minDistance=160,F.maxDistance=5200,F.minPolarAngle=.12,F.maxPolarAngle=1.25,F.zoomToCursor=!0,F.zoomSpeed=1.2;var Z=F._updateZoomParameters;F._updateZoomParameters=function(P,tt){var rt=this._pointers.length>1;Z.call(this,P-(rt?window.scrollX:0),tt-(rt?window.scrollY:0))},M.domElement.style.touchAction="pan-y";var D,U,H,k=1600,L=[],B={},J={},W={},st=e(".gp-tag",i),ot=!0;function G(P,tt,rt,et,ht,Et){return function(gt,It,Dt){var kt=jn(ht||3);gt.fillStyle=P,gt.fillRect(0,0,It,Dt);for(var Qt=0;Qt<rt;Qt++){var ue=(kt()-.5)*tt;gt.fillStyle="rgba("+(ue>0?"255,255,255,":"0,0,0,")+Math.abs(ue).toFixed(3)+")",gt.fillRect(kt()*It,kt()*Dt,et*(.5+kt()),et*(.5+kt()))}Et&&Et(gt,It,Dt,kt)}}function C(P,tt,rt,et){return G(P,.12,900,2,9,function(ht,Et,gt){ht.strokeStyle=tt,ht.lineWidth=1.5;for(var It=0;It<=gt;It+=et)ht.beginPath(),ht.moveTo(0,It),ht.lineTo(Et,It),ht.stroke();for(var Dt=0;Dt*et<gt;Dt++)for(var kt=Dt%2*rt/2;kt<=Et;kt+=rt)ht.beginPath(),ht.moveTo(kt,Dt*et),ht.lineTo(kt,Dt*et+et),ht.stroke()})}var X={};function Q(){X.grass=de(256,256,G("#80a458",.2,5e3,2.2,5),1/70,1/70),X.meadow=de(1024,1024,G("#84a259",.15,26e3,2.4,6,function(P,tt,rt,et){for(var ht=0;ht<46;ht++){var Et=et()*tt,gt=et()*rt,It=60+et()*190,Dt=et(),kt=P.createRadialGradient(Et,gt,0,Et,gt,It),Qt=Dt<.35?"166,170,98":Dt<.7?"110,146,72":"132,160,84";kt.addColorStop(0,"rgba("+Qt+",.5)"),kt.addColorStop(1,"rgba("+Qt+",0)");for(var ue=-tt;ue<=tt;ue+=tt)for(var $t=-rt;$t<=rt;$t+=rt)P.save(),P.translate(ue,$t),P.fillStyle=kt,P.fillRect(Et-It,gt-It,It*2,It*2),P.restore()}}),1,1),X.asphalt=de(256,256,G("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.road=de(256,256,G("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.paving=de(256,256,C("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),X.deck=de(256,256,C("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),X.sand=de(256,256,G("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),X.court=de(256,256,G("#79b356",.07,1500,2,11,function(P,tt,rt){P.fillStyle="rgba(255,255,255,.09)";for(var et=0;et<tt;et+=64)P.fillRect(et,0,32,rt)}),1/36,1/36),X.lawn=de(256,256,G("#7ba453",.2,5e3,2,15),1,1),X.pavers=de(256,256,C("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),X.wood=de(256,256,G("#b08a62",.12,2500,2,16,function(P,tt,rt){P.fillStyle="rgba(70,45,25,.35)";for(var et=0;et<rt;et+=21)P.fillRect(0,et,tt,2)}),1,1),X.stone=de(256,256,C("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),X.curb=de(32,32,G("#d3cfc6",.06,60,2,21),1,1),X.dirt=de(256,256,G("#bfa980",.18,6e3,2.4,17),1,1),X.dogs=de(256,256,G("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(P){X[P].repeat.set(1,1)}),X.gravel=de(256,256,G("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function q(P){return P-U}function ct(P){return-(P-H)}function ut(P){return P-H}function dt(P){var tt=new ci;return P.forEach(function(rt,et){et?tt.lineTo(q(rt[0]),ct(rt[1])):tt.moveTo(q(rt[0]),ct(rt[1]))}),tt}function Rt(P,tt){var rt=dt(P);return(tt||[]).forEach(function(et){var ht=new ji;et.forEach(function(Et,gt){gt?ht.lineTo(q(Et[0]),ct(Et[1])):ht.moveTo(q(Et[0]),ct(Et[1]))}),rt.holes.push(ht)}),rt}function j(P,tt,rt){if(!P.length)return null;var et=new fr(P);et.rotateX(-Math.PI/2);var ht=new be(et,tt);return ht.position.y=rt,ht.receiveShadow=!0,y.add(ht),ht}function I(P,tt,rt,et){var ht=[];P.forEach(function(It){var Dt=q(It[0]),kt=ut(It[1]),Qt=q(It[2]),ue=ut(It[3]),$t=Qt-Dt,At=ue-kt,me=Math.hypot($t,At)||1,Ge=-At/me*tt/2,Ve=$t/me*tt/2;ht.push(Dt+Ge,rt,kt+Ve,Qt+Ge,rt,ue+Ve,Qt-Ge,rt,ue-Ve,Dt+Ge,rt,kt+Ve,Qt-Ge,rt,ue-Ve,Dt-Ge,rt,kt-Ve)});var Et=new Ke;Et.setAttribute("position",new ce(ht,3)),Et.computeVertexNormals();var gt=new be(Et,et);return gt.receiveShadow=!0,y.add(gt),gt}var V={},w={},z=null,K=function(){return 0},lt={TX:X,vx:q,vz:ut,lite:v,brick:!v,get scene(){return y},get cx(){return U},get cy(){return H},gy:function(P,tt){return K(P,tt)},put:function(P){return P&&y.add(P),P},register:function(P,tt){Ut(P,tt)},anchor:function(P,tt,rt,et){J[P]=new nt(tt,rt,et)},net:function(P,tt){return z=z||de(64,64,function(rt){rt.clearRect(0,0,64,64),rt.strokeStyle="#fff",rt.lineWidth=5;for(var et=0;et<=64;et+=32)rt.beginPath(),rt.moveTo(et,0),rt.lineTo(et,64),rt.stroke(),rt.beginPath(),rt.moveTo(0,et),rt.lineTo(64,et),rt.stroke()},1,1),te(P,{map:z,transparent:!0,opacity:tt,depthWrite:!1,side:ge})},roofTex:function(P){return V[P]=V[P]||(P==="seam"?de(128,128,function(tt,rt,et){tt.fillStyle="#ffffff",tt.fillRect(0,0,rt,et);for(var ht=0;ht<rt;ht+=32)tt.fillStyle="rgba(0,0,0,.35)",tt.fillRect(ht,0,3,et),tt.fillStyle="rgba(255,255,255,.6)",tt.fillRect(ht+3,0,2,et)},1,1):de(256,256,function(tt,rt,et){var ht=jn(4);tt.fillStyle="#f4f2ee",tt.fillRect(0,0,rt,et);for(var Et=0;Et<16;Et++)for(var gt=0;gt<12;gt++)tt.fillStyle="rgba(0,0,0,"+(ht()*.13).toFixed(3)+")",tt.fillRect(gt*21.3+Et%2*10,Et*16,20,15);tt.fillStyle="rgba(0,0,0,.16)";for(var It=0;It<et;It+=16)tt.fillRect(0,It,rt,2)},1,1))},numTex:function(P){return w[P]=w[P]||de(256,192,function(tt,rt,et){tt.clearRect(0,0,rt,et),tt.font="900 166px Arial, sans-serif",tt.textAlign="center",tt.textBaseline="middle",tt.fillStyle="#7f1226";for(var ht=11;ht>0;ht--)tt.fillText(P,rt/2-ht,et*.53+ht);tt.fillStyle="#cf2340",tt.fillText(P,rt/2,et*.53)},1,1,!0)}};function _t(P){D=P,U=P.center[0],H=P.center[1],Bh.aniso=Math.min(8,M.capabilities.getMaxAnisotropy()),K=fd(P.tin),R.target.position.set(q(1e3),0,150),R.position.copy(R.target.position).add(new nt(-1050,1450,1e3)),Q(),zt(P),oe(P),_e(P),dd(lt,P),md(lt,P),pd(lt,P),P.water.forEach(function(et){var ht=j([dt(et.q)],te("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),et.z+1.15);ht.userData={id:et.id,flat:!0,base:new fe("#2fa6cc")},Ut(et.id,ht)});var tt=P.water[0],rt=new Oe;tt.q.forEach(function(et,ht){var Et=tt.q[(ht+1)%4];rt.bar([q(et[0]),tt.z+1.1,ut(et[1])],[q(Et[0]),tt.z+1.1,ut(Et[1])],1.6,"#f4f1ea")}),y.add(rt.mesh()),ud(lt,P.houses),Ed(lt,P),Td(lt,P),Ad(lt,P),Rd(lt,P),Cd(lt,P),yd(lt,P),gd(lt,P),_d(lt,P),vd(lt,P),xd(lt,P),Md(lt,P),bd(lt,P),Sd(lt,P),Y(P),N(P),Object.keys(P.anchors).forEach(function(et){var ht=P.anchors[et];J[et]=new nt(q(ht[0]),ht[2],ut(ht[1]))}),Object.keys(P.tags).forEach(function(et){var ht=P.tags[et];W[et]=new nt(q(ht[0]),ht[2],ut(ht[1]))})}var xt=null;function Ct(P){var tt=xt.wl;if(P<=tt[0][1])return tt[0][0];for(var rt=1;rt<tt.length;rt++)if(P<=tt[rt][1]){var et=(P-tt[rt-1][1])/(tt[rt][1]-tt[rt-1][1]);return tt[rt-1][0]+et*(tt[rt][0]-tt[rt-1][0])}return tt[tt.length-1][0]}function Lt(P){var tt=xt.H,rt=xt.B,et=xt.C;if(P<=0)return-tt-4-Math.min(-P,300)*.06;if(P<=rt)return-tt-4+6*P/rt;if(P<=rt+et){var ht=(P-rt)/et;return ht=ht*ht*(3-2*ht),-tt+2+(tt-2)*ht}return 0}var $=-7e3,Se=8200,Nt=-4600,ae=5600;function zt(P){xt=P.coast;for(var tt=xt.B+xt.C,rt=[],et=Nt;et<=ae;et+=30)rt.push(et);var ht=new ci;rt.forEach(function(Bn,Sr){var Er=q(Ct(Bn)+tt),an=-ut(Bn);Sr?ht.lineTo(Er,an):ht.moveTo(Er,an)}),ht.lineTo(q(Se),-ut(ae)),ht.lineTo(q(Se),-ut(Nt));var Et=X.meadow.clone();Et.repeat.set(1/900,1/900),Et.needsUpdate=!0,j([ht],te("#ffffff",{map:Et}),-.6);var gt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],It=[],Dt=[],kt=[],Qt=[],ue=new fe,$t=jn(77),At=new fe("#e8d6a6"),me=new fe("#c9b78c"),Ge=new fe("#5f8c8a"),Ve=new fe("#c4a273"),je=new fe("#7f8d52"),Sn=new fe("#8aa35b");rt.forEach(function(Bn){var Sr=Ct(Bn),Er=Math.sin(Bn/37)*.5+Math.sin(Bn/13.7+1.3)*.5;gt.forEach(function(an){var Gs=Lt(an);if(an>xt.B&&an<tt&&(Gs+=Er*2.2*Math.sin(Math.PI*(an-xt.B)/xt.C)),It.push(q(Sr+an),Gs,ut(Bn)),kt.push((Sr+an)/60,Bn/60),an<-60)ue.copy(Ge).lerp(me,Math.max(0,(an+900)/840)*.6);else if(an<xt.B*.62)ue.copy(me).lerp(At,Math.max(0,(an+60)/(60+xt.B*.62)));else if(an<xt.B+4)ue.copy(At);else if(an<tt-4){var Pd=(an-xt.B)/xt.C,Ld=Math.sin(an*.9+Bn*.004)*.5+.5;ue.copy(Ve).lerp(je,Pd>.78?.75:.12+.2*Ld+($t()-.5)*.15)}else ue.copy(Sn);Dt.push(ue.r,ue.g,ue.b)})});for(var se=gt.length,Re=0;Re<rt.length-1;Re++)for(var we=0;we<se-1;we++){var Ce=Re*se+we,Ne=Ce+1,Zt=Ce+se,le=Zt+1;Qt.push(Ce,Zt,Ne,Ne,Zt,le)}var qt=new Ke;if(qt.setAttribute("position",new ce(It,3)),qt.setAttribute("color",new ce(Dt,3)),qt.setAttribute("uv",new ce(kt,2)),qt.setIndex(Qt),qt.computeVertexNormals(),qt.attributes.normal.getY(0)<0){for(var Ue=0;Ue<Qt.length;Ue+=3){var pn=Qt[Ue+1];Qt[Ue+1]=Qt[Ue+2],Qt[Ue+2]=pn}qt.setIndex(Qt),qt.computeVertexNormals()}X.terr=X.terr||de(256,256,G("#ffffff",.12,6e3,1.8,41),1,1);var En=new be(qt,te("#ffffff",{vertexColors:!0,map:X.terr}));En.receiveShadow=!0,y.add(En);var mn=de(256,256,function(Bn,Sr,Er){Bn.fillStyle="#ffffff",Bn.fillRect(0,0,Sr,Er);for(var an=jn(5),Gs=0;Gs<140;Gs++)Bn.fillStyle="rgba(255,255,255,"+(.25+an()*.3)+")",Bn.globalAlpha=1,Bn.fillStyle=an()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",Bn.fillRect(an()*Sr,an()*Er,10+an()*40,1.5+an()*2)},1/140,1/140),gn=new Dn(14e3,ae-Nt);gn.rotateX(-Math.PI/2);for(var Wn=gn.attributes.uv,On=0;On<Wn.count;On++)Wn.setXY(On,Wn.getX(On)*14e3,Wn.getY(On)*(ae-Nt));var ti=new be(gn,te("#2a7fb0",{map:mn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));ti.position.set(q(Ct(400)-7e3+20),-xt.H-.5,ut((Nt+ae)/2)),ti.renderOrder=2,y.add(ti);for(var Te=[],ei=xt.B*.58,Cn=Nt;Cn<ae;Cn+=30){var Nn=Ct(Cn)+ei,nr=Ct(Cn+30)+ei,sc=2.2+Math.sin(Cn/50)*1.2,Zr=-xt.H-.25;Te.push(q(Nn-sc),Zr,ut(Cn),q(nr-sc),Zr,ut(Cn+30),q(nr+1),Zr,ut(Cn+30),q(Nn-sc),Zr,ut(Cn),q(nr+1),Zr,ut(Cn+30),q(Nn+1),Zr,ut(Cn))}var ac=new Ke;ac.setAttribute("position",new ce(Te,3)),ac.computeVertexNormals();var Xh=new be(ac,te("#ffffff",{transparent:!0,opacity:.7,side:ge,depthWrite:!1}));Xh.renderOrder=3,y.add(Xh)}function Xe(P){var tt={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[P],rt=tt.length<2;return de(256,256,G(tt[0],.12,4e3,1.6,P.length*7,function(et,ht,Et,gt){if(rt)for(var It=0;It<(P==="dry"?900:1500);It++){et.fillStyle=P==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][It%2]:P==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][It%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][It%3];var Dt=1.5+gt()*2.5;et.fillRect(gt()*ht,gt()*Et,Dt,Dt)}else for(var kt=0;kt<Et;kt+=8)et.fillStyle=tt[1],et.fillRect(0,kt,ht,3),et.fillStyle=tt[2],et.fillRect(0,kt+4,ht,2);if(P==="yellow"||P==="flower")for(var Qt=0;Qt<900;Qt++)et.fillStyle=P==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",et.fillRect(gt()*ht,Math.floor(gt()*Et/8)*8+1,2,2);if(P==="steppe")for(var ue=0;ue<400;ue++)et.fillStyle=gt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",et.fillRect(gt()*ht,gt()*Et,3,3)}),1/150,1/150)}function oe(P){var tt={};P.fields.forEach(function(et){et.c||(tt[et.k]=tt[et.k]||[]).push(dt(et.o))});var rt={};P.fields.forEach(function(et){if(!et.c)return;var ht=rt[et.k]=rt[et.k]||{p:[],c:[],u:[]},Et=[[0,.9],[.5,.8],[.8,.35],[1,0]],gt=et.o.length;function It(Qt,ue){var $t=et.o[Qt%gt],At=et.c[0]+($t[0]-et.c[0])*ue[0],me=et.c[1]+($t[1]-et.c[1])*ue[0];ht.p.push(q(At),-.4,ut(me)),ht.c.push(1,1,1,ue[1]),ht.u.push(At,me)}for(var Dt=0;Dt<gt;Dt++)for(var kt=0;kt<3;kt++)It(Dt+1,Et[kt+1]),It(Dt,Et[kt+1]),It(Dt,Et[kt]),kt&&(It(Dt+1,Et[kt]),It(Dt+1,Et[kt+1]),It(Dt,Et[kt]))}),Object.keys(rt).forEach(function(et){for(var ht=rt[et],Et=new Ke,gt=[],It=0;It<ht.p.length/3;It++)gt.push(0,1,0);Et.setAttribute("position",new ce(ht.p,3)),Et.setAttribute("normal",new ce(gt,3)),Et.setAttribute("color",new ce(ht.c,4)),Et.setAttribute("uv",new ce(ht.u,2));var Dt=new be(Et,te("#ffffff",{map:Xe(et),vertexColors:!0,transparent:!0,depthWrite:!1,side:ge}));Dt.receiveShadow=!0,y.add(Dt)}),Object.keys(tt).forEach(function(et){j(tt[et],te("#ffffff",{map:Xe(et)}),-.25)})}function _e(P){var tt=P.descent;if(tt){var rt=Ct(tt.y),et=tt.x0-rt,ht=tt.x1-rt,Et=30,gt=(et-ht)/Et,It=new Ln(gt+.6,2.2,tt.w);It.translate(0,-1.1,0);var Dt=new fn(It,te("#e9e5dc",{roughness:.8}),Et),kt=new Ln(gt+.6,4.5,1.4);kt.translate(0,.6,0);for(var Qt=new fn(kt,te("#cfcac0"),Et*2),ue=new Qe,$t=0;$t<Et;$t++){var At=et-($t+.5)*gt,me=Lt(At)+.9;ue.position.set(q(rt+At),me,ut(tt.y)),ue.rotation.set(0,0,0),ue.updateMatrix(),Dt.setMatrixAt($t,ue.matrix),[-1,1].forEach(function(Ge,Ve){ue.position.set(q(rt+At),me,ut(tt.y+Ge*(tt.w/2+.7))),ue.updateMatrix(),Qt.setMatrixAt($t*2+Ve,ue.matrix)})}Dt.castShadow=Dt.receiveShadow=Qt.castShadow=!0,y.add(Dt),y.add(Qt),Ut("sea-descent",Dt),Dt.userData={id:"sea-descent"}}}function Y(P){var tt=jn(21);function rt(Zt){for(var le=[],qt=0;qt<Zt;qt++){var Ue=.5+tt()*.32,pn=new ya(Ue,1);pn.deleteAttribute("normal"),pn.deleteAttribute("uv"),pn=id(pn),pn.translate((tt()-.5)*.75,(tt()-.35)*.6,(tt()-.5)*.75),le.push(pn)}for(var En=xr(le),mn=En.attributes.position,gn=0;gn<mn.count;gn++){var Wn=mn.getX(gn),On=mn.getY(gn),ti=mn.getZ(gn),Te=1+.09*Math.sin(Wn*9.1+On*4.3)*Math.cos(ti*7.7-On*3.1);mn.setXYZ(gn,Wn*Te,On*Te,ti*Te)}return En.computeVertexNormals(),En}function et(){return xr([new ur(.45,.42,8).translate(0,.5,0),new ur(.38,.36,8).translate(0,.68,0),new ur(.28,.3,8).translate(0,.84,0),new ur(.15,.22,7).translate(0,.98,0)])}var ht=P.trees,Et=ht.filter(function(Zt){return!Zt[3]}),gt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],It=ht.filter(function(Zt){return Zt[3]===1}),Dt=ht.filter(function(Zt){return Zt[3]===2||Zt[3]===4}),kt=ht.filter(function(Zt){return Zt[3]===3}),Qt=It.filter(function(Zt,le){return le%10>-1}),ue=It.filter(function(Zt,le){return le%10<0}),$t=new Qe,At=new fe,me=new qi(.5,.75,1,6);me.translate(0,.5,0);var Ge=new fn(me,te("#5a4431"),ht.length-Dt.length),Ve=new fn(rt(5),te("#ffffff",{roughness:.95}),Et.length),je=new fn(rt(2),te("#ffffff",{roughness:.95}),ue.length),Sn=new fn(et(),te("#ffffff",{roughness:.95,flatShading:!0}),Qt.length),se=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Re=0;Et.forEach(function(Zt,le){var qt=Zt[2]*1.25,Ue=6+qt*.7;$t.position.set(q(Zt[0]),K(Zt[0],Zt[1]),ut(Zt[1])),$t.rotation.set(0,le*1.7,0),$t.scale.set(qt*.12,Ue,qt*.12),$t.updateMatrix(),Ge.setMatrixAt(Re++,$t.matrix),$t.position.y+=Ue+qt*.7,$t.scale.set(qt,qt*1.05,qt),$t.updateMatrix(),Ve.setMatrixAt(le,$t.matrix),Ve.setColorAt(le,At.set(gt[le*7%gt.length]))}),ue.forEach(function(Zt,le){var qt=19+Zt[2]*2.3,Ue=6.4+Zt[2]*.6;$t.position.set(q(Zt[0]),K(Zt[0],Zt[1]),ut(Zt[1])),$t.rotation.set(0,le*2.3,0),$t.scale.set(Ue*.09,qt*.86,Ue*.09),$t.updateMatrix(),Ge.setMatrixAt(Re++,$t.matrix),$t.position.y+=qt-Ue*.5,$t.scale.set(Ue,Ue*.8,Ue),$t.updateMatrix(),je.setMatrixAt(le,$t.matrix),je.setColorAt(le,At.set(se[le*3%se.length]))}),Qt.forEach(function(Zt,le){var qt=22+Zt[2]*3,Ue=Zt[2]*1.6;$t.position.set(q(Zt[0]),K(Zt[0],Zt[1]),ut(Zt[1])),$t.rotation.set(0,le*2.1,0),$t.scale.set(Ue*.07,qt*.5,Ue*.07),$t.updateMatrix(),Ge.setMatrixAt(Re++,$t.matrix),$t.position.y+=-qt*.12,$t.scale.set(Ue,qt,Ue),$t.updateMatrix(),Sn.setMatrixAt(le,$t.matrix),Sn.setColorAt(le,At.set(se[le*5%se.length]))});var we=new fn(rt(3),te("#ffffff",{roughness:1}),Dt.length),Ce=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Dt.forEach(function(Zt,le){var qt=Zt[2]*1.25;$t.position.set(q(Zt[0]),(Zt[4]===void 0?K(Zt[0],Zt[1]):Zt[4])+qt*.42,ut(Zt[1])),$t.rotation.set(0,le*1.3,0),$t.scale.set(qt,qt*.72,qt),$t.updateMatrix(),we.setMatrixAt(le,$t.matrix),we.setColorAt(le,At.set(Zt[3]===4?gt[le%gt.length]:Ce[le*3%Ce.length]))});var Ne=new fn(rt(4),te("#ffffff",{roughness:.95}),kt.length);kt.forEach(function(Zt,le){var qt=Zt[2]*1.1,Ue=8;$t.position.set(q(Zt[0]),K(Zt[0],Zt[1]),ut(Zt[1])),$t.rotation.set(0,le*2.7,0),$t.scale.set(qt*.1,Ue,qt*.1),$t.updateMatrix(),Ge.setMatrixAt(Re++,$t.matrix),$t.position.y+=Ue+qt*1.9,$t.scale.set(qt*.62,qt*2.5,qt*.62),$t.updateMatrix(),Ne.setMatrixAt(le,$t.matrix),Ne.setColorAt(le,At.set(gt[le*5%gt.length]))}),[Ge,Ve,je,Sn,we,Ne].forEach(function(Zt){Zt.castShadow=!0,Zt.receiveShadow=!0,y.add(Zt)})}function N(P){if(!P.cars.length)return;function tt(se,Re,we){var Ce=new ci;se.forEach(function(Zt,le){le?Ce.lineTo(Zt[0],Zt[1]):Ce.moveTo(Zt[0],Zt[1])});var Ne=new ys(Ce,{depth:Re,bevelEnabled:!!we,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Ne.translate(0,0,-Re/2),Ne}function rt(){var se=new ci;se.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(we){for(var Ce=0;Ce<=6;Ce++){var Ne=Math.PI-Ce*Math.PI/6;se.lineTo(we+3*Math.cos(Ne),1.5+3*Math.sin(Ne))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(we){se.lineTo(we[0],we[1])});var Re=new ys(se,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return Re.translate(0,0,-4.8),Re}function et(se){var Re=[],we=[],Ce=[],Ne=[],Zt=new fe;se.forEach(function(qt){var Ue=[qt[1][0]-qt[0][0],qt[1][1]-qt[0][1],qt[1][2]-qt[0][2]],pn=[qt[2][0]-qt[0][0],qt[2][1]-qt[0][1],qt[2][2]-qt[0][2]],En=[Ue[1]*pn[2]-Ue[2]*pn[1],Ue[2]*pn[0]-Ue[0]*pn[2],Ue[0]*pn[1]-Ue[1]*pn[0]],mn=Math.hypot(En[0],En[1],En[2])||1;Zt.set(qt[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(gn){Re.push(qt[gn][0],qt[gn][1],qt[gn][2]),we.push(En[0]/mn,En[1]/mn,En[2]/mn),Ce.push(0,0),Ne.push(Zt.r,Zt.g,Zt.b)})});var le=new Ke;return le.setAttribute("position",new ce(Re,3)),le.setAttribute("normal",new ce(we,3)),le.setAttribute("uv",new ce(Ce,2)),se[0][4]&&le.setAttribute("color",new ce(Ne,3)),le}function ht(se,Re,we,Ce,Ne,Zt,le,qt){var Ue=[Re,we,Ce],pn=[Re,we,-Ce],En=[se,we,-Ce],mn=[se,we,Ce],gn=[Zt,le,qt],Wn=[Zt,le,-qt],On=[Ne,le,-qt],ti=[Ne,le,qt];return[[Ue,pn,Wn,gn],[pn,En,On,Wn],[En,mn,ti,On],[mn,Ue,gn,ti],[gn,Wn,On,ti]]}function Et(se,Re,we,Ce,Ne){var Zt=[[se,6.3,Ne*5.03],[Re,6.3,Ne*5.03],[Ce,9.6,Ne*4.13],[we,9.6,Ne*4.13]];return Ne>0?Zt:[Zt[1],Zt[0],Zt[3],Zt[2]]}var gt=[];[1,-1].forEach(function(se){gt.push(Et(-9.7,-7.6,-6.2,-5.3,se),Et(-2.3,-1.6,-2.1,-1.5,se),Et(6.6,7.2,1.3,1.9,se))});var It=xr([rt(),et(ht(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(gt))]),Dt=et(ht(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),kt=xr([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(se){return new qi(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(se[0],2.3,se[1]).toNonIndexed()}));function Qt(se,Re,we,Ce,Ne,Zt,le){var qt=[[se,Re,Ne],[se,Re,Ce],[se,we,Ce],[se,we,Ne],Zt];return le>0?qt:[qt[1],qt[0],qt[3],qt[2],Zt]}var ue=[Qt(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),Qt(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),Qt(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),Qt(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),Qt(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),Qt(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(se){for(var Re=0;Re<3;Re++){var we=Re*Math.PI/3,Ce=1.35,Ne=se[1]*5.6,Zt=function(qt){return[se[0]+Ce*Math.cos(qt),2.3+Ce*Math.sin(qt),Ne]},le=[[se[0],2.3,Ne],Zt(we*2),Zt(we*2+Math.PI/3),Zt(we*2+2*Math.PI/3),"#aab0b5"];ue.push(se[1]>0?le:[le[0],le[3],le[2],le[1],le[4]])}});var $t=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],At=new fn(It,te("#ffffff",{roughness:.36,metalness:.22}),P.cars.length),me=new fn(Dt,te("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),P.cars.length),Ge=new fn(kt,te("#1b1d20"),P.cars.length),Ve=new fn(et(ue),te("#ffffff",{vertexColors:!0,roughness:.4}),P.cars.length),je=new Qe,Sn=new fe;P.cars.forEach(function(se,Re){je.position.set(q(se[0]),K(se[0],se[1])+.4,ut(se[1])),je.rotation.set(0,-se[2],0),je.scale.set(.74,.8,.76);var we=Math.cos(se[2]),Ce=Math.sin(se[2]);je.rotation.z=Math.atan2(K(se[0]+we*8,se[1]+Ce*8)-K(se[0]-we*8,se[1]-Ce*8),16),je.rotation.order="YXZ",je.updateMatrix(),At.setMatrixAt(Re,je.matrix),me.setMatrixAt(Re,je.matrix),Ge.setMatrixAt(Re,je.matrix),Ve.setMatrixAt(Re,je.matrix),At.setColorAt(Re,Sn.set($t[se[3]]))}),[At,me,Ge].forEach(function(se){se.castShadow=!0,y.add(se)}),y.add(Ve)}function pt(P,tt){for(var rt=0,et=0,ht=0,Et=0,gt=P.length;Et<gt;Et++){var It=P[Et],Dt=P[(Et+1)%gt],kt=It[0]*Dt[1]-Dt[0]*It[1];rt+=kt,et+=(It[0]+Dt[0])*kt,ht+=(It[1]+Dt[1])*kt}return Math.abs(rt)<1e-6?(et=P[0][0],ht=P[0][1]):(et/=3*rt,ht/=3*rt),new nt(q(et),tt,ut(ht))}function Ut(P,tt){(B[P]=B[P]||[]).push(tt),L.push(tt)}var Tt=0,Bt=0,Gt=0,yt=0;function bt(){return{w:r.clientWidth,h:r.clientHeight}}var Wt=new nt(1e9,0,0),it=0,wt;function Mt(){var P=bt(),tt=x.position.distanceTo(Wt)<2;M.setSize(P.w,P.h,!1),x.aspect=P.w/P.h,Ft(),ot=!0,it&&it!==P.w&&(tt&&!S&&yi(He(Kt())),clearTimeout(wt),wt=setTimeout(function(){S&&(yt=Math.max(0,Bs()-56),Bt=d.matches?0:s.offsetWidth+32,Os(S),ot=!0)},250)),it=P.w}function Xt(P,tt){var rt=bt();x.aspect=rt.w/rt.h,P>.5||tt>.5?x.setViewOffset(rt.w+P,rt.h+tt,P,tt,rt.w,rt.h):x.clearViewOffset(),x.zoom=rt.h/(rt.h+(tt>.5?tt:0)),x.updateProjectionMatrix()}function Ft(){Xt(Tt,Gt)}var Ht=Jn.degToRad(15.5),he=.8,Ee=new nt(Math.sin(he)*Math.sin(Ht),Math.cos(he),Math.sin(he)*Math.cos(Ht)),Ot=-1400,pe=3560;function Ae(P,tt,rt,et,ht){return{target:new nt(P,0,tt),dist:rt,dir:new nt(Math.sin(ht)*Math.sin(et),Math.cos(ht),Math.sin(ht)*Math.cos(et))}}function Kt(){if(d.matches)return Ae(300,100,4400,1.42,1.02);if(m.matches&&bt().w/bt().h<1.9)return Ae(280,60,4100,1.08,1.03);var P=bt(),tt=P.w/P.h,rt=Math.tan(Jn.degToRad(x.fov/2)),et=(pe-Ot)/2,ht=(et+40)/(rt*tt),Et=620/rt;return{target:new nt(q((Ot+pe)/2),0,-40),dist:Math.min(F.maxDistance,Math.max(ht,Et))}}function He(P){return Wt.copy(P.target).addScaledVector(P.dir||Ee,P.dist),P}function un(){var P=He(Kt());Kn(P.target,P.dist,P.dir||Ee)}function yi(P){F.target.copy(P.target),x.position.copy(P.target).addScaledVector(P.dir||Ee,P.dist),x.lookAt(P.target),F.update(),ot=!0}var Mn=null;function Kn(P,tt,rt){var et=rt||x.position.clone().sub(F.target).normalize(),ht={t:F.target.clone(),p:x.position.clone()},Et={t:P.clone(),p:P.clone().addScaledVector(et,tt)};if(n){F.target.copy(Et.t),x.position.copy(Et.p),F.update(),ot=!0;return}Mn={from:ht,to:Et,t0:performance.now(),dur:950}}function nc(P){return P<.5?4*P*P*P:1-Math.pow(-2*P+2,3)/2}function Ha(){var P=F.target,tt=Jn.clamp(P.x,q(-1900),q(4300)),rt=Jn.clamp(P.z,-1300,1500);if(tt!==P.x||rt!==P.z||P.y!==0){var et=new nt(tt-P.x,-P.y,rt-P.z);P.add(et),x.position.add(et)}}function Wa(P){var tt=new oi;return(B[P]||[]).forEach(function(rt){tt.expandByObject(rt)}),tt}var Ii={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function Fs(P){var tt=Wa(P),rt={"sea-descent":[1.35,1,800,-300],sea:[1.15,1.08,760,0]}[P];if(rt&&J[P]){Kn(new nt(J[P].x+rt[3],0,J[P].z),rt[2],new nt(Math.sin(rt[1])*Math.sin(rt[0]),Math.cos(rt[1]),Math.sin(rt[1])*Math.cos(rt[0])));return}if(tt.isEmpty()){if(J[P])var et=Ii[P];Kn(new nt(J[P].x,0,J[P].z),et?340:520,et&&new nt(Math.sin(et[1])*Math.sin(et[0]),Math.cos(et[1]),Math.sin(et[1])*Math.cos(et[0])));return}var ht=tt.getCenter(new nt);ht.y=0;var Et=tt.getSize(new nt),gt=Ii[P],It=Jn.clamp(Math.max(Et.x,Et.z)*2.4+(gt?220:260),gt?300:380,1500);Kn(ht,It,gt&&new nt(Math.sin(gt[1])*Math.sin(gt[0]),Math.cos(gt[1]),Math.sin(gt[1])*Math.cos(gt[0])))}function Os(P){var tt=J[P],rt=bt(),et=Bt;if(tt){Xt(et,yt),tn.copy(tt).project(x);var ht=(tn.x*.5+.5)*rt.w,Et=(-tn.y*.5+.5)*rt.h;Ft(),(ht<40||ht>rt.w-et-(et?90:40)||Et<40||Et>rt.h-yt-40)&&Kn(new nt(tt.x,0,tt.z),x.position.distanceTo(F.target))}}function Bs(){if(!d.matches||document.fullscreenElement)return 0;var P=document.querySelector(".header"),tt=(P?P.offsetHeight:60)+8,rt=r.getBoundingClientRect(),et=window.innerHeight-10-s.offsetHeight,ht=rt.top;return Math.min(rt.bottom,et)-Math.max(ht,tt)<Math.min(rt.height,et-tt)-4&&(window.scrollBy({top:ht-tt,behavior:n?"auto":"smooth"}),ht=tt),Math.max(0,Math.min(rt.height-90,ht+rt.height-et))}function Wr(P){var tt=bt(),rt=P.map(function(Qt){return J[Qt]}).filter(Boolean),et=new nt(1e9,0,1e9),ht=new nt(-1e9,0,-1e9),Et,gt,It,Dt=Kt().dir||Ee;if(!rt.length)return;function kt(Qt,ue){return rt.every(function($t){tn.copy($t).project(Qt);var At=(tn.x*.5+.5)*tt.w,me=(-tn.y*.5+.5)*tt.h;return tn.z<1&&At>ue&&At<tt.w-ue&&me>ue&&me<tt.h-ue})}if(!kt(x,24)){for(rt.forEach(function(Qt){et.x=Math.min(et.x,Qt.x),et.z=Math.min(et.z,Qt.z),ht.x=Math.max(ht.x,Qt.x),ht.z=Math.max(ht.z,Qt.z)}),Et=et.clone().add(ht).multiplyScalar(.5),gt=x.clone(),gt.clearViewOffset(),gt.zoom=1,gt.aspect=tt.w/tt.h,gt.updateProjectionMatrix(),It=520;It<F.maxDistance&&(gt.position.copy(Et).addScaledVector(Dt,It),gt.lookAt(Et),gt.updateMatrixWorld(),!kt(gt,62));It*=1.06);Kn(Et,Math.min(It,F.maxDistance),Dt)}}function Mr(P){var tt=Mn?Mn.to.t:F.target,rt=Mn?Mn.to.p:x.position,et=rt.clone().sub(tt);Kn(tt.clone(),Jn.clamp(et.length()*P,F.minDistance,F.maxDistance),et.normalize())}var Xa=1300,tn=new nt,Ya=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],Xr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],Yr=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var P=[],tt=-168;tt<=168;tt+=21)for(var rt=-120;rt<=120;rt+=20)P.push([tt,rt]);Yr=Yr.concat(P.sort(function(et,ht){return Math.hypot(et[0],et[1])-Math.hypot(ht[0],ht[1])}))})();function Za(P){var tt=P.classList,rt=i.classList;return!tt.contains("gp-pin--infra")||tt.contains("is-active")||rt.contains("is-detail")||rt.contains("is-infra")}function ic(P,tt){var rt=tt.getBoundingClientRect(),et=[],ht=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(At){var me=At.getBoundingClientRect();me.width&&et.push([me.left-rt.left,me.top-rt.top,me.right-rt.left,me.bottom-rt.top])});var Et=et.length,gt=P.filter(function(At){return!At.el.classList.contains("gp-pin--ext")&&!At.el.classList.contains("is-active")&&Za(At.el)});gt.forEach(function(At){At.h=At.el.offsetHeight,At.w=At.el.offsetWidth});for(var It=0,Dt=!0;It<40&&Dt;It++)Dt=!1,gt.forEach(function(At,me){for(var Ge=me+1;Ge<gt.length;Ge++){var Ve=gt[Ge],je=Ve.x-At.x,Sn=Ve.y-At.y,se=Math.pow(Math.pow(Math.abs(je)*2/(At.w+Ve.w),2.6)+Math.pow(Math.abs(Sn)*2/(At.h+Ve.h),2.6),1/2.6)||.1,Re=1.03-se;Re<=.02||(je*=Re/se/2,Sn*=Re/se/2,At.x-=je,At.y-=Sn,Ve.x+=je,Ve.y+=Sn,At.mv=Ve.mv=1,Dt=!0)}});var kt=P.filter(function(At){return At.el.classList.contains("is-active")&&!At.el.classList.contains("gp-pin--ext")})[0];if(kt){var Qt=kt.el.offsetWidth/2,ue=kt.el.offsetHeight/2;gt.forEach(function(At){var me=At.y-kt.y;Math.abs(At.x-kt.x)<Qt+At.h/2-3&&Math.abs(me)<ue+At.h/2&&(At.y=kt.y+(me<0?-1:1)*(ue+At.h/2+2),At.mv=1)})}gt.forEach(function(At){At.mv&&(At.el.style.transform="translate3d("+At.x.toFixed(1)+"px,"+At.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),P.forEach(function(At){if(At.el.classList.contains("gp-pin--ext")){ht.push(At);return}if(Za(At.el)){var me=At.el.offsetWidth,Ge=At.el.offsetHeight;et.push([At.x-me/2,At.y-Ge/2,At.x+me/2,At.y+Ge/2])}});var $t=function(At){return At.el.classList.contains("is-active")?0:1};return ht.sort(function(At,me){return $t(At)-$t(me)||Ya.indexOf(At.el.getAttribute("data-gp-open"))-Ya.indexOf(me.el.getAttribute("data-gp-open"))}),ht.forEach(function(At){var me=At.el;if(!$t(At)){me.classList.remove("is-off","is-collapsed");var Ge=me.offsetWidth/2+6,Ve=me.offsetHeight/2+6,je=Math.max(Ge,Math.min(rt.width-Ge,At.x)),Sn=Math.max(Ve,Math.min(rt.height-Ve,At.y));et.slice(0,Et).forEach(function(Te){je-Ge<Te[2]&&je+Ge>Te[0]&&Sn-Ve<Te[3]&&Sn+Ve>Te[1]&&(Te[2]<rt.width/2&&Te[2]-Te[0]<80?je=Te[2]+Ge:Sn=Te[1]<rt.height/2?Te[3]+Ve:Te[1]-Ve)}),me.style.transform="translate3d("+je.toFixed(1)+"px,"+Sn.toFixed(1)+"px,0) translate(-50%,-50%)",et.push([je-Ge,Sn-Ve,je+Ge,Sn+Ve]);return}me.classList.contains("is-collapsed")||(me._w=me.offsetWidth,me._h=me.offsetHeight);for(var se=me._w||120,Re=me._h||36,we=0,Ce=0,Ne=!0,Zt=0;Zt<Xr.length&&Ne;Zt++){we=Xr[Zt][0]*se,Ce=Xr[Zt][1];var le=[At.x+we-se/2-3,At.y+Ce-Re/2-3,At.x+we+se/2+3,At.y+Ce+Re/2+3];Ne=le[0]<0||le[1]<0||le[2]>rt.width||le[3]>rt.height||et.some(function(Te){return le[0]<Te[2]&&le[2]>Te[0]&&le[1]<Te[3]&&le[3]>Te[1]})}var qt=!1,Ue=me.querySelector(".gp-pin__dir")?33:20;if(Ne&&At.alts){var pn=function(Te,ei,Cn){return!(Te[0]-ei<0||Te[1]-Cn<0||Te[0]+ei>rt.width||Te[1]+Cn>rt.height||et.some(function(Nn){return Te[0]-ei<Nn[2]&&Te[0]+ei>Nn[0]&&Te[1]-Cn<Nn[3]&&Te[1]+Cn>Nn[1]}))},En=At.alts().sort(function(Te,ei){return Math.hypot(Te[0]-At.x,Te[1]-At.y)-Math.hypot(ei[0]-At.x,ei[1]-At.y)}),mn=En.filter(function(Te){return pn(Te,se/2+3,Re/2+3)})[0];Ne=!mn,mn=mn||En.filter(function(Te){return pn(Te,22,20)})[0],mn?(we=mn[0]-At.x,Ce=mn[1]-At.y):qt=!0}else if(Ne){we=Ce=0;var gn=function(Te,ei,Cn){var Nn=[At.x+Te-Ue,At.y+ei-18,At.x+Te+Ue,At.y+ei+18];return Nn[0]<0||Nn[1]<0||Nn[2]>rt.width||Nn[3]>rt.height||et.slice(0,Cn).some(function(nr){return Nn[0]<nr[2]&&Nn[2]>nr[0]&&Nn[1]<nr[3]&&Nn[3]>nr[1]})},Wn=Yr.filter(function(Te){return!gn(Te[0],Te[1],et.length)})[0];Wn?(we=Wn[0],Ce=Wn[1]):qt=gn(0,0,Et)}if(me.classList.toggle("is-off",qt),!qt){me.classList.contains("is-collapsed")!==Ne&&me.classList.toggle("is-collapsed",Ne),(we||Ce)&&(me.style.transform="translate3d("+(At.x+we).toFixed(1)+"px,"+(At.y+Ce).toFixed(1)+"px,0) translate(-50%,-50%)");var On=Ne?Ue*2-2:se,ti=Ne?34:Re;et.push([At.x+we-On/2,At.y+Ce-ti/2,At.x+we+On/2,At.y+Ce+ti/2])}}),et}var zs=new nt,zi=new nt;function O(){var P=Jn.clamp(x.position.distanceTo(F.target)*.045,10,240);Math.abs(P-x.near)>x.near*.1&&(x.near=P,x.updateProjectionMatrix())}function at(){O();var P=bt(),tt=x.position.distanceTo(F.target),rt=null,et=[];J.b41&&(zs.copy(J.b41).project(x),rt={x:(zs.x*.5+.5)*P.w,y:(-zs.y*.5+.5)*P.h}),i.classList.toggle("is-detail",tt<Xa);var ht=d.matches&&tt>3700&&f!=="infra";i.classList.toggle("is-far",ht),l.forEach(function(gt){var It=J[gt.getAttribute("data-gp-open")];if(It){tn.copy(It).project(x);var Dt=(tn.x*.5+.5)*P.w,kt=(-tn.y*.5+.5)*P.h,Qt=tn.z>1||Dt<-40||Dt>P.w+40||kt<-40||kt>P.h+40,ue=gt.getAttribute("data-gp-open")==="sea"&&D.seaAlt;ue&&(Qt=tn.z>1),gt.classList.toggle("is-off",Qt),Qt&&(gt.style.transform="translate3d(-400px,-400px,0)"),Qt||(gt.style.transform="translate3d("+Dt.toFixed(1)+"px,"+kt.toFixed(1)+"px,0) translate(-50%,-50%)",!gt.classList.contains("is-dim")&&(!ht||!gt.classList.contains("gp-pin--far")||gt.classList.contains("is-active"))&&et.push({el:gt,x:Dt,y:kt,alts:ue?function(){return D.seaAlt.map(function(At){return tn.set(q(At[0]),At[2],ut(At[1])).project(x),[(tn.x*.5+.5)*P.w,(-tn.y*.5+.5)*P.h,tn.z]}).filter(function(At){return At[2]<1})}:null}));var $t=rt&&!Qt&&D.extdir&&D.extdir[gt.getAttribute("data-gp-open")];$t&&(zi.copy(J.b41),zi.x+=$t[0]*400,zi.z+=$t[1]*400,zi.project(x),gt.style.setProperty("--rot",Math.atan2(-zi.y*.5*P.h-rt.y+.5*P.h,(zi.x*.5+.5)*P.w-rt.x).toFixed(3)+"rad"))}});var Et=ic(et,r)||[];st.forEach(function(gt){var It=W[gt.getAttribute("data-tag")];if(It){tn.copy(It).project(x);var Dt=(tn.x*.5+.5)*P.w,kt=(-tn.y*.5+.5)*P.h,Qt=(gt._w=gt.offsetWidth||gt._w||120)/2+8,ue=tn.z>1||Dt<Qt||Dt>P.w-Qt||kt<14||kt>P.h-14||Et.some(function($t){return Dt-Qt<$t[2]&&Dt+Qt>$t[0]&&kt-9<$t[3]&&kt+9>$t[1]});gt.classList.toggle("is-off",ue),ue||(gt.style.transform="translate3d("+Dt.toFixed(1)+"px,"+kt.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var vt=new fe("#25b1ce"),ft=new fe("#c9cdc8"),mt=new fe(.36,.37,.36);function Vt(P){return f==="all"||(u[P]||"").split(" ").indexOf(f)>-1}var ee=null;function Yt(){Object.keys(B).forEach(function(P){var tt=Vt(P),rt=P===S?.42:P===p?.26:0;B[P].forEach(function(et){(Array.isArray(et.material)?et.material:[et.material]).forEach(function(ht){et.userData.flat?ht.color.copy(et.userData.base).lerp(vt,rt?rt+.25:0):ht.emissive.copy(vt).multiplyScalar(rt*.1);var Et=ht.userData.c0=ht.userData.c0||ht.color.clone();if(!et.userData.flat){if(ht.userData.tr){et.visible=tt;return}ht.color.copy(Et),tt||(et.userData.keep?ht.color.copy(ft):(ht.color.multiplyScalar(.3),ht.emissive.add(mt)))}}),et.castShadow=!et.userData.flat&&!et.userData.keep})}),l.forEach(function(P){P.classList.toggle("is-dim",!Vt(P.getAttribute("data-gp-open")))}),ee!==f&&(ee=f,M.shadowMap.needsUpdate=!0),ot=!0}var Jt=new Lr,ne=new Pt,ve=null,Ie=null;function ie(P){var tt=M.domElement.getBoundingClientRect();ne.set((P.clientX-tt.left)/tt.width*2-1,-((P.clientY-tt.top)/tt.height)*2+1),Jt.setFromCamera(ne,x);for(var rt=Jt.intersectObjects(L,!1),et=0;et<rt.length;et++){var ht=rt[et].object.userData.id;if(ht&&Vt(ht))return ht}return null}M.domElement.addEventListener("pointerdown",function(P){ve={x:P.clientX,y:P.clientY},Mn=null}),M.domElement.addEventListener("pointermove",function(P){P.pointerType!=="mouse"||P.buttons||(Ie=P)}),M.domElement.addEventListener("pointerleave",function(){Ie=null,Ze(null)}),M.domElement.addEventListener("pointerup",function(P){if(!ve||Math.hypot(P.clientX-ve.x,P.clientY-ve.y)>6){ve=null;return}ve=null;var tt=ie(P);tt?g(tt):d.matches||b()});var Pe={},nn=!1;r.addEventListener("pointerdown",function(P){P.button===0&&P.target.closest&&P.target.closest(".gp-pin")&&(Pe[P.pointerId]={x:P.clientX,y:P.clientY})}),document.addEventListener("pointermove",function(P){var tt=Pe[P.pointerId];if(!(!tt||Math.hypot(P.clientX-tt.x,P.clientY-tt.y)<6)){delete Pe[P.pointerId],nn=!0;var rt=new PointerEvent("pointerdown",{pointerId:P.pointerId,pointerType:P.pointerType,isPrimary:P.isPrimary,button:0,buttons:1,clientX:P.clientX,clientY:P.clientY,bubbles:!1,cancelable:!0});Object.defineProperty(rt,"pageX",{value:P.pageX}),Object.defineProperty(rt,"pageY",{value:P.pageY}),M.domElement.dispatchEvent(rt)}}),["pointerup","pointercancel"].forEach(function(P){document.addEventListener(P,function(tt){delete Pe[tt.pointerId],nn&&setTimeout(function(){nn=!1},0)})}),M.domElement.addEventListener("dblclick",function(P){var tt=M.domElement.getBoundingClientRect(),rt=new nt;ne.set((P.clientX-tt.left)/tt.width*2-1,-((P.clientY-tt.top)/tt.height)*2+1),Jt.setFromCamera(ne,x);var et=Jt.ray.origin,ht=Jt.ray.direction;ht.y>-.02||(rt.copy(et).addScaledVector(ht,-et.y/ht.y),Kn(rt,Jn.clamp(x.position.distanceTo(F.target)*.55,F.minDistance,F.maxDistance)))});function Ze(P){P!==p&&(p&&We(p,"is-hover",!1),p=P,P&&We(P,"is-hover",!0),M.domElement.style.cursor=P?"pointer":"",Yt())}function We(P,tt,rt){c.concat(l).forEach(function(et){var ht=et.getAttribute("data-gp-obj")||et.getAttribute("data-gp-open");ht===P&&et.classList.toggle(tt,rt)})}function bn(P,tt,rt){var et=M.domElement.getBoundingClientRect();ne.set((P-et.left)/et.width*2-1,-((tt-et.top)/et.height)*2+1),Jt.setFromCamera(ne,x);var ht=Jt.ray.origin,Et=Jt.ray.direction,gt=Et.y<-.02?-ht.y/Et.y:1e5;F.zoomSpeed=rt*Jn.clamp(gt/x.position.distanceTo(F.target),.35,1.6)}function re(P){var tt=P.touches[0],rt=P.touches[1];bn((tt.clientX+rt.clientX)/2,(tt.clientY+rt.clientY)/2,1)}r.addEventListener("touchmove",function(P){P.touches.length===2&&re(P)},{passive:!0,capture:!0});var Rn;function ke(){o.classList.add("is-visible"),clearTimeout(Rn),Rn=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(P){F.enableZoom=!!(P.ctrlKey||P.metaKey),F.enableZoom&&bn(P.clientX,P.clientY,1.2),F.enableZoom?Mn=null:ke()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(P){(P.ctrlKey||P.metaKey)&&(P.preventDefault(),!(P.target===M.domElement||!P.isTrusted)&&(F.enableZoom=!0,Mn=null,M.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:P.deltaX,deltaY:P.deltaY,deltaMode:P.deltaMode,clientX:P.clientX,clientY:P.clientY,ctrlKey:P.ctrlKey,metaKey:P.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1});var ki=0;r.addEventListener("touchstart",function(P){F.enableZoom=!0,P.touches.length===2&&re(P),P.touches.length===1&&!P.target.closest(".gp-pin")&&ki++<3&&ke()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(P){var tt=P.key,rt=x.position.distanceTo(F.target)*.12,et=new nt().subVectors(F.target,x.position).setY(0).normalize(),ht=new nt(-et.z,0,et.x),Et=null;if(tt==="ArrowUp")Et=et.multiplyScalar(rt);else if(tt==="ArrowDown")Et=et.multiplyScalar(-rt);else if(tt==="ArrowLeft")Et=ht.multiplyScalar(-rt);else if(tt==="ArrowRight")Et=ht.multiplyScalar(rt);else if(tt==="+"||tt==="="){Mr(.7),P.preventDefault();return}else if(tt==="-"||tt==="_"){Mr(1.4),P.preventDefault();return}else if(tt==="0"){un(),P.preventDefault();return}Et&&(P.preventDefault(),Kn(F.target.clone().add(Et),x.position.distanceTo(F.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){Mr(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){Mr(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",un);var dn=t("[data-gp-fullscreen]",i);dn&&document.fullscreenEnabled&&i.requestFullscreen&&(dn.hidden=!1,dn.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){dn.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function br(){try{return decodeURIComponent(location.hash.slice(1))}catch{return""}}function di(P){var tt=!1,rt=null;function et(gt,It){var Dt=c.filter(function(ue){return ue.getAttribute("data-gp-obj")===gt})[0];if(Dt){var kt=document.activeElement;kt&&kt.closest&&kt.closest(".gp-pin, .gp-obj__btn")&&(rt=kt),tt=!!(It&&It.mouse),S&&We(S,"is-active",!1),S=gt,We(gt,"is-active",!0);var Qt=t("[data-gp-info]",Dt).cloneNode(!0);Qt.hidden=!1,Qt.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(Qt),s.hidden=!1,s.scrollTop=0,yt=Math.max(0,Bs()-56),P&&(Bt=d.matches?0:s.offsetWidth+32,P.paint(),It&&It.fly?P.flyTo(gt):P.ensureVisible(gt),setTimeout(P.paint,340)),It&&It.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+gt)}}function ht(gt){if(!S)return null;We(S,"is-active",!1);var It=S;S=null;var Dt=s.contains(document.activeElement)||document.activeElement===document.body,kt=rt||d.matches&&t('.gp-obj[data-gp-obj="'+It+'"] .gp-obj__btn');return rt=null,s.hidden=!0,gt&&gt.key==="Escape"&&tt&&kt===document.activeElement?kt.blur():Dt&&kt&&kt.focus({preventScroll:!0}),Bt=yt=0,P&&(P.paint(),setTimeout(P.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),It}g=et,b=ht,t("[data-gp-close]",s).addEventListener("click",ht),document.addEventListener("keydown",function(gt){gt.key==="Escape"&&S&&!document.querySelector("dialog[open]")&&ht(gt)}),l.forEach(function(gt){var It=gt.getAttribute("data-gp-open");gt.addEventListener("click",function(Dt){nn||et(It,{mouse:Dt.detail>0})}),gt.addEventListener("mouseenter",function(){P&&P.hover(It)}),gt.addEventListener("mouseleave",function(){P&&P.hover(null)})}),c.forEach(function(gt){var It=gt.getAttribute("data-gp-obj");t(".gp-obj__btn",gt).addEventListener("click",function(){et(It,{fly:!0,focus:d.matches});var Dt=i.getBoundingClientRect().top;!d.matches&&(Dt<0||Dt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),gt.addEventListener("mouseenter",function(){P&&P.hover(It)}),gt.addEventListener("mouseleave",function(){P&&P.hover(null)})}),h.forEach(function(gt){gt.addEventListener("click",function(){f=gt.getAttribute("data-gp-filter"),h.forEach(function(It){var Dt=It===gt;It.classList.toggle("is-active",Dt),It.setAttribute("aria-pressed",String(Dt))}),c.forEach(function(It){It.classList.toggle("is-dim",!Vt(It.getAttribute("data-gp-obj")))}),S&&!Vt(S)&&ht(),P&&P.paint(),i.classList.toggle("is-infra",f==="infra"),P&&f!=="all"&&f!=="infra"&&!S&&P.fitTo(Object.keys(u).filter(Vt)),P&&f==="infra"&&P.overview()})});var Et=br();Et&&u.hasOwnProperty(Et)&&setTimeout(function(){et(Et,{fly:!0})},400),window.addEventListener("hashchange",function(){var gt=br();gt&&u.hasOwnProperty(gt)?et(gt,{fly:!0}):gt||ht()}),e(".gp-switch__btn",i).forEach(function(gt){gt.addEventListener("click",function(){gt.hash=S?"#"+S:""})})}var Mi=!0;new IntersectionObserver(function(P){Mi=P[0].isIntersecting,Mi&&(ot=!0)}).observe(i),new ResizeObserver(Mt).observe(r),F.addEventListener("change",function(){ot=!0});var Be=0,vn=16.7;function Hn(P){return n?1:1-Math.pow(1-P,vn/16.7)}var $e=new Ki,sn=new oi,pi=new nt,ks=new nt,Ja=new nt;function Id(){var P=F.target,tt=x.position.distanceTo(P),rt=tt*Math.tan(Jn.degToRad(x.fov/2))*x.aspect;ks.set(1,0,0).applyQuaternion(x.quaternion),(lt.cityB||[]).forEach(function(et){var ht=!1;if(tt<1700&&P.z<et.max[2]-60){sn.min.fromArray(et.min),sn.max.fromArray(et.max);for(var Et=-4;Et<=4&&!ht;Et++)if(Ja.copy(P).addScaledVector(ks,Et*rt*.2),Ja.y=12,!sn.containsPoint(Ja)){$e.origin.copy(x.position),$e.direction.subVectors(Ja,x.position);var gt=$e.direction.length();$e.direction.normalize(),ht=sn.containsPoint(x.position)||!!$e.intersectBox(sn,pi)&&pi.distanceTo(x.position)<gt}}var It=ht?0:1;Math.abs(et.o-It)<.01&&et.o===It||(et.o=Math.abs(et.o-It)<.02||n?It:et.o+(It-et.o)*Hn(.2),et.m.forEach(function(Dt){var kt=et.o<1;Dt.material.transparent!==kt&&(Dt.material.transparent=kt,Dt.material.needsUpdate=!0),Dt.material.opacity=et.o,Dt.material.depthWrite=!kt,Dt.visible!==et.o>0&&(Dt.visible=et.o>0,M.shadowMap.needsUpdate=!0)}),ot=!0)})}function Hh(P){if(requestAnimationFrame(Hh),vn=Math.min(500,P-Be),Be=P,!!Mi){if(Mn){var tt=Math.min(1,(P-Mn.t0)/Mn.dur),rt=nc(tt);F.target.lerpVectors(Mn.from.t,Mn.to.t,rt),x.position.lerpVectors(Mn.from.p,Mn.to.p,rt),tt>=1&&(Mn=null),ot=!0}Math.abs(Gt-yt)>.5?(Gt+=(yt-Gt)*Hn(.18),Ft(),ot=!0):Gt!==yt&&(Gt=yt,Ft(),ot=!0),Math.abs(Tt-Bt)>.5?(Tt+=(Bt-Tt)*Hn(.18),Ft(),ot=!0):Tt!==Bt&&(Tt=Bt,Ft(),ot=!0),F.update()&&(ot=!0),Ha(),Ie&&(Ze(ie(Ie)),Ie=null),ot&&(ot=!1,Id(),M.render(y,x),at())}}var rc;M.domElement.addEventListener("webglcontextlost",function(){clearTimeout(rc),rc=setTimeout(function(){i.classList.add("is-nogl")},4e3)}),M.domElement.addEventListener("webglcontextrestored",function(){clearTimeout(rc),i.classList.remove("is-nogl"),_(),M.shadowMap.needsUpdate=ot=!0}),document.addEventListener("visibilitychange",function(){document.hidden||(ot=!0)});function Wh(P){return fetch(i.getAttribute("data-gp-src")).then(function(tt){if(!tt.ok)throw new Error("HTTP "+tt.status);return tt.json()}).catch(function(tt){if(!P)throw tt;return new Promise(function(rt){setTimeout(rt,1500)}).then(function(){return Wh(P-1)})})}Wh(2).then(function(P){_t(P),Mt(),yi(He(Kt())),Yt(),i.classList.add("is-ready"),di({paint:Yt,flyTo:Fs,ensureVisible:Os,fitTo:Wr,hover:function(tt){Ze(tt)},flyToPoint:function(tt,rt,et){Kn(new nt(tt,0,rt),et)},overview:un}),requestAnimationFrame(Hh)}).catch(function(P){console.warn("\u0413\u0435\u043D\u043F\u043B\u0430\u043D 3D:",P),i.classList.add("is-nogl"),di(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
