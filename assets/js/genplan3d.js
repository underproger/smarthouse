/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},su=0,Sc=1,au=2;var pr=1,ou=2,os=3,Qi=0,Sn=1,pe=2,mr=0,ls=1,Ec=2,Tc=3,wc=4,lu=5;var gr=100,cu=101,hu=102,uu=103,fu=104,du=200,pu=201,mu=202,gu=203,Ac=204,Rc=205,_u=206,vu=207,xu=208,yu=209,Mu=210,bu=211,Su=212,Eu=213,Tu=214,to=0,eo=1,no=2,Xr=3,io=4,ro=5,so=6,ao=7,Fo=0,wu=1,Au=2,vi=0,Cc=1,Ic=2,Pc=3,ua=4,Lc=5,Dc=6,Nc=7;var Uc=300,_r=301,cs=302,Oo=303,Bo=304,Yr=1e3,jn=1001,oo=1002,xn=1003,Ru=1004;var fa=1005;var Ln=1006,zo=1007;var Ni=1008;var Nn=1009,Fc=1010,Oc=1011,hs=1012,ko=1013,hi=1014,ei=1015,ui=1016,Go=1017,Vo=1018,vr=1020,Bc=35902,zc=35899,kc=1021,Gc=1022,fi=1023,Ri=1026,Ui=1027,Ho=1028,Wo=1029,tr=1030,Xo=1031;var Yo=1033,da=33776,pa=33777,ma=33778,ga=33779,Zo=35840,Jo=35841,Ko=35842,$o=35843,qo=36196,jo=37492,Qo=37496,tl=37488,el=37489,_a=37490,nl=37491,il=37808,rl=37809,sl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,_l=36492,vl=36494,xl=36495,yl=36283,Ml=36284,va=36285,bl=36286;var Us=2300,lo=2301,ja=2302,hc=2303,uc=2400,fc=2401,dc=2402;var Cu=3200;var xa=0,Iu=1,Fi="",bn="srgb",Fs="srgb-linear",Os="linear",We="srgb";var Qa=7680;var Pu=519,Lu=512,Du=513,Nu=514,Vc=515,Uu=516,Fu=517,Hc=518,Wc=519,Ou=35044;var Xc="300 es",Qn=2e3,Zr=2001;function ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=Bs("canvas");return i.style.display="block",i}var Th={},Jr=null;function Yc(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=zu(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=zu(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Is(...i){let t=i.join(" ");t in Th||(Th[t]=!0,ge(...i))}function ku(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Gu={[to]:to,[no]:so,[io]:io,[Xr]:ro,[eo]:eo,[so]:no,[ao]:ao,[ro]:Xr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,Ps=Math.PI/180,Kr=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Zc(i,t){return(i%t+t)%t}function dd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function pd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function md(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function gd(i,t=1){return t-Math.abs(Zc(i,t*2)-t)}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function Md(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(wh=i);let t=wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(i){return i*Ps}function Ed(i){return i*Kr}function Td(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),p=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),d=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*p,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*u,o*h,o*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,t){if(t.constructor===Float32Array)return i;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hu(i,t){if(t.constructor===Float32Array)return i;let e=Kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jn={DEG2RAD:Ps,RAD2DEG:Kr,generateUUID:xr,clamp:Ie,euclideanModulo:Zc,mapLinear:dd,inverseLerp:pd,lerp:Ls,damp:md,pingpong:gd,smoothstep:_d,smootherstep:vd,randInt:xd,randFloat:yd,randFloatSpread:Md,seededRandom:bd,degToRad:Sd,radToDeg:Ed,isPowerOfTwo:Td,ceilPowerOfTwo:wd,floorPowerOfTwo:Jc,setQuaternionFromProperEuler:Ad,normalize:Hu,denormalize:Vu},Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],m=s[a+0],u=s[a+1],d=s[a+2],S=s[a+3];if(p!==S||l!==m||c!==u||h!==d){let f=l*m+c*u+h*d+p*S;f<0&&(m=-m,u=-u,d=-d,S=-S,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,l=l*g+m*o,c=c*g+u*o,h=h*g+d*o,p=p*g+S*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+d*o,p=p*g+S*o;let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=s[a],m=s[a+1],u=s[a+2],d=s[a+3];return t[e]=o*d+h*p+l*u-c*m,t[e+1]=l*d+h*m+c*p-o*u,t[e+2]=c*d+h*u+o*m-l*p,t[e+3]=h*d-o*p-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),p=o(s/2),m=l(n/2),u=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=m*h*p+c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p-m*u*d;break;case"YXZ":this._x=m*h*p+c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p+m*u*d;break;case"ZXY":this._x=m*h*p-c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p-m*u*d;break;case"ZYX":this._x=m*h*p-c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p+m*u*d;break;case"YZX":this._x=m*h*p+c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p-m*u*d;break;case"XZY":this._x=m*h*p-c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p+m*u*d;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],m=n+o+p;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),p=2*(s*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-s*p,this.z=r+l*p+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new nt,Ah=new Vn,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],m=n[2],u=n[5],d=n[8],S=r[0],f=r[3],g=r[6],b=r[1],y=r[4],x=r[7],E=r[2],M=r[5],_=r[8];return s[0]=a*S+o*b+l*E,s[3]=a*f+o*y+l*M,s[6]=a*g+o*x+l*_,s[1]=c*S+h*b+p*E,s[4]=c*f+h*y+p*M,s[7]=c*g+h*x+p*_,s[2]=m*S+u*b+d*E,s[5]=m*f+u*y+d*M,s[8]=m*g+u*x+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,m=o*l-h*s,u=c*s-a*l,d=e*p+n*m+r*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return t[0]=p*S,t[1]=(r*c-h*n)*S,t[2]=(o*n-r*a)*S,t[3]=m*S,t[4]=(h*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new Me,Rh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rd(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===We&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Be=Rd();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ir===void 0&&(Ir=Bs("canvas")),Ir.width=t.width,Ir.height=t.height;let r=Ir.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ai(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Hl(r[a].image)):s.push(Hl(r[a]))}else s=Hl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var Id=0,Wl=new nt,Dn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,r=jn,s=Ln,a=Ni,o=fi,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=xr(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Uc;Dn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],p=l[8],m=l[1],u=l[5],d=l[9],S=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(p-S)<.01&&Math.abs(d-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+S)<.1&&Math.abs(d+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(u+1)/2,E=(g+1)/2,M=(h+m)/4,_=(p+S)/4,v=(d+f)/4;return y>x&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=_/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=v/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=v/s),this.set(n,r,s,e),this}let b=Math.sqrt((f-d)*(f-d)+(p-S)*(p-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(f-d)/b,this.y=(p-S)/b,this.z=(m-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Dn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zs=class extends Dn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Dn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f)}set(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=m,g[3]=u,g[7]=d,g[11]=S,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Pr.setFromMatrixColumn(t,0).length(),s=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*p,d=o*h,S=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=m-S*c,e[9]=-o*l,e[2]=S-m*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*p,d=c*h,S=c*p;e[0]=m+S*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*p,d=c*h,S=c*p;e[0]=m-S*o,e[4]=-a*p,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=S-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*p,d=o*h,S=o*p;e[0]=l*h,e[4]=d*c-u,e[8]=m*c+S,e[1]=l*p,e[5]=S*c+m,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,d=o*l,S=o*c;e[0]=l*h,e[4]=S-m*p,e[8]=d*p+u,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*p+d,e[10]=m-S*p}else if(t.order==="XZY"){let m=a*l,u=a*c,d=o*l,S=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=m*p+S,e[5]=a*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=o*h,e[10]=S*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pd,t,Ld)}lookAt(t,e,n){let r=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),zi.crossVectors(n,zn),zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),zi.crossVectors(n,zn)),zi.normalize(),Ca.crossVectors(zn,zi),r[0]=zi.x,r[4]=Ca.x,r[8]=zn.x,r[1]=zi.y,r[5]=Ca.y,r[9]=zn.y,r[2]=zi.z,r[6]=Ca.z,r[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],m=n[9],u=n[13],d=n[2],S=n[6],f=n[10],g=n[14],b=n[3],y=n[7],x=n[11],E=n[15],M=r[0],_=r[4],v=r[8],C=r[12],A=r[1],R=r[5],O=r[9],Y=r[13],N=r[2],U=r[6],H=r[10],L=r[14],w=r[3],D=r[7],$=r[11],W=r[15];return s[0]=a*M+o*A+l*N+c*w,s[4]=a*_+o*R+l*U+c*D,s[8]=a*v+o*O+l*H+c*$,s[12]=a*C+o*Y+l*L+c*W,s[1]=h*M+p*A+m*N+u*w,s[5]=h*_+p*R+m*U+u*D,s[9]=h*v+p*O+m*H+u*$,s[13]=h*C+p*Y+m*L+u*W,s[2]=d*M+S*A+f*N+g*w,s[6]=d*_+S*R+f*U+g*D,s[10]=d*v+S*O+f*H+g*$,s[14]=d*C+S*Y+f*L+g*W,s[3]=b*M+y*A+x*N+E*w,s[7]=b*_+y*R+x*U+E*D,s[11]=b*v+y*O+x*H+E*$,s[15]=b*C+y*Y+x*L+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],m=t[10],u=t[14],d=t[3],S=t[7],f=t[11],g=t[15],b=l*u-c*m,y=o*u-c*p,x=o*m-l*p,E=a*u-c*h,M=a*m-l*h,_=a*p-o*h;return e*(S*b-f*y+g*x)-n*(d*b-f*E+g*M)+r*(d*y-S*E+g*_)-s*(d*x-S*M+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],m=t[10],u=t[11],d=t[12],S=t[13],f=t[14],g=t[15],b=e*o-n*a,y=e*l-r*a,x=e*c-s*a,E=n*l-r*o,M=n*c-s*o,_=r*c-s*l,v=h*S-p*d,C=h*f-m*d,A=h*g-u*d,R=p*f-m*S,O=p*g-u*S,Y=m*g-u*f,N=b*Y-y*O+x*R+E*A-M*C+_*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(o*Y-l*O+c*R)*U,t[1]=(r*O-n*Y-s*R)*U,t[2]=(S*_-f*M+g*E)*U,t[3]=(m*M-p*_-u*E)*U,t[4]=(l*A-a*Y-c*C)*U,t[5]=(e*Y-r*A+s*C)*U,t[6]=(f*x-d*_-g*y)*U,t[7]=(h*_-m*x+u*y)*U,t[8]=(a*O-o*A+c*v)*U,t[9]=(n*A-e*O-s*v)*U,t[10]=(d*M-S*x+g*b)*U,t[11]=(p*x-h*M-u*b)*U,t[12]=(o*C-a*R-l*v)*U,t[13]=(e*R-n*C+r*v)*U,t[14]=(S*y-d*E-f*b)*U,t[15]=(h*E-p*y+m*b)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,p=o+o,m=s*c,u=s*h,d=s*p,S=a*h,f=a*p,g=o*p,b=l*c,y=l*h,x=l*p,E=n.x,M=n.y,_=n.z;return r[0]=(1-(S+g))*E,r[1]=(u+x)*E,r[2]=(d-y)*E,r[3]=0,r[4]=(u-x)*M,r[5]=(1-(m+g))*M,r[6]=(f+b)*M,r[7]=0,r[8]=(d+y)*_,r[9]=(f-b)*_,r[10]=(1-(m+S))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(r[0],r[1],r[2]).length(),o=Pr.set(r[4],r[5],r[6]).length(),l=Pr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,p=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=Qn,l=!1){let c=this.elements,h=2*s/(e-t),p=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),d,S;if(l)d=s/(a-s),S=a*s/(a-s);else if(o===Qn)d=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Zr)d=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),d,S;if(l)d=1/(a-s),S=a/(a-s);else if(o===Qn)d=-2/(a-s),S=-(a+s)/(a-s);else if(o===Zr)d=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new nt,si=new Je,Pd=new nt(0,0,0),Ld=new nt(1,1,1),zi=new nt,Ca=new nt,zn=new nt,Ih=new Je,Ph=new Vn,gi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,Lh=new nt,Lr=new Vn,bi=new Je,Ia=new nt,Ss=new nt,Nd=new nt,Ud=new Vn,Dh=new nt(1,0,0),Nh=new nt(0,1,0),Uh=new nt(0,0,1),Fh={type:"added"},Fd={type:"removed"},Dr={type:"childadded",child:null},Xl={type:"childremoved",child:null},Ke=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new gi,n=new Vn,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Me}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ss,Ia,this.up):bi.lookAt(Ia,Ss,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),Lr.setFromRotationMatrix(bi),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),m=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new nt(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hr=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Od={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),g=this._getHandJoint(c,S);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&m>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Od)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Be.workingColorSpace){if(t=Zc(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Yl(a,s,t+1/3),this.g=Yl(a,s,t),this.b=Yl(a,s,t-1/3)}return Be.colorSpaceToWorking(this,r),this}setStyle(t,e=bn){function n(s){s!==void 0&&parseFloat(s)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return Be.workingToColorSpace(wn.copy(this),t),Math.round(Ie(wn.r*255,0,255))*65536+Math.round(Ie(wn.g*255,0,255))*256+Math.round(Ie(wn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(wn.copy(this),e);let n=wn.r,r=wn.g,s=wn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=bn){Be.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,r=wn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Pa);let n=Ls(ki.h,Pa.h,e),r=Ls(ki.s,Pa.s,e),s=Ls(ki.l,Pa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new he;he.NAMES=Wu;var ks=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new nt,Si=new nt,Zl=new nt,Ei=new nt,Nr=new nt,Ur=new nt,Oh=new nt,Jl=new nt,Kl=new nt,$l=new nt,ql=new en,jl=new en,Ql=new en,Wi=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ai.subVectors(t,e),r.cross(ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ai.subVectors(r,e),Si.subVectors(n,e),Zl.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Si),l=ai.dot(Zl),c=Si.dot(Si),h=Si.dot(Zl),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let m=1/p,u=(c*l-o*h)*m,d=(a*h-o*l)*m;return s.set(1-u-d,d,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return ql.setScalar(0),jl.setScalar(0),Ql.setScalar(0),ql.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ql,s.x),a.addScaledVector(jl,s.y),a.addScaledVector(Ql,s.z),a}static isFrontFacing(t,e,n,r){return ai.subVectors(n,e),Si.subVectors(t,e),ai.cross(Si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ai.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Nr.subVectors(r,n),Ur.subVectors(s,n),Jl.subVectors(t,n);let l=Nr.dot(Jl),c=Ur.dot(Jl);if(l<=0&&c<=0)return e.copy(n);Kl.subVectors(t,r);let h=Nr.dot(Kl),p=Ur.dot(Kl);if(h>=0&&p<=h)return e.copy(r);let m=l*p-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Nr,a);$l.subVectors(t,s);let u=Nr.dot($l),d=Ur.dot($l);if(d>=0&&u<=d)return e.copy(s);let S=u*c-l*d;if(S<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ur,o);let f=h*d-u*p;if(f<=0&&p-h>=0&&u-d>=0)return Oh.subVectors(s,r),o=(p-h)/(p-h+(u-d)),e.copy(r).addScaledVector(Oh,o);let g=1/(f+S+m);return a=S*g,o=m*g,e.copy(n).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(s,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),Da.subVectors(this.max,Es),Fr.subVectors(t.a,Es),Or.subVectors(t.b,Es),Br.subVectors(t.c,Es),Gi.subVectors(Or,Fr),Vi.subVectors(Br,Or),ar.subVectors(Fr,Br);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ar.z,ar.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ar.z,0,-ar.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ar.y,ar.x,0];return!tc(e,Fr,Or,Br,Da)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,Fr,Or,Br,Da))?!1:(Na.crossVectors(Gi,Vi),e=[Na.x,Na.y,Na.z],tc(e,Fr,Or,Br,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],oi=new nt,La=new Wn,Fr=new nt,Or=new nt,Br=new nt,Gi=new nt,Vi=new nt,ar=new nt,Es=new nt,Da=new nt,Na=new nt,or=new nt;function tc(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){or.fromArray(i,s);let o=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=t.dot(or),c=e.dot(or),h=n.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var un=new nt,Ua=new Ct,Bd=0,Gn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?Kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hu(t,this.array)}};var Gs=class extends Gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vs=class extends Gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zd=new Wn,Ts=new nt,ec=new nt,Xi=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(ec)),this.expandByPoint(Ts.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kd=0,qn=new Je,nc=new Ke,zr=new nt,kn=new Wn,ws=new Wn,vn=new nt,Xe=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?Vs:Gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(kn.min,ws.min),kn.expandByPoint(vn),vn.addVectors(kn.max,ws.max),kn.expandByPoint(vn)):(kn.expandByPoint(ws.min),kn.expandByPoint(ws.max))}kn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)vn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(vn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vn.fromBufferAttribute(o,c),l&&(zr.fromBufferAttribute(t,c),vn.add(zr)),r=Math.max(r,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new nt,l[C]=new nt;let h=new nt,p=new nt,m=new nt,u=new Ct,d=new Ct,S=new Ct,f=new nt,g=new nt;function b(C,A,R){c[C]=c[A]=c[R]=1,h.fromBufferAttribute(n,C),p.fromBufferAttribute(n,A),m.fromBufferAttribute(n,R),u.fromBufferAttribute(s,C),d.fromBufferAttribute(s,A),S.fromBufferAttribute(s,R),p.sub(h),m.sub(h),d.sub(u),S.sub(u);let O=1/(d.x*S.y-S.x*d.y);isFinite(O)&&(f.copy(p).multiplyScalar(S.y).addScaledVector(m,-d.y).multiplyScalar(O),g.copy(m).multiplyScalar(d.x).addScaledVector(p,-S.x).multiplyScalar(O),o[C].add(f),o[A].add(f),o[R].add(f),l[C].add(g),l[A].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){let R=y[C],O=R.start,Y=R.count;for(let N=O,U=O+Y;N<U;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new nt,E=new nt,M=new nt,_=new nt;function v(C){M.fromBufferAttribute(r,C),_.copy(M);let A=o[C];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),E.crossVectors(_,A);let O=E.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,O)}for(let C=0,A=n.count;C<A;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new nt,s=new nt,a=new nt,o=new nt,l=new nt,c=new nt,h=new nt,p=new nt;if(t)for(let m=0,u=t.count;m<u;m+=3){let d=t.getX(m+0),S=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,m=new c.constructor(l.length*h),u=0,d=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let g=0;g<h;g++)m[d++]=c[u++]}return new Gn(m,h,p)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,m=c.length;p<m;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],p=s[c];for(let m=0,u=p.length;m<u;m++)h.push(p[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=new nt,Gd=new nt,Vd=new Me,Pn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=ic.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(ic),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),r=this.coplanarPoint(ic).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hd=0,Ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=ls,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Rc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new nt,rc=new nt,Fa=new nt,Oa=new nt,Ii=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){rc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(rc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-a*a),p,m,u,d;if(h>0)if(p=a*l-o,m=a*o-l,d=s*h,p>=0)if(m>=-d)if(m<=d){let S=1/h;p*=S,m*=S,u=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;else m=-s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;else m<=-d?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-l),s),u=-p*p+m*(m+2*l)+c):m<=d?(p=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-l),s),u=-p*p+m*(m+2*l)+c);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(rc).addScaledVector(Fa,m),u}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(t.min.z-m.z)*p,l=(t.max.z-m.z)*p):(o=(t.max.z-m.z)*p,l=(t.min.z-m.z)*p),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,m=t.y-a.y,u=t.z-a.z,d=e.x-a.x,S=e.y-a.y,f=e.z-a.z,g=n.x-a.x,b=n.y-a.y,y=n.z-a.z,x=Math.abs(l),E=Math.abs(c),M=Math.abs(h),_,v,C,A,R,O,Y,N,U,H,L,w;if(x>=E&&x>=M?(C=l,O=p,U=d,w=g,l>=0?(_=c,v=h,A=m,R=u,Y=S,N=f,H=b,L=y):(_=h,v=c,A=u,R=m,Y=f,N=S,H=y,L=b)):E>=M?(C=c,O=m,U=S,w=b,c>=0?(_=h,v=l,A=u,R=p,Y=f,N=d,H=y,L=g):(_=l,v=h,A=p,R=u,Y=d,N=f,H=g,L=y)):(C=h,O=u,U=f,w=y,h>=0?(_=l,v=c,A=p,R=m,Y=d,N=S,H=g,L=b):(_=c,v=l,A=m,R=p,Y=S,N=d,H=b,L=g)),C===0)return null;let D=_/C,$=v/C,W=1/C,et=A-D*O,ct=R-$*O,V=Y-D*U,I=N-$*U,J=H-D*w,Z=L-$*w,it=J*I-Z*V,ot=et*Z-ct*J,xt=V*ct-I*et;if(r){if(it<0||ot<0||xt<0)return null}else if((it<0||ot<0||xt<0)&&(it>0||ot>0||xt>0))return null;let gt=it+ot+xt;if(gt===0)return null;let Rt=W*(it*O+ot*U+xt*w);return(gt>0?Rt<0:Rt>0)?null:this.at(Rt/gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fo=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bh=new Je,lr=new Ii,Ba=new Xi,zh=new nt,za=new nt,ka=new nt,Ga=new nt,sc=new nt,Va=new nt,kh=new nt,Ha=new nt,be=class extends Ke{constructor(t=new Xe,e=new fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Va.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(sc.fromBufferAttribute(p,t),a?Va.addScaledVector(sc,h):Va.addScaledVector(sc.sub(e),h))}e.add(Va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),lr.copy(t.ray).recast(t.near),!(Ba.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Ba,zh)===null||lr.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Bh.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,S=m.length;d<S;d++){let f=m[d],g=a[f.materialIndex],b=Math.max(f.start,u.start),y=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let x=b,E=y;x<E;x+=3){let M=o.getX(x),_=o.getX(x+1),v=o.getX(x+2);r=Wa(this,g,t,n,c,h,p,M,_,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let f=d,g=S;f<g;f+=3){let b=o.getX(f),y=o.getX(f+1),x=o.getX(f+2);r=Wa(this,a,t,n,c,h,p,b,y,x),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,S=m.length;d<S;d++){let f=m[d],g=a[f.materialIndex],b=Math.max(f.start,u.start),y=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let x=b,E=y;x<E;x+=3){let M=x,_=x+1,v=x+2;r=Wa(this,g,t,n,c,h,p,M,_,v),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let f=d,g=S;f<g;f+=3){let b=f,y=f+1,x=f+2;r=Wa(this,a,t,n,c,h,p,b,y,x),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function Wd(i,t,e,n,r,s,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Qi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Wa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,ka),i.getVertexPosition(c,Ga);let h=Wd(i,t,e,n,za,ka,Ga,kh);if(h){let p=new nt;Wi.getBarycoord(kh,za,ka,Ga,p),r&&(h.uv=Wi.getInterpolatedAttribute(r,o,l,c,p,new Ct)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,o,l,c,p,new Ct)),a&&(h.normal=Wi.getInterpolatedAttribute(a,o,l,c,p,new nt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new nt,materialIndex:0};Wi.getNormal(za,ka,Ga,m.normal),h.face=m,h.barycoord=p}return h}var Hs=class extends Dn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=xn,h=xn,p,m){super(null,a,o,l,c,h,r,s,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Gn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Je,Gh=new Je,Xa=[],Vh=new Wn,Xd=new Je,As=new be,Rs=new Xi,an=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Vh.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Rs.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,kr),Gh.multiplyMatrices(n,kr),As.matrixWorld=Gh,As.raycast(t,Xa);for(let a=0,o=Xa.length;a<o;a++){let l=Xa[a];l.instanceId=s,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(r*this.count),r,this.count,Ho,ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new Xi,Yd=new Ct(.5,.5),Ya=new nt,Yi=class{constructor(t=new Pn,e=new Pn,n=new Pn,r=new Pn,s=new Pn,a=new Pn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],m=s[6],u=s[7],d=s[8],S=s[9],f=s[10],g=s[11],b=s[12],y=s[13],x=s[14],E=s[15];if(r[0].setComponents(c-a,u-h,g-d,E-b).normalize(),r[1].setComponents(c+a,u+h,g+d,E+b).normalize(),r[2].setComponents(c+o,u+p,g+S,E+y).normalize(),r[3].setComponents(c-o,u-p,g-S,E-y).normalize(),n)r[4].setComponents(l,m,f,x).normalize(),r[5].setComponents(c-l,u-m,g-f,E-x).normalize();else if(r[4].setComponents(c-l,u-m,g-f,E-x).normalize(),e===Qn)r[5].setComponents(c+l,u+m,g+f,E+x).normalize();else if(e===Zr)r[5].setComponents(l,m,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=Yd.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ya.x=r.normal.x>0?t.max.x:t.min.x,Ya.y=r.normal.y>0?t.max.y:t.min.y,Ya.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hh=new Je,po=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Hh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Yi),n[r].setFromProjectionMatrix(Hh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Yi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ws=class extends Dn{constructor(t=[],e=_r,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends Dn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Dn{constructor(t,e,n=hi,r,s,a,o=xn,l=xn,c,h=Ri,p=1){if(h!==Ri&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ys=class extends Pi{constructor(t,e=hi,n=_r,r,s,a=xn,o=xn,l,c=Ri){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zs=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class i extends Xe{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],m=0,u=0;d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,r,a,2),d("x","z","y",1,-1,t,n,-e,r,a,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(p,2));function d(S,f,g,b,y,x,E,M,_,v,C){let A=x/_,R=E/v,O=x/2,Y=E/2,N=M/2,U=_+1,H=v+1,L=0,w=0,D=new nt;for(let $=0;$<H;$++){let W=$*R-Y;for(let et=0;et<U;et++){let ct=et*A-O;D[S]=ct*b,D[f]=W*y,D[g]=N,c.push(D.x,D.y,D.z),D[S]=0,D[f]=0,D[g]=M>0?1:-1,h.push(D.x,D.y,D.z),p.push(et/_),p.push(1-$/v),L+=1}}for(let $=0;$<v;$++)for(let W=0;W<_;W++){let et=m+W+U*$,ct=m+W+U*($+1),V=m+(W+1)+U*($+1),I=m+(W+1)+U*$;l.push(et,ct,I),l.push(ct,V,I),w+=6}o.addGroup(u,w,C),u+=w,m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Li=class i extends Xe{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],p=[],m=[],u=[],d=0,S=[],f=n/2,g=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(u,2));function b(){let x=new nt,E=new nt,M=0,_=(e-t)/n;for(let v=0;v<=s;v++){let C=[],A=v/s,R=A*(e-t)+t;for(let O=0;O<=r;O++){let Y=O/r,N=Y*l+o,U=Math.sin(N),H=Math.cos(N);E.x=R*U,E.y=-A*n+f,E.z=R*H,p.push(E.x,E.y,E.z),x.set(U,_,H).normalize(),m.push(x.x,x.y,x.z),u.push(Y,1-A),C.push(d++)}S.push(C)}for(let v=0;v<r;v++)for(let C=0;C<s;C++){let A=S[C][v],R=S[C+1][v],O=S[C+1][v+1],Y=S[C][v+1];(t>0||C!==0)&&(h.push(A,R,Y),M+=3),(e>0||C!==s-1)&&(h.push(R,O,Y),M+=3)}c.addGroup(g,M,0),g+=M}function y(x){let E=d,M=new Ct,_=new nt,v=0,C=x===!0?t:e,A=x===!0?1:-1;for(let O=1;O<=r;O++)p.push(0,f*A,0),m.push(0,A,0),u.push(.5,.5),d++;let R=d;for(let O=0;O<=r;O++){let N=O/r*l+o,U=Math.cos(N),H=Math.sin(N);_.x=C*H,_.y=f*A,_.z=C*U,p.push(_.x,_.y,_.z),m.push(0,A,0),M.x=U*.5+.5,M.y=H*.5*A+.5,u.push(M.x,M.y),d++}for(let O=0;O<r;O++){let Y=E+O,N=R+O;x===!0?h.push(N,N+1,Y):h.push(N+1,N,Y),v+=3}c.addGroup(g,v,x===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class i extends Li{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class i extends Xe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new nt,x=new nt,E=new nt;for(let M=0;M<e.length;M+=3)u(e[M+0],y),u(e[M+1],x),u(e[M+2],E),l(y,x,E,b)}function l(b,y,x,E){let M=E+1,_=[];for(let v=0;v<=M;v++){_[v]=[];let C=b.clone().lerp(x,v/M),A=y.clone().lerp(x,v/M),R=M-v;for(let O=0;O<=R;O++)O===0&&v===M?_[v][O]=C:_[v][O]=C.clone().lerp(A,O/R)}for(let v=0;v<M;v++)for(let C=0;C<2*(M-v)-1;C++){let A=Math.floor(C/2);C%2===0?(m(_[v][A+1]),m(_[v+1][A]),m(_[v][A])):(m(_[v][A+1]),m(_[v+1][A+1]),m(_[v+1][A]))}}function c(b){let y=new nt;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(b),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let b=new nt;for(let y=0;y<s.length;y+=3){b.x=s[y+0],b.y=s[y+1],b.z=s[y+2];let x=f(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(x,1-E)}d(),p()}function p(){for(let b=0;b<a.length;b+=6){let y=a[b+0],x=a[b+2],E=a[b+4],M=Math.max(y,x,E),_=Math.min(y,x,E);M>.9&&_<.1&&(y<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function m(b){s.push(b.x,b.y,b.z)}function u(b,y){let x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function d(){let b=new nt,y=new nt,x=new nt,E=new nt,M=new Ct,_=new Ct,v=new Ct;for(let C=0,A=0;C<s.length;C+=9,A+=6){b.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),x.set(s[C+6],s[C+7],s[C+8]),M.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),E.copy(b).add(y).add(x).divideScalar(3);let R=f(E);S(M,A+0,b,R),S(_,A+2,y,R),S(v,A+4,x,R)}}function S(b,y,x,E){E<0&&b.x===1&&(a[y]=b.x-1),x.x===0&&x.z===0&&(a[y]=E/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Ct:new nt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,r=[],s=[],a=[],o=new nt,l=new Je;for(let u=0;u<=t;u++){let d=u/t;r[u]=this.getTangentAt(d,new nt)}s[0]=new nt,a[0]=new nt;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ie(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ie(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],u*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends Xn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*p+this.aX,c=m*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},go=class extends ts{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Wh=new nt,Xh=new nt,ac=new $c,oc=new $c,lc=new $c,_o=class extends Xn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new nt){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Xh.subVectors(r[0],r[1]).add(r[0]),c=Xh);let p=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Wh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),u),S=Math.pow(p.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);S<1e-4&&(S=1),d<1e-4&&(d=S),f<1e-4&&(f=S),ac.initNonuniformCatmullRom(c.x,p.x,m.x,h.x,d,S,f),oc.initNonuniformCatmullRom(c.y,p.y,m.y,h.y,d,S,f),lc.initNonuniformCatmullRom(c.z,p.z,m.z,h.z,d,S,f)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(c.x,p.x,m.x,h.x,this.tension),oc.initCatmullRom(c.y,p.y,m.y,h.y,this.tension),lc.initCatmullRom(c.z,p.z,m.z,h.z,this.tension));return n.set(ac.calc(l),oc.calc(l),lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new nt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yh(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Zd(i,t){let e=1-i;return e*e*t}function Jd(i,t){return 2*(1-i)*i*t}function Kd(i,t){return i*i*t}function Ds(i,t,e,n){return Zd(i,t)+Jd(i,e)+Kd(i,n)}function $d(i,t){let e=1-i;return e*e*e*t}function qd(i,t){let e=1-i;return 3*e*e*i*t}function jd(i,t){return 3*(1-i)*i*i*t}function Qd(i,t){return i*i*i*t}function Ns(i,t,e,n,r){return $d(i,t)+qd(i,e)+jd(i,n)+Qd(i,r)}var Js=class extends Xn{constructor(t=new Ct,e=new Ct,n=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,r.x,s.x,a.x,o.x),Ns(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Xn{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,r.x,s.x,a.x,o.x),Ns(t,r.y,s.y,a.y,o.y),Ns(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ks=class extends Xn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Xn{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$s=class extends Xn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ds(t,r.x,s.x,a.x),Ds(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Xn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ds(t,r.x,s.x,a.x),Ds(t,r.y,s.y,a.y),Ds(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qs=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return n.set(Yh(o,l.x,c.x,h.x,p.x),Yh(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:_o,CubicBezierCurve:Js,CubicBezierCurve3:vo,EllipseCurve:ts,LineCurve:Ks,LineCurve3:xo,QuadraticBezierCurve:$s,QuadraticBezierCurve3:yo,SplineCurve:qs}),Mo=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new pc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Di=class extends Mo{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ks(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new $s(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Js(this.currentPoint.clone(),new Ct(t,e),new Ct(n,r),new Ct(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new ts(t,e,n,r,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yn=class extends Di{constructor(t){super(t),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Di().fromJSON(r))}return this}};function tp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Xu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=sp(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let m=e;m<r;m+=e){let u=i[m],d=i[m+1];u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>p&&(p=d)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return js(s,a,e,o,l,c,0),a}function Xu(i,t,e,n,r){let s;if(r===gp(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Zh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Zh(a/n|0,i[a],i[a+1],s);return s&&es(s,s.next)&&(ta(s),s=s.next),s}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(es(e,e.next)||nn(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function js(i,t,e,n,r,s,a){if(!i)return;!a&&s&&hp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?np(i,n,r,s):ep(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ip(fr(i),t),js(i,t,e,n,r,s,2)):a===2&&rp(i,t,e,n,r,s):js(fr(i),t,e,n,r,s,1);break}}}function ep(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),p=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=m&&d.y>=p&&d.y<=u&&Cs(r,o,s,l,a,c,d.x,d.y)&&nn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function np(i,t,e,n){let r=i.prev,s=i,a=i.next;if(nn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,p=s.y,m=a.y,u=Math.min(o,l,c),d=Math.min(h,p,m),S=Math.max(o,l,c),f=Math.max(h,p,m),g=mc(u,d,t,e,n),b=mc(S,f,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=b;){if(y.x>=u&&y.x<=S&&y.y>=d&&y.y<=f&&y!==r&&y!==a&&Cs(o,h,l,p,c,m,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=S&&x.y>=d&&x.y<=f&&x!==r&&x!==a&&Cs(o,h,l,p,c,m,x.x,x.y)&&nn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=S&&y.y>=d&&y.y<=f&&y!==r&&y!==a&&Cs(o,h,l,p,c,m,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=u&&x.x<=S&&x.y>=d&&x.y<=f&&x!==r&&x!==a&&Cs(o,h,l,p,c,m,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ip(i,t){let e=i;do{let n=e.prev,r=e.next.next;!es(n,r)&&Zu(n,e,e.next,r)&&Qs(n,r)&&Qs(r,n)&&(t.push(n.i,e.i,r.i),ta(e),ta(e.next),e=i=r),e=e.next}while(e!==i);return fr(e)}function rp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dp(a,o)){let l=Ju(a,o);a=fr(a,a.next),l=fr(l,l.next),js(a,t,e,n,r,s,0),js(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function sp(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Xu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(fp(c))}r.sort(ap);for(let s=0;s<r.length;s++)e=op(r[s],e);return e}function ap(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function op(i,t){let e=lp(i,t);if(!e)return t;let n=Ju(e,i);return fr(n,n.next),fr(e,e.next)}function lp(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(es(i,e))return e;do{if(es(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>s&&(s=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yu(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let p=Math.abs(r-e.y)/(n-e.x);Qs(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&cp(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function cp(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function hp(i,t,e,n){let r=i;do r.z===0&&(r.z=mc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,up(r)}function up(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function mc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yu(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Cs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&Yu(i,t,e,n,r,s,a,o)}function dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pp(i,t)&&(Qs(i,t)&&Qs(t,i)&&mp(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||es(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function es(i,t){return i.x===t.x&&i.y===t.y}function Zu(i,t,e,n){let r=Ja(nn(i,t,e)),s=Ja(nn(i,t,n)),a=Ja(nn(e,n,i)),o=Ja(nn(e,n,t));return!!(r!==s&&a!==o||r===0&&Za(i,e,t)||s===0&&Za(i,n,t)||a===0&&Za(e,i,n)||o===0&&Za(e,t,n))}function Za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ja(i){return i>0?1:i<0?-1:0}function pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qs(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function mp(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ju(i,t){let e=gc(i.i,i.x,i.y),n=gc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Zh(i,t,e,n){let r=gc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var _c=class{static triangulate(t,e,n=2){return tp(t,e,n)}},mi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Jh(t),Kh(n,t);let a=t.length;e.forEach(Jh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Kh(n,e[l]);let o=_c.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Jh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ns=class i extends Xe{constructor(t=new Yn([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:_p,y,x=!1,E,M,_,v;if(g){y=g.getSpacedPoints(h),x=!0,m=!1;let P=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,P),M=new nt,_=new nt,v=new nt}m||(f=0,u=0,d=0,S=0);let C=o.extractPoints(c),A=C.shape,R=C.holes;if(!mi.isClockWise(A)){A=A.reverse();for(let P=0,G=R.length;P<G;P++){let T=R[P];mi.isClockWise(T)&&(R[P]=T.reverse())}}function Y(P){let T=10000000000000001e-36,k=P[0];for(let K=1;K<=P.length;K++){let ht=K%P.length,ut=P[ht],St=ut.x-k.x,Lt=ut.y-k.y,Dt=St*St+Lt*Lt,q=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(k.x),Math.abs(k.y)),ve=T*q*q;if(Dt<=ve){P.splice(ht,1),K--;continue}k=ut}}Y(A),R.forEach(Y);let N=R.length,U=A;for(let P=0;P<N;P++){let G=R[P];A=A.concat(G)}function H(P,G,T){return G||ye("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(G,T)}let L=A.length;function w(P,G,T){let k,K,ht,ut=P.x-G.x,St=P.y-G.y,Lt=T.x-P.x,Dt=T.y-P.y,q=ut*ut+St*St,ve=ut*Dt-St*Lt;if(Math.abs(ve)>Number.EPSILON){let Nt=Math.sqrt(q),ue=Math.sqrt(Lt*Lt+Dt*Dt),Ft=G.x-St/Nt,He=G.y+ut/Nt,se=T.x-Dt/ue,me=T.y+Lt/ue,X=((se-Ft)*Dt-(me-He)*Lt)/(ut*Dt-St*Lt);k=Ft+ut*X-P.x,K=He+St*X-P.y;let F=k*k+K*K;if(F<=2)return new Ct(k,K);ht=Math.sqrt(F/2)}else{let Nt=!1;ut>Number.EPSILON?Lt>Number.EPSILON&&(Nt=!0):ut<-Number.EPSILON?Lt<-Number.EPSILON&&(Nt=!0):Math.sign(St)===Math.sign(Dt)&&(Nt=!0),Nt?(k=-St,K=ut,ht=Math.sqrt(q)):(k=ut,K=St,ht=Math.sqrt(q/2))}return new Ct(k/ht,K/ht)}let D=[];for(let P=0,G=U.length,T=G-1,k=P+1;P<G;P++,T++,k++)T===G&&(T=0),k===G&&(k=0),D[P]=w(U[P],U[T],U[k]);let $=[],W,et=D.concat();for(let P=0,G=N;P<G;P++){let T=R[P];W=[];for(let k=0,K=T.length,ht=K-1,ut=k+1;k<K;k++,ht++,ut++)ht===K&&(ht=0),ut===K&&(ut=0),W[k]=w(T[k],T[ht],T[ut]);$.push(W),et=et.concat(W)}let ct;if(f===0)ct=mi.triangulateShape(U,R);else{let P=[],G=[];for(let T=0;T<f;T++){let k=T/f,K=u*Math.cos(k*Math.PI/2),ht=d*Math.sin(k*Math.PI/2)+S;for(let ut=0,St=U.length;ut<St;ut++){let Lt=H(U[ut],D[ut],ht);ot(Lt.x,Lt.y,-K),k===0&&P.push(Lt)}for(let ut=0,St=N;ut<St;ut++){let Lt=R[ut];W=$[ut];let Dt=[];for(let q=0,ve=Lt.length;q<ve;q++){let Nt=H(Lt[q],W[q],ht);ot(Nt.x,Nt.y,-K),k===0&&Dt.push(Nt)}k===0&&G.push(Dt)}}ct=mi.triangulateShape(P,G)}let V=ct.length,I=d+S;for(let P=0;P<L;P++){let G=m?H(A[P],et[P],I):A[P];x?(_.copy(E.normals[0]).multiplyScalar(G.x),M.copy(E.binormals[0]).multiplyScalar(G.y),v.copy(y[0]).add(_).add(M),ot(v.x,v.y,v.z)):ot(G.x,G.y,0)}for(let P=1;P<=h;P++)for(let G=0;G<L;G++){let T=m?H(A[G],et[G],I):A[G];x?(_.copy(E.normals[P]).multiplyScalar(T.x),M.copy(E.binormals[P]).multiplyScalar(T.y),v.copy(y[P]).add(_).add(M),ot(v.x,v.y,v.z)):ot(T.x,T.y,p/h*P)}for(let P=f-1;P>=0;P--){let G=P/f,T=u*Math.cos(G*Math.PI/2),k=d*Math.sin(G*Math.PI/2)+S;for(let K=0,ht=U.length;K<ht;K++){let ut=H(U[K],D[K],k);ot(ut.x,ut.y,p+T)}for(let K=0,ht=R.length;K<ht;K++){let ut=R[K];W=$[K];for(let St=0,Lt=ut.length;St<Lt;St++){let Dt=H(ut[St],W[St],k);x?ot(Dt.x,Dt.y+y[h-1].y,y[h-1].x+T):ot(Dt.x,Dt.y,p+T)}}}J(),Z();function J(){let P=r.length/3;if(m){let G=0,T=L*G;for(let k=0;k<V;k++){let K=ct[k];xt(K[2]+T,K[1]+T,K[0]+T)}G=h+f*2,T=L*G;for(let k=0;k<V;k++){let K=ct[k];xt(K[0]+T,K[1]+T,K[2]+T)}}else{for(let G=0;G<V;G++){let T=ct[G];xt(T[2],T[1],T[0])}for(let G=0;G<V;G++){let T=ct[G];xt(T[0]+L*h,T[1]+L*h,T[2]+L*h)}}n.addGroup(P,r.length/3-P,0)}function Z(){let P=r.length/3,G=0;it(U,G),G+=U.length;for(let T=0,k=R.length;T<k;T++){let K=R[T];it(K,G),G+=K.length}n.addGroup(P,r.length/3-P,1)}function it(P,G){let T=P.length;for(;--T>=0;){let k=T,K=T-1;K<0&&(K=P.length-1);for(let ht=0,ut=h+f*2;ht<ut;ht++){let St=L*ht,Lt=L*(ht+1),Dt=G+k+St,q=G+K+St,ve=G+K+Lt,Nt=G+k+Lt;gt(Dt,q,ve,Nt)}}}function ot(P,G,T){l.push(P),l.push(G),l.push(T)}function xt(P,G,T){Rt(P),Rt(G),Rt(T);let k=r.length/3,K=b.generateTopUV(n,r,k-3,k-2,k-1);j(K[0]),j(K[1]),j(K[2])}function gt(P,G,T,k){Rt(P),Rt(G),Rt(k),Rt(G),Rt(T),Rt(k);let K=r.length/3,ht=b.generateSideWallUV(n,r,K-6,K-3,K-2,K-1);j(ht[0]),j(ht[1]),j(ht[3]),j(ht[1]),j(ht[2]),j(ht[3])}function Rt(P){r.push(l[P*3+0]),r.push(l[P*3+1]),r.push(l[P*3+2])}function j(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new pc[r.type]().fromJSON(r)),new i(n,t.options)}},_p={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Ct(s,a),new Ct(o,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],m=t[r*3],u=t[r*3+1],d=t[r*3+2],S=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ct(a,1-l),new Ct(c,1-p),new Ct(m,1-d),new Ct(S,1-g)]:[new Ct(o,1-l),new Ct(h,1-p),new Ct(u,1-d),new Ct(f,1-g)]}};function vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ea=class i extends mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},na=class i extends Xe{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ie(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,p=new nt,m=new Ct,u=new nt,d=new nt,S=new nt,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,d.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(d)}for(let b=0;b<=e;b++){let y=n+b*h*r,x=Math.sin(y),E=Math.cos(y);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*x,p.y=t[M].y,p.z=t[M].x*E,a.push(p.x,p.y,p.z),m.x=b/e,m.y=M/(t.length-1),o.push(m.x,m.y);let _=l[3*M+0]*x,v=l[3*M+1],C=l[3*M+0]*E;c.push(_,v,C)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let x=y+b*t.length,E=x,M=x+t.length,_=x+t.length+1,v=x+1;s.push(E,M,v),s.push(_,v,M)}this.setIndex(s),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Mn=class i extends Xe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,p=t/o,m=e/l,u=[],d=[],S=[],f=[];for(let g=0;g<h;g++){let b=g*m-a;for(let y=0;y<c;y++){let x=y*p-s;d.push(x,-b,0),S.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let y=b+c*g,x=b+c*(g+1),E=b+1+c*(g+1),M=b+1+c*g;u.push(y,x,M),u.push(x,E,M)}this.setIndex(u),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(S,3)),this.setAttribute("uv",new ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ji=class i extends Xe{constructor(t=new Yn([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(s,3)),this.setAttribute("uv",new ce(a,2));function c(h){let p=r.length/3,m=h.extractPoints(e),u=m.shape,d=m.holes;mi.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=d.length;f<g;f++){let b=d[f];mi.isClockWise(b)===!0&&(d[f]=b.reverse())}let S=mi.triangulateShape(u,d);for(let f=0,g=d.length;f<g;f++){let b=d[f];u=u.concat(b)}for(let f=0,g=u.length;f<g;f++){let b=u[f];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let f=0,g=S.length;f<g;f++){let b=S[f],y=b[0]+p,x=b[1]+p,E=b[2]+p;n.push(y,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return xp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function xp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if($h(r))r.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if($h(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let r in n)t[r]=n[r]}return t}function $h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var Ku={clone:yr,merge:Rn},Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new en().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ki=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ia=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends $i{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:s=t,o=2*e-n;break;case dc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:a=t,l=2*n-e;break;case dc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,u=this._weightNext,d=(n-e)/(r-e),S=d*d,f=S*d,g=-m*f+2*m*S-m*d,b=(1+m)*f+(-1.5-2*m)*S+(-.5+m)*d+1,y=(-1-u)*f+(1.5+u)*S+.5*d,x=u*f-u*S;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+b*a[c+E]+y*a[l+E]+x*a[p+E];return s}},wo=class extends $i{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),p=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*p+a[l+m]*h;return s}},Ao=class extends $i{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ro=class extends $i{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(r-e),S=1-d;for(let f=0;f!==o;++f)s[f]=a[c+f]*S+a[l+f]*d;return s}let m=o*2,u=t-1;for(let d=0;d!==o;++d){let S=a[c+d],f=a[l+d],g=u*m+d*2,b=p[g],y=p[g+1],x=t*m+d*2,E=h[x],M=h[x+1],_=Ep(n,e,b,E,r);s[d]=$u(_,S,y,M,f)}return s}};function $u(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Sp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Ep(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=$u(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Sp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Zn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ka(t.settings)&&(n.settings={inTangents:Gr(t.settings.inTangents,Array),outTangents:Gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case lo:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ka(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ka(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&fd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ja,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let p=o*n,m=p-n,u=p+n;for(let d=0;d!==n;++d){let S=e[p+d];if(S!==e[m+d]||S!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[p+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ka(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=lo;var qi=class extends Zn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Us;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Zn{constructor(t,e,n,r){super(t,e,n,r)}};Co.prototype.ValueTypeName="color";var Io=class extends Zn{constructor(t,e,n,r){super(t,e,n,r)}};Io.prototype.ValueTypeName="number";var Po=class extends $i{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Vn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ra=class extends Zn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Zn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Us;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Zn{constructor(t,e,n,r){super(t,e,n,r)}};Lo.prototype.ValueTypeName="vector";var Do=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,m=c.length;p<m;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new Do,No=class{constructor(t){this.manager=t!==void 0?t:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cc=new Je,Qh=new nt,tu=new nt,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$a=new nt,qa=new Vn,pi=new nt,oa=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,qa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,qa,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($a,qa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,qa,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new nt,eu=new Ct,nu=new Ct,An=class extends oa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vc=class extends aa{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},la=class extends is{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ca=class extends oa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends aa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vr=-90,Hr=1,ss=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(Vr,Hr,t,e);r.layers=this.layers,this.add(r);let s=new An(Vr,Hr,t,e);s.layers=this.layers,this.add(s);let a=new An(Vr,Hr,t,e);a.layers=this.layers,this.add(a);let o=new An(Vr,Hr,t,e);o.layers=this.layers,this.add(o);let l=new An(Vr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new An(Vr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,m,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Uo=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",Tp=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",wp="[^"+jc.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Rp=/(WCOD+)?/.source.replace("WCOD",wp),Cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Pp=new RegExp("^"+Ap+Rp+Cp+Ip+"$"),Lp=["material","materials","bones","map"],yc=class{constructor(t,e,n){let r=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=yc;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var iu=new Je,dr=class{constructor(t,e,n=0,r=1/0){this.ray=new Ii(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Mc(t[r],this,n,e);return n.sort(ru),n}};function ru(i,t){return i.distance-t.distance}function Mc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Mc(s[a],t,e,!0)}}var as=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var ha=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function th(i,t,e,n){let r=Dp(n);switch(e){case kc:return i*t;case Ho:return i*t/r.components*r.byteLength;case Wo:return i*t/r.components*r.byteLength;case tr:return i*t*2/r.components*r.byteLength;case Xo:return i*t*2/r.components*r.byteLength;case Gc:return i*t*3/r.components*r.byteLength;case fi:return i*t*4/r.components*r.byteLength;case Yo:return i*t*4/r.components*r.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case $o:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case Ko:return Math.max(i,8)*Math.max(t,8)/2;case qo:case jo:case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case _a:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case vl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case Nn:case Fc:return{byteLength:1,components:1};case hs:case Oc:case ui:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case hi:case ko:case ei:return{byteLength:4,components:1};case Bc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yf(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function kp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,p=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let m=0;for(let u=1;u<p.length;u++){let d=p[m],S=p[u];S.start<=d.start+d.count+1?d.count=Math.max(d.count,S.start+S.count-d.start):(++m,p[m]=S)}p.length=m+1;for(let u=0,d=p.length;u<d;u++){let S=p[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Hp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:$p,begin_vertex:qp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:rm,clipping_planes_vertex:sm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:_m,envmap_fragment:vm,envmap_common_pars_fragment:xm,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:bm,fog_vertex:Sm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:wm,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Im,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Km,map_particle_pars_fragment:$m,metalnessmap_fragment:qm,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:r0,normal_fragment_maps:s0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:v0,dithering_pars_fragment:x0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:E0,shadowmask_pars_fragment:T0,skinbase_vertex:w0,skinning_pars_vertex:A0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:I0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:U0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:H0,cube_vert:W0,cube_frag:X0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:K0,equirect_vert:$0,equirect_frag:q0,linedashed_vert:j0,linedashed_frag:Q0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:rg,meshmatcap_frag:sg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:_g,sprite_vert:vg,sprite_frag:xg},Qt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},yi={basic:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Rn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Rn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Rn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new he(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Rn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Rn([Qt.points,Qt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Rn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Rn([Qt.common,Qt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Rn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Rn([Qt.sprite,Qt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Rn([Qt.common,Qt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Rn([Qt.lights,Qt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};yi.physical={uniforms:Rn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Sl={r:0,b:0,g:0},yg=new Je,Mf=new Me;Mf.set(-1,0,0,0,1,0,0,0,1);function Mg(i,t,e,n,r,s){let a=new he(0),o=r===!0?0:1,l,c,h=null,p=0,m=null;function u(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let x=b.backgroundBlurriness>0;y=t.get(y,x)}return y}function d(b){let y=!1,x=u(b);x===null?f(a,o):x&&x.isColor&&(f(x,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,y){let x=u(y);x&&x.isCubeTexture?(c===void 0&&(c=new be(new yn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:yr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=Be.getTransfer(x.colorSpace)!==We,(h!==x||p!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new be(new Mn(2,2),new _i({name:"BackgroundMaterial",uniforms:yr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Be.getTransfer(x.colorSpace)!==We,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,y){b.getRGB(Sl,qc(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:d,addToRenderList:S,dispose:g}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(R,O,Y,N,U){let H=!1,L=p(R,N,Y,O);s!==L&&(s=L,c(s.object)),H=u(R,N,Y,U),H&&d(R,N,Y,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,x(R,O,Y,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function p(R,O,Y,N){let U=N.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let L=R.isInstancedMesh===!0?R.id:0,w=H[L];w===void 0&&(w={},H[L]=w);let D=w[Y.id];D===void 0&&(D={},w[Y.id]=D);let $=D[U];return $===void 0&&($=m(l()),D[U]=$),$}function m(R){let O=[],Y=[],N=[];for(let U=0;U<e;U++)O[U]=0,Y[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:N,object:R,attributes:{},index:null}}function u(R,O,Y,N){let U=s.attributes,H=O.attributes,L=0,w=Y.getAttributes();for(let D in w)if(w[D].location>=0){let W=U[D],et=H[D];if(et===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),W===void 0||W.attribute!==et||et&&W.data!==et.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function d(R,O,Y,N){let U={},H=O.attributes,L=0,w=Y.getAttributes();for(let D in w)if(w[D].location>=0){let W=H[D];W===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));let et={};et.attribute=W,W&&W.data&&(et.data=W.data),U[D]=et,L++}s.attributes=U,s.attributesNum=L,s.index=N}function S(){let R=s.newAttributes;for(let O=0,Y=R.length;O<Y;O++)R[O]=0}function f(R){g(R,0)}function g(R,O){let Y=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;Y[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),U[R]!==O&&(i.vertexAttribDivisor(R,O),U[R]=O)}function b(){let R=s.newAttributes,O=s.enabledAttributes;for(let Y=0,N=O.length;Y<N;Y++)O[Y]!==R[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function y(R,O,Y,N,U,H,L){L===!0?i.vertexAttribIPointer(R,O,Y,U,H):i.vertexAttribPointer(R,O,Y,N,U,H)}function x(R,O,Y,N){S();let U=N.attributes,H=Y.getAttributes(),L=O.defaultAttributeValues;for(let w in H){let D=H[w];if(D.location>=0){let $=U[w];if($===void 0&&(w==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),w==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let W=$.normalized,et=$.itemSize,ct=t.get($);if(ct===void 0)continue;let V=ct.buffer,I=ct.type,J=ct.bytesPerElement,Z=I===i.INT||I===i.UNSIGNED_INT||$.gpuType===ko;if($.isInterleavedBufferAttribute){let it=$.data,ot=it.isInterleavedBuffer===!0?it.stride:it.itemSize,xt=$.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let gt=0;gt<D.locationSize;gt++)g(D.location+gt,it.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let gt=0;gt<D.locationSize;gt++)f(D.location+gt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let gt=0;gt<D.locationSize;gt++)y(D.location+gt,et/D.locationSize,I,W,ot*J,(xt+et/D.locationSize*gt)*J,Z)}else{if($.isInstancedBufferAttribute){for(let it=0;it<D.locationSize;it++)g(D.location+it,$.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<D.locationSize;it++)f(D.location+it);i.bindBuffer(i.ARRAY_BUFFER,V);for(let it=0;it<D.locationSize;it++)y(D.location+it,et/D.locationSize,I,W,et*J,et/D.locationSize*it*J,Z)}}else if(L!==void 0){let W=L[w];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(D.location,W);break;case 3:i.vertexAttrib3fv(D.location,W);break;case 4:i.vertexAttrib4fv(D.location,W);break;default:i.vertexAttrib1fv(D.location,W)}}}}b()}function E(){C();for(let R in n){let O=n[R];for(let Y in O){let N=O[Y];for(let U in N){let H=N[U];for(let L in H)h(H[L].object),delete H[L];delete N[U]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let O=n[R.id];for(let Y in O){let N=O[Y];for(let U in N){let H=N[U];for(let L in H)h(H[L].object),delete H[L];delete N[U]}}delete n[R.id]}function _(R){for(let O in n){let Y=n[O];for(let N in Y){let U=Y[N];if(U[R.id]===void 0)continue;let H=U[R.id];for(let L in H)h(H[L].object),delete H[L];delete U[R.id]}}}function v(R){for(let O in n){let Y=n[O],N=R.isInstancedMesh===!0?R.id:0,U=Y[N];if(U!==void 0){for(let H in U){let L=U[H];for(let w in L)h(L[w].object),delete L[w];delete U[H]}delete Y[N],Object.keys(Y).length===0&&delete n[O]}}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function Sg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==ei&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:M}}function Tg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Pn,o=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let u=p.length!==0||m||n!==0||r;return r=m,n=p.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){e=h(p,m,0)},this.setState=function(p,m,u){let d=p.clippingPlanes,S=p.clipIntersection,f=p.clipShadows,g=i.get(p);if(!r||d===null||d.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,y=b*4,x=g.clippingState||null;l.value=x,x=h(d,m,y,u);for(let E=0;E!==y;++E)x[E]=e[E];g.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,m,u,d){let S=p!==null?p.length:0,f=null;if(S!==0){if(f=l.value,d!==!0||f===null){let g=u+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,x=u;y!==S;++y,x+=4)a.copy(p[y]).applyMatrix4(b,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var ba=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yn(5,5,5),s=new _i({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:mr});s.uniforms.tEquirect.value=e;let a=new be(r,s),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Ln),new ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},ju=256,wg=3,Ag=20,bf=256,Sf=16,Rg=3,Cg=new nt,Ig=new he,fs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new be(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Cg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Ig));let f=new ss(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=p,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=d,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,Jc(t))}_fromTexture(t,e){t.mapping===_r||t.mapping===cs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-wg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_r||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Lg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rg)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Qu(i,t,e){return new ba(i,{minFilter:Ni,generateMipmaps:t,type:ui,colorSpace:Fs,depthBuffer:e})}function Sa(i,t,e){return new _i({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Sn,blending:mr,depthTest:!1,depthWrite:!1})}function Pg(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function Lg(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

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
	`)}function Dg(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function tf(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ef(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ng(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===Oo||u===Bo)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let S=new ba(d.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,d=u===Oo||u===Bo,S=u===_r||u===cs;if(d||S){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new fs(i)),f=d?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let b=m.image;return d&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new fs(i)),f=d?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===Oo?m.mapping=_r:u===Bo&&(m.mapping=cs),m}function l(m){let u=0,d=6;for(let S=0;S<d;S++)m[S]!==void 0&&u++;return u===d}function c(m){let u=m.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function Ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Is("WebGLRenderer: "+n+" extension not supported."),r}}}function Fg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let S=s.get(d);S&&(t.remove(S),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(d){let S=d.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function p(d){let S=d.index,f=d.attributes.position,g=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,y=f.count>=65535?Vs:Gs,x=new y(Math.ceil(b/3)*6,1),E=x.array;if(S!==null){let _=S.array;g=S.version;for(let v=0,C=0;v<b;v+=3){let A=_[v+0],R=_[v+1],O=_[v+2];E[C++]=A,E[C++]=R,E[C++]=R,E[C++]=O,E[C++]=O,E[C++]=A}}else{g=f.version;for(let _=0,v=0;_<b;_+=3){let C=_+0,A=_+1,R=_+2;E[v++]=C,E[v++]=A,E[v++]=A,E[v++]=R,E[v++]=R,E[v++]=C}}x.version=g;let M=s.get(d);M&&t.remove(M),s.set(d,x)}function m(d){let S=s.get(d);if(S){let f=d.index;f!==null&&S.version<f.version&&p(d)}else p(d);return s.get(d)}function u(){for(let d in r){let S=r[d].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function Og(i,t,e){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,s,p*a),e.update(m,n,1)}function c(p,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,p*a,u),e.update(m,n,u))}function h(p,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,u);let S=0;for(let f=0;f<u;f++)S+=m[f];e.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function zg(i,t,e){let n=new WeakMap,r=new en;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==p){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;u===!0&&(y=1),d===!0&&(y=2),S===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*E*4*p),_=new zs(M,x,E,p);_.type=ei,_.needsUpdate=!0;let v=y*4;for(let A=0;A<p;A++){let R=f[A],O=g[A],Y=b[A],N=x*E*4*A;for(let U=0;U<R.count;U++){let H=U*v;u===!0&&(r.fromBufferAttribute(R,U),M[N+H+0]=r.x,M[N+H+1]=r.y,M[N+H+2]=r.z,M[N+H+3]=0),d===!0&&(r.fromBufferAttribute(O,U),M[N+H+4]=r.x,M[N+H+5]=r.y,M[N+H+6]=r.z,M[N+H+7]=0),S===!0&&(r.fromBufferAttribute(Y,U),M[N+H+8]=r.x,M[N+H+9]=r.y,M[N+H+10]=r.z,M[N+H+11]=Y.itemSize===4?r.w:1)}}m={count:p,texture:_,size:new Ct(x,E)},n.set(o,m),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function kg(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,p=c.geometry,m=t.get(c,p);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Gg={[Cc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function Vg(i,t,e,n,r,s){let a=new Hn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xe;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let p=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new be(h,p),u=new ca(-1,1,1,-1,0,1),d=null,S=null,f=!1,g,b=null,y=[],x=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),l!==null&&l.setSize(E,M);for(let _=0;_<y.length;_++){let v=y[_];v.setSize&&v.setSize(E,M)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let M=a.width,_=a.height;y.length>0&&o===null&&(o=new Hn(M,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(M,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let v=r===!0&&y.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Pi(M,_),s===!0&&(c.format=Ui,c.type=vr)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<y.length;C++){let A=y[C];A.setSize&&A.setSize(M,_),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,M){if(f||E.toneMapping===vi&&y.length===0)return!1;if(b=M,M!==null){let _=M.width,v=M.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return x===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=vi,!0},this.hasRenderPass=function(){return x},this.end=function(E,M){E.toneMapping=g,f=!0;let _=a,v=o;for(let C=0;C<y.length;C++){let A=y[C];A.enabled!==!1&&(A.render(E,v,_,M),A.needsSwap!==!1&&(_=v,v=v===o?l:o))}if(d!==E.outputColorSpace||S!==E.toneMapping){d=E.outputColorSpace,S=E.toneMapping,p.defines={},Be.getTransfer(d)===We&&(p.defines.SRGB_TRANSFER="");let C=Gg[S];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(m,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Ef=new Dn,Tf=new Pi(1,1),wf=new Ys(1),Af=new zs,Rf=new uo,Cf=new Ws,nf=[],rf=[],sf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=nf[r];if(s===void 0&&(s=new Float32Array(r),nf[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wl(i,t){let e=rf[t];e===void 0&&(e=new Int32Array(t),rf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),mn(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),mn(e,n)}}function Kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),mn(e,n)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function t1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Al(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function r1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Al(Tf):s=Ef,e.setTexture2D(t||s,r)}function s1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Rf,r)}function a1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Al(wf):s=Cf,e.setTextureCube(t||s,r)}function o1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Af,r)}function l1(i){switch(i){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return Kg;case 5124:case 35670:return $g;case 35667:case 35671:return qg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return t1;case 36294:return e1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(i,t){i.uniform1fv(this.addr,t)}function h1(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function f1(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p1(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m1(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g1(i,t){i.uniform1iv(this.addr,t)}function _1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function x1(i,t){i.uniform4iv(this.addr,t)}function y1(i,t){i.uniform1uiv(this.addr,t)}function M1(i,t){i.uniform2uiv(this.addr,t)}function b1(i,t){i.uniform3uiv(this.addr,t)}function S1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,r=t.length,s=wl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(Tf):a=Ef;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function T1(i,t,e){let n=this.cache,r=t.length,s=wl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Rf,s[a])}function w1(i,t,e){let n=this.cache,r=t.length,s=wl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(wf):a=Cf;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function A1(i,t,e){let n=this.cache,r=t.length,s=wl(e,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Af,s[a])}function R1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return A1}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l1(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R1(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function lf(i,t){i.seq.push(t),i.map[t.id]=t}function C1(i,t,e){let n=i.name,r=n.length;for(eh.lastIndex=0;;){let s=eh.exec(n),a=eh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){lf(e,c===void 0?new ih(o,i,t):new rh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new sh(o),lf(e,p)),e=p}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);C1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I1=37297,P1=0;function L1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hf=new Me;function D1(i){Be._getMatrix(hf,Be.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+L1(i.getShaderSource(t),o)}else return s}function N1(i,t){let e=D1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[Cc]:"Linear",[Ic]:"Reinhard",[Pc]:"Cineon",[ua]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[Lc]:"Custom"};function F1(i,t){let e=U1[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new nt;function O1(){Be.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function z1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ma(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(G1,V1)}function V1(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var H1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(H1,W1)}function W1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var X1={[pr]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function Y1(i){return X1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z1={[cs]:"ENVMAP_MODE_REFRACTION"};function J1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function $1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Y1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J1(e),p=$1(e),m=B1(e),u=z1(s),d=r.createProgram(),S,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ma).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ma).join(`
`),f.length>0&&(f+=`
`)):(S=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),f=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Le.tonemapping_pars_fragment:"",e.toneMapping!==vi?F1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=ah(a),a=ff(a,e),a=df(a,e),o=ah(o),o=ff(o,e),o=df(o,e),a=pf(a),o=pf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+S+a,y=g+f+o,x=cf(r,r.VERTEX_SHADER,b),E=cf(r,r.FRAGMENT_SHADER,y);r.attachShader(d,x),r.attachShader(d,E),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function M(A){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(d)||"",O=r.getShaderInfoLog(x)||"",Y=r.getShaderInfoLog(E)||"",N=R.trim(),U=O.trim(),H=Y.trim(),L=!0,w=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,E);else{let D=uf(r,x,"vertex"),$=uf(r,E,"fragment");ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+D+`
`+$)}else N!==""?ge("WebGLProgram: Program Info Log:",N):(U===""||H==="")&&(w=!1);w&&(A.diagnostics={runnable:L,programLog:N,vertexShader:{log:U,prefix:S},fragmentShader:{log:H,prefix:f}})}r.deleteShader(x),r.deleteShader(E),_=new us(r,d),v=k1(r,d)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(d,I1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=E,this}var j1=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=j1++,this.code=t,this.usedTimes=0}};function Q1(i){return i===tr||i===_a||i===va}function t_(i,t,e,n,r,s){let a=new qr,o=new oh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,v,C,A,R,O){let Y=A.fog,N=R.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=t.get(_.envMap||U,H),w=m[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&ge("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,W=$!==void 0?$.length:0,et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let ct,V,I,J;if(w){let Kt=yi[w];ct=Kt.vertexShader,V=Kt.fragmentShader}else{ct=_.vertexShader,V=_.fragmentShader;let Kt=o.getVertexShaderStage(_),Ge=o.getFragmentShaderStage(_);o.update(_,Kt,Ge),I=Kt.id,J=Ge.id}let Z=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,xt=R.isBatchedMesh===!0,gt=!!_.map,Rt=!!_.matcap,j=!!L,P=j&&L.isPMREMTexture===!0,G=!!_.aoMap,T=!!_.lightMap,k=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,ht=!!_.displacementMap,ut=!!_.emissiveMap,St=!!_.metalnessMap,Lt=!!_.roughnessMap,Dt=_.anisotropy>0,q=_.clearcoat>0,ve=_.diffuseRoughness>0,Nt=_.dispersion>0,ue=_.retroreflectivity>0,Ft=_.iridescence>0,He=_.sheen>0,se=_.transmission>0,me=Dt&&!!_.anisotropyMap,X=q&&!!_.clearcoatMap,F=q&&!!_.clearcoatNormalMap,dt=q&&!!_.clearcoatRoughnessMap,Pt=ve&&!!_.diffuseRoughnessMap,wt=Ft&&!!_.iridescenceMap,Bt=Ft&&!!_.iridescenceThicknessMap,Yt=He&&!!_.sheenColorMap,bt=He&&!!_.sheenRoughnessMap,Et=!!_.specularMap,kt=!!_.specularColorMap,tt=!!_.specularIntensityMap,Tt=se&&!!_.transmissionMap,yt=se&&!!_.thicknessMap,Vt=!!_.gradientMap,Ot=!!_.alphaMap,Gt=_.alphaTest>0,fe=!!_.alphaHash,we=!!_.extensions,It=vi;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(It=i.toneMapping);let le=P?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ee={shaderID:w,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:V,defines:_.defines,customVertexShaderID:I,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:xt,batchingColor:xt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:gt,matcap:Rt,envMap:j,envMapMode:j&&L.mapping,envMapPMREM:P,envMapMaxLod:P?le.length-1:null,envMapSize:P?le[0].width:null,aoMap:G,lightMap:T,bumpMap:k,normalMap:K,displacementMap:ht,emissiveMap:ut,normalMapObjectSpace:K&&_.normalMapType===Iu,normalMapTangentSpace:K&&_.normalMapType===xa,packedNormalMap:K&&_.normalMapType===xa&&Q1(_.normalMap.format),metalnessMap:St,roughnessMap:Lt,anisotropy:Dt,anisotropyMap:me,clearcoat:q,clearcoatMap:X,clearcoatNormalMap:F,clearcoatRoughnessMap:dt,diffuseRoughness:ve,diffuseRoughnessMap:Pt,dispersion:Nt,retroreflection:ue,iridescence:Ft,iridescenceMap:wt,iridescenceThicknessMap:Bt,sheen:He,sheenColorMap:Yt,sheenRoughnessMap:bt,specularMap:Et,specularColorMap:kt,specularIntensityMap:tt,transmission:se,transmissionMap:Tt,thicknessMap:yt,gradientMap:Vt,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Gt,alphaHash:fe,combine:_.combine,mapUv:gt&&u(_.map.channel),aoMapUv:G&&u(_.aoMap.channel),lightMapUv:T&&u(_.lightMap.channel),bumpMapUv:k&&u(_.bumpMap.channel),normalMapUv:K&&u(_.normalMap.channel),displacementMapUv:ht&&u(_.displacementMap.channel),emissiveMapUv:ut&&u(_.emissiveMap.channel),metalnessMapUv:St&&u(_.metalnessMap.channel),roughnessMapUv:Lt&&u(_.roughnessMap.channel),anisotropyMapUv:me&&u(_.anisotropyMap.channel),clearcoatMapUv:X&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:F&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&u(_.sheenRoughnessMap.channel),specularMapUv:Et&&u(_.specularMap.channel),specularColorMapUv:kt&&u(_.specularColorMap.channel),specularIntensityMapUv:tt&&u(_.specularIntensityMap.channel),transmissionMapUv:Tt&&u(_.transmissionMap.channel),thicknessMapUv:yt&&u(_.thicknessMap.channel),alphaMapUv:Ot&&u(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(K||Dt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(gt||Ot),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:it,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:et,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:O.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:gt&&_.map.isVideoTexture===!0&&Be.getTransfer(_.map.colorSpace)===We,decodeVideoTextureEmissive:ut&&_.emissiveMap.isVideoTexture===!0&&Be.getTransfer(_.emissiveMap.colorSpace)===We,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pe,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:we&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&_.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function S(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)v.push(C),v.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(f(v,_),g(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function f(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let v=m[_.type],C;if(v){let A=yi[v];C=Ku.clone(A.uniforms)}else C=_.uniforms;return C}function y(_,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new q1(i,v,_,r),c.push(C),h.set(v,C)),C}function x(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function M(){o.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:b,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:M}}function e_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function n_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,d,S,f,g){let b=i[t];return b===void 0?(b={id:m.id,object:m,geometry:u,material:d,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:f,group:g},i[t]=b):(b.id=m.id,b.object=m,b.geometry=u,b.material=d,b.materialVariant=a(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=f,b.group=g),t++,b}function l(m,u,d,S,f,g,b){b.reversedDepth===!0&&(f=-f);let y=o(m,u,d,S,f,g);d.transmission>0?n.push(y):d.transparent===!0?r.push(y):e.push(y)}function c(m,u,d,S,f,g){let b=o(m,u,d,S,f,g);d.transmission>0?n.unshift(b):d.transparent===!0?r.unshift(b):e.unshift(b)}function h(m,u){e.length>1&&e.sort(m||n_),n.length>1&&n.sort(u||gf),r.length>1&&r.sort(u||gf)}function p(){for(let m=t,u=i.length;m<u;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:p,sort:h}}function i_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new _f,i.set(n,[a])):r>=s.length?(a=new _f,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new he};break;case"SpotLight":e={position:new nt,direction:new nt,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a_=0;function o_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l_(i){let t=new r_,e=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let r=new nt,s=new Je,a=new Je;function o(c){let h=0,p=0,m=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,d=0,S=0,f=0,g=0,b=0,y=0,x=0,E=0,M=0,_=0,v=0,C=0,A=0;c.sort(o_);for(let O=0,Y=c.length;O<Y;O++){let N=c[O],U=N.color,H=N.intensity,L=N.distance,w=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===tr?w=N.shadow.map.texture:w=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*H,p+=U.g*H,m+=U.b*H;else if(N.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(N.sh.coefficients[D],H);A++}else if(N.isSunLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,W=e.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[d]=W,n.sunShadowMap[d]=w;let et=$.getViewportCount();for(let ct=0;ct<et;ct++)n.sunShadowMatrix[S+ct]=$.getMatrix(ct),n.sunShadowCascade[S+ct]=$._cascadeData[ct];S+=et,d++}n.sun[u]=D,u++}else if(N.isDirectionalLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,W=e.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=w,n.directionalShadowMatrix[f]=N.shadow.matrix,E++}n.directional[f]=D,f++}else if(N.isSpotLight){let D=t.get(N);D.position.setFromMatrixPosition(N.matrixWorld),D.color.copy(U).multiplyScalar(H),D.distance=L,D.coneCos=Math.cos(N.angle),D.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),D.decay=N.decay,n.spot[b]=D;let $=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,$.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[b]=$.matrix,N.castShadow){let W=e.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=w,_++}b++}else if(N.isRectAreaLight){let D=t.get(N);D.color.copy(U).multiplyScalar(H),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=D,y++}else if(N.isPointLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),D.distance=N.distance,D.decay=N.decay,N.castShadow){let $=N.shadow,W=e.get(N);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=D,g++}else if(N.isHemisphereLight){let D=t.get(N);D.skyColor.copy(N.color).multiplyScalar(H),D.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[x]=D,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=m;let R=n.hash;(R.sunLength!==u||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==y||R.hemiLength!==x||R.numSunShadows!==d||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==v||R.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=f,n.spot.length=b,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.sunLength=u,R.directionalLength=f,R.pointLength=g,R.spotLength=b,R.rectAreaLength=y,R.hemiLength=x,R.numSunShadows=d,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=v,R.numLightProbes=A,n.version=a_++)}function l(c,h){let p=0,m=0,u=0,d=0,S=0,f=0,g=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let x=c[b];if(x.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),p++}else if(x.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(x.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(x.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function vf(i){let t=new l_(i),e=[],n=[],r=[];function s(p){h.camera=p,e.length=0,n.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),r.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new vf(i),t.set(r,[o])):s>=a.length?(o=new vf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`,f_=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],d_=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],xf=new Je,ya=new nt,nh=new nt;function p_(i,t,e){let n=new Yi,r=new Ct,s=new Ct,a=new en,o=new So,l=new Eo,c={},h=e.maxTextureSize,p={[Qi]:Sn,[Sn]:Qi,[pe]:pe},m=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let d=new Xe;d.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new be(d,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(M,_,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===ou&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(mr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=g!==this.type;Y&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=M.length;N<U;N++){let H=M[N],L=H.shadow;if(L===void 0){ge("WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let w=L.getFrameExtents();r.multiply(w),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/w.x),r.x=s.x*w.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/w.y),r.y=s.y*w.y,L.mapSize.y=s.y));let D=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=D,L.map===null||Y===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===os){if(H.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Hn(r.x,r.y,{format:tr,type:ui,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),L.map.texture.name=H.name+".shadowMap",L.map.depthTexture=new Pi(r.x,r.y,ei),L.map.depthTexture.name=H.name+".shadowMapDepth",L.map.depthTexture.format=Ri,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xn,L.map.depthTexture.magFilter=xn}else H.isPointLight?(L.map=new ba(r.x),L.map.depthTexture=new Ys(r.x,hi)):(L.map=new Hn(r.x,r.y),L.map.depthTexture=new Pi(r.x,r.y,hi)),L.map.depthTexture.name=H.name+".shadowMap",L.map.depthTexture.format=Ri,this.type===pr?(L.map.depthTexture.compareFunction=D?Hc:Vc,L.map.depthTexture.minFilter=Ln,L.map.depthTexture.magFilter=Ln):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xn,L.map.depthTexture.magFilter=xn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);let $=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();H.isPointLight!==!0&&L.updateMatrices(H,v);let W=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:v.layers;for(let et=0;et<$;et++){let ct=L.getCamera(et);if(H.isPointLight){let V=L.camera,I=L.matrix,J=H.distance||V.far;J!==V.far&&(V.far=J,V.updateProjectionMatrix()),ya.setFromMatrixPosition(H.matrixWorld),V.position.copy(ya),nh.copy(V.position),nh.add(f_[et]),V.up.copy(d_[et]),V.lookAt(nh),V.updateMatrixWorld(),I.makeTranslation(-ya.x,-ya.y,-ya.z),xf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(xf,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,et),i.clear();else{et===0&&(i.setRenderTarget(L.map),i.clear());let V=L.getViewport(et);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),O.viewport(a)}n=L.getFrustum(et),x(_,v,ct,H,W,this.type)}L.isPointLightShadow!==!0&&this.type===os&&b(L,v),L.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,A,R)};function b(M,_){let v=t.update(S);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Hn(r.x,r.y,{format:tr,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),m.uniforms.shadow_pass.value=M.map.depthTexture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,v,m,S,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,v,u,S,null)}function y(M,_,v,C){let A=null,R=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)A=R;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=A.uuid,Y=_.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let U=N[Y];U===void 0&&(U=A.clone(),N[Y]=U,_.addEventListener("dispose",E)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,C===os?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:p[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=v}return A}function x(M,_,v,C,A,R){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===os)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let N=t.update(M),U=M.material;if(Array.isArray(U)){let H=N.groups;for(let L=0,w=H.length;L<w;L++){let D=H[L],$=U[D.materialIndex];if($&&$.visible){let W=y(M,$,C,R);M.onBeforeShadow(i,M,_,v,N,W,D),i.renderBufferDirect(v,null,N,W,M,D),M.onAfterShadow(i,M,_,v,N,W,D)}}}else if(U.visible){let H=y(M,U,C,R);M.onBeforeShadow(i,M,_,v,N,H,null),i.renderBufferDirect(v,null,N,H,M,null),M.onAfterShadow(i,M,_,v,N,H,null)}}let Y=M.children;for(let N=0,U=Y.length;N<U;N++)x(Y[N],_,v,C,A,R)}function E(M){M.target.removeEventListener("dispose",E);for(let v in c){let C=c[v],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function m_(i,t){function e(){let tt=!1,Tt=new en,yt=null,Vt=new en(0,0,0,0);return{setMask:function(Ot){yt!==Ot&&!tt&&(i.colorMask(Ot,Ot,Ot,Ot),yt=Ot)},setLocked:function(Ot){tt=Ot},setClear:function(Ot,Gt,fe,we,It){It===!0&&(Ot*=we,Gt*=we,fe*=we),Tt.set(Ot,Gt,fe,we),Vt.equals(Tt)===!1&&(i.clearColor(Ot,Gt,fe,we),Vt.copy(Tt))},reset:function(){tt=!1,yt=null,Vt.set(-1,0,0,0)}}}function n(){let tt=!1,Tt=!1,yt=null,Vt=null,Ot=null;return{setReversed:function(Gt){if(Tt!==Gt){let fe=t.get("EXT_clip_control");Gt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),Tt=Gt;let we=Ot;Ot=null,this.setClear(we)}},getReversed:function(){return Tt},setTest:function(Gt){Gt?it(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Gt){yt!==Gt&&!tt&&(i.depthMask(Gt),yt=Gt)},setFunc:function(Gt){if(Tt&&(Gt=Gu[Gt]),Vt!==Gt){switch(Gt){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Gt}},setLocked:function(Gt){tt=Gt},setClear:function(Gt){Ot!==Gt&&(Ot=Gt,Tt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){tt=!1,yt=null,Vt=null,Ot=null,Tt=!1}}}function r(){let tt=!1,Tt=null,yt=null,Vt=null,Ot=null,Gt=null,fe=null,we=null,It=null;return{setTest:function(le){tt||(le?it(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(le){Tt!==le&&!tt&&(i.stencilMask(le),Tt=le)},setFunc:function(le,Ee,Kt){(yt!==le||Vt!==Ee||Ot!==Kt)&&(i.stencilFunc(le,Ee,Kt),yt=le,Vt=Ee,Ot=Kt)},setOp:function(le,Ee,Kt){(Gt!==le||fe!==Ee||we!==Kt)&&(i.stencilOp(le,Ee,Kt),Gt=le,fe=Ee,we=Kt)},setLocked:function(le){tt=le},setClear:function(le){It!==le&&(i.clearStencil(le),It=le)},reset:function(){tt=!1,Tt=null,yt=null,Vt=null,Ot=null,Gt=null,fe=null,we=null,It=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},p={},m={},u=new WeakMap,d=[],S=null,f=!1,g=null,b=null,y=null,x=null,E=null,M=null,_=null,v=new he(0,0,0),C=0,A=!1,R=null,O=null,Y=null,N=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,w=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=w>=1):D.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=w>=2);let $=null,W={},et=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),V=new en().fromArray(et),I=new en().fromArray(ct);function J(tt,Tt,yt,Vt){let Ot=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(tt,Gt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<yt;fe++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(Tt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Gt}let Z={};Z[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Xr),k(!1),K(Sc),it(i.CULL_FACE),G(mr);function it(tt){h[tt]!==!0&&(i.enable(tt),h[tt]=!0)}function ot(tt){h[tt]!==!1&&(i.disable(tt),h[tt]=!1)}function xt(tt,Tt){return m[tt]!==Tt?(i.bindFramebuffer(tt,Tt),m[tt]=Tt,tt===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Tt),tt===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function gt(tt,Tt){let yt=d,Vt=!1;if(tt){yt=u.get(Tt),yt===void 0&&(yt=[],u.set(Tt,yt));let Ot=tt.textures;if(yt.length!==Ot.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,fe=Ot.length;Gt<fe;Gt++)yt[Gt]=i.COLOR_ATTACHMENT0+Gt;yt.length=Ot.length,Vt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(yt)}function Rt(tt){return S!==tt?(i.useProgram(tt),S=tt,!0):!1}let j={[gr]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};j[uu]=i.MIN,j[fu]=i.MAX;let P={[du]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Rc]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(tt,Tt,yt,Vt,Ot,Gt,fe,we,It,le){if(tt===mr){f===!0&&(ot(i.BLEND),f=!1);return}if(f===!1&&(it(i.BLEND),f=!0),tt!==lu){if(tt!==g||le!==A){if((b!==gr||E!==gr)&&(i.blendEquation(i.FUNC_ADD),b=gr,E=gr),le)switch(tt){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",tt);break}else switch(tt){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",tt);break}y=null,x=null,M=null,_=null,v.set(0,0,0),C=0,g=tt,A=le}return}Ot=Ot||Tt,Gt=Gt||yt,fe=fe||Vt,(Tt!==b||Ot!==E)&&(i.blendEquationSeparate(j[Tt],j[Ot]),b=Tt,E=Ot),(yt!==y||Vt!==x||Gt!==M||fe!==_)&&(i.blendFuncSeparate(P[yt],P[Vt],P[Gt],P[fe]),y=yt,x=Vt,M=Gt,_=fe),(we.equals(v)===!1||It!==C)&&(i.blendColor(we.r,we.g,we.b,It),v.copy(we),C=It),g=tt,A=!1}function T(tt,Tt){tt.side===pe?ot(i.CULL_FACE):it(i.CULL_FACE);let yt=tt.side===Sn;Tt&&(yt=!yt),k(yt),tt.blending===ls&&tt.transparent===!1?G(mr):G(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),a.setFunc(tt.depthFunc),a.setTest(tt.depthTest),a.setMask(tt.depthWrite),s.setMask(tt.colorWrite);let Vt=tt.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(tt.stencilWriteMask),o.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),o.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),ut(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(tt){R!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),R=tt)}function K(tt){tt!==su?(it(i.CULL_FACE),tt!==O&&(tt===Sc?i.cullFace(i.BACK):tt===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),O=tt}function ht(tt){tt!==Y&&(L&&i.lineWidth(tt),Y=tt)}function ut(tt,Tt,yt){tt?(it(i.POLYGON_OFFSET_FILL),(N!==Tt||U!==yt)&&(N=Tt,U=yt,a.getReversed()&&(Tt=-Tt,yt=-yt),i.polygonOffset(Tt,yt))):ot(i.POLYGON_OFFSET_FILL)}function St(tt){tt?it(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Lt(tt){tt===void 0&&(tt=i.TEXTURE0+H-1),$!==tt&&(i.activeTexture(tt),$=tt)}function Dt(tt,Tt,yt){yt===void 0&&($===null?yt=i.TEXTURE0+H-1:yt=$);let Vt=W[yt];Vt===void 0&&(Vt={type:void 0,texture:void 0},W[yt]=Vt),(Vt.type!==tt||Vt.texture!==Tt)&&($!==yt&&(i.activeTexture(yt),$=yt),i.bindTexture(tt,Tt||Z[tt]),Vt.type=tt,Vt.texture=Tt)}function q(){let tt=W[$];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function ue(){try{i.texSubImage2D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function me(){try{i.texStorage2D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function X(){try{i.texStorage3D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function F(){try{i.texImage2D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function dt(){try{i.texImage3D(...arguments)}catch(tt){ye("WebGLState:",tt)}}function Pt(tt){return p[tt]!==void 0?p[tt]:i.getParameter(tt)}function wt(tt,Tt){p[tt]!==Tt&&(i.pixelStorei(tt,Tt),p[tt]=Tt)}function Bt(tt){V.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),V.copy(tt))}function Yt(tt){I.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),I.copy(tt))}function bt(tt,Tt){let yt=c.get(Tt);yt===void 0&&(yt=new WeakMap,c.set(Tt,yt));let Vt=yt.get(tt);Vt===void 0&&(Vt=i.getUniformBlockIndex(Tt,tt.name),i.uniformBlockBinding(Tt,Vt,Vt),yt.set(tt,Vt))}function Et(tt,Tt,yt){let Ot=c.get(Tt).get(tt);l[Ot]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,yt),l[Ot]=yt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,W={},m={},l={},u=new WeakMap,d=[],S=null,f=!1,g=null,b=null,y=null,x=null,E=null,M=null,_=null,v=new he(0,0,0),C=0,A=!1,R=null,O=null,Y=null,N=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:ot,bindFramebuffer:xt,drawBuffers:gt,useProgram:Rt,setBlending:G,setMaterial:T,setFlipSided:k,setCullFace:K,setLineWidth:ht,setPolygonOffset:ut,setScissorTest:St,activeTexture:Lt,bindTexture:Dt,unbindTexture:q,compressedTexImage2D:ve,compressedTexImage3D:Nt,texImage2D:F,texImage3D:dt,pixelStorei:wt,getParameter:Pt,updateUBOMapping:bt,uniformBlockBinding:Et,texStorage2D:me,texStorage3D:X,texSubImage2D:ue,texSubImage3D:Ft,compressedTexSubImage2D:He,compressedTexSubImage3D:se,scissor:Bt,viewport:Yt,reset:kt}}function g_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,p=new Set,m,u=new WeakMap,d=new Set,S=new FinalizationRegistry(X=>d.delete(X)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(X,F){return f?new OffscreenCanvas(X,F):Bs("canvas")}function b(X,F,dt){let Pt=1,wt=me(X);if((wt.width>dt||wt.height>dt)&&(Pt=dt/Math.max(wt.width,wt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Bt=Math.floor(Pt*wt.width),Yt=Math.floor(Pt*wt.height);m===void 0&&(m=g(Bt,Yt));let bt=F?g(Bt,Yt):m;return bt.width=Bt,bt.height=Yt,bt.getContext("2d").drawImage(X,0,0,Bt,Yt),ge("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Bt+"x"+Yt+")."),bt}else return"data"in X&&ge("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),X;return X}function y(X){return X.generateMipmaps}function x(X){i.generateMipmap(X)}function E(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(X,F,dt,Pt,wt,Bt=!1){if(X!==null){if(i[X]!==void 0)return i[X];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Yt;Pt&&(Yt=t.get("EXT_texture_norm16"),Yt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=F;if(F===i.RED&&(dt===i.FLOAT&&(bt=i.R32F),dt===i.HALF_FLOAT&&(bt=i.R16F),dt===i.UNSIGNED_BYTE&&(bt=i.R8),dt===i.UNSIGNED_SHORT&&Yt&&(bt=Yt.R16_EXT),dt===i.SHORT&&Yt&&(bt=Yt.R16_SNORM_EXT)),F===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.R8UI),dt===i.UNSIGNED_SHORT&&(bt=i.R16UI),dt===i.UNSIGNED_INT&&(bt=i.R32UI),dt===i.BYTE&&(bt=i.R8I),dt===i.SHORT&&(bt=i.R16I),dt===i.INT&&(bt=i.R32I)),F===i.RG&&(dt===i.FLOAT&&(bt=i.RG32F),dt===i.HALF_FLOAT&&(bt=i.RG16F),dt===i.UNSIGNED_BYTE&&(bt=i.RG8),dt===i.UNSIGNED_SHORT&&Yt&&(bt=Yt.RG16_EXT),dt===i.SHORT&&Yt&&(bt=Yt.RG16_SNORM_EXT)),F===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),dt===i.UNSIGNED_INT&&(bt=i.RG32UI),dt===i.BYTE&&(bt=i.RG8I),dt===i.SHORT&&(bt=i.RG16I),dt===i.INT&&(bt=i.RG32I)),F===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),dt===i.UNSIGNED_INT&&(bt=i.RGB32UI),dt===i.BYTE&&(bt=i.RGB8I),dt===i.SHORT&&(bt=i.RGB16I),dt===i.INT&&(bt=i.RGB32I)),F===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),dt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),dt===i.BYTE&&(bt=i.RGBA8I),dt===i.SHORT&&(bt=i.RGBA16I),dt===i.INT&&(bt=i.RGBA32I)),F===i.RGB&&(dt===i.UNSIGNED_SHORT&&Yt&&(bt=Yt.RGB16_EXT),dt===i.SHORT&&Yt&&(bt=Yt.RGB16_SNORM_EXT),dt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),dt===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),F===i.RGBA){let Et=Bt?Os:Be.getTransfer(wt);dt===i.FLOAT&&(bt=i.RGBA32F),dt===i.HALF_FLOAT&&(bt=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(bt=Et===We?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT&&Yt&&(bt=Yt.RGBA16_EXT),dt===i.SHORT&&Yt&&(bt=Yt.RGBA16_SNORM_EXT),dt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function _(X,F){let dt;return X?F===null||F===hi||F===vr?dt=i.DEPTH24_STENCIL8:F===ei?dt=i.DEPTH32F_STENCIL8:F===hs&&(dt=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===hi||F===vr?dt=i.DEPTH_COMPONENT24:F===ei?dt=i.DEPTH_COMPONENT32F:F===hs&&(dt=i.DEPTH_COMPONENT16),dt}function v(X,F){return y(X)===!0||X.isFramebufferTexture&&X.minFilter!==xn&&X.minFilter!==Ln?Math.log2(Math.max(F.width,F.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?F.mipmaps.length:1}function C(X){let F=new WeakRef(X);n.get(X).__ref=F,d.add(F),S.register(X,F,F)}function A(X){let F=n.get(X).__ref;F!==void 0&&(d.delete(F),S.unregister(F))}function R(X){Y(X.target)}function O(X){N(X.target)}function Y(X){X.removeEventListener("dispose",R),A(X),H(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&p.delete(X)}function N(X){X.removeEventListener("dispose",O),A(X),w(X)}function U(){for(let X of d){let F=X.deref();F!==void 0&&(F.isRenderTarget===!0?N(F):Y(F))}d.clear(),p.clear()}function H(X){let F=n.get(X);if(F.__webglInit===void 0)return;let dt=X.source,Pt=u.get(dt);if(Pt){let wt=Pt[F.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&L(X),Object.keys(Pt).length===0&&u.delete(dt)}n.remove(X)}function L(X){let F=n.get(X);i.deleteTexture(F.__webglTexture);let dt=X.source,Pt=u.get(dt);delete Pt[F.__cacheKey],a.memory.textures--}function w(X){let F=n.get(X);F.__depthDisposeCallback&&F.__depthDisposeCallback();let dt=X.depthTexture;if(dt&&dt.renderTarget===X&&Y(dt),X.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(F.__webglFramebuffer[wt]))for(let Bt=0;Bt<F.__webglFramebuffer[wt].length;Bt++)i.deleteFramebuffer(F.__webglFramebuffer[wt][Bt]);else i.deleteFramebuffer(F.__webglFramebuffer[wt]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[wt])}else{if(Array.isArray(F.__webglFramebuffer))for(let wt=0;wt<F.__webglFramebuffer.length;wt++)i.deleteFramebuffer(F.__webglFramebuffer[wt]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let wt=0;wt<F.__webglColorRenderbuffer.length;wt++)F.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[wt]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let Pt=X.textures;for(let wt=0,Bt=Pt.length;wt<Bt;wt++){let Yt=n.get(Pt[wt]);Yt.__webglTexture&&(i.deleteTexture(Yt.__webglTexture),a.memory.textures--),n.remove(Pt[wt])}n.remove(X)}let D=0;function $(){D=0}function W(){return D}function et(X){D=X}function ct(){let X=D;return X>=r.maxTextures&&ge("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,X}function V(X){let F=[];return F.push(X.wrapS),F.push(X.wrapT),F.push(X.wrapR||0),F.push(X.magFilter),F.push(X.minFilter),F.push(X.anisotropy),F.push(X.internalFormat),F.push(X.format),F.push(X.type),F.push(X.generateMipmaps),F.push(X.mipmapsAutoUpdate),F.push(X.premultiplyAlpha),F.push(X.flipY),F.push(X.unpackAlignment),F.push(X.colorSpace),F.join()}function I(X,F){let dt=n.get(X);if(X.isVideoTexture&&He(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&dt.__version!==X.version){let Pt=X.image;if(Pt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{T(dt,X,F);return}}else X.isExternalTexture&&(dt.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+F)}function J(X,F){let dt=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&dt.__version!==X.version){T(dt,X,F);return}else X.isExternalTexture&&(dt.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+F)}function Z(X,F){let dt=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&dt.__version!==X.version){T(dt,X,F);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+F)}function it(X,F){let dt=n.get(X);if(X.version>0&&dt.__version!==X.version){k(dt,X,F);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+F)}let ot={[Yr]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[oo]:i.MIRRORED_REPEAT},xt={[xn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},gt={[Lu]:i.NEVER,[Wc]:i.ALWAYS,[Du]:i.LESS,[Vc]:i.LEQUAL,[Nu]:i.EQUAL,[Hc]:i.GEQUAL,[Uu]:i.GREATER,[Fu]:i.NOTEQUAL};function Rt(X,F){if(F.type===ei&&t.has("OES_texture_float_linear")===!1&&(F.magFilter===Ln||F.magFilter===zo||F.magFilter===fa||F.magFilter===Ni||F.minFilter===Ln||F.minFilter===zo||F.minFilter===fa||F.minFilter===Ni)&&ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(X,i.TEXTURE_WRAP_S,ot[F.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,ot[F.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,ot[F.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,xt[F.magFilter]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,xt[F.minFilter]),F.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,gt[F.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===xn||F.minFilter!==fa&&F.minFilter!==Ni||F.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,r.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function j(X,F){let dt=!1;X.__webglInit===void 0&&(X.__webglInit=!0,F.addEventListener("dispose",R),C(F));let Pt=F.source,wt=u.get(Pt);wt===void 0&&(wt={},u.set(Pt,wt));let Bt=V(F);if(Bt!==X.__cacheKey){wt[Bt]===void 0&&(wt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,dt=!0),wt[Bt].usedTimes++;let Yt=wt[X.__cacheKey];Yt!==void 0&&(wt[X.__cacheKey].usedTimes--,Yt.usedTimes===0&&L(F)),X.__cacheKey=Bt,X.__webglTexture=wt[Bt].texture}return dt}function P(X,F,dt){return Math.floor(Math.floor(X/dt)/F)}function G(X,F,dt,Pt){let Bt=X.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,dt,Pt,F.data);else{Bt.sort((tt,Tt)=>tt.start-Tt.start);let Yt=0;for(let tt=1;tt<Bt.length;tt++){let Tt=Bt[Yt],yt=Bt[tt],Vt=Tt.start+Tt.count,Ot=P(yt.start,F.width,4),Gt=P(Tt.start,F.width,4);yt.start<=Vt+1&&Ot===Gt&&P(yt.start+yt.count-1,F.width,4)===Ot?Tt.count=Math.max(Tt.count,yt.start+yt.count-Tt.start):(++Yt,Bt[Yt]=yt)}Bt.length=Yt+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),Et=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let tt=0,Tt=Bt.length;tt<Tt;tt++){let yt=Bt[tt],Vt=Math.floor(yt.start/4),Ot=Math.ceil(yt.count/4),Gt=Vt%F.width,fe=Math.floor(Vt/F.width),we=Ot,It=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,fe),e.texSubImage2D(i.TEXTURE_2D,0,Gt,fe,we,It,dt,Pt,F.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function T(X,F,dt){let Pt=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(Pt=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(Pt=i.TEXTURE_3D);let wt=j(X,F),Bt=F.source;e.bindTexture(Pt,X.__webglTexture,i.TEXTURE0+dt);let Yt=n.get(Bt);if(Bt.version!==Yt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+dt),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let It=Be.getPrimaries(Be.workingColorSpace),le=F.colorSpace===Fi?null:Be.getPrimaries(F.colorSpace),Ee=F.colorSpace===Fi||It===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment);let Et=b(F.image,!1,r.maxTextureSize);Et=se(F,Et);let kt=s.convert(F.format,F.colorSpace),tt=s.convert(F.type),Tt=M(F.internalFormat,kt,tt,F.normalized,F.colorSpace,F.isVideoTexture);Rt(Pt,F);let yt,Vt=F.mipmaps,Ot=F.isVideoTexture!==!0,Gt=Yt.__version===void 0||wt===!0,fe=Bt.dataReady,we=v(F,Et);if(F.isDepthTexture)Tt=_(F.format===Ui,F.type),Gt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,Tt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Tt,Et.width,Et.height,0,kt,tt,null));else if(F.isDataTexture)if(Vt.length>0){Ot&&Gt&&e.texStorage2D(i.TEXTURE_2D,we,Tt,Vt[0].width,Vt[0].height);for(let It=0,le=Vt.length;It<le;It++)yt=Vt[It],Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,yt.width,yt.height,kt,tt,yt.data):e.texImage2D(i.TEXTURE_2D,It,Tt,yt.width,yt.height,0,kt,tt,yt.data);F.generateMipmaps=!1}else Ot?(Gt&&e.texStorage2D(i.TEXTURE_2D,we,Tt,Et.width,Et.height),fe&&G(F,Et,kt,tt)):e.texImage2D(i.TEXTURE_2D,0,Tt,Et.width,Et.height,0,kt,tt,Et.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Ot&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,Tt,Vt[0].width,Vt[0].height,Et.depth);for(let It=0,le=Vt.length;It<le;It++)if(yt=Vt[It],F.format!==fi)if(kt!==null)if(Ot){if(fe)if(F.layerUpdates.size>0){let Ee=th(yt.width,yt.height,F.format,F.type);for(let Kt of F.layerUpdates){let Ge=yt.data.subarray(Kt*Ee/yt.data.BYTES_PER_ELEMENT,(Kt+1)*Ee/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,Kt,yt.width,yt.height,1,kt,Ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,yt.width,yt.height,Et.depth,kt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,It,Tt,yt.width,yt.height,Et.depth,0,yt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?fe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,It,0,0,0,yt.width,yt.height,Et.depth,kt,tt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,It,Tt,yt.width,yt.height,Et.depth,0,kt,tt,yt.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{Ot&&Gt&&e.texStorage2D(i.TEXTURE_2D,we,Tt,Vt[0].width,Vt[0].height);for(let It=0,le=Vt.length;It<le;It++)yt=Vt[It],F.format!==fi?kt!==null?Ot?fe&&e.compressedTexSubImage2D(i.TEXTURE_2D,It,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,It,Tt,yt.width,yt.height,0,yt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,yt.width,yt.height,kt,tt,yt.data):e.texImage2D(i.TEXTURE_2D,It,Tt,yt.width,yt.height,0,kt,tt,yt.data)}else if(F.isDataArrayTexture)if(Ot){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,Tt,Et.width,Et.height,Et.depth),fe)if(F.layerUpdates.size>0){let It=th(Et.width,Et.height,F.format,F.type);for(let le of F.layerUpdates){let Ee=Et.data.subarray(le*It/Et.data.BYTES_PER_ELEMENT,(le+1)*It/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,Et.width,Et.height,1,kt,tt,Ee)}F.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,kt,tt,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,Et.width,Et.height,Et.depth,0,kt,tt,Et.data);else if(F.isData3DTexture)Ot?(Gt&&e.texStorage3D(i.TEXTURE_3D,we,Tt,Et.width,Et.height,Et.depth),fe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,kt,tt,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,Et.width,Et.height,Et.depth,0,kt,tt,Et.data);else if(F.isFramebufferTexture){if(Gt)if(Ot)e.texStorage2D(i.TEXTURE_2D,we,Tt,Et.width,Et.height);else{let It=Et.width,le=Et.height;for(let Ee=0;Ee<we;Ee++)e.texImage2D(i.TEXTURE_2D,Ee,Tt,It,le,0,kt,tt,null),It>>=1,le>>=1}}else if(F.isHTMLTexture){if("texElementImage2D"in i){let It=i.canvas;if(It.hasAttribute("layoutsubtree")||It.setAttribute("layoutsubtree","true"),Et.parentNode!==It){It.appendChild(Et),p.add(F),It.onpaint=le=>{let Ee=le.changedElements;for(let Kt of p)Ee.includes(Kt.image)&&(Kt.needsUpdate=!0)},It.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Et);else{let Ee=i.RGBA,Kt=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ee,Kt,Ge,Et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Ot&&Gt){let It=me(Vt[0]);e.texStorage2D(i.TEXTURE_2D,we,Tt,It.width,It.height)}for(let It=0,le=Vt.length;It<le;It++)yt=Vt[It],Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,It,0,0,kt,tt,yt):e.texImage2D(i.TEXTURE_2D,It,Tt,kt,tt,yt);F.generateMipmaps=!1}else if(Ot){if(Gt){let It=me(Et);e.texStorage2D(i.TEXTURE_2D,we,Tt,It.width,It.height)}fe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,tt,Et)}else e.texImage2D(i.TEXTURE_2D,0,Tt,kt,tt,Et);y(F)&&F.mipmapsAutoUpdate===!0&&x(Pt),Yt.__version=Bt.version,F.onUpdate&&F.onUpdate(F)}X.__version=F.version}function k(X,F,dt){if(F.image.length!==6)return;let Pt=j(X,F),wt=F.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+dt);let Bt=n.get(wt);if(wt.version!==Bt.__version||Pt===!0){e.activeTexture(i.TEXTURE0+dt);let Yt=Be.getPrimaries(Be.workingColorSpace),bt=F.colorSpace===Fi?null:Be.getPrimaries(F.colorSpace),Et=F.colorSpace===Fi||Yt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let kt=F.isCompressedTexture||F.image[0].isCompressedTexture,tt=F.image[0]&&F.image[0].isDataTexture,Tt=[];for(let Kt=0;Kt<6;Kt++)!kt&&!tt?Tt[Kt]=b(F.image[Kt],!0,r.maxCubemapSize):Tt[Kt]=tt?F.image[Kt].image:F.image[Kt],Tt[Kt]=se(F,Tt[Kt]);let yt=Tt[0],Vt=s.convert(F.format,F.colorSpace),Ot=s.convert(F.type),Gt=M(F.internalFormat,Vt,Ot,F.normalized,F.colorSpace),fe=F.isVideoTexture!==!0,we=Bt.__version===void 0||Pt===!0,It=wt.dataReady,le=v(F,yt);Rt(i.TEXTURE_CUBE_MAP,F);let Ee;if(F.isDepthTexture){if(Gt=_(F.format===Ui,F.type),we)if(fe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Gt,yt.width,yt.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Gt,yt.width,yt.height,0,Vt,Ot,null)}else if(kt){fe&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Gt,yt.width,yt.height);for(let Kt=0;Kt<6;Kt++){Ee=Tt[Kt].mipmaps;for(let Ge=0;Ge<Ee.length;Ge++){let ln=Ee[Ge];F.format!==fi?Vt!==null?fe?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge,0,0,ln.width,ln.height,Vt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge,Gt,ln.width,ln.height,0,ln.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge,0,0,ln.width,ln.height,Vt,Ot,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge,Gt,ln.width,ln.height,0,Vt,Ot,ln.data)}}}else{if(Ee=F.mipmaps,fe&&we){Ee.length>0&&le++;let Kt=me(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Gt,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if(tt){fe?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Tt[Kt].width,Tt[Kt].height,Vt,Ot,Tt[Kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Gt,Tt[Kt].width,Tt[Kt].height,0,Vt,Ot,Tt[Kt].data);for(let Ge=0;Ge<Ee.length;Ge++){let di=Ee[Ge].image[Kt].image;fe?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge+1,0,0,di.width,di.height,Vt,Ot,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge+1,Gt,di.width,di.height,0,Vt,Ot,di.data)}}else{fe?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,Vt,Ot,Tt[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Gt,Vt,Ot,Tt[Kt]);for(let Ge=0;Ge<Ee.length;Ge++){let ln=Ee[Ge];fe?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge+1,0,0,Vt,Ot,ln.image[Kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Ge+1,Gt,Vt,Ot,ln.image[Kt])}}}y(F)&&F.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Bt.__version=wt.version,F.onUpdate&&F.onUpdate(F)}X.__version=F.version}function K(X,F,dt,Pt,wt,Bt){let Yt=s.convert(dt.format,dt.colorSpace),bt=s.convert(dt.type),Et=M(dt.internalFormat,Yt,bt,dt.normalized,dt.colorSpace),kt=n.get(F),tt=n.get(dt);if(tt.__renderTarget=F,!kt.__hasExternalTextures){let Tt=Math.max(1,F.width>>Bt),yt=Math.max(1,F.height>>Bt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Bt,Et,Tt,yt,F.depth,0,Yt,bt,null):e.texImage2D(wt,Bt,Et,Tt,yt,0,Yt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),Ft(F)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,wt,tt.__webglTexture,0,ue(F)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Pt,wt,tt.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(X,F,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,X),F.depthBuffer){let Pt=F.depthTexture,wt=Pt&&Pt.isDepthTexture?Pt.type:null,Bt=_(F.stencilBuffer,wt),Yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(F)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(F),Bt,F.width,F.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(F),Bt,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,X)}else{let Pt=F.textures;for(let wt=0;wt<Pt.length;wt++){let Bt=Pt[wt],Yt=s.convert(Bt.format,Bt.colorSpace),bt=s.convert(Bt.type),Et=M(Bt.internalFormat,Yt,bt,Bt.normalized,Bt.colorSpace);Ft(F)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(F),Et,F.width,F.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(F),Et,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,Et,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(X,F,dt){let Pt=F.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(F.depthTexture);wt.__renderTarget=F;let Bt=Pt?F.depthTexture.image[0]:F.depthTexture.image;(!wt.__webglTexture||Bt.width!==F.width||Bt.height!==F.height)&&(Bt.width=F.width,Bt.height=F.height,F.depthTexture.needsUpdate=!0),Pt?it(F.depthTexture,0):I(F.depthTexture,0);let Yt=wt.__webglTexture,bt=ue(F),Et=Pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+dt:i.TEXTURE_2D,kt=F.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(F.depthTexture.format===Ri)Ft(F)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Et,Yt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Et,Yt,0);else if(F.depthTexture.format===Ui)Ft(F)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Et,Yt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Et,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(X){let F=n.get(X),dt=X.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==X.depthTexture){let Pt=X.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),Pt){let wt=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,Pt.removeEventListener("dispose",wt)};Pt.addEventListener("dispose",wt),F.__depthDisposeCallback=wt}F.__boundDepthTexture=Pt}if(X.depthTexture&&!F.__autoAllocateDepthBuffer)if(dt)for(let Pt=0;Pt<6;Pt++)ut(F.__webglFramebuffer[Pt],X,Pt);else X.texture.mipmaps.length>0?ut(F.__webglFramebuffer[0],X,0):ut(F.__webglFramebuffer,X,0);else if(dt){F.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[Pt]),F.__webglDepthbuffer[Pt]===void 0)F.__webglDepthbuffer[Pt]=i.createRenderbuffer(),ht(F.__webglDepthbuffer[Pt],X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=F.__webglDepthbuffer[Pt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Bt)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),ht(F.__webglDepthbuffer,X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(X,F,dt){let Pt=n.get(X);F!==void 0&&K(Pt.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&St(X)}function Dt(X){let F=X.texture,dt=n.get(X),Pt=n.get(F);X.addEventListener("dispose",O),C(X);let wt=X.textures,Bt=X.isWebGLCubeRenderTarget===!0,Yt=wt.length>1;if(Yt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture()),Pt.__version=F.version,a.memory.textures++),Bt){dt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(F.mipmaps.length>0){dt.__webglFramebuffer[bt]=[];for(let Et=0;Et<F.mipmaps.length;Et++)dt.__webglFramebuffer[bt][Et]=i.createFramebuffer()}else dt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(F.mipmaps.length>0){dt.__webglFramebuffer=[];for(let bt=0;bt<F.mipmaps.length;bt++)dt.__webglFramebuffer[bt]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let bt=0,Et=wt.length;bt<Et;bt++){let kt=n.get(wt[bt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(X.samples>0&&Ft(X)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let bt=0;bt<wt.length;bt++){let Et=wt[bt];dt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[bt]);let kt=s.convert(Et.format,Et.colorSpace),tt=s.convert(Et.type),Tt=M(Et.internalFormat,kt,tt,Et.normalized,Et.colorSpace,X.isXRRenderTarget===!0),yt=ue(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Tt,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(dt.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Pt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,F);for(let bt=0;bt<6;bt++)if(F.mipmaps.length>0)for(let Et=0;Et<F.mipmaps.length;Et++)K(dt.__webglFramebuffer[bt][Et],X,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Et);else K(dt.__webglFramebuffer[bt],X,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);y(F)?x(i.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}else if(Yt){for(let bt=0,Et=wt.length;bt<Et;bt++){let kt=wt[bt],tt=n.get(kt),Tt=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Tt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,tt.__webglTexture),Rt(Tt,kt),K(dt.__webglFramebuffer,X,kt,i.COLOR_ATTACHMENT0+bt,Tt,0),y(kt)&&x(Tt)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(bt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,Pt.__webglTexture),Rt(bt,F),F.mipmaps.length>0)for(let Et=0;Et<F.mipmaps.length;Et++)K(dt.__webglFramebuffer[Et],X,F,i.COLOR_ATTACHMENT0,bt,Et);else K(dt.__webglFramebuffer,X,F,i.COLOR_ATTACHMENT0,bt,0);y(F)?x(bt):F.mipmaps.length>0&&i.texParameteri(bt,i.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&St(X)}function q(X){let F=X.textures;for(let dt=0,Pt=F.length;dt<Pt;dt++){let wt=F[dt];if(y(wt)&&wt.mipmapsAutoUpdate===!0){let Bt=E(X),Yt=n.get(wt).__webglTexture;e.bindTexture(Bt,Yt),x(Bt),e.unbindTexture()}}}let ve=[];function Nt(X){if(X.samples>0){if(Ft(X)===!1){let F=X.textures,dt=X.width,Pt=X.height,wt=i.COLOR_BUFFER_BIT,Bt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(X),bt=F.length>1;if(bt)for(let kt=0;kt<F.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let kt=0;kt<F.length;kt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[kt]);let tt=n.get(F[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,dt,Pt,0,0,dt,Pt,wt,i.NEAREST),l===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+kt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&ve.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let kt=0;kt<F.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[kt]);let tt=n.get(F[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){let F=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function ue(X){return Math.min(r.maxSamples,X.samples)}function Ft(X){let F=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function He(X){let F=a.render.frame;h.get(X)!==F&&(h.set(X,F),X.update())}function se(X,F){let dt=X.colorSpace,Pt=X.format,wt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||dt!==Fs&&dt!==Fi&&(Be.getTransfer(dt)===We?(Pt!==fi||wt!==Nn)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",dt)),F}function me(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=$,this.getTextureUnits=W,this.setTextureUnits=et,this.setTexture2D=I,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=it,this.rebindTextures=Lt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ft,this.dispose=U}function __(i,t){function e(n,r=Fi){let s,a=Be.getTransfer(r);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===fi)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===We)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===Ko||n===$o)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===jo||n===Qo||n===tl||n===el||n===_a||n===nl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qo||n===jo)return a===We?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return s.COMPRESSED_R11_EAC;if(n===el)return s.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return s.COMPRESSED_RG11_EAC;if(n===nl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===_l)return a===We?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===va||n===bl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:v_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends li{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,m=null,u=null,d=null,S=typeof XRWebGLBinding<"u",f=new ch,g={},b=e.getContextAttributes(),y=null,x=null,E=[],M=[],_=new Ct,v=null,C=null,A=new An;A.viewport=new en;let R=new An;R.viewport=new en;let O=[A,R],Y=new Uo,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let I=E[V];return I===void 0&&(I=new jr,E[V]=I),I.getTargetRaySpace()},this.getControllerGrip=function(V){let I=E[V];return I===void 0&&(I=new jr,E[V]=I),I.getGripSpace()},this.getHand=function(V){let I=E[V];return I===void 0&&(I=new jr,E[V]=I),I.getHandSpace()};function H(V){let I=M.indexOf(V.inputSource);if(I===-1)return;let J=E[I];J!==void 0&&(J.update(V.inputSource,V.frame,c||a),J.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",w);for(let V=0;V<E.length;V++){let I=M[V];I!==null&&(M[V]=null,E[V].disconnect(I))}N=null,U=null,f.reset();for(let V in g)delete g[V];if(t.setRenderTarget(y),u=null,m=null,p=null,r=null,x=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,e)),p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",L),r.addEventListener("inputsourceschange",w),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Z=null,it=null;b.depth&&(it=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=b.stencil?Ui:Ri,Z=b.stencil?vr:hi);let ot={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};p=this.getBinding(),m=p.createProjectionLayer(ot),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new Hn(m.textureWidth,m.textureHeight,{format:fi,type:Nn,depthTexture:new Pi(m.textureWidth,m.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let J={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Hn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function w(V){for(let I=0;I<V.removed.length;I++){let J=V.removed[I],Z=M.indexOf(J);Z>=0&&(M[Z]=null,E[Z].disconnect(J))}for(let I=0;I<V.added.length;I++){let J=V.added[I],Z=M.indexOf(J);if(Z===-1){for(let ot=0;ot<E.length;ot++)if(ot>=M.length){M.push(J),Z=ot;break}else if(M[ot]===null){M[ot]=J,Z=ot;break}if(Z===-1)break}let it=E[Z];it&&it.connect(J)}}function D(V,I){I===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(I.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let I=V.near,J=V.far;f.texture!==null&&(f.depthNear>0&&(I=f.depthNear),f.depthFar>0&&(J=f.depthFar)),Y.near=R.near=A.near=I,Y.far=R.far=A.far=J,(N!==Y.near||U!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,U=Y.far),Y.layers.mask=V.layers.mask|6,A.layers.mask=Y.layers.mask&-5,R.layers.mask=Y.layers.mask&-3;let Z=V.parent,it=Y.cameras;D(Y,Z);for(let ot=0;ot<it.length;ot++)D(it[ot],Z);Y.projectionMatrix.copy(A.projectionMatrix),Y.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),$(V,Y,Z)};function $(V,I,J){J===null?V.matrix.copy(I.matrixWorld):(V.matrix.copy(J.matrixWorld),V.matrix.invert(),V.matrix.multiply(I.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Kr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(V){l=V,m!==null&&(m.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Y)},this.getCameraTexture=function(V){return g[V]};let W=null;function et(V,I){if(h=I.getViewerPose(c||a),d=I,h!==null){let J=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let Z=!1;J.length!==Y.cameras.length&&(Y.cameras.length=0,Z=!0);for(let gt=0;gt<J.length;gt++){let Rt=J[gt],j=null;if(u!==null)j=u.getViewport(Rt);else{let G=p.getViewSubImage(m,Rt);j=G.viewport,gt===0&&(t.setRenderTargetTextures(x,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(x))}let P=O[gt];P===void 0&&(P=new An,P.layers.enable(gt),P.viewport=new en,O[gt]=P),P.matrix.fromArray(Rt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Rt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(j.x,j.y,j.width,j.height),gt===0&&(Y.matrix.copy(P.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Z===!0&&Y.cameras.push(P)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let gt=p.getDepthInformation(J[0]);gt&&gt.isValid&&gt.texture&&f.init(gt,r.renderState)}if(it&&it.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let gt=0;gt<J.length;gt++){let Rt=J[gt].camera;if(Rt){let j=g[Rt];j||(j=new Zs,g[Rt]=j);let P=p.getCameraImage(Rt);j.sourceTexture=P}}}}for(let J=0;J<E.length;J++){let Z=M[J],it=E[J];Z!==null&&it!==void 0&&it.update(Z,I,c||a)}W&&W(V,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),d=null}let ct=new yf;ct.setAnimationLoop(et),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}},y_=new Je,If=new Me;If.set(-1,0,0,0,1,0,0,0,1);function M_(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,qc(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,b,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),p(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,x)):g.isMeshMatcapMaterial?(s(f,g),d(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),S(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,y):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Sn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Sn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),y=b.envMap,x=b.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(If),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=y*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,g){g.matcap&&(f.matcap.value=g.matcap)}function S(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function b_(i,t,e,n){let r={},s={};function a(b,y){let x=y.program;n.uniformBlockBinding(b,x,r[b.id])}function o(b,y){let x=r[b.id];x===void 0&&(d(b),x=l(b),r[b.id]=x,b.addEventListener("dispose",f));let E=y.program;n.updateUBOMapping(b,E);let M=t.render.frame;s[b.id]!==M&&(c(b),s[b.id]=M)}function l(b){let y=i.createBuffer(),x=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(b){let y=r[b.id],x=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,_=x.length;M<_;M++){let v=x[M];if(Array.isArray(v))for(let C=0,A=v.length;C<A;C++)h(v[C],M,C,E);else h(v,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,y,x,E){if(m(b,y,x,E)===!0){let M=b.__offset,_=b.value;if(Array.isArray(_)){let v=0;for(let C=0;C<_.length;C++){let A=_[C],R=S(A,!0);p(A,b.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function p(b,y,x){typeof b=="number"||typeof b=="boolean"?y[x]=b:b.isMatrix3?(y[x]=b.elements[0],y[x+1]=b.elements[1],y[x+2]=b.elements[2],y[x+3]=0,y[x+4]=b.elements[3],y[x+5]=b.elements[4],y[x+6]=b.elements[5],y[x+7]=0,y[x+8]=b.elements[6],y[x+9]=b.elements[7],y[x+10]=b.elements[8],y[x+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-x),x):b.toArray(y,x)}function m(b,y,x,E){let M=b.value,_=y+"_"+x;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let v=E[_],C=!1;for(let A=0;A<M.length;A++)u(M[A],v,A)===!0&&(C=!0);return C}return u(M,E,_)}function u(b,y,x){if(y[x]===void 0)return typeof b=="number"||typeof b=="boolean"?y[x]=b:ArrayBuffer.isView(b)?y[x]=b.slice():y[x]=b.clone(),!0;{let E=y[x];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function d(b){let y=b.uniforms,x=0,E=16;for(let _=0,v=y.length;_<v;_++){let C=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,R=C.length;A<R;A++){let O=C[A],Y=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(y[_])||Array.isArray(O.value),U=x;for(let L=0,w=Y.length;L<w;L++){let D=Y[L],$=S(D,N),W=x%E,et=W%$.boundary,ct=W+et;x+=et,ct!==0&&E-ct<$.storage&&(x+=E-ct),L===0&&(U=x),x+=$.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((x-U)/Float32Array.BYTES_PER_ELEMENT),O.__offset=U}}let M=x%E;return M>0&&(x+=E-M),b.__size=x,b.__cache={},this}function S(b,y){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=16,x.storage=48):b.isMatrix4?(x.boundary=16,x.storage=64):b.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(x.boundary=16,x.storage=b.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(b){let y=b.target;y.removeEventListener("dispose",f),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function E_(){return xi===null&&(xi=new Hs(S_,16,16,tr,ui),xi.name="DFG_LUT",xi.minFilter=Ln,xi.magFilter=Ln,xi.wrapS=jn,xi.wrapT=jn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Tl=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:u=Nn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let S=u,f=new Set([Yo,Xo,Wo]),g=new Set([Nn,hi,hs,vr,Go,Vo]),b=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,M=null,_=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,O=null,Y=null,N=null,U=null;this._outputColorSpace=bn;let H=0,L=0,w=null,D=-1,$=null,W=new en,et=new en,ct=null,V=new he(0),I=0,J=e.width,Z=e.height,it=1,ot=null,xt=null,gt=new en(0,0,J,Z),Rt=new en(0,0,J,Z),j=!1,P=new Yi,G=new po,T=!1,k=!1,K=new Je,ht=new nt,ut=new en,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Dt(){return w===null?it:1}let q=n;function ve(B,st){return e.getContext(B,st)}let Nt,ue,Ft,He,se,me,X,F,dt,Pt,wt,Bt,Yt,bt,Et,kt,tt,Tt,yt,Vt,Ot,Gt,fe;try{let B={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Ee,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),q===null){let st="webgl2";if(q=ve(st,B),q===null)throw ve(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(B){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),ye("WebGLRenderer: "+B.message),B}function we(){Nt=new Ug(q),Nt.init(),Ot=new __(q,Nt),ue=new Eg(q,Nt,t,Ot),Ft=new m_(q,Nt),ue.reversedDepthBuffer&&m&&Ft.buffers.depth.setReversed(!0),Y=q.createFramebuffer(),N=q.createFramebuffer(),U=q.createFramebuffer(),He=new Bg(q),se=new e_,me=new g_(q,Nt,Ft,se,ue,Ot,He),X=new Ng(A),F=new kp(q),Gt=new bg(q,F),dt=new Fg(q,F,He,Gt),Pt=new kg(q,dt,F,Gt,He),Tt=new zg(q,ue,me),Et=new Tg(se),wt=new t_(A,X,Nt,ue,Gt,Et),Bt=new M_(A,se),Yt=new i_,bt=new c_(Nt),tt=new Mg(A,X,Ft,Pt,d,l),kt=new p_(A,Pt,ue),fe=new b_(q,He,ue,Ft),yt=new Sg(q,Nt,He),Vt=new Og(q,Nt,He),He.programs=wt.programs,A.capabilities=ue,A.extensions=Nt,A.properties=se,A.renderLists=Yt,A.shadowMap=kt,A.state=Ft,A.info=He}S!==Nn&&(C=new Vg(S,e.width,e.height,o,r,s));let It=new hh(A,q);this.xr=It,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let B=Nt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Nt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(B){B!==void 0&&(it=B,this.setSize(J,Z,!1))},this.getSize=function(B){return B.set(J,Z)},this.setSize=function(B,st,_t=!0){if(It.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}J=B,Z=st,e.width=Math.floor(B*it),e.height=Math.floor(st*it),_t===!0&&(e.style.width=B+"px",e.style.height=st+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,B,st)},this.getDrawingBufferSize=function(B){return B.set(J*it,Z*it).floor()},this.setDrawingBufferSize=function(B,st,_t){J=B,Z=st,it=_t,e.width=Math.floor(B*_t),e.height=Math.floor(st*_t),this.setViewport(0,0,B,st)},this.setEffects=function(B){if(S===Nn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let st=0;st<B.length;st++)if(B[st].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(W)},this.getViewport=function(B){return B.copy(gt)},this.setViewport=function(B,st,_t,ft){B.isVector4?gt.set(B.x,B.y,B.z,B.w):gt.set(B,st,_t,ft),Ft.viewport(W.copy(gt).multiplyScalar(Dt()).round())},this.getScissor=function(B){return B.copy(Rt)},this.setScissor=function(B,st,_t,ft){B.isVector4?Rt.set(B.x,B.y,B.z,B.w):Rt.set(B,st,_t,ft),Ft.scissor(et.copy(Rt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(B){Ft.setScissorTest(j=B)},this.setOpaqueSort=function(B){ot=B},this.setTransparentSort=function(B){xt=B},this.getClearColor=function(B){return B.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(B=!0,st=!0,_t=!0){let ft=0;if(B){let mt=!1;if(w!==null){let Zt=w.texture.format;mt=f.has(Zt)}if(mt){let Zt=w.texture.type,ne=g.has(Zt),Ht=tt.getClearColor(),$t=tt.getClearAlpha(),ie=Ht.r,_e=Ht.g,De=Ht.b;ne?(b[0]=ie,b[1]=_e,b[2]=De,b[3]=$t,q.clearBufferuiv(q.COLOR,0,b)):(y[0]=ie,y[1]=_e,y[2]=De,y[3]=$t,q.clearBufferiv(q.COLOR,0,y))}else ft|=q.COLOR_BUFFER_BIT}st&&(ft|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ft|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&q.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),O=B},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ee,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),tt.dispose(),Yt.dispose(),bt.dispose(),me.dispose(),se.dispose(),X.dispose(),Pt.dispose(),dt.dispose(),Gt.dispose(),fe.dispose(),wt.dispose(),It.dispose(),It.removeEventListener("sessionstart",xs),It.removeEventListener("sessionend",Tr),ni.stop()};function le(B){B.preventDefault(),Yc("WebGLRenderer: Context Lost."),R=!0}function Ee(){Yc("WebGLRenderer: Context Restored."),R=!1;let B=He.autoReset,st=kt.enabled,_t=kt.autoUpdate,ft=kt.needsUpdate,mt=kt.type;we(),He.autoReset=B,kt.enabled=st,kt.autoUpdate=_t,kt.needsUpdate=ft,kt.type=mt}function Kt(B){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ge(B){let st=B.target;st.removeEventListener("dispose",Ge),ln(st)}function ln(B){di(B),se.remove(B)}function di(B){let st=se.get(B).programs;st!==void 0&&(st.forEach(function(_t){wt.releaseProgram(_t)}),B.isShaderMaterial&&wt.releaseShaderCache(B))}this.renderBufferDirect=function(B,st,_t,ft,mt,Zt){st===null&&(st=St);let ne=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Ht=Ms(B,st,_t,ft,mt);Ft.setMaterial(ft,ne);let $t=_t.index,ie=1;if(ft.wireframe===!0){if($t=dt.getWireframeAttribute(_t),$t===void 0)return;ie=2}let _e=_t.drawRange,De=_t.attributes.position,re=_e.start*ie,Ae=(_e.start+_e.count)*ie;Zt!==null&&(re=Math.max(re,Zt.start*ie),Ae=Math.min(Ae,(Zt.start+Zt.count)*ie)),$t!==null?(re=Math.max(re,0),Ae=Math.min(Ae,$t.count)):De!=null&&(re=Math.max(re,0),Ae=Math.min(Ae,De.count));let sn=Ae-re;if(sn<0||sn===1/0)return;Gt.setup(mt,ft,Ht,_t,$t);let Ye,z=yt;if($t!==null&&(Ye=F.get($t),z=Vt,z.setIndex(Ye)),mt.isMesh)ft.wireframe===!0?(Ft.setLineWidth(ft.wireframeLinewidth*Dt()),z.setMode(q.LINES)):z.setMode(q.TRIANGLES);else if(mt.isLine){let at=ft.linewidth;at===void 0&&(at=1),Ft.setLineWidth(at*Dt()),mt.isLineSegments?z.setMode(q.LINES):mt.isLineLoop?z.setMode(q.LINE_LOOP):z.setMode(q.LINE_STRIP)}else mt.isPoints?z.setMode(q.POINTS):mt.isSprite&&z.setMode(q.TRIANGLES);if(mt.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))z.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let at=mt._multiDrawStarts,Q=mt._multiDrawCounts,rt=mt._multiDrawCount,lt=$t?F.get($t).bytesPerElement:1,pt=se.get(ft).currentProgram.getUniforms();for(let At=0;At<rt;At++)pt.setValue(q,"_gl_DrawID",At),z.render(at[At]/lt,Q[At])}else if(mt.isInstancedMesh)z.renderInstances(re,sn,mt.count);else if(_t.isInstancedBufferGeometry){let at=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Q=Math.min(_t.instanceCount,at);z.renderInstances(re,sn,Q)}else z.render(re,sn)};function ir(B,st,_t,ft){O!==null&&B.isNodeMaterial&&O.setObject(ft,B),T===!0&&Et.setState(B,_t,!1),B.transparent===!0&&B.side===pe&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,Oi(B,st,ft),B.side=Qi,B.needsUpdate=!0,Oi(B,st,ft),B.side=pe):Oi(B,st,ft)}this.compile=function(B,st,_t=null){_t===null&&(_t=B),O!==null&&O.renderStart(B,st,_t),M=bt.get(_t),M.init(st),v.push(M),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(st.layers)&&(M.pushLight(mt),mt.castShadow&&M.pushShadow(mt))}),B!==_t&&B.traverseVisible(function(mt){mt.isLight&&mt.layers.test(st.layers)&&(M.pushLight(mt),mt.castShadow&&M.pushShadow(mt))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),k=this.localClippingEnabled,T=Et.init(this.clippingPlanes,k),T===!0&&Et.setGlobalState(this.clippingPlanes,st),O!==null&&kt.render(M.state.shadowsArray,_t,st);let ft=new Set;return B.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Zt=mt.material;if(Zt)if(Array.isArray(Zt))for(let ne=0;ne<Zt.length;ne++){let Ht=Zt[ne];ir(Ht,_t,st,mt),ft.add(Ht)}else ir(Zt,_t,st,mt),ft.add(Zt)}),M=v.pop(),O!==null&&O.renderEnd(),ft},this.compileAsync=function(B,st,_t=null){let ft=this.compile(B,st,_t);return new Promise(mt=>{function Zt(){if(ft.forEach(function(ne){let $t=se.get(ne).currentProgram;($t===void 0||$t.isReady())&&ft.delete(ne)}),ft.size===0){mt(B);return}setTimeout(Zt,10)}Nt.get("KHR_parallel_shader_compile")!==null?Zt():setTimeout(Zt,10)})};let vs=null;function Cn(B){vs&&vs(B)}function xs(){ni.stop()}function Tr(){ni.start()}let ni=new yf;ni.setAnimationLoop(Cn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(B){vs=B,It.setAnimationLoop(B),B===null?ni.stop():ni.start()},It.addEventListener("sessionstart",xs),It.addEventListener("sessionend",Tr),this.render=function(B,st){if(st!==void 0&&st.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(B,st);let _t=It.enabled===!0&&It.isPresenting===!0,ft=C!==null&&(w===null||_t)&&C.begin(A,w);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(st),st=It.getCamera()),B.isScene===!0&&B.onBeforeRender(A,B,st,w),M=bt.get(B,v.length),M.init(st),M.state.textureUnits=me.getTextureUnits(),v.push(M),K.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?G.setFromArrayCamera(st):P.setFromProjectionMatrix(K,Qn,st.reversedDepth),k=this.localClippingEnabled,T=Et.init(this.clippingPlanes,k),E=Yt.get(B,_.length),E.init(),_.push(E),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let ne=A.xr.getDepthSensingMesh();ne!==null&&wr(ne,st,-1/0,A.sortObjects)}wr(B,st,0,A.sortObjects),E.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(ot,xt),Lt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Lt&&tt.addToRenderList(E,B),this.info.autoReset===!0&&this.info.reset(),T===!0&&Et.beginShadows();let mt=M.state.shadowsArray;if(kt.render(mt,B,st),T===!0&&Et.endShadows(),(ft&&C.hasRenderPass())===!1){let ne=E.opaque,Ht=E.transmissive;if(M.setupLights(),st.isArrayCamera){let $t=st.cameras;if(Ht.length>0)for(let ie=0,_e=$t.length;ie<_e;ie++){let De=$t[ie];Ar(ne,Ht,B,De)}Lt&&tt.render(B);for(let ie=0,_e=$t.length;ie<_e;ie++){let De=$t[ie];Ea(E,B,De,De.viewport)}}else Ht.length>0&&Ar(ne,Ht,B,st),Lt&&tt.render(B),Ea(E,B,st)}w!==null&&L===0&&(me.updateMultisampleRenderTarget(w),me.updateRenderTargetMipmap(w)),ft&&C.end(A),B.isScene===!0&&B.onAfterRender(A,B,st),Gt.resetDefaultState(),D=-1,$=null,v.pop(),v.length>0?(M=v[v.length-1],me.setTextureUnits(M.state.textureUnits),T===!0&&Et.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function wr(B,st,_t,ft){if(B.visible===!1)return;if(B.layers.test(st.layers)){if(B.isGroup)_t=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(st);else if(B.isLight)M.pushLight(B),B.castShadow&&M.pushShadow(B);else if(B.isSprite){let ne=st.isArrayCamera?G:P;if(!B.frustumCulled||B.intersectsFrustum(ne)){ft&&ut.setFromMatrixPosition(B.matrixWorld).applyMatrix4(K);let Ht=Pt.update(B),$t=B.material;$t.visible&&E.push(B,Ht,$t,_t,ut.z,null,st)}}else if(B.isMesh||B.isLine||B.isPoints){let ne=st.isArrayCamera?G:P;if(!B.frustumCulled||B.intersectsFrustum(ne)){let Ht=Pt.update(B),$t=B.material;if(ft&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ut.copy(B.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ut.copy(Ht.boundingSphere.center)),ut.applyMatrix4(B.matrixWorld).applyMatrix4(K)),Array.isArray($t)){let ie=Ht.groups;for(let _e=0,De=ie.length;_e<De;_e++){let re=ie[_e],Ae=$t[re.materialIndex];Ae&&Ae.visible&&E.push(B,Ht,Ae,_t,ut.z,re,st)}}else $t.visible&&E.push(B,Ht,$t,_t,ut.z,null,st)}}}let Zt=B.children;for(let ne=0,Ht=Zt.length;ne<Ht;ne++)wr(Zt[ne],st,_t,ft)}function Ea(B,st,_t,ft){let{opaque:mt,transmissive:Zt,transparent:ne}=B;M.setupLightsView(_t),T===!0&&Et.setGlobalState(A.clippingPlanes,_t),ft&&Ft.viewport(W.copy(ft)),mt.length>0&&ii(mt,st,_t),Zt.length>0&&ii(Zt,st,_t),ne.length>0&&ii(ne,st,_t),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Ar(B,st,_t,ft){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ft.id]===void 0){let re=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ft.id]=new Hn(1,1,{generateMipmaps:!0,type:re?ui:Nn,minFilter:Ni,samples:Math.max(4,ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let Zt=M.state.transmissionRenderTarget[ft.id],ne=ft.viewport||W;Zt.setSize(ne.z*A.transmissionResolutionScale,ne.w*A.transmissionResolutionScale);let Ht=A.getRenderTarget(),$t=A.getActiveCubeFace(),ie=A.getActiveMipmapLevel();A.setRenderTarget(Zt),A.getClearColor(V),I=A.getClearAlpha(),I<1&&A.setClearColor(16777215,.5),A.clear(),Lt&&tt.render(_t);let _e=A.toneMapping;A.toneMapping=vi;let De=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),M.setupLightsView(ft),T===!0&&Et.setGlobalState(A.clippingPlanes,ft),ii(B,_t,ft),me.updateMultisampleRenderTarget(Zt),me.updateRenderTargetMipmap(Zt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ae=0,sn=st.length;Ae<sn;Ae++){let Ye=st[Ae],{object:z,geometry:at,material:Q,group:rt}=Ye;if(Q.side===pe&&z.layers.test(ft.layers)){let lt=Q.side;Q.side=Sn,Q.needsUpdate=!0,ys(z,_t,ft,at,Q,rt),Q.side=lt,Q.needsUpdate=!0,re=!0}}re===!0&&(me.updateMultisampleRenderTarget(Zt),me.updateRenderTargetMipmap(Zt))}A.setRenderTarget(Ht,$t,ie),A.setClearColor(V,I),De!==void 0&&(ft.viewport=De),A.toneMapping=_e}function ii(B,st,_t){let ft=st.isScene===!0?st.overrideMaterial:null;for(let mt=0,Zt=B.length;mt<Zt;mt++){let ne=B[mt],{object:Ht,geometry:$t,group:ie}=ne,_e=ne.material;_e.allowOverride===!0&&ft!==null&&(_e=ft),Ht.layers.test(_t.layers)&&ys(Ht,st,_t,$t,_e,ie)}}function ys(B,st,_t,ft,mt,Zt){O!==null&&mt.isNodeMaterial&&O.setObject(B,mt),B.onBeforeRender(A,st,_t,ft,mt,Zt),B.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),mt.onBeforeRender(A,st,_t,ft,B,Zt),mt.transparent===!0&&mt.side===pe&&mt.forceSinglePass===!1?(mt.side=Sn,mt.needsUpdate=!0,A.renderBufferDirect(_t,st,ft,mt,B,Zt),mt.side=Qi,mt.needsUpdate=!0,A.renderBufferDirect(_t,st,ft,mt,B,Zt),mt.side=pe):A.renderBufferDirect(_t,st,ft,mt,B,Zt),B.onAfterRender(A,st,_t,ft,mt,Zt)}function Ta(B){let st=0;for(let _t of B)_t.texture!==null&&st++;return st}function Oi(B,st,_t){st.isScene!==!0&&(st=St);let ft=se.get(B),mt=M.state.lights,Zt=M.state.shadowsArray,ne=mt.state.version,Ht=wt.getParameters(B,mt.state,Zt,st,_t,M.state.lightProbeGridArray),$t=wt.getProgramCacheKey(Ht),ie=ft.programs;ft.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?st.environment:null,ft.fog=st.fog;let _e=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ft.envMap=X.get(B.envMap||ft.environment,_e),ft.envMapRotation=ft.environment!==null&&B.envMap===null?st.environmentRotation:B.envMapRotation,ie===void 0&&(B.addEventListener("dispose",Ge),ie=new Map,ft.programs=ie,ft.programVariants=new Map);let De=ie.get($t);if(De!==void 0){if(ft.currentProgram===De&&ft.lightsStateVersion===ne)return Bi(B,Ht),De}else Ht.uniforms=wt.getUniforms(B),O!==null&&B.isNodeMaterial&&O.build(B,_t,Ht),B.onBeforeCompile(Ht,A),De=wt.acquireProgram(Ht,$t),ie.set($t,De),ft.uniforms=Ht.uniforms;let re=ft.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(re.clippingPlanes=Et.uniform),Bi(B,Ht),ft.needsLights=Ra(B),ft.lightsStateVersion=ne,ft.needsLights&&(re.ambientLightColor.value=mt.state.ambient,re.lightProbe.value=mt.state.probe,re.sunLights.value=mt.state.sun,re.sunLightShadows.value=mt.state.sunShadow,re.directionalLights.value=mt.state.directional,re.directionalLightShadows.value=mt.state.directionalShadow,re.spotLights.value=mt.state.spot,re.spotLightShadows.value=mt.state.spotShadow,re.rectAreaLights.value=mt.state.rectArea,re.ltc_1.value=mt.state.rectAreaLTC1,re.ltc_2.value=mt.state.rectAreaLTC2,re.pointLights.value=mt.state.point,re.pointLightShadows.value=mt.state.pointShadow,re.hemisphereLights.value=mt.state.hemi,re.sunShadowMatrix.value=mt.state.sunShadowMatrix,re.sunShadowCascade.value=mt.state.sunShadowCascade,re.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,re.spotLightMatrix.value=mt.state.spotLightMatrix,re.spotLightMap.value=mt.state.spotLightMap,re.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=Ta(M.state.lightProbeGridArray),ft.currentProgram=De,ft.uniformsList=null,De}function Fl(B,st,_t,ft,mt){let Zt=se.get(B),ne=Zt.currentProgram.id+","+ft+","+mt,Ht=Zt.programVariants.get(ne);return Ht===void 0?(Ht=Oi(B,st,_t),Zt.programVariants.set(ne,Ht)):(Zt.currentProgram=Ht,Zt.uniformsList=null,Zt.outputColorSpace=ft,Zt.toneMapping=mt),Ht}function wa(B){if(B.uniformsList===null){let st=B.currentProgram.getUniforms();B.uniformsList=us.seqWithValue(st.seq,B.uniforms)}return B.uniformsList}function Bi(B,st){let _t=se.get(B);_t.outputColorSpace=st.outputColorSpace,_t.batching=st.batching,_t.batchingColor=st.batchingColor,_t.instancing=st.instancing,_t.instancingColor=st.instancingColor,_t.instancingMorph=st.instancingMorph,_t.skinning=st.skinning,_t.morphTargets=st.morphTargets,_t.morphNormals=st.morphNormals,_t.morphColors=st.morphColors,_t.morphTargetsCount=st.morphTargetsCount,_t.numClippingPlanes=st.numClippingPlanes,_t.numIntersection=st.numClipIntersection,_t.vertexAlphas=st.vertexAlphas,_t.vertexTangents=st.vertexTangents,_t.toneMapping=st.toneMapping}function Ms(B,st,_t,ft,mt){st.isScene!==!0&&(st=St),me.resetTextureUnits();let Zt=st.fog,ne=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?st.environment:null,Ht=w===null?A.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Be.workingColorSpace,$t=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ie=X.get(ft.envMap||ne,$t),_e=ft.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,De=!!_t.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),re=!!_t.morphAttributes.position,Ae=!!_t.morphAttributes.normal,sn=!!_t.morphAttributes.color,Ye=vi;ft.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ye=A.toneMapping);let z=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,at=z!==void 0?z.length:0,Q=se.get(ft),rt=M.state.lights;if(T===!0&&(k===!0||B!==$)){let jt=B===$&&ft.id===D;Et.setState(ft,B,jt)}let lt=!1,pt=!1;ft.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==rt.state.version||mt.isBatchedMesh&&Q.batching===!1||!mt.isBatchedMesh&&Q.batching===!0||mt.isBatchedMesh&&Q.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&Q.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&Q.instancing===!1||!mt.isInstancedMesh&&Q.instancing===!0||mt.isSkinnedMesh&&Q.skinning===!1||!mt.isSkinnedMesh&&Q.skinning===!0||mt.isInstancedMesh&&Q.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&Q.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&Q.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&Q.instancingMorph===!1&&mt.morphTexture!==null||Q.envMap!==ie||ft.fog===!0&&Q.fog!==Zt||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==Et.numPlanes||Q.numIntersection!==Et.numIntersection)||Q.vertexAlphas!==_e||Q.vertexTangents!==De||Q.morphTargets!==re||Q.morphNormals!==Ae||Q.morphColors!==sn||Q.morphTargetsCount!==at||Q.numLightProbeGrids!==Ta(M.state.lightProbeGridArray)?lt=!0:(Q.outputColorSpace!==Ht||Q.toneMapping!==Ye)&&(pt=!0):(lt=!0,Q.__version=ft.version);let At=Q.currentProgram;(lt===!0||pt===!0)&&(At=pt===!0?Fl(ft,st,mt,Ht,Ye):Oi(ft,st,mt),O&&ft.isNodeMaterial&&O.onUpdateProgram(ft,At,Q));let zt=!1,Ut=!1,Wt=!1,Xt=At.getUniforms(),qt=Q.uniforms;if(Ft.useProgram(At.program)&&(zt=!0,Ut=!0,Wt=!0),ft.id!==D&&(D=ft.id,Ut=!0),zt||$!==B){Ft.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Xt.setValue(q,"projectionMatrix",B.projectionMatrix),Xt.setValue(q,"viewMatrix",B.matrixWorldInverse);let xe=Xt.map.cameraPosition;xe!==void 0&&xe.setValue(q,ht.setFromMatrixPosition(B.matrixWorld)),ue.logarithmicDepthBuffer&&Xt.setValue(q,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Xt.setValue(q,"isOrthographic",B.isOrthographicCamera===!0),$!==B&&($=B,Ut=!0,Wt=!0)}if(Q.needsLights&&(rt.state.sunShadowMap.length>0&&Xt.setValue(q,"sunShadowMap",rt.state.sunShadowMap,me),rt.state.directionalShadowMap.length>0&&Xt.setValue(q,"directionalShadowMap",rt.state.directionalShadowMap,me),rt.state.spotShadowMap.length>0&&Xt.setValue(q,"spotShadowMap",rt.state.spotShadowMap,me),rt.state.pointShadowMap.length>0&&Xt.setValue(q,"pointShadowMap",rt.state.pointShadowMap,me)),mt.isSkinnedMesh){Xt.setOptional(q,mt,"bindMatrix"),Xt.setOptional(q,mt,"bindMatrixInverse");let jt=mt.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Xt.setValue(q,"boneTexture",jt.boneTexture,me))}mt.isBatchedMesh&&(Xt.setOptional(q,mt,"batchingTexture"),Xt.setValue(q,"batchingTexture",mt._matricesTexture,me),Xt.setOptional(q,mt,"batchingIdTexture"),Xt.setValue(q,"batchingIdTexture",mt._indirectTexture,me),Xt.setOptional(q,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Xt.setValue(q,"batchingColorTexture",mt._colorsTexture,me));let vt=_t.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&Tt.update(mt,_t,At),(Ut||Q.receiveShadow!==mt.receiveShadow)&&(Q.receiveShadow=mt.receiveShadow,Xt.setValue(q,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&st.environment!==null&&(qt.envMapIntensity.value=st.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=E_()),Ut){if(Xt.setValue(q,"toneMappingExposure",A.toneMappingExposure),Q.needsLights&&Aa(qt,Wt),Zt&&ft.fog===!0&&Bt.refreshFogUniforms(qt,Zt),Bt.refreshMaterialUniforms(qt,ft,it,Z,M.state.transmissionRenderTarget[B.id]),Q.needsLights&&Q.numLightProbeGrids>0){let jt=x,xe=0;for(let Re of M.state.lightProbeGridArray)Re.texture!==null&&(jt.textures[xe]=Re.texture,jt.min[xe]=Re.boundingBox.min,jt.max[xe]=Re.boundingBox.max,jt.resolution[xe]=Re.resolution,xe++);for(let Re in jt)jt[Re].length=xe;qt.probesSH.value=jt.textures,qt.probesMin.value=jt.min,qt.probesMax.value=jt.max,qt.probesResolution.value=jt.resolution}us.upload(q,wa(Q),qt,me)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(us.upload(q,wa(Q),qt,me),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Xt.setValue(q,"center",mt.center),Xt.setValue(q,"modelViewMatrix",mt.modelViewMatrix),Xt.setValue(q,"normalMatrix",mt.normalMatrix),Xt.setValue(q,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let jt=ft.uniformsGroups;for(let xe=0,Re=jt.length;xe<Re;xe++){let Oe=jt[xe];fe.update(Oe,At),fe.bind(Oe,At)}}return At}function Aa(B,st){B.ambientLightColor.needsUpdate=st,B.lightProbe.needsUpdate=st,B.sunLights.needsUpdate=st,B.sunLightShadows.needsUpdate=st,B.directionalLights.needsUpdate=st,B.directionalLightShadows.needsUpdate=st,B.pointLights.needsUpdate=st,B.pointLightShadows.needsUpdate=st,B.spotLights.needsUpdate=st,B.spotLightShadows.needsUpdate=st,B.rectAreaLights.needsUpdate=st,B.hemisphereLights.needsUpdate=st}function Ra(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(B,st,_t){let ft=se.get(B);ft.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),se.get(B.texture).__webglTexture=st,se.get(B.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:_t,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,st){let _t=se.get(B);_t.__webglFramebuffer=st,_t.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(B,st=0,_t=0){w=B,H=st,L=_t;let ft=null,mt=!1,Zt=!1;if(B){let Ht=se.get(B);if(Ht.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(q.FRAMEBUFFER,Ht.__webglFramebuffer),W.copy(B.viewport),et.copy(B.scissor),ct=B.scissorTest,Ft.viewport(W),Ft.scissor(et),Ft.setScissorTest(ct),D=-1;return}else if(Ht.__webglFramebuffer===void 0)me.setupRenderTarget(B);else if(Ht.__hasExternalTextures)me.rebindTextures(B,se.get(B.texture).__webglTexture,se.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let _e=B.depthTexture;if(Ht.__boundDepthTexture!==_e){if(_e!==null&&se.has(_e)&&(B.width!==_e.image.width||B.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(B)}}let $t=B.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Zt=!0);let ie=se.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(ie[st])?ft=ie[st][_t]:ft=ie[st],mt=!0):B.samples>0&&me.useMultisampledRTT(B)===!1?ft=se.get(B).__webglMultisampledFramebuffer:Array.isArray(ie)?ft=ie[_t]:ft=ie,W.copy(B.viewport),et.copy(B.scissor),ct=B.scissorTest}else W.copy(gt).multiplyScalar(it).floor(),et.copy(Rt).multiplyScalar(it).floor(),ct=j;if(_t!==0&&(ft=Y),Ft.bindFramebuffer(q.FRAMEBUFFER,ft)&&Ft.drawBuffers(B,ft),Ft.viewport(W),Ft.scissor(et),Ft.setScissorTest(ct),mt){let Ht=se.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ht.__webglTexture,_t)}else if(Zt){let Ht=st;for(let $t=0;$t<B.textures.length;$t++){let ie=se.get(B.textures[$t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+$t,ie.__webglTexture,_t,Ht)}}else if(B!==null&&_t!==0){let Ht=se.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ht.__webglTexture,_t)}D=-1};function Mi(B){let st=se.get(B);return(st.__readFormat!==B.format||st.__readType!==B.type)&&(st.__readFormat=B.format,st.__readType=B.type,st.__formatReadable=ue.textureFormatReadable(B.format),st.__typeReadable=ue.textureTypeReadable(B.type)),st}this.readRenderTargetPixels=function(B,st,_t,ft,mt,Zt,ne,Ht=0){if(!(B&&B.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ne!==void 0&&($t=$t[ne],Array.isArray($t)&&($t=$t[0])),$t){Ft.bindFramebuffer(q.FRAMEBUFFER,$t);try{let ie=B.textures[Ht],_e=ie.format,De=ie.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ht);let re=Mi(ie);if(re.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=B.width-ft&&_t>=0&&_t<=B.height-mt&&q.readPixels(st,_t,ft,mt,Ot.convert(_e),Ot.convert(De),Zt)}finally{let ie=w!==null?se.get(w).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(B,st,_t,ft,mt,Zt,ne,Ht=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=se.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&ne!==void 0&&($t=$t[ne],Array.isArray($t)&&($t=$t[0])),$t)if(st>=0&&st<=B.width-ft&&_t>=0&&_t<=B.height-mt){Ft.bindFramebuffer(q.FRAMEBUFFER,$t);let ie=B.textures[Ht],_e=ie.format,De=ie.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ht);let re=Mi(ie);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ae),q.bufferData(q.PIXEL_PACK_BUFFER,Zt.byteLength,q.STREAM_READ),q.readPixels(st,_t,ft,mt,Ot.convert(_e),Ot.convert(De),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let sn=w!==null?se.get(w).__webglFramebuffer:null;Ft.bindFramebuffer(q.FRAMEBUFFER,sn);let Ye=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ku(q,Ye,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ae),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Zt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ae),q.deleteSync(Ye),Zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,st=null,_t=0){let ft=Math.pow(2,-_t),mt=Math.floor(B.image.width*ft),Zt=Math.floor(B.image.height*ft),ne=st!==null?st.x:0,Ht=st!==null?st.y:0;me.setTexture2D(B,0),q.copyTexSubImage2D(q.TEXTURE_2D,_t,0,0,ne,Ht,mt,Zt),Ft.unbindTexture()},this.copyTextureToTexture=function(B,st,_t=null,ft=null,mt=0,Zt=0){let ne,Ht,$t,ie,_e,De,re,Ae,sn,Ye=B.isCompressedTexture?B.mipmaps[Zt]:B.image;if(_t!==null)ne=_t.max.x-_t.min.x,Ht=_t.max.y-_t.min.y,$t=_t.isBox3?_t.max.z-_t.min.z:1,ie=_t.min.x,_e=_t.min.y,De=_t.isBox3?_t.min.z:0;else{let Xt=Math.pow(2,-mt);ne=Math.floor(Ye.width*Xt),Ht=Math.floor(Ye.height*Xt),B.isDataArrayTexture?$t=Ye.depth:B.isData3DTexture?$t=Math.floor(Ye.depth*Xt):$t=1,ie=0,_e=0,De=0}ft!==null?(re=ft.x,Ae=ft.y,sn=ft.z):(re=0,Ae=0,sn=0);let z=Ot.convert(st.format),at=Ot.convert(st.type),Q;st.isData3DTexture?(me.setTexture3D(st,0),Q=q.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(me.setTexture2DArray(st,0),Q=q.TEXTURE_2D_ARRAY):(me.setTexture2D(st,0),Q=q.TEXTURE_2D),Ft.activeTexture(q.TEXTURE0),Ft.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,st.flipY),Ft.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),Ft.pixelStorei(q.UNPACK_ALIGNMENT,st.unpackAlignment);let rt=Ft.getParameter(q.UNPACK_ROW_LENGTH),lt=Ft.getParameter(q.UNPACK_IMAGE_HEIGHT),pt=Ft.getParameter(q.UNPACK_SKIP_PIXELS),At=Ft.getParameter(q.UNPACK_SKIP_ROWS),zt=Ft.getParameter(q.UNPACK_SKIP_IMAGES);Ft.pixelStorei(q.UNPACK_ROW_LENGTH,Ye.width),Ft.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ye.height),Ft.pixelStorei(q.UNPACK_SKIP_PIXELS,ie),Ft.pixelStorei(q.UNPACK_SKIP_ROWS,_e),Ft.pixelStorei(q.UNPACK_SKIP_IMAGES,De);let Ut=B.isDataArrayTexture||B.isData3DTexture,Wt=st.isDataArrayTexture||st.isData3DTexture;if(B.isDepthTexture){let Xt=se.get(B),qt=se.get(st),vt=se.get(Xt.__renderTarget),jt=se.get(qt.__renderTarget);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,vt.__webglFramebuffer),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let xe=0;xe<$t;xe++)Ut&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,se.get(B).__webglTexture,mt,De+xe),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,se.get(st).__webglTexture,Zt,sn+xe)),q.blitFramebuffer(ie,_e,ie+ne,_e+Ht,re,Ae,re+ne,Ae+Ht,q.DEPTH_BUFFER_BIT,q.NEAREST);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(mt!==0||B.isRenderTargetTexture||se.has(B)){let Xt=se.get(B),qt=se.get(st);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,N),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,U);for(let vt=0;vt<$t;vt++)Ut?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Xt.__webglTexture,mt,De+vt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Xt.__webglTexture,mt),Wt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.__webglTexture,Zt,sn+vt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,qt.__webglTexture,Zt),mt!==0?q.blitFramebuffer(ie,_e,ie+ne,_e+Ht,re,Ae,re+ne,Ae+Ht,q.COLOR_BUFFER_BIT,q.NEAREST):Wt?q.copyTexSubImage3D(Q,Zt,re,Ae,sn+vt,ie,_e,ne,Ht):q.copyTexSubImage2D(Q,Zt,re,Ae,ie,_e,ne,Ht);Ft.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Wt?B.isDataTexture||B.isData3DTexture?q.texSubImage3D(Q,Zt,re,Ae,sn,ne,Ht,$t,z,at,Ye.data):st.isCompressedArrayTexture?q.compressedTexSubImage3D(Q,Zt,re,Ae,sn,ne,Ht,$t,z,Ye.data):q.texSubImage3D(Q,Zt,re,Ae,sn,ne,Ht,$t,z,at,Ye):B.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Zt,re,Ae,ne,Ht,z,at,Ye.data):B.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Zt,re,Ae,Ye.width,Ye.height,z,Ye.data):q.texSubImage2D(q.TEXTURE_2D,Zt,re,Ae,ne,Ht,z,at,Ye);Ft.pixelStorei(q.UNPACK_ROW_LENGTH,rt),Ft.pixelStorei(q.UNPACK_IMAGE_HEIGHT,lt),Ft.pixelStorei(q.UNPACK_SKIP_PIXELS,pt),Ft.pixelStorei(q.UNPACK_SKIP_ROWS,At),Ft.pixelStorei(q.UNPACK_SKIP_IMAGES,zt),Zt===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&q.generateMipmap(Q),Ft.unbindTexture()},this.initRenderTarget=function(B){se.get(B).__webglFramebuffer===void 0&&me.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?me.setTextureCube(B,0):B.isData3DTexture?me.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?me.setTexture2DArray(B,0):me.setTexture2D(B,0),Ft.unbindTexture()},this.resetState=function(){H=0,L=0,w=null,Ft.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Pf={type:"change"},fh={type:"start"},Df={type:"end"},Rl=new Ii,Lf=new Pn,T_=Math.cos(70*Jn.DEG2RAD),gn=new nt,Un=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uh=1e-6,Cl=class extends ha{constructor(t,e=null){super(t,e),this.state=Ve.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ti.ROTATE,MIDDLE:ti.DOLLY,RIGHT:ti.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new Vn,this._lastTargetPosition=new nt,this._quat=new Vn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new as,this._sphericalDelta=new as,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new nt,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=A_.bind(this),this._onPointerDown=w_.bind(this),this._onPointerUp=R_.bind(this),this._onContextMenu=U_.bind(this),this._onMouseWheel=P_.bind(this),this._onKeyDown=L_.bind(this),this._onTouchStart=D_.bind(this),this._onTouchMove=N_.bind(this),this._onMouseDown=C_.bind(this),this._onMouseMove=I_.bind(this),this._interceptControlDown=F_.bind(this),this._interceptControlUp=O_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pf),this.update(),this.state=Ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),r<-Math.PI?r+=Un:r>Math.PI&&(r-=Un),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=gn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new nt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rl.origin.copy(this.object.position),Rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rl.direction))<T_?this.object.lookAt(this.target):(Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rl.intersectPlane(Lf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uh||this._lastTargetPosition.distanceToSquared(this.target)>uh?(this.dispatchEvent(Pf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;gn.copy(r).sub(this.target);let s=gn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function A_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function R_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Df),this.state=Ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function C_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ve.DOLLY;break;case ti.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}break;case ti.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(fh)}function I_(i){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function P_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(i.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Df))}function L_(i){this.enabled!==!1&&this._handleKeyDown(i)}function D_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1){this.state=Ve.NONE;break}this._handleTouchStartRotate(i),this.state=Ve.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1){this.state=Ve.NONE;break}this._handleTouchStartPan(i),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ve.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(fh)}function N_(i){switch(this._trackPointer(i),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ve.NONE}}function U_(i){this.enabled!==!1&&i.preventDefault()}function F_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dh=new Pn,Il=new dr,ps=new Ct,ph=new nt,Pl=class extends Cl{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ti.PAN,MIDDLE:ti.DOLLY,RIGHT:ti.ROTATE},this.touches={ONE:ci.PAN,TWO:ci.DOLLY_ROTATE},this._panWorldStart=new nt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;dh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();ps.x=(t.clientX-n.left)/n.width*2-1,ps.y=-((t.clientY-n.top)/n.height)*2+1,Il.setFromCamera(ps,this.object),Il.ray.intersectPlane(dh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();ps.x=(t.clientX-n.left)/n.width*2-1,ps.y=-((t.clientY-n.top)/n.height)*2+1,Il.setFromCamera(ps,this.object),Il.ray.intersectPlane(dh,ph)&&(ph.sub(this._panWorldStart),this._panOffset.copy(ph).negate(),this.update())}};var Ll=class extends ur{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new yn;t.deleteAttribute("uv");let e=new Ki({side:Sn}),n=new Ki,r=new la(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new an(t,n,6),o=new Ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new be(t,ms(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new be(t,ms(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new be(t,ms(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new be(t,ms(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new be(t,ms(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new be(t,ms(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ms(i){return new ia({color:0,emissive:16777215,emissiveIntensity:i})}function er(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],m=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(p.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,p=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let d=0;d<u.count;++d)p.push(u.getX(d)+h);h+=i[m].attributes.position.count}l.setIndex(p)}for(let h in s){let p=Nf(s[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<p;++m){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][m]);let d=Nf(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Nf(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Gn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let m=0,u=h.count;m<u;m++)for(let d=0;d<e;d++){let S=h.getComponent(m,d);o.setComponent(m+p,d,S)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function Ff(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],p=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),d=Math.pow(10,u),S=m*d;for(let g=0;g<s;g++){let b=n?n.getX(g):g,y="";for(let x=0,E=o.length;x<E;x++){let M=o[x],_=i.getAttribute(M),v=_.itemSize;for(let C=0;C<v;C++)y+=`${Math.trunc(_[p[C]](b)*d+S)},`}y in e?h.push(e[y]):(l.push(b),e[y]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,Uf(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(b=>Uf(b,l,c));return f.setIndex(h),f}function Uf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var vh={aniso:8,scene:null};function Fn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function de(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new Xs(a);return o.colorSpace=bn,o.anisotropy=vh.aniso,o.wrapS=o.wrapT=s?jn:Yr,o.repeat.set(n||1,r||1),o}function ee(i,t){var e=new Ki(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function _h(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function zf(i,t,e){var n=_h(t,i),r=_h(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Dl=new he;function Fe(){this.p=[],this.n=[],this.c=[]}Fe.prototype={tri:function(i,t,e,n){var r=zf(i,t,e);Dl.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Dl.r,Dl.g,Dl.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],p=[i,e,s],m=[i,n,r],u=[t,n,r],d=[t,n,s],S=[i,n,s];return this.quad(p,h,d,S,a),this.quad(c,l,m,u,a),this.quad(h,c,u,d,a),this.quad(l,p,S,m,a),this.quad(S,d,u,m,o||a),this.quad(l,c,h,p,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=_h(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],p=function(m,u,d){return[m[0]+l[0]*u+h[0]*d,m[1]+l[1]*u+h[1]*d,m[2]+l[2]*u+h[2]*d]};return this.quad(p(i,-1,-1),p(i,1,-1),p(t,1,-1),p(t,-1,-1),n),this.quad(p(i,1,-1),p(i,1,1),p(t,1,1),p(t,1,-1),n),this.quad(p(i,1,1),p(i,-1,1),p(t,-1,1),p(t,1,1),n),this.quad(p(i,-1,1),p(i,-1,-1),p(t,-1,-1),p(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Xe;t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("color",new ce(this.c,3));var e=new be(t,ee("#ffffff",Object.assign({vertexColors:!0,side:pe,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Te(){this.p=[],this.n=[],this.u=[]}Te.prototype={tri:function(i,t,e,n,r,s){var a=zf(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Xe;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("normal",new ce(this.n,3)),e.setAttribute("uv",new ce(this.u,2));var n=new be(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var mh=null,Of={};function gs(i){return mh=mh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),Of[i]=Of[i]||ee(i,{map:mh,transparent:!0,depthWrite:!1,side:pe,roughness:.6})}var gh=null,Bf={};function xh(i){return gh=gh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),Bf[i]=Bf[i]||ee(i,{map:gh,transparent:!0,alphaTest:.35,side:pe,roughness:.8})}function je(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var Mt=13,qe="#f1efea";var Mr="#38342f",$n="#c4680f",Ul="#c4232a";function On(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Bn(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Bn.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function p(U,H,L,w){On(s,h.x(U),h.y(w),(H-U)*r,(w-L)*r,n.dark)}function m(U,H,L,w,D){h.rect(U,H,L,w,D)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;p(t-o/2,t-o/2+u-.2,l+2.6,l+8),p(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),p(t-o/2+u+.1,t+o/2,l+.1,l+8),p(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var d=o*.38,S=n.flip?t+o/2-d:t-o/2,f=n.flip?t-o/2:t-o/2+d+.45;p(S,S+d,l+2.7,l+7.7),p(S,S+d,l+8.15,l+c),p(S,S+d,l+.2,l+2.3),p(f,f+o-d-.45,l+.2,l+2.3),p(f,f+o-d-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var b=t-o/2+g*o/3+(g?.22:0),y=t-o/2+(g+1)*o/3-(g<2?.22:0);p(b,y,l+.2,l+2.3),p(b,y,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var x=o*.36,E=t-x/2-.35,M=t+x/2+.35;p(t-o/2,E,l+.2,l+3.1),p(t-o/2,E,l+3.6,l+c),p(M,t+o/2,l+.2,l+3.1),p(M,t+o/2,l+3.6,l+c),p(t-x/2+.3,t+x/2-.3,l+.4,l+3.1),p(t-x/2+.3,t+x/2-.3,l+3.6,l+8.2),p(t-x/2+.3,t+x/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,v=n.flip?t+o/2-_:t-o/2,C=n.flip?t-o/2:t-o/2+_+.4,A=o-_-.4;p(v+.35,v+_-.35,l+.4,l+3.1),p(v+.35,v+_-.35,l+3.6,l+8.2),p(v+.35,v+_-.35,l+8.8,l+c-.2),p(C,C+A,l+.2,l+3.1),p(C,C+A,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var R=n.md;R?(p(t-o/2,t+o/2,R+.2,n.y1),n.two?(p(t-o/2,t-.18,n.y0,R-.2),p(t+.18,t+o/2,n.y0,R-.2)):p(t-o/2,t+o/2,n.y0,R-.2)):(p(t-o/2,t-.18,n.y0,n.y1),p(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),p(t-o/2,t-.2,e+4,e+10.2),p(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var O=0;O<3;O++){var Y=t-o/2+O*o/3+.18,N=Y+o/3-.36;p(Y,N,e+1,e+3.6),p(Y,N,e+3.95,e+9),p(Y,N,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),p(t-o/2,t-.15,e+1.8,e+8),p(t+.15,t+o/2,e+1.8,e+8),p(t-o/2,t-.15,e+8.35,e+10.8),p(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;On(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),On(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),On(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=Fn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return de(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var br="#332b2c";function nr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*Mt,l=new Fe,c={},h=new Ke,p=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),p.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Te},m.sideU=function(u,d){return(u>0?d-.5:.5-d)*s},m.side=function(u,d,S,f){var g=new Bn(s,o,f||0,r);S(g);var b=null,y=new Te,x=o+(f||0),E={P:g,T:y,uv:function(M,_){return[M/s,_/x]},q:function(M,_,v,C,A){var R=function(Y){return u>0?Y-s/2:s/2-Y},O=d+(u>0?A||0:-(A||0));y.quad([R(M),v,O],[R(_),v,O],[R(_),C,O],[R(M),C,O],E.uv(M,v),E.uv(_,v),E.uv(_,C),E.uv(M,C))},t:function(M,_,v,C){var A=function(O){return u>0?O-s/2:s/2-O},R=d+(u>0?C:-C);y.tri([A(M[0]),M[1],R],[A(_[0]),_[1],R],[A(v[0]),v[1],R],E.uv(M[0],M[1]),E.uv(_[0],_[1]),E.uv(v[0],v[1]))},done:function(M){m.add(y.mesh(ee("#ffffff",Object.assign({map:g.tex(),side:pe,roughness:.7},M||{}))))}};return E},m.balcony=function(u,d,S,f,g,b,y,x){x=x||{};var E=u>0?d-s/2:s/2-d,M=u*a/2,_=u*(a/2+g),v=m.rail(y||n.rail||"#2f3133");l.box(E-f/2,E+f/2,S-1.3,S,Math.min(M,_),Math.max(M,_),b),je(v,[E-f/2,S,_-u*.2],[E+f/2,S,_-u*.2],4.7),x.open||(je(v,[E-f/2,S,M],[E-f/2,S,_],4.7),je(v,[E+f/2,S,M],[E+f/2,S,_],4.7))},m.fin=function(u,d,S,f,g,b,y){var x=u>0?d-s/2:s/2-d,E=u*a/2,M=u*(a/2+g);y=y||.9,l.box(x-y/2,x+y/2,S,f,Math.min(E,M),Math.max(E,M),b)},m.entrance=function(u,d,S,f){f=f||{};var g=u>0?d-s/2:s/2-d,b=u*a/2,y=f.d||7,x=f.w||12,E=function(_){return b+u*_},M=function(_,v,C,A,R,O,Y,N){l.box(_,v,C,A,Math.min(E(R),E(O)),Math.max(E(R),E(O)),Y,N)};M(g-x/2,g+x/2,S+11.2,S+12.1,0,y,f.canopy||"#2f3235"),f.posts&&(M(g-x/2,g-x/2+.7,S,S+11.2,y-.8,y,f.posts),M(g+x/2-.7,g+x/2,S,S+11.2,y-.8,y,f.posts)),M(g-x/2-1,g+x/2+1,S,S+1.1,0,y+.6,"#c9c5bc","#d9d5cc"),M(g-x/2-1,g+x/2+1,S,S+.55,y+.6,y+2.2,"#bdb9b0","#cfcbc2"),f.side&&(M(g-x/2-.2,g-x/2+.8,S,S+12,0,1.6,f.side),M(g+x/2-.8,g+x/2+.2,S,S+12,0,1.6,f.side))},m.roof=function(u){var d=u.x0===void 0?-s/2:u.x0,S=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,b=u.rh,y=1.1,x=new Te,E=a/2,M=b/E,_=g-f*M+.9,v=g+b+.9,C=d-(u.end0||0),A=S+(u.end1||0);function R(O,Y,N,U,H,L){var w=Math.hypot(Y[0]-O[0],Y[1]-O[1],Y[2]-O[2]),D=Math.hypot(U[0]-O[0],U[1]-O[1],U[2]-O[2]);L=L||[[0,0],[w/10,0],[w/10,D/10],[0,D/10]],x.quad(O,Y,N,U,L[0],L[1],L[2],L[3]),l.skirt(O,Y,N,U,y,H||u.edge||"#5b5550")}[1,-1].forEach(function(O){var Y=(u.gables||[]).filter(function(w){return w.sd===O}).sort(function(w,D){return w.x-D.x}),N=[C];Y.forEach(function(w){w.kn!==void 0&&N.push(w.x-w.hw-.2,w.x+w.hw+.2)}),N.push(A);for(var U=0;U+1<N.length;U++){var H=U%2?E-.6:E+f,L=U%2?g+.6*M+.9:_;N[U+1]-N[U]>.3&&R([N[U],L,O*H],[N[U+1],L,O*H],[N[U+1],v,0],[N[U],v,0]),!(U%2)&&u.gutter&&l.box(N[U],N[U+1],_-1.5,_-.4,Math.min(O*(E+f),O*(E+f+.8)),Math.max(O*(E+f),O*(E+f+.8)),u.gutter)}Y.forEach(function(w){var D=w.kn||0,$=w.h,W=w.dy||0,et=w.eo||3.2,ct=O*(E+5),V=$/w.hw,I=Math.min(v,g+W+D+$+1.5),J=g+W+D,Z=I-V*(w.hw+et),it=function(xt){return O*Math.max(0,(v-xt)/M-.5)},ot=Math.hypot(w.hw+et,I-Z)/10;J>g&&[-1,1].forEach(function(xt){var gt=w.x+xt*w.hw,Rt=Math.max(0,E-(J-g)/M);l.tri([gt,g,O*E],[gt,J,O*E],[gt,J,O*Rt],w.col||"#46474a")}),[-1,1].forEach(function(xt){var gt=it(Z),Rt=it(I),j=w.x+xt*(w.hw+et);R([j,Z,ct],[w.x,I,ct],[w.x,I,Rt],[j,Z,gt],w.edge,[[0,0],[0,ot],[Math.abs(ct-Rt)/10,ot],[Math.abs(ct-gt)/10,0]])})})}),m.add(x.mesh(ee(u.color,{map:i.roofTex(u.tex||"tile"),side:pe,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,d){var S=u*s/2,f=d.E||o,g=d.rh||0,b=d.y0===void 0?-e.z:d.y0,y=a/2,x=g/y,E=d.par?2:0;if(l.quad([S,b,y],[S,b,-y],[S,f+E,-y],[S,f+E,y],d.col),g&&l.tri([S,f+E,-y],[S,f+g+E,0],[S,f+E,y],d.col),d.plinth){var M=S+u*.15;l.quad([M,b,y],[M,b,-y],[M,d.ph||8,-y],[M,d.ph||8,y],d.plinth)}d.num&&m.num(d.num,S+u*.5,f-(d.ny||6),d.nz===void 0?y-9:d.nz,u,d.ns),d.par&&[-1,1].forEach(function(_){var v=y+(d.pe===void 0?1.4:d.pe),C=f+E-(v-y)*x;l.slab([S-u*1.5,C,_*v],[S+u*.02,C,_*v],[S+u*.02,f+g+E,0],[S-u*1.5,f+g+E,0],3.4,d.col),l.slab([S-u*1.8,C+.75,_*(v+.2)],[S+u*.5,C+.75,_*(v+.2)],[S+u*.5,f+g+E+.75,0],[S-u*1.8,f+g+E+.75,0],.75,d.par)})},m.num=function(u,d,S,f,g,b){b=b||1;var y=new be(new Mn(11.6*b,8.7*b),ee("#ffffff",{map:i.numTex(u),transparent:!0,side:pe}));y.position.set(d,S,f),y.rotation.y=g*Math.PI/2,y.castShadow=!1,y.userData.keep=1,m.add(y)},m.chimney=function(u,d,S,f,g,b,y){var x=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(d)*x;if(l.box(u-S/2,u+S/2,E-6,E+g,d-f/2,d+f/2,b),l.box(u-S/2-.5,u+S/2+.5,E+g,E+g+.9,d-f/2-.5,d+f/2+.5,y||"#3a3634"),i.brick&&b==="#8a5a48")for(var M=-S/2+.8;M<S/2;M+=1.6)l.box(u+M-.2,u+M+.2,E-5,E+g,d-f/2-.12,d+f/2+.12,"#5d3b30")},m.terraces=function(u,d,S,f){f=f||{};var g=f.y||0,b=u*a/2,y=function(x,E,M,_,v,C,A,R){var O=b+u*v,Y=b+u*C;l.box(Math.min(x,E),Math.max(x,E),M,_,Math.min(O,Y),Math.max(O,Y),A,R)};d.forEach(function(x){var E=m.sideU(u,x[0]),M=m.sideU(u,x[1]),_=Math.max(1,Math.round(Math.abs(M-E)/(f.step||16)));y(E,M,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&y(E,M,g,g+.85,f.deck||5,S,"#6d9a4a","#79a854");for(var v=0;v<=_;v++){var C=E+(M-E)*v/_;y(C-.35,C+.35,g,g+(f.ph||5),0,f.pd||S,f.part||"#e9e7e2")}f.hedge&&y(E,M,g,g+f.hedge,S-2.8,S,"#47702f","#5a8a3a"),f.front&&je(m.rail(f.front),[E,g+.8,b+u*S],[M,g+.8,b+u*S],f.fh||4.6)})},m.cage=function(u,d,S,f){var g=u*s/2,b="#34373a",y=function(_){return g+u*_},x=function(_,v,C,A,R,O){l.box(Math.min(y(_),y(v)),Math.max(y(_),y(v)),C,A,R,O,b)};[-1.1,1.1].forEach(function(_){x(1,1.35,S,f,d+_-.16,d+_+.16)});for(var E=S+1;E<f;E+=1.5)x(1.05,1.25,E,E+.22,d-1.1,d+1.1);for(var M=S+8;M<=f;M+=3.4)x(1,4,M,M+.3,d-1.7,d-1.45),x(1,4,M,M+.3,d+1.45,d+1.7),x(3.8,4.05,M,M+.3,d-1.7,d+1.7);[-1.6,0,1.6].forEach(function(_){x(3.8,4.05,S+8,f,d+_-.12,d+_+.12)})},m.fire=function(u,d,S,f,g){var b=u*s/2,y="#2b2e32",x=function(N){return b+u*N},E=6.4,M=3.1,_=function(N,U,H,L,w,D){l.box(Math.min(x(N),x(U)),Math.max(x(N),x(U)),H,L,Math.min(w,D),Math.max(w,D),y)},v=function(N,U,H,L,w,D,$){l.bar([x(N),U,H],[x(L),w,D],$,y)};function C(N,U,H,L,w,D){D=D===void 0?w:D,[2.4,4.6].forEach(function(J){v(N,w+J,U,H,D+J,L,.3)});for(var $=0,W=Math.max(1,Math.round(Math.hypot(H-N,L-U)/5));$<=W;$++){var et=$/W,ct=N+(H-N)*et,V=U+(L-U)*et,I=w+(D-w)*et;v(ct,I,V,ct,I+4.7,V,.32)}}function A(N,U){v(.2,U-6,N,E-.5,U-.4,N,.5)}if(f.length<2){_(.2,E,f[0]-.5,f[0],d,S),C(E,d,E,S,f[0]),C(.3,d,E,d,f[0]),C(.3,S,E,S,f[0]),A(d+1,f[0]),A(S-1,f[0]);return}var R=g>0?d:S,O=g>0?S:d,Y=O>R?1:-1;f.forEach(function(N,U){if(!U){_(.2,E,N-.5,N,R-Y*1,R+Y*8.5),C(E,R-Y,E,R+Y*4.5,N),C(.3,R-Y,E,R-Y,N),C(.3,R+Y*8.5,M,R+Y*8.5,N),A(R,N),A(R+Y*7.5,N);return}_(.2,M,N-.5,N,R,O),_(M,E,N-.5,N,O-Y*9,O),C(E,O-Y*9,E,O,N),C(.3,O,E,O,N),C(M,R+Y*6,M,O-Y*9,N),A(O-Y,N),A(O-Y*8,N),U<f.length-1?(_(M,E,N-.5,N,R,R+Y*5.5),C(E,R,E,R+Y*5,N),C(.3,R,E,R,N),A(R+Y,N)):C(.3,R,M,R,N);for(var H=f[U-1],L=R+Y*5.2,w=O-Y*9,D=9,$=0;$<D;$++){var W=($+.5)/D,et=L+(w-L)*W,ct=H+(N-H)*W;_(M+.3,E-.2,ct,ct+.3,et-.8,et+.8)}[M+.25,E-.15].forEach(function(V){v(V,H,L,V,N,w,.5)}),C(E-.15,L,E-.15,w,H,N)})},m.pit=function(u,d,S,f,g){var b=u*s/2,y=function(v){return b+u*v},x=f-S,E=new Te,M=de(Math.round(x*7),Math.round(d*7),function(v,C,A){v.fillStyle="#2f3132",v.fillRect(0,0,C,A),g.forEach(function(R){for(var O=Math.max(4,Math.round(Math.abs(R[1]-R[0])/1.7)),Y=R[1]>R[0]?1:-1,N=Math.abs(R[1]-R[0])/O,U=0;U<O;U++){var H=1-U/O,L=Math.round(62+118*H),w=R[0]-S+Y*U*N;v.fillStyle="rgb("+L+","+Math.round(L*.97)+","+Math.round(L*.92)+")",v.fillRect(Math.min(w,w+Y*N)*7,0,N*7+1,A),v.fillStyle="rgba(0,0,0,.35)",v.fillRect((Y>0?w+N-.3:w-N)*7,0,2,A)}})},1,1,!0);E.quad([y(.1),.66,S],[y(.1),.66,f],[y(d),.66,f],[y(d),.66,S],[0,0],[1,0],[1,1],[0,1]),m.add(E.mesh(ee("#ffffff",{map:M,side:pe}),!1)),l.box(Math.min(y(d),y(d+.8)),Math.max(y(d),y(d+.8)),0,1.3,S,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");je(_,[y(d+.4),1.2,S],[y(d+.4),1.2,f],4.4),[S,f].forEach(function(v){g.some(function(C){return Math.abs(C[0]-v)<4})||(l.box(Math.min(y(0),y(d)),Math.max(y(0),y(d)),0,1.3,v-.4,v+.4,"#a7a299"),je(_,[y(.2),1.2,v],[y(d+.4),1.2,v],4.4))})},m.stack=function(u,d,S,f,g,b,y,x){var E=a/2,M=n.rh,_=d*(S-g/2),v=d*(S+g/2),C=o+M*(1-(S+g/2)/E)-1,A=o+M+b;if(l.box(u-f/2,u+f/2,C,A,Math.min(_,v),Math.max(_,v),y),l.box(u-f/2-.5,u+f/2+.5,A,A+.8,Math.min(_,v)-.5,Math.max(_,v)+.5,x||"#26262a"),n.plank)for(var R=_;Math.abs(R-_)<g;R+=d*1.5)[-1,1].forEach(function(Y){l.box(u+Y*f/2-.12,u+Y*f/2+.12,C,A,Math.min(R,R+d*.5),Math.max(R,R+d*.5),n.plank)});if(n.plank)for(var O=-f/2+.4;O<f/2;O+=1.3)[_,v].forEach(function(Y){l.box(u+O,u+O+.5,C,A,Y-.12,Y+.12,n.plank)})},m.party=function(u,d,S){var f=a/2,g=n.rh,b=2.4,y=g/f;[-1,1].forEach(function(x){l.slab([u-d/2,o-b*y+1.9,x*(f+b)],[u+d/2,o-b*y+1.9,x*(f+b)],[u+d/2,o+g+2.1,0],[u-d/2,o+g+2.1,0],1.6,S)})},m.strip=function(u,d,S,f,g,b,y){var x=(d+S)/2,E=u>0?d-s/2:s/2-d,M=u>0?S-s/2:s/2-S,_=u*a/2,v=u*(a/2+g);l.box(Math.min(E,M),Math.max(E,M),f-1.3,f,Math.min(_,v),Math.max(_,v),b);var C=m.rail(y||n.rail||"#2f3133");je(C,[E,f,v-u*.2],[M,f,v-u*.2],4.7),[E,M].forEach(function(A){je(C,[A,f,_],[A,f,v],4.7)})},m.boards=function(u,d,S,f,g,b){var y=m.sideU(u,d),x=m.sideU(u,S),E=u*(a/2+f);if(y>x){var M=y;y=x,x=M}l.box(y,x,g,g+1.4,E-.5,E+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(A){l.box(y,x,g+A,g+A+.75,E-.2,E+.2,b)});for(var _=0,v=Math.max(1,Math.round((x-y)/9));_<=v;_++){var C=y+(x-y)*_/v;l.box(C-.3,C+.3,g,g+6.2,E-.4,E+.4,b)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var d=c[u].mesh(gs(u),!1);d.receiveShadow=!1,d.userData.keep=1,m.add(d)}),{group:h,meshes:p,top:o+(n.rh||14)}},m}function Sr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var p=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(p-t),r+17),d=Math.min(c(m-t),r+17),S=r+(h[2]?.7:1.4);function f(y){n.beginPath(),n.moveTo(i.x(p+y),i.y(S+y)),n.lineTo(i.x(m-y),i.y(S+y)),n.lineTo(i.x(m-y),i.y(d-y)),n.lineTo(i.x(p+y),i.y(u-y)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),On(n,i.x(p),i.y(Math.max(u,d)),h[1]*i.S,(Math.max(u,d)-S)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(u,d)-1.6;i.rect(g-.22,g+.22,S,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(p,m,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(p,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Er(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function _s(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||Mr,acc:t||$n,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function B_(i,t,e){var n=nr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,Mr);var d=a.map(function(S,f){return[f?(a[f-1]+S)/2:0,f<13?(S+a[f+1])/2:1]});a.forEach(function(S,f){o[f]||u.rect(d[f][0]*r,d[f][1]*r,Mt,Mt*4,qe),(f===6||f===7)&&u.rect(d[f][0]*r,d[f][1]*r,Mt*2,Mt*3,$n)}),a.forEach(function(S,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",S*r,g*Mt,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,d){for(var S=1;S<5;S++)S===1&&d<3||n.balcony(1,u*r,S*Mt+.6,12.6,o[d]?4:5.4,o[d]?"#4b4744":d===3||d===10?$n:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(d){n.fin(1,a[u]*r+d*6.8,u===1?Mt:0,s,2.6,"#38342f",1.4)})}),yh(n,i,-r/2-4,Nl(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),je(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Nl(r),12.6,n.zs+8.6],4.7),je(n.rail("#2f3133"),[Nl(r),12.6,n.zs],[Nl(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],p=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,Mr),u.rect(0,r,Mt,Mt*4,qe),c.forEach(function(d,S){for(var f=S===3||S===10,g=0;g<5;g++)f?g&&u.opening("t",d*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*Mt+1,y1:g*Mt+11,md:g*Mt+4.6,two:1}):u.opening("d",d*r,g*Mt,{frame:"#f4f4f2",dark:2});f&&u.door(d*r,0,{portal:"#ffffff"})}),h.forEach(function(d){Sr(u,d*r,_s(s))})},18);p.q(0,r,0,s,0),h.forEach(function(u){Er(p,u*r,_s(s),.2),n.balcony(-1,u*r,s+.4,23,6,$n),n.fin(-1,u*r,s,s+11,5.8,$n,1.4)}),p.done(),c.forEach(function(u,d){if(d===3||d===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var S=1;S<5;S++)n.balcony(-1,u*r,S*Mt+.6,12.6,5.4,d===2||d===4?$n:d>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:br,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Mr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),Hf(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,d){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),d%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,d%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function Nl(i){return-i/2+.212*i}function yh(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,p=i.S,m=o>a?1:-1,u=function(g){return de(Math.max(64,Math.round(g*p)),Math.round(h*p),function(b,y,x){b.fillStyle=l.fascia,b.fillRect(0,0,y,x);var E=l.fh*p;On(b,0,E,y,x-E-.7*p,l.glass||!0),b.fillStyle=l.frame||"#26282b";for(var M=0;M<=g;M+=l.mull)b.fillRect(M*p-p*.25,E,p*.5,x);b.fillRect(0,E+(x-E)*.24,y,p*.35),b.fillRect(0,x-.8*p,y,p),l.draw&&g>40&&l.draw(b,p,g,h)},1,1,!0)},d=new Te;d.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(d.mesh(ee("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:pe})));var S=new Te,f=Math.abs(o-a);[e,n].forEach(function(g){S.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(S.mesh(ee("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:pe}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function z_(i,t,e){var n=nr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,Mr),f.rect(0,r,Mt,Mt*4,qe),a.forEach(function(g,b){for(var y=0;y<5;y++)o[b]?y&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:y*Mt+1,y1:y*Mt+11,md:y*Mt+4.6,two:1}):f.opening("d",g*r,y*Mt,{frame:"#f4f4f2",dark:2,w:7});o[b]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Sr(f,g*r,_s(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Er(h,f*r,_s(s),.2),n.balcony(1,f*r,s+.4,23,6,$n),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,f*r,b*Mt+.6,12.4,5.4,l[g]?$n:b===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var p="t d p d t d p d t d p d t".split(" "),m=[];p.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,b=0;b<g;b++)m.push([f,b])});var u=m.length,d=r/u,S=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,Mr),m.forEach(function(g,b){g[0]!=="d"&&f.rect(b*d,(b+1)*d,Mt,Mt*4,qe),g[0]==="p"&&f.rect(b*d,(b+1)*d,Mt*2,Mt*3,$n)}),m.forEach(function(g,b){for(var y=0;y<5;y++)f.opening("d",(b+.5)*d,y*Mt,{frame:"#f4f4f2",dark:2,w:7})})});return S.q(0,r,0,s,0),S.done(),m.forEach(function(f,g){for(var b=1;b<5;b++)n.balcony(-1,(g+.5)*d,b*Mt+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?$n:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(y){n.fin(-1,(g+y)*d,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:d,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:br,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Mr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:Mt,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),J_(n,f),Hf(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var b=g%3?15:9;n.stack(f*r,-1,b/2+4,2.8,b,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function k_(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=nr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var p=c.H,m=p-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var d="#e6e3de",S="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function b(w,D,$){var W=D[1];w.opening(W==="v"?"v":"a",D[0]*h,$*Mt,{frame:d,dark:2,flip:W==="b"})}var y=c.side(1,c.zs,function(w){w.rect(0,h,0,p,qe),w.rect(.7144*h,.779*h,Mt,Mt*3,f),g.forEach(function(D){for(var $=0;$<4;$++)b(w,D,$)})});y.q(0,h,0,p,0),y.done();function x(w,D,$){for(var W=0;W<4;W++){for(var et=W*Mt+.6,ct=0;ct+1<D.length;ct++)c.balcony(w,(D[ct]+D[ct+1])/2*h,et,(D[ct+1]-D[ct])*h,5.4,W&&$[ct]?$n:"#f1efea",S,{open:1});[D[0],D[D.length-1]].forEach(function(I,J){var Z=I*h+(J?-.15:.15),it=w>0?Z-h/2:h/2-Z;je(c.rail(S),[it,et,w*n/2],[it,et,w*(n/2+5.4)],4.7)})}for(var V=1;V+1<D.length;V++)c.fin(w,D[V]*h,0,p,5.2,"#f1efea",.9)}x(1,[.002,.0704,.1448,.21],[]),x(1,[.2158,.28],[1]),x(1,[.2885,.352,.4254,.4946],[1,1,1]),x(1,[.5014,.569,.644,.707],[1,1,1]),x(1,[.7144,.779],[1]),x(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,Mt,Mt*3+.6,5.6,f,1.3),c.fin(1,.7144*h,Mt,Mt*3,5.2,f,.8),c.fin(1,.779*h,Mt,Mt*3,5.2,f,.8);var E=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],M=[.292,.72],_=c.side(-1,c.zy,function(w){w.rect(0,h,0,p,qe),[[.2423,.295],[.7207,.772]].forEach(function(D){w.rect(D[0]*h,D[1]*h,0,p,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(D){w.stripes(D[0]*h,D[1]*h,0,p,u,"#443829",1.4)}),E.forEach(function(D){for(var $=0;$<4;$++)if(D[1]==="s"){var W=D[0]*h,et=$*Mt+1.6;w.rect(W-2.9,W+2.9,et,et+7.6,d),On(w.g,w.x(W-2.5),w.y(et+7.2),2.3*w.S,6.8*w.S,2),On(w.g,w.x(W+.2),w.y(et+7.2),2.3*w.S,6.8*w.S,2)}else b(w,D,$)}),M.forEach(function(D){Sr(w,D*h,_s(m,$n,qe,d))})},18);_.q(0,h,0,p,0),M.forEach(function(w){Er(_,w*h,_s(m),.2),c.balcony(-1,w*h,m+.4,31,6.4,"#f1efea",S),c.fin(-1,w*h,m,m+13,6,$n,1.4)}),_.done(),x(-1,[.002,.069,.154,.2355],[0,1,0]),x(-1,[.295,.3655,.4364,.507],[]),x(-1,[.511,.579,.651,.7207],[]),x(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,Mt*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:br,edge:"#2c2527",end0:.5,end1:.5,gables:M.map(function(w){return{sd:-1,x:c.sideU(-1,w),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:qe}})}),[-1,1].forEach(function(w){c.end(w,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(w){for(var D=0;D<w[1];D++)c.chimney(w[0]*h+(D-1)*1.2,11-D*6.4,3.3,3.5,5.4-(D===1?1.4:0),"#453430","#2d211e");w[1]>1&&c.chimney(w[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var v=de(Math.round(h*c.S),Math.round(l*c.S),function(w,D,$){var W={S:c.S,H:l,top:0,g:w,x:Bn.prototype.x,y:Bn.prototype.y,rect:Bn.prototype.rect,door:Bn.prototype.door};W.rect(0,h,0,l,"#857c74");function et(V,I){W.rect(V*h-I/2-.4,V*h+I/2+.4,5.6,13.4,d),On(w,W.x(V*h-I/2),W.y(13),I*c.S,7*c.S,2),W.rect(V*h-.2,V*h+.2,5.6,13.4,d)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(V){W.rect(V[0]*h,V[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(V){W.rect(V[0]*h,V[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(V){et(V,6)}),W.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var ct=1;ct<15;ct+=1.1)W.rect(.15*h,.192*h,ct,ct+.16,"#523d2c");W.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),W.rect(.199*h,.238*h,0,15.2,"#e6a22e"),W.rect(.715*h,.775*h,0,15.2,"#e6a22e"),W.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),W.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),W.door(.25*h,0,{portal:"#857c74",h:10,w:4}),W.door(.665*h,0,{portal:"#857c74",h:10,w:4}),W.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),C=new Te;C.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(C.mesh(ee("#ffffff",{map:v,side:pe}))),[[.206,23],[.712,35]].forEach(function(w){var D=h/2-w[0]*h,$=D-w[1]/2,W=D+w[1]/2,et=c.zy,ct=et-10.4,V=-l+15.2,I="#f4f2ee",J=function(it,ot,xt,gt,Rt,j,P,G){c.sol.box(it,ot,xt,gt,Math.min(Rt,j),Math.max(Rt,j),P,G)};J($,W,V,V+1.3,ct,ct+1,I),J($,W,V,V+1.3,et-.8,et,I),J($,$+1,V,V+1.3,et,ct,I),J(W-1,W,V,V+1.3,et,ct,I);for(var Z=$+1.4;Z<W-1.4;Z+=1.5)J(Z,Z+.7,V+.3,V+.9,et-.8,ct+1,"#4a4440");J($,$+1.1,-l,V,ct,ct+1.1,I),J($-1,W+1,-l,-l+.7,et,ct-.6,"#c9c5bc","#d9d5cc")});var A=c.zs+e.wid-n,R=-l,O=24,Y=de(2048,Math.round(O*2048/h),function(w,D,$){var W=D/h,et=function(J){return $-J*W};w.fillStyle="#62564b",w.fillRect(0,0,D,$),w.fillStyle="#4b423a";for(var ct=0;ct<D;ct+=15*W)w.fillRect(ct,0,2,$);w.fillRect(0,et(18.6),D,2),On(w,0,et(13.4),D,12.6*W,3),w.fillStyle="#3f3833";for(var V=0;V<=26;V++)w.fillRect(V*D/26-2,et(13.4),V%4?4:16,13.4*W);w.fillRect(0,et(13.6),D,5),w.fillRect(0,et(10.6),D,3);function I(J,Z){w.fillStyle="#93693f",w.fillRect(J*D,et(13.4),(Z-J)*D,13.4*W),w.fillStyle="rgba(50,30,15,.35)";for(var it=0;it<13;it+=1)w.fillRect(J*D,et(it),(Z-J)*D,2)}w.fillStyle="#4b423a",w.fillRect(0,et(2.2),.81*D,2.2*W),I(.283,.362),[.2,.445].forEach(function(J){I(J-.021,J+.021),w.fillStyle="#2d2824",w.fillRect((J-.021)*D,et(13.4),.042*D,3*W),w.fillRect((J-.012)*D,et(10.4),.024*D,10.4*W),On(w,(J-.0095)*D,et(9.6),.019*D,9.2*W,3),w.fillStyle="#d7dadb",w.fillRect((J-.008)*D,et(6.2),3,3*W),w.font="700 "+2*W+"px Arial, sans-serif",w.textAlign="center",w.textBaseline="middle",w.fillText("\u21166",J*D,et(12))}),w.strokeStyle="#cfd3d4",w.lineWidth=3,w.strokeRect(.862*D,et(10),.093*D,10*W),w.fillStyle="#cfd3d4",[.893,.924].forEach(function(J){w.fillRect(J*D-1,et(13),3,13*W)}),w.fillStyle="#f4f4f2",w.font="700 "+4.6*W+"px Arial, sans-serif",w.textAlign="right",w.textBaseline="middle",w.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",D*.985,et(18.8))},1,1,!0),N=new Te,U=de(1024,192,function(w,D,$){var W=$/O;w.fillStyle="#62564b",w.fillRect(0,0,D,$),On(w,0,$-13.4*W,D,12.6*W,3),w.fillStyle="#3f3833";for(var et=0;et<=8;et++)w.fillRect(et*D/8-4,$-13.4*W,8,$);w.fillRect(0,$-13.6*W,D,5)},1,1,!0);N.quad([-h/2,R,A],[h/2,R,A],[h/2,R+O,A],[-h/2,R+O,A],[0,0],[1,0],[1,1],[0,1]),c.add(N.mesh(ee("#ffffff",{map:Y,roughness:.4,metalness:.1,side:pe})));var H=new Te;[-1,1].forEach(function(w){H.quad([w*h/2,R,c.zs-1],[w*h/2,R,A],[w*h/2,R+O,A],[w*h/2,R+O,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(H.mesh(ee("#ffffff",{map:U,roughness:.4,metalness:.1,side:pe}))),c.sol.quad([-h/2,R+O-4,c.zs],[h/2,R+O-4,c.zs],[h/2,R+O-4,A],[-h/2,R+O-4,A],"#5d534b"),c.sol.box(-h/2,h/2,R+O-4,R+O,A-1.4,A-.1,"#6b5f54"),[-1,1].forEach(function(w){c.sol.box(w*h/2-.7,w*h/2+.7,R+O-4,R+O,c.zs,A-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,R+O-1,R+O+8,A-14,A-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(w){c.sol.box(w[0],w[0]+14,R+O-4,R+O+1.5,c.zs+w[1],c.zs+w[1]+8,"#a7abad")});var L=new be(new Mn(37,14.4),ee("#ffffff",{map:de(740,288,function(w,D,$){w.clearRect(0,0,D,$),w.font="italic 900 262px Arial, sans-serif",w.textAlign="center",w.textBaseline="middle",w.lineJoin="miter",w.lineWidth=14,w.fillStyle=w.strokeStyle="#8f1109";for(var W=18;W>0;W-=2)w.fillText("\u0410\u0422\u0411",D/2+W,$*.53+W*.5),w.strokeText("\u0410\u0422\u0411",D/2+W,$*.53+W*.5);w.fillStyle=w.strokeStyle="#ee2418",w.fillText("\u0410\u0422\u0411",D/2-4,$*.53),w.strokeText("\u0410\u0422\u0411",D/2-4,$*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return L.position.set(h/2-20,R+O+5,A+.5),L.userData.keep=1,c.add(L),[.2-.5,.445-.5].forEach(function(w){c.sol.box(w*h-5.4,w*h+5.4,R,R+.7,A,A+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(w*h-7,w*h+7,R+13.5,R+14.2,A,A+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,R,R+.6,A,A+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,R+13.5,R+14.2,A-34,A-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,R,R+13.4,A-32,A-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,R,R+10,A-30,A-25,"#2d2824"),c.done()}var G_={frame:"#f7f7f5",dark:4};function on(i){return Object.assign({},G_,i)}function V_(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,p=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(d){d&&On(o,i.x(h+(u?.3:0)),i.y(d[1]),(p-h-(u?.6:0))*i.S,(d[1]-d[0])*i.S,4)})})}function H_(i,t,e){var n=16.4,r=nr(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",p=17.4,m=30.4,u=3.8,d=a+16.4,S="#f1efea",f=-s/2,g=13.2,b=16.5,y=21,x="#434b55",E=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function M(I,J){for(var Z=0;Z<4;Z++)I.opening("e",J*s,Z*Mt+.3,on({w:8.8,hh:10.6}))}function _(I,J){I.rect(J-(m-p)/2,J+(m-p)/2,0,d,qe);for(var Z=0;Z<5;Z++)I.opening("e",J,Z*Mt+(Z===4?1.4:.3),on({w:7.6,hh:10.6}));I.rect(J+5.2,J+5.7,0,d-2,"#dcdad5")}var v=r.side(1,r.zs,function(I){I.rect(0,s,0,a,qe),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(Z){I.rect(Z[0]*s,Z[1]*s,Mt*3,a,h),I.rect(Z[0]*s,Z[1]*s,0,Mt-1,h)}),E.forEach(function(Z){var it=Z[1]*s;if(Z[0]==="r")for(var ot=1;ot<4;ot++)I.rect(it-6.6,it+6.6,ot*Mt,ot*Mt+12.2,Ul)}),I.rect(.7705*s,.7785*s,Mt*2,a,"#e8c420"),E.forEach(function(Z){if(Z[0]==="c")return M(I,Z[1]);for(var it=0;it<4;it++)I.opening(Z[0]==="h"&&it?"h":"e",Z[1]*s,it*Mt,on({w:Z[0]==="h"&&it?7.4:9.2}))});for(var J=0;J<4;J++)I.opening("h",p-4.4,J*Mt,on({w:6.8,flip:1}));_(I,(p+m)/2)},17);v.q(m-.1,s,0,a,0),v.q(7,p+.1,0,a,0),v.q(p,m,0,d,u),E.forEach(function(I){var J=I[1]*s;I[0]==="c"&&(v.q(J-7,J+7,0,a-1.2,2.6),r.sol.box(J-s/2-7,J-s/2+7,0,a-1.25,r.zs,r.zs+2.55,qe))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(I){for(var J=1;J<4;J++)r.strip(1,I[0]*s,I[1]*s,J*Mt+.5,5.2,S)}),v.done();var C=-s/2+.373*s,A=-s/2+.562*s;yh(r,i,f-g,C,-13,-.05,r.zs-1,r.zs+b,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(I,J,Z){[[.27,5],[.58,5],[.83,5]].forEach(function(it){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(ot,xt){I.fillStyle=ot,I.fillRect((it[0]*Z+xt*4)*J,1.1*J,3.6*J,.7*J)})}),I.fillStyle="#e02a2e",I.font="900 "+2.7*J+"px Arial",I.textBaseline="middle",I.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*J,1.5*J),I.fillStyle="#e9ecee",[30,33.6].forEach(function(it){I.fillRect(it*J,4*J,.3*J,9*J)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(it){I.fillStyle=it[1],I.fillRect(it[0]*J,6*J,3*J,4*J)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+b-.4]],[[f-g+.4,r.zs+b-.4],[C,r.zs+b-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(I){je(r.rail("#2f3133"),[I[0][0],0,I[0][1]],[I[1][0],0,I[1][1]],4.7)});var R=f-g-.08,O=de(Math.round((l+b)*r.S),Math.round(13*r.S),function(I,J,Z){var it={S:r.S,g:I,x:Bn.prototype.x,rect:Bn.prototype.rect,y:function(gt){return(13-gt)*this.S}},ot=l/2;it.rect(0,l+b,0,13,"#43474d"),it.rect(0,l+b,12,13,"#2c2f34"),it.rect(ot-33,ot-17,0,10.6,"#30343a"),it.rect(ot-32,ot-17.8,0,10,"#1b1d20"),it.rect(ot-32,ot-17.8,7,10,"#3c4148");for(var xt=7.4;xt<10;xt+=.7)it.rect(ot-32,ot-17.8,xt,xt+.15,"#2c3036");[[ot-7,8,11.6,6.6],[ot-7,.8,7.6,6.6],[ot+19,7.4,11.6,5.4],[ot+33,7.4,11.4,5]].forEach(function(gt){it.rect(gt[0],gt[0]+gt[3],gt[1],gt[2],"#d9dcdc"),I.fillStyle="#5d6368",I.beginPath(),I.arc(it.x(gt[0]+gt[3]*.4),it.y((gt[1]+gt[2])/2),Math.min(gt[2]-gt[1],gt[3])*.36*it.S,0,7),I.fill()})},1,1,!0),Y=new Te;Y.quad([R,-13,r.zy],[R,-13,r.zs+b],[R,0,r.zs+b],[R,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(Y.mesh(ee("#ffffff",{map:O,side:pe}))),yh(r,i,C,A,-13,4.2,r.zs-1,r.zs+b+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(I,J,Z){I.strokeStyle="rgba(120,95,50,.35)",I.lineWidth=Math.max(1,.1*J);for(var it=0;it<Z;it+=4.4)I.beginPath(),I.moveTo(it*J,0),I.lineTo(it*J,6.4*J),I.stroke();I.beginPath(),I.moveTo(0,3.2*J),I.lineTo(Z*J,3.2*J),I.stroke(),I.fillStyle="#1b1d20",I.fillRect(6*J,1.6*J,15*J,3*J),I.fillRect(27*J,1.6*J,12.6*J,3*J),I.fillStyle="#fff",I.font="900 "+2.2*J+"px Arial",I.textAlign="center",I.textBaseline="middle",I.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*J,3.2*J),I.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*J,3.2*J,11.6*J),I.fillStyle="#e8d9b0";for(var ot=7;ot<10;ot+=.9)I.fillRect(1.2*J,ot*J,(Z-14)*J,.42*J);I.fillStyle="#efb51e",I.fillRect((Z-6.6)*J,7*J,5.4*J,9.6*J),I.fillStyle="#f7f3e6",I.fillRect((Z-6.2)*J,7.4*J,4.6*J,1.7*J)}});var N=r.zs+b,U=C-27;r.sol.slab([U,-2.6,N],[C,-2.6,N],[C,-4.2,N+9],[U,-4.2,N+9],.5,"#eadfc8");for(var H=U;H<C-.1;H+=1.8)r.sol.box(H,H+1.5,-5.4,-4.2,N+8.8,N+9,H%3.6<1.8?"#f3ead7":"#dccfb2");[U+.4,(U+C)/2,C-.6].forEach(function(I){r.sol.box(I-.3,I+.3,-13,-4.4,N+8.2,N+8.8,"#8a7a5e"),r.sol.box(I-1.3,I+1.3,-11,-5,N+8,N+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var L=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],w=[.232,.735],D={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},$=r.side(-1,r.zy,function(I){I.rect(0,s,0,a,qe),[[.424,.4975],[.5025,.572]].forEach(function(Z){I.rect(Z[0]*s,Z[1]*s,Mt*3,a,h),I.rect(Z[0]*s,Z[1]*s,0,Mt-1,h)}),w.forEach(function(Z){var it=Z*s;I.rect(it-25,it+25,Mt*3,a,h),I.rect(it-6,it+6,Mt*.95,a,Ul),I.rect(it-8.6,it+8.6,0,Mt*.95,"#fbfbfa"),Sr(I,it,D)}),L.forEach(function(Z){var it=Z[1]*s;if(Z[0]==="c")return M(I,Z[1]);if(Z[0]==="t")Vf(I,it,4),I.door(it,0,{portal:"#ffffff",w:6.4});else for(var ot=0;ot<4;ot++)I.opening(Z[0],it,ot*Mt,on({w:Z[0]==="h"?7.4:9.6,flip:Z[2]}))});for(var J=0;J<4;J++)I.opening("h",s-p+4.4,J*Mt,on({w:6.8}));_(I,s-(p+m)/2)},19);$.q(0,s-m+.1,0,a,0),$.q(s-p-.1,s-7,0,a,0),$.q(s-m,s-p,0,d,u),w.forEach(function(I){Er($,I*s,D,.2),r.strip(-1,I*s-11.3,I*s+11.3,o+.4,5.6,S),r.entrance(-1,I*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),L.forEach(function(I){var J=I[1]*s,Z=s/2-J;I[0]==="c"&&($.q(J-7,J+7,0,a-1.2,2.6),r.sol.box(Z-7,Z+7,0,a-1.25,r.zy-2.55,r.zy,qe))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(I){for(var J=1;J<4;J++)r.strip(-1,I[0]*s,I[1]*s,J*Mt+.5,5.2,S)}),$.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var W=de(Math.round(y*2*12),Math.round((a+4)*12),function(I,J,Z){var it={S:12,g:I,x:Bn.prototype.x,rect:Bn.prototype.rect,y:function(ot){return(a+4-ot)*this.S}};it.rect(0,y*2,0,a+4,qe),[-1,1].forEach(function(ot){for(var xt=0;xt<4;xt++)V_(it,y+ot*11.4,xt*Mt+.7,14,11.2,c)})},1,1,!0),et=new Te;et.quad([f-.05,0,-y],[f-.05,0,y],[f-.05,a+4,y],[f-.05,a+4,-y],[0,0],[1,0],[1,1],[0,1]),r.add(et.mesh(ee("#ffffff",{map:W,side:pe}))),r.sol.box(f,f+p,0,a+4,-y,y,qe,"#8d9092"),r.sol.box(f+p,f+m,0,d,r.zy-u+.05,r.zs+u-.05,qe,"#8d9092"),r.sol.box(f+p-.3,f+m+.3,d,d+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(I){var J=function(ht,ut){return[Math.min(I*ht,I*ut),Math.max(I*ht,I*ut)]},Z=J(y-.2,l/2-.05),it=J(y,l/2+4.6);r.sol.box(f+7,f+p+.2,0,a-1.4,Z[0],Z[1],qe);for(var ot=1;ot<4;ot++)r.sol.box(f-2.2,f+p,ot*Mt-1.2,ot*Mt,it[0],it[1],"#f4f3f0"),je(r.rail("#2f3133"),[f-2,ot*Mt,I*y],[f-2,ot*Mt,I*(l/2+4.4)],4.7),je(r.rail("#2f3133"),[f-2,ot*Mt,I*(l/2+4.4)],[f+p,ot*Mt,I*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+p,a-1.6,a+4.8,it[0],it[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+p,a+4.8,a+5.2,it[0]-.2,it[1]+.2,"#5b5f64");var xt=3.1,gt=18.3,Rt=Mt*3-1.4,j=a+15.3,P=f-3,G=function(ht,ut,St,Lt,Dt,q,ve){var Nt=J(Dt,q);r.sol.box(ht,ut,St,Lt,Nt[0],Nt[1],ve)};G(P,f,Rt,a+4,xt,xt+1.5,x),G(P,f,Rt,a+4,gt-1.5,gt,x),G(P,f,Rt,Rt+1.5,xt,gt,x),G(P,f+4,a+4,j,xt,xt+1.5,x),G(P,f+4,a+4,j,gt-1.5,gt,x),G(P,f+4,j-1.4,j,xt,gt,x),G(f-1.1,f-.1,a-.8,a+5,xt+1.4,gt-1.4,"#3d444d"),G(f-2.4,f-1.6,a+.2,j-1.4,(xt+gt)/2-.35,(xt+gt)/2+.35,x);for(var T=a-.4;T<j-1.8;T+=1.18)G(f-2.3,f-1.4,T,T+.42,xt+1.4,gt-1.4,"#4a525c");r.sol.bar([f-1.8,j-1.6,I*(I>0,gt-2)],[f+3.4,a+4.4,I*(gt-5)],.7,x),G(f+4,f+p,j-1.4,j,xt,xt+1.2,x),G(f+4,f+p,j-1.4,j,gt-1.2,gt,x);for(var k=f+1.2;k<f+p-.6;k+=1.5)G(k,k+.55,j-1,j-.35,xt+1,gt-1,"#4a525c");for(var K=a+5;K<j-1.6;K+=1.3)G(f+p-5.4,f+p,K,K+.45,gt-.9,gt-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,Mt+.3,Mt*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,Mt*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:br,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:w.map(function(I){return{sd:-1,x:r.sideU(-1,I),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,Mt*1.2,a+16),r.fire(1,-18,-8,[Mt*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var ct=n/(l/2),V=function(I,J,Z,it,ot){for(var xt=Math.round((J-I)/6.4),gt=0;gt<xt;gt++){var Rt=I+(J-I)*gt/xt+.12,j=I+(J-I)*(gt+1)/xt-.12,P=[Rt,a+n-ot*ct+1.9,Z*ot],G=[j,a+n-ot*ct+1.9,Z*ot],T=[j,a+n-it*ct+1.9,Z*it],k=[Rt,a+n-it*ct+1.9,Z*it];Z>0?r.sol.slab(P,G,T,k,.5,gt%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(k,T,G,P,.5,gt%2?"#2a3a56":"#263450","#c9ced2")}};return V(f+m+22,f+m+66,1,24,38),V(f+m+72,f+m+104,1,24,38),V(-s/2+.53*s,-s/2+.64*s,1,24,38),V(-s/2+.66*s,s/2-8,1,24,38),V(s*.024,s*.108,-1,15,33),V(-s*.104,-s*.026,-1,15,33),V(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(I){r.stack(I[0]*s,1,I[1],2.8,I[2],I[4],"#46322d","#2d211e"),I[3]&&r.stack(I[0]*s+4.4,1,I[1]-2,2.8,I[2]*.7,I[4]+.5,"#46322d","#2d211e"),r.stack(I[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function Vf(i,t,e){for(var n=e-1;n>0;n--){var r=n*Mt;n===e-1?i.opening("t",t,0,on({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,on({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,on({y0:r+1.2,y1:r+7}))}}function W_(i,t,e){var n=15,r=nr(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",p="#f1efea",m;function u(L,w){for(var D=0;D<3;D++)L.opening("e",w*s,D*Mt+.3,on({w:8.8,hh:10.6}))}var d=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],S=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(L){L.rect(0,s,0,a,qe),[[.437,.4975],[.5025,.563]].forEach(function(w){L.rect(w[0]*s,w[1]*s,Mt*2,a,h),L.rect(w[0]*s,w[1]*s,0,Mt-1,h)}),S.forEach(function(w){var D=w*s;L.rect(D-25,D+25,Mt*2,a,h),L.rect(D-6,D+6,Mt*.95,a,Ul),L.rect(D-8.6,D+8.6,0,Mt*.95,"#fbfbfa"),Sr(L,D,f)}),d.forEach(function(w){var D=w[1]*s;if(w[0]==="c")return u(L,w[1]);if(w[0]==="t")Vf(L,D,3),L.door(D,0,{portal:"#ffffff",w:6.4});else for(var $=0;$<3;$++)L.opening(w[0],D,$*Mt,on({w:w[0]==="h"?7.4:9.6,flip:w[2]}))})},18);g.q(0,s,0,a,0),S.forEach(function(L){Er(g,L*s,f,.2),r.strip(1,L*s-11.3,L*s+11.3,o+.4,5.6,p),r.entrance(1,L*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),d.forEach(function(L){var w=L[1]*s;L[0]==="c"&&(g.q(w-7,w+7,0,a-1.2,2.6),r.sol.box(w-s/2-7,w-s/2+7,0,a-1.25,r.zs,r.zs+2.55,qe))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(L){for(var w=1;w<3;w++)r.strip(1,L[0]*s,L[1]*s,w*Mt+.5,5.2,p)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var b=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],y=r.side(-1,r.zy,function(L){L.rect(0,s,0,a,qe),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(w){L.rect(w[0]*s,w[1]*s,Mt*2,a,h),L.rect(w[0]*s,w[1]*s,0,Mt-1,h)}),b.forEach(function(w){var D=w[1]*s;if(w[0]==="r")for(var $=1;$<3;$++)L.rect(D-6.6,D+6.6,$*Mt,$*Mt+12.2,Ul)}),b.forEach(function(w){if(w[0]==="c")return u(L,w[1]);for(var D=0;D<3;D++)L.opening(w[0]==="h"&&D?"h":"e",w[1]*s,D*Mt,on({w:w[0]==="h"&&D?7.4:9.2}))})});y.q(0,s,0,a,0),b.forEach(function(L){var w=L[1]*s,D=s/2-w;L[0]==="c"&&(y.q(w-7,w+7,0,a-1.2,2.6),r.sol.box(D-7,D+7,0,a-1.25,r.zy-2.55,r.zy,qe))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(L){for(var w=1;w<3;w++)r.strip(-1,L[0]*s,L[1]*s,w*Mt+.5,5.2,p)}),y.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"});var x=n/(l/2),E=l/2-23,M=s/2,_=s/2+24,v=function(L){return a+n-L*x},C=new Te,A=de(Math.round(24*r.S),Math.round(a*r.S),function(L){var w={S:r.S,H:a,top:0,L:24,g:L,x:Bn.prototype.x,y:Bn.prototype.y,rect:Bn.prototype.rect,opening:Bn.prototype.opening};w.rect(0,24,0,a,qe),w.rect(1.6,22.4,Mt*2,a,h);for(var D=0;D<3;D++)[6.6,17.4].forEach(function($){w.opening("e",$,D*Mt,on({w:8.8}))})},1,1,!0);[[r.zs,0],[E,1]].forEach(function(L){var w=L[1]?_:M,D=L[1]?M:_;C.quad([w,0,L[0]],[D,0,L[0]],[D,a,L[0]],[w,a,L[0]],[0,0],[1,0],[1,1],[0,1])}),r.add(C.mesh(ee("#ffffff",{map:A,side:pe}))),r.sol.quad([_,-4,r.zs],[_,-4,E],[_,v(E),E],[_,a,r.zs],qe),r.sol.quad([M,a,E-.02],[_,a,E-.02],[_,v(E),E-.02],[M,v(E),E-.02],qe);for(var R=1;R<3;R++)r.strip(1,s+1.2,s+22.8,R*Mt+.5,5.2,p);r.terraces(1,[[1.004,1.11]],18,{part:"#e4e1db",step:14,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var O=new Te,Y=[M,v(r.zs+3.6)+.9,r.zs+3.6],N=[_+.3,Y[1],Y[2]],U=[_+.3,v(E)+.9,E-.6],H=[M,U[1],U[2]];return O.quad(Y,N,U,H,[0,0],[2.4,0],[2.4,2.8],[0,2.8]),r.sol.skirt(Y,N,U,H,1.1,"#2a2423"),r.sol.box(M,_+.3,Y[1]-1.5,Y[1]-.4,Y[2],Y[2]+.8,"#e9e9e6"),r.add(O.mesh(ee("#332d2d",{map:i.roofTex("tile"),side:pe}))),r.sol.slab([_-1.4,v(r.zs+2.4)+2.1,r.zs+2.4],[_+.1,v(r.zs+2.4)+2.1,r.zs+2.4],[_+.1,v(E)+2.1,E-.4],[_-1.4,v(E)+2.1,E-.4],3.2,qe),r.sol.slab([_-1.7,v(r.zs+2.6)+2.8,r.zs+2.6],[_+.5,v(r.zs+2.6)+2.8,r.zs+2.6],[_+.5,v(E)+2.8,E-.6],[_-1.7,v(E)+2.8,E-.6],.75,"#33302f"),r.roof({rh:n,ov:3.6,color:br,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:S.map(function(L){return{sd:1,x:r.sideU(1,L),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(L){r.stack(L[0]*s,-1,L[1],3,L[2],7,"#46322d","#2d211e"),L[3]&&r.stack(L[0]*s+4.4,-1,L[1]-3,3,L[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(L[0])-.245)>.1&&r.stack(L[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function X_(i,t,e){var n=nr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",p="#cb2418",m=14,u=r/m;function d(M,_){_.forEach(function(v){for(var C=1;C<3;C++)n.strip(M,v[0]*u+.3,v[1]*u-.3,C*Mt+.5,5.4,h);for(var A=Math.ceil(v[0]+.5);A<v[1];A++)n.fin(M,A*u,0,Mt*2+5.2,5.2,h,.8)})}var S={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(M){M.rect(0,r,0,s,c),[0,6,7,13].forEach(function(R){M.rect(R*u,(R+1)*u,Mt*2,s,l),M.rect(R*u,(R+1)*u,0,Mt-.8,l)}),[3,10].forEach(function(R){M.rect((R+.06)*u,(R+.94)*u,Mt,Mt*2-.9,p),M.rect((R+.06)*u,(R+.94)*u,Mt*2,s,p)}),M.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var v=0;v<3;v++){var C=S[_]||(_===3||_===10)&&v;M.opening(C?"h":"e",(_+.5)*u,v*Mt,on({w:C?7.4:9.6,flip:_>6}))}M.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var A=1.2;A<11;A+=.9)M.rect(11.5*u-4.9,11.5*u+4.9,A,A+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(M){var _=M*u-r/2,v=n.zs+5.1;n.sol.bar([_,Mt*2+5,v],[_,s-1.1,v],.34,"#26282c"),n.sol.bar([_,s-1.3,v],[_,s-1.3,n.zs],.34,"#26282c")});var g=new Te;je(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),je(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var b=g.mesh(xh("#ffffff"),!0);b.userData.keep=1,n.add(b),d(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var y=[3.5/14,10.5/14],x={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},E=n.side(-1,n.zy,function(M){M.rect(0,r,0,s,c),[0,6,7,13].forEach(function(A){M.rect(A*u,(A+1)*u,Mt*2,s,l)}),[6,7].forEach(function(A){M.rect(A*u,(A+1)*u,0,Mt-.8,l)}),M.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),y.forEach(function(A){var R=A*r;M.rect(R-24,R+24,Mt*2,s,l),Sr(M,R,x),M.rect(R-7.3,R+7.3,0,a,p),M.rect(R-2.9,R+2.9,Mt,a,c),M.opening("t",R,0,on({w:4.4,y0:Mt*2-1.4,y1:Mt*2+9.6,md:Mt*2+2.6,two:1})),M.opening("t",R,0,on({w:4.8,y0:Mt+.8,y1:Mt+7})),M.door(R,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var v={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],C=0;C<3;C++)M.opening(v?"h":"e",(_+.5)*u,C*Mt,on({w:v?7.4:9.6,flip:_%2}))},19);return E.q(0,r,0,s,0),y.forEach(function(M){Er(E,M*r,x,.2),n.strip(-1,M*r-11,M*r+11,a+.4,6,h),n.entrance(-1,M*r,0,{canopy:"#26292c",w:13,d:7})}),E.done(),d(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:br,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:y.map(function(M){return{sd:-1,x:n.sideU(-1,M),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(M){n.end(M,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(M,-3.5,Mt*1.25,s+16),n.fire(M,-9,-1,[Mt*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(M){n.stack(M[0]*r,1,M[1],3,M[2],M[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(M){n.stack(M[0]*r,-1,M[1],3,M[2],M[3],"#3b3031","#292122")}),n.done()}function Y_(i,t,e){var n=nr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",p="#3f302b",m="#3b3e42",u="#2b2d30",d=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function S(M,_,v,C){M.stripes(_,v,C*Mt+.2,(C+1)*Mt-(C===2?0:.8),p,"#2f231f",1)}var f=n.side(1,n.zs,function(M){M.rect(0,r,0,s,qe),[.206,.69].forEach(function(_){M.rect(_*r-6.4,_*r+6.4,0,Mt*2,l),M.rect(_*r-6.4,_*r+6.4,Mt*2,s,h)}),M.rect(.362*r,.513*r,0,Mt,"#5a5a5e"),M.rect(.362*r,.513*r,Mt,Mt*2,h),M.rect(.362*r,.513*r,Mt*2,s,l),M.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,v){M.rect(_*r-1.9,_*r+1.9,Mt,Mt*2,h),(v===1||v===2)&&M.rect(_*r-1.9,_*r+1.9,Mt*2,s,l)}),S(M,.031*r-6.4,.031*r-3.9,2),S(M,.4*r+3.9,.4*r+6.6,2),S(M,.475*r-6.6,.475*r-3.9,2),S(M,.93*r+3.9,.93*r+7.6,2),S(M,.93*r-7.4,.93*r-3.9,1),d.forEach(function(_,v){for(var C=0;C<3;C++)M.opening(_[0]==="e"||!C?"e":"h",_[1]*r,C*Mt,on({w:_[0]==="e"?9.8:C?7.2:8.6,flip:v>6&&v%2}))})});f.q(0,r,0,s,0),f.done(),d.forEach(function(M){for(var _=M[0]==="e"?5.9:4.7,v=1;v<3;v++)n.strip(1,M[1]*r-_,M[1]*r+_,v*Mt+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],b=[.26,.765],y={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},x=n.side(-1,n.zy,function(M){M.rect(0,r,0,s,qe),M.rect(.442*r,.597*r,0,Mt-.6,p),M.rect(.505*r,.535*r,Mt*2,s,c),M.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),b.forEach(function(_){M.rect(_*r-22,_*r+22,0,s,c),Sr(M,_*r,y)}),g.forEach(function(_){if(_[0]==="n"){var v=_[1]*r,C=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;M.rect(v-6,v+6,Mt,Mt*2-.4,h),M.stripes(v-6,v+6,0,Mt-.8,p,"#2f231f",1)}_[0]==="e"&&M.rect(_[1]*r-5.2,_[1]*r+5.2,Mt*2-2,Mt*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var v=g[_[0]][1]*r,C=_[1]>0;S(M,C?v-6.4:v+3.9,C?v-3.9:v+6.4,2),S(M,C?v+3.9:v-6.4,C?v+6.4:v-3.9,1)}),g.forEach(function(_,v){var C=_[1]*r;if(_[0]==="t")M.opening("t",C,0,on({w:5.4,y0:25.6,y1:33.6,md:31})),M.opening("t",C,0,on({w:5.4,y0:20.2,y1:23.8})),M.opening("t",C,0,on({w:5.4,y0:13.4,y1:18.8})),M.door(C,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var A=0;A<3;A++)M.opening(_[0]==="e"||!A?"e":"h",C,A*Mt,on({w:_[0]==="e"?9.8:A?7.2:8.6,flip:v%2}))})},19);x.q(0,r,0,s,0),b.forEach(function(M){Er(x,M*r,y,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,M*r+_-4,M*r+_+4,a+.4,3,m,u)}),n.entrance(-1,M*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(M){if(M[0]!=="t")for(var _=M[0]==="e"?5.9:4.7,v=1;v<3;v++)n.strip(-1,M[1]*r-_,M[1]*r+_,v*Mt+.4,3,m,u)}),x.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(M){n.boards(-1,M[0],M[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:br,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(M){return{sd:-1,x:n.sideU(-1,M),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(M){n.end(M,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:M<0?27:-14,pe:3.2}),n.fire(M,-13,17,[7,17.5,29.5],M<0?1:-1),n.cage(M,M<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var E=new be(new Mn(8.4,6),ee("#ffffff",{map:de(224,160,function(M,_,v){M.fillStyle="#2b2e32",M.fillRect(0,0,_,v),M.fillStyle="#f7f7f5",M.fillRect(6,6,_-12,v-12),M.strokeStyle="#a02034",M.lineWidth=5,M.beginPath(),M.moveTo(24,62),M.lineTo(78,26),M.lineTo(200,26),M.lineTo(200,108),M.stroke(),M.fillStyle="#a02034",M.font="700 46px Arial, sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText("Smart",106,62),M.font="700 24px Arial, sans-serif",M.fillText("HOUSE",108,94),M.fillStyle="#26282b",M.font="700 25px Arial, sans-serif",M.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:pe}));return E.position.set(-r/2-.7,12,32),E.rotation.y=-Math.PI/2,E.userData.keep=1,n.add(E),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(M){n.stack(M[0]*r,1,M[1],M[4],M[2],M[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(M){n.stack(M*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var kf={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},Gf=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function Kn(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,p=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,d=p+.2,S=p+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)On(i.g,i.x(d),i.y(f[g+1]-(g+2<f.length?.2:0)),(S-d)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);p+=u}}function Z_(i,t,e){var n=nr(i,t,e,{floors:30/Mt,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,p="#f2efe8",m="#573628",u="#4c3025",d=n.zy,S=d+6.65,f=d-1.6,g=function(P){return r/2-P};function b(P,G,T,k,K,ht){ht&&P.stripes(G,T,k,K,kf[ht][0],kf[ht][1],1.74)}function y(P,G,T,k,K,ht,ut,St){o.box(Math.min(g(P),g(G)),Math.max(g(P),g(G)),T,k,Math.min(K,ht),Math.max(K,ht),ut,St)}var x=n.side(1,n.zs,function(P){P.rect(0,r,0,h,p);for(var G=0;G<s;G++){var T=(G+.5)*a;b(P,T-11.8,T+11.8,l,h,"br"),Kn(P,T-9.5,T-.55,l+.6,l+11.6,2,l+8.9),Kn(P,T+.55,T+9.5,l+.6,l+11.6,2,l+8.9),P.rect(T-.55,T+.55,l+.2,l+12,"#f7f7f5"),Kn(P,T-9.5,T+9.5,.9,12,4,9.1),P.rect(G*a+1,G*a+1.55,0,c,"#d9d5ca")}},7);x.q(0,r,0,c+.6,0);for(var E=0;E<s;E++){var M=(E+.5)*a;x.t([M-11.8,c+.4],[M+11.8,c+.4],[M,36.3],.06)}var _=n.side(-1,d,function(P){P.rect(0,r,0,h,p),Gf.forEach(function(G,T){var k=T*a,K=G.t==="open"||G.t==="half",ht=K?19:26.4,ut=k+27.6,St=Math.min(k+32.5,r),Lt=G.wall||p,Dt;for(b(P,ut,St,1.4,c+2,G.rec),Kn(P,ut+.6,St-.6,6,12.6,1,10.3),Kn(P,ut+.6,St-.6,21,27.8,1,25.3),P.rect(k+ht,St,0,1.4,"#4b362c"),P.rect(k+2.6,k+ht,0,l,Lt),P.rect(k+2.6,k+ht,0,1.4,"#4b362c"),b(P,k+2.6,k+5.9,1.4,l,G.pil),(G.t!=="glass"||!G.sash)&&b(P,k+17,k+19,1.4,l,G.pil),P.rect(k+5.7,k+17.2,0,13.4,"#f6f6f4"),P.rect(k+6,k+17,13.1,l,"#e2dfd7"),G.gar&&P.rect(k+7.6,k+16.2,0,11.6,G.gar),Dt=.7;Dt<12.6;Dt+=.74)P.rect(k+(G.gar?7.6:6.2),k+(G.gar?16.2:16.7),Dt,Dt+.13,G.gar?"#3a2620":"#c9cdce");if(K?(P.rect(k+21.9,k+26.3,.9,11.4,"#f2efe8"),P.rect(k+22.3,k+25.9,.9,11,"#4a2d22"),P.rect(k+23,k+25.2,6.6,10.2,"#5f3d2e")):Kn(P,k+20.9,k+24.9,6,12.6,1,10.3),G.up&&b(P,k+2.6,k+5.6,l,c,G.up),G.t==="open")b(P,k+5.6,k+8.6,l,c,"br"),Kn(P,k+9.2,k+17,l+.8,28.2,3,25.2),b(P,k+17.6,k+21.6,l,c,"br"),Kn(P,k+22.6,k+25,l+2,28.2,1,25.2);else if(G.t==="half")Kn(P,k+7.6,k+16.2,16.4,28.2,2,25),b(P,k+18.6,k+22.8,l,c,"br"),Kn(P,k+23.4,k+25.4,l+.8,27,1,24.4);else if(P.rect(k+5.6,k+25.6,l,c,Lt),G.sash?Kn(P,k+6.5,k+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):Kn(P,k+6.5,k+16.2,15.6,29.4,3,26.3,{lo:19.6}),P.rect(k+17.6,k+25.6,l,19.9,G.low),G.t==="siding")for(P.rect(k+17.6,k+25.6,19.9,c,u),Dt=20.8;Dt<c;Dt+=.95)P.rect(k+17.6,k+25.6,Dt,Dt+.12,"#38221a");else G.sash&&P.rect(k+17,k+18.7,19.9,c,u),Kn(P,k+19,k+24.9,20.3,29.4,2,26.3)})},7);function v(P,G,T,k,K,ht,ut){_.T.quad([g(P),k,G],[g(P),k,T],[g(P),K,T],[g(P),K,G],_.uv(ht,k),_.uv(ut,k),_.uv(ut,K),_.uv(ht,K))}_.q(0,r,0,33.6,d-S);var C=new Te,A="#3d3c3c",R="#f3f0ea";function O(P,G,T,k,K,ht,ut){[-1,1].forEach(function(St){var Lt=[P+St*G,K,T],Dt=[P,k,T],q=[P,k,ht],ve=[P+St*G,K,ut],Nt=Math.hypot(G,k-K)/10;C.quad(Lt,Dt,q,ve,[0,0],[0,Nt],[Math.abs(T-ht)/10,Nt],[Math.abs(T-ut)/10,0]),o.skirt(Lt,Dt,q,ve,1.55,R),o.bar([Lt[0],Lt[1]+.02,T],[Dt[0],Dt[1]+.02,T],.55,A)})}Gf.forEach(function(P,G){var T=G*a,k=P.t==="open"||P.t==="half",K=k?19:26.4,ht=P.t==="open"?0:P.t==="half"?18.6:25.6,ut=P.wall||p;if(_.q(T+2.6,T+K,0,l,0),_.q(T+2.6,T+5.6,l,c+.6,0),v(T+2.6,S,d,0,c+.6,T+2.7,T+5.4),k?v(T+K,S,d,0,l,T+17.2,T+18.8):(o.quad([g(T+K),0,S],[g(T+K),0,d],[g(T+K),l,d],[g(T+K),l,S],P.side),y(T+K-.1,T+K+.22,.9,11.2,S+-1.2,d+1.2,"#24262b")),y(T+5.6,T+25.6,l-.7,l,f,S,"#e6e2d9"),ht&&(_.q(T+5.6,T+ht,l,c+.4,1.6),o.quad([g(T+5.6),l,d],[g(T+5.6),l,f],[g(T+5.6),c,f],[g(T+5.6),c,d],ut),P.t==="half"?o.quad([g(T+ht),l,S],[g(T+ht),l,f],[g(T+ht),c,f],[g(T+ht),c,S],p):v(T+ht,S,f,l,c+.4,T+(P.t==="siding"?17.8:18.9),T+25.4)),k){var St=P.t==="open"?15.4:18.6;y(T+St,T+25.6,l,19.8,f,f+.8,p),y(T+24.8,T+25.6,l,19.8,f,S,p),P.t==="open"&&(y(T+5.6,T+St,l,l+1.1,f,f+.8,p),[16.4,17.4,18.4,19.4].forEach(function(q){y(T+5.6,T+St,q,q+.5,f+.1,f+.4,"#3d2a22"),y(T+5.6,T+5.9,q,q+.5,f,S,"#3d2a22")}),[5.7,9,12.2,15].forEach(function(q){y(T+q,T+q+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}y(T+4.7,T+26.5,30.1,31.2,f-1,f,m),y(T+25.6,T+26.5,30.1,31.2,f,S,m),k&&y(T+5.6,T+25.6,30.4,31,f,S,"#4a3125"),[4.7,25.6].forEach(function(q){y(T+q,T+q+.9,13.3,31.2,f-1,f-.1,m)}),y(T+25.6,T+26.5,13.3,14.2,f-1,f+4.6,m);var Lt=g(T+12),Dt=f-3.1;O(Lt,11.6,Dt,37,32,-18.8,-29),o.tri([Lt-11,31,f+.5],[Lt+11,31,f+.5],[Lt,36,f+.5],"#efebe1"),[-1,1].forEach(function(q){o.box(Math.min(Lt+q*11.6,Lt+q*7.4),Math.max(Lt+q*11.6,Lt+q*7.4),31,31.9,Dt,f+.5,R)}),y(T+K,Math.min(T+33,r),0,.55,S,d,"#bcb6aa","#cbc5b9"),P.sash&&y(T+26.4,T+32.9,13.5,14.2,d-.5,d+.3,m),k?y(T+19.4,T+27.2,0,.9,S,S-4.4,"#b7b3aa","#c6c2b8"):(y(T+26.4,T+31.4,0,.9,S,d+.4,"#8d8a84","#bdb9b0"),y(T+26.4,T+30,0,.45,d+.4,d-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function(q){o.bar([g(T+31.2),q+.9,S-1],[g(T+31.2),q+.9,d+.6],.3,"#2c2c2e")}))}),_.done(),x.done();for(var Y=0;Y<s;Y++)(function(P){var G=n.zs,T=G+6,k="#38302b",K,ht;for(o.box(P-11.8,P+11.8,l-1.7,l,G,T,"#f4f1ea"),o.box(P-12,P+12,l-2.6,l-1.7,T-.7,T+.2,m),K=-1;K<2;K+=2)o.box(P+K*11.6-.4,P+K*11.6+.4,l-2.6,l-1.7,G,T,m),o.box(P+K*11.6-.5,P+K*11.6+.5,l-2.6,c+.9,T-.7,T+.3,m),o.box(P+K*11.6-.35,P+K*11.6+.35,29,30,G,T,m),o.box(P+K*11.6-.35,P+K*11.6+.35,l+4.3,l+5,G,T,"#6b4433");o.box(P-11.6,P+11.6,29,30.1,T-.6,T+.2,m),o.box(P-11.6,P+11.6,l+4.3,l+5,T-.5,T+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(ut){o.bar([P-11.6,l+ut,T-.2],[P+11.6,l+ut,T-.2],.16,k),[-1,1].forEach(function(St){o.bar([P+St*11.6,l+ut,G],[P+St*11.6,l+ut,T],.16,k)})}),[-7,-2.4,2.4,7].forEach(function(ut){o.box(P+ut-.18,P+ut+.18,l,l+4.4,T-.4,T,k)}),O(P,13.1,T+1.6,37,31.7,4.6,31.4)})(-r/2+(Y+.5)*a);var N=-r/2-2.2,U=r/2+2.2,H=40.4,L=-12,w=8.2/16.4,D=9.1/45.6;function $(P,G,T,k,K){var ht=H-Math.abs(T-L)*(k>0?D:w),ut=[P,ht,T],St=[G,ht,T],Lt=[G,H,L],Dt=[P,H,L],q=Math.hypot(H-ht,L-T)/10;C.quad(ut,St,Lt,Dt,[P/10,0],[G/10,0],[G/10,q],[P/10,q]),K&&(o.skirt(ut,St,Lt,Dt,1.2,R),o.box(P,G,ht-1.4,ht-.3,Math.min(T,T+k*.8),Math.max(T,T+k*.8),"#eceae4"))}$(N,U,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,S,"#f3f0ea");for(var W=0;W<=s;W++){var et=W?-r/2+(W-.5)*a+13:N,ct=W<s?-r/2+(W+.5)*a-13:U;$(et,ct,33.6,1,1),o.box(et,ct,30.6,31,n.zs,33.6,"#f3f0ea"),W<s&&$(ct,ct+26,n.zs-.3,1)}n.add(C.mesh(ee("#4a4a4e",{map:i.roofTex("tile"),side:pe}))),[-1,1].forEach(function(P){for(var G=P*r/2,T=[[0,S],[0,n.zs],[31,n.zs],[H-1,L],[33.4,S]],k=1;k<4;k++)o.tri([G,T[0][0],T[0][1]],[G,T[k][0],T[k][1]],[G,T[k+1][0],T[k+1][1]],"#f1eee7")});function V(P,G,T,k,K,ht,ut){ut=ut||1.4,o.box(P-ut,P+ut,k,K,G,T,"#f1eee6"),o.box(P-ut-.45,P+ut+.45,K,K+.5,G-.45,T+.45,"#4b4441");for(var St=0;St<ht;St++){var Lt=G+(T-G)*(St+.5)/ht,Dt=Math.min(.5,(T-G)/ht*.32);[-1,1].forEach(function(q){o.quad([P+q*(ut+.05),K-2.3,Lt-Dt],[P+q*(ut+.05),K-2.3,Lt+Dt],[P+q*(ut+.05),K-.6,Lt+Dt],[P+q*(ut+.05),K-.6,Lt-Dt],"#3b3735")})}}for(var I=0;I<s;I++){var J=-r/2+I*a+(I?.3:1.9);V(J,-11.8,2.2,34,51,7),V(J,6.6,11,32,50.6,3),V(J,21.6,25.2,30,43.4,1),V(-r/2+(I+1)*a-17.6,-9.6,-6.2,34,51.2,1)}V(r/2-1.9,21.6,25.2,30,43.4,1);for(var Z=0;Z<s;Z++){var it=Z*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(P){var G=w,T=-21,k=-17.4,K=function(ht){return 32.2+(ht+28.4)*G+.35};o.quad([g(it+P[0]),K(T),T],[g(it+P[0]+P[1]),K(T),T],[g(it+P[0]+P[1]),K(k),k],[g(it+P[0]),K(k),k],"#a9bcc6")})}for(var ot=n.zs+31,xt=new Te,gt=0;gt<=s;gt++)je(xt,[-r/2+gt*a,0,n.zs+5],[-r/2+gt*a,0,ot],4.8);je(xt,[-r/2,0,ot],[r/2,0,ot],4.8);var Rt=xt.mesh(xh("#ffffff"),!0);Rt.userData.keep=1,n.add(Rt),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function j(P,G){o.box(P-.2,P+.2,.6,10.6,G-.2,G+.2,"#8a8780");for(var T=4.6,k=[[P-T,9,G-T],[P+T,9,G-T],[P+T,9,G+T],[P-T,9,G+T]],K=0;K<4;K++)o.tri(k[K],k[(K+1)%4],[P,11.4,G],"#f8f6f1");o.box(P-1.8,P+1.8,3,3.3,G-1.8,G+1.8,"#b98f62")}return j(-r/2+5.5*a-3,n.zs+20),j(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),j(-r/2+2.5*a,n.zs+20),n.done()}function J_(i,t){var e=i.L,n=i.W,r=de(96,128,function(p,m,u){var d=Fn(17);p.fillStyle="#77726c",p.fillRect(0,0,m,u);for(var S=0;S<150;S++)p.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][S%5],p.beginPath(),p.ellipse(d()*m,d()*u,5+d()*6,3.5+d()*4,d()*3,0,7),p.fill()},1,1),s=new Te,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(p){s.quad([p[0][0],0,p[0][1]],[p[1][0],0,p[1][1]],[p[1][0],h,p[1][1]],[p[0][0],h,p[0][1]],[0,0],[p[2],0],[p[2],1],[0,1])}),i.add(s.mesh(ee("#ffffff",{map:r,side:pe}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function Hf(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function Wf(i,t){var e={b31:H_,b33:X_,b35:Y_,b37:W_,b21:Z_,b41:k_,b43:B_,b45:z_};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function Xf(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),p=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=p;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],p=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(p){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/p,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/p;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function Yf(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(p){var m=new Yn;p.o.forEach(function(E,M){M?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),p.h.forEach(function(E){var M=new Di;E.forEach(function(_,v){v?M.lineTo(_[0],_[1]):M.moveTo(_[0],_[1])}),m.holes.push(M)});var u=null;p.z&&(u={},p.o.forEach(function(E,M){u[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=p.z[M]}),(p.zh||[]).forEach(function(E,M){E.forEach(function(_,v){u[Math.round(p.h[M][v][0]*10)+","+Math.round(p.h[M][v][1]*10)]=_})}));for(var d=new Ji(m),S=d.attributes.position,f=d.index.array,g=0;g<f.length;g++){var b=g-g%3+2-g%3,y=S.getX(f[b]),x=S.getY(f[b]);r.push(i.vx(y),(u&&u[Math.round(y*10)+","+Math.round(x*10)]||0)+n.dy,i.vz(x)),e[n.m][0]==="meadow"?s.push((y-i.cx)*a,-(x-i.cy)*a):s.push(y*a,x*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Xe;c.setAttribute("position",new ce(r,3)),c.setAttribute("normal",new ce(o,3)),c.setAttribute("uv",new ce(s,2));var h=new be(c,ee("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new he("#ffffff")},i.register(n.id,h))}})}function Zf(i,t){(t.lines.dis||[]).forEach(function(s){var a=new Xe,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new ce([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ce([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new be(a,ee("#74bcae",{side:pe}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new Xe,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new ce([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ce([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new be(a,ee("#46b7ab",{side:pe}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||ee("#ffffff",{map:de(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new be(new Mn(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||ee("#ffffff",{map:de(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new be(new Mn(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var d=u[2]-u[0],S=u[3]-u[1],f=Math.hypot(d,S)||1,g=-S/f*a/2,b=d/f*a/2,y=i.gy(u[0],u[1])+o,x=i.gy(u[2],u[3])+o,E=[i.vx(u[0]+g),y,i.vz(u[1]+b)],M=[i.vx(u[2]+g),x,i.vz(u[3]+b)],_=[i.vx(u[2]-g),x,i.vz(u[3]-b)],v=[i.vx(u[0]-g),y,i.vz(u[1]-b)];[E,M,_,E,_,v].forEach(function(C){c.push(C[0],C[1],C[2]),h.push(0,1,0)})});var p=new Xe;p.setAttribute("position",new ce(c,3)),p.setAttribute("normal",new ce(h,3));var m=new be(p,ee(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function Jf(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,p,m,u,d){for(var S=[],f=[],g=[],b=[],y=0;y<l;y++){var x=[[y,h],[y,p],[y+1,p],[y,h],[y+1,p],[y+1,h]].map(function(_){var v=_[0]/l,C=e.a[0]+a*s*v-o*_[1],A=e.a[1]+o*s*v+a*_[1];return[i.vx(C),i.gy(C,A)+d,i.vz(A),1-v*v*(3-2*v),C*u,A*u]});x.forEach(function(_){S.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),b.push(0,1,0)})}var E=new Xe;E.setAttribute("position",new ce(S,3)),E.setAttribute("normal",new ce(b,3)),E.setAttribute("color",new ce(f,4)),E.setAttribute("uv",new ce(g,2));var M=new be(E,ee("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:pe}));M.receiveShadow=!0,i.scene.add(M)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Kf(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new Fe,r={},s=new Te,a=de(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var p=0;p<64;p+=10)h.fillRect(0,p,64,3);h.fillRect(0,0,4,64)},1,1),o=new Te;t.fences.forEach(function(h){if(h[4]==="stone"){var p=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),d=i.vz(h[3]),S=Math.hypot(u-p,d-m),f=Math.max(1,Math.round(S/10.5)),g=i.gy(h[0],h[1]),b=-(d-m)/S*.7,y=(u-p)/S*.7,x=function(Rt,j,P,G){n.slab([p+b*P,Rt+j,m+y*P],[u+b*P,Rt+j,d+y*P],[u-b*P,Rt+j,d-y*P],[p-b*P,Rt+j,m-y*P],j,G)};x(g-1,11.6,1,"#918a80");for(var E=0;E<6;E++)x(g+1.1+E*1.6,.22,1.08,"#766f66");x(g+10.6,.6,1.5,"#6f6961");for(var M=0;M<=f;M++){var _=p+(u-p)*M/f,v=m+(d-m)*M/f;n.box(_-1.15,_+1.15,g-1,g+12,v-1.15,v+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,v-1.7,v+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var C=Math.hypot(h[2]-h[0],h[3]-h[1]),A=h[4]==="gate"?1:Math.max(1,Math.round(C/17)),R=-(h[3]-h[1])/C*.6,O=(h[2]-h[0])/C*.6,Y=function(Rt,j,P){var G=h[0]+(h[2]-h[0])*Rt,T=h[1]+(h[3]-h[1])*Rt;return[i.vx(G+R*j),i.gy(G,T)+P,i.vz(T+O*j)]},N=function(Rt,j,P,G,T,k,K){n.slab(Y(Rt,T,P),Y(j,T,P),Y(j,-T,P),Y(Rt,-T,P),G,k,K)},U=0;U<A;U++){var H=U/A,L=(U+1)/A;h[4]==="gate"?(N(H,L,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(Rt){N(H,L,Rt,.14,.52,"#4d2f20")})):(N(H,L,6.4,7.4,1,"#e8dfcd","#dcc598"),N(H,L,6.9,.5,1.45,"#eee7d9"),N(H,L,3.2,.12,1.03,"#c2a97b"))}for(var w=0;w<=A;w++){var D=Y(w/A,0,0),$=1.25;n.box(D[0]-$,D[0]+$,D[1]-1,D[1]+8,D[2]-$,D[2]+$,"#dac294"),n.box(D[0]-$-.4,D[0]+$+.4,D[1]+8,D[1]+8.5,D[2]-$-.4,D[2]+$+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(Rt){var j=$+.2;n.tri([D[0]+Rt[0]*j,D[1]+8.5,D[2]+Rt[1]*j],[D[0]+Rt[2]*j,D[1]+8.5,D[2]+Rt[3]*j],[D[0],D[1]+9.5,D[2]],"#e3dac9")})}return}for(var W=e[h[4]],et=Math.hypot(h[2]-h[0],h[3]-h[1]),ct=Math.max(1,Math.ceil(et/(h[4]==="mesh"?11.4:16))),V=[],I=0;I<=ct;I++){var J=h[0]+(h[2]-h[0])*I/ct,Z=h[1]+(h[3]-h[1])*I/ct;V.push([i.vx(J),i.gy(J,Z),i.vz(Z)])}for(var it=0;it<ct;it++){var ot=V[it],xt=V[it+1];h[4]==="slat"?o.quad(ot,xt,[xt[0],xt[1]+W[0],xt[2]],[ot[0],ot[1]+W[0],ot[2]],[0,0],[1,0],[1,1],[0,1]):je(h[4]==="mesh"?s:r[W[1]]=r[W[1]]||new Te,ot,xt,W[0]);var gt=h[4]==="mesh"?.5:.35;n.box(ot[0]-gt,ot[0]+gt,ot[1],ot[1]+W[0]+.5,ot[2]-gt,ot[2]+gt,W[1]),h[4]==="mesh"&&it===ct-1&&n.box(xt[0]-gt,xt[0]+gt,xt[1],xt[1]+W[0]+.5,xt[2]-gt,xt[2]+gt,W[1])}});var l=de(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var p=2;p<128;p+=9.14)h.fillRect(p,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(ee("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:pe,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var p=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,d=i.gy(h[0],h[1]),S=[i.vx(h[0]),d+.3,i.vz(h[1])],f=[S[0]+Math.cos(u)*(m-.8),d+.3,S[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,p)}),je(r[p]=r[p]||new Te,S,f,6.6),n.bar([S[0],d+6.9,S[2]],[f[0],d+6.9,f[2]],.45,p),n.bar([S[0],d+.5,S[2]],[f[0],d+.5,f[2]],.45,p),n.bar([f[0],d+.3,f[2]],[f[0],d+7,f[2]],.45,p)}),i.put(o.mesh(ee("#ffffff",{map:a,side:pe}))),Object.keys(r).forEach(function(h){var p=r[h].mesh(gs(h),!1);p.receiveShadow=!1,i.put(p)}),i.put(n.mesh())}function $f(i,t){var e=new Fe,n=Fn(9),r=de(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Te;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,p=a[4]/2,m=0;m<l;m++){var u=m*o/l,d=(m+1)*o/l,S=a[5]*(.94+n()*.12),f=function(v,C){var A=a[0]+c*v-h*C,R=a[1]+h*v+c*C;return[i.vx(A),i.gy(a[0]+c*v,a[1]+h*v),i.vz(R)]},g=f(u,-p),b=f(d,-p),y=f(d,p),x=f(u,p),E=function(v){return[v[0],v[1]+S,v[2]]},M=(d-u)/7,_=S/7;s.quad(x,y,E(y),E(x),[0,0],[M,0],[M,_],[0,_]),s.quad(b,g,E(g),E(b),[0,0],[M,0],[M,_],[0,_]),s.quad(E(x),E(y),E(b),E(g),[0,0],[M,0],[M,p/3.5],[0,p/3.5]),s.quad(g,x,E(x),E(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(y,b,E(b),E(y),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(ee("#ffffff",{map:r,side:pe})))}function qf(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new Ct(c[0],c[1])}),r=new na(n,7),s=new an(r,ee("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new Ke,o=new he,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function jf(i,t){for(var e=t.gap33,n=fn(i,e,e.z),r=new Fe,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,p=function(L,w){return[c-h*Math.cos(L),2.6+(l-2.6)*Math.sin(L),w]},m=Fn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var d=0;d<8;d++)r.bar(p(d*Math.PI/8,u),p((d+1)*Math.PI/8,u),.35,s)}for(var S=0;S<=8;S+=1){var f=p(S*Math.PI/8,-19),g=p(S*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var b=0;b<74;b++)for(var y=m()*m()*1.9+(b%3?0:1.1),x=-19.4+m()*16.8,E=p(y,x),M=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][b%3],v=E[1]+.35,C=M*.9,A=0;A<6;A++){var R=A/6*6.2832+b,O=(A+1)/6*6.2832+b;r.tri([E[0],v+.9,x],[E[0]+C*Math.cos(R),v-.2,x+C*Math.sin(R)],[E[0]+C*Math.cos(O),v-.2,x+C*Math.sin(O)],_),r.tri([E[0],v-.9,x],[E[0]+C*Math.cos(R),v-.2,x+C*Math.sin(R)],[E[0]+C*Math.cos(O),v-.2,x+C*Math.sin(O)],_)}rn(i,n,r.mesh());var Y=de(320,160,function(L){L.clearRect(0,0,320,160);for(var w=0;w<26;w++)for(var D=8+w*12+m()*8,$=160,W=10+Math.floor(m()*26),et=0;et<W;et++)L.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(w+et)%4],L.beginPath(),L.arc(D,$,2.4+m()*2.8,0,7),L.fill(),D+=(m()-.5)*8,$-=3.4+m()*2},1,1,!0),N=new Te,U=-e.w/2+.35;N.quad([U,.5,34],[U,.5,-6],[U,15,-6],[U,15,34],[0,0],[1,0],[1,1],[0,1]);var H=N.mesh(ee("#ffffff",{map:Y,transparent:!0,alphaTest:.4,side:pe}),!1);rn(i,n,H)}function Qf(i,t){var e=new Fe,n=new Te,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],p=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.max(6,Math.round((h-p)/.72)),S=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],b=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,y=c-(m==="t"?b:0);function x(V,I,J){return[i.vx(o[0]+S*V-f*I),J,i.vz(o[1]+f*V+S*I)]}function E(V){return h+(p-h)*V/u+.7}for(var M=0;M<d;M++){var _=u*M/d,v=u*(M+1)/d,C=E(_),A=E(v);e.quad(x(_,-y,C),x(v,-y,C),x(v,y,C),x(_,y,C),g[0]),e.quad(x(v,-y,C),x(v,-y,A-.1),x(v,y,A-.1),x(v,y,C),g[1])}if(m==="r"){var R=Fn(77),O=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],Y=Math.round(u/1.9);[-1,1].forEach(function(V){for(var I=0;I<Y;I++){var J=u*I/Y,Z=u*(I+1)/Y,it=E(J)+1.5+R()*.35,ot=E(Z)+1.5+R()*.35,xt=V*y,gt=V*(y+b),Rt=O[Math.floor(R()*6)],j=O[Math.floor(R()*6)],P=O[Math.floor(R()*6)],G=(it+E(J)-1)/2;e.quad(x(J,xt,it),x(Z,xt,ot),x(Z,gt,ot),x(J,gt,it),P),[[xt,Rt,j],[gt,j,Rt]].forEach(function(T){e.quad(x(J,T[0],G),x(Z,T[0],G+ot-it),x(Z,T[0],ot),x(J,T[0],it),T[1]),e.quad(x(J,T[0],it-7),x(Z,T[0],ot-7),x(Z,T[0],G+ot-it),x(J,T[0],G),T[2])}),I===Y-1&&e.quad(x(Z,xt,ot-6),x(Z,gt,ot-6),x(Z,gt,ot),x(Z,xt,ot),j),I||e.quad(x(J,xt,it-6),x(J,gt,it-6),x(J,gt,it),x(J,xt,it),Rt)}});var N=h+.5;[-1,1].forEach(function(V){var I=x(-1.2,V*(y+.8),0);e.box(I[0]-1.25,I[0]+1.25,N-1,N+11,I[2]-1.25,I[2]+1.25,"#5d6166","#777b80")});var U=x(-1.2,-y+.5,N+.5),H=x(-1.2,y-.5,N+.5);je(n,U,H,8.4),[0,8.6].forEach(function(V){e.bar([U[0],U[1]+V,U[2]],[H[0],H[1]+V,H[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(V){var I=V*y,J=V*(y+b),Z=m==="t"?1:m==="w"?.1:1.4,it=x(-.6,I,h+.7+Z),ot=x(u+.4,I,p+.7+Z),xt=x(u+.4,J,p+.7+Z),gt=x(-.6,J,h+.7+Z),Rt=m==="t"?"#efe9db":"#efeeea";e.quad(it,ot,xt,gt,Rt),[[it,ot],[gt,xt]].forEach(function(j){e.quad([j[0][0],j[0][1]-5,j[0][2]],[j[1][0],j[1][1]-5,j[1][2]],j[1],j[0],Rt)}),e.quad([ot[0],ot[1]-5,ot[2]],[xt[0],xt[1]-5,xt[2]],xt,ot,Rt)});function L(V,I){var J=x(0,V,h+5.5),Z=x(u,V,p+5.5);e.bar(J,Z,.5,r),I&&e.bar([J[0],J[1]-2.2,J[2]],[Z[0],Z[1]-2.2,Z[2]],.3,r);for(var it=0;it<=5;it++){var ot=x(u*it/5,V,0),xt=E(u*it/5)-.6;e.box(ot[0]-.25,ot[0]+.25,xt,xt+5.4,ot[2]-.25,ot[2]+.25,r)}}if(m==="t"){L(0,0);var w=u+2.4,D=p+.5;[1.5,2.7,3.9,5].forEach(function(V){e.bar(x(w,-c+.6,D+V),x(w,c-.6,D+V),V>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(V){var I=x(w,V,0);e.box(I[0]-.28,I[0]+.28,D,D+5.2,I[2]-.28,I[2]+.28,r)})}else L(-c+.5,1),L(c-.5,1);if(m==="w"){var $="#1f5a40",W=h+.7,et=x(-1.6,-c-.4,W),ct=x(-1.6,c+.4,W);[et,ct].forEach(function(V){e.box(V[0]-.4,V[0]+.4,W-1,W+10.4,V[2]-.4,V[2]+.4,$)}),e.bar([et[0],W+10,et[2]],[ct[0],W+10,ct[2]],.7,$),e.bar([et[0],W+5,et[2]],[ct[0],W+5,ct[2]],.35,$),je(n,[et[0],W+.4,et[2]],[ct[0],W+.4,ct[2]],9.2)}});var s=n.mesh(gs("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],p=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,d){var S=h[(d+1)%4];e.quad(m(u),m(S),p(S),p(u),"#a8a196")}),e.quad(p(h[0]),p(h[1]),p(h[2]),p(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),p=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,d=0;d<m;d++)e.bar([l+h*d*u,o+4.4,c+p*d*u],[l+h*(d+1)*u,o+4.4,c+p*(d+1)*u],.7,d%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+p*a[3]),o+4.2,c+p*a[3]-.7,c+p*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function td(i,t){(t.chargers||[]).forEach(function(o){var l=fn(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new Fe,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(p,m){c.box(.9,1.5,p-.25,p+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,p-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),rn(i,l,c.mesh())});var e=new Ke,n=er([new Li(.35,.5,30,6).translate(0,15,0),new yn(6,.5,.6).translate(0,30,2.4).rotateY(0),new yn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new an(n,ee("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=er([new yn(8,.5,2.2).translate(0,2.1,0),new yn(8,2,.4).translate(0,3.4,-1.1),new yn(.6,2,2).translate(-3,1,0),new yn(.6,2,2).translate(3,1,0)]),a=new an(s,ee("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function ed(i,t){(t.stops||[]).forEach(function(e,n){var r=fn(i,{c:e,ang:e[2]},0),s=new Fe,a=new Te;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(ee("#a9cbd8",{transparent:!0,opacity:.42,side:pe,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),rn(i,r,s.mesh(),n?null:"bus-stop")})}function nd(i,t){(t.buses||[]).forEach(function(e){var n=fn(i,{c:e,ang:e[2]},0),r=new Fe,s=25,a=5.6,o=de(512,128,function(c,h,p){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,p),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,p-12,h,12)},1,1,!0),l=new Te;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var p=0;p<10;p++){var m=p/10*6.2832,u=(p+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(ee("#ffffff",{map:o,side:pe})))})}function fn(i,t,e){var n=new Ke;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function rn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function id(i,t){var e=new Fe,n=new Te,r=de(512,256,function(U,H,L){var w=H/22,D=function(W){return L-W*L/13},$=function(W,et,ct,V,I){U.fillStyle=I,U.fillRect(W*w,D(V),(et-W)*w,(V-ct)*L/13)};$(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(W){var et=W[0];if(W[1]){$(et,et+4.4,0,3,"#50362c");for(var ct=.6;ct<3;ct+=.75)$(et,et+4.4,ct,ct+.12,"#382520")}$(et,et+4.4,2.9,11,"#8a5538"),[[et+.45,et+2.05],[et+2.35,et+3.95]].forEach(function(V){var I=U.createLinearGradient(0,D(10.6),0,D(3.3));I.addColorStop(0,"#9fb2bd"),I.addColorStop(.5,"#647783"),I.addColorStop(1,"#3f4e58"),U.fillStyle=I,U.fillRect(V[0]*w,D(10.6),(V[1]-V[0])*w,(10.6-3.3)*L/13)})})},1,1),s=new Te;function a(U,H){var L=Math.cos(U.ang),w=Math.sin(U.ang);return function(D,$,W){return[i.vx(U.c[0]+L*D-w*W),H+$,i.vz(U.c[1]+w*D+L*W)]}}function o(U,H,L){var w=L[4],D=w?L[2]:L[0],$=w?L[3]:L[1],W=w?L[0]:L[2],et=w?L[1]:L[3],ct=3,V=(et-W)/2+ct,I=(W+et)/2,J=Math.min(V*.47,13),Z=function(P,G,T){return w?U(T,G,P):U(P,G,T)},it=D-ct,ot=$+ct,xt=L[5]?it:it+V,gt=L[6]?ot:ot-V,Rt=Math.hypot(V,J)/10;xt>gt&&(xt=gt=(xt+gt)/2);var j=H+J;return[-1,1].forEach(function(P){var G=I+P*V;n.quad(Z(it,H,G),Z(ot,H,G),Z(gt,j,I),Z(xt,j,I),[it/10,0],[ot/10,0],[gt/10,Rt],[xt/10,Rt]),e.quad(Z(it,H,G),Z(ot,H,G),Z(ot,H-1,G),Z(it,H-1,G),"#f3eee4"),e.bar(Z(it,H+.1,G),Z(ot,H+.1,G),.8,"#4a342c")}),[[it,xt,L[5],1],[ot,gt,L[6],-1]].forEach(function(P){var G=P[0],T=G+P[3]*1.5;if(!P[2]){n.tri(Z(G,H,I-V),Z(G,H,I+V),Z(P[1],j,I),[0,0],[V/5,0],[V/10,Rt]),e.quad(Z(G,H,I-V),Z(G,H,I+V),Z(G,H-1,I+V),Z(G,H-1,I-V),"#f3eee4"),e.bar(Z(G,H+.1,I-V),Z(G,H+.1,I+V),.8,"#4a342c");return}e.tri(Z(T,H-.2,I-V+1.6),Z(T,H-.2,I+V-1.6),Z(T,j-1.2,I),"#553a2f"),[-1,1].forEach(function(k){e.quad(Z(G,H,I+k*V),Z(G,j,I),Z(G,j-1.6,I),Z(G,H-1.4,I+k*V),"#f6f2ea"),e.bar(Z(G,H+.1,I+k*V),Z(G,j+.1,I),.6,"#4a342c"),e.quad(Z(G,H-1.4,I+k*V),Z(G,j-1.6,I),Z(T,j-1.6,I),Z(T,H-1.4,I+k*V),"#ece6da"),e.quad(Z(G,H-1.4,I+k*V),Z(G,H-1.4,I+k*(V-4)),Z(G,H+.2,I+k*(V-4)),Z(G,H,I+k*V),"#f6f2ea")})}),e.quad(Z(it,H-.3,I-V),Z(ot,H-.3,I-V),Z(ot,H-.3,I+V),Z(it,H-.3,I+V),"#efe9dd"),{y:j,a:(xt+gt)/2,l:gt-xt,b:I,P:Z}}function l(U,H,L,w,D,$,W){var et=U(H,0,L);e.box(et[0]-$,et[0]+$,et[1]+w,et[1]+D,et[2]-W,et[2]+W,"#4b3833"),e.box(et[0]-$-.35,et[0]+$+.35,et[1]+D,et[1]+D+.5,et[2]-W-.35,et[2]+W+.35,"#372925");for(var ct=0;ct<3;ct++)e.box(et[0]-$-.08,et[0]+$+.08,et[1]+D-2.2+ct*.7,et[1]+D-1.9+ct*.7,et[2]-W-.08,et[2]+W+.08,"#2b201d")}function c(U,H){if(U){var L=function(w,D,$){return[i.vx(U[0]+U[2]*w+U[4]*$),H+D,i.vz(U[1]+U[3]*w+U[5]*$)]};e.quad(L(-2.3,.9,.15),L(2.3,.9,.15),L(2.3,10,.15),L(-2.3,10,.15),"#5a3626"),e.quad(L(-2.9,.9,.1),L(2.9,.9,.1),L(2.9,10.6,.1),L(-2.9,10.6,.1),"#f3eee4"),e.slab(L(-5.6,.9,0),L(5.6,.9,0),L(5.6,.9,5.4),L(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(L(-5.8,13,.1),L(5.8,13,.1),L(5.8,10.9,6),L(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(w){e.bar(L(w,.9,5),L(w,11,5),.6,"#5a3a2d")})}}function h(U,H,L,w){for(var D=0;D<U.length;D++){var $=U[D],W=U[(D+1)%U.length],et=Math.max(1,Math.round(Math.hypot(W[0]-$[0],W[1]-$[1])/22)),ct=[i.vx($[0]),H-6,i.vz($[1])],V=[i.vx(W[0]),H-6,i.vz(W[1])];e.quad(ct,V,[V[0],H,V[2]],[ct[0],H,ct[2]],"#8d8478"),s.quad([ct[0],H,ct[2]],[V[0],H,V[2]],[V[0],H+L,V[2]],[ct[0],H+L,ct[2]],[0,0],[et,0],[et,w],[0,w])}}t.cottages.forEach(function(U,H){h(U.poly,U.z,26,2);var L=a(U.r,U.z),w=U.q.map(function(D){return o(L,26,D)})[0];l(w.P,w.a-Math.min(w.l*.3,9),w.b+4,28,w.y+6,1.5,2.1),l(w.P,w.a+Math.min(w.l*.32,10),w.b-5,27,w.y+2.4,1.3,1.6),c(U.p,U.z)}),p("cottages");function p(U){[e.mesh(),s.mesh(ee("#ffffff",{map:r,side:pe})),n.mesh(ee("#5e483e",{map:i.roofTex("tile"),side:pe}))].forEach(function(H){H&&(H.userData={id:U,part:U},i.scene.add(H),i.register(U,H))}),e=new Fe,s=new Te,n=new Te}var m=t.priv,u=Math.cos(m.ang),d=Math.sin(m.ang),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(U){var H=U[0]*m.len/2,L=U[1]*m.wid/2;return[m.c[0]+u*H-d*L,m.c[1]+d*H+u*L]});h(S,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),p("pool-eco");var b=t.locker,y=fn(i,{c:[b[0],b[1]],ang:b[3]},b[2]),x=de(192,216,function(U,H,L){U.fillStyle="#2c3138",U.fillRect(0,0,H,L),U.strokeStyle="#1b1f24",U.lineWidth=3;var w=H*.58;U.beginPath(),U.moveTo(w,0),U.lineTo(w,L),[.27,.42,.6].forEach(function(D){U.moveTo(0,L*D),U.lineTo(w,L*D)}),[.2,.4,.6,.8].forEach(function(D){U.moveTo(w,L*D),U.lineTo(H,L*D)}),U.stroke(),U.fillStyle="#ffffff",U.textAlign="center",U.font="700 21px Arial",U.fillText("\u041D\u041E\u0412\u0410",w/2,28),U.fillText("\u041F\u041E\u0428\u0422\u0410",w/2,50),U.font="700 27px Arial",U.fillText("61146",w/2,84),U.fillStyle="#d5232d",U.fillRect(w-34,97,26,26),U.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(D){U.fillRect(D[0],D[1],D[2],4)})},1,1,!0),E=new Fe;E.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),E.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),E.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),rn(i,y,E.mesh(),"np-locker");var M=new Te;[[-1,-1.96],[1,1.96]].forEach(function(U){M.quad([-U[0]*4.7,.6,U[1]],[U[0]*4.7,.6,U[1]],[U[0]*4.7,10.6,U[1]],[-U[0]*4.7,10.6,U[1]],[0,0],[1,0],[1,1],[0,1])}),rn(i,y,M.mesh(ee("#ffffff",{map:x,side:pe})),"np-locker");var _=t.tramp,v=fn(i,{c:_,ang:-.168},_[2]),C=new Fe,A=13,R=8.6,O=new Te,Y=[[-A,-R],[-A/3,-R],[A/3,-R],[A,-R],[A,R],[A/3,R],[-A/3,R],[-A,R]];C.box(-A,A,3,3.5,-R,R,"#2b3a8c","#2f6fd0"),C.box(-A+1.7,A-1.7,3.5,3.7,-R+1.7,R-1.7,"#1c1e21"),C.box(-A+1.7,-A+2.6,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),C.box(A-2.6,A-1.7,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),Y.forEach(function(U,H){for(var L=0;L<14;L+=1.4)C.box(U[0]-.42,U[0]+.42,L,L+1.4,U[1]-.42,U[1]+.42,Math.round(L/1.4)%2?"#ffffff":"#d8242e");for(var w=Y[(H+1)%8],D=Math.hypot(w[0]-U[0],w[1]-U[1]),$=Math.round(D/1.7),W=0;W<$;W++){var et=[U[0]+(w[0]-U[0])*W/$,14,U[1]+(w[1]-U[1])*W/$],ct=[U[0]+(w[0]-U[0])*(W+1)/$,14,U[1]+(w[1]-U[1])*(W+1)/$];C.bar(et,ct,.8,W%2?"#ffffff":"#d8242e")}bh(O,[U[0],3.8,U[1]],[w[0],3.8,w[1]],10)}),C.bar([A+4,0,0],[A,3.2,0],.7,"#8d9398"),rn(i,v,C.mesh(),"trampoline");var N=O.mesh(i.net("#dfe3e2",.75),!1);N.receiveShadow=!1,v.add(N),rd(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function rd(i,t,e,n,r){var s=fn(i,t,e+.8),a=new Fe,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",p="#f2c230",m="#2f6fd0",u="#3f9a4a",d="#8a5a3a",S="#7d4fb0";function f(T,k,K,ht,ut){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(St){a.box(T+St[0]-.4,T+St[0]+.4,0,14.5,k+St[1]-.4,k+St[1]+.4,K)}),a.box(T-3.8,T+3.8,6,6.6,k-3.8,k+3.8,"#b98b5a"),[-1,1].forEach(function(St){a.box(T-3.8,T+3.8,7,9,k+St*3.7-.2,k+St*3.7+.2,ht)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(St,Lt,Dt){var q=Dt[(Lt+1)%4];a.tri([T+St[0],14,k+St[1]],[T+q[0],14,k+q[1]],[T,14+ut,k],c?"#d4733a":ht)})}function g(T,k,K,ht,ut){a.slab([T-1.5*(ht?1:0),6.8,k-1.5*(K?1:0)],[T+1.5*(ht?1:0),6.8,k+1.5*(K?1:0)],[T+K+1.5*(ht?1:0),1.2,k+ht+1.5*(K?1:0)],[T+K-1.5*(ht?1:0),1.2,k+ht-1.5*(K?1:0)],.8,ut)}function b(T,k,K,ht){[-1,1].forEach(function(ut){[-1,1].forEach(function(St){a.bar([T+ut*K/2,0,k+St*3.2],[T+ut*K/2,11.4,k],.8,ht)})}),a.bar([T-K/2,11.4,k],[T+K/2,11.4,k],.8,p),[-.24,.24].forEach(function(ut){[-1.2,1.2].forEach(function(St){a.bar([T+ut*K+St,11.2,k],[T+ut*K+St,3,k],.18,"#3a3f44")}),a.box(T+ut*K-1.7,T+ut*K+1.7,2.6,3.1,k-.9,k+.9,ut>0?m:h)})}function y(T,k,K){a.box(T-4,T+4,1.8,2.4,k-1.1,k+1.1,d),a.box(T-4,T+4,2.6,4.6,k+.9*K,k+1.3*K,d),a.box(T-3.2,T-2.6,0,1.8,k-1,k+1,"#33373b"),a.box(T+2.6,T+3.2,0,1.8,k-1,k+1,"#33373b")}if(c){var x=-o*.3,E=-3;f(x,E,"#5a3626",p,6),f(x+14,E-2,"#5a3626",p,8),f(x+27,E+1,"#5a3626",p,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(T){for(var k=7,K=0;K<k;K++){var ht=T[0]+(T[1]-T[0])*K/k,ut=T[0]+(T[1]-T[0])*(K+1)/k,St=function(Lt){var Dt=(Lt-T[0])/(T[1]-T[0]);return 6.3+Math.sin(Dt*3.1416)*1.3};a.slab([x+ht,St(ht),E+T[2]-2],[x+ut-.1,St(ut),E+T[2]-2],[x+ut-.1,St(ut),E+T[2]+2],[x+ht,St(ht),E+T[2]+2],.5,K%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Lt){[2.2,3.8].forEach(function(Dt){a.bar([x+ht,St(ht)+Dt,E+T[2]+Lt],[x+ut,St(ut)+Dt,E+T[2]+Lt],.35,p)})})}});var M=[x+14,E+7.4];a.cyl(M[0],M[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var v=-1.6+_*.36,C=v+.36,A=6.6-_*.39,R=A-.39,O=function(T,k,K){return[M[0]+k*Math.cos(T),K,M[1]+k*Math.sin(T)]};a.slab(O(v,1.6,A),O(C,1.6,R),O(C,4.4,R),O(v,4.4,A),.5,h),a.slab(O(v,4.3,A+1.2),O(C,4.3,R+1.2),O(C,4.7,R+1.2),O(v,4.7,A+1.2),1.4,"#b7252b")}g(x+27,E+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(T){a.bar([x+27+T,7.6,E+5],[x+27+T,2,E+15],.5,p)}),g(x-4,E,-8,0,"#b98b5a");var Y=o*.24,N=-l*.22,U=34;a.bar([Y-U/2,12,N],[Y+U/2,12,N],.9,p),[-1,1].forEach(function(T){[-1,1].forEach(function(k){a.bar([Y+T*U/2,0,N+k*3.6],[Y+T*U/2,12,N],.8,m)}),[3,6,9].forEach(function(k){var K=3.6*(1-k/12);a.bar([Y+T*U/2,k,N-K],[Y+T*U/2,k,N+K],.5,m)}),[-1,1].forEach(function(k){a.bar([Y+T*U/6,0,N+k*3.6],[Y+T*U/6,12,N],.8,h)})}),[-U/3,U/3].forEach(function(T){[-3,3].forEach(function(k){a.bar([Y+T+k,11.8,N],[Y+T+k,3,N-1.6],.35,"#e0722a"),a.bar([Y+T+k,11.8,N],[Y+T+k,3,N+1.6],.35,"#e0722a")}),[-1,1].forEach(function(k){a.box(Y+T-2.8,Y+T+2.8,3,3.5,N+k*1.8-.9,N+k*1.8+.9,h),a.box(Y+T-2.8,Y+T+2.8,3.5,6,N+k*2.7-.2,N+k*2.7+.2,h)}),a.box(Y+T-2.4,Y+T+2.4,1.6,1.9,N-1.6,N+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(T){[-.9,.9].forEach(function(k){a.bar([Y+T+k,11.8,N],[Y+T+k,3.2,N],.18,"#3a3f44")}),a.box(Y+T-1.2,Y+T+1.2,2.8,3.2,N-.8,N+.8,T>0?m:h)});var H=o*.3,L=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(T){a.box(H+T[0]-.4,H+T[0]+.4,0,10.5,L+T[1]-.4,L+T[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(T){a.bar([H+T[0],10.3,L+T[1]],[H+T[2],10.3,L+T[3]],.5,"#4a4f54")}),a.box(H-7,H-6.4,.4,9.4,L-3.4,L+3.4,h);for(var w=0;w<9;w++)a.box(H-6.4,H-6,1.4+w%3*2.8,2.2+w%3*2.8,L-2.4+Math.floor(w/3)*2,L-1.6+Math.floor(w/3)*2,[p,"#ffffff",m][w%3]);for(var D=-6;D<=6;D+=2)a.bar([H+D,0,L-4],[H+D,10.3,L-4],.2,"#2b2e31");for(var $=2;$<10;$+=2)a.bar([H-7,$,L-4],[H+7,$,L-4],.2,"#2b2e31");y(0,l*.38,1),y(-o*.32,l*.38,1)}else{var W="#4a5fc0",et="#d3264f",ct="#b9cc3a",V=-52,I=3.6;f(V,I,W,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(T){a.box(V+9+T[0]-.4,V+9+T[0]+.4,0,10.4,I+T[1]-.4,I+T[1]+.4,S)}),a.box(V+5.2,V+12.8,6,6.6,I-3.8,I+3.8,"#b98b5a"),a.box(V+5.2,V+12.8,7,9.2,I-3.9,I-3.5,et),g(V,I+4,0,8.6,ct),g(V+12.8,I,9,0,et),a.cyl(V+9,I+6.4,1.5,1.5,0,6.5,S,10),a.tri([V+5,10.4,I-4],[V+13,10.4,I-4],[V+9,14,I-4],"#5f7fd6"),a.tri([V+5,10.4,I+4],[V+13,10.4,I+4],[V+9,14,I+4],"#5f7fd6"),a.quad([V+5,10.4,I-4],[V+9,14,I-4],[V+9,14,I+4],[V+5,10.4,I+4],"#4d6cc8"),a.quad([V+13,10.4,I-4],[V+9,14,I-4],[V+9,14,I+4],[V+13,10.4,I+4],"#7391e2");var J=-27,Z=-3;a.box(J-2,J+1.6,5.4,6,Z-1.8,Z+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(T){a.box(J+T[0]-.3,J+T[0]+.3,0,9,Z+T[1]-.3,Z+T[1]+.3,et)}),a.slab([J+1.6,5.8,Z-1.4],[J+1.6,5.8,Z+1.4],[J+10.4,1,Z+1.4],[J+10.4,1,Z-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(T){a.bar([J+1.6,6.8,Z+T],[J+10.4,1.8,Z+T],.5,et),a.bar([J-5,0,Z+T],[J-2,5.6,Z+T],.5,m)});for(var it=1;it<5;it++)a.box(J-5+it*.62-.2,J-5+it*.62+.3,it*1.15,it*1.15+.35,Z-1.5,Z+1.5,p);for(var ot=-26,xt=9.4,gt=0;gt<12;gt++){var Rt=gt/12*6.2832,j=(gt+1)/12*6.2832;a.tri([ot,2,xt],[ot+5.6*Math.cos(Rt),1.8,xt+5.6*Math.sin(Rt)],[ot+5.6*Math.cos(j),1.8,xt+5.6*Math.sin(j)],[et,"#ffffff",m,"#ffffff",p,"#ffffff",S,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][gt]),a.bar([ot+5.5*Math.cos(Rt),4.6,xt+5.5*Math.sin(Rt)],[ot+5.5*Math.cos(j),4.6,xt+5.5*Math.sin(j)],.35,gt%2?m:et),gt%3===0&&a.bar([ot+5.5*Math.cos(Rt),1.8,xt+5.5*Math.sin(Rt)],[ot+5.5*Math.cos(Rt),4.6,xt+5.5*Math.sin(Rt)],.35,m)}a.cyl(ot,xt,.5,.5,0,4.4,"#8d9398"),b(-7,-1.6,15,m),[-1,1].forEach(function(T){a.bar([-7+T*7.5,0,-1.6-3.2],[-7+T*7.5,0,-1.6+3.2],.5,p)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(T,k){var K=Math.cos(T[2]),ht=Math.sin(T[2]),ut=function(Dt,q){return[T[0]+K*Dt-ht*q,T[1]+ht*Dt+K*q]};a.poly([ut(-4.6,-.6),ut(4.6,-.6),ut(4.6,.6),ut(-4.6,.6)],0,10.4,k===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var St=0;St<9;St++){var Lt=ut(-3.4+St%3*3.2+(St>2&&St<6?1:0),.75);a.box(Lt[0]-.5,Lt[0]+.5,1.6+Math.floor(St/3)*3,2.5+Math.floor(St/3)*3,Lt[1]-.35,Lt[1]+.35,[et,p,u,"#ffffff","#e8742a"][(St+k)%5])}});var P=9,G=3.8;a.box(P-8,P+1,1.2,4.6,G-2,G+2,u),a.box(P+1,P+6,1.2,3.6,G-2.2,G+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(T){a.box(P+T[0]-.3,P+T[0]+.3,3.6,8.4,G+T[1]-.3,G+T[1]+.3,"#2f7f3b")}),a.box(P+.4,P+6.6,8.4,9.2,G-2.8,G+2.8,u),a.cyl(P-6,G,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(P-8.4,P-8,1.6,4,G-1.6,G+1.6,p),[-6.4,-3,3.4].forEach(function(T){[-2.2,2.2].forEach(function(k){a.cyl(P+T,G+k,1.1,1.1,.2,2.3,p)})}),a.box(P+7.4,P+13,1.2,3.8,G-2,G+2,"#4fb05b"),[8.8,11.8].forEach(function(T){[-2.2,2.2].forEach(function(k){a.cyl(P+T,G+k,1.1,1.1,.2,2.3,p)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(T){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(k,K){var ht=-1.6+K*.8;T[2]?a.box(T[0]+ht-.3,T[0]+ht+.3,2.1,2.5,T[1]-4.6,T[1]+4.6,k):a.box(T[0]-4.6,T[0]+4.6,2.1,2.5,T[1]+ht-.3,T[1]+ht+.3,k)}),[-3.4,3.4].forEach(function(k){T[2]?a.box(T[0]-1.6,T[0]+1.6,0,2.1,T[1]+k-.3,T[1]+k+.3,"#4a4f54"):a.box(T[0]+k-.3,T[0]+k+.3,0,2.1,T[1]-1.6,T[1]+1.6,"#4a4f54")})})}rn(i,s,a.mesh(),n)}function sd(i,t){var e=t.s43,n,r;r=fn(i,e.pool,0),n=new Fe;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(j){n.box(j[0],j[1],0,1.5,j[2],j[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(j){[-1,1].forEach(function(P){n.bar([j[0]+P,1.4,j[1]+1.2],[j[0]+P,4.2,j[1]+.6],.3,"#c5cace"),n.bar([j[0]+P,4.2,j[1]+.6],[j[0]+P,1,j[1]-1],.3,"#c5cace")})});function l(j,P,G,T){var k=Math.cos(G),K=Math.sin(G),ht=function(ut,St,Lt){return[j+k*ut-K*Lt,St,P+K*ut+k*Lt]};n.slab(ht(-3.6,2,-1.45),ht(1.6,2,-1.45),ht(1.6,2,1.45),ht(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(ht(1.6,2,-1.45),ht(4.4,4.3,-1.45),ht(4.4,4.3,1.45),ht(1.6,2,1.45),.6,T?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(ht(-3.2,2.3,-1.2),ht(1.4,2.3,-1.2),ht(1.4,2.3,1.2),ht(-3.2,2.3,1.2),.3,T?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(ut){[-1.1,1.1].forEach(function(St){var Lt=ht(ut,0,St);n.box(Lt[0]-.2,Lt[0]+.2,.6,1.8,Lt[2]-.2,Lt[2]+.2,"#9aa0a5")})})}function c(j,P,G){G=G||5.6,n.box(j-.25,j+.25,.6,12,P-.25,P+.25,"#8d9398"),[[-G,-G],[G,-G],[G,G],[-G,G]].forEach(function(T,k,K){var ht=K[(k+1)%4],ut=[j+T[0],9.6,P+T[1]],St=[j+ht[0],9.6,P+ht[1]];n.tri(ut,St,[j,12.6,P],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][k]),n.quad([ut[0],8.7,ut[2]],[St[0],8.7,St[2]],St,ut,"#cdd5da"),n.tri([j,9.5,P],[St[0],9.5,St[2]],[ut[0],9.5,ut[2]],"#b9c1c6")})}function h(j,P,G){var T=Math.abs(Math.cos(G))>.5,k=T?4.4:3.6,K=T?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(ht){n.box(j+ht[0]*k-.3,j+ht[0]*k+.3,.6,9.4,P+ht[1]*K-.3,P+ht[1]*K+.3,"#f2f0ea")}),n.box(j-k-.5,j+k+.5,9.4,10,P-K-.5,P+K+.5,"#fbfaf6"),n.box(j-k+.6,j+k-.6,1,2.6,P-K+.8,P+K-.8,"#e9e5da","#ffffff"),n.box(j-k+.4,j+k-.4,2.6,4.6,P-K+.4,P-K+1,"#d9d4c7")}var p=s+6,m;for(m=0;m<4;m++)c(-p+(m+.5)*2*p/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-p+2+m*(2*p-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(j){c(j,a+9,4.9)}),m=0;m<14;m++){var u=-p+1+m*(2*p-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),rn(i,r,n.mesh(),"pool"),rd(i,e.kids2,0,"kids2","pool"),K_(i,e.cafe);for(var d=fn(i,e.cafe,0),S=new Fe,f=e.cafe.len/2,g=e.cafe.wid/2,b=Math.sin(e.cafe.ang)>=0?1:-1,y=0;y<5;y++){var x=b*(-f*.78+y*f*.38),E=b*(g+5.2);S.box(x-1.5,x+1.5,3.6,4,E-1.5,E+1.5,"#8d9499","#b4babd"),S.box(x-.25,x+.25,.6,3.6,E-.25,E+.25,"#6d7479"),[-2.6,2.6].forEach(function(j){S.box(x-.9,x+.9,.6,2.3,E+j-.8,E+j+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(j,P){S.box(Math.min(b*(f-1),b*(f+3+P*2.2)),Math.max(b*(f-1),b*(f+3+P*2.2)),0,j[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),S.box(Math.min(b*(f+.4),b*(f+2.6)),Math.max(b*(f+.4),b*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(j){var P=b*(f+5),G=b*(g+3)+j*1.9;[-1.7,1.7].forEach(function(T){for(var k=0;k<8;k++)S.bar([P+T+1.1*Math.cos(k*.7854),1.7+1.1*Math.sin(k*.7854),G],[P+T+1.1*Math.cos(k*.7854+.7854),1.7+1.1*Math.sin(k*.7854+.7854),G],.2,"#2b2e32")}),S.bar([P-1.7,1.7,G],[P-.3,3.2,G],.22,"#33567a"),S.bar([P-.3,3.2,G],[P+1.2,3.4,G],.22,"#33567a"),S.bar([P+1.2,3.8,G],[P+1.7,1.7,G],.22,"#33567a")}),rn(i,d,S.mesh(),"cafe"),r=fn(i,e.terrace,0),n=new Fe;for(var M=e.terrace.len/2,_=e.terrace.wid/2,v=_,C=0;C<5;C++){var A=-M+(C+.5)*2*M/5;c(A,v-8.4,M/5-.7),[-1,1].forEach(function(j){n.box(A-4,A+4,1,2.8,v-8.4+j*5-.9,v-8.4+j*5+.9,"#8a6a4c","#e9e2d2")}),n.box(A-2,A+2,3,3.5,v-10,v-6.8,"#7a5a3f"),n.box(A-.3,A+.3,1,3,v-8.7,v-8.1,"#54483d")}n.box(-M,M,.9,5,v-.9,v,"#e9eaea","#f6f6f4");for(var R=0;R<5;R++){var O=-M+(R+.5)*2*M/5,Y=-_+9;n.cyl(O,Y,.3,.3,.8,3.3,"#7d858b",6),n.cyl(O,Y,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(j){var P=j*1.5708+.6;n.box(O+4*Math.cos(P)-.9,O+4*Math.cos(P)+.9,.8,2.5,Y+4*Math.sin(P)-.9,Y+4*Math.sin(P)+.9,"#9aa3a9","#c7ced2")})}rn(i,r,n.mesh(),"cafe"),$_(i,e.field),n=new Fe;var N=e.bbq[0].map(function(j){return[i.vx(j[0]),i.vz(j[1])]}),U=function(j,P){var G=N[0][0]*(1-j)+N[1][0]*j,T=N[0][1]*(1-j)+N[1][1]*j,k=N[3][0]*(1-j)+N[2][0]*j,K=N[3][1]*(1-j)+N[2][1]*j;return[G*(1-P)+k*P,T*(1-P)+K*P]};[.18,.4,.62,.84].forEach(function(j,P){var G=U(j,.62);n.box(G[0]-5,G[0]+5,2.9,3.5,G[1]-1.7,G[1]+1.7,"#ffffff"),n.box(G[0]-4,G[0]-3.4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),n.box(G[0]+3.4,G[0]+4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),[-1,1].forEach(function(T){n.box(G[0]-4.6,G[0]+4.6,1.8,2.2,G[1]+T*3.3-.7,G[1]+T*3.3+.7,"#a0714a")}),P%2&&H(G[0],G[1])});function H(j,P){n.box(j-.2,j+.2,3,11,P-.2,P+.2,"#8d9398"),n.box(j-5,j+5,11,11.5,P-4,P+4,"#ffffff")}var L=U(.22,.05),w=U(.8,.05);n.bar([L[0],1.2,L[1]],[w[0],1.2,w[1]],2.2,"#cbbf a6".replace(" ",""));for(var D=0;D<5;D++)n.bar([L[0],2.6+D*1.6,L[1]],[w[0],2.6+D*1.6,w[1]],1.55,D%2?"#d8ccb2":"#c6b99c");n.bar([L[0],10.4,L[1]],[w[0],10.4,w[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(j){var P=U(j,.16);n.box(P[0]-3,P[0]+3,.8,4.2,P[1]-1.4,P[1]+1.4,"#7f7a72","#33363a"),n.box(P[0]+1.4,P[0]+2.8,4.2,10,P[1]-1.1,P[1]+.5,"#8e877d"),n.box(P[0]-2.4,P[0]+1,4.2,4.6,P[1]-1,P[1]+1,"#c2512a")});var $=n.mesh();$.userData={id:"bbq"},i.scene.add($),i.register("bbq",$),r=fn(i,{c:e.plaza,ang:0},0),n=new Fe,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var W=0;W<20;W++)if(W%5!==0){var et=W/20*6.2832,ct=(W+1)/20*6.2832;n.slab([7.4*Math.cos(et),2.8,7.4*Math.sin(et)],[7.4*Math.cos(ct),2.8,7.4*Math.sin(ct)],[5.6*Math.cos(ct),2.8,5.6*Math.sin(ct)],[5.6*Math.cos(et),2.8,5.6*Math.sin(et)],1.8,"#9a6a44")}e.ham.forEach(function(j,P){var G=j[0]-e.plaza[0],T=j[1]-e.plaza[1],k=-.825*5.4,K=.565*5.4,ht=.565*1.7,ut=.825*1.7;[-1,1].forEach(function(ue){n.bar([G+ue*k,.8,T+ue*K],[G+ue*k*1.22,8.2,T+ue*K*1.22],.55,"#6b4a33")});for(var St=0;St<6;St++){var Lt=function(ue){return[G+k*(ue/3-1),2.8+3.4*Math.pow(ue/3-1,2),T+K*(ue/3-1)]},Dt=Lt(St),q=Lt(St+1),ve=.35+.65*Math.sin(St/6*3.1416),Nt=.35+.65*Math.sin((St+1)/6*3.1416);n.quad([Dt[0]+ht*ve,Dt[1],Dt[2]+ut*ve],[q[0]+ht*Nt,q[1],q[2]+ut*Nt],[q[0]-ht*Nt,q[1],q[2]-ut*Nt],[Dt[0]-ht*ve,Dt[1],Dt[2]-ut*ve],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][P%4])}}),rn(i,r,n.mesh()),e.swg.forEach(function(j){var P=fn(i,{c:j,ang:j[2]},0),G=new Fe;[-4.4,4.4].forEach(function(T){[-1,1].forEach(function(k){G.bar([T,.8,k*2.6],[T,8.6,k*.7],.5,"#e9e6df")})}),G.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),G.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),G.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(T){G.bar([T,8.6,0],[T,3,.6],.22,"#7d858b")}),rn(i,P,G.mesh())});var V=fn(i,e.gym,.9),I=new Fe;[-7,0,7].forEach(function(j,P){var G=P%2?"#e0b23a":"#2f7d4f";I.box(j-.5,j+.5,0,7.4,-.5,.5,G),I.box(j-1.9,j+1.9,6.6,7.2,-.3,.3,G),P===1?(I.bar([j,3,0],[j,1,2.8],.5,"#3a3f44"),I.box(j-1.6,j+1.6,.8,1.2,2,3.6,"#3a3f44")):(I.box(j-1.1,j+1.1,2.2,2.7,1.2,3,"#3a3f44"),I.bar([j,2.4,0],[j,2.4,2],.5,"#3a3f44"),I.box(j-1,j+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),rn(i,V,I.mesh()),e.cano.forEach(function(j,P){var G=fn(i,j,0),T=new Fe,k=j.len/2+1.5,K=j.wid/2+2,ht=12.4,ut=Math.round(j.len/23);T.slab([-k,ht+1.8,-K],[k,ht+1.8,-K],[k,ht+.4,K],[-k,ht+.4,K],1,"#69615d","#2f3235");for(var St=0;St<=ut;St++){var Lt=-k+1+St*(2*k-2)/ut;T.box(Lt-.5,Lt+.5,0,ht+.6,-K+1,-K+2,"#2f3235"),T.box(Lt-.5,Lt+.5,0,ht-.4,K-5,K-4,"#2f3235"),T.box(Lt-.35,Lt+.35,ht-.9,ht-.2,-K+1,K-.5,"#2f3235")}for(var Dt=0;Dt<2*k;Dt+=2.4)T.quad([-k+Dt,ht+1.95,-K],[-k+Dt+.5,ht+1.95,-K],[-k+Dt+.5,ht+.55,K],[-k+Dt,ht+.55,K],"#57504c");if(P){T.box(-k+1.5,k-2,0,9.6,K-3.4,K-2.4,"#d9cfbb","#cfc4ae");for(var q=1.8;q<9;q+=2)T.box(-k+1.5,k-2,q,q+.14,K-2.45,K-2.3,"#b9ad97");var ve=new be(new Mn(22,4.4),ee("#ffffff",{map:de(512,104,function(se,me,X){se.fillStyle="#3a2c22",se.fillRect(0,0,me,X),se.fillStyle="#fff",se.font="700 74px Arial",se.textAlign="center",se.textBaseline="middle",se.fillText("PARKING",me/2,X*.54)},1,1,!0)}));ve.position.set(k+.6,ht+2.6,0),ve.rotation.y=Math.PI/2,G.add(ve),T.box(k-.2,k+.5,ht+.4,ht+4.8,-11.2,11.2,"#3a2c22")}if(!P){T.box(k-.6,k+.8,0,ht+.2,-K-1,K+1.6,"#4a4138");for(var Nt=0;Nt<20;Nt++)for(var ue=0;ue<6;ue++){var Ft=-K+1.9+Nt*(2*K-3)/19,He=function(se){return Ft+.42*Math.sin(se*1.15+Nt*.35)};T.bar([k+.95,2.3+ue*.9,He(ue)],[k+.95,3.2+ue*.9,He(ue+1)],.42,Nt%2?"#d9a93a":"#ecc868")}T.box(k+.7,k+.9,2,7.8,-K+.8,K-.2,"#2b2724")}G.add(T.mesh())});var J=fn(i,{c:e.kpp,ang:e.kpp[2]},.55),Z=new Fe;Z.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),Z.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),Z.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(j){Z.box(-3.2,3.2,4.4,8.4,Math.min(j*3.9,j*4.05),Math.max(j*3.9,j*4.05),"#54483a"),Z.box(-.15,.15,4.4,8.4,Math.min(j*4,j*4.15),Math.max(j*4,j*4.15),"#c9c3bd")}),Z.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),Z.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),rn(i,J,Z.mesh()),r=fn(i,e.wash,0),n=new Fe,s=e.wash.len/2,a=e.wash.wid/2;var it="#453b34",ot="#7d7167",xt=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,it,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[xt-3.6,xt+3.6],[s-1.6,s]].forEach(function(j){n.box(j[0],j[1],0,11.4,a-1.6,a+.6,ot)}),[-s,s-1].forEach(function(j){n.box(j,j+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(xt-.5,xt+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(xt-1.9,xt+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var gt=-2.6;gt<2.7;gt+=.7)n.box(xt+gt,xt+gt+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,xt-3.6],[xt+3.6,s-1.6]].forEach(function(j){for(var P=9.2;P<11.2;P+=.7)n.box(j[0],j[1],P,P+.28,a-.2,a+.3,"#5d6468");var G=(j[0]+j[1])/2;n.box(G-3.4,G+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(j[0]+.2,j[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var T=j[0];T<j[1];T+=1.6)n.box(T,T+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),rn(i,r,n.mesh(),"wash");var Rt=new be(new Mn(2*s,5),ee("#ffffff",{map:de(1024,120,function(j,P,G){j.fillStyle="#453b34",j.fillRect(0,0,P,G),j.fillStyle="#f3efe8",j.font='500 56px "Segoe UI", Arial, sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("Self-service car wash",P*.5,G*.42),j.fillStyle="#e08a2a",j.font="700 40px Arial, sans-serif",j.fillText("1",P*.22,G*.82),j.fillText("2",P*.76,G*.82)},1,1,!0)}));Rt.position.set(0,14.7,a+1.75),rn(i,r,Rt,"wash"),q_(i,e.dogs)}function K_(i,t){var e=fn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Fe,l=new Te,c=(a-s)/r,h=-1,p=Math.sin(t.ang);h=p>=0?1:-1,[-1,1].forEach(function(b){o.quad([-n,0,b*r],[n,0,b*r],[n,s,b*r],[-n,s,b*r],"#dde1e4");for(var y=1;y<14;y++){var x=-n+y*n/7;o.box(x-.1,x+.1,.6,s-.3,b*r-.1,b*r+.12*b,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,b*r-.1,b*r+.3*b,"#565c62")});var m=de(256,384,function(b,y,x){f(b,y,x),b.fillStyle="#ffffff",b.textAlign="center",b.font="500 30px Arial",b.fillText("CAFE",y*.64,x*.5),b.font="italic 900 54px Arial",b.fillText("43",y*.64,x*.605)},1,1,!0),u=de(256,384,f,1,1,!0),d=h*(n-1.2),S=new Te;function f(b,y,x){var E=b.createLinearGradient(0,0,0,x);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),b.fillStyle=E,b.fillRect(0,0,y,x),b.fillStyle="#3a332d";for(var M=0;M<=y;M+=42)b.fillRect(M-2,0,5,x);[.62,.81].forEach(function(_){b.fillRect(0,x*_,y,5)}),b.fillStyle="#ffffff",b.fillRect(y*.36,x*.7,y*.28,5),b.fillRect(y*.36,x*.7,5,x),b.fillRect(y*.64,x*.7,5,x)}S.quad([-d,0,-h*r],[-d,0,h*r],[-d,s,h*r],[-d,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),S.tri([-d,s,-h*r],[-d,s,h*r],[-d,a,0],[0,s/a],[1,s/a],[.5,1]),rn(i,e,S.mesh(ee("#ffffff",{map:u,roughness:.12,metalness:.4,side:pe})),"cafe"),l.quad([d,0,h*r],[d,0,-h*r],[d,s,-h*r],[d,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([d,s,h*r],[d,s,-h*r],[d,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(b){if(o.slab([-g,s-c*1.4,b*(r+1.4)],[g,s-c*1.4,b*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(v){o.slab([v*g-.9,s-c*1.4+.3,b*(r+1.6)],[v*g+.9,s-c*1.4+.3,b*(r+1.6)],[v*g+.9,a+1.4,0],[v*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(v*g-.9,v*g+.9,0,s,b*(r+.6)-.8,b*(r+.6)+.8,"#fbfbf8")}),b===h)for(var y=-n+1.6;y<n-5;y+=7.2)for(var x=0;x<2;x++){var E=.16+x*.4,M=E+.34,_=function(v,C){return[v,s-c*1.4+(a+1-s+c*1.4)*C+.5,b*(r+1.4)*(1-C)]};o.slab(_(y,E),_(y+6.4,E),_(y+6.4,M),_(y,M),.4,"#7f8cc0","#e6e9ee")}}),rn(i,e,o.mesh(),"cafe"),rn(i,e,l.mesh(ee("#ffffff",{map:m,roughness:.12,metalness:.4,side:pe})),"cafe")}function $_(i,t){var e=fn(i,t,0),n=t.len/2,r=t.wid/2,s=new Te,a=new Fe,o=function(d,S,f,g){a.quad([d,1.1,f],[S,1.1,f],[S,1.1,g],[d,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,p=(c+1)/24*6.2832,m=function(d,S){return[d*Math.cos(S),1.1,d*Math.sin(S)]};a.quad(m(5,h),m(5,p),m(4.6,p),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(d){var S=function(M,_,v,C,A){for(var R=0;R<A;R++){var O=v+(C-v)*R/A,Y=v+(C-v)*(R+1)/A,N=function(U,H){return[M-d*U*Math.cos(H),1.1,U*Math.sin(H)]};a.quad(N(_,O),N(_,Y),N(_-l,Y),N(_-l,O),"#f6f6f2")}},f=d*(n-1.5),g=d*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(M){o(Math.min(g,f),Math.max(g,f),M-l/2,M+l/2)}),S(g,3.8,-1.5708,1.5708,12),S(d*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(M){o(Math.min(d*(n-4),f),Math.max(d*(n-4),f),M-l/2,M+l/2)});for(var b=0;b<8;b++){var y=b/8*6.2832,x=(b+1)/8*6.2832,E=d*(n-2.6);a.bar([E+1.1*Math.cos(y),13,1.1*Math.sin(y)],[E+1.1*Math.cos(x),13,1.1*Math.sin(x)],.3,"#e0602a")}[-4,4].forEach(function(M){a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,.8,9,M-.3,M+.3,"#ffffff")}),a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(d*(n-.6)-.15,d*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(d){var S=Math.hypot(d[2]-d[0],d[3]-d[1]),f=Math.round(S/12);bh(s,[d[0],.8,d[1]],[d[2],.8,d[3]],17);for(var g=0;g<f;g++){var b=d[0]+(d[2]-d[0])*g/f,y=d[1]+(d[3]-d[1])*g/f;a.box(b-.24,b+.24,0,18.4,y-.24,y+.24,"#3f5348")}a.box(Math.min(d[0],d[2])-.2,Math.max(d[0],d[2])+.2,17.6,18,Math.min(d[1],d[3])-.2,Math.max(d[1],d[3])+.2,"#3f5348"),a.cyl(d[0],d[1],.5,.4,0,34,"#c5cace",6),a.box(d[0]-2,d[0]+2,33,35,d[1]-.6,d[1]+.6,"#eef1f2")}),rn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function bh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function q_(i,t){var e=fn(i,t,0),n=t.len/2,r=t.wid/2,s=new Fe,a=new Te,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,v,C,A){je(a,[_,.8,v],[C,.8,A],7),s.box(_-.35,_+.35,0,8.4,v-.35,v+.35,o),s.box(C-.35,C+.35,0,8.4,A-.35,A+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),je(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var v=-n*.25+_*4.4;s.box(v-.2,v+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(v-.2,v+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(v-.15,v+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var p=0;p<6;p++)s.box(n*.14+p*1.8,n*.14+p*1.8+.35,.8,4.6,r*.5,r*.5+.35,p%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,d=(m+1)/8*3.1416,S=function(_,v){return[_,.9+2*Math.sin(v),-r*.3+2*Math.cos(v)]};s.quad(S(-n*.3,u),S(n*.06,u),S(n*.06,d),S(-n*.3,d),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],b=function(_,v,C,A,R){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(O){for(var Y=[_+(g[0]*O[0]+f[0]*O[1])*C,v+(g[1]*O[0]+f[1]*O[1])*C],N=16,U=function(L){var w=Math.cos(L)*O[2]*C,D=Math.sin(L)*O[3]*C;return[Y[0]+g[0]*w+f[0]*D,R,Y[1]+g[1]*w+f[1]*D]},H=0;H<N;H++)s.tri([Y[0],R,Y[1]],U(H/N*6.2832),U((H+1)/N*6.2832),A)})};b(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function y(_,v,C,A,R,O){var Y=Math.cos(C),N=Math.sin(C),U=function(H,L,w,D,$,W,et){var ct=function(V,I){return[_+(Y*V-N*I)*O,.95+D*O,v+(N*V+Y*I)*O]};s.slab(ct(H,$),ct(L,$),ct(L,W),ct(H,W),(D-w)*O,et)};U(-1.9,1.7,1.5,3,-.65,.65,A),U(1.5,3,2.7,4.2,-.6,.6,A),U(3,3.8,2.8,3.4,-.35,.35,R),U(1.6,2.1,4.2,4.8,-.6,-.2,R),U(1.6,2.1,4.2,4.8,.2,.6,R),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(H){U(H[0],H[0]+.5,0,1.6,H[1],H[1]+.4,A)}),U(-2.8,-1.8,2.8,3.2,-.2,.2,R)}y(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),y(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),y(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var x=de(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(v){_.beginPath(),_.ellipse(v[0],v[1],v[2],v[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),E=new be(new Mn(10.4,7.2),ee("#ffffff",{map:x,side:pe}));E.position.set(n*.3,7.6,r+1.1),rn(i,e,E,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),rn(i,e,s.mesh(),"dogs");var M=a.mesh(gs(o),!1);M.receiveShadow=!1,e.add(M)}function ad(i,t){for(var e=t.m33.poly,n=38,r=new Fe,s=new Te,a=de(512,256,function(b,y,x){b.fillStyle="#eff0ee",b.fillRect(0,0,y,x),b.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<y;E+=42)b.fillRect(E,0,2,x);b.fillStyle="#2e9b4a",b.fillRect(0,0,y,x*.2),b.fillRect(0,x*.62,y,x*.035),b.fillStyle="#9a9d9f",b.fillRect(0,x*.92,y,x*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var p=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(p+30+u*34,p+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(p+b[0],p+b[0]+16,n-2,n+6,m+b[1],m+b[1]+11,"#a7abad")});var d=i.vz(521.5),S=i.vx(1480);r.box(S-40,S+40,0,27,d-2,d+7,"#2e9b4a"),r.box(S-33,S+33,0,19,d+6.6,d+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(S-33+f*11-.4,S-33+f*11+.4,0,19,d+7.2,d+7.8,"#e9eceb");r.box(S-46,S+46,0,.8,d,d+16,"#cfcbc2","#d9d5cb");var g=de(1024,200,function(b,y,x){b.fillStyle="#2e9b4a",b.fillRect(0,0,y,x),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",y*.25,x*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",y*.68,x*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",y*.68,x*.7)},1,1,!0);[[S,33,d+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var y=new be(new Mn(b[4],b[4]*.195),ee("#ffffff",{map:g,side:pe}));y.position.set(b[0],b[1],b[2]),y.rotation.y=b[3],y.userData={id:"m33"},i.scene.add(y),i.register("m33",y)}),[s.mesh(ee("#ffffff",{map:a,side:pe})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function od(i,t){var e=13,n=new Fe,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(x,E,M){return de(128,64,function(_){if(_.fillStyle=x,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",M){_.fillRect(0,16,128,30),_.fillStyle=E,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var v=0;v<128;v+=21)_.fillRect(v,16,3,30)}else[10,74].forEach(function(C){_.fillStyle="#ffffff",_.fillRect(C,13,44,36),_.fillStyle=E,_.fillRect(C+3,16,18,30),_.fillRect(C+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return de(128,128,function(x){x.fillStyle="#e4e3dd",x.fillRect(0,0,128,128),x.fillStyle="#54707f",x.fillRect(0,16,128,34),x.fillStyle="#eef0ee";for(var E=0;E<128;E+=21)x.fillRect(E,14,5,38);x.fillStyle="#3d78b4",x.fillRect(0,100,128,7),x.fillStyle="#c9c7bf",x.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(x){for(var E=x.fl*e,M=x.poly,_=r[x.st]=r[x.st]||new Te,v=M.map(function(Nt){return[i.vx(Nt[0]),i.vz(Nt[1])]}),C=x.st==="hall",A=0;A<v.length;A++){var R=v[A],O=v[(A+1)%v.length],Y=Math.max(.4,Math.hypot(O[0]-R[0],O[1]-R[1])/(C?40:30)),N=C?1:x.fl;_.quad([R[0],0,R[1]],[O[0],0,O[1]],[O[0],E,O[1]],[R[0],E,R[1]],[0,0],[Y,0],[Y,N],[0,N])}if(C){var U=[v[0],v[1],v[5],v[6]],H=function(Nt,ue,Ft){return[Nt[0]+(ue[0]-Nt[0])*Ft,Nt[1]+(ue[1]-Nt[1])*Ft]},L=function(Nt,ue,Ft){var He=H(H(U[0],U[1],ue),H(U[3],U[2],ue),Nt);return[He[0],Ft,He[1]]};n.poly(v,E-.1,E+1.6,"#d5d4ce","#6f767c"),n.quad(L(.03,.06,E+1.8),L(.97,.06,E+1.8),L(.97,.2,E+1.8),L(.03,.2,E+1.8),"#4d545a"),n.quad(L(.02,.2,E+1.9),L(.98,.2,E+1.9),L(.98,.3,E+1.9),L(.02,.3,E+1.9),"#c3c8ca");for(var w=0;w<=11;w++)n.bar(L(.03+w*.0855,0,E*.35),L(.03+w*.0855,.2,E+2.2),1.5,"#c9cccc");for(var D=1;D<9;D++)n.bar(L(D/9,.32,E+1.8),L(D/9,.98,E+1.8),.5,"#5f666c")}else if(x.st==="yellow"){var $=v[0],W=null,et=[0,1].map(function(Nt){return Math.hypot(v[(Nt+1)%4][0]-v[Nt][0],v[(Nt+1)%4][1]-v[Nt][1])});C&&(v=[v[0],v[1],v[5],v[6]]),x.id==="west"&&(v=v.slice(0,4)),x.id==="ne"&&(v=[v[0],v[1],v[2],v[3]]);var ct=[0,1,2,3].map(function(Nt){return Math.hypot(v[(Nt+1)%4][0]-v[Nt][0],v[(Nt+1)%4][1]-v[Nt][1])}),V=ct[0]+ct[2]>ct[1]+ct[3]?0:1,I=function(Nt){return v[(Nt+V)%4]},J=[(I(0)[0]+I(3)[0])/2,(I(0)[1]+I(3)[1])/2],Z=[(I(1)[0]+I(2)[0])/2,(I(1)[1]+I(2)[1])/2],it=C?7:6,ot=function(Nt,ue){return[Nt[0]+(Nt[0]-ue[0])*.035,E+.2,Nt[1]+(Nt[1]-ue[1])*.035]},xt=[(J[0]+Z[0])/2,(J[1]+Z[1])/2];n.slab(ot(I(0),xt),ot(I(1),xt),[Z[0],E+it,Z[1]],[J[0],E+it,J[1]],.8,l[x.st]),n.slab(ot(I(3),xt),ot(I(2),xt),[Z[0],E+it,Z[1]],[J[0],E+it,J[1]],.8,l[x.st]),n.tri([I(0)[0],E,I(0)[1]],[I(3)[0],E,I(3)[1]],[J[0],E+it,J[1]],"#e8e0c8"),n.tri([I(1)[0],E,I(1)[1]],[I(2)[0],E,I(2)[1]],[Z[0],E+it,Z[1]],"#e8e0c8");for(var gt=1;gt<(C?14:9);gt++){var Rt=gt/(C?14:9),j=function(Nt,ue){return[Nt[0]+(ue[0]-Nt[0])*Rt,Nt[1]+(ue[1]-Nt[1])*Rt]},P=j(I(0),I(1)),G=j(J,Z),T=j(I(3),I(2));n.bar([P[0],E+.5,P[1]],[G[0],E+it+.3,G[1]],.5,C?"#545b61":"#c9a24f"),n.bar([T[0],E+.5,T[1]],[G[0],E+it+.3,G[1]],.5,C?"#545b61":"#c9a24f")}}else if(n.poly(v,E-.1,E+2.2,"#d5d4ce",l[x.st]),x.st==="strip")for(var k=1;k<8;k++){var K=k/8,ht=function(Nt,ue){return[Nt[0]+(ue[0]-Nt[0])*K,Nt[1]+(ue[1]-Nt[1])*K]},ut=ht(v[0],v[1]),St=ht(v[3],v[2]);n.bar([ut[0],E+3,ut[1]],[St[0],E+3,St[1]],2.4,k%2?"#c5cacd":"#737b82")}if(x.st!=="grey"||x.fl>1.5){var Lt=v[0],Dt=v[1],q=(Lt[0]+Dt[0])/2,ve=(Lt[1]+Dt[1])/2;n.box(q-4.5,q+4.5,9.6,10.4,ve-5,ve+5,"#4a5158"),n.box(q-3,q+3,0,9,ve-1.2,ve+1.2,"#33414a")}}),Object.keys(r).forEach(function(x){var E=r[x].mesh(ee("#ffffff",{map:s[x],side:pe}));E.userData={id:c,part:"all"},i.scene.add(E),i.register(c,E)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function p(x,E){var M=fn(i,x,0),_=new Fe,v=x.len/2,C=x.wid/2,A=.62,R=E.l||v-4,O=E.w||C-4,Y=E.line||"#f4f4f0";function N(W,et,ct,V,I,J){_.quad([W,I,ct],[et,I,ct],[et,I,V],[W,I,V],J)}function U(W,et,ct,V){N(W,et,ct,V,1,Y)}function H(W,et,ct,V){for(var I=0,J=26;I<J;I++){var Z=ct+(V-ct)*I/J,it=ct+(V-ct)*(I+1)/J,ot=function(xt,gt){return[W+gt*Math.cos(xt),1,gt*Math.sin(xt)]};_.quad(ot(Z,et),ot(it,et),ot(it,et-A),ot(Z,et-A),Y)}}if(N(-v,v,-C,C,.6,E.base),E.inner&&N(-R-8,R+8,-O-6,O+6,.78,E.inner),U(-R,R,-O,-O+A),U(-R,R,O-A,O),U(-R,-R+A,-O,O),U(R-A,R,-O,O),E.foot)U(-A/2,A/2,-O,O),H(0,13.4,0,6.2832),N(-.8,.8,-.8,.8,1.02,Y),H(-R,26,-1.5708,1.5708),H(R,26,1.5708,4.7124),[-1,1].forEach(function(W){[-6.7,6.7].forEach(function(et){_.box(W*R-.3,W*R+.3,.6,9.6,et-.3,et+.3,"#fff"),_.bar([W*R,9.4,et],[W*(R+4.6),.8,et],.4,"#d9dcdc")}),_.box(W*R-.3,W*R+.3,9,9.6,-7,7,"#fff")});else{var L=18.4,w=28.6;U(-R,R,-L,-L+A),U(-R,R,L-A,L),[-w,w].forEach(function(W){U(W-A/2,W+A/2,-L,L)}),U(-w,w,-A/2,A/2),_.box(-.2,.2,.8,4.6,-O-3,O+3,"#33383c"),_.box(-.3,.3,4.4,5,-O-3,O+3,"#fff");var D=new Te;[[-v,-C,v,-C],[v,-C,v,C],[v,C,-v,C],[-v,C,-v,-C]].forEach(function(W){bh(D,[W[0],0,W[1]],[W[2],0,W[3]],13)}),M.add(D.mesh(i.net("#6d8f7a",.45),!1))}var $=_.mesh();M.add($),$.userData={id:c,part:"all"},i.register(c,$)}p(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),p(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),p(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),d=i.vz(m[1]),S=new Fe,f=0;f<28;f++){var g=f/28*6.2832,b=(f+1)/28*6.2832,y=function(x,E,M){return[u+E*Math.cos(x),M,d+E*Math.sin(x)]};S.quad(y(g,17,1.8),y(b,17,1.8),y(b,17,.4),y(g,17,.4),"#ece8df"),S.quad(y(g,17,1.8),y(b,17,1.8),y(b,14.6,1.8),y(g,14.6,1.8),"#f3f0e8"),S.tri(y(g,14.6,1.7),y(b,14.6,1.7),[u,1.7,d],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(S.bar(y(g,40,4.6),y(b,40,4.6),.9,"#f1eee6"),S.bar(y(g,40,.4),y(g,40,4.6),.8,"#e6e2d8"))}i.put(S.mesh())}function ld(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return de(512,256,function(l,c,h){var p=Fn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var d=0;d<4;d++)for(var S=0;S<4;S++){var f=d*m,g=S*u;if(d===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var b=p()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),b){l.fillStyle="#f2f2ee";for(var y=0;y<=4;y++)l.fillRect(f+11+y*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var x=d===3?62:48,E=f+(m-x)/2;l.fillStyle="#ffffff",l.fillRect(E-4,g+13,x+8,u-28);var M=l.createLinearGradient(0,g+15,0,g+u-17);M.addColorStop(0,"#a3b8c3"),M.addColorStop(1,"#465965"),l.fillStyle=M,l.fillRect(E,g+17,x,u-36),l.fillStyle="#ffffff",l.fillRect(E+x/2-1.5,g+14,3,u-30),p()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+x+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Fe;o[a.pal]=new Te;for(var c=n[a.pal],h=a.f*e+6,p=a.poly.map(function(K){return[i.vx(K[0]),i.vz(K[1])]}),m=p.length,u=o[a.pal],d=0,S=0;S<m;S++){var f=p[S],g=p[(S+1)%m];d+=f[0]*g[1]-g[0]*f[1]}for(var b=0;b<m;b++){var y=p[b],x=p[(b+1)%m],E=Math.hypot(x[0]-y[0],x[1]-y[1]),M=Math.max(1,Math.round(E/15))/4;E<11?l.quad([y[0],0,y[1]],[x[0],0,x[1]],[x[0],h,x[1]],[y[0],h,y[1]],c[0]):u.quad([y[0],6,y[1]],[x[0],6,x[1]],[x[0],h,x[1]],[y[0],h,y[1]],[0,0],[M,0],[M,a.f/4],[0,a.f/4]),l.quad([y[0],0,y[1]],[x[0],0,x[1]],[x[0],6,x[1]],[y[0],6,y[1]],"#a79b8c");var _=(x[1]-y[1])/E*(d>0?1:-1),v=-(x[0]-y[0])/E*(d>0?1:-1);l.slab([y[0]+_*2,h+3.4,y[1]+v*2],[x[0]+_*2,h+3.4,x[1]+v*2],[x[0]-_*1.2,h+3.4,x[1]-v*1.2],[y[0]-_*1.2,h+3.4,y[1]-v*1.2],3.6,c[2]);var C=Math.max(1,Math.round(E/15));if(E>40)for(var A=1;A<C;A+=4){var R=(A+.1)/C,O=(A+.9)/C,Y=function(K,ht){return[y[0]+(x[0]-y[0])*K+_*ht,y[1]+(x[1]-y[1])*K+v*ht]},N=Y(R,0),U=Y(R,3),H=Y(O,3),L=Y(O,0),w=(A+.1)/4,D=(A+.9)/4;u.quad([U[0],6,U[1]],[H[0],6,H[1]],[H[0],h-1,H[1]],[U[0],h-1,U[1]],[w,0],[D,0],[D,a.f/4],[w,a.f/4]),l.quad([N[0],6,N[1]],[U[0],6,U[1]],[U[0],h-1,U[1]],[N[0],h-1,N[1]],c[1]),l.quad([H[0],6,H[1]],[L[0],6,L[1]],[L[0],h-1,L[1]],[H[0],h-1,H[1]],c[1]),l.quad([N[0],h-1,N[1]],[U[0],h-1,U[1]],[H[0],h-1,H[1]],[L[0],h-1,L[1]],"#8d8f8f")}}var $=new Yn;p.forEach(function(K,ht){ht?$.lineTo(K[0],K[1]):$.moveTo(K[0],K[1])});for(var W=new Ji($),et=W.attributes.position,ct=W.index.array,V=0;V<ct.length;V+=3)l.tri([et.getX(ct[V]),h,et.getY(ct[V])],[et.getX(ct[V+1]),h,et.getY(ct[V+1])],[et.getX(ct[V+2]),h,et.getY(ct[V+2])],"#a6a6a2");for(var I=0;I<m;I++){var J=p[I],Z=p[(I+1)%m],it=Math.hypot(Z[0]-J[0],Z[1]-J[1]);if(!(it<90))for(var ot=-(Z[1]-J[1])/it*(d>0?1:-1),xt=(Z[0]-J[0])/it*(d>0?1:-1),gt=0;gt<Math.round(it/95);gt++){var Rt=(gt+.5)/Math.round(it/95),j=J[0]+(Z[0]-J[0])*Rt+ot*24,P=J[1]+(Z[1]-J[1])*Rt+xt*24;Mh(p,j,P)&&Mh(p,j+10,P+8)&&Mh(p,j-10,P-8)&&l.box(j-8,j+8,h,h+9,P-6,P+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(K){if(K[3]===a.id){var ht=i.vx(K[0]),ut=i.vz(K[1]),St=Math.cos(K[2]),Lt=Math.sin(K[2]),Dt=function(q,ve){return[ht+St*q-Lt*ve,ut+Lt*q+St*ve]};l.poly([Dt(3,-5),Dt(9,-5),Dt(9,5),Dt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Dt(3,-3.2),Dt(3.4,-3.2),Dt(3.4,3.2),Dt(3,3.2)],0,8.4,"#5a4336"),l.poly([Dt(.5,-5),Dt(9,-5),Dt(9,5),Dt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var G=[i.put(o[a.pal].mesh(ee("#ffffff",{map:r[a.pal],side:pe,roughness:.85}))),i.put(l.mesh())],T=p.map(function(K){return K[0]}),k=p.map(function(K){return K[1]});i.cityB.push({m:G,o:1,min:[Math.min.apply(0,T)-6,0,Math.min.apply(0,k)-6],max:[Math.max.apply(0,T)+6,h+8,Math.max.apply(0,k)+6]})});var s=new Fe;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function Mh(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(z,at){return(at||document).querySelector(z)},e=function(z,at){return Array.prototype.slice.call((at||document).querySelectorAll(z))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),p=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},d=null,S=null,f="all",g=function(){},b=function(){};c.forEach(function(z){u[z.getAttribute("data-gp-obj")]=z.getAttribute("data-status")||""});var y;try{y=new Tl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{y=null}if(!y||!y.getContext()){i.classList.add("is-nogl"),Ht(null);return}var x=p.matches||(navigator.hardwareConcurrency||8)<=4;y.setPixelRatio(Math.min(window.devicePixelRatio||1,x?1.6:2)),y.outputColorSpace=bn,y.toneMapping=ua,y.toneMappingExposure=1,y.shadowMap.enabled=!0,y.shadowMap.type=pr,y.setClearColor(0,0),y.domElement.className="gp__gl",y.domElement.setAttribute("aria-hidden","true"),r.insertBefore(y.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:y.info,get scene(){return M},get camera(){return v},get controls(){return O},view:function(z,at,Q,rt,lt){var pt=new nt(z,0,at);O.target.copy(pt),v.position.set(z+Q*Math.sin(lt)*Math.sin(rt),Q*Math.cos(lt),at+Q*Math.sin(lt)*Math.cos(rt)),O.update(),et=!0},tile:function(z,at,Q,rt,lt,pt){y.setPixelRatio(1),y.setSize(lt,pt,!1),ys(),v.aspect=z/at,v.setViewOffset(z,at,Q,rt,lt,pt),v.updateProjectionMatrix(),y.render(M,v);var At=y.domElement.toDataURL("image/png");return v.clearViewOffset(),v.updateProjectionMatrix(),At},quality:function(){C.shadow.mapSize.set(8192,8192),C.shadow.map&&C.shadow.map.dispose(),C.shadow.map=null,y.shadowMap.needsUpdate=!0},project:function(z,at){v.aspect=z/at,v.clearViewOffset(),v.updateProjectionMatrix(),M.updateMatrixWorld(!0);var Q={parts:{},pins:{},tags:{},dirs:{}},rt=new nt;function lt(pt){return pt.project(v),[+((pt.x*.5+.5)*z).toFixed(1),+((-pt.y*.5+.5)*at).toFixed(1)]}return Object.keys(w).forEach(function(pt){w[pt].forEach(function(At){if(!(At.isInstancedMesh||!At.geometry||!At.geometry.attributes.position))for(var zt=pt+"|"+(At.userData.part||pt),Ut=At.geometry.attributes.position,Wt=Q.parts[zt]=Q.parts[zt]||[],Xt=Math.max(1,Math.floor(Ut.count/400)),qt=0;qt<Ut.count;qt+=Xt)rt.fromBufferAttribute(Ut,qt).applyMatrix4(At.matrixWorld),Wt.push(lt(rt))})}),Object.keys(D).forEach(function(pt){Q.pins[pt]=lt(D[pt].clone())}),Object.keys($).forEach(function(pt){Q.tags[pt]=lt($[pt].clone())}),Object.keys(Y.extdir||{}).forEach(function(pt){var At=Y.extdir[pt],zt=D.b41.clone(),Ut=D.b41.clone();Ut.x+=At[0]*400,Ut.z+=At[1]*400;var Wt=lt(zt),Xt=lt(Ut);Q.dirs[pt]=+Math.atan2(Xt[1]-Wt[1],Xt[0]-Wt[0]).toFixed(3)}),Q}});var E=new he("#e4ebef"),M=new ur;M.fog=new ks(E,4200,10500);var _=new fs(y);M.environment=_.fromScene(new Ll,.04).texture,M.environmentIntensity=.5;var v=new An(30,1,10,16e3);M.add(new sa(14543350,6251088,.75));var C=new rs(16772300,2.9);C.position.set(-1250,1150,900),C.castShadow=!0,C.shadow.mapSize.set(x?2048:4096,x?2048:4096);var A=C.shadow.camera;A.left=-2700,A.right=2700,A.top=1500,A.bottom=-1500,A.near=100,A.far=5200,C.shadow.bias=-3e-4,C.shadow.normalBias=2.2,M.add(C),M.add(C.target);var R=new rs(14279922,.95);R.position.set(620,330,-1300),M.add(R);var O=new Pl(v,y.domElement);O.enableDamping=!0,O.dampingFactor=.09,O.minDistance=160,O.maxDistance=5200,O.minPolarAngle=.12,O.maxPolarAngle=1.25,O.zoomToCursor=!0,O.zoomSpeed=1.2,y.domElement.style.touchAction="pan-y";var Y,N,U,H=1600,L=[],w={},D={},$={},W=e(".gp-tag",i),et=!0;function ct(z,at,Q,rt,lt,pt){return function(At,zt,Ut){var Wt=Fn(lt||3);At.fillStyle=z,At.fillRect(0,0,zt,Ut);for(var Xt=0;Xt<Q;Xt++){var qt=(Wt()-.5)*at;At.fillStyle="rgba("+(qt>0?"255,255,255,":"0,0,0,")+Math.abs(qt).toFixed(3)+")",At.fillRect(Wt()*zt,Wt()*Ut,rt*(.5+Wt()),rt*(.5+Wt()))}pt&&pt(At,zt,Ut,Wt)}}function V(z,at,Q,rt){return ct(z,.12,900,2,9,function(lt,pt,At){lt.strokeStyle=at,lt.lineWidth=1.5;for(var zt=0;zt<=At;zt+=rt)lt.beginPath(),lt.moveTo(0,zt),lt.lineTo(pt,zt),lt.stroke();for(var Ut=0;Ut*rt<At;Ut++)for(var Wt=Ut%2*Q/2;Wt<=pt;Wt+=Q)lt.beginPath(),lt.moveTo(Wt,Ut*rt),lt.lineTo(Wt,Ut*rt+rt),lt.stroke()})}var I={};function J(){I.grass=de(256,256,ct("#80a458",.2,5e3,2.2,5),1/70,1/70),I.meadow=de(1024,1024,ct("#84a259",.15,26e3,2.4,6,function(z,at,Q,rt){for(var lt=0;lt<46;lt++){var pt=rt()*at,At=rt()*Q,zt=60+rt()*190,Ut=rt(),Wt=z.createRadialGradient(pt,At,0,pt,At,zt),Xt=Ut<.35?"166,170,98":Ut<.7?"110,146,72":"132,160,84";Wt.addColorStop(0,"rgba("+Xt+",.5)"),Wt.addColorStop(1,"rgba("+Xt+",0)");for(var qt=-at;qt<=at;qt+=at)for(var vt=-Q;vt<=Q;vt+=Q)z.save(),z.translate(qt,vt),z.fillStyle=Wt,z.fillRect(pt-zt,At-zt,zt*2,zt*2),z.restore()}}),1,1),I.asphalt=de(256,256,ct("#5f6368",.14,6e3,1.6,8),1/60,1/60),I.road=de(256,256,ct("#5f6368",.14,6e3,1.6,8),1/60,1/60),I.paving=de(256,256,V("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),I.deck=de(256,256,V("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),I.sand=de(256,256,ct("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),I.court=de(256,256,ct("#79b356",.07,1500,2,11,function(z,at,Q){z.fillStyle="rgba(255,255,255,.09)";for(var rt=0;rt<at;rt+=64)z.fillRect(rt,0,32,Q)}),1/36,1/36),I.lawn=de(256,256,ct("#7ba453",.2,5e3,2,15),1,1),I.pavers=de(256,256,V("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),I.wood=de(256,256,ct("#b08a62",.12,2500,2,16,function(z,at,Q){z.fillStyle="rgba(70,45,25,.35)";for(var rt=0;rt<Q;rt+=21)z.fillRect(0,rt,at,2)}),1,1),I.stone=de(256,256,V("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),I.curb=de(32,32,ct("#d3cfc6",.06,60,2,21),1,1),I.dirt=de(256,256,ct("#bfa980",.18,6e3,2.4,17),1,1),I.dogs=de(256,256,ct("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(z){I[z].repeat.set(1,1)}),I.gravel=de(256,256,ct("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function Z(z){return z-N}function it(z){return-(z-U)}function ot(z){return z-U}function xt(z){var at=new Yn;return z.forEach(function(Q,rt){rt?at.lineTo(Z(Q[0]),it(Q[1])):at.moveTo(Z(Q[0]),it(Q[1]))}),at}function gt(z,at){var Q=xt(z);return(at||[]).forEach(function(rt){var lt=new Di;rt.forEach(function(pt,At){At?lt.lineTo(Z(pt[0]),it(pt[1])):lt.moveTo(Z(pt[0]),it(pt[1]))}),Q.holes.push(lt)}),Q}function Rt(z,at,Q){if(!z.length)return null;var rt=new Ji(z);rt.rotateX(-Math.PI/2);var lt=new be(rt,at);return lt.position.y=Q,lt.receiveShadow=!0,M.add(lt),lt}function j(z,at,Q,rt){var lt=[];z.forEach(function(zt){var Ut=Z(zt[0]),Wt=ot(zt[1]),Xt=Z(zt[2]),qt=ot(zt[3]),vt=Xt-Ut,jt=qt-Wt,xe=Math.hypot(vt,jt)||1,Re=-jt/xe*at/2,Oe=vt/xe*at/2;lt.push(Ut+Re,Q,Wt+Oe,Xt+Re,Q,qt+Oe,Xt-Re,Q,qt-Oe,Ut+Re,Q,Wt+Oe,Xt-Re,Q,qt-Oe,Ut-Re,Q,Wt-Oe)});var pt=new Xe;pt.setAttribute("position",new ce(lt,3)),pt.computeVertexNormals();var At=new be(pt,rt);return At.receiveShadow=!0,M.add(At),At}var P={},G={},T=null,k=function(){return 0},K={TX:I,vx:Z,vz:ot,lite:x,brick:!x,get scene(){return M},get cx(){return N},get cy(){return U},gy:function(z,at){return k(z,at)},put:function(z){return z&&M.add(z),z},register:function(z,at){dt(z,at)},anchor:function(z,at,Q,rt){D[z]=new nt(at,Q,rt)},net:function(z,at){return T=T||de(64,64,function(Q){Q.clearRect(0,0,64,64),Q.strokeStyle="#fff",Q.lineWidth=5;for(var rt=0;rt<=64;rt+=32)Q.beginPath(),Q.moveTo(rt,0),Q.lineTo(rt,64),Q.stroke(),Q.beginPath(),Q.moveTo(0,rt),Q.lineTo(64,rt),Q.stroke()},1,1),ee(z,{map:T,transparent:!0,opacity:at,depthWrite:!1,side:pe})},roofTex:function(z){return P[z]=P[z]||(z==="seam"?de(128,128,function(at,Q,rt){at.fillStyle="#ffffff",at.fillRect(0,0,Q,rt);for(var lt=0;lt<Q;lt+=32)at.fillStyle="rgba(0,0,0,.35)",at.fillRect(lt,0,3,rt),at.fillStyle="rgba(255,255,255,.6)",at.fillRect(lt+3,0,2,rt)},1,1):de(256,256,function(at,Q,rt){var lt=Fn(4);at.fillStyle="#f4f2ee",at.fillRect(0,0,Q,rt);for(var pt=0;pt<16;pt++)for(var At=0;At<12;At++)at.fillStyle="rgba(0,0,0,"+(lt()*.13).toFixed(3)+")",at.fillRect(At*21.3+pt%2*10,pt*16,20,15);at.fillStyle="rgba(0,0,0,.16)";for(var zt=0;zt<rt;zt+=16)at.fillRect(0,zt,Q,2)},1,1))},numTex:function(z){return G[z]=G[z]||de(256,192,function(at,Q,rt){at.clearRect(0,0,Q,rt),at.font="900 166px Arial, sans-serif",at.textAlign="center",at.textBaseline="middle",at.fillStyle="#7f1226";for(var lt=11;lt>0;lt--)at.fillText(z,Q/2-lt,rt*.53+lt);at.fillStyle="#cf2340",at.fillText(z,Q/2,rt*.53)},1,1,!0)}};function ht(z){Y=z,N=z.center[0],U=z.center[1],vh.aniso=Math.min(8,y.capabilities.getMaxAnisotropy()),k=Xf(z.tin),C.target.position.set(Z(1e3),0,150),C.position.copy(C.target.position).add(new nt(-1050,1450,1e3)),J(),ue(z),He(z),se(z),Yf(K,z),Jf(K,z),Zf(K,z),z.water.forEach(function(rt){var lt=Rt([xt(rt.q)],ee("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),rt.z+1.15);lt.userData={id:rt.id,flat:!0,base:new he("#2fa6cc")},dt(rt.id,lt)});var at=z.water[0],Q=new Fe;at.q.forEach(function(rt,lt){var pt=at.q[(lt+1)%4];Q.bar([Z(rt[0]),at.z+1.1,ot(rt[1])],[Z(pt[0]),at.z+1.1,ot(pt[1])],1.6,"#f4f1ea")}),M.add(Q.mesh()),Wf(K,z.houses),id(K,z),sd(K,z),ad(K,z),od(K,z),ld(K,z),Qf(K,z),Kf(K,z),$f(K,z),qf(K,z),jf(K,z),td(K,z),ed(K,z),nd(K,z),me(z),X(z),Object.keys(z.anchors).forEach(function(rt){var lt=z.anchors[rt];D[rt]=new nt(Z(lt[0]),lt[2],ot(lt[1]))}),Object.keys(z.tags).forEach(function(rt){var lt=z.tags[rt];$[rt]=new nt(Z(lt[0]),lt[2],ot(lt[1]))})}var ut=null;function St(z){var at=ut.wl;if(z<=at[0][1])return at[0][0];for(var Q=1;Q<at.length;Q++)if(z<=at[Q][1]){var rt=(z-at[Q-1][1])/(at[Q][1]-at[Q-1][1]);return at[Q-1][0]+rt*(at[Q][0]-at[Q-1][0])}return at[at.length-1][0]}function Lt(z){var at=ut.H,Q=ut.B,rt=ut.C;if(z<=0)return-at-4-Math.min(-z,300)*.06;if(z<=Q)return-at-4+6*z/Q;if(z<=Q+rt){var lt=(z-Q)/rt;return lt=lt*lt*(3-2*lt),-at+2+(at-2)*lt}return 0}var Dt=-7e3,q=8200,ve=-4600,Nt=5600;function ue(z){ut=z.coast;for(var at=ut.B+ut.C,Q=[],rt=ve;rt<=Nt;rt+=30)Q.push(rt);var lt=new Yn;Q.forEach(function(En,rr){var sr=Z(St(En)+at),tn=-ot(En);rr?lt.lineTo(sr,tn):lt.moveTo(sr,tn)}),lt.lineTo(Z(q),-ot(Nt)),lt.lineTo(Z(q),-ot(ve));var pt=I.meadow.clone();pt.repeat.set(1/900,1/900),pt.needsUpdate=!0,Rt([lt],ee("#ffffff",{map:pt}),-.6);var At=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],zt=[],Ut=[],Wt=[],Xt=[],qt=new he,vt=Fn(77),jt=new he("#e8d6a6"),xe=new he("#c9b78c"),Re=new he("#5f8c8a"),Oe=new he("#c4a273"),ke=new he("#7f8d52"),cn=new he("#8aa35b");Q.forEach(function(En){var rr=St(En),sr=Math.sin(En/37)*.5+Math.sin(En/13.7+1.3)*.5;At.forEach(function(tn){var bs=Lt(tn);if(tn>ut.B&&tn<at&&(bs+=sr*2.2*Math.sin(Math.PI*(tn-ut.B)/ut.C)),zt.push(Z(rr+tn),bs,ot(En)),Wt.push((rr+tn)/60,En/60),tn<-60)qt.copy(Re).lerp(xe,Math.max(0,(tn+900)/840)*.6);else if(tn<ut.B*.62)qt.copy(xe).lerp(jt,Math.max(0,(tn+60)/(60+ut.B*.62)));else if(tn<ut.B+4)qt.copy(jt);else if(tn<at-4){var cd=(tn-ut.B)/ut.C,hd=Math.sin(tn*.9+En*.004)*.5+.5;qt.copy(Oe).lerp(ke,cd>.78?.75:.12+.2*hd+(vt()-.5)*.15)}else qt.copy(cn);Ut.push(qt.r,qt.g,qt.b)})});for(var ae=At.length,Se=0;Se<Q.length-1;Se++)for(var Ne=0;Ne<ae-1;Ne++){var Ue=Se*ae+Ne,ze=Ue+1,Jt=Ue+ae,oe=Jt+1;Xt.push(Ue,Jt,ze,ze,Jt,oe)}var te=new Xe;if(te.setAttribute("position",new ce(zt,3)),te.setAttribute("color",new ce(Ut,3)),te.setAttribute("uv",new ce(Wt,2)),te.setIndex(Xt),te.computeVertexNormals(),te.attributes.normal.getY(0)<0){for(var Pe=0;Pe<Xt.length;Pe+=3){var hn=Xt[Pe+1];Xt[Pe+1]=Xt[Pe+2],Xt[Pe+2]=hn}te.setIndex(Xt),te.computeVertexNormals()}I.terr=I.terr||de(256,256,ct("#ffffff",.12,6e3,1.8,41),1,1);var dn=new be(te,ee("#ffffff",{vertexColors:!0,map:I.terr}));dn.receiveShadow=!0,M.add(dn);var Ce=de(256,256,function(En,rr,sr){En.fillStyle="#ffffff",En.fillRect(0,0,rr,sr);for(var tn=Fn(5),bs=0;bs<140;bs++)En.fillStyle="rgba(255,255,255,"+(.25+tn()*.3)+")",En.globalAlpha=1,En.fillStyle=tn()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",En.fillRect(tn()*rr,tn()*sr,10+tn()*40,1.5+tn()*2)},1/140,1/140),Ze=new Mn(14e3,Nt-ve);Ze.rotateX(-Math.PI/2);for(var _n=Ze.attributes.uv,$e=0;$e<_n.count;$e++)_n.setXY($e,_n.getX($e)*14e3,_n.getY($e)*(Nt-ve));var In=new be(Ze,ee("#2a7fb0",{map:Ce,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));In.position.set(Z(St(400)-7e3+20),-ut.H-.5,ot((ve+Nt)/2)),In.renderOrder=2,M.add(In);for(var Rr=[],Sh=ut.B*.58,ri=ve;ri<Nt;ri+=30){var Ol=St(ri)+Sh,Bl=St(ri+30)+Sh,zl=2.2+Math.sin(ri/50)*1.2,Cr=-ut.H-.25;Rr.push(Z(Ol-zl),Cr,ot(ri),Z(Bl-zl),Cr,ot(ri+30),Z(Bl+1),Cr,ot(ri+30),Z(Ol-zl),Cr,ot(ri),Z(Bl+1),Cr,ot(ri+30),Z(Ol+1),Cr,ot(ri))}var kl=new Xe;kl.setAttribute("position",new ce(Rr,3)),kl.computeVertexNormals();var Eh=new be(kl,ee("#ffffff",{transparent:!0,opacity:.7,side:pe,depthWrite:!1}));Eh.renderOrder=3,M.add(Eh)}function Ft(z){var at={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[z],Q=at.length<2;return de(256,256,ct(at[0],.12,4e3,1.6,z.length*7,function(rt,lt,pt,At){if(Q)for(var zt=0;zt<(z==="dry"?900:1500);zt++){rt.fillStyle=z==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][zt%2]:z==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][zt%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][zt%3];var Ut=1.5+At()*2.5;rt.fillRect(At()*lt,At()*pt,Ut,Ut)}else for(var Wt=0;Wt<pt;Wt+=8)rt.fillStyle=at[1],rt.fillRect(0,Wt,lt,3),rt.fillStyle=at[2],rt.fillRect(0,Wt+4,lt,2);if(z==="yellow"||z==="flower")for(var Xt=0;Xt<900;Xt++)rt.fillStyle=z==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",rt.fillRect(At()*lt,Math.floor(At()*pt/8)*8+1,2,2);if(z==="steppe")for(var qt=0;qt<400;qt++)rt.fillStyle=At()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",rt.fillRect(At()*lt,At()*pt,3,3)}),1/150,1/150)}function He(z){var at={};z.fields.forEach(function(rt){rt.c||(at[rt.k]=at[rt.k]||[]).push(xt(rt.o))});var Q={};z.fields.forEach(function(rt){if(!rt.c)return;var lt=Q[rt.k]=Q[rt.k]||{p:[],c:[],u:[]},pt=[[0,.9],[.5,.8],[.8,.35],[1,0]],At=rt.o.length;function zt(Xt,qt){var vt=rt.o[Xt%At],jt=rt.c[0]+(vt[0]-rt.c[0])*qt[0],xe=rt.c[1]+(vt[1]-rt.c[1])*qt[0];lt.p.push(Z(jt),-.4,ot(xe)),lt.c.push(1,1,1,qt[1]),lt.u.push(jt,xe)}for(var Ut=0;Ut<At;Ut++)for(var Wt=0;Wt<3;Wt++)zt(Ut+1,pt[Wt+1]),zt(Ut,pt[Wt+1]),zt(Ut,pt[Wt]),Wt&&(zt(Ut+1,pt[Wt]),zt(Ut+1,pt[Wt+1]),zt(Ut,pt[Wt]))}),Object.keys(Q).forEach(function(rt){for(var lt=Q[rt],pt=new Xe,At=[],zt=0;zt<lt.p.length/3;zt++)At.push(0,1,0);pt.setAttribute("position",new ce(lt.p,3)),pt.setAttribute("normal",new ce(At,3)),pt.setAttribute("color",new ce(lt.c,4)),pt.setAttribute("uv",new ce(lt.u,2));var Ut=new be(pt,ee("#ffffff",{map:Ft(rt),vertexColors:!0,transparent:!0,depthWrite:!1,side:pe}));Ut.receiveShadow=!0,M.add(Ut)}),Object.keys(at).forEach(function(rt){Rt(at[rt],ee("#ffffff",{map:Ft(rt)}),-.25)})}function se(z){var at=z.descent;if(at){var Q=St(at.y),rt=at.x0-Q,lt=at.x1-Q,pt=30,At=(rt-lt)/pt,zt=new yn(At+.6,2.2,at.w);zt.translate(0,-1.1,0);var Ut=new an(zt,ee("#e9e5dc",{roughness:.8}),pt),Wt=new yn(At+.6,4.5,1.4);Wt.translate(0,.6,0);for(var Xt=new an(Wt,ee("#cfcac0"),pt*2),qt=new Ke,vt=0;vt<pt;vt++){var jt=rt-(vt+.5)*At,xe=Lt(jt)+.9;qt.position.set(Z(Q+jt),xe,ot(at.y)),qt.rotation.set(0,0,0),qt.updateMatrix(),Ut.setMatrixAt(vt,qt.matrix),[-1,1].forEach(function(Re,Oe){qt.position.set(Z(Q+jt),xe,ot(at.y+Re*(at.w/2+.7))),qt.updateMatrix(),Xt.setMatrixAt(vt*2+Oe,qt.matrix)})}Ut.castShadow=Ut.receiveShadow=Xt.castShadow=!0,M.add(Ut),M.add(Xt),dt("sea-descent",Ut),Ut.userData={id:"sea-descent"}}}function me(z){var at=Fn(21);function Q(Jt){for(var oe=[],te=0;te<Jt;te++){var Pe=.5+at()*.32,hn=new ea(Pe,1);hn.deleteAttribute("normal"),hn.deleteAttribute("uv"),hn=Ff(hn),hn.translate((at()-.5)*.75,(at()-.35)*.6,(at()-.5)*.75),oe.push(hn)}for(var dn=er(oe),Ce=dn.attributes.position,Ze=0;Ze<Ce.count;Ze++){var _n=Ce.getX(Ze),$e=Ce.getY(Ze),In=Ce.getZ(Ze),Rr=1+.09*Math.sin(_n*9.1+$e*4.3)*Math.cos(In*7.7-$e*3.1);Ce.setXYZ(Ze,_n*Rr,$e*Rr,In*Rr)}return dn.computeVertexNormals(),dn}function rt(){return er([new Zi(.45,.42,8).translate(0,.5,0),new Zi(.38,.36,8).translate(0,.68,0),new Zi(.28,.3,8).translate(0,.84,0),new Zi(.15,.22,7).translate(0,.98,0)])}var lt=z.trees,pt=lt.filter(function(Jt){return!Jt[3]}),At=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],zt=lt.filter(function(Jt){return Jt[3]===1}),Ut=lt.filter(function(Jt){return Jt[3]===2||Jt[3]===4}),Wt=lt.filter(function(Jt){return Jt[3]===3}),Xt=zt.filter(function(Jt,oe){return oe%10>-1}),qt=zt.filter(function(Jt,oe){return oe%10<0}),vt=new Ke,jt=new he,xe=new Li(.5,.75,1,6);xe.translate(0,.5,0);var Re=new an(xe,ee("#5a4431"),lt.length-Ut.length),Oe=new an(Q(5),ee("#ffffff",{roughness:.95}),pt.length),ke=new an(Q(2),ee("#ffffff",{roughness:.95}),qt.length),cn=new an(rt(),ee("#ffffff",{roughness:.95,flatShading:!0}),Xt.length),ae=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Se=0;pt.forEach(function(Jt,oe){var te=Jt[2]*1.25,Pe=6+te*.7;vt.position.set(Z(Jt[0]),k(Jt[0],Jt[1]),ot(Jt[1])),vt.rotation.set(0,oe*1.7,0),vt.scale.set(te*.12,Pe,te*.12),vt.updateMatrix(),Re.setMatrixAt(Se++,vt.matrix),vt.position.y+=Pe+te*.7,vt.scale.set(te,te*1.05,te),vt.updateMatrix(),Oe.setMatrixAt(oe,vt.matrix),Oe.setColorAt(oe,jt.set(At[oe*7%At.length]))}),qt.forEach(function(Jt,oe){var te=19+Jt[2]*2.3,Pe=6.4+Jt[2]*.6;vt.position.set(Z(Jt[0]),k(Jt[0],Jt[1]),ot(Jt[1])),vt.rotation.set(0,oe*2.3,0),vt.scale.set(Pe*.09,te*.86,Pe*.09),vt.updateMatrix(),Re.setMatrixAt(Se++,vt.matrix),vt.position.y+=te-Pe*.5,vt.scale.set(Pe,Pe*.8,Pe),vt.updateMatrix(),ke.setMatrixAt(oe,vt.matrix),ke.setColorAt(oe,jt.set(ae[oe*3%ae.length]))}),Xt.forEach(function(Jt,oe){var te=22+Jt[2]*3,Pe=Jt[2]*1.6;vt.position.set(Z(Jt[0]),k(Jt[0],Jt[1]),ot(Jt[1])),vt.rotation.set(0,oe*2.1,0),vt.scale.set(Pe*.07,te*.5,Pe*.07),vt.updateMatrix(),Re.setMatrixAt(Se++,vt.matrix),vt.position.y+=-te*.12,vt.scale.set(Pe,te,Pe),vt.updateMatrix(),cn.setMatrixAt(oe,vt.matrix),cn.setColorAt(oe,jt.set(ae[oe*5%ae.length]))});var Ne=new an(Q(3),ee("#ffffff",{roughness:1}),Ut.length),Ue=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Ut.forEach(function(Jt,oe){var te=Jt[2]*1.25;vt.position.set(Z(Jt[0]),(Jt[4]===void 0?k(Jt[0],Jt[1]):Jt[4])+te*.42,ot(Jt[1])),vt.rotation.set(0,oe*1.3,0),vt.scale.set(te,te*.72,te),vt.updateMatrix(),Ne.setMatrixAt(oe,vt.matrix),Ne.setColorAt(oe,jt.set(Jt[3]===4?At[oe%At.length]:Ue[oe*3%Ue.length]))});var ze=new an(Q(4),ee("#ffffff",{roughness:.95}),Wt.length);Wt.forEach(function(Jt,oe){var te=Jt[2]*1.1,Pe=8;vt.position.set(Z(Jt[0]),k(Jt[0],Jt[1]),ot(Jt[1])),vt.rotation.set(0,oe*2.7,0),vt.scale.set(te*.1,Pe,te*.1),vt.updateMatrix(),Re.setMatrixAt(Se++,vt.matrix),vt.position.y+=Pe+te*1.9,vt.scale.set(te*.62,te*2.5,te*.62),vt.updateMatrix(),ze.setMatrixAt(oe,vt.matrix),ze.setColorAt(oe,jt.set(At[oe*5%At.length]))}),[Re,Oe,ke,cn,Ne,ze].forEach(function(Jt){Jt.castShadow=!0,Jt.receiveShadow=!0,M.add(Jt)})}function X(z){if(!z.cars.length)return;function at(ae,Se,Ne){var Ue=new Yn;ae.forEach(function(Jt,oe){oe?Ue.lineTo(Jt[0],Jt[1]):Ue.moveTo(Jt[0],Jt[1])});var ze=new ns(Ue,{depth:Se,bevelEnabled:!!Ne,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return ze.translate(0,0,-Se/2),ze}function Q(){var ae=new Yn;ae.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(Ne){for(var Ue=0;Ue<=6;Ue++){var ze=Math.PI-Ue*Math.PI/6;ae.lineTo(Ne+3*Math.cos(ze),1.5+3*Math.sin(ze))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(Ne){ae.lineTo(Ne[0],Ne[1])});var Se=new ns(ae,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return Se.translate(0,0,-4.8),Se}function rt(ae){var Se=[],Ne=[],Ue=[],ze=[],Jt=new he;ae.forEach(function(te){var Pe=[te[1][0]-te[0][0],te[1][1]-te[0][1],te[1][2]-te[0][2]],hn=[te[2][0]-te[0][0],te[2][1]-te[0][1],te[2][2]-te[0][2]],dn=[Pe[1]*hn[2]-Pe[2]*hn[1],Pe[2]*hn[0]-Pe[0]*hn[2],Pe[0]*hn[1]-Pe[1]*hn[0]],Ce=Math.hypot(dn[0],dn[1],dn[2])||1;Jt.set(te[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(Ze){Se.push(te[Ze][0],te[Ze][1],te[Ze][2]),Ne.push(dn[0]/Ce,dn[1]/Ce,dn[2]/Ce),Ue.push(0,0),ze.push(Jt.r,Jt.g,Jt.b)})});var oe=new Xe;return oe.setAttribute("position",new ce(Se,3)),oe.setAttribute("normal",new ce(Ne,3)),oe.setAttribute("uv",new ce(Ue,2)),ae[0][4]&&oe.setAttribute("color",new ce(ze,3)),oe}function lt(ae,Se,Ne,Ue,ze,Jt,oe,te){var Pe=[Se,Ne,Ue],hn=[Se,Ne,-Ue],dn=[ae,Ne,-Ue],Ce=[ae,Ne,Ue],Ze=[Jt,oe,te],_n=[Jt,oe,-te],$e=[ze,oe,-te],In=[ze,oe,te];return[[Pe,hn,_n,Ze],[hn,dn,$e,_n],[dn,Ce,In,$e],[Ce,Pe,Ze,In],[Ze,_n,$e,In]]}function pt(ae,Se,Ne,Ue,ze){var Jt=[[ae,6.3,ze*5.03],[Se,6.3,ze*5.03],[Ue,9.6,ze*4.13],[Ne,9.6,ze*4.13]];return ze>0?Jt:[Jt[1],Jt[0],Jt[3],Jt[2]]}var At=[];[1,-1].forEach(function(ae){At.push(pt(-9.7,-7.6,-6.2,-5.3,ae),pt(-2.3,-1.6,-2.1,-1.5,ae),pt(6.6,7.2,1.3,1.9,ae))});var zt=er([Q(),rt(lt(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(At))]),Ut=rt(lt(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),Wt=er([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(ae){return new Li(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(ae[0],2.3,ae[1]).toNonIndexed()}));function Xt(ae,Se,Ne,Ue,ze,Jt,oe){var te=[[ae,Se,ze],[ae,Se,Ue],[ae,Ne,Ue],[ae,Ne,ze],Jt];return oe>0?te:[te[1],te[0],te[3],te[2],Jt]}var qt=[Xt(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),Xt(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),Xt(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),Xt(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),Xt(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),Xt(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(ae){for(var Se=0;Se<3;Se++){var Ne=Se*Math.PI/3,Ue=1.35,ze=ae[1]*5.6,Jt=function(te){return[ae[0]+Ue*Math.cos(te),2.3+Ue*Math.sin(te),ze]},oe=[[ae[0],2.3,ze],Jt(Ne*2),Jt(Ne*2+Math.PI/3),Jt(Ne*2+2*Math.PI/3),"#aab0b5"];qt.push(ae[1]>0?oe:[oe[0],oe[3],oe[2],oe[1],oe[4]])}});var vt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],jt=new an(zt,ee("#ffffff",{roughness:.36,metalness:.22}),z.cars.length),xe=new an(Ut,ee("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),z.cars.length),Re=new an(Wt,ee("#1b1d20"),z.cars.length),Oe=new an(rt(qt),ee("#ffffff",{vertexColors:!0,roughness:.4}),z.cars.length),ke=new Ke,cn=new he;z.cars.forEach(function(ae,Se){ke.position.set(Z(ae[0]),k(ae[0],ae[1])+.4,ot(ae[1])),ke.rotation.set(0,-ae[2],0),ke.scale.set(.74,.8,.76);var Ne=Math.cos(ae[2]),Ue=Math.sin(ae[2]);ke.rotation.z=Math.atan2(k(ae[0]+Ne*8,ae[1]+Ue*8)-k(ae[0]-Ne*8,ae[1]-Ue*8),16),ke.rotation.order="YXZ",ke.updateMatrix(),jt.setMatrixAt(Se,ke.matrix),xe.setMatrixAt(Se,ke.matrix),Re.setMatrixAt(Se,ke.matrix),Oe.setMatrixAt(Se,ke.matrix),jt.setColorAt(Se,cn.set(vt[ae[3]]))}),[jt,xe,Re].forEach(function(ae){ae.castShadow=!0,M.add(ae)}),M.add(Oe)}function F(z,at){for(var Q=0,rt=0,lt=0,pt=0,At=z.length;pt<At;pt++){var zt=z[pt],Ut=z[(pt+1)%At],Wt=zt[0]*Ut[1]-Ut[0]*zt[1];Q+=Wt,rt+=(zt[0]+Ut[0])*Wt,lt+=(zt[1]+Ut[1])*Wt}return Math.abs(Q)<1e-6?(rt=z[0][0],lt=z[0][1]):(rt/=3*Q,lt/=3*Q),new nt(Z(rt),at,ot(lt))}function dt(z,at){(w[z]=w[z]||[]).push(at),L.push(at)}var Pt=0,wt=0;function Bt(){return{w:r.clientWidth,h:r.clientHeight}}function Yt(){var z=Bt();y.setSize(z.w,z.h,!1),v.aspect=z.w/z.h,bt(),et=!0}function bt(){var z=Bt();Pt>.5?v.setViewOffset(z.w+Pt,z.h,Pt,0,z.w,z.h):v.clearViewOffset(),v.updateProjectionMatrix()}var Et=Jn.degToRad(15.5),kt=.8,tt=new nt(Math.sin(kt)*Math.sin(Et),Math.cos(kt),Math.sin(kt)*Math.cos(Et)),Tt=-1400,yt=3560;function Vt(){var z=Bt(),at=z.w/z.h,Q=Math.tan(Jn.degToRad(v.fov/2)),rt=(yt-Tt)/2,lt=(rt+40)/(Q*at),pt=620/Q;return{target:new nt(Z((Tt+yt)/2),0,-40),dist:Math.min(O.maxDistance,Math.max(lt,pt))}}var Ot=new nt(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function Gt(){return m.matches?{target:new nt(Z(260),0,600-U),dist:p.matches?2900:2500,dir:Ot}:Vt()}function fe(){var z=Gt();le(z.target,z.dist,z.dir||tt)}function we(z){O.target.copy(z.target),v.position.copy(z.target).addScaledVector(z.dir||tt,z.dist),v.lookAt(z.target),O.update(),et=!0}var It=null;function le(z,at,Q){var rt=Q||v.position.clone().sub(O.target).normalize(),lt={t:O.target.clone(),p:v.position.clone()},pt={t:z.clone(),p:z.clone().addScaledVector(rt,at)};if(n){O.target.copy(pt.t),v.position.copy(pt.p),O.update(),et=!0;return}It={from:lt,to:pt,t0:performance.now(),dur:950}}function Ee(z){return z<.5?4*z*z*z:1-Math.pow(-2*z+2,3)/2}function Kt(){var z=O.target,at=Jn.clamp(z.x,Z(-1500),Z(4300)),Q=Jn.clamp(z.z,-900,1500);if(at!==z.x||Q!==z.z||z.y!==0){var rt=new nt(at-z.x,-z.y,Q-z.z);z.add(rt),v.position.add(rt)}}function Ge(z){var at=new Wn;return(w[z]||[]).forEach(function(Q){at.expandByObject(Q)}),at}var ln={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function di(z){var at=Ge(z);if(at.isEmpty()){if(D[z])var Q=ln[z];le(new nt(D[z].x,0,D[z].z),Q?340:520,Q&&new nt(Math.sin(Q[1])*Math.sin(Q[0]),Math.cos(Q[1]),Math.sin(Q[1])*Math.cos(Q[0])));return}var rt=at.getCenter(new nt);rt.y=0;var lt=at.getSize(new nt),pt=ln[z],At=Jn.clamp(Math.max(lt.x,lt.z)*2.4+(pt?220:260),pt?300:380,1500);le(rt,At,pt&&new nt(Math.sin(pt[1])*Math.sin(pt[0]),Math.cos(pt[1]),Math.sin(pt[1])*Math.cos(pt[0])))}function ir(z){var at=v.position.distanceTo(O.target)*z;le(O.target.clone(),Jn.clamp(at,O.minDistance,O.maxDistance))}var vs=1300,Cn=new nt,xs=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],Tr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],ni=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var z=[],at=-168;at<=168;at+=21)for(var Q=-120;Q<=120;Q+=20)z.push([at,Q]);ni=ni.concat(z.sort(function(rt,lt){return Math.hypot(rt[0],rt[1])-Math.hypot(lt[0],lt[1])}))})();function wr(z){var at=z.classList,Q=i.classList;return!at.contains("gp-pin--infra")||at.contains("is-active")||Q.contains("is-detail")||Q.contains("is-infra")}function Ea(z,at){var Q=at.getBoundingClientRect(),rt=[],lt=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(vt){var jt=vt.getBoundingClientRect();jt.width&&rt.push([jt.left-Q.left,jt.top-Q.top,jt.right-Q.left,jt.bottom-Q.top])});var pt=rt.length,At=z.filter(function(vt){return!vt.el.classList.contains("gp-pin--ext")&&!vt.el.classList.contains("is-active")&&wr(vt.el)});At.forEach(function(vt){vt.h=vt.el.offsetHeight});for(var zt=0,Ut=!0;zt<40&&Ut;zt++)Ut=!1,At.forEach(function(vt,jt){for(var xe=jt+1;xe<At.length;xe++){var Re=At[xe],Oe=Re.x-vt.x,ke=Re.y-vt.y,cn=Math.hypot(Oe,ke)||1,ae=Math.min(vt.h,Re.h)+1-cn;ae<=.4||(Oe*=ae/cn/2,ke*=ae/cn/2,vt.x-=Oe,vt.y-=ke,Re.x+=Oe,Re.y+=ke,vt.mv=Re.mv=1,Ut=!0)}});var Wt=z.filter(function(vt){return vt.el.classList.contains("is-active")&&!vt.el.classList.contains("gp-pin--ext")})[0];if(Wt){var Xt=Wt.el.offsetWidth/2,qt=Wt.el.offsetHeight/2;At.forEach(function(vt){var jt=vt.y-Wt.y;Math.abs(vt.x-Wt.x)<Xt+vt.h/2-3&&Math.abs(jt)<qt+vt.h/2&&(vt.y=Wt.y+(jt<0?-1:1)*(qt+vt.h/2+2),vt.mv=1)})}return At.forEach(function(vt){vt.mv&&(vt.el.style.transform="translate3d("+vt.x.toFixed(1)+"px,"+vt.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),z.forEach(function(vt){if(vt.el.classList.contains("gp-pin--ext")){lt.push(vt);return}if(wr(vt.el)){var jt=vt.el.offsetWidth,xe=vt.el.offsetHeight;rt.push([vt.x-jt/2,vt.y-xe/2,vt.x+jt/2,vt.y+xe/2])}}),lt.sort(function(vt,jt){return xs.indexOf(vt.el.getAttribute("data-gp-open"))-xs.indexOf(jt.el.getAttribute("data-gp-open"))}),lt.forEach(function(vt){var jt=vt.el;jt.classList.contains("is-collapsed")||(jt._w=jt.offsetWidth,jt._h=jt.offsetHeight);for(var xe=jt._w||120,Re=jt._h||36,Oe=0,ke=0,cn=!0,ae=0;ae<Tr.length&&cn;ae++){Oe=Tr[ae][0]*xe,ke=Tr[ae][1];var Se=[vt.x+Oe-xe/2-3,vt.y+ke-Re/2-3,vt.x+Oe+xe/2+3,vt.y+ke+Re/2+3];cn=Se[0]<0||Se[1]<0||Se[2]>Q.width||Se[3]>Q.height||rt.some(function(Ce){return Se[0]<Ce[2]&&Se[2]>Ce[0]&&Se[1]<Ce[3]&&Se[3]>Ce[1]})}var Ne=!1,Ue=jt.querySelector(".gp-pin__dir")?33:20;if(cn&&vt.alts){var ze=function(Ce,Ze,_n){return!(Ce[0]-Ze<0||Ce[1]-_n<0||Ce[0]+Ze>Q.width||Ce[1]+_n>Q.height||rt.some(function($e){return Ce[0]-Ze<$e[2]&&Ce[0]+Ze>$e[0]&&Ce[1]-_n<$e[3]&&Ce[1]+_n>$e[1]}))},Jt=vt.alts().sort(function(Ce,Ze){return Math.hypot(Ce[0]-vt.x,Ce[1]-vt.y)-Math.hypot(Ze[0]-vt.x,Ze[1]-vt.y)}),oe=Jt.filter(function(Ce){return ze(Ce,xe/2+3,Re/2+3)})[0];cn=!oe,oe=oe||Jt.filter(function(Ce){return ze(Ce,22,20)})[0],oe?(Oe=oe[0]-vt.x,ke=oe[1]-vt.y):Ne=!0}else if(cn){Oe=ke=0;var te=function(Ce,Ze,_n){var $e=[vt.x+Ce-Ue,vt.y+Ze-18,vt.x+Ce+Ue,vt.y+Ze+18];return $e[0]<0||$e[1]<0||$e[2]>Q.width||$e[3]>Q.height||rt.slice(0,_n).some(function(In){return $e[0]<In[2]&&$e[2]>In[0]&&$e[1]<In[3]&&$e[3]>In[1]})},Pe=ni.filter(function(Ce){return!te(Ce[0],Ce[1],rt.length)})[0];Pe?(Oe=Pe[0],ke=Pe[1]):Ne=te(0,0,pt)}if(jt.classList.toggle("is-off",Ne),!Ne){jt.classList.contains("is-collapsed")!==cn&&jt.classList.toggle("is-collapsed",cn),(Oe||ke)&&(jt.style.transform="translate3d("+(vt.x+Oe).toFixed(1)+"px,"+(vt.y+ke).toFixed(1)+"px,0) translate(-50%,-50%)");var hn=cn?Ue*2-2:xe,dn=cn?34:Re;rt.push([vt.x+Oe-hn/2,vt.y+ke-dn/2,vt.x+Oe+hn/2,vt.y+ke+dn/2])}}),rt}var Ar=new nt,ii=new nt;function ys(){var z=Jn.clamp(v.position.distanceTo(O.target)*.045,10,240);Math.abs(z-v.near)>v.near*.1&&(v.near=z,v.updateProjectionMatrix())}function Ta(){ys();var z=Bt(),at=v.position.distanceTo(O.target),Q=null,rt=[];D.b41&&(Ar.copy(D.b41).project(v),Q={x:(Ar.x*.5+.5)*z.w,y:(-Ar.y*.5+.5)*z.h}),i.classList.toggle("is-detail",at<vs),l.forEach(function(pt){var At=D[pt.getAttribute("data-gp-open")];if(At){Cn.copy(At).project(v);var zt=(Cn.x*.5+.5)*z.w,Ut=(-Cn.y*.5+.5)*z.h,Wt=Cn.z>1||zt<-40||zt>z.w+40||Ut<-40||Ut>z.h+40,Xt=pt.getAttribute("data-gp-open")==="sea"&&Y.seaAlt;Xt&&(Wt=Cn.z>1),pt.classList.toggle("is-off",Wt),Wt&&(pt.style.transform="translate3d(-400px,-400px,0)"),Wt||(pt.style.transform="translate3d("+zt.toFixed(1)+"px,"+Ut.toFixed(1)+"px,0) translate(-50%,-50%)",pt.classList.contains("is-dim")||rt.push({el:pt,x:zt,y:Ut,alts:Xt?function(){return Y.seaAlt.map(function(vt){return Cn.set(Z(vt[0]),vt[2],ot(vt[1])).project(v),[(Cn.x*.5+.5)*z.w,(-Cn.y*.5+.5)*z.h,Cn.z]}).filter(function(vt){return vt[2]<1})}:null}));var qt=Q&&!Wt&&Y.extdir&&Y.extdir[pt.getAttribute("data-gp-open")];qt&&(ii.copy(D.b41),ii.x+=qt[0]*400,ii.z+=qt[1]*400,ii.project(v),pt.style.setProperty("--rot",Math.atan2(-ii.y*.5*z.h-Q.y+.5*z.h,(ii.x*.5+.5)*z.w-Q.x).toFixed(3)+"rad"))}});var lt=Ea(rt,r)||[];W.forEach(function(pt){var At=$[pt.getAttribute("data-tag")];if(At){Cn.copy(At).project(v);var zt=(Cn.x*.5+.5)*z.w,Ut=(-Cn.y*.5+.5)*z.h,Wt=(pt._w=pt.offsetWidth||pt._w||120)/2+8,Xt=Cn.z>1||zt<Wt||zt>z.w-Wt||Ut<14||Ut>z.h-14||lt.some(function(qt){return zt-Wt<qt[2]&&zt+Wt>qt[0]&&Ut-9<qt[3]&&Ut+9>qt[1]});pt.classList.toggle("is-off",Xt),Xt||(pt.style.transform="translate3d("+zt.toFixed(1)+"px,"+Ut.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var Oi=new he("#25b1ce"),Fl=new he("#c9cdc8"),wa=new he(.36,.37,.36);function Bi(z){return f==="all"||(u[z]||"").split(" ").indexOf(f)>-1}function Ms(){Object.keys(w).forEach(function(z){var at=Bi(z),Q=z===S?.42:z===d?.26:0;w[z].forEach(function(rt){(Array.isArray(rt.material)?rt.material:[rt.material]).forEach(function(lt){rt.userData.flat?lt.color.copy(rt.userData.base).lerp(Oi,Q?Q+.25:0):lt.emissive.copy(Oi).multiplyScalar(Q*.1);var pt=lt.userData.c0=lt.userData.c0||lt.color.clone();if(!rt.userData.flat){if(lt.userData.tr){rt.visible=at;return}lt.color.copy(pt),at||(rt.userData.keep?lt.color.copy(Fl):(lt.color.multiplyScalar(.3),lt.emissive.add(wa)))}}),rt.castShadow=!rt.userData.flat&&!rt.userData.keep})}),l.forEach(function(z){z.classList.toggle("is-dim",!Bi(z.getAttribute("data-gp-open")))}),et=!0}var Aa=new dr,Ra=new Ct,Mi=null,B=null;function st(z){var at=y.domElement.getBoundingClientRect();Ra.set((z.clientX-at.left)/at.width*2-1,-((z.clientY-at.top)/at.height)*2+1),Aa.setFromCamera(Ra,v);for(var Q=Aa.intersectObjects(L,!1),rt=0;rt<Q.length;rt++){var lt=Q[rt].object.userData.id;if(lt&&Bi(lt))return lt}return null}y.domElement.addEventListener("pointerdown",function(z){Mi={x:z.clientX,y:z.clientY},It=null}),y.domElement.addEventListener("pointermove",function(z){z.pointerType!=="mouse"||z.buttons||(B=z)}),y.domElement.addEventListener("pointerleave",function(){B=null,_t(null)}),y.domElement.addEventListener("pointerup",function(z){if(!Mi||Math.hypot(z.clientX-Mi.x,z.clientY-Mi.y)>6){Mi=null;return}Mi=null;var at=st(z);at?g(at):p.matches||b()});function _t(z){z!==d&&(d&&ft(d,"is-hover",!1),d=z,z&&ft(z,"is-hover",!0),y.domElement.style.cursor=z?"pointer":"",Ms())}function ft(z,at,Q){c.concat(l).forEach(function(rt){var lt=rt.getAttribute("data-gp-obj")||rt.getAttribute("data-gp-open");lt===z&&rt.classList.toggle(at,Q)})}var mt;function Zt(){o.classList.add("is-visible"),clearTimeout(mt),mt=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(z){O.enableZoom=!!(z.ctrlKey||z.metaKey),O.enableZoom?It=null:Zt()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(z){(z.ctrlKey||z.metaKey)&&(z.preventDefault(),!(z.target===y.domElement||!z.isTrusted)&&(O.enableZoom=!0,It=null,y.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:z.deltaX,deltaY:z.deltaY,deltaMode:z.deltaMode,clientX:z.clientX,clientY:z.clientY,ctrlKey:z.ctrlKey,metaKey:z.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1}),r.addEventListener("touchstart",function(z){O.enableZoom=!0,z.touches.length===1&&Zt()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(z){var at=z.key,Q=v.position.distanceTo(O.target)*.12,rt=new nt().subVectors(O.target,v.position).setY(0).normalize(),lt=new nt(-rt.z,0,rt.x),pt=null;if(at==="ArrowUp")pt=rt.multiplyScalar(Q);else if(at==="ArrowDown")pt=rt.multiplyScalar(-Q);else if(at==="ArrowLeft")pt=lt.multiplyScalar(-Q);else if(at==="ArrowRight")pt=lt.multiplyScalar(Q);else if(at==="+"||at==="="){ir(.7),z.preventDefault();return}else if(at==="-"||at==="_"){ir(1.4),z.preventDefault();return}else if(at==="0"){fe(),z.preventDefault();return}pt&&(z.preventDefault(),le(O.target.clone().add(pt),v.position.distanceTo(O.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){ir(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){ir(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",fe);var ne=t("[data-gp-fullscreen]",i);ne&&document.fullscreenEnabled&&i.requestFullscreen&&(ne.hidden=!1,ne.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){ne.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function Ht(z){function at(lt,pt){var At=c.filter(function(Ut){return Ut.getAttribute("data-gp-obj")===lt})[0];if(At){S&&ft(S,"is-active",!1),S=lt,ft(lt,"is-active",!0);var zt=t("[data-gp-info]",At).cloneNode(!0);zt.hidden=!1,zt.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(zt),s.hidden=!1,s.scrollTop=0,z&&(wt=p.matches?0:s.offsetWidth+32,z.paint(),pt&&pt.fly&&z.flyTo(lt),setTimeout(z.paint,340)),pt&&pt.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+lt)}}function Q(){if(!S)return null;ft(S,"is-active",!1);var lt=S;return S=null,s.hidden=!0,wt=0,z&&(z.paint(),setTimeout(z.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),lt}g=at,b=Q,t("[data-gp-close]",s).addEventListener("click",function(){var lt=Q(),pt=lt&&t('.gp-obj[data-gp-obj="'+lt+'"] .gp-obj__btn');pt&&p.matches&&pt.focus({preventScroll:!0})}),document.addEventListener("keydown",function(lt){lt.key==="Escape"&&S&&!document.querySelector("dialog[open]")&&Q()}),l.forEach(function(lt){var pt=lt.getAttribute("data-gp-open");lt.addEventListener("click",function(){at(pt)}),lt.addEventListener("mouseenter",function(){z&&z.hover(pt)}),lt.addEventListener("mouseleave",function(){z&&z.hover(null)})}),c.forEach(function(lt){var pt=lt.getAttribute("data-gp-obj");t(".gp-obj__btn",lt).addEventListener("click",function(){at(pt,{fly:!0,focus:p.matches});var At=i.getBoundingClientRect().top;(At<0||At>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),lt.addEventListener("mouseenter",function(){z&&z.hover(pt)}),lt.addEventListener("mouseleave",function(){z&&z.hover(null)})}),h.forEach(function(lt){lt.addEventListener("click",function(){f=lt.getAttribute("data-gp-filter"),h.forEach(function(pt){var At=pt===lt;pt.classList.toggle("is-active",At),pt.setAttribute("aria-pressed",String(At))}),c.forEach(function(pt){pt.classList.toggle("is-dim",!Bi(pt.getAttribute("data-gp-obj")))}),S&&!Bi(S)&&Q(),z&&z.paint(),i.classList.toggle("is-infra",f==="infra"),z&&f==="infra"&&z.overview()})});var rt=decodeURIComponent(location.hash.slice(1));rt&&u.hasOwnProperty(rt)&&setTimeout(function(){at(rt,{fly:!0})},400)}var $t=!0;new IntersectionObserver(function(z){$t=z[0].isIntersecting,$t&&(et=!0)}).observe(i),new ResizeObserver(Yt).observe(r),O.addEventListener("change",function(){et=!0});var ie=new Ii,_e=new Wn,De=new nt,re=new nt,Ae=new nt;function sn(){var z=O.target,at=v.position.distanceTo(z),Q=at*Math.tan(Jn.degToRad(v.fov/2))*v.aspect;re.set(1,0,0).applyQuaternion(v.quaternion),(K.cityB||[]).forEach(function(rt){var lt=!1;if(at<1700&&z.z<rt.max[2]-60){_e.min.fromArray(rt.min),_e.max.fromArray(rt.max);for(var pt=-4;pt<=4&&!lt;pt++)if(Ae.copy(z).addScaledVector(re,pt*Q*.2),Ae.y=12,!_e.containsPoint(Ae)){ie.origin.copy(v.position),ie.direction.subVectors(Ae,v.position);var At=ie.direction.length();ie.direction.normalize(),lt=_e.containsPoint(v.position)||!!ie.intersectBox(_e,De)&&De.distanceTo(v.position)<At}}var zt=lt?0:1;Math.abs(rt.o-zt)<.01&&rt.o===zt||(rt.o=Math.abs(rt.o-zt)<.02||n?zt:rt.o+(zt-rt.o)*.2,rt.m.forEach(function(Ut){var Wt=rt.o<1;Ut.material.transparent!==Wt&&(Ut.material.transparent=Wt,Ut.material.needsUpdate=!0),Ut.material.opacity=rt.o,Ut.material.depthWrite=!Wt,Ut.visible=rt.o>0}),et=!0)})}function Ye(z){if(requestAnimationFrame(Ye),!!$t){if(It){var at=Math.min(1,(z-It.t0)/It.dur),Q=Ee(at);O.target.lerpVectors(It.from.t,It.to.t,Q),v.position.lerpVectors(It.from.p,It.to.p,Q),at>=1&&(It=null),et=!0}Math.abs(Pt-wt)>.5?(Pt+=(wt-Pt)*(n?1:.18),bt(),et=!0):Pt!==wt&&(Pt=wt,bt(),et=!0),O.update()&&(et=!0),Kt(),B&&(_t(st(B)),B=null),et&&(et=!1,sn(),y.render(M,v),Ta())}}fetch(i.getAttribute("data-gp-src")).then(function(z){return z.json()}).then(function(z){ht(z),Yt(),we(Gt()),Ms(),i.classList.add("is-ready"),Ht({paint:Ms,flyTo:di,hover:function(at){_t(at)},flyToPoint:function(at,Q,rt){le(new nt(at,0,Q),rt)},overview:function(){var at=Vt();le(at.target,at.dist,tt)}}),requestAnimationFrame(Ye)}).catch(function(){i.classList.add("is-nogl"),Ht(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
