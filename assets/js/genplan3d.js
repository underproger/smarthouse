/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jh=0,vc=1,Qh=2;var dr=1,tu=2,ns=3,$i=0,pn=1,Me=2,pr=0,is=1,xc=2,yc=3,Mc=4,eu=5;var mr=100,nu=101,iu=102,ru=103,su=104,au=200,ou=201,lu=202,cu=203,Sc=204,bc=205,hu=206,uu=207,fu=208,du=209,pu=210,mu=211,gu=212,_u=213,vu=214,Ka=0,$a=1,ja=2,Vr=3,Qa=4,to=5,eo=6,no=7,Lo=0,xu=1,yu=2,fi=0,Ec=1,wc=2,Tc=3,aa=4,Ac=5,Rc=6,Cc=7;var Ic=300,gr=301,rs=302,Do=303,No=304,Hr=1e3,Hn=1001,io=1002,on=1003,Mu=1004;var oa=1005;var En=1006,Uo=1007;var Ii=1008;var An=1009,Pc=1010,Lc=1011,ss=1012,Fo=1013,ii=1014,Zn=1015,ri=1016,Oo=1017,Bo=1018,_r=1020,Dc=35902,Nc=35899,Uc=1021,Fc=1022,si=1023,Ei=1026,Pi=1027,zo=1028,ko=1029,ji=1030,Go=1031;var Vo=1033,la=33776,ca=33777,ha=33778,ua=33779,Ho=35840,Wo=35841,Xo=35842,Yo=35843,Zo=36196,qo=37492,Jo=37496,Ko=37488,$o=37489,fa=37490,jo=37491,Qo=37808,tl=37809,el=37810,nl=37811,il=37812,rl=37813,sl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,_l=36284,da=36285,vl=36286;var Cs=2300,ro=2301,qa=2302,sc=2303,ac=2400,oc=2401,lc=2402;var Su=3200;var pa=0,bu=1,Li="",dn="srgb",Is="srgb-linear",Ps="linear",Oe="srgb";var Ja=7680;var Eu=519,wu=512,Tu=513,Au=514,Oc=515,Ru=516,Cu=517,Bc=518,zc=519,Iu=35044;var kc="300 es",Wn=2e3,Wr=2001;function $f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=Ls("canvas");return i.style.display="block",i}var vh={},Xr=null;function Gc(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function Lu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=Lu(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Lu(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Es(...i){let t=i.join(" ");t in vh||(vh[t]=!0,le(...i))}function Du(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Nu={[Ka]:Ka,[ja]:eo,[Qa]:Qa,[Vr]:to,[$a]:$a,[eo]:ja,[no]:no,[to]:Vr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,ws=Math.PI/180,Yr=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Vc(i,t){return(i%t+t)%t}function Qf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function td(i,t,e){return i!==t?(e-i)/(t-i):0}function Ts(i,t,e){return(1-e)*i+e*t}function ed(i,t,e,n){return Ts(i,t,1-Math.exp(-e*n))}function nd(i,t=1){return t-Math.abs(Vc(i,t*2)-t)}function id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ad(i,t){return i+Math.random()*(t-i)}function od(i){return i*(.5-Math.random())}function ld(i){i!==void 0&&(xh=i);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cd(i){return i*ws}function hd(i){return i*Yr}function ud(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dd(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),g=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),d=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*g,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*g,o*c);break;case"ZXZ":i.set(l*g,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*u,o*h,o*c);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zn={DEG2RAD:ws,RAD2DEG:Yr,generateUUID:vr,clamp:we,euclideanModulo:Vc,mapLinear:Qf,inverseLerp:td,lerp:Ts,damp:ed,pingpong:nd,smoothstep:id,smootherstep:rd,randInt:sd,randFloat:ad,randFloatSpread:od,seededRandom:ld,degToRad:cd,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:fd,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:dd,normalize:Fu,denormalize:Uu},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],g=n[r+3],m=s[a+0],u=s[a+1],d=s[a+2],M=s[a+3];if(g!==M||l!==m||c!==u||h!==d){let p=l*m+c*u+h*d+g*M;p<0&&(m=-m,u=-u,d=-d,M=-M,p=-p);let f=1-o;if(p<.9995){let E=Math.acos(p),S=Math.sin(E);f=Math.sin(f*E)/S,o=Math.sin(o*E)/S,l=l*f+m*o,c=c*f+u*o,h=h*f+d*o,g=g*f+M*o}else{l=l*f+m*o,c=c*f+u*o,h=h*f+d*o,g=g*f+M*o;let E=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=E,c*=E,h*=E,g*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],g=s[a],m=s[a+1],u=s[a+2],d=s[a+3];return t[e]=o*d+h*g+l*u-c*m,t[e+1]=l*d+h*m+c*g-o*u,t[e+2]=c*d+h*u+o*m-l*g,t[e+3]=h*d-o*g-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),g=o(s/2),m=l(n/2),u=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=m*h*g+c*u*d,this._y=c*u*g-m*h*d,this._z=c*h*d+m*u*g,this._w=c*h*g-m*u*d;break;case"YXZ":this._x=m*h*g+c*u*d,this._y=c*u*g-m*h*d,this._z=c*h*d-m*u*g,this._w=c*h*g+m*u*d;break;case"ZXY":this._x=m*h*g-c*u*d,this._y=c*u*g+m*h*d,this._z=c*h*d+m*u*g,this._w=c*h*g-m*u*d;break;case"ZYX":this._x=m*h*g-c*u*d,this._y=c*u*g+m*h*d,this._z=c*h*d-m*u*g,this._w=c*h*g+m*u*d;break;case"YZX":this._x=m*h*g+c*u*d,this._y=c*u*g+m*h*d,this._z=c*h*d-m*u*g,this._w=c*h*g-m*u*d;break;case"XZY":this._x=m*h*g-c*u*d,this._y=c*u*g-m*h*d,this._z=c*h*d+m*u*g,this._w=c*h*g+m*u*d;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],m=n+o+g;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>g){let u=2*Math.sqrt(1+n-o-g);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>g){let u=2*Math.sqrt(1+o-n-g);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+g-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),g=2*(s*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-s*g,this.z=r+l*g+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new Y,yh=new Nn,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],m=n[2],u=n[5],d=n[8],M=r[0],p=r[3],f=r[6],E=r[1],S=r[4],x=r[7],v=r[2],b=r[5],_=r[8];return s[0]=a*M+o*E+l*v,s[3]=a*p+o*S+l*b,s[6]=a*f+o*x+l*_,s[1]=c*M+h*E+g*v,s[4]=c*p+h*S+g*b,s[7]=c*f+h*x+g*_,s[2]=m*M+u*E+d*v,s[5]=m*p+u*S+d*b,s[8]=m*f+u*x+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,m=o*l-h*s,u=c*s-a*l,d=e*g+n*m+r*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=g*M,t[1]=(r*c-h*n)*M,t[2]=(o*n-r*a)*M,t[3]=m*M,t[4]=(h*e-r*l)*M,t[5]=(r*s-o*e)*M,t[6]=u*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new me,Mh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Oe&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Ps:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:Ps,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var Ce=pd();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ar===void 0&&(Ar=Ls("canvas")),Ar.width=t.width,Ar.height=t.height;let r=Ar.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bl(r[a].image)):s.push(Bl(r[a]))}else s=Bl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var gd=0,zl=new Y,wn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,r=Hn,s=En,a=Ii,o=si,l=An,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=vr(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Ic;wn.DEFAULT_ANISOTROPY=1;var Xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],g=l[8],m=l[1],u=l[5],d=l[9],M=l[2],p=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(g-M)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(g+M)<.1&&Math.abs(d+p)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(u+1)/2,v=(f+1)/2,b=(h+m)/4,_=(g+M)/4,y=(d+p)/4;return S>x&&S>v?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=b/n,s=_/n):x>v?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=b/r,s=y/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=_/s,r=y/s),this.set(n,r,s,e),this}let E=Math.sqrt((p-d)*(p-d)+(g-M)*(g-M)+(m-h)*(m-h));return Math.abs(E)<.001&&(E=1),this.x=(p-d)/E,this.y=(g-M)/E,this.z=(m-h)/E,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new wn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,g,m,u,d,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,g,m,u,d,M,p)}set(t,e,n,r,s,a,o,l,c,h,g,m,u,d,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=g,f[14]=m,f[3]=u,f[7]=d,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Rr.setFromMatrixColumn(t,0).length(),s=1/Rr.setFromMatrixColumn(t,1).length(),a=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*g,d=o*h,M=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=u+d*c,e[5]=m-M*c,e[9]=-o*l,e[2]=M-m*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*g,d=c*h,M=c*g;e[0]=m+M*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=M+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*g,d=c*h,M=c*g;e[0]=m-M*o,e[4]=-a*g,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=M-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*g,d=o*h,M=o*g;e[0]=l*h,e[4]=d*c-u,e[8]=m*c+M,e[1]=l*g,e[5]=M*c+m,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,d=o*l,M=o*c;e[0]=l*h,e[4]=M-m*g,e[8]=d*g+u,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*g+d,e[10]=m-M*g}else if(t.order==="XZY"){let m=a*l,u=a*c,d=o*l,M=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=m*g+M,e[5]=a*h,e[9]=u*g-d,e[2]=d*g-u,e[6]=o*h,e[10]=M*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,vd)}lookAt(t,e,n){let r=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Oi.crossVectors(n,Pn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Oi.crossVectors(n,Pn)),Oi.normalize(),wa.crossVectors(Pn,Oi),r[0]=Oi.x,r[4]=wa.x,r[8]=Pn.x,r[1]=Oi.y,r[5]=wa.y,r[9]=Pn.y,r[2]=Oi.z,r[6]=wa.z,r[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],m=n[9],u=n[13],d=n[2],M=n[6],p=n[10],f=n[14],E=n[3],S=n[7],x=n[11],v=n[15],b=r[0],_=r[4],y=r[8],P=r[12],w=r[1],T=r[5],A=r[9],G=r[13],L=r[2],C=r[6],U=r[10],F=r[14],D=r[3],z=r[7],O=r[11],k=r[15];return s[0]=a*b+o*w+l*L+c*D,s[4]=a*_+o*T+l*C+c*z,s[8]=a*y+o*A+l*U+c*O,s[12]=a*P+o*G+l*F+c*k,s[1]=h*b+g*w+m*L+u*D,s[5]=h*_+g*T+m*C+u*z,s[9]=h*y+g*A+m*U+u*O,s[13]=h*P+g*G+m*F+u*k,s[2]=d*b+M*w+p*L+f*D,s[6]=d*_+M*T+p*C+f*z,s[10]=d*y+M*A+p*U+f*O,s[14]=d*P+M*G+p*F+f*k,s[3]=E*b+S*w+x*L+v*D,s[7]=E*_+S*T+x*C+v*z,s[11]=E*y+S*A+x*U+v*O,s[15]=E*P+S*G+x*F+v*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],m=t[10],u=t[14],d=t[3],M=t[7],p=t[11],f=t[15],E=l*u-c*m,S=o*u-c*g,x=o*m-l*g,v=a*u-c*h,b=a*m-l*h,_=a*g-o*h;return e*(M*E-p*S+f*x)-n*(d*E-p*v+f*b)+r*(d*S-M*v+f*_)-s*(d*x-M*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],m=t[10],u=t[11],d=t[12],M=t[13],p=t[14],f=t[15],E=e*o-n*a,S=e*l-r*a,x=e*c-s*a,v=n*l-r*o,b=n*c-s*o,_=r*c-s*l,y=h*M-g*d,P=h*p-m*d,w=h*f-u*d,T=g*p-m*M,A=g*f-u*M,G=m*f-u*p,L=E*G-S*A+x*T+v*w-b*P+_*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/L;return t[0]=(o*G-l*A+c*T)*C,t[1]=(r*A-n*G-s*T)*C,t[2]=(M*_-p*b+f*v)*C,t[3]=(m*b-g*_-u*v)*C,t[4]=(l*w-a*G-c*P)*C,t[5]=(e*G-r*w+s*P)*C,t[6]=(p*x-d*_-f*S)*C,t[7]=(h*_-m*x+u*S)*C,t[8]=(a*A-o*w+c*y)*C,t[9]=(n*w-e*A-s*y)*C,t[10]=(d*b-M*x+f*E)*C,t[11]=(g*x-h*b-u*E)*C,t[12]=(o*P-a*T-l*y)*C,t[13]=(e*T-n*P+r*y)*C,t[14]=(M*S-d*v-p*E)*C,t[15]=(h*v-g*S+m*E)*C,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,g=o+o,m=s*c,u=s*h,d=s*g,M=a*h,p=a*g,f=o*g,E=l*c,S=l*h,x=l*g,v=n.x,b=n.y,_=n.z;return r[0]=(1-(M+f))*v,r[1]=(u+x)*v,r[2]=(d-S)*v,r[3]=0,r[4]=(u-x)*b,r[5]=(1-(m+f))*b,r[6]=(p+E)*b,r[7]=0,r[8]=(d+S)*_,r[9]=(p-E)*_,r[10]=(1-(m+M))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Rr.set(r[0],r[1],r[2]).length(),o=Rr.set(r[4],r[5],r[6]).length(),l=Rr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,g=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=g,jn.elements[9]*=g,jn.elements[10]*=g,e.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=Wn,l=!1){let c=this.elements,h=2*s/(e-t),g=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),d,M;if(l)d=s/(a-s),M=a*s/(a-s);else if(o===Wn)d=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Wr)d=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=g,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),d,M;if(l)d=1/(a-s),M=a/(a-s);else if(o===Wn)d=-2/(a-s),M=-(a+s)/(a-s);else if(o===Wr)d=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=g,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rr=new Y,jn=new Be,_d=new Y(0,0,0),vd=new Y(1,1,1),Oi=new Y,wa=new Y,Pn=new Y,bh=new Be,Eh=new Nn,hi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],g=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,wh=new Y,Cr=new Nn,vi=new Be,Ta=new Y,_s=new Y,yd=new Y,Md=new Nn,Th=new Y(1,0,0),Ah=new Y(0,1,0),Rh=new Y(0,0,1),Ch={type:"added"},Sd={type:"removed"},Ir={type:"childadded",child:null},kl={type:"childremoved",child:null},ke=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new hi,n=new Nn,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new me}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(_s,Ta,this.up):vi.lookAt(Ta,_s,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(vi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];s(t.shapes,g)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),m=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new Y(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cr=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(c,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],m=h.position.distanceTo(g.position),u=.02,d=.005;c.inputState.pinching&&m>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ce.workingColorSpace){if(t=Vc(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Gl(a,s,t+1/3),this.g=Gl(a,s,t),this.b=Gl(a,s,t-1/3)}return Ce.colorSpaceToWorking(this,r),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Ce.workingToColorSpace(vn.copy(this),t),Math.round(we(vn.r*255,0,255))*65536+Math.round(we(vn.g*255,0,255))*256+Math.round(we(vn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(vn.copy(this),e);let n=vn.r,r=vn.g,s=vn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(r-s)/g+(r<s?6:0);break;case r:l=(s-n)/g+2;break;case s:l=(n-r)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=dn){Ce.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,r=vn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(Aa);let n=Ts(Bi.h,Aa.h,e),r=Ts(Bi.s,Aa.s,e),s=Ts(Bi.l,Aa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Qt;Qt.NAMES=Ou;var Ns=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new Y,xi=new Y,Vl=new Y,yi=new Y,Pr=new Y,Lr=new Y,Ih=new Y,Hl=new Y,Wl=new Y,Xl=new Y,Yl=new Xe,Zl=new Xe,ql=new Xe,Vi=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Qn.subVectors(t,e),r.cross(Qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Qn.subVectors(r,e),xi.subVectors(n,e),Vl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(xi),l=Qn.dot(Vl),c=xi.dot(xi),h=xi.dot(Vl),g=a*c-o*o;if(g===0)return s.set(0,0,0),null;let m=1/g,u=(c*l-o*h)*m,d=(a*h-o*l)*m;return s.set(1-u-d,d,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Yl.setScalar(0),Zl.setScalar(0),ql.setScalar(0),Yl.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Yl,s.x),a.addScaledVector(Zl,s.y),a.addScaledVector(ql,s.z),a}static isFrontFacing(t,e,n,r){return Qn.subVectors(n,e),xi.subVectors(t,e),Qn.cross(xi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Qn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Pr.subVectors(r,n),Lr.subVectors(s,n),Hl.subVectors(t,n);let l=Pr.dot(Hl),c=Lr.dot(Hl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,r);let h=Pr.dot(Wl),g=Lr.dot(Wl);if(h>=0&&g<=h)return e.copy(r);let m=l*g-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pr,a);Xl.subVectors(t,s);let u=Pr.dot(Xl),d=Lr.dot(Xl);if(d>=0&&u<=d)return e.copy(s);let M=u*c-l*d;if(M<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Lr,o);let p=h*d-u*g;if(p<=0&&g-h>=0&&u-d>=0)return Ih.subVectors(s,r),o=(g-h)/(g-h+(u-d)),e.copy(r).addScaledVector(Ih,o);let f=1/(p+M+m);return a=M*f,o=m*f,e.copy(n).addScaledVector(Pr,a).addScaledVector(Lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(s,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Ca.subVectors(this.max,vs),Dr.subVectors(t.a,vs),Nr.subVectors(t.b,vs),Ur.subVectors(t.c,vs),zi.subVectors(Nr,Dr),ki.subVectors(Ur,Nr),sr.subVectors(Dr,Ur);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-sr.z,sr.y,zi.z,0,-zi.x,ki.z,0,-ki.x,sr.z,0,-sr.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-sr.y,sr.x,0];return!Jl(e,Dr,Nr,Ur,Ca)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Dr,Nr,Ur,Ca))?!1:(Ia.crossVectors(zi,ki),e=[Ia.x,Ia.y,Ia.z],Jl(e,Dr,Nr,Ur,Ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ti=new Y,Ra=new Fn,Dr=new Y,Nr=new Y,Ur=new Y,zi=new Y,ki=new Y,sr=new Y,vs=new Y,Ca=new Y,Ia=new Y,ar=new Y;function Jl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ar.fromArray(i,s);let o=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var je=new Y,Pa=new Tt,Ed=0,Dn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var Us=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=new Fn,xs=new Y,Kl=new Y,Hi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);let e=xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(xs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(Kl)),this.expandByPoint(xs.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,Vn=new Be,$l=new ke,Fr=new Y,Ln=new Fn,ys=new Fn,an=new Y,Ve=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?Fs:Us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Ln.min,ys.min),Ln.expandByPoint(an),an.addVectors(Ln.max,ys.max),Ln.expandByPoint(an)):(Ln.expandByPoint(ys.min),Ln.expandByPoint(ys.max))}Ln.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)an.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(an));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(t,c),an.add(Fr)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new Y,l[P]=new Y;let h=new Y,g=new Y,m=new Y,u=new Tt,d=new Tt,M=new Tt,p=new Y,f=new Y;function E(P,w,T){c[P]=c[w]=c[T]=1,h.fromBufferAttribute(n,P),g.fromBufferAttribute(n,w),m.fromBufferAttribute(n,T),u.fromBufferAttribute(s,P),d.fromBufferAttribute(s,w),M.fromBufferAttribute(s,T),g.sub(h),m.sub(h),d.sub(u),M.sub(u);let A=1/(d.x*M.y-M.x*d.y);isFinite(A)&&(p.copy(g).multiplyScalar(M.y).addScaledVector(m,-d.y).multiplyScalar(A),f.copy(m).multiplyScalar(d.x).addScaledVector(g,-M.x).multiplyScalar(A),o[P].add(p),o[w].add(p),o[T].add(p),l[P].add(f),l[w].add(f),l[T].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,w=S.length;P<w;++P){let T=S[P],A=T.start,G=T.count;for(let L=A,C=A+G;L<C;L+=3)E(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let x=new Y,v=new Y,b=new Y,_=new Y;function y(P){b.fromBufferAttribute(r,P),_.copy(b);let w=o[P];x.copy(w),x.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(_,w);let A=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,A)}for(let P=0,w=n.count;P<w;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,g=new Y;if(t)for(let m=0,u=t.count;m<u;m+=3){let d=t.getX(m+0),M=t.getX(m+1),p=t.getX(m+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,s),g.subVectors(r,s),h.cross(g),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),g.subVectors(r,s),h.cross(g),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,m=new c.constructor(l.length*h),u=0,d=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*h;for(let f=0;f<h;f++)m[d++]=c[u++]}return new Dn(m,h,g)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,g=c.length;h<g;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,m=c.length;g<m;g++){let u=c[g];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],g=s[c];for(let m=0,u=g.length;m<u;m++)h.push(g[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jl=new Y,Ad=new Y,Rd=new me,bn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=jl.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(jl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),r=this.coplanarPoint(jl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cd=0,wi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=is,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new Y,Ql=new Y,La=new Y,Da=new Y,Ti=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ql.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(Ql);let s=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-a*a),g,m,u,d;if(h>0)if(g=a*l-o,m=a*o-l,d=s*h,g>=0)if(m>=-d)if(m<=d){let M=1/h;g*=M,m*=M,u=g*(g+a*m+2*o)+m*(a*g+m+2*l)+c}else m=s,g=Math.max(0,-(a*m+o)),u=-g*g+m*(m+2*l)+c;else m=-s,g=Math.max(0,-(a*m+o)),u=-g*g+m*(m+2*l)+c;else m<=-d?(g=Math.max(0,-(-a*s+o)),m=g>0?-s:Math.min(Math.max(-s,-l),s),u=-g*g+m*(m+2*l)+c):m<=d?(g=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(g=Math.max(0,-(a*s+o)),m=g>0?s:Math.min(Math.max(-s,-l),s),u=-g*g+m*(m+2*l)+c);else m=a>0?-s:s,g=Math.max(0,-(a*m+o)),u=-g*g+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Ql).addScaledVector(La,m),u}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(t.min.z-m.z)*g,l=(t.max.z-m.z)*g):(o=(t.max.z-m.z)*g,l=(t.min.z-m.z)*g),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,m=t.y-a.y,u=t.z-a.z,d=e.x-a.x,M=e.y-a.y,p=e.z-a.z,f=n.x-a.x,E=n.y-a.y,S=n.z-a.z,x=Math.abs(l),v=Math.abs(c),b=Math.abs(h),_,y,P,w,T,A,G,L,C,U,F,D;if(x>=v&&x>=b?(P=l,A=g,C=d,D=f,l>=0?(_=c,y=h,w=m,T=u,G=M,L=p,U=E,F=S):(_=h,y=c,w=u,T=m,G=p,L=M,U=S,F=E)):v>=b?(P=c,A=m,C=M,D=E,c>=0?(_=h,y=l,w=u,T=g,G=p,L=d,U=S,F=f):(_=l,y=h,w=g,T=u,G=d,L=p,U=f,F=S)):(P=h,A=u,C=p,D=S,h>=0?(_=l,y=c,w=g,T=m,G=d,L=M,U=f,F=E):(_=c,y=l,w=m,T=g,G=M,L=d,U=E,F=f)),P===0)return null;let z=_/P,O=y/P,k=1/P,q=w-z*A,st=T-O*A,H=G-z*C,j=L-O*C,tt=U-z*D,$=F-O*D,X=tt*j-$*H,gt=q*$-st*tt,Gt=H*st-j*q;if(r){if(X<0||gt<0||Gt<0)return null}else if((X<0||gt<0||Gt<0)&&(X>0||gt>0||Gt>0))return null;let vt=X+gt+Gt;if(vt===0)return null;let zt=k*(X*A+gt*C+Gt*D);return(vt>0?zt<0:zt>0)?null:this.at(zt/vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lo=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ph=new Be,or=new Ti,Na=new Hi,Lh=new Y,Ua=new Y,Fa=new Y,Oa=new Y,tc=new Y,Ba=new Y,Dh=new Y,za=new Y,be=class extends ke{constructor(t=new Ve,e=new lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],g=s[l];h!==0&&(tc.fromBufferAttribute(g,t),a?Ba.addScaledVector(tc,h):Ba.addScaledVector(tc.sub(e),h))}e.add(Ba)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),or.copy(t.ray).recast(t.near),!(Na.containsPoint(or.origin)===!1&&(or.intersectSphere(Na,Lh)===null||or.origin.distanceToSquared(Lh)>(t.far-t.near)**2))&&(Ph.copy(s).invert(),or.copy(t.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,g=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=m.length;d<M;d++){let p=m[d],f=a[p.materialIndex],E=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=E,v=S;x<v;x+=3){let b=o.getX(x),_=o.getX(x+1),y=o.getX(x+2);r=ka(this,f,t,n,c,h,g,b,_,y),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let p=d,f=M;p<f;p+=3){let E=o.getX(p),S=o.getX(p+1),x=o.getX(p+2);r=ka(this,a,t,n,c,h,g,E,S,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,M=m.length;d<M;d++){let p=m[d],f=a[p.materialIndex],E=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=E,v=S;x<v;x+=3){let b=x,_=x+1,y=x+2;r=ka(this,f,t,n,c,h,g,b,_,y),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let p=d,f=M;p<f;p+=3){let E=p,S=p+1,x=p+2;r=ka(this,a,t,n,c,h,g,E,S,x),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function Id(i,t,e,n,r,s,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===$i,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Ua),i.getVertexPosition(l,Fa),i.getVertexPosition(c,Oa);let h=Id(i,t,e,n,Ua,Fa,Oa,Dh);if(h){let g=new Y;Vi.getBarycoord(Dh,Ua,Fa,Oa,g),r&&(h.uv=Vi.getInterpolatedAttribute(r,o,l,c,g,new Tt)),s&&(h.uv1=Vi.getInterpolatedAttribute(s,o,l,c,g,new Tt)),a&&(h.normal=Vi.getInterpolatedAttribute(a,o,l,c,g,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new Y,materialIndex:0};Vi.getNormal(Ua,Fa,Oa,m.normal),h.face=m,h.barycoord=g}return h}var Os=class extends wn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=on,h=on,g,m){super(null,a,o,l,c,h,r,s,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Dn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Or=new Be,Nh=new Be,Ga=[],Uh=new Fn,Pd=new Be,Ms=new be,Ss=new Hi,Qe=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Uh.copy(t.boundingBox).applyMatrix4(Or),this.boundingBox.union(Uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Or),Ss.copy(t.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),Nh.multiplyMatrices(n,Or),Ms.matrixWorld=Nh,Ms.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=s,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(r*this.count),r,this.count,zo,Zn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Hi,Ld=new Tt(.5,.5),Va=new Y,Wi=class{constructor(t=new bn,e=new bn,n=new bn,r=new bn,s=new bn,a=new bn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],g=s[5],m=s[6],u=s[7],d=s[8],M=s[9],p=s[10],f=s[11],E=s[12],S=s[13],x=s[14],v=s[15];if(r[0].setComponents(c-a,u-h,f-d,v-E).normalize(),r[1].setComponents(c+a,u+h,f+d,v+E).normalize(),r[2].setComponents(c+o,u+g,f+M,v+S).normalize(),r[3].setComponents(c-o,u-g,f-M,v-S).normalize(),n)r[4].setComponents(l,m,p,x).normalize(),r[5].setComponents(c-l,u-m,f-p,v-x).normalize();else if(r[4].setComponents(c-l,u-m,f-p,v-x).normalize(),e===Wn)r[5].setComponents(c+l,u+m,f+p,v+x).normalize();else if(e===Wr)r[5].setComponents(l,m,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Ld.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Va.x=r.normal.x>0?t.max.x:t.min.x,Va.y=r.normal.y>0?t.max.y:t.min.y,Va.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fh=new Be,co=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Fh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Wi),n[r].setFromProjectionMatrix(Fh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Wi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bs=class extends wn{constructor(t=[],e=gr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zs=class extends wn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends wn{constructor(t,e,n=ii,r,s,a,o=on,l=on,c,h=Ei,g=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ks=class extends Ai{constructor(t,e=ii,n=gr,r,s,a=on,o=on,l,c=Ei){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gs=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class i extends Ve{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],g=[],m=0,u=0;d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,r,a,2),d("x","z","y",1,-1,t,n,-e,r,a,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(g,2));function d(M,p,f,E,S,x,v,b,_,y,P){let w=x/_,T=v/y,A=x/2,G=v/2,L=b/2,C=_+1,U=y+1,F=0,D=0,z=new Y;for(let O=0;O<U;O++){let k=O*T-G;for(let q=0;q<C;q++){let st=q*w-A;z[M]=st*E,z[p]=k*S,z[f]=L,c.push(z.x,z.y,z.z),z[M]=0,z[p]=0,z[f]=b>0?1:-1,h.push(z.x,z.y,z.z),g.push(q/_),g.push(1-O/y),F+=1}}for(let O=0;O<y;O++)for(let k=0;k<_;k++){let q=m+k+C*O,st=m+k+C*(O+1),H=m+(k+1)+C*(O+1),j=m+(k+1)+C*O;l.push(q,st,j),l.push(st,H,j),D+=6}o.addGroup(u,D,P),u+=D,m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ri=class i extends Ve{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],g=[],m=[],u=[],d=0,M=[],p=n/2,f=0;E(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(u,2));function E(){let x=new Y,v=new Y,b=0,_=(e-t)/n;for(let y=0;y<=s;y++){let P=[],w=y/s,T=w*(e-t)+t;for(let A=0;A<=r;A++){let G=A/r,L=G*l+o,C=Math.sin(L),U=Math.cos(L);v.x=T*C,v.y=-w*n+p,v.z=T*U,g.push(v.x,v.y,v.z),x.set(C,_,U).normalize(),m.push(x.x,x.y,x.z),u.push(G,1-w),P.push(d++)}M.push(P)}for(let y=0;y<r;y++)for(let P=0;P<s;P++){let w=M[P][y],T=M[P+1][y],A=M[P+1][y+1],G=M[P][y+1];(t>0||P!==0)&&(h.push(w,T,G),b+=3),(e>0||P!==s-1)&&(h.push(T,A,G),b+=3)}c.addGroup(f,b,0),f+=b}function S(x){let v=d,b=new Tt,_=new Y,y=0,P=x===!0?t:e,w=x===!0?1:-1;for(let A=1;A<=r;A++)g.push(0,p*w,0),m.push(0,w,0),u.push(.5,.5),d++;let T=d;for(let A=0;A<=r;A++){let L=A/r*l+o,C=Math.cos(L),U=Math.sin(L);_.x=P*U,_.y=p*w,_.z=P*C,g.push(_.x,_.y,_.z),m.push(0,w,0),b.x=C*.5+.5,b.y=U*.5*w+.5,u.push(b.x,b.y),d++}for(let A=0;A<r;A++){let G=v+A,L=T+A;x===!0?h.push(L,L+1,G):h.push(L+1,L,G),y+=3}c.addGroup(f,y,x===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class i extends Ri{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class i extends Ve{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let S=new Y,x=new Y,v=new Y;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],x),u(e[b+2],v),l(S,x,v,E)}function l(E,S,x,v){let b=v+1,_=[];for(let y=0;y<=b;y++){_[y]=[];let P=E.clone().lerp(x,y/b),w=S.clone().lerp(x,y/b),T=b-y;for(let A=0;A<=T;A++)A===0&&y===b?_[y][A]=P:_[y][A]=P.clone().lerp(w,A/T)}for(let y=0;y<b;y++)for(let P=0;P<2*(b-y)-1;P++){let w=Math.floor(P/2);P%2===0?(m(_[y][w+1]),m(_[y+1][w]),m(_[y][w])):(m(_[y][w+1]),m(_[y+1][w+1]),m(_[y+1][w]))}}function c(E){let S=new Y;for(let x=0;x<s.length;x+=3)S.x=s[x+0],S.y=s[x+1],S.z=s[x+2],S.normalize().multiplyScalar(E),s[x+0]=S.x,s[x+1]=S.y,s[x+2]=S.z}function h(){let E=new Y;for(let S=0;S<s.length;S+=3){E.x=s[S+0],E.y=s[S+1],E.z=s[S+2];let x=p(E)/2/Math.PI+.5,v=f(E)/Math.PI+.5;a.push(x,1-v)}d(),g()}function g(){for(let E=0;E<a.length;E+=6){let S=a[E+0],x=a[E+2],v=a[E+4],b=Math.max(S,x,v),_=Math.min(S,x,v);b>.9&&_<.1&&(S<.2&&(a[E+0]+=1),x<.2&&(a[E+2]+=1),v<.2&&(a[E+4]+=1))}}function m(E){s.push(E.x,E.y,E.z)}function u(E,S){let x=E*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function d(){let E=new Y,S=new Y,x=new Y,v=new Y,b=new Tt,_=new Tt,y=new Tt;for(let P=0,w=0;P<s.length;P+=9,w+=6){E.set(s[P+0],s[P+1],s[P+2]),S.set(s[P+3],s[P+4],s[P+5]),x.set(s[P+6],s[P+7],s[P+8]),b.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),v.copy(E).add(S).add(x).divideScalar(3);let T=p(v);M(b,w+0,E,T),M(_,w+2,S,T),M(y,w+4,x,T)}}function M(E,S,x,v){v<0&&E.x===1&&(a[S]=E.x-1),x.x===0&&x.z===0&&(a[S]=v/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Tt:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,r=[],s=[],a=[],o=new Y,l=new Be;for(let u=0;u<=t;u++){let d=u/t;r[u]=this.getTangentAt(d,new Y)}s[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),g=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(we(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(we(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],u*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends On{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*g+this.aX,c=m*g+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uo=class extends $r{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,g){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+g)+(l-o)/g;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Oh=new Y,Bh=new Y,ec=new Xc,nc=new Xc,ic=new Xc,fo=class extends On{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new Y){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Bh.subVectors(r[0],r[1]).add(r[0]),c=Bh);let g=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Oh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(g),u),M=Math.pow(g.distanceToSquared(m),u),p=Math.pow(m.distanceToSquared(h),u);M<1e-4&&(M=1),d<1e-4&&(d=M),p<1e-4&&(p=M),ec.initNonuniformCatmullRom(c.x,g.x,m.x,h.x,d,M,p),nc.initNonuniformCatmullRom(c.y,g.y,m.y,h.y,d,M,p),ic.initNonuniformCatmullRom(c.z,g.z,m.z,h.z,d,M,p)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,g.x,m.x,h.x,this.tension),nc.initCatmullRom(c.y,g.y,m.y,h.y,this.tension),ic.initCatmullRom(c.z,g.z,m.z,h.z,this.tension));return n.set(ec.calc(l),nc.calc(l),ic.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Y().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zh(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Dd(i,t){let e=1-i;return e*e*t}function Nd(i,t){return 2*(1-i)*i*t}function Ud(i,t){return i*i*t}function As(i,t,e,n){return Dd(i,t)+Nd(i,e)+Ud(i,n)}function Fd(i,t){let e=1-i;return e*e*e*t}function Od(i,t){let e=1-i;return 3*e*e*i*t}function Bd(i,t){return 3*(1-i)*i*i*t}function zd(i,t){return i*i*i*t}function Rs(i,t,e,n,r){return Fd(i,t)+Od(i,e)+Bd(i,n)+zd(i,r)}var Vs=class extends On{constructor(t=new Tt,e=new Tt,n=new Tt,r=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Tt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Rs(t,r.x,s.x,a.x,o.x),Rs(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends On{constructor(t=new Y,e=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Y){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Rs(t,r.x,s.x,a.x,o.x),Rs(t,r.y,s.y,a.y,o.y),Rs(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hs=class extends On{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends On{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ws=class extends On{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(As(t,r.x,s.x,a.x),As(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends On{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(As(t,r.x,s.x,a.x),As(t,r.y,s.y,a.y),As(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xs=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(zh(o,l.x,c.x,h.x,g.x),zh(o,l.y,c.y,h.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Tt().fromArray(r))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:fo,CubicBezierCurve:Vs,CubicBezierCurve3:po,EllipseCurve:$r,LineCurve:Hs,LineCurve3:mo,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:go,SplineCurve:Xs}),_o=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new cc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ci=class extends _o{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hs(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Ws(this.currentPoint.clone(),new Tt(t,e),new Tt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Vs(this.currentPoint.clone(),new Tt(t,e),new Tt(n,r),new Tt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new $r(t,e,n,r,s,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class extends Ci{constructor(t){super(t),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ci().fromJSON(r))}return this}};function kd(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Bu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Xd(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,g=l;for(let m=e;m<r;m+=e){let u=i[m],d=i[m+1];u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>g&&(g=d)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return Ys(s,a,e,o,l,c,0),a}function Bu(i,t,e,n,r){let s;if(r===np(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=kh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=kh(a/n|0,i[a],i[a+1],s);return s&&jr(s,s.next)&&(qs(s),s=s.next),s}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||qe(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Kd(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Vd(i,n,r,s):Gd(i)){t.push(l.i,i.i,c.i),qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hd(ur(i),t),Ys(i,t,e,n,r,s,2)):a===2&&Wd(i,t,e,n,r,s):Ys(ur(i),t,e,n,r,s,1);break}}}function Gd(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),g=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=m&&d.y>=g&&d.y<=u&&bs(r,o,s,l,a,c,d.x,d.y)&&qe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Vd(i,t,e,n){let r=i.prev,s=i,a=i.next;if(qe(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,g=s.y,m=a.y,u=Math.min(o,l,c),d=Math.min(h,g,m),M=Math.max(o,l,c),p=Math.max(h,g,m),f=hc(u,d,t,e,n),E=hc(M,p,t,e,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=f&&x&&x.z<=E;){if(S.x>=u&&S.x<=M&&S.y>=d&&S.y<=p&&S!==r&&S!==a&&bs(o,h,l,g,c,m,S.x,S.y)&&qe(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=u&&x.x<=M&&x.y>=d&&x.y<=p&&x!==r&&x!==a&&bs(o,h,l,g,c,m,x.x,x.y)&&qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=f;){if(S.x>=u&&S.x<=M&&S.y>=d&&S.y<=p&&S!==r&&S!==a&&bs(o,h,l,g,c,m,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=E;){if(x.x>=u&&x.x<=M&&x.y>=d&&x.y<=p&&x!==r&&x!==a&&bs(o,h,l,g,c,m,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Hd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!jr(n,r)&&ku(n,e,e.next,r)&&Zs(n,r)&&Zs(r,n)&&(t.push(n.i,e.i,r.i),qs(e),qs(e.next),e=i=r),e=e.next}while(e!==i);return ur(e)}function Wd(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qd(a,o)){let l=Gu(a,o);a=ur(a,a.next),l=ur(l,l.next),Ys(a,t,e,n,r,s,0),Ys(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Xd(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Bu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(jd(c))}r.sort(Yd);for(let s=0;s<r.length;s++)e=Zd(r[s],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Zd(i,t){let e=qd(i,t);if(!e)return t;let n=Gu(e,i);return ur(n,n.next),ur(e,e.next)}function qd(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>s&&(s=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zu(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let g=Math.abs(r-e.y)/(n-e.x);Zs(e,i)&&(g<h||g===h&&(e.x>a.x||e.x===a.x&&Jd(a,e)))&&(a=e,h=g)}e=e.next}while(e!==o);return a}function Jd(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Kd(i,t,e,n){let r=i;do r.z===0&&(r.z=hc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,$d(r)}function $d(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function hc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zu(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function bs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&zu(i,t,e,n,r,s,a,o)}function Qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tp(i,t)&&(Zs(i,t)&&Zs(t,i)&&ep(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||jr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function ku(i,t,e,n){let r=Wa(qe(i,t,e)),s=Wa(qe(i,t,n)),a=Wa(qe(e,n,i)),o=Wa(qe(e,n,t));return!!(r!==s&&a!==o||r===0&&Ha(i,e,t)||s===0&&Ha(i,n,t)||a===0&&Ha(e,i,n)||o===0&&Ha(e,t,n))}function Ha(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wa(i){return i>0?1:i<0?-1:0}function tp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ku(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zs(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function ep(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gu(i,t){let e=uc(i.i,i.x,i.y),n=uc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kh(i,t,e,n){let r=uc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function np(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var fc=class{static triangulate(t,e,n=2){return kd(t,e,n)}},ci=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Gh(t),Vh(n,t);let a=t.length;e.forEach(Gh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Vh(n,e[l]);let o=fc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Js=class i extends Ve{constructor(t=new Xn([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(r,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:ip,S,x=!1,v,b,_,y;if(f){S=f.getSpacedPoints(h),x=!0,m=!1;let ht=f.isCatmullRomCurve3?f.closed:!1;v=f.computeFrenetFrames(h,ht),b=new Y,_=new Y,y=new Y}m||(p=0,u=0,d=0,M=0);let P=o.extractPoints(c),w=P.shape,T=P.holes;if(!ci.isClockWise(w)){w=w.reverse();for(let ht=0,Et=T.length;ht<Et;ht++){let bt=T[ht];ci.isClockWise(bt)&&(T[ht]=bt.reverse())}}function G(ht){let bt=10000000000000001e-36,Rt=ht[0];for(let xt=1;xt<=ht.length;xt++){let Yt=xt%ht.length,Zt=ht[Yt],pe=Zt.x-Rt.x,xe=Zt.y-Rt.y,oe=pe*pe+xe*xe,J=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ie=bt*J*J;if(oe<=Ie){ht.splice(Yt,1),xt--;continue}Rt=Zt}}G(w),T.forEach(G);let L=T.length,C=w;for(let ht=0;ht<L;ht++){let Et=T[ht];w=w.concat(Et)}function U(ht,Et,bt){return Et||fe("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Et,bt)}let F=w.length;function D(ht,Et,bt){let Rt,xt,Yt,Zt=ht.x-Et.x,pe=ht.y-Et.y,xe=bt.x-ht.x,oe=bt.y-ht.y,J=Zt*Zt+pe*pe,Ie=Zt*oe-pe*xe;if(Math.abs(Ie)>Number.EPSILON){let Vt=Math.sqrt(J),_e=Math.sqrt(xe*xe+oe*oe),Pt=Et.x-pe/Vt,ze=Et.y+Zt/Vt,ie=bt.x-oe/_e,ue=bt.y+xe/_e,B=((ie-Pt)*oe-(ue-ze)*xe)/(Zt*oe-pe*xe);Rt=Pt+Zt*B-ht.x,xt=ze+pe*B-ht.y;let R=Rt*Rt+xt*xt;if(R<=2)return new Tt(Rt,xt);Yt=Math.sqrt(R/2)}else{let Vt=!1;Zt>Number.EPSILON?xe>Number.EPSILON&&(Vt=!0):Zt<-Number.EPSILON?xe<-Number.EPSILON&&(Vt=!0):Math.sign(pe)===Math.sign(oe)&&(Vt=!0),Vt?(Rt=-pe,xt=Zt,Yt=Math.sqrt(J)):(Rt=Zt,xt=pe,Yt=Math.sqrt(J/2))}return new Tt(Rt/Yt,xt/Yt)}let z=[];for(let ht=0,Et=C.length,bt=Et-1,Rt=ht+1;ht<Et;ht++,bt++,Rt++)bt===Et&&(bt=0),Rt===Et&&(Rt=0),z[ht]=D(C[ht],C[bt],C[Rt]);let O=[],k,q=z.concat();for(let ht=0,Et=L;ht<Et;ht++){let bt=T[ht];k=[];for(let Rt=0,xt=bt.length,Yt=xt-1,Zt=Rt+1;Rt<xt;Rt++,Yt++,Zt++)Yt===xt&&(Yt=0),Zt===xt&&(Zt=0),k[Rt]=D(bt[Rt],bt[Yt],bt[Zt]);O.push(k),q=q.concat(k)}let st;if(p===0)st=ci.triangulateShape(C,T);else{let ht=[],Et=[];for(let bt=0;bt<p;bt++){let Rt=bt/p,xt=u*Math.cos(Rt*Math.PI/2),Yt=d*Math.sin(Rt*Math.PI/2)+M;for(let Zt=0,pe=C.length;Zt<pe;Zt++){let xe=U(C[Zt],z[Zt],Yt);gt(xe.x,xe.y,-xt),Rt===0&&ht.push(xe)}for(let Zt=0,pe=L;Zt<pe;Zt++){let xe=T[Zt];k=O[Zt];let oe=[];for(let J=0,Ie=xe.length;J<Ie;J++){let Vt=U(xe[J],k[J],Yt);gt(Vt.x,Vt.y,-xt),Rt===0&&oe.push(Vt)}Rt===0&&Et.push(oe)}}st=ci.triangulateShape(ht,Et)}let H=st.length,j=d+M;for(let ht=0;ht<F;ht++){let Et=m?U(w[ht],q[ht],j):w[ht];x?(_.copy(v.normals[0]).multiplyScalar(Et.x),b.copy(v.binormals[0]).multiplyScalar(Et.y),y.copy(S[0]).add(_).add(b),gt(y.x,y.y,y.z)):gt(Et.x,Et.y,0)}for(let ht=1;ht<=h;ht++)for(let Et=0;Et<F;Et++){let bt=m?U(w[Et],q[Et],j):w[Et];x?(_.copy(v.normals[ht]).multiplyScalar(bt.x),b.copy(v.binormals[ht]).multiplyScalar(bt.y),y.copy(S[ht]).add(_).add(b),gt(y.x,y.y,y.z)):gt(bt.x,bt.y,g/h*ht)}for(let ht=p-1;ht>=0;ht--){let Et=ht/p,bt=u*Math.cos(Et*Math.PI/2),Rt=d*Math.sin(Et*Math.PI/2)+M;for(let xt=0,Yt=C.length;xt<Yt;xt++){let Zt=U(C[xt],z[xt],Rt);gt(Zt.x,Zt.y,g+bt)}for(let xt=0,Yt=T.length;xt<Yt;xt++){let Zt=T[xt];k=O[xt];for(let pe=0,xe=Zt.length;pe<xe;pe++){let oe=U(Zt[pe],k[pe],Rt);x?gt(oe.x,oe.y+S[h-1].y,S[h-1].x+bt):gt(oe.x,oe.y,g+bt)}}}tt(),$();function tt(){let ht=r.length/3;if(m){let Et=0,bt=F*Et;for(let Rt=0;Rt<H;Rt++){let xt=st[Rt];Gt(xt[2]+bt,xt[1]+bt,xt[0]+bt)}Et=h+p*2,bt=F*Et;for(let Rt=0;Rt<H;Rt++){let xt=st[Rt];Gt(xt[0]+bt,xt[1]+bt,xt[2]+bt)}}else{for(let Et=0;Et<H;Et++){let bt=st[Et];Gt(bt[2],bt[1],bt[0])}for(let Et=0;Et<H;Et++){let bt=st[Et];Gt(bt[0]+F*h,bt[1]+F*h,bt[2]+F*h)}}n.addGroup(ht,r.length/3-ht,0)}function $(){let ht=r.length/3,Et=0;X(C,Et),Et+=C.length;for(let bt=0,Rt=T.length;bt<Rt;bt++){let xt=T[bt];X(xt,Et),Et+=xt.length}n.addGroup(ht,r.length/3-ht,1)}function X(ht,Et){let bt=ht.length;for(;--bt>=0;){let Rt=bt,xt=bt-1;xt<0&&(xt=ht.length-1);for(let Yt=0,Zt=h+p*2;Yt<Zt;Yt++){let pe=F*Yt,xe=F*(Yt+1),oe=Et+Rt+pe,J=Et+xt+pe,Ie=Et+xt+xe,Vt=Et+Rt+xe;vt(oe,J,Ie,Vt)}}}function gt(ht,Et,bt){l.push(ht),l.push(Et),l.push(bt)}function Gt(ht,Et,bt){zt(ht),zt(Et),zt(bt);let Rt=r.length/3,xt=E.generateTopUV(n,r,Rt-3,Rt-2,Rt-1);Xt(xt[0]),Xt(xt[1]),Xt(xt[2])}function vt(ht,Et,bt,Rt){zt(ht),zt(Et),zt(Rt),zt(Et),zt(bt),zt(Rt);let xt=r.length/3,Yt=E.generateSideWallUV(n,r,xt-6,xt-3,xt-2,xt-1);Xt(Yt[0]),Xt(Yt[1]),Xt(Yt[3]),Xt(Yt[1]),Xt(Yt[2]),Xt(Yt[3])}function zt(ht){r.push(l[ht*3+0]),r.push(l[ht*3+1]),r.push(l[ht*3+2])}function Xt(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new cc[r.type]().fromJSON(r)),new i(n,t.options)}},ip={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Tt(s,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],g=t[n*3+2],m=t[r*3],u=t[r*3+1],d=t[r*3+2],M=t[s*3],p=t[s*3+1],f=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-g),new Tt(m,1-d),new Tt(M,1-f)]:[new Tt(o,1-l),new Tt(h,1-g),new Tt(u,1-d),new Tt(p,1-f)]}};function rp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ks=class i extends ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yn=class i extends Ve{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,g=t/o,m=e/l,u=[],d=[],M=[],p=[];for(let f=0;f<h;f++){let E=f*m-a;for(let S=0;S<c;S++){let x=S*g-s;d.push(x,-E,0),M.push(0,0,1),p.push(S/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let S=E+c*f,x=E+c*(f+1),v=E+1+c*(f+1),b=E+1+c*f;u.push(S,x,b),u.push(x,v,b)}this.setIndex(u),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(M,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yi=class i extends Ve{constructor(t=new Xn([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(s,3)),this.setAttribute("uv",new ce(a,2));function c(h){let g=r.length/3,m=h.extractPoints(e),u=m.shape,d=m.holes;ci.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,f=d.length;p<f;p++){let E=d[p];ci.isClockWise(E)===!0&&(d[p]=E.reverse())}let M=ci.triangulateShape(u,d);for(let p=0,f=d.length;p<f;p++){let E=d[p];u=u.concat(E)}for(let p=0,f=u.length;p<f;p++){let E=u[p];r.push(E.x,E.y,0),s.push(0,0,1),a.push(E.x,E.y)}for(let p=0,f=M.length;p<f;p++){let E=M[p],S=E[0]+g,x=E[1]+g,v=E[2]+g;n.push(S,x,v),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function sp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Hh(r))r.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Hh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let r in n)t[r]=n[r]}return t}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Vu={clone:xr,merge:Mn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new me().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $s=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends qi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:s=t,o=2*e-n;break;case lc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=t,l=2*n-e;break;case lc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,u=this._weightNext,d=(n-e)/(r-e),M=d*d,p=M*d,f=-m*p+2*m*M-m*d,E=(1+m)*p+(-1.5-2*m)*M+(-.5+m)*d+1,S=(-1-u)*p+(1.5+u)*M+.5*d,x=u*p-u*M;for(let v=0;v!==o;++v)s[v]=f*a[h+v]+E*a[c+v]+S*a[l+v]+x*a[g+v];return s}},So=class extends qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),g=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*g+a[l+m]*h;return s}},bo=class extends qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Eo=class extends qi{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let d=(n-e)/(r-e),M=1-d;for(let p=0;p!==o;++p)s[p]=a[c+p]*M+a[l+p]*d;return s}let m=o*2,u=t-1;for(let d=0;d!==o;++d){let M=a[c+d],p=a[l+d],f=u*m+d*2,E=g[f],S=g[f+1],x=t*m+d*2,v=h[x],b=h[x+1],_=hp(n,e,E,v,r);s[d]=Hu(_,M,S,b,p)}return s}};function Hu(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function cp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function hp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Hu(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=cp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Bn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Xa(t.settings)&&(n.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break;case sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Xa(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Xa(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&jf(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let g=o*n,m=g-n,u=g+n;for(let d=0;d!==n;++d){let M=e[g+d];if(M!==e[m+d]||M!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[g+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Xa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ro;var Ji=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Cs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};wo.prototype.ValueTypeName="color";var To=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};To.prototype.ValueTypeName="number";var Ao=class extends qi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(s,0,a,c-o,a,c,l);return s}},js=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Ao(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Cs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,m=c.length;g<m;g+=2){let u=c[g],d=c[g+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wu=new Co,Io=class{constructor(t){this.manager=t!==void 0?t:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qs=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rc=new Be,Yh=new Y,Zh=new Y,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ya=new Y,Za=new Nn,li=new Y,ea=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ya,Za,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ya,Za,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new Y,qh=new Tt,Jh=new Tt,xn=class extends ea{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Jh),e.subVectors(Jh,qh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dc=class extends ta{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},na=class extends Qr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ia=class extends ea{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends ta{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,kr=1,ts=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(zr,kr,t,e);r.layers=this.layers,this.add(r);let s=new xn(zr,kr,t,e);s.layers=this.layers,this.add(s);let a=new xn(zr,kr,t,e);a.layers=this.layers,this.add(a);let o=new xn(zr,kr,t,e);o.layers=this.layers,this.add(o);let l=new xn(zr,kr,t,e);l.layers=this.layers,this.add(l);let c=new xn(zr,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,m,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Po=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",up=new RegExp("["+Zc+"]","g"),qc="[^"+Zc+"]",fp="[^"+Zc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",qc),pp=/(WCOD+)?/.source.replace("WCOD",fp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),_p=new RegExp("^"+dp+pp+mp+gp+"$"),vp=["material","materials","bones","map"],mc=class{constructor(t,e,n){let r=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=_p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);vp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=mc;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);var Kh=new Be,fr=class{constructor(t,e,n=0,r=1/0){this.ray=new Ti(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort($h),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)gc(t[r],this,n,e);return n.sort($h),n}};function $h(i,t){return i.distance-t.distance}function gc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)gc(s[a],t,e,!0)}}var es=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var sa=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Jc(i,t,e,n){let r=xp(n);switch(e){case Uc:return i*t;case zo:return i*t/r.components*r.byteLength;case ko:return i*t/r.components*r.byteLength;case ji:return i*t*2/r.components*r.byteLength;case Go:return i*t*2/r.components*r.byteLength;case Fc:return i*t*3/r.components*r.byteLength;case si:return i*t*4/r.components*r.byteLength;case Vo:return i*t*4/r.components*r.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Ho:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case qo:case Ko:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case fa:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case An:case Pc:return{byteLength:1,components:1};case ss:case Lc:case ri:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case ii:case Fo:case Zn:return{byteLength:4,components:1};case Dc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function df(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Tp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,g=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let h=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,h);else{g.sort((u,d)=>u.start-d.start);let m=0;for(let u=1;u<g.length;u++){let d=g[m],M=g[u];M.start<=d.start+d.count+1?d.count=Math.max(d.count,M.start+M.count-d.start):(++m,g[m]=M)}g.length=m+1;for(let u=0,d=g.length;u<d;u++){let M=g[u];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Em=`uniform sampler2D dfgLUT;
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,tg=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:zp,iridescence_fragment:kp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:qp,color_vertex:Jp,common:Kp,defaultnormal_vertex:$p,displacementmap_pars_vertex:jp,displacementmap_vertex:Qp,emissivemap_fragment:tm,emissivemap_pars_fragment:em,colorspace_fragment:nm,colorspace_pars_fragment:im,envmap_fragment:rm,envmap_common_pars_fragment:sm,envmap_pars_fragment:am,envmap_pars_vertex:om,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:cm,fog_pars_vertex:hm,fog_fragment:um,fog_pars_fragment:fm,gradientmap_pars_fragment:dm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:_m,lights_toon_fragment:xm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:bm,lights_physical_pars_fragment:Em,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:zm,morphcolor_vertex:km,morphnormal_vertex:Gm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Hm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:Ym,normal_pars_vertex:Zm,normal_vertex:qm,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Qm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:r0,dithering_pars_fragment:s0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:b0,uv_vertex:E0,worldpos_vertex:w0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:z0,meshbasic_vert:k0,meshbasic_frag:G0,meshlambert_vert:V0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:q0,meshphong_frag:J0,meshphysical_vert:K0,meshphysical_frag:$0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:rg,sprite_frag:sg},Wt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},pi={basic:{uniforms:Mn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Mn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Mn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Mn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Mn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Mn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Mn([Wt.points,Wt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Mn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Mn([Wt.common,Wt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Mn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Mn([Wt.sprite,Wt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Mn([Wt.common,Wt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Mn([Wt.lights,Wt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};pi.physical={uniforms:Mn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var xl={r:0,b:0,g:0},ag=new Be,pf=new me;pf.set(-1,0,0,0,1,0,0,0,1);function og(i,t,e,n,r,s){let a=new Qt(0),o=r===!0?0:1,l,c,h=null,g=0,m=null;function u(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=E.backgroundBlurriness>0;S=t.get(S,x)}return S}function d(E){let S=!1,x=u(E);x===null?p(a,o):x&&x.isColor&&(p(x,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,S){let x=u(S);x&&x.isCubeTexture?(c===void 0&&(c=new be(new ln(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:xr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pf),c.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,(h!==x||g!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,g=x.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new be(new yn(2,2),new ui({name:"BackgroundMaterial",uniforms:xr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||g!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,g=x.version,m=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,S){E.getRGB(xl,Yc(i)),e.buffers.color.setClear(xl.r,xl.g,xl.b,S,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,p(a,o)},render:d,addToRenderList:M,dispose:f}}function lg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(T,A,G,L,C){let U=!1,F=g(T,L,G,A);s!==F&&(s=F,c(s.object)),U=u(T,L,G,C),U&&d(T,L,G,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(T,A,G,L),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function g(T,A,G,L){let C=L.wireframe===!0,U=n[A.id];U===void 0&&(U={},n[A.id]=U);let F=T.isInstancedMesh===!0?T.id:0,D=U[F];D===void 0&&(D={},U[F]=D);let z=D[G.id];z===void 0&&(z={},D[G.id]=z);let O=z[C];return O===void 0&&(O=m(l()),z[C]=O),O}function m(T){let A=[],G=[],L=[];for(let C=0;C<e;C++)A[C]=0,G[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:G,attributeDivisors:L,object:T,attributes:{},index:null}}function u(T,A,G,L){let C=s.attributes,U=A.attributes,F=0,D=G.getAttributes();for(let z in D)if(D[z].location>=0){let k=C[z],q=U[z];if(q===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),k===void 0||k.attribute!==q||q&&k.data!==q.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function d(T,A,G,L){let C={},U=A.attributes,F=0,D=G.getAttributes();for(let z in D)if(D[z].location>=0){let k=U[z];k===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(k=T.instanceColor));let q={};q.attribute=k,k&&k.data&&(q.data=k.data),C[z]=q,F++}s.attributes=C,s.attributesNum=F,s.index=L}function M(){let T=s.newAttributes;for(let A=0,G=T.length;A<G;A++)T[A]=0}function p(T){f(T,0)}function f(T,A){let G=s.newAttributes,L=s.enabledAttributes,C=s.attributeDivisors;G[T]=1,L[T]===0&&(i.enableVertexAttribArray(T),L[T]=1),C[T]!==A&&(i.vertexAttribDivisor(T,A),C[T]=A)}function E(){let T=s.newAttributes,A=s.enabledAttributes;for(let G=0,L=A.length;G<L;G++)A[G]!==T[G]&&(i.disableVertexAttribArray(G),A[G]=0)}function S(T,A,G,L,C,U,F){F===!0?i.vertexAttribIPointer(T,A,G,C,U):i.vertexAttribPointer(T,A,G,L,C,U)}function x(T,A,G,L){M();let C=L.attributes,U=G.getAttributes(),F=A.defaultAttributeValues;for(let D in U){let z=U[D];if(z.location>=0){let O=C[D];if(O===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let k=O.normalized,q=O.itemSize,st=t.get(O);if(st===void 0)continue;let H=st.buffer,j=st.type,tt=st.bytesPerElement,$=j===i.INT||j===i.UNSIGNED_INT||O.gpuType===Fo;if(O.isInterleavedBufferAttribute){let X=O.data,gt=X.isInterleavedBuffer===!0?X.stride:X.itemSize,Gt=O.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let vt=0;vt<z.locationSize;vt++)f(z.location+vt,X.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let vt=0;vt<z.locationSize;vt++)p(z.location+vt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let vt=0;vt<z.locationSize;vt++)S(z.location+vt,q/z.locationSize,j,k,gt*tt,(Gt+q/z.locationSize*vt)*tt,$)}else{if(O.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)f(z.location+X,O.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let X=0;X<z.locationSize;X++)p(z.location+X);i.bindBuffer(i.ARRAY_BUFFER,H);for(let X=0;X<z.locationSize;X++)S(z.location+X,q/z.locationSize,j,k,q*tt,q/z.locationSize*X*tt,$)}}else if(F!==void 0){let k=F[D];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(z.location,k);break;case 3:i.vertexAttrib3fv(z.location,k);break;case 4:i.vertexAttrib4fv(z.location,k);break;default:i.vertexAttrib1fv(z.location,k)}}}}E()}function v(){P();for(let T in n){let A=n[T];for(let G in A){let L=A[G];for(let C in L){let U=L[C];for(let F in U)h(U[F].object),delete U[F];delete L[C]}}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let A=n[T.id];for(let G in A){let L=A[G];for(let C in L){let U=L[C];for(let F in U)h(U[F].object),delete U[F];delete L[C]}}delete n[T.id]}function _(T){for(let A in n){let G=n[A];for(let L in G){let C=G[L];if(C[T.id]===void 0)continue;let U=C[T.id];for(let F in U)h(U[F].object),delete U[F];delete C[T.id]}}}function y(T){for(let A in n){let G=n[A],L=T.isInstancedMesh===!0?T.id:0,C=G[L];if(C!==void 0){for(let U in C){let F=C[U];for(let D in F)h(F[D].object),delete F[D];delete C[U]}delete G[L],Object.keys(G).length===0&&delete n[A]}}}function P(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:p,disableUnusedAttributes:E}}function cg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function hg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==si&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==An&&_!==Zn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:x,maxSamples:v,samples:b}}function ug(i){let t=this,e=null,n=0,r=!1,s=!1,a=new bn,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let u=g.length!==0||m||n!==0||r;return r=m,n=g.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,m){e=h(g,m,0)},this.setState=function(g,m,u){let d=g.clippingPlanes,M=g.clipIntersection,p=g.clipShadows,f=i.get(g);if(!r||d===null||d.length===0||s&&!p)s?h(null):c();else{let E=s?0:n,S=E*4,x=f.clippingState||null;l.value=x,x=h(d,m,S,u);for(let v=0;v!==S;++v)x[v]=e[v];f.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,m,u,d){let M=g!==null?g.length:0,p=null;if(M!==0){if(p=l.value,d!==!0||p===null){let f=u+M*4,E=m.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let S=0,x=u;S!==M;++S,x+=4)a.copy(g[S]).applyMatrix4(E,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var _a=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bs(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:pr});s.uniforms.tEquirect.value=e;let a=new be(r,s),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=En),new ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Xu=256,fg=3,dg=20,mf=256,gf=16,pg=3,mg=new Y,gg=new Qt,os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new be(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=mg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(gg));let p=new ts(n,r,h);return p.position.copy(o),p.update(l,t),l.autoClear=g,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=d,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xu,Hc(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===rs?this._setSize(t.image.length===0?Xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yu(t,!1,!1),n=Math.log2(t)-fg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gr||t.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_g(),this._integrationMaterial=vg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-pg)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Yu(i,t,e){return new _a(i,{minFilter:Ii,generateMipmaps:t,type:ri,colorSpace:Is,depthBuffer:e})}function va(i,t,e){return new ui({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:pn,blending:pr,depthTest:!1,depthWrite:!1})}function _g(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function vg(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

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
	`)}function xg(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function Zu(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qu(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===Do||u===No)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let M=new _a(d.height);return M.fromEquirectangularTexture(i,m),t.set(m,M),m.addEventListener("dispose",c),o(M.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,d=u===Do||u===No,M=u===gr||u===rs;if(d||M){let p=e.get(m),f=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return n===null&&(n=new os(i)),p=d?n.fromEquirectangular(m,p):n.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),p.texture;if(p!==void 0)return p.texture;{let E=m.image;return d&&E&&E.height>0||M&&E&&l(E)?(n===null&&(n=new os(i)),p=d?n.fromEquirectangular(m):n.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),m.addEventListener("dispose",h),p.texture):null}}}return m}function o(m,u){return u===Do?m.mapping=gr:u===No&&(m.mapping=rs),m}function l(m){let u=0,d=6;for(let M=0;M<d;M++)m[M]!==void 0&&u++;return u===d}function c(m){let u=m.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function Mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Es("WebGLRenderer: "+n+" extension not supported."),r}}}function Sg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let M=s.get(d);M&&(t.remove(M),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(d){let M=d.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function g(d){let M=d.index,p=d.attributes.position,f=0;if(p===void 0)return;let E=M!==null?M.array.length:p.array.length/3-1,S=p.count>=65535?Fs:Us,x=new S(Math.ceil(E/3)*6,1),v=x.array;if(M!==null){let _=M.array;f=M.version;for(let y=0,P=0;y<E;y+=3){let w=_[y+0],T=_[y+1],A=_[y+2];v[P++]=w,v[P++]=T,v[P++]=T,v[P++]=A,v[P++]=A,v[P++]=w}}else{f=p.version;for(let _=0,y=0;_<E;_+=3){let P=_+0,w=_+1,T=_+2;v[y++]=P,v[y++]=w,v[y++]=w,v[y++]=T,v[y++]=T,v[y++]=P}}x.version=f;let b=s.get(d);b&&t.remove(b),s.set(d,x)}function m(d){let M=s.get(d);if(M){let p=d.index;p!==null&&M.version<p.version&&g(d)}else g(d);return s.get(d)}function u(){for(let d in r){let M=r[d].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function bg(i,t,e){let n;function r(g){n=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function l(g,m){i.drawElements(n,m,s,g*a),e.update(m,n,1)}function c(g,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,g*a,u),e.update(m,n,u))}function h(g,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,g,0,u);let M=0;for(let p=0;p<u;p++)M+=m[p];e.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function wg(i,t,e){let n=new WeakMap,r=new Xe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==g){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;u===!0&&(S=1),d===!0&&(S=2),M===!0&&(S=3);let x=o.attributes.position.count*S,v=1;x>t.maxTextureSize&&(v=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*v*4*g),_=new Ds(b,x,v,g);_.type=Zn,_.needsUpdate=!0;let y=S*4;for(let w=0;w<g;w++){let T=p[w],A=f[w],G=E[w],L=x*v*4*w;for(let C=0;C<T.count;C++){let U=C*y;u===!0&&(r.fromBufferAttribute(T,C),b[L+U+0]=r.x,b[L+U+1]=r.y,b[L+U+2]=r.z,b[L+U+3]=0),d===!0&&(r.fromBufferAttribute(A,C),b[L+U+4]=r.x,b[L+U+5]=r.y,b[L+U+6]=r.z,b[L+U+7]=0),M===!0&&(r.fromBufferAttribute(G,C),b[L+U+8]=r.x,b[L+U+9]=r.y,b[L+U+10]=r.z,b[L+U+11]=G.itemSize===4?r.w:1)}}m={count:g,texture:_,size:new Tt(x,v)},n.set(o,m),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Tg(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,g=c.geometry,m=t.get(c,g);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ag={[Ec]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Rg(i,t,e,n,r,s){let a=new Un(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let g=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new be(h,g),u=new ia(-1,1,1,-1,0,1),d=null,M=null,p=!1,f,E=null,S=[],x=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let _=0;_<S.length;_++){let y=S[_];y.setSize&&y.setSize(v,b)}},this.setEffects=function(v){S=v,x=S.length>0&&S[0].isRenderPass===!0;let b=a.width,_=a.height;S.length>0&&o===null&&(o=new Un(b,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Un(b,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let y=r===!0&&S.some(P=>P.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ai(b,_),s===!0&&(c.format=Pi,c.type=_r)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let P=0;P<S.length;P++){let w=S[P];w.setSize&&w.setSize(b,_),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(v,b){if(p||v.toneMapping===fi&&S.length===0)return!1;if(E=b,b!==null){let _=b.width,y=b.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return x===!1&&v.setRenderTarget(a),f=v.toneMapping,v.toneMapping=fi,!0},this.hasRenderPass=function(){return x},this.end=function(v,b){v.toneMapping=f,p=!0;let _=a,y=o;for(let P=0;P<S.length;P++){let w=S[P];w.enabled!==!1&&(w.render(v,y,_,b),w.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(d!==v.outputColorSpace||M!==v.toneMapping){d=v.outputColorSpace,M=v.toneMapping,g.defines={},Ce.getTransfer(d)===Oe&&(g.defines.SRGB_TRANSFER="");let P=Ag[M];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(E),v.render(m,u),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var _f=new wn,vf=new Ai(1,1),xf=new ks(1),yf=new Ds,Mf=new oo,Sf=new Bs,Ju=[],Ku=[],$u=new Float32Array(16),ju=new Float32Array(9),Qu=new Float32Array(4);function ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ju[r];if(s===void 0&&(s=new Float32Array(r),Ju[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sl(i,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),nn(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ju.set(n),i.uniformMatrix3fv(this.addr,!1,ju),nn(e,n)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),nn(e,n)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=zc,i.needsUpdate=!0),i}function Wg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=bl(vf):s=_f,e.setTexture2D(t||s,r)}function Xg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Mf,r)}function Yg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=bl(xf):s=Sf,e.setTextureCube(t||s,r)}function Zg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||yf,r)}function qg(i){switch(i){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Gg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Jg(i,t){i.uniform1fv(this.addr,t)}function Kg(i,t){let e=ls(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){let e=ls(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t_(i,t){let e=ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e_(i,t){let e=ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n_(i,t){i.uniform1iv(this.addr,t)}function i_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function s_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function o_(i,t){i.uniform2uiv(this.addr,t)}function l_(i,t){i.uniform3uiv(this.addr,t)}function c_(i,t){i.uniform4uiv(this.addr,t)}function h_(i,t,e){let n=this.cache,r=t.length,s=Sl(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=bl(vf):a=_f;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function u_(i,t,e){let n=this.cache,r=t.length,s=Sl(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Mf,s[a])}function f_(i,t,e){let n=this.cache,r=t.length,s=Sl(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bl(xf):a=Sf;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function d_(i,t,e){let n=this.cache,r=t.length,s=Sl(e,r);en(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||yf,s[a])}function p_(i){switch(i){case 5126:return Jg;case 35664:return Kg;case 35665:return $g;case 35666:return jg;case 35674:return Qg;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return r_;case 35669:case 35673:return s_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}},Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p_(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function tf(i,t){i.seq.push(t),i.map[t.id]=t}function m_(i,t,e){let n=i.name,r=n.length;for(Kc.lastIndex=0;;){let s=Kc.exec(n),a=Kc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){tf(e,c===void 0?new jc(o,i,t):new Qc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new th(o),tf(e,g)),e=g}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);m_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g_=37297,__=0;function v_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var nf=new me;function x_(i){Ce._getMatrix(nf,Ce.workingColorSpace,i);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ps:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+v_(i.getShaderSource(t),o)}else return s}function y_(i,t){let e=x_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Ec]:"Linear",[wc]:"Reinhard",[Tc]:"Cineon",[aa]:"ACESFilmic",[Rc]:"AgX",[Cc]:"Neutral",[Ac]:"Custom"};function S_(i,t){let e=M_[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new Y;function b_(){Ce.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function w_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function sf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(A_,R_)}function R_(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(i){return i.replace(C_,I_)}function I_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var P_={[dr]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function L_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[rs]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=L_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(e),g=F_(e),m=E_(e),u=w_(s),d=r.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ga).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(M=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Te.tonemapping_pars_fragment:"",e.toneMapping!==fi?S_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,y_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=eh(a),a=sf(a,e),a=af(a,e),o=eh(o),o=sf(o,e),o=af(o,e),a=of(a),o=of(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=f+M+a,S=f+p+o,x=ef(r,r.VERTEX_SHADER,E),v=ef(r,r.FRAGMENT_SHADER,S);r.attachShader(d,x),r.attachShader(d,v),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function b(w){if(i.debug.checkShaderErrors){let T=r.getProgramInfoLog(d)||"",A=r.getShaderInfoLog(x)||"",G=r.getShaderInfoLog(v)||"",L=T.trim(),C=A.trim(),U=G.trim(),F=!0,D=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,v);else{let z=rf(r,x,"vertex"),O=rf(r,v,"fragment");fe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+z+`
`+O)}else L!==""?le("WebGLProgram: Program Info Log:",L):(C===""||U==="")&&(D=!1);D&&(w.diagnostics={runnable:F,programLog:L,vertexShader:{log:C,prefix:M},fragmentShader:{log:U,prefix:p}})}r.deleteShader(x),r.deleteShader(v),_=new as(r,d),y=T_(r,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(d,g_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=v,this}var B_=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};function z_(i){return i===ji||i===fa||i===da}function k_(i,t,e,n,r,s){let a=new qr,o=new nh,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,y,P,w,T,A){let G=w.fog,L=T.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=t.get(_.envMap||C,U),D=m[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&le("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=O!==void 0?O.length:0,q=0;L.morphAttributes.position!==void 0&&(q=1),L.morphAttributes.normal!==void 0&&(q=2),L.morphAttributes.color!==void 0&&(q=3);let st,H,j,tt;if(D){let Ht=pi[D];st=Ht.vertexShader,H=Ht.fragmentShader}else{st=_.vertexShader,H=_.fragmentShader;let Ht=o.getVertexShaderStage(_),De=o.getFragmentShaderStage(_);o.update(_,Ht,De),j=Ht.id,tt=De.id}let $=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),gt=T.isInstancedMesh===!0,Gt=T.isBatchedMesh===!0,vt=!!_.map,zt=!!_.matcap,Xt=!!F,ht=Xt&&F.isPMREMTexture===!0,Et=!!_.aoMap,bt=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,Yt=!!_.displacementMap,Zt=!!_.emissiveMap,pe=!!_.metalnessMap,xe=!!_.roughnessMap,oe=_.anisotropy>0,J=_.clearcoat>0,Ie=_.diffuseRoughness>0,Vt=_.dispersion>0,_e=_.retroreflectivity>0,Pt=_.iridescence>0,ze=_.sheen>0,ie=_.transmission>0,ue=oe&&!!_.anisotropyMap,B=J&&!!_.clearcoatMap,R=J&&!!_.clearcoatNormalMap,it=J&&!!_.clearcoatRoughnessMap,Mt=Ie&&!!_.diffuseRoughnessMap,mt=Pt&&!!_.iridescenceMap,Lt=Pt&&!!_.iridescenceThicknessMap,Ot=ze&&!!_.sheenColorMap,ft=ze&&!!_.sheenRoughnessMap,dt=!!_.specularMap,Dt=!!_.specularColorMap,W=!!_.specularIntensityMap,pt=ie&&!!_.transmissionMap,ut=ie&&!!_.thicknessMap,Bt=!!_.gradientMap,Ct=!!_.alphaMap,Nt=_.alphaTest>0,jt=!!_.alphaHash,ae=!!_.extensions,wt=fi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=i.toneMapping);let ne=ht?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ye={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:H,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Gt,batchingColor:Gt&&T._colorsTexture!==null,instancing:gt,instancingColor:gt&&T.instanceColor!==null,instancingMorph:gt&&T.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:vt,matcap:zt,envMap:Xt,envMapMode:Xt&&F.mapping,envMapPMREM:ht,envMapMaxLod:ht?ne.length-1:null,envMapSize:ht?ne[0].width:null,aoMap:Et,lightMap:bt,bumpMap:Rt,normalMap:xt,displacementMap:Yt,emissiveMap:Zt,normalMapObjectSpace:xt&&_.normalMapType===bu,normalMapTangentSpace:xt&&_.normalMapType===pa,packedNormalMap:xt&&_.normalMapType===pa&&z_(_.normalMap.format),metalnessMap:pe,roughnessMap:xe,anisotropy:oe,anisotropyMap:ue,clearcoat:J,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:it,diffuseRoughness:Ie,diffuseRoughnessMap:Mt,dispersion:Vt,retroreflection:_e,iridescence:Pt,iridescenceMap:mt,iridescenceThicknessMap:Lt,sheen:ze,sheenColorMap:Ot,sheenRoughnessMap:ft,specularMap:dt,specularColorMap:Dt,specularIntensityMap:W,transmission:ie,transmissionMap:pt,thicknessMap:ut,gradientMap:Bt,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Nt,alphaHash:jt,combine:_.combine,mapUv:vt&&u(_.map.channel),aoMapUv:Et&&u(_.aoMap.channel),lightMapUv:bt&&u(_.lightMap.channel),bumpMapUv:Rt&&u(_.bumpMap.channel),normalMapUv:xt&&u(_.normalMap.channel),displacementMapUv:Yt&&u(_.displacementMap.channel),emissiveMapUv:Zt&&u(_.emissiveMap.channel),metalnessMapUv:pe&&u(_.metalnessMap.channel),roughnessMapUv:xe&&u(_.roughnessMap.channel),anisotropyMapUv:ue&&u(_.anisotropyMap.channel),clearcoatMapUv:B&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&u(_.sheenRoughnessMap.channel),specularMapUv:dt&&u(_.specularMap.channel),specularColorMapUv:Dt&&u(_.specularColorMap.channel),specularIntensityMapUv:W&&u(_.specularIntensityMap.channel),transmissionMapUv:pt&&u(_.transmissionMap.channel),thicknessMapUv:ut&&u(_.thicknessMap.channel),alphaMapUv:Ct&&u(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||oe),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(vt||Ct),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:X,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:A.filter(Ht=>Ht.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:vt&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===Oe,decodeVideoTextureEmissive:Zt&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===Oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Me,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function M(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(y,_),f(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function f(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let y=m[_.type],P;if(y){let w=pi[y];P=Vu.clone(w.uniforms)}else P=_.uniforms;return P}function S(_,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new O_(i,y,_,r),c.push(P),h.set(y,P)),P}function x(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){o.remove(_)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:E,acquireProgram:S,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:b}}function G_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function V_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,d,M,p,f){let E=i[t];return E===void 0?(E={id:m.id,object:m,geometry:u,material:d,materialVariant:a(m),groupOrder:M,renderOrder:m.renderOrder,z:p,group:f},i[t]=E):(E.id=m.id,E.object=m,E.geometry=u,E.material=d,E.materialVariant=a(m),E.groupOrder=M,E.renderOrder=m.renderOrder,E.z=p,E.group=f),t++,E}function l(m,u,d,M,p,f,E){E.reversedDepth===!0&&(p=-p);let S=o(m,u,d,M,p,f);d.transmission>0?n.push(S):d.transparent===!0?r.push(S):e.push(S)}function c(m,u,d,M,p,f){let E=o(m,u,d,M,p,f);d.transmission>0?n.unshift(E):d.transparent===!0?r.unshift(E):e.unshift(E)}function h(m,u){e.length>1&&e.sort(m||V_),n.length>1&&n.sort(u||cf),r.length>1&&r.sort(u||cf)}function g(){for(let m=t,u=i.length;m<u;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:g,sort:h}}function H_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new hf,i.set(n,[a])):r>=s.length?(a=new hf,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function W_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Qt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function Z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q_(i){let t=new W_,e=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let r=new Y,s=new Be,a=new Be;function o(c){let h=0,g=0,m=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,d=0,M=0,p=0,f=0,E=0,S=0,x=0,v=0,b=0,_=0,y=0,P=0,w=0;c.sort(Z_);for(let A=0,G=c.length;A<G;A++){let L=c[A],C=L.color,U=L.intensity,F=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ji?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=C.r*U,g+=C.g*U,m+=C.b*U;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],U);w++}else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,k=e.get(L);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[d]=k,n.sunShadowMap[d]=D;let q=O.getViewportCount();for(let st=0;st<q;st++)n.sunShadowMatrix[M+st]=O.getMatrix(st),n.sunShadowCascade[M+st]=O._cascadeData[st];M+=q,d++}n.sun[u]=z,u++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,k=e.get(L);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=z,p++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(C).multiplyScalar(U),z.distance=F,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[E]=z;let O=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,O.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[E]=O.matrix,L.castShadow){let k=e.get(L);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[E]=k,n.spotShadowMap[E]=D,_++}E++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(C).multiplyScalar(U),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=z,S++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let O=L.shadow,k=e.get(L);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[f]=k,n.pointShadowMap[f]=D,n.pointShadowMatrix[f]=L.shadow.matrix,b++}n.point[f]=z,f++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(U),z.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[x]=z,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=m;let T=n.hash;(T.sunLength!==u||T.directionalLength!==p||T.pointLength!==f||T.spotLength!==E||T.rectAreaLength!==S||T.hemiLength!==x||T.numSunShadows!==d||T.numDirectionalShadows!==v||T.numPointShadows!==b||T.numSpotShadows!==_||T.numSpotMaps!==y||T.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=p,n.spot.length=E,n.rectArea.length=S,n.point.length=f,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=w,T.sunLength=u,T.directionalLength=p,T.pointLength=f,T.spotLength=E,T.rectAreaLength=S,T.hemiLength=x,T.numSunShadows=d,T.numDirectionalShadows=v,T.numPointShadows=b,T.numSpotShadows=_,T.numSpotMaps=y,T.numLightProbes=w,n.version=Y_++)}function l(c,h){let g=0,m=0,u=0,d=0,M=0,p=0,f=h.matrixWorldInverse;for(let E=0,S=c.length;E<S;E++){let x=c[E];if(x.isSunLight){let v=n.sun[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(f),g++}else if(x.isDirectionalLight){let v=n.directional[m];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),m++}else if(x.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),d++}else if(x.isRectAreaLight){let v=n.rectArea[M];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),a.identity(),s.copy(x.matrixWorld),s.premultiply(f),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),M++}else if(x.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(f),u++}else if(x.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function uf(i){let t=new q_(i),e=[],n=[],r=[];function s(g){h.camera=g,e.length=0,n.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new uf(i),t.set(r,[o])):s>=a.length?(o=new uf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,j_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Q_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ff=new Be,ma=new Y,$c=new Y;function t1(i,t,e){let n=new Wi,r=new Tt,s=new Tt,a=new Xe,o=new xo,l=new yo,c={},h=e.maxTextureSize,g={[$i]:pn,[pn]:$i,[Me]:Me},m=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:K_,fragmentShader:$_}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let d=new Ve;d.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new be(d,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let f=this.type;this.render=function(b,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===tu&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let P=i.getRenderTarget(),w=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),A=i.state;A.setBlending(pr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let G=f!==this.type;G&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(C=>C.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,C=b.length;L<C;L++){let U=b[L],F=U.shadow;if(F===void 0){le("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let D=F.getFrameExtents();r.multiply(D),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/D.x),r.x=s.x*D.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/D.y),r.y=s.y*D.y,F.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||G===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ns){if(U.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Un(r.x,r.y,{format:ji,type:ri,minFilter:En,magFilter:En,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Ai(r.x,r.y,Zn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Ei,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on}else U.isPointLight?(F.map=new _a(r.x),F.map.depthTexture=new ks(r.x,ii)):(F.map=new Un(r.x,r.y),F.map.depthTexture=new Ai(r.x,r.y,ii)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Ei,this.type===dr?(F.map.depthTexture.compareFunction=z?Bc:Oc,F.map.depthTexture.minFilter=En,F.map.depthTexture.magFilter=En):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let O=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,y);let k=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let q=0;q<O;q++){let st=F.getCamera(q);if(U.isPointLight){let H=F.camera,j=F.matrix,tt=U.distance||H.far;tt!==H.far&&(H.far=tt,H.updateProjectionMatrix()),ma.setFromMatrixPosition(U.matrixWorld),H.position.copy(ma),$c.copy(H.position),$c.add(j_[q]),H.up.copy(Q_[q]),H.lookAt($c),H.updateMatrixWorld(),j.makeTranslation(-ma.x,-ma.y,-ma.z),ff.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ff,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,q),i.clear();else{q===0&&(i.setRenderTarget(F.map),i.clear());let H=F.getViewport(q);a.set(s.x*H.x,s.y*H.y,s.x*H.z,s.y*H.w),A.viewport(a)}n=F.getFrustum(q),x(_,y,st,U,k,this.type)}F.isPointLightShadow!==!0&&this.type===ns&&E(F,y),F.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(P,w,T)};function E(b,_){let y=t.update(M);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(r.x,r.y,{format:ji,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,y,m,M,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,y,u,M,null)}function S(b,_,y,P){let w=null,T=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)w=T;else if(w=y.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let A=w.uuid,G=_.uuid,L=c[A];L===void 0&&(L={},c[A]=L);let C=L[G];C===void 0&&(C=w.clone(),L[G]=C,_.addEventListener("dispose",v)),w=C}if(w.visible=_.visible,w.wireframe=_.wireframe,P===ns?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:g[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=i.properties.get(w);A.light=y}return w}function x(b,_,y,P,w,T){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===ns)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let L=t.update(b),C=b.material;if(Array.isArray(C)){let U=L.groups;for(let F=0,D=U.length;F<D;F++){let z=U[F],O=C[z.materialIndex];if(O&&O.visible){let k=S(b,O,P,T);b.onBeforeShadow(i,b,_,y,L,k,z),i.renderBufferDirect(y,null,L,k,b,z),b.onAfterShadow(i,b,_,y,L,k,z)}}}else if(C.visible){let U=S(b,C,P,T);b.onBeforeShadow(i,b,_,y,L,U,null),i.renderBufferDirect(y,null,L,U,b,null),b.onAfterShadow(i,b,_,y,L,U,null)}}let G=b.children;for(let L=0,C=G.length;L<C;L++)x(G[L],_,y,P,w,T)}function v(b){b.target.removeEventListener("dispose",v);for(let y in c){let P=c[y],w=b.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function e1(i,t){function e(){let W=!1,pt=new Xe,ut=null,Bt=new Xe(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!W&&(i.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){W=Ct},setClear:function(Ct,Nt,jt,ae,wt){wt===!0&&(Ct*=ae,Nt*=ae,jt*=ae),pt.set(Ct,Nt,jt,ae),Bt.equals(pt)===!1&&(i.clearColor(Ct,Nt,jt,ae),Bt.copy(pt))},reset:function(){W=!1,ut=null,Bt.set(-1,0,0,0)}}}function n(){let W=!1,pt=!1,ut=null,Bt=null,Ct=null;return{setReversed:function(Nt){if(pt!==Nt){let jt=t.get("EXT_clip_control");Nt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let ae=Ct;Ct=null,this.setClear(ae)}},getReversed:function(){return pt},setTest:function(Nt){Nt?X(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Nt){ut!==Nt&&!W&&(i.depthMask(Nt),ut=Nt)},setFunc:function(Nt){if(pt&&(Nt=Nu[Nt]),Bt!==Nt){switch(Nt){case Ka:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=Nt}},setLocked:function(Nt){W=Nt},setClear:function(Nt){Ct!==Nt&&(Ct=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){W=!1,ut=null,Bt=null,Ct=null,pt=!1}}}function r(){let W=!1,pt=null,ut=null,Bt=null,Ct=null,Nt=null,jt=null,ae=null,wt=null;return{setTest:function(ne){W||(ne?X(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ne){pt!==ne&&!W&&(i.stencilMask(ne),pt=ne)},setFunc:function(ne,ye,Ht){(ut!==ne||Bt!==ye||Ct!==Ht)&&(i.stencilFunc(ne,ye,Ht),ut=ne,Bt=ye,Ct=Ht)},setOp:function(ne,ye,Ht){(Nt!==ne||jt!==ye||ae!==Ht)&&(i.stencilOp(ne,ye,Ht),Nt=ne,jt=ye,ae=Ht)},setLocked:function(ne){W=ne},setClear:function(ne){wt!==ne&&(i.clearStencil(ne),wt=ne)},reset:function(){W=!1,pt=null,ut=null,Bt=null,Ct=null,Nt=null,jt=null,ae=null,wt=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},g={},m={},u=new WeakMap,d=[],M=null,p=!1,f=null,E=null,S=null,x=null,v=null,b=null,_=null,y=new Qt(0,0,0),P=0,w=!1,T=null,A=null,G=null,L=null,C=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,D=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=D>=1):z.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=D>=2);let O=null,k={},q=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),H=new Xe().fromArray(q),j=new Xe().fromArray(st);function tt(W,pt,ut,Bt){let Ct=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(W,Nt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ut;jt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(pt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Nt}let $={};$[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Vr),Rt(!1),xt(vc),X(i.CULL_FACE),Et(pr);function X(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function gt(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Gt(W,pt){return m[W]!==pt?(i.bindFramebuffer(W,pt),m[W]=pt,W===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=pt),W===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function vt(W,pt){let ut=d,Bt=!1;if(W){ut=u.get(pt),ut===void 0&&(ut=[],u.set(pt,ut));let Ct=W.textures;if(ut.length!==Ct.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,jt=Ct.length;Nt<jt;Nt++)ut[Nt]=i.COLOR_ATTACHMENT0+Nt;ut.length=Ct.length,Bt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(ut)}function zt(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let Xt={[mr]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};Xt[ru]=i.MIN,Xt[su]=i.MAX;let ht={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[_u]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(W,pt,ut,Bt,Ct,Nt,jt,ae,wt,ne){if(W===pr){p===!0&&(gt(i.BLEND),p=!1);return}if(p===!1&&(X(i.BLEND),p=!0),W!==eu){if(W!==f||ne!==w){if((E!==mr||v!==mr)&&(i.blendEquation(i.FUNC_ADD),E=mr,v=mr),ne)switch(W){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",W);break}else switch(W){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",W);break}S=null,x=null,b=null,_=null,y.set(0,0,0),P=0,f=W,w=ne}return}Ct=Ct||pt,Nt=Nt||ut,jt=jt||Bt,(pt!==E||Ct!==v)&&(i.blendEquationSeparate(Xt[pt],Xt[Ct]),E=pt,v=Ct),(ut!==S||Bt!==x||Nt!==b||jt!==_)&&(i.blendFuncSeparate(ht[ut],ht[Bt],ht[Nt],ht[jt]),S=ut,x=Bt,b=Nt,_=jt),(ae.equals(y)===!1||wt!==P)&&(i.blendColor(ae.r,ae.g,ae.b,wt),y.copy(ae),P=wt),f=W,w=!1}function bt(W,pt){W.side===Me?gt(i.CULL_FACE):X(i.CULL_FACE);let ut=W.side===pn;pt&&(ut=!ut),Rt(ut),W.blending===is&&W.transparent===!1?Et(pr):Et(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let Bt=W.stencilWrite;o.setTest(Bt),Bt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Zt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function xt(W){W!==jh?(X(i.CULL_FACE),W!==A&&(W===vc?i.cullFace(i.BACK):W===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),A=W}function Yt(W){W!==G&&(F&&i.lineWidth(W),G=W)}function Zt(W,pt,ut){W?(X(i.POLYGON_OFFSET_FILL),(L!==pt||C!==ut)&&(L=pt,C=ut,a.getReversed()&&(pt=-pt,ut=-ut),i.polygonOffset(pt,ut))):gt(i.POLYGON_OFFSET_FILL)}function pe(W){W?X(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function xe(W){W===void 0&&(W=i.TEXTURE0+U-1),O!==W&&(i.activeTexture(W),O=W)}function oe(W,pt,ut){ut===void 0&&(O===null?ut=i.TEXTURE0+U-1:ut=O);let Bt=k[ut];Bt===void 0&&(Bt={type:void 0,texture:void 0},k[ut]=Bt),(Bt.type!==W||Bt.texture!==pt)&&(O!==ut&&(i.activeTexture(ut),O=ut),i.bindTexture(W,pt||$[W]),Bt.type=W,Bt.texture=pt)}function J(){let W=k[O];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function _e(){try{i.texSubImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function ue(){try{i.texStorage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function B(){try{i.texStorage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function R(){try{i.texImage2D(...arguments)}catch(W){fe("WebGLState:",W)}}function it(){try{i.texImage3D(...arguments)}catch(W){fe("WebGLState:",W)}}function Mt(W){return g[W]!==void 0?g[W]:i.getParameter(W)}function mt(W,pt){g[W]!==pt&&(i.pixelStorei(W,pt),g[W]=pt)}function Lt(W){H.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),H.copy(W))}function Ot(W){j.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),j.copy(W))}function ft(W,pt){let ut=c.get(pt);ut===void 0&&(ut=new WeakMap,c.set(pt,ut));let Bt=ut.get(W);Bt===void 0&&(Bt=i.getUniformBlockIndex(pt,W.name),i.uniformBlockBinding(pt,Bt,Bt),ut.set(W,Bt))}function dt(W,pt,ut){let Ct=c.get(pt).get(W);l[Ct]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ut),l[Ct]=ut)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},O=null,k={},m={},l={},u=new WeakMap,d=[],M=null,p=!1,f=null,E=null,S=null,x=null,v=null,b=null,_=null,y=new Qt(0,0,0),P=0,w=!1,T=null,A=null,G=null,L=null,C=null,H.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:X,disable:gt,bindFramebuffer:Gt,drawBuffers:vt,useProgram:zt,setBlending:Et,setMaterial:bt,setFlipSided:Rt,setCullFace:xt,setLineWidth:Yt,setPolygonOffset:Zt,setScissorTest:pe,activeTexture:xe,bindTexture:oe,unbindTexture:J,compressedTexImage2D:Ie,compressedTexImage3D:Vt,texImage2D:R,texImage3D:it,pixelStorei:mt,getParameter:Mt,updateUBOMapping:ft,uniformBlockBinding:dt,texStorage2D:ue,texStorage3D:B,texSubImage2D:_e,texSubImage3D:Pt,compressedTexSubImage2D:ze,compressedTexSubImage3D:ie,scissor:Lt,viewport:Ot,reset:Dt}}function n1(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,g=new Set,m,u=new WeakMap,d=new Set,M=new FinalizationRegistry(B=>d.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,R){return p?new OffscreenCanvas(B,R):Ls("canvas")}function E(B,R,it){let Mt=1,mt=ue(B);if((mt.width>it||mt.height>it)&&(Mt=it/Math.max(mt.width,mt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Lt=Math.floor(Mt*mt.width),Ot=Math.floor(Mt*mt.height);m===void 0&&(m=f(Lt,Ot));let ft=R?f(Lt,Ot):m;return ft.width=Lt,ft.height=Ot,ft.getContext("2d").drawImage(B,0,0,Lt,Ot),le("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Lt+"x"+Ot+")."),ft}else return"data"in B&&le("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function S(B){return B.generateMipmaps}function x(B){i.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,R,it,Mt,mt,Lt=!1){if(B!==null){if(i[B]!==void 0)return i[B];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ot;Mt&&(Ot=t.get("EXT_texture_norm16"),Ot||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=R;if(R===i.RED&&(it===i.FLOAT&&(ft=i.R32F),it===i.HALF_FLOAT&&(ft=i.R16F),it===i.UNSIGNED_BYTE&&(ft=i.R8),it===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.R16_EXT),it===i.SHORT&&Ot&&(ft=Ot.R16_SNORM_EXT)),R===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.R8UI),it===i.UNSIGNED_SHORT&&(ft=i.R16UI),it===i.UNSIGNED_INT&&(ft=i.R32UI),it===i.BYTE&&(ft=i.R8I),it===i.SHORT&&(ft=i.R16I),it===i.INT&&(ft=i.R32I)),R===i.RG&&(it===i.FLOAT&&(ft=i.RG32F),it===i.HALF_FLOAT&&(ft=i.RG16F),it===i.UNSIGNED_BYTE&&(ft=i.RG8),it===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RG16_EXT),it===i.SHORT&&Ot&&(ft=Ot.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RG8UI),it===i.UNSIGNED_SHORT&&(ft=i.RG16UI),it===i.UNSIGNED_INT&&(ft=i.RG32UI),it===i.BYTE&&(ft=i.RG8I),it===i.SHORT&&(ft=i.RG16I),it===i.INT&&(ft=i.RG32I)),R===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),it===i.UNSIGNED_INT&&(ft=i.RGB32UI),it===i.BYTE&&(ft=i.RGB8I),it===i.SHORT&&(ft=i.RGB16I),it===i.INT&&(ft=i.RGB32I)),R===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),it===i.UNSIGNED_INT&&(ft=i.RGBA32UI),it===i.BYTE&&(ft=i.RGBA8I),it===i.SHORT&&(ft=i.RGBA16I),it===i.INT&&(ft=i.RGBA32I)),R===i.RGB&&(it===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGB16_EXT),it===i.SHORT&&Ot&&(ft=Ot.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),R===i.RGBA){let dt=Lt?Ps:Ce.getTransfer(mt);it===i.FLOAT&&(ft=i.RGBA32F),it===i.HALF_FLOAT&&(ft=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ft=dt===Oe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Ot&&(ft=Ot.RGBA16_EXT),it===i.SHORT&&Ot&&(ft=Ot.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(B,R){let it;return B?R===null||R===ii||R===_r?it=i.DEPTH24_STENCIL8:R===Zn?it=i.DEPTH32F_STENCIL8:R===ss&&(it=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ii||R===_r?it=i.DEPTH_COMPONENT24:R===Zn?it=i.DEPTH_COMPONENT32F:R===ss&&(it=i.DEPTH_COMPONENT16),it}function y(B,R){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==on&&B.minFilter!==En?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function P(B){let R=new WeakRef(B);n.get(B).__ref=R,d.add(R),M.register(B,R,R)}function w(B){let R=n.get(B).__ref;R!==void 0&&(d.delete(R),M.unregister(R))}function T(B){G(B.target)}function A(B){L(B.target)}function G(B){B.removeEventListener("dispose",T),w(B),U(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&g.delete(B)}function L(B){B.removeEventListener("dispose",A),w(B),D(B)}function C(){for(let B of d){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):G(R))}d.clear(),g.clear()}function U(B){let R=n.get(B);if(R.__webglInit===void 0)return;let it=B.source,Mt=u.get(it);if(Mt){let mt=Mt[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&F(B),Object.keys(Mt).length===0&&u.delete(it)}n.remove(B)}function F(B){let R=n.get(B);i.deleteTexture(R.__webglTexture);let it=B.source,Mt=u.get(it);delete Mt[R.__cacheKey],a.memory.textures--}function D(B){let R=n.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let it=B.depthTexture;if(it&&it.renderTarget===B&&G(it),B.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(R.__webglFramebuffer[mt]))for(let Lt=0;Lt<R.__webglFramebuffer[mt].length;Lt++)i.deleteFramebuffer(R.__webglFramebuffer[mt][Lt]);else i.deleteFramebuffer(R.__webglFramebuffer[mt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let mt=0;mt<R.__webglFramebuffer.length;mt++)i.deleteFramebuffer(R.__webglFramebuffer[mt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let mt=0;mt<R.__webglColorRenderbuffer.length;mt++)R.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[mt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Mt=B.textures;for(let mt=0,Lt=Mt.length;mt<Lt;mt++){let Ot=n.get(Mt[mt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(Mt[mt])}n.remove(B)}let z=0;function O(){z=0}function k(){return z}function q(B){z=B}function st(){let B=z;return B>=r.maxTextures&&le("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,B}function H(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function j(B,R){let it=n.get(B);if(B.isVideoTexture&&ze(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&it.__version!==B.version){let Mt=B.image;if(Mt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(it,B,R);return}}else B.isExternalTexture&&(it.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+R)}function tt(B,R){let it=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){bt(it,B,R);return}else B.isExternalTexture&&(it.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+R)}function $(B,R){let it=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&it.__version!==B.version){bt(it,B,R);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+R)}function X(B,R){let it=n.get(B);if(B.version>0&&it.__version!==B.version){Rt(it,B,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+R)}let gt={[Hr]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Gt={[on]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},vt={[wu]:i.NEVER,[zc]:i.ALWAYS,[Tu]:i.LESS,[Oc]:i.LEQUAL,[Au]:i.EQUAL,[Bc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function zt(B,R){if(R.type===Zn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===En||R.magFilter===Uo||R.magFilter===oa||R.magFilter===Ii||R.minFilter===En||R.minFilter===Uo||R.minFilter===oa||R.minFilter===Ii)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,gt[R.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,gt[R.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,gt[R.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Gt[R.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Gt[R.minFilter]),R.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,vt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===on||R.minFilter!==oa&&R.minFilter!==Ii||R.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Xt(B,R){let it=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",T),P(R));let Mt=R.source,mt=u.get(Mt);mt===void 0&&(mt={},u.set(Mt,mt));let Lt=H(R);if(Lt!==B.__cacheKey){mt[Lt]===void 0&&(mt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),mt[Lt].usedTimes++;let Ot=mt[B.__cacheKey];Ot!==void 0&&(mt[B.__cacheKey].usedTimes--,Ot.usedTimes===0&&F(R)),B.__cacheKey=Lt,B.__webglTexture=mt[Lt].texture}return it}function ht(B,R,it){return Math.floor(Math.floor(B/it)/R)}function Et(B,R,it,Mt){let Lt=B.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,it,Mt,R.data);else{Lt.sort((W,pt)=>W.start-pt.start);let Ot=0;for(let W=1;W<Lt.length;W++){let pt=Lt[Ot],ut=Lt[W],Bt=pt.start+pt.count,Ct=ht(ut.start,R.width,4),Nt=ht(pt.start,R.width,4);ut.start<=Bt+1&&Ct===Nt&&ht(ut.start+ut.count-1,R.width,4)===Ct?pt.count=Math.max(pt.count,ut.start+ut.count-pt.start):(++Ot,Lt[Ot]=ut)}Lt.length=Ot+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let W=0,pt=Lt.length;W<pt;W++){let ut=Lt[W],Bt=Math.floor(ut.start/4),Ct=Math.ceil(ut.count/4),Nt=Bt%R.width,jt=Math.floor(Bt/R.width),ae=Ct,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(i.TEXTURE_2D,0,Nt,jt,ae,wt,it,Mt,R.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function bt(B,R,it){let Mt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Mt=i.TEXTURE_3D);let mt=Xt(B,R),Lt=R.source;e.bindTexture(Mt,B.__webglTexture,i.TEXTURE0+it);let Ot=n.get(Lt);if(Lt.version!==Ot.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let wt=Ce.getPrimaries(Ce.workingColorSpace),ne=R.colorSpace===Li?null:Ce.getPrimaries(R.colorSpace),ye=R.colorSpace===Li||wt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let dt=E(R.image,!1,r.maxTextureSize);dt=ie(R,dt);let Dt=s.convert(R.format,R.colorSpace),W=s.convert(R.type),pt=b(R.internalFormat,Dt,W,R.normalized,R.colorSpace,R.isVideoTexture);zt(Mt,R);let ut,Bt=R.mipmaps,Ct=R.isVideoTexture!==!0,Nt=Ot.__version===void 0||mt===!0,jt=Lt.dataReady,ae=y(R,dt);if(R.isDepthTexture)pt=_(R.format===Pi,R.type),Nt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,pt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,pt,dt.width,dt.height,0,Dt,W,null));else if(R.isDataTexture)if(Bt.length>0){Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,ae,pt,Bt[0].width,Bt[0].height);for(let wt=0,ne=Bt.length;wt<ne;wt++)ut=Bt[wt],Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,Dt,W,ut.data):e.texImage2D(i.TEXTURE_2D,wt,pt,ut.width,ut.height,0,Dt,W,ut.data);R.generateMipmaps=!1}else Ct?(Nt&&e.texStorage2D(i.TEXTURE_2D,ae,pt,dt.width,dt.height),jt&&Et(R,dt,Dt,W)):e.texImage2D(i.TEXTURE_2D,0,pt,dt.width,dt.height,0,Dt,W,dt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ct&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,pt,Bt[0].width,Bt[0].height,dt.depth);for(let wt=0,ne=Bt.length;wt<ne;wt++)if(ut=Bt[wt],R.format!==si)if(Dt!==null)if(Ct){if(jt)if(R.layerUpdates.size>0){let ye=Jc(ut.width,ut.height,R.format,R.type);for(let Ht of R.layerUpdates){let De=ut.data.subarray(Ht*ye/ut.data.BYTES_PER_ELEMENT,(Ht+1)*ye/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Ht,ut.width,ut.height,1,Dt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ut.width,ut.height,dt.depth,Dt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,pt,ut.width,ut.height,dt.depth,0,ut.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ut.width,ut.height,dt.depth,Dt,W,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,pt,ut.width,ut.height,dt.depth,0,Dt,W,ut.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,ae,pt,Bt[0].width,Bt[0].height);for(let wt=0,ne=Bt.length;wt<ne;wt++)ut=Bt[wt],R.format!==si?Dt!==null?Ct?jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,pt,ut.width,ut.height,0,ut.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,Dt,W,ut.data):e.texImage2D(i.TEXTURE_2D,wt,pt,ut.width,ut.height,0,Dt,W,ut.data)}else if(R.isDataArrayTexture)if(Ct){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,pt,dt.width,dt.height,dt.depth),jt)if(R.layerUpdates.size>0){let wt=Jc(dt.width,dt.height,R.format,R.type);for(let ne of R.layerUpdates){let ye=dt.data.subarray(ne*wt/dt.data.BYTES_PER_ELEMENT,(ne+1)*wt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,dt.width,dt.height,1,Dt,W,ye)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Dt,W,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,dt.width,dt.height,dt.depth,0,Dt,W,dt.data);else if(R.isData3DTexture)Ct?(Nt&&e.texStorage3D(i.TEXTURE_3D,ae,pt,dt.width,dt.height,dt.depth),jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Dt,W,dt.data)):e.texImage3D(i.TEXTURE_3D,0,pt,dt.width,dt.height,dt.depth,0,Dt,W,dt.data);else if(R.isFramebufferTexture){if(Nt)if(Ct)e.texStorage2D(i.TEXTURE_2D,ae,pt,dt.width,dt.height);else{let wt=dt.width,ne=dt.height;for(let ye=0;ye<ae;ye++)e.texImage2D(i.TEXTURE_2D,ye,pt,wt,ne,0,Dt,W,null),wt>>=1,ne>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let wt=i.canvas;if(wt.hasAttribute("layoutsubtree")||wt.setAttribute("layoutsubtree","true"),dt.parentNode!==wt){wt.appendChild(dt),g.add(R),wt.onpaint=ne=>{let ye=ne.changedElements;for(let Ht of g)ye.includes(Ht.image)&&(Ht.needsUpdate=!0)},wt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let ye=i.RGBA,Ht=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,Ht,De,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Ct&&Nt){let wt=ue(Bt[0]);e.texStorage2D(i.TEXTURE_2D,ae,pt,wt.width,wt.height)}for(let wt=0,ne=Bt.length;wt<ne;wt++)ut=Bt[wt],Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Dt,W,ut):e.texImage2D(i.TEXTURE_2D,wt,pt,Dt,W,ut);R.generateMipmaps=!1}else if(Ct){if(Nt){let wt=ue(dt);e.texStorage2D(i.TEXTURE_2D,ae,pt,wt.width,wt.height)}jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,W,dt)}else e.texImage2D(i.TEXTURE_2D,0,pt,Dt,W,dt);S(R)&&R.mipmapsAutoUpdate===!0&&x(Mt),Ot.__version=Lt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Rt(B,R,it){if(R.image.length!==6)return;let Mt=Xt(B,R),mt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+it);let Lt=n.get(mt);if(mt.version!==Lt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+it);let Ot=Ce.getPrimaries(Ce.workingColorSpace),ft=R.colorSpace===Li?null:Ce.getPrimaries(R.colorSpace),dt=R.colorSpace===Li||Ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Dt=R.isCompressedTexture||R.image[0].isCompressedTexture,W=R.image[0]&&R.image[0].isDataTexture,pt=[];for(let Ht=0;Ht<6;Ht++)!Dt&&!W?pt[Ht]=E(R.image[Ht],!0,r.maxCubemapSize):pt[Ht]=W?R.image[Ht].image:R.image[Ht],pt[Ht]=ie(R,pt[Ht]);let ut=pt[0],Bt=s.convert(R.format,R.colorSpace),Ct=s.convert(R.type),Nt=b(R.internalFormat,Bt,Ct,R.normalized,R.colorSpace),jt=R.isVideoTexture!==!0,ae=Lt.__version===void 0||Mt===!0,wt=mt.dataReady,ne=y(R,ut);zt(i.TEXTURE_CUBE_MAP,R);let ye;if(R.isDepthTexture){if(Nt=_(R.format===Pi,R.type),ae)if(jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ut.width,ut.height);else for(let Ht=0;Ht<6;Ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,ut.width,ut.height,0,Bt,Ct,null)}else if(Dt){jt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,ut.width,ut.height);for(let Ht=0;Ht<6;Ht++){ye=pt[Ht].mipmaps;for(let De=0;De<ye.length;De++){let $e=ye[De];R.format!==si?Bt!==null?jt?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,0,0,$e.width,$e.height,Bt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,Nt,$e.width,$e.height,0,$e.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,0,0,$e.width,$e.height,Bt,Ct,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De,Nt,$e.width,$e.height,0,Bt,Ct,$e.data)}}}else{if(ye=R.mipmaps,jt&&ae){ye.length>0&&ne++;let Ht=ue(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,Ht.width,Ht.height)}for(let Ht=0;Ht<6;Ht++)if(W){jt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,pt[Ht].width,pt[Ht].height,Bt,Ct,pt[Ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,pt[Ht].width,pt[Ht].height,0,Bt,Ct,pt[Ht].data);for(let De=0;De<ye.length;De++){let In=ye[De].image[Ht].image;jt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,0,0,In.width,In.height,Bt,Ct,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,Nt,In.width,In.height,0,Bt,Ct,In.data)}}else{jt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,0,0,Bt,Ct,pt[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0,Nt,Bt,Ct,pt[Ht]);for(let De=0;De<ye.length;De++){let $e=ye[De];jt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,0,0,Bt,Ct,$e.image[Ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,De+1,Nt,Bt,Ct,$e.image[Ht])}}}S(R)&&R.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Lt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function xt(B,R,it,Mt,mt,Lt){let Ot=s.convert(it.format,it.colorSpace),ft=s.convert(it.type),dt=b(it.internalFormat,Ot,ft,it.normalized,it.colorSpace),Dt=n.get(R),W=n.get(it);if(W.__renderTarget=R,!Dt.__hasExternalTextures){let pt=Math.max(1,R.width>>Lt),ut=Math.max(1,R.height>>Lt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Lt,dt,pt,ut,R.depth,0,Ot,ft,null):e.texImage2D(mt,Lt,dt,pt,ut,0,Ot,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Pt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,mt,W.__webglTexture,0,_e(R)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,mt,W.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(B,R,it){if(i.bindRenderbuffer(i.RENDERBUFFER,B),R.depthBuffer){let Mt=R.depthTexture,mt=Mt&&Mt.isDepthTexture?Mt.type:null,Lt=_(R.stencilBuffer,mt),Ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(R),Lt,R.width,R.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(R),Lt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,B)}else{let Mt=R.textures;for(let mt=0;mt<Mt.length;mt++){let Lt=Mt[mt],Ot=s.convert(Lt.format,Lt.colorSpace),ft=s.convert(Lt.type),dt=b(Lt.internalFormat,Ot,ft,Lt.normalized,Lt.colorSpace);Pt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(R),dt,R.width,R.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(R),dt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,dt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(B,R,it){let Mt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(R.depthTexture);mt.__renderTarget=R;let Lt=Mt?R.depthTexture.image[0]:R.depthTexture.image;(!mt.__webglTexture||Lt.width!==R.width||Lt.height!==R.height)&&(Lt.width=R.width,Lt.height=R.height,R.depthTexture.needsUpdate=!0),Mt?X(R.depthTexture,0):j(R.depthTexture,0);let Ot=mt.__webglTexture,ft=_e(R),dt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Dt=R.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ei)Pt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,dt,Ot,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,dt,Ot,0);else if(R.depthTexture.format===Pi)Pt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,dt,Ot,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,dt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(B){let R=n.get(B),it=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let Mt=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Mt){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Mt.removeEventListener("dispose",mt)};Mt.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=Mt}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(it)for(let Mt=0;Mt<6;Mt++)Zt(R.__webglFramebuffer[Mt],B,Mt);else B.texture.mipmaps.length>0?Zt(R.__webglFramebuffer[0],B,0):Zt(R.__webglFramebuffer,B,0);else if(it){R.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Mt]),R.__webglDepthbuffer[Mt]===void 0)R.__webglDepthbuffer[Mt]=i.createRenderbuffer(),Yt(R.__webglDepthbuffer[Mt],B,!1);else{let mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=R.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Lt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Yt(R.__webglDepthbuffer,B,!1);else{let mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(B,R,it){let Mt=n.get(B);R!==void 0&&xt(Mt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&pe(B)}function oe(B){let R=B.texture,it=n.get(B),Mt=n.get(R);B.addEventListener("dispose",A),P(B);let mt=B.textures,Lt=B.isWebGLCubeRenderTarget===!0,Ot=mt.length>1;if(Ot||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=R.version,a.memory.textures++),Lt){it.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(R.mipmaps.length>0){it.__webglFramebuffer[ft]=[];for(let dt=0;dt<R.mipmaps.length;dt++)it.__webglFramebuffer[ft][dt]=i.createFramebuffer()}else it.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(R.mipmaps.length>0){it.__webglFramebuffer=[];for(let ft=0;ft<R.mipmaps.length;ft++)it.__webglFramebuffer[ft]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let ft=0,dt=mt.length;ft<dt;ft++){let Dt=n.get(mt[ft]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Pt(B)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ft=0;ft<mt.length;ft++){let dt=mt[ft];it.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let Dt=s.convert(dt.format,dt.colorSpace),W=s.convert(dt.type),pt=b(dt.internalFormat,Dt,W,dt.normalized,dt.colorSpace,B.isXRRenderTarget===!0),ut=_e(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,pt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(it.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,R);for(let ft=0;ft<6;ft++)if(R.mipmaps.length>0)for(let dt=0;dt<R.mipmaps.length;dt++)xt(it.__webglFramebuffer[ft][dt],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt);else xt(it.__webglFramebuffer[ft],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(R)?x(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ft=0,dt=mt.length;ft<dt;ft++){let Dt=mt[ft],W=n.get(Dt),pt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,W.__webglTexture),zt(pt,Dt),xt(it.__webglFramebuffer,B,Dt,i.COLOR_ATTACHMENT0+ft,pt,0),S(Dt)&&x(pt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ft=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Mt.__webglTexture),zt(ft,R),R.mipmaps.length>0)for(let dt=0;dt<R.mipmaps.length;dt++)xt(it.__webglFramebuffer[dt],B,R,i.COLOR_ATTACHMENT0,ft,dt);else xt(it.__webglFramebuffer,B,R,i.COLOR_ATTACHMENT0,ft,0);S(R)?x(ft):R.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&pe(B)}function J(B){let R=B.textures;for(let it=0,Mt=R.length;it<Mt;it++){let mt=R[it];if(S(mt)&&mt.mipmapsAutoUpdate===!0){let Lt=v(B),Ot=n.get(mt).__webglTexture;e.bindTexture(Lt,Ot),x(Lt),e.unbindTexture()}}}let Ie=[];function Vt(B){if(B.samples>0){if(Pt(B)===!1){let R=B.textures,it=B.width,Mt=B.height,mt=i.COLOR_BUFFER_BIT,Lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(B),ft=R.length>1;if(ft)for(let Dt=0;Dt<R.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<R.length;Dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let W=n.get(R[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,it,Mt,0,0,it,Mt,mt,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ie.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Dt=0;Dt<R.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);let W=n.get(R[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function _e(B){return Math.min(r.maxSamples,B.samples)}function Pt(B){let R=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ze(B){let R=a.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function ie(B,R){let it=B.colorSpace,Mt=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||it!==Is&&it!==Li&&(Ce.getTransfer(it)===Oe?(Mt!==si||mt!==An)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",it)),R}function ue(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=O,this.getTextureUnits=k,this.setTextureUnits=q,this.setTexture2D=j,this.setTexture2DArray=tt,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=xe,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Pt,this.dispose=C}function i1(i,t){function e(n,r=Li){let s,a=Ce.getTransfer(r);if(n===An)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pc)return i.BYTE;if(n===Lc)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===si)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===zo)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===la)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===la)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===Yo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===qo||n===Jo||n===Ko||n===$o||n===fa||n===jo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zo||n===qo)return a===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ko)return s.COMPRESSED_R11_EAC;if(n===$o)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return s.COMPRESSED_RG11_EAC;if(n===jo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qo||n===tl||n===el||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qo)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===dl)return a===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===_l||n===da||n===vl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:r1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends ei{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,m=null,u=null,d=null,M=typeof XRWebGLBinding<"u",p=new rh,f={},E=e.getContextAttributes(),S=null,x=null,v=[],b=[],_=new Tt,y=null,P=null,w=new xn;w.viewport=new Xe;let T=new xn;T.viewport=new Xe;let A=[w,T],G=new Po,L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=v[H];return j===void 0&&(j=new Jr,v[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=v[H];return j===void 0&&(j=new Jr,v[H]=j),j.getGripSpace()},this.getHand=function(H){let j=v[H];return j===void 0&&(j=new Jr,v[H]=j),j.getHandSpace()};function U(H){let j=b.indexOf(H.inputSource);if(j===-1)return;let tt=v[j];tt!==void 0&&(tt.update(H.inputSource,H.frame,c||a),tt.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",D);for(let H=0;H<v.length;H++){let j=b[H];j!==null&&(b[H]=null,v[H].disconnect(j))}L=null,C=null,p.reset();for(let H in f)delete f[H];if(t.setRenderTarget(S),u=null,m=null,g=null,r=null,x=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),P!==null){let H=P.camera;H.fov=P.fov,H.zoom=P.zoom,H.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",F),r.addEventListener("inputsourceschange",D),E.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,$=null,X=null;E.depth&&(X=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=E.stencil?Pi:Ei,$=E.stencil?_r:ii);let gt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:s};g=this.getBinding(),m=g.createProjectionLayer(gt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new Un(m.textureWidth,m.textureHeight,{format:si,type:An,depthTexture:new Ai(m.textureWidth,m.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let tt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,tt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Un(u.framebufferWidth,u.framebufferHeight,{format:si,type:An,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),st.setContext(r),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(H){for(let j=0;j<H.removed.length;j++){let tt=H.removed[j],$=b.indexOf(tt);$>=0&&(b[$]=null,v[$].disconnect(tt))}for(let j=0;j<H.added.length;j++){let tt=H.added[j],$=b.indexOf(tt);if($===-1){for(let gt=0;gt<v.length;gt++)if(gt>=b.length){b.push(tt),$=gt;break}else if(b[gt]===null){b[gt]=tt,$=gt;break}if($===-1)break}let X=v[$];X&&X.connect(tt)}}function z(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let j=H.near,tt=H.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(tt=p.depthFar)),G.near=T.near=w.near=j,G.far=T.far=w.far=tt,(L!==G.near||C!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,C=G.far),G.layers.mask=H.layers.mask|6,w.layers.mask=G.layers.mask&-5,T.layers.mask=G.layers.mask&-3;let $=H.parent,X=G.cameras;z(G,$);for(let gt=0;gt<X.length;gt++)z(X[gt],$);G.projectionMatrix.copy(w.projectionMatrix),G.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&H.isPerspectiveCamera&&(P={camera:H,fov:H.fov,zoom:H.zoom}),O(H,G,$)};function O(H,j,tt){tt===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(tt.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(H){l=H,m!==null&&(m.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(H){return f[H]};let k=null;function q(H,j){if(h=j.getViewerPose(c||a),d=j,h!==null){let tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let $=!1;tt.length!==G.cameras.length&&(G.cameras.length=0,$=!0);for(let vt=0;vt<tt.length;vt++){let zt=tt[vt],Xt=null;if(u!==null)Xt=u.getViewport(zt);else{let Et=g.getViewSubImage(m,zt);Xt=Et.viewport,vt===0&&(t.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(x))}let ht=A[vt];ht===void 0&&(ht=new xn,ht.layers.enable(vt),ht.viewport=new Xe,A[vt]=ht),ht.matrix.fromArray(zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),vt===0&&(G.matrix.copy(ht.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),$===!0&&G.cameras.push(ht)}let X=r.enabledFeatures;if(X&&X.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){g=n.getBinding();let vt=g.getDepthInformation(tt[0]);vt&&vt.isValid&&vt.texture&&p.init(vt,r.renderState)}if(X&&X.includes("camera-access")&&M){t.state.unbindTexture(),g=n.getBinding();for(let vt=0;vt<tt.length;vt++){let zt=tt[vt].camera;if(zt){let Xt=f[zt];Xt||(Xt=new Gs,f[zt]=Xt);let ht=g.getCameraImage(zt);Xt.sourceTexture=ht}}}}for(let tt=0;tt<v.length;tt++){let $=b[tt],X=v[tt];$!==null&&X!==void 0&&X.update($,j,c||a)}k&&k(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),d=null}let st=new df;st.setAnimationLoop(q),this.setAnimationLoop=function(H){k=H},this.dispose=function(){}}},a1=new Be,bf=new me;bf.set(-1,0,0,0,1,0,0,0,1);function o1(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Yc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,E,S,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(p,f):f.isMeshLambertMaterial?(s(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(p,f),g(p,f)):f.isMeshPhongMaterial?(s(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(p,f),m(p,f),f.isMeshPhysicalMaterial&&u(p,f,x)):f.isMeshMatcapMaterial?(s(p,f),d(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),M(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,E,S):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===pn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===pn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=t.get(f),S=E.envMap,x=E.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bf),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,S){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=S*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function g(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function u(p,f,E){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let E=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function l1(i,t,e,n){let r={},s={};function a(E,S){let x=S.program;n.uniformBlockBinding(E,x,r[E.id])}function o(E,S){let x=r[E.id];x===void 0&&(d(E),x=l(E),r[E.id]=x,E.addEventListener("dispose",p));let v=S.program;n.updateUBOMapping(E,v);let b=t.render.frame;s[E.id]!==b&&(c(E),s[E.id]=b)}function l(E){let S=i.createBuffer(),x=E.__size,v=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,v),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(E){let S=r[E.id],x=E.uniforms,v=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,_=x.length;b<_;b++){let y=x[b];if(Array.isArray(y))for(let P=0,w=y.length;P<w;P++)h(y[P],b,P,v);else h(y,b,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,S,x,v){if(m(E,S,x,v)===!0){let b=E.__offset,_=E.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){let w=_[P],T=M(w,!0);g(w,E.__data,y),y+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else g(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function g(E,S,x){typeof E=="number"||typeof E=="boolean"?S[x]=E:E.isMatrix3?(S[x]=E.elements[0],S[x+1]=E.elements[1],S[x+2]=E.elements[2],S[x+3]=0,S[x+4]=E.elements[3],S[x+5]=E.elements[4],S[x+6]=E.elements[5],S[x+7]=0,S[x+8]=E.elements[6],S[x+9]=E.elements[7],S[x+10]=E.elements[8],S[x+11]=0):ArrayBuffer.isView(E)?S.set(E.subarray(0,S.length-x),x):E.toArray(S,x)}function m(E,S,x,v){let b=E.value,_=S+"_"+x;if(Array.isArray(b)){v[_]===void 0&&(v[_]=[]);let y=v[_],P=!1;for(let w=0;w<b.length;w++)u(b[w],y,w)===!0&&(P=!0);return P}return u(b,v,_)}function u(E,S,x){if(S[x]===void 0)return typeof E=="number"||typeof E=="boolean"?S[x]=E:ArrayBuffer.isView(E)?S[x]=E.slice():S[x]=E.clone(),!0;{let v=S[x];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return S[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function d(E){let S=E.uniforms,x=0,v=16;for(let _=0,y=S.length;_<y;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let w=0,T=P.length;w<T;w++){let A=P[w],G=Array.isArray(A.value)?A.value:[A.value],L=Array.isArray(S[_])||Array.isArray(A.value),C=x;for(let F=0,D=G.length;F<D;F++){let z=G[F],O=M(z,L),k=x%v,q=k%O.boundary,st=k+q;x+=q,st!==0&&v-st<O.storage&&(x+=v-st),F===0&&(C=x),x+=O.storage}let U=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new U((x-C)/Float32Array.BYTES_PER_ELEMENT),A.__offset=C}}let b=x%v;return b>0&&(x+=v-b),E.__size=x,E.__cache={},this}function M(E,S){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):le("WebGLRenderer: Unsupported uniform value type.",E),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(E){let S=E.target;S.removeEventListener("dispose",p),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(let E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:a,update:o,dispose:f}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function h1(){return di===null&&(di=new Os(c1,16,16,ji,ri),di.name="DFG_LUT",di.minFilter=En,di.magFilter=En,di.wrapS=Hn,di.wrapT=Hn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ml=class{constructor(t={}){let{canvas:e=Pu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:u=An}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=u,p=new Set([Vo,Go,ko]),f=new Set([An,ii,ss,_r,Oo,Bo]),E=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},v=null,b=null,_=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,A=null,G=null,L=null,C=null;this._outputColorSpace=dn;let U=0,F=0,D=null,z=-1,O=null,k=new Xe,q=new Xe,st=null,H=new Qt(0),j=0,tt=e.width,$=e.height,X=1,gt=null,Gt=null,vt=new Xe(0,0,tt,$),zt=new Xe(0,0,tt,$),Xt=!1,ht=new Wi,Et=new co,bt=!1,Rt=!1,xt=new Be,Yt=new Y,Zt=new Xe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function oe(){return D===null?X:1}let J=n;function Ie(I,K){return e.getContext(I,K)}let Vt,_e,Pt,ze,ie,ue,B,R,it,Mt,mt,Lt,Ot,ft,dt,Dt,W,pt,ut,Bt,Ct,Nt,jt;try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),J===null){let K="webgl2";if(J=Ie(K,I),J===null)throw Ie(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(I){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),fe("WebGLRenderer: "+I.message),I}function ae(){Vt=new Mg(J),Vt.init(),Ct=new i1(J,Vt),_e=new hg(J,Vt,t,Ct),Pt=new e1(J,Vt),_e.reversedDepthBuffer&&m&&Pt.buffers.depth.setReversed(!0),G=J.createFramebuffer(),L=J.createFramebuffer(),C=J.createFramebuffer(),ze=new Eg(J),ie=new G_,ue=new n1(J,Vt,Pt,ie,_e,Ct,ze),B=new yg(w),R=new Tp(J),Nt=new lg(J,R),it=new Sg(J,R,ze,Nt),Mt=new Tg(J,it,R,Nt,ze),pt=new wg(J,_e,ue),dt=new ug(ie),mt=new k_(w,B,Vt,_e,Nt,dt),Lt=new o1(w,ie),Ot=new H_,ft=new J_(Vt),W=new og(w,B,Pt,Mt,d,l),Dt=new t1(w,Mt,_e),jt=new l1(J,ze,_e,Pt),ut=new cg(J,Vt,ze),Bt=new bg(J,Vt,ze),ze.programs=mt.programs,w.capabilities=_e,w.extensions=Vt,w.properties=ie,w.renderLists=Ot,w.shadowMap=Dt,w.state=Pt,w.info=ze}M!==An&&(P=new Rg(M,e.width,e.height,o,r,s));let wt=new sh(w,J);this.xr=wt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let I=Vt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Vt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(tt,$,!1))},this.getSize=function(I){return I.set(tt,$)},this.setSize=function(I,K,ct=!0){if(wt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=I,$=K,e.width=Math.floor(I*X),e.height=Math.floor(K*X),ct===!0&&(e.style.width=I+"px",e.style.height=K+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(tt*X,$*X).floor()},this.setDrawingBufferSize=function(I,K,ct){tt=I,$=K,X=ct,e.width=Math.floor(I*ct),e.height=Math.floor(K*ct),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(M===An){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(k)},this.getViewport=function(I){return I.copy(vt)},this.setViewport=function(I,K,ct,rt){I.isVector4?vt.set(I.x,I.y,I.z,I.w):vt.set(I,K,ct,rt),Pt.viewport(k.copy(vt).multiplyScalar(oe()).round())},this.getScissor=function(I){return I.copy(zt)},this.setScissor=function(I,K,ct,rt){I.isVector4?zt.set(I.x,I.y,I.z,I.w):zt.set(I,K,ct,rt),Pt.scissor(q.copy(zt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(I){Pt.setScissorTest(Xt=I)},this.setOpaqueSort=function(I){gt=I},this.setTransparentSort=function(I){Gt=I},this.getClearColor=function(I){return I.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ct=!0){let rt=0;if(I){let at=!1;if(D!==null){let Ut=D.texture.format;at=p.has(Ut)}if(at){let Ut=D.texture.type,qt=f.has(Ut),Ft=W.getClearColor(),kt=W.getClearAlpha(),Kt=Ft.r,de=Ft.g,Ae=Ft.b;qt?(E[0]=Kt,E[1]=de,E[2]=Ae,E[3]=kt,J.clearBufferuiv(J.COLOR,0,E)):(S[0]=Kt,S[1]=de,S[2]=Ae,S[3]=kt,J.clearBufferiv(J.COLOR,0,S))}else rt|=J.COLOR_BUFFER_BIT}K&&(rt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(rt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&J.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),A=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),W.dispose(),Ot.dispose(),ft.dispose(),ue.dispose(),ie.dispose(),B.dispose(),Mt.dispose(),it.dispose(),Nt.dispose(),jt.dispose(),mt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Mr),wt.removeEventListener("sessionend",Sr),ai.stop()};function ne(I){I.preventDefault(),Gc("WebGLRenderer: Context Lost."),T=!0}function ye(){Gc("WebGLRenderer: Context Restored."),T=!1;let I=ze.autoReset,K=Dt.enabled,ct=Dt.autoUpdate,rt=Dt.needsUpdate,at=Dt.type;ae(),ze.autoReset=I,Dt.enabled=K,Dt.autoUpdate=ct,Dt.needsUpdate=rt,Dt.type=at}function Ht(I){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function De(I){let K=I.target;K.removeEventListener("dispose",De),$e(K)}function $e(I){In(I),ie.remove(I)}function In(I){let K=ie.get(I).programs;K!==void 0&&(K.forEach(function(ct){mt.releaseProgram(ct)}),I.isShaderMaterial&&mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ct,rt,at,Ut){K===null&&(K=pe);let qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ft=ba(I,K,ct,rt,at);Pt.setMaterial(rt,qt);let kt=ct.index,Kt=1;if(rt.wireframe===!0){if(kt=it.getWireframeAttribute(ct),kt===void 0)return;Kt=2}let de=ct.drawRange,Ae=ct.attributes.position,Jt=de.start*Kt,Re=(de.start+de.count)*Kt;Ut!==null&&(Jt=Math.max(Jt,Ut.start*Kt),Re=Math.min(Re,(Ut.start+Ut.count)*Kt)),kt!==null?(Jt=Math.max(Jt,0),Re=Math.min(Re,kt.count)):Ae!=null&&(Jt=Math.max(Jt,0),Re=Math.min(Re,Ae.count));let Ye=Re-Jt;if(Ye<0||Ye===1/0)return;Nt.setup(at,rt,Ft,ct,kt);let N,Z=ut;if(kt!==null&&(N=R.get(kt),Z=Bt,Z.setIndex(N)),at.isMesh)rt.wireframe===!0?(Pt.setLineWidth(rt.wireframeLinewidth*oe()),Z.setMode(J.LINES)):Z.setMode(J.TRIANGLES);else if(at.isLine){let Q=rt.linewidth;Q===void 0&&(Q=1),Pt.setLineWidth(Q*oe()),at.isLineSegments?Z.setMode(J.LINES):at.isLineLoop?Z.setMode(J.LINE_LOOP):Z.setMode(J.LINE_STRIP)}else at.isPoints?Z.setMode(J.POINTS):at.isSprite&&Z.setMode(J.TRIANGLES);if(at.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Z.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Q=at._multiDrawStarts,V=at._multiDrawCounts,et=at._multiDrawCount,nt=kt?R.get(kt).bytesPerElement:1,yt=ie.get(rt).currentProgram.getUniforms();for(let St=0;St<et;St++)yt.setValue(J,"_gl_DrawID",St),Z.render(Q[St]/nt,V[St])}else if(at.isInstancedMesh)Z.renderInstances(Jt,Ye,at.count);else if(ct.isInstancedBufferGeometry){let Q=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,V=Math.min(ct.instanceCount,Q);Z.renderInstances(Jt,Ye,V)}else Z.render(Jt,Ye)};function ya(I,K,ct,rt){A!==null&&I.isNodeMaterial&&A.setObject(rt,I),bt===!0&&dt.setState(I,ct,!1),I.transparent===!0&&I.side===Me&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,nr(I,K,rt),I.side=$i,I.needsUpdate=!0,nr(I,K,rt),I.side=Me):nr(I,K,rt)}this.compile=function(I,K,ct=null){ct===null&&(ct=I),A!==null&&A.renderStart(I,K,ct),b=ft.get(ct),b.init(K),y.push(b),ct.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),I!==ct&&I.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),b.setupLights(),A!==null&&A.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,bt=dt.init(this.clippingPlanes,Rt),bt===!0&&dt.setGlobalState(this.clippingPlanes,K),A!==null&&Dt.render(b.state.shadowsArray,ct,K);let rt=new Set;return I.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ut=at.material;if(Ut)if(Array.isArray(Ut))for(let qt=0;qt<Ut.length;qt++){let Ft=Ut[qt];ya(Ft,ct,K,at),rt.add(Ft)}else ya(Ut,ct,K,at),rt.add(Ut)}),b=y.pop(),A!==null&&A.renderEnd(),rt},this.compileAsync=function(I,K,ct=null){let rt=this.compile(I,K,ct);return new Promise(at=>{function Ut(){if(rt.forEach(function(qt){let kt=ie.get(qt).currentProgram;(kt===void 0||kt.isReady())&&rt.delete(qt)}),rt.size===0){at(I);return}setTimeout(Ut,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let hn=null;function Ma(I){hn&&hn(I)}function Mr(){ai.stop()}function Sr(){ai.start()}let ai=new df;ai.setAnimationLoop(Ma),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(I){hn=I,wt.setAnimationLoop(I),I===null?ai.stop():ai.start()},wt.addEventListener("sessionstart",Mr),wt.addEventListener("sessionend",Sr),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;A!==null&&A.renderStart(I,K);let ct=wt.enabled===!0&&wt.isPresenting===!0,rt=P!==null&&(D===null||ct)&&P.begin(w,D);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(K),K=wt.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,K,D),b=ft.get(I,y.length),b.init(K),b.state.textureUnits=ue.getTextureUnits(),y.push(b),xt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Et.setFromArrayCamera(K):ht.setFromProjectionMatrix(xt,Wn,K.reversedDepth),Rt=this.localClippingEnabled,bt=dt.init(this.clippingPlanes,Rt),v=Ot.get(I,_.length),v.init(),_.push(v),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let qt=w.xr.getDepthSensingMesh();qt!==null&&ps(qt,K,-1/0,w.sortObjects)}ps(I,K,0,w.sortObjects),v.finish(),A!==null&&A.updateLights(b.state.lightsArray),w.sortObjects===!0&&v.sort(gt,Gt),xe=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,xe&&W.addToRenderList(v,I),this.info.autoReset===!0&&this.info.reset(),bt===!0&&dt.beginShadows();let at=b.state.shadowsArray;if(Dt.render(at,I,K),bt===!0&&dt.endShadows(),(rt&&P.hasRenderPass())===!1){let qt=v.opaque,Ft=v.transmissive;if(b.setupLights(),K.isArrayCamera){let kt=K.cameras;if(Ft.length>0)for(let Kt=0,de=kt.length;Kt<de;Kt++){let Ae=kt[Kt];mi(qt,Ft,I,Ae)}xe&&W.render(I);for(let Kt=0,de=kt.length;Kt<de;Kt++){let Ae=kt[Kt];br(v,I,Ae,Ae.viewport)}}else Ft.length>0&&mi(qt,Ft,I,K),xe&&W.render(I),br(v,I,K)}D!==null&&F===0&&(ue.updateMultisampleRenderTarget(D),ue.updateRenderTargetMipmap(D)),rt&&P.end(w),I.isScene===!0&&I.onAfterRender(w,I,K),Nt.resetDefaultState(),z=-1,O=null,y.pop(),y.length>0?(b=y[y.length-1],ue.setTextureUnits(b.state.textureUnits),bt===!0&&dt.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,A!==null&&A.renderEnd()};function ps(I,K,ct,rt){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let qt=K.isArrayCamera?Et:ht;if(!I.frustumCulled||I.intersectsFrustum(qt)){rt&&Zt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(xt);let Ft=Mt.update(I),kt=I.material;kt.visible&&v.push(I,Ft,kt,ct,Zt.z,null,K)}}else if(I.isMesh||I.isLine||I.isPoints){let qt=K.isArrayCamera?Et:ht;if(!I.frustumCulled||I.intersectsFrustum(qt)){let Ft=Mt.update(I),kt=I.material;if(rt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Zt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Zt.copy(Ft.boundingSphere.center)),Zt.applyMatrix4(I.matrixWorld).applyMatrix4(xt)),Array.isArray(kt)){let Kt=Ft.groups;for(let de=0,Ae=Kt.length;de<Ae;de++){let Jt=Kt[de],Re=kt[Jt.materialIndex];Re&&Re.visible&&v.push(I,Ft,Re,ct,Zt.z,Jt,K)}}else kt.visible&&v.push(I,Ft,kt,ct,Zt.z,null,K)}}}let Ut=I.children;for(let qt=0,Ft=Ut.length;qt<Ft;qt++)ps(Ut[qt],K,ct,rt)}function br(I,K,ct,rt){let{opaque:at,transmissive:Ut,transparent:qt}=I;b.setupLightsView(ct),bt===!0&&dt.setGlobalState(w.clippingPlanes,ct),rt&&Pt.viewport(k.copy(rt)),at.length>0&&er(at,K,ct),Ut.length>0&&er(Ut,K,ct),qt.length>0&&er(qt,K,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function mi(I,K,ct,rt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[rt.id]===void 0){let Jt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[rt.id]=new Un(1,1,{generateMipmaps:!0,type:Jt?ri:An,minFilter:Ii,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Ut=b.state.transmissionRenderTarget[rt.id],qt=rt.viewport||k;Ut.setSize(qt.z*w.transmissionResolutionScale,qt.w*w.transmissionResolutionScale);let Ft=w.getRenderTarget(),kt=w.getActiveCubeFace(),Kt=w.getActiveMipmapLevel();w.setRenderTarget(Ut),w.getClearColor(H),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),xe&&W.render(ct);let de=w.toneMapping;w.toneMapping=fi;let Ae=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),b.setupLightsView(rt),bt===!0&&dt.setGlobalState(w.clippingPlanes,rt),er(I,ct,rt),ue.updateMultisampleRenderTarget(Ut),ue.updateRenderTargetMipmap(Ut),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Re=0,Ye=K.length;Re<Ye;Re++){let N=K[Re],{object:Z,geometry:Q,material:V,group:et}=N;if(V.side===Me&&Z.layers.test(rt.layers)){let nt=V.side;V.side=pn,V.needsUpdate=!0,Sa(Z,ct,rt,Q,V,et),V.side=nt,V.needsUpdate=!0,Jt=!0}}Jt===!0&&(ue.updateMultisampleRenderTarget(Ut),ue.updateRenderTargetMipmap(Ut))}w.setRenderTarget(Ft,kt,Kt),w.setClearColor(H,j),Ae!==void 0&&(rt.viewport=Ae),w.toneMapping=de}function er(I,K,ct){let rt=K.isScene===!0?K.overrideMaterial:null;for(let at=0,Ut=I.length;at<Ut;at++){let qt=I[at],{object:Ft,geometry:kt,group:Kt}=qt,de=qt.material;de.allowOverride===!0&&rt!==null&&(de=rt),Ft.layers.test(ct.layers)&&Sa(Ft,K,ct,kt,de,Kt)}}function Sa(I,K,ct,rt,at,Ut){A!==null&&at.isNodeMaterial&&A.setObject(I,at),I.onBeforeRender(w,K,ct,rt,at,Ut),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),at.onBeforeRender(w,K,ct,rt,I,Ut),at.transparent===!0&&at.side===Me&&at.forceSinglePass===!1?(at.side=pn,at.needsUpdate=!0,w.renderBufferDirect(ct,K,rt,at,I,Ut),at.side=$i,at.needsUpdate=!0,w.renderBufferDirect(ct,K,rt,at,I,Ut),at.side=Me):w.renderBufferDirect(ct,K,rt,at,I,Ut),I.onAfterRender(w,K,ct,rt,at,Ut)}function ms(I){let K=0;for(let ct of I)ct.texture!==null&&K++;return K}function nr(I,K,ct){K.isScene!==!0&&(K=pe);let rt=ie.get(I),at=b.state.lights,Ut=b.state.shadowsArray,qt=at.state.version,Ft=mt.getParameters(I,at.state,Ut,K,ct,b.state.lightProbeGridArray),kt=mt.getProgramCacheKey(Ft),Kt=rt.programs;rt.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?K.environment:null,rt.fog=K.fog;let de=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;rt.envMap=B.get(I.envMap||rt.environment,de),rt.envMapRotation=rt.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Kt===void 0&&(I.addEventListener("dispose",De),Kt=new Map,rt.programs=Kt,rt.programVariants=new Map);let Ae=Kt.get(kt);if(Ae!==void 0){if(rt.currentProgram===Ae&&rt.lightsStateVersion===qt)return Er(I,Ft),Ae}else Ft.uniforms=mt.getUniforms(I),A!==null&&I.isNodeMaterial&&A.build(I,ct,Ft),I.onBeforeCompile(Ft,w),Ae=mt.acquireProgram(Ft,kt),Kt.set(kt,Ae),rt.uniforms=Ft.uniforms;let Jt=rt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=dt.uniform),Er(I,Ft),rt.needsLights=Ui(I),rt.lightsStateVersion=qt,rt.needsLights&&(Jt.ambientLightColor.value=at.state.ambient,Jt.lightProbe.value=at.state.probe,Jt.sunLights.value=at.state.sun,Jt.sunLightShadows.value=at.state.sunShadow,Jt.directionalLights.value=at.state.directional,Jt.directionalLightShadows.value=at.state.directionalShadow,Jt.spotLights.value=at.state.spot,Jt.spotLightShadows.value=at.state.spotShadow,Jt.rectAreaLights.value=at.state.rectArea,Jt.ltc_1.value=at.state.rectAreaLTC1,Jt.ltc_2.value=at.state.rectAreaLTC2,Jt.pointLights.value=at.state.point,Jt.pointLightShadows.value=at.state.pointShadow,Jt.hemisphereLights.value=at.state.hemi,Jt.sunShadowMatrix.value=at.state.sunShadowMatrix,Jt.sunShadowCascade.value=at.state.sunShadowCascade,Jt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Jt.spotLightMatrix.value=at.state.spotLightMatrix,Jt.spotLightMap.value=at.state.spotLightMap,Jt.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=ms(b.state.lightProbeGridArray),rt.currentProgram=Ae,rt.uniformsList=null,Ae}function Pl(I,K,ct,rt,at){let Ut=ie.get(I),qt=Ut.currentProgram.id+","+rt+","+at,Ft=Ut.programVariants.get(qt);return Ft===void 0?(Ft=nr(I,K,ct),Ut.programVariants.set(qt,Ft)):(Ut.currentProgram=Ft,Ut.uniformsList=null,Ut.outputColorSpace=rt,Ut.toneMapping=at),Ft}function Ni(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=as.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Er(I,K){let ct=ie.get(I);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function ba(I,K,ct,rt,at){K.isScene!==!0&&(K=pe),ue.resetTextureUnits();let Ut=K.fog,qt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?K.environment:null,Ft=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ce.workingColorSpace,kt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Kt=B.get(rt.envMap||qt,kt),de=rt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ae=!!ct.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Jt=!!ct.morphAttributes.position,Re=!!ct.morphAttributes.normal,Ye=!!ct.morphAttributes.color,N=fi;rt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(N=w.toneMapping);let Z=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Q=Z!==void 0?Z.length:0,V=ie.get(rt),et=b.state.lights;if(bt===!0&&(Rt===!0||I!==O)){let te=I===O&&rt.id===z;dt.setState(rt,I,te)}let nt=!1,yt=!1;rt.version===V.__version?V.needsLights&&V.lightsStateVersion!==et.state.version||at.isBatchedMesh&&V.batching===!1||!at.isBatchedMesh&&V.batching===!0||at.isBatchedMesh&&V.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&V.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&V.instancing===!1||!at.isInstancedMesh&&V.instancing===!0||at.isSkinnedMesh&&V.skinning===!1||!at.isSkinnedMesh&&V.skinning===!0||at.isInstancedMesh&&V.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&V.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&V.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&V.instancingMorph===!1&&at.morphTexture!==null||V.envMap!==Kt||rt.fog===!0&&V.fog!==Ut||V.numClippingPlanes!==void 0&&(V.numClippingPlanes!==dt.numPlanes||V.numIntersection!==dt.numIntersection)||V.vertexAlphas!==de||V.vertexTangents!==Ae||V.morphTargets!==Jt||V.morphNormals!==Re||V.morphColors!==Ye||V.morphTargetsCount!==Q||V.numLightProbeGrids!==ms(b.state.lightProbeGridArray)?nt=!0:(V.outputColorSpace!==Ft||V.toneMapping!==N)&&(yt=!0):(nt=!0,V.__version=rt.version);let St=V.currentProgram;(nt===!0||yt===!0)&&(St=yt===!0?Pl(rt,K,at,Ft,N):nr(rt,K,at),A&&rt.isNodeMaterial&&A.onUpdateProgram(rt,St,V));let It=!1,At=!1,se=!1,_t=St.getUniforms(),ot=V.uniforms;if(Pt.useProgram(St.program)&&(It=!0,At=!0,se=!0),rt.id!==z&&(z=rt.id,At=!0),It||O!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),_t.setValue(J,"projectionMatrix",I.projectionMatrix),_t.setValue(J,"viewMatrix",I.matrixWorldInverse);let he=_t.map.cameraPosition;he!==void 0&&he.setValue(J,Yt.setFromMatrixPosition(I.matrixWorld)),_e.logarithmicDepthBuffer&&_t.setValue(J,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&_t.setValue(J,"isOrthographic",I.isOrthographicCamera===!0),O!==I&&(O=I,At=!0,se=!0)}if(V.needsLights&&(et.state.sunShadowMap.length>0&&_t.setValue(J,"sunShadowMap",et.state.sunShadowMap,ue),et.state.directionalShadowMap.length>0&&_t.setValue(J,"directionalShadowMap",et.state.directionalShadowMap,ue),et.state.spotShadowMap.length>0&&_t.setValue(J,"spotShadowMap",et.state.spotShadowMap,ue),et.state.pointShadowMap.length>0&&_t.setValue(J,"pointShadowMap",et.state.pointShadowMap,ue)),at.isSkinnedMesh){_t.setOptional(J,at,"bindMatrix"),_t.setOptional(J,at,"bindMatrixInverse");let te=at.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),_t.setValue(J,"boneTexture",te.boneTexture,ue))}at.isBatchedMesh&&(_t.setOptional(J,at,"batchingTexture"),_t.setValue(J,"batchingTexture",at._matricesTexture,ue),_t.setOptional(J,at,"batchingIdTexture"),_t.setValue(J,"batchingIdTexture",at._indirectTexture,ue),_t.setOptional(J,at,"batchingColorTexture"),at._colorsTexture!==null&&_t.setValue(J,"batchingColorTexture",at._colorsTexture,ue));let $t=ct.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&pt.update(at,ct,St),(At||V.receiveShadow!==at.receiveShadow)&&(V.receiveShadow=at.receiveShadow,_t.setValue(J,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&K.environment!==null&&(ot.envMapIntensity.value=K.environmentIntensity),ot.dfgLUT!==void 0&&(ot.dfgLUT.value=h1()),At){if(_t.setValue(J,"toneMappingExposure",w.toneMappingExposure),V.needsLights&&Ea(ot,se),Ut&&rt.fog===!0&&Lt.refreshFogUniforms(ot,Ut),Lt.refreshMaterialUniforms(ot,rt,X,$,b.state.transmissionRenderTarget[I.id]),V.needsLights&&V.numLightProbeGrids>0){let te=x,he=0;for(let ve of b.state.lightProbeGridArray)ve.texture!==null&&(te.textures[he]=ve.texture,te.min[he]=ve.boundingBox.min,te.max[he]=ve.boundingBox.max,te.resolution[he]=ve.resolution,he++);for(let ve in te)te[ve].length=he;ot.probesSH.value=te.textures,ot.probesMin.value=te.min,ot.probesMax.value=te.max,ot.probesResolution.value=te.resolution}as.upload(J,Ni(V),ot,ue)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(as.upload(J,Ni(V),ot,ue),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&_t.setValue(J,"center",at.center),_t.setValue(J,"modelViewMatrix",at.modelViewMatrix),_t.setValue(J,"normalMatrix",at.normalMatrix),_t.setValue(J,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let te=rt.uniformsGroups;for(let he=0,ve=te.length;he<ve;he++){let Ge=te[he];jt.update(Ge,St),jt.bind(Ge,St)}}return St}function Ea(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.sunLights.needsUpdate=K,I.sunLightShadows.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Ui(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(I,K,ct){let rt=ie.get(I);rt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),ie.get(I.texture).__webglTexture=K,ie.get(I.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ct,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ct=ie.get(I);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ct=0){D=I,U=K,F=ct;let rt=null,at=!1,Ut=!1;if(I){let Ft=ie.get(I);if(Ft.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(J.FRAMEBUFFER,Ft.__webglFramebuffer),k.copy(I.viewport),q.copy(I.scissor),st=I.scissorTest,Pt.viewport(k),Pt.scissor(q),Pt.setScissorTest(st),z=-1;return}else if(Ft.__webglFramebuffer===void 0)ue.setupRenderTarget(I);else if(Ft.__hasExternalTextures)ue.rebindTextures(I,ie.get(I.texture).__webglTexture,ie.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let de=I.depthTexture;if(Ft.__boundDepthTexture!==de){if(de!==null&&ie.has(de)&&(I.width!==de.image.width||I.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(I)}}let kt=I.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);let Kt=ie.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Kt[K])?rt=Kt[K][ct]:rt=Kt[K],at=!0):I.samples>0&&ue.useMultisampledRTT(I)===!1?rt=ie.get(I).__webglMultisampledFramebuffer:Array.isArray(Kt)?rt=Kt[ct]:rt=Kt,k.copy(I.viewport),q.copy(I.scissor),st=I.scissorTest}else k.copy(vt).multiplyScalar(X).floor(),q.copy(zt).multiplyScalar(X).floor(),st=Xt;if(ct!==0&&(rt=G),Pt.bindFramebuffer(J.FRAMEBUFFER,rt)&&Pt.drawBuffers(I,rt),Pt.viewport(k),Pt.scissor(q),Pt.setScissorTest(st),at){let Ft=ie.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ft.__webglTexture,ct)}else if(Ut){let Ft=K;for(let kt=0;kt<I.textures.length;kt++){let Kt=ie.get(I.textures[kt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+kt,Kt.__webglTexture,ct,Ft)}}else if(I!==null&&ct!==0){let Ft=ie.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ft.__webglTexture,ct)}z=-1};function Fi(I){let K=ie.get(I);return(K.__readFormat!==I.format||K.__readType!==I.type)&&(K.__readFormat=I.format,K.__readType=I.type,K.__formatReadable=_e.textureFormatReadable(I.format),K.__typeReadable=_e.textureTypeReadable(I.type)),K}this.readRenderTargetPixels=function(I,K,ct,rt,at,Ut,qt,Ft=0){if(!(I&&I.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt){Pt.bindFramebuffer(J.FRAMEBUFFER,kt);try{let Kt=I.textures[Ft],de=Kt.format,Ae=Kt.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let Jt=Fi(Kt);if(Jt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-rt&&ct>=0&&ct<=I.height-at&&J.readPixels(K,ct,rt,at,Ct.convert(de),Ct.convert(Ae),Ut)}finally{let Kt=D!==null?ie.get(D).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(I,K,ct,rt,at,Ut,qt,Ft=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt)if(K>=0&&K<=I.width-rt&&ct>=0&&ct<=I.height-at){Pt.bindFramebuffer(J.FRAMEBUFFER,kt);let Kt=I.textures[Ft],de=Kt.format,Ae=Kt.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ft);let Jt=Fi(Kt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Re),J.bufferData(J.PIXEL_PACK_BUFFER,Ut.byteLength,J.STREAM_READ),J.readPixels(K,ct,rt,at,Ct.convert(de),Ct.convert(Ae),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Ye=D!==null?ie.get(D).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,Ye);let N=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Du(J,N,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Re),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ut),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Re),J.deleteSync(N),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ct=0){let rt=Math.pow(2,-ct),at=Math.floor(I.image.width*rt),Ut=Math.floor(I.image.height*rt),qt=K!==null?K.x:0,Ft=K!==null?K.y:0;ue.setTexture2D(I,0),J.copyTexSubImage2D(J.TEXTURE_2D,ct,0,0,qt,Ft,at,Ut),Pt.unbindTexture()},this.copyTextureToTexture=function(I,K,ct=null,rt=null,at=0,Ut=0){let qt,Ft,kt,Kt,de,Ae,Jt,Re,Ye,N=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(ct!==null)qt=ct.max.x-ct.min.x,Ft=ct.max.y-ct.min.y,kt=ct.isBox3?ct.max.z-ct.min.z:1,Kt=ct.min.x,de=ct.min.y,Ae=ct.isBox3?ct.min.z:0;else{let _t=Math.pow(2,-at);qt=Math.floor(N.width*_t),Ft=Math.floor(N.height*_t),I.isDataArrayTexture?kt=N.depth:I.isData3DTexture?kt=Math.floor(N.depth*_t):kt=1,Kt=0,de=0,Ae=0}rt!==null?(Jt=rt.x,Re=rt.y,Ye=rt.z):(Jt=0,Re=0,Ye=0);let Z=Ct.convert(K.format),Q=Ct.convert(K.type),V;K.isData3DTexture?(ue.setTexture3D(K,0),V=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ue.setTexture2DArray(K,0),V=J.TEXTURE_2D_ARRAY):(ue.setTexture2D(K,0),V=J.TEXTURE_2D),Pt.activeTexture(J.TEXTURE0),Pt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),Pt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Pt.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);let et=Pt.getParameter(J.UNPACK_ROW_LENGTH),nt=Pt.getParameter(J.UNPACK_IMAGE_HEIGHT),yt=Pt.getParameter(J.UNPACK_SKIP_PIXELS),St=Pt.getParameter(J.UNPACK_SKIP_ROWS),It=Pt.getParameter(J.UNPACK_SKIP_IMAGES);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,N.width),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,N.height),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,Kt),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,de),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,Ae);let At=I.isDataArrayTexture||I.isData3DTexture,se=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let _t=ie.get(I),ot=ie.get(K),$t=ie.get(_t.__renderTarget),te=ie.get(ot.__renderTarget);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,$t.__webglFramebuffer),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let he=0;he<kt;he++)At&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ie.get(I).__webglTexture,at,Ae+he),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ie.get(K).__webglTexture,Ut,Ye+he)),J.blitFramebuffer(Kt,de,Kt+qt,de+Ft,Jt,Re,Jt+qt,Re+Ft,J.DEPTH_BUFFER_BIT,J.NEAREST);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(at!==0||I.isRenderTargetTexture||ie.has(I)){let _t=ie.get(I),ot=ie.get(K);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,L),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,C);for(let $t=0;$t<kt;$t++)At?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,_t.__webglTexture,at,Ae+$t):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,_t.__webglTexture,at),se?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ot.__webglTexture,Ut,Ye+$t):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ot.__webglTexture,Ut),at!==0?J.blitFramebuffer(Kt,de,Kt+qt,de+Ft,Jt,Re,Jt+qt,Re+Ft,J.COLOR_BUFFER_BIT,J.NEAREST):se?J.copyTexSubImage3D(V,Ut,Jt,Re,Ye+$t,Kt,de,qt,Ft):J.copyTexSubImage2D(V,Ut,Jt,Re,Kt,de,qt,Ft);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else se?I.isDataTexture||I.isData3DTexture?J.texSubImage3D(V,Ut,Jt,Re,Ye,qt,Ft,kt,Z,Q,N.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(V,Ut,Jt,Re,Ye,qt,Ft,kt,Z,N.data):J.texSubImage3D(V,Ut,Jt,Re,Ye,qt,Ft,kt,Z,Q,N):I.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ut,Jt,Re,qt,Ft,Z,Q,N.data):I.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ut,Jt,Re,N.width,N.height,Z,N.data):J.texSubImage2D(J.TEXTURE_2D,Ut,Jt,Re,qt,Ft,Z,Q,N);Pt.pixelStorei(J.UNPACK_ROW_LENGTH,et),Pt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,nt),Pt.pixelStorei(J.UNPACK_SKIP_PIXELS,yt),Pt.pixelStorei(J.UNPACK_SKIP_ROWS,St),Pt.pixelStorei(J.UNPACK_SKIP_IMAGES,It),Ut===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&J.generateMipmap(V),Pt.unbindTexture()},this.initRenderTarget=function(I){ie.get(I).__webglFramebuffer===void 0&&ue.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ue.setTextureCube(I,0):I.isData3DTexture?ue.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ue.setTexture2DArray(I,0):ue.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){U=0,F=0,D=null,Pt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Ef={type:"change"},oh={type:"start"},Tf={type:"end"},El=new Ti,wf=new bn,u1=Math.cos(70*zn.DEG2RAD),rn=new Y,Rn=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ah=1e-6,wl=class extends sa{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:ni.ROTATE,TWO:ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new Nn,this._lastTargetPosition=new Y,this._quat=new Nn().setFromUnitVectors(t.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new es,this._sphericalDelta=new es,this._scale=1,this._panOffset=new Y,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new Y,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d1.bind(this),this._onPointerDown=f1.bind(this),this._onPointerUp=p1.bind(this),this._onContextMenu=M1.bind(this),this._onMouseWheel=_1.bind(this),this._onKeyDown=v1.bind(this),this._onTouchStart=x1.bind(this),this._onTouchMove=y1.bind(this),this._onMouseDown=m1.bind(this),this._onMouseMove=g1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=b1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ef),this.update(),this.state=Ne.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),r<-Math.PI?r+=Rn:r>Math.PI&&(r-=Rn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=rn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new Y(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<u1?this.object.lookAt(this.target):(wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(wf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ah||this._lastTargetPosition.distanceToSquared(this.target)>ah?(this.dispatchEvent(Ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;rn.copy(r).sub(this.target);let s=rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function f1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function d1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function p1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tf),this.state=Ne.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function m1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ne.DOLLY;break;case Yn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}break;case Yn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(oh)}function g1(i){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function _1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(i.preventDefault(),this.dispatchEvent(oh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tf))}function v1(i){this.enabled!==!1&&this._handleKeyDown(i)}function x1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ni.ROTATE:if(this.enableRotate===!1){this.state=Ne.NONE;break}this._handleTouchStartRotate(i),this.state=Ne.TOUCH_ROTATE;break;case ni.PAN:if(this.enablePan===!1){this.state=Ne.NONE;break}this._handleTouchStartPan(i),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ne.TOUCH_DOLLY_PAN;break;case ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(oh)}function y1(i){switch(this._trackPointer(i),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ne.NONE}}function M1(i){this.enabled!==!1&&i.preventDefault()}function S1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lh=new bn,Tl=new fr,cs=new Tt,ch=new Y,Al=class extends wl{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Yn.PAN,MIDDLE:Yn.DOLLY,RIGHT:Yn.ROTATE},this.touches={ONE:ni.PAN,TWO:ni.DOLLY_ROTATE},this._panWorldStart=new Y}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;lh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();cs.x=(t.clientX-n.left)/n.width*2-1,cs.y=-((t.clientY-n.top)/n.height)*2+1,Tl.setFromCamera(cs,this.object),Tl.ray.intersectPlane(lh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();cs.x=(t.clientX-n.left)/n.width*2-1,cs.y=-((t.clientY-n.top)/n.height)*2+1,Tl.setFromCamera(cs,this.object),Tl.ray.intersectPlane(lh,ch)&&(ch.sub(this._panWorldStart),this._panOffset.copy(ch).negate(),this.update())}};var Rl=class extends hr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ln;t.deleteAttribute("uv");let e=new Zi({side:pn}),n=new Zi,r=new na(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Qe(t,n,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new be(t,hs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new be(t,hs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new be(t,hs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new be(t,hs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new be(t,hs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new be(t,hs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function hs(i){return new $s({color:0,emissive:16777215,emissiveIntensity:i})}function Qi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let g=i[h],m=0,u=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in g.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(g.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in g.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(g.morphAttributes[d]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=g.index.count;else if(g.attributes.position!==void 0)d=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,g=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let d=0;d<u.count;++d)g.push(u.getX(d)+h);h+=i[m].attributes.position.count}l.setIndex(g)}for(let h in s){let g=Af(s[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<g;++m){let u=[];for(let M=0;M<a[h].length;++M)u.push(a[h][M][m]);let d=Af(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Af(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Dn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let g=l/e;for(let m=0,u=h.count;m<u;m++)for(let d=0;d<e;d++){let M=h.getComponent(m,d);o.setComponent(m+g,d,M)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function Cf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],g=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),d=Math.pow(10,u),M=m*d;for(let f=0;f<s;f++){let E=n?n.getX(f):f,S="";for(let x=0,v=o.length;x<v;x++){let b=o[x],_=i.getAttribute(b),y=_.itemSize;for(let P=0;P<y;P++)S+=`${Math.trunc(_[g[P]](E)*d+M)},`}S in e?h.push(e[S]):(l.push(E),e[S]=a,h.push(a),a++)}let p=i.clone();for(let f in i.attributes)p.setAttribute(f,Rf(i.attributes[f],l,c));for(let f in i.morphAttributes)p.morphAttributes[f]=i.morphAttributes[f].map(E=>Rf(E,l,c));return p.setIndex(h),p}function Rf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var fh={aniso:8,scene:null};function qn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function ge(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new zs(a);return o.colorSpace=dn,o.anisotropy=fh.aniso,o.wrapS=o.wrapT=s?Hn:Hr,o.repeat.set(n||1,r||1),o}function re(i,t){var e=new Zi(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function uh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function Pf(i,t,e){var n=uh(t,i),r=uh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Cl=new Qt;function Le(){this.p=[],this.n=[],this.c=[]}Le.prototype={tri:function(i,t,e,n){var r=Pf(i,t,e);Cl.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Cl.r,Cl.g,Cl.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],g=[i,e,s],m=[i,n,r],u=[t,n,r],d=[t,n,s],M=[i,n,s];return this.quad(g,h,d,M,a),this.quad(c,l,m,u,a),this.quad(h,c,u,d,a),this.quad(l,g,M,m,a),this.quad(M,d,u,m,o||a),this.quad(l,c,h,g,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=uh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],g=function(m,u,d){return[m[0]+l[0]*u+h[0]*d,m[1]+l[1]*u+h[1]*d,m[2]+l[2]*u+h[2]*d]};return this.quad(g(i,-1,-1),g(i,1,-1),g(t,1,-1),g(t,-1,-1),n),this.quad(g(i,1,-1),g(i,1,1),g(t,1,1),g(t,1,-1),n),this.quad(g(i,1,1),g(i,-1,1),g(t,-1,1),g(t,1,1),n),this.quad(g(i,-1,1),g(i,-1,-1),g(t,-1,-1),g(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Ve;t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("color",new ce(this.c,3));var e=new be(t,re("#ffffff",Object.assign({vertexColors:!0,side:Me,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Ue(){this.p=[],this.n=[],this.u=[]}Ue.prototype={tri:function(i,t,e,n,r,s){var a=Pf(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Ve;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("normal",new ce(this.n,3)),e.setAttribute("uv",new ce(this.u,2));var n=new be(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var hh=null,If={};function xa(i){return hh=hh||ge(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,7),t.fillRect(0,n-8,e,5);for(var r=4;r<e;r+=16)t.fillRect(r,0,5,n)},1,1),If[i]=If[i]||re(i,{map:hh,transparent:!0,depthWrite:!1,side:Me,roughness:.6})}function Je(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var lt=13,sn="#f1efea";var yr="#403c39",kn="#d9822b",Lf="#c4232a";function Cn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#8b8174"),a.addColorStop(.45,"#5d5449"),a.addColorStop(1,"#423a32")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Di(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Di.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function g(C,U,F,D){Cn(s,h.x(C),h.y(D),(U-C)*r,(D-F)*r,n.dark)}function m(C,U,F,D,z){h.rect(C,U,F,D,z)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;g(t-o/2,t-o/2+u-.2,l+2.6,l+8),g(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),g(t-o/2+u+.1,t+o/2,l+.1,l+8),g(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var d=o*.38,M=n.flip?t+o/2-d:t-o/2,p=n.flip?t-o/2:t-o/2+d+.45;g(M,M+d,l+2.7,l+7.7),g(M,M+d,l+8.15,l+c),g(M,M+d,l+.2,l+2.3),g(p,p+o-d-.45,l+.2,l+2.3),g(p,p+o-d-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var f=0;f<3;f++){var E=t-o/2+f*o/3+(f?.22:0),S=t-o/2+(f+1)*o/3-(f<2?.22:0);g(E,S,l+.2,l+2.3),g(E,S,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var x=o*.36,v=t-x/2-.35,b=t+x/2+.35;g(t-o/2,v,l+.2,l+3.1),g(t-o/2,v,l+3.6,l+c),g(b,t+o/2,l+.2,l+3.1),g(b,t+o/2,l+3.6,l+c),g(t-x/2+.3,t+x/2-.3,l+.4,l+3.1),g(t-x/2+.3,t+x/2-.3,l+3.6,l+8.2),g(t-x/2+.3,t+x/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,y=n.flip?t+o/2-_:t-o/2,P=n.flip?t-o/2:t-o/2+_+.4,w=o-_-.4;g(y+.35,y+_-.35,l+.4,l+3.1),g(y+.35,y+_-.35,l+3.6,l+8.2),g(y+.35,y+_-.35,l+8.8,l+c-.2),g(P,P+w,l+.2,l+3.1),g(P,P+w,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var T=n.md;T?(g(t-o/2,t+o/2,T+.2,n.y1),n.two?(g(t-o/2,t-.18,n.y0,T-.2),g(t+.18,t+o/2,n.y0,T-.2)):g(t-o/2,t+o/2,n.y0,T-.2)):(g(t-o/2,t-.18,n.y0,n.y1),g(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),g(t-o/2,t-.2,e+4,e+10.2),g(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var A=0;A<3;A++){var G=t-o/2+A*o/3+.18,L=G+o/3-.36;g(G,L,e+1,e+3.6),g(G,L,e+3.95,e+9),g(G,L,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),g(t-o/2,t-.15,e+1.8,e+8),g(t+.15,t+o/2,e+1.8,e+8),g(t-o/2,t-.15,e+8.35,e+10.8),g(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Cn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Cn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Cn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=qn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return ge(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};function tr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*lt,l=new Le,c={},h=new ke,g=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),g.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Ue},m.sideU=function(u,d){return(u>0?d-.5:.5-d)*s},m.side=function(u,d,M,p){var f=new Di(s,o,p||0,r);M(f);var E=null,S=new Ue,x=o+(p||0),v={P:f,T:S,uv:function(b,_){return[b/s,_/x]},q:function(b,_,y,P,w){var T=function(G){return u>0?G-s/2:s/2-G},A=d+(u>0?w||0:-(w||0));S.quad([T(b),y,A],[T(_),y,A],[T(_),P,A],[T(b),P,A],v.uv(b,y),v.uv(_,y),v.uv(_,P),v.uv(b,P))},t:function(b,_,y,P){var w=function(A){return u>0?A-s/2:s/2-A},T=d+(u>0?P:-P);S.tri([w(b[0]),b[1],T],[w(_[0]),_[1],T],[w(y[0]),y[1],T],v.uv(b[0],b[1]),v.uv(_[0],_[1]),v.uv(y[0],y[1]))},done:function(b){m.add(S.mesh(re("#ffffff",Object.assign({map:f.tex(),side:Me,roughness:.7},b||{}))))}};return v},m.balcony=function(u,d,M,p,f,E,S,x){x=x||{};var v=u>0?d-s/2:s/2-d,b=u*a/2,_=u*(a/2+f),y=m.rail(S||n.rail||"#2f3133");l.box(v-p/2,v+p/2,M-1.3,M,Math.min(b,_),Math.max(b,_),E),Je(y,[v-p/2,M,_-u*.2],[v+p/2,M,_-u*.2],4.7),x.open||(Je(y,[v-p/2,M,b],[v-p/2,M,_],4.7),Je(y,[v+p/2,M,b],[v+p/2,M,_],4.7))},m.fin=function(u,d,M,p,f,E,S){var x=u>0?d-s/2:s/2-d,v=u*a/2,b=u*(a/2+f);S=S||.9,l.box(x-S/2,x+S/2,M,p,Math.min(v,b),Math.max(v,b),E)},m.entrance=function(u,d,M,p){p=p||{};var f=u>0?d-s/2:s/2-d,E=u*a/2,S=p.d||7,x=p.w||12,v=function(_){return E+u*_},b=function(_,y,P,w,T,A,G,L){l.box(_,y,P,w,Math.min(v(T),v(A)),Math.max(v(T),v(A)),G,L)};b(f-x/2,f+x/2,M+11.2,M+12.1,0,S,p.canopy||"#2f3235"),p.posts&&(b(f-x/2,f-x/2+.7,M,M+11.2,S-.8,S,p.posts),b(f+x/2-.7,f+x/2,M,M+11.2,S-.8,S,p.posts)),b(f-x/2-1,f+x/2+1,M,M+1.1,0,S+.6,"#c9c5bc","#d9d5cc"),b(f-x/2-1,f+x/2+1,M,M+.55,S+.6,S+2.2,"#bdb9b0","#cfcbc2"),p.side&&(b(f-x/2-.2,f-x/2+.8,M,M+12,0,1.6,p.side),b(f+x/2-.8,f+x/2+.2,M,M+12,0,1.6,p.side))},m.roof=function(u){var d=u.x0===void 0?-s/2:u.x0,M=u.x1===void 0?s/2:u.x1,p=u.ov===void 0?3:u.ov,f=u.E||o,E=u.rh,S=1.1,x=new Ue,v=a/2,b=E/v,_=f-p*b+.9,y=f+E+.9,P=d-(u.end0||0),w=M+(u.end1||0);function T(A,G,L,C,U,F){var D=Math.hypot(G[0]-A[0],G[1]-A[1],G[2]-A[2]),z=Math.hypot(C[0]-A[0],C[1]-A[1],C[2]-A[2]);F=F||[[0,0],[D/10,0],[D/10,z/10],[0,z/10]],x.quad(A,G,L,C,F[0],F[1],F[2],F[3]),l.skirt(A,G,L,C,S,U||u.edge||"#5b5550")}[1,-1].forEach(function(A){var G=(u.gables||[]).filter(function(D){return D.sd===A}).sort(function(D,z){return D.x-z.x}),L=[P];G.forEach(function(D){D.kn!==void 0&&L.push(D.x-D.hw-.2,D.x+D.hw+.2)}),L.push(w);for(var C=0;C+1<L.length;C++){var U=C%2?v-.6:v+p,F=C%2?f+.6*b+.9:_;L[C+1]-L[C]>.3&&T([L[C],F,A*U],[L[C+1],F,A*U],[L[C+1],y,0],[L[C],y,0]),!(C%2)&&u.gutter&&l.box(L[C],L[C+1],_-1.5,_-.4,Math.min(A*(v+p),A*(v+p+.8)),Math.max(A*(v+p),A*(v+p+.8)),u.gutter)}G.forEach(function(D){var z=D.kn||0,O=D.h,k=D.dy||0,q=D.eo||3.2,st=A*(v+5),H=O/D.hw,j=Math.min(y,f+k+z+O+1.5),tt=f+k+z,$=j-H*(D.hw+q),X=function(Gt){return A*Math.max(0,(y-Gt)/b-.5)},gt=Math.hypot(D.hw+q,j-$)/10;tt>f&&[-1,1].forEach(function(Gt){var vt=D.x+Gt*D.hw,zt=Math.max(0,v-(tt-f)/b);l.tri([vt,f,A*v],[vt,tt,A*v],[vt,tt,A*zt],D.col||"#46474a")}),[-1,1].forEach(function(Gt){var vt=X($),zt=X(j),Xt=D.x+Gt*(D.hw+q);T([Xt,$,st],[D.x,j,st],[D.x,j,zt],[Xt,$,vt],D.edge,[[0,0],[0,gt],[Math.abs(st-zt)/10,gt],[Math.abs(st-vt)/10,0]])})})}),m.add(x.mesh(re(u.color,{map:i.roofTex(u.tex||"tile"),side:Me,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,d){var M=u*s/2*1,p=d.E||o,f=d.rh||0,E=-e.z,S=[M,E,a/2],x=[M,E,-a/2],v=[M,p,-a/2],b=[M,p+f,0],_=[M,p,a/2];if(l.quad(S,x,v,_,d.col),f&&l.tri(v,b,_,d.col),d.plinth){var y=M+u*.15;l.quad([y,E,a/2],[y,E,-a/2],[y,d.ph||8,-a/2],[y,d.ph||8,a/2],d.plinth)}if(d.num){var P=new be(new yn(13,9.75),re("#ffffff",{map:i.numTex(d.num),transparent:!0,side:Me}));P.position.set(M+u*.5,p-6,d.nz===void 0?a/2-13:d.nz),P.rotation.y=u*Math.PI/2,P.castShadow=!1,P.userData.keep=1,m.add(P)}if(d.par&&[-1,1].forEach(function(A){var G=f/(a/2);l.slab([M-u*2.4,p+2.4-G*2,A*(a/2+2)],[M+u*.4,p+2.4-G*2,A*(a/2+2)],[M+u*.4,p+f+2.4,0],[M-u*2.4,p+f+2.4,0],3,d.par)}),d.ladder){var w=d.ladder;[-1.2,1.2].forEach(function(A){l.box(M+u*1.2-.15,M+u*1.2+.15,lt*.9,p+f*.6+5,w+A-.15,w+A+.15,"#4a4d50")});for(var T=lt;T<p+6;T+=2)l.box(M+u*1.2-.12,M+u*1.2+.12,T,T+.25,w-1.2,w+1.2,"#4a4d50")}},m.chimney=function(u,d,M,p,f,E,S){var x=(n.rh||14)/(a/2),v=o+(n.rh||14)-Math.abs(d)*x;if(l.box(u-M/2,u+M/2,v-6,v+f,d-p/2,d+p/2,E),l.box(u-M/2-.5,u+M/2+.5,v+f,v+f+.9,d-p/2-.5,d+p/2+.5,S||"#3a3634"),i.brick&&E==="#8a5a48")for(var b=-M/2+.8;b<M/2;b+=1.6)l.box(u+b-.2,u+b+.2,v-5,v+f,d-p/2-.12,d+p/2+.12,"#5d3b30")},m.terraces=function(u,d,M,p){p=p||{};var f=p.y||0,E=u*a/2,S=function(x,v,b,_,y,P,w,T){var A=E+u*y,G=E+u*P;l.box(Math.min(x,v),Math.max(x,v),b,_,Math.min(A,G),Math.max(A,G),w,T)};d.forEach(function(x){var v=m.sideU(u,x[0]),b=m.sideU(u,x[1]),_=Math.max(1,Math.round(Math.abs(b-v)/(p.step||16)));S(v,b,f,f+.9,0,p.deck||5,"#b9b2a6",p.deckC||"#cdbfa8"),p.grass&&S(v,b,f,f+.85,p.deck||5,M,"#6d9a4a","#79a854");for(var y=0;y<=_;y++){var P=v+(b-v)*y/_;S(P-.35,P+.35,f,f+(p.ph||5),0,p.pd||M,p.part||"#e9e7e2")}p.hedge&&S(v,b,f,f+p.hedge,M-2.8,M,"#47702f","#5a8a3a"),p.front&&Je(m.rail(p.front),[v,f+.8,E+u*M],[b,f+.8,E+u*M],p.fh||4.6)})},m.cage=function(u,d,M,p){var f=u*s/2,E="#34373a",S=function(_){return f+u*_},x=function(_,y,P,w,T,A){l.box(Math.min(S(_),S(y)),Math.max(S(_),S(y)),P,w,T,A,E)};[-1.1,1.1].forEach(function(_){x(1,1.35,M,p,d+_-.16,d+_+.16)});for(var v=M+1;v<p;v+=1.5)x(1.05,1.25,v,v+.22,d-1.1,d+1.1);for(var b=M+8;b<=p;b+=3.4)x(1,4,b,b+.3,d-1.7,d-1.45),x(1,4,b,b+.3,d+1.45,d+1.7),x(3.8,4.05,b,b+.3,d-1.7,d+1.7);[-1.6,0,1.6].forEach(function(_){x(3.8,4.05,M+8,p,d+_-.12,d+_+.12)})},m.fire=function(u,d,M,p){var f=u*s/2,E="#2f3235",S=function(b){return f+u*b},x=5.4,v=m.rail("#2f3235");p.forEach(function(b,_){if(l.box(Math.min(S(.2),S(x)),Math.max(S(.2),S(x)),b-.5,b,d,M,E),Je(v,[S(x),b,d],[S(x),b,M],4.6),Je(v,[S(.4),b,d],[S(x),b,d],4.6),Je(v,[S(.4),b,M],[S(x),b,M],4.6),[d+1.5,M-1.5].forEach(function(L){l.bar([S(.2),b-6,L],[S(x-.6),b-.4,L],.45,E)}),_){for(var y=p[_-1],P=9,w=0;w<P;w++){var T=(w+.5)/P,A=d+3+(M-d-6)*T,G=y+(b-y)*T;l.box(Math.min(S(2.6),S(x-.2)),Math.max(S(2.6),S(x-.2)),G,G+.35,A-.9,A+.9,E)}[2.5,x-.1].forEach(function(L){l.bar([S(L),y,d+3],[S(L),b,M-3],.5,E)}),Je(v,[S(x),y,d+3],[S(x),b,M-3],4.4)}})},m.stack=function(u,d,M,p,f,E,S,x){var v=a/2,b=n.rh,_=d*(M-f/2),y=d*(M+f/2),P=o+b*(1-(M+f/2)/v)-1,w=o+b+E;if(l.box(u-p/2,u+p/2,P,w,Math.min(_,y),Math.max(_,y),S),l.box(u-p/2-.5,u+p/2+.5,w,w+.8,Math.min(_,y)-.5,Math.max(_,y)+.5,x||"#26262a"),n.plank)for(var T=_;Math.abs(T-_)<f;T+=d*1.5)[-1,1].forEach(function(G){l.box(u+G*p/2-.12,u+G*p/2+.12,P,w,Math.min(T,T+d*.5),Math.max(T,T+d*.5),n.plank)});if(n.plank)for(var A=-p/2+.4;A<p/2;A+=1.3)[_,y].forEach(function(G){l.box(u+A,u+A+.5,P,w,G-.12,G+.12,n.plank)})},m.party=function(u,d,M){var p=a/2,f=n.rh,E=2.4,S=f/p;[-1,1].forEach(function(x){l.slab([u-d/2,o-E*S+2.6,x*(p+E)],[u+d/2,o-E*S+2.6,x*(p+E)],[u+d/2,o+f+2.8,0],[u-d/2,o+f+2.8,0],2.2,M)})},m.strip=function(u,d,M,p,f,E,S){var x=(d+M)/2,v=u>0?d-s/2:s/2-d,b=u>0?M-s/2:s/2-M,_=u*a/2,y=u*(a/2+f);l.box(Math.min(v,b),Math.max(v,b),p-1.3,p,Math.min(_,y),Math.max(_,y),E);var P=m.rail(S||n.rail||"#2f3133");Je(P,[v,p,y-u*.2],[b,p,y-u*.2],4.7),[v,b].forEach(function(w){Je(P,[w,p,_],[w,p,y],4.7)})},m.boards=function(u,d,M,p,f,E){var S=m.sideU(u,d),x=m.sideU(u,M),v=u*(a/2+p);if(S>x){var b=S;S=x,x=b}l.box(S,x,f,f+1.4,v-.5,v+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(w){l.box(S,x,f+w,f+w+.75,v-.2,v+.2,E)});for(var _=0,y=Math.max(1,Math.round((x-S)/9));_<=y;_++){var P=S+(x-S)*_/y;l.box(P-.3,P+.3,f,f+6.2,v-.4,v+.4,E)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var d=c[u].mesh(xa(u),!1);d.receiveShadow=!1,d.userData.keep=1,m.add(d)}),{group:h,meshes:g,top:o+(n.rh||14)}},m}function fs(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var g=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(g-t),r+17),d=Math.min(c(m-t),r+17),M=r+(h[2]?.7:1.4);function p(S){n.beginPath(),n.moveTo(i.x(g+S),i.y(M+S)),n.lineTo(i.x(m-S),i.y(M+S)),n.lineTo(i.x(m-S),i.y(d-S)),n.lineTo(i.x(g+S),i.y(u-S)),n.closePath()}p(0),n.fillStyle=l,n.fill(),n.save(),p(.45),n.clip(),Cn(n,i.x(g),i.y(Math.max(u,d)),h[1]*i.S,(Math.max(u,d)-M)*i.S,e.dark),n.restore();var f=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),E=Math.min(u,d)-1.6;i.rect(f-.22,f+.22,M,h[2]?Math.min(E,r+9.6):E+1.4,l),E>r+8&&i.rect(g,m,Math.min(E,r+9.4),Math.min(E,r+9.4)+.45,l),i.rect(g,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function ds(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function us(i,t,e,n){return{H:i,hw:31,kn:4.8,gh:12.4,col:e||yr,acc:t||kn,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function E1(i,t,e){var n=tr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(m){m.rect(0,r,0,s,yr);var u=a.map(function(d,M){return[M?(a[M-1]+d)/2:0,M<13?(d+a[M+1])/2:1]});a.forEach(function(d,M){o[M]||m.rect(u[M][0]*r,u[M][1]*r,lt,lt*4,sn),(M===6||M===7)&&m.rect(u[M][0]*r,u[M][1]*r,lt*2,lt*3,kn)}),a.forEach(function(d,M){for(var p=0;p<5;p++)(p||M>2)&&m.opening("d",d*r,p*lt,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(m,u){for(var d=1;d<5;d++)d===1&&u<3||n.balcony(1,m*r,d*lt+.6,12.6,o[u]?4:5.4,o[u]?"#4b4744":u===3||u===10?kn:"#ece9e4")}),[1,5,8,12].forEach(function(m){[-1,1].forEach(function(u){n.fin(1,a[m]*r+u*6.8,m===1?lt:0,s,2.6,"#38342f",1.4)})}),dh(n,i,-r/2-4,Il(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9}),Je(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Il(r),12.6,n.zs+8.6],4.7),Je(n.rail("#2f3133"),[Il(r),12.6,n.zs],[Il(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],g=n.side(-1,n.zy,function(m){m.rect(0,r,0,s,yr),m.rect(0,r,lt,lt*4,sn),c.forEach(function(u,d){for(var M=d===3||d===10,p=0;p<5;p++)M?p&&m.opening("t",u*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:p*lt+1,y1:p*lt+11,md:p*lt+4.6,two:1}):m.opening("d",u*r,p*lt,{frame:"#f4f4f2",dark:2});M&&m.door(u*r,0,{portal:"#ffffff"})}),h.forEach(function(u){fs(m,u*r,us(s))})},18);return g.q(0,r,0,s,0),h.forEach(function(m){ds(g,m*r,us(s),.2),n.balcony(-1,m*r,s+.4,23,6,kn),n.fin(-1,m*r,s,s+11,5.8,kn,1.4)}),g.done(),c.forEach(function(m,u){if(u===3||u===10){n.entrance(-1,m*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var d=1;d<5;d++)n.balcony(-1,m*r,d*lt+.6,12.6,5.4,u===2||u===4?kn:u>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:h.map(function(m){return{sd:-1,x:n.sideU(-1,m),hw:31,h:12.4,kn:4.8,edge:"#8f877e",col:yr}})}),[-1,1].forEach(function(m){n.end(m,{col:"#e9e8e6",rh:17.8,plinth:"#4a4644",ph:m<0?.1:9,num:"43",par:"#55504c"})}),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(m,u){n.stack(m[0]*r,1,m[1],2.8,m[2],5.5,"#9a7a63","#4a4039"),u%3!==1&&n.stack(m[0]*r+4.6,1,m[1]-3,2.8,m[2]*.55,6.5,"#9a7a63","#4a4039"),n.stack(m[0]*r+1.5,-1,9,2.8,u%2?9:6,5.5,"#9a7a63","#4a4039")}),n.done()}function Il(i){return-i/2+.212*i}function dh(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,g=i.S,m=o>a?1:-1,u=function(f){return ge(Math.max(64,Math.round(f*g)),Math.round(h*g),function(E,S,x){E.fillStyle=l.fascia,E.fillRect(0,0,S,x);var v=l.fh*g;Cn(E,0,v,S,x-v-.7*g,!0),E.fillStyle=l.frame||"#26282b";for(var b=0;b<=f;b+=l.mull)E.fillRect(b*g-g*.25,v,g*.5,x);E.fillRect(0,v+(x-v)*.24,S,g*.35),E.fillRect(0,x-.8*g,S,g),l.draw&&f>40&&l.draw(E,g,f,h)},1,1,!0)},d=new Ue;d.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(d.mesh(re("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:Me})));var M=new Ue,p=Math.abs(o-a);[e,n].forEach(function(f){M.quad([f,r,a],[f,r,o],[f,s,o],[f,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(M.mesh(re("#ffffff",{map:u(p),roughness:.35,metalness:.15,side:Me}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function w1(i,t,e){var n=tr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(p){p.rect(0,r,0,s,yr),p.rect(0,r,lt,lt*4,sn),a.forEach(function(f,E){for(var S=0;S<5;S++)o[E]?S&&p.opening("t",f*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:S*lt+1,y1:S*lt+11,md:S*lt+4.6,two:1}):p.opening("d",f*r,S*lt,{frame:"#f4f4f2",dark:2,w:7});o[E]&&p.door(f*r,0,{portal:"#ffffff"})}),c.forEach(function(f){fs(p,f*r,us(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(p){ds(h,p*r,us(s),.2),n.balcony(1,p*r,s+.4,23,6,kn),n.fin(1,p*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(p,f){if(o[f]){n.entrance(1,p*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var E=1;E<5;E++)n.balcony(1,p*r,E*lt+.6,12.4,5.4,l[f]?kn:E===4&&f<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var g="t d p d t d p d t d p d t".split(" "),m=[];g.forEach(function(p){for(var f=p==="t"?3:p==="p"?2:1,E=0;E<f;E++)m.push([p,E])});var u=m.length,d=r/u,M=n.side(-1,n.zy,function(p){p.rect(0,r,0,s,yr),m.forEach(function(f,E){f[0]!=="d"&&p.rect(E*d,(E+1)*d,lt,lt*4,sn),f[0]==="p"&&p.rect(E*d,(E+1)*d,lt*2,lt*3,kn)}),m.forEach(function(f,E){for(var S=0;S<5;S++)p.opening("d",(E+.5)*d,S*lt,{frame:"#f4f4f2",dark:2,w:7})})});return M.q(0,r,0,s,0),M.done(),m.forEach(function(p,f){for(var E=1;E<5;E++)n.balcony(-1,(f+.5)*d,E*lt+.6,11.8,p[0]==="d"?4:5.4,p[0]==="d"?"#4b4744":p[0]==="t"&&p[1]===1?kn:"#ece9e4");p[0]==="d"&&[0,1].forEach(function(S){n.fin(-1,(f+S)*d,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:d,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:c.map(function(p){return{sd:1,x:n.sideU(1,p),hw:31,h:12.4,kn:4.8,edge:"#8f877e",col:yr}})}),[-1,1].forEach(function(p){n.end(p,{col:"#e9e8e6",rh:17.8,plinth:"#6d6660",ph:lt,num:"45",par:"#55504c"})}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(p,f){var E=f%3?15:9;n.stack(p*r,-1,E/2+4,2.8,E,5.5,"#9a7a63","#4a4039"),f%2&&n.stack(p*r+4.6,-1,6,2.8,8,6.5,"#9a7a63","#4a4039"),[1,5,9].includes(f)||n.stack(p*r+2,1,7,2.8,7,5.5,"#9a7a63","#4a4039")}),n.done()}function T1(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=tr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var g=c.H,m=g-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var d="#e6e3de",M="#77716b",p="#b9652a",f=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function E(D,z,O){var k=z[1];D.opening(k==="v"?"v":"a",z[0]*h,O*lt,{frame:d,dark:2,flip:k==="b"})}var S=c.side(1,c.zs,function(D){D.rect(0,h,0,g,sn),D.rect(.7144*h,.779*h,lt,lt*3,p),f.forEach(function(z){for(var O=0;O<4;O++)E(D,z,O)})});S.q(0,h,0,g,0),S.done();function x(D,z,O){for(var k=0;k<4;k++){for(var q=k*lt+.6,st=0;st+1<z.length;st++)c.balcony(D,(z[st]+z[st+1])/2*h,q,(z[st+1]-z[st])*h,5.4,k&&O[st]?kn:"#f1efea",M,{open:1});[z[0],z[z.length-1]].forEach(function(j,tt){var $=j*h+(tt?-.15:.15),X=D>0?$-h/2:h/2-$;Je(c.rail(M),[X,q,D*n/2],[X,q,D*(n/2+5.4)],4.7)})}for(var H=1;H+1<z.length;H++)c.fin(D,z[H]*h,0,g,5.2,"#f1efea",.9)}x(1,[.002,.0704,.1448,.21],[]),x(1,[.2158,.28],[1]),x(1,[.2885,.352,.4254,.4946],[1,1,1]),x(1,[.5014,.569,.644,.707],[1,1,1]),x(1,[.7144,.779],[1]),x(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,lt,lt*3+.6,5.6,p,1.3),c.fin(1,.7144*h,lt,lt*3,5.2,p,.8),c.fin(1,.779*h,lt,lt*3,5.2,p,.8);var v=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],b=[.292,.72],_=c.side(-1,c.zy,function(D){D.rect(0,h,0,g,sn),[[.2423,.295],[.7207,.772]].forEach(function(z){D.rect(z[0]*h,z[1]*h,0,g,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(z){D.stripes(z[0]*h,z[1]*h,0,g,u,"#443829",1.4)}),v.forEach(function(z){for(var O=0;O<4;O++)if(z[1]==="s"){var k=z[0]*h,q=O*lt+1.6;D.rect(k-2.9,k+2.9,q,q+7.6,d),Cn(D.g,D.x(k-2.5),D.y(q+7.2),2.3*D.S,6.8*D.S,2),Cn(D.g,D.x(k+.2),D.y(q+7.2),2.3*D.S,6.8*D.S,2)}else E(D,z,O)}),b.forEach(function(z){fs(D,z*h,us(m,kn,sn,d))})},18);_.q(0,h,0,g,0),b.forEach(function(D){ds(_,D*h,us(m),.2),c.balcony(-1,D*h,m+.4,31,6.4,"#f1efea",M),c.fin(-1,D*h,m,m+13,6,kn,1.4)}),_.done(),x(-1,[.002,.069,.154,.2355],[0,1,0]),x(-1,[.295,.3655,.4364,.507],[]),x(-1,[.511,.579,.651,.7207],[]),x(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,lt*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:"#cfa987",edge:"#6f665d",end0:.5,end1:.5,gables:b.map(function(D){return{sd:-1,x:c.sideU(-1,D),hw:31,h:12.4,kn:4.8,dy:-2.4,edge:"#8f877e",col:sn}})}),[-1,1].forEach(function(D){c.end(D,{col:"#eceae6",rh:15.4,plinth:"#7d746c",ph:-l+4,num:"41",par:"#8b8278"})}),[-.44,-.32,-.19,.07,.2,.32,.44].forEach(function(D,z){c.chimney(D*h,7,3,9,7,"#9a9590","#54504c"),c.chimney(D*h+4.4,-7,3,6,7,"#9a9590","#54504c")});var y=ge(Math.round(h*c.S),Math.round(l*c.S),function(D,z,O){var k={S:c.S,H:l,top:0,g:D,x:Di.prototype.x,y:Di.prototype.y,rect:Di.prototype.rect,door:Di.prototype.door};k.rect(0,h,0,l,"#7d746c");function q(st,H){k.rect(st*h-H/2-.4,st*h+H/2+.4,5.6,13.4,d),Cn(D,k.x(st*h-H/2),k.y(13),H*c.S,7*c.S,2),k.rect(st*h-.2,st*h+.2,5.6,13.4,d)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(st){k.rect(st[0]*h,st[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(st){k.rect(st[0]*h,st[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(st){q(st,6)}),k.rect(.155*h,.22*h,0,15,"#6b523c"),k.rect(.715*h,.775*h,0,16,"#e6a22e"),k.door(.19*h,0,{portal:"#d9d6d1",h:11}),k.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),P=new Ue;P.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(P.mesh(re("#ffffff",{map:y,side:Me}))),[[.19,"#ffffff"],[.745,"#ffffff"]].forEach(function(D){c.entrance(-1,D[0]*h,-l,{canopy:"#ffffff",w:21,d:10,posts:D[0]<.5?"#6b523c":"#e6a22e"})});var w=c.zs+e.wid-n,T=-l,A=24,G=ge(2048,Math.round(A*2048/h),function(D,z,O){var k=z/h,q=function(j){return O-j*k};D.fillStyle="#62564b",D.fillRect(0,0,z,O),D.fillStyle="#4b423a";for(var st=0;st<z;st+=15*k)D.fillRect(st,0,2,O);D.fillRect(0,q(18.6),z,2),Cn(D,0,q(13.4),z,12.6*k,3),D.fillStyle="#3f3833";for(var H=0;H<=26;H++)D.fillRect(H*z/26-2,q(13.4),H%4?4:16,13.4*k);D.fillRect(0,q(13.6),z,5),D.fillRect(0,q(10.6),z,3),[[.29,.365],[.47,.495]].forEach(function(j){D.fillStyle="#8a6440",D.fillRect(j[0]*z,q(13.4),(j[1]-j[0])*z,13.4*k),D.fillStyle="rgba(50,30,15,.35)";for(var tt=0;tt<13;tt+=1)D.fillRect(j[0]*z,q(tt),(j[1]-j[0])*z,2)}),[[.44,0],[.8,1],[.93,1]].forEach(function(j){D.fillStyle="#d7dadb",D.strokeStyle="#cfd3d4",D.lineWidth=3,D.strokeRect(j[0]*z,q(10),8*k,10*k),D.fillRect(j[0]*z+4*k,q(10),2,10*k)}),D.fillStyle="#f4f4f2",D.font="700 "+4.6*k+"px Arial, sans-serif",D.textAlign="right",D.textBaseline="middle",D.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",z*.985,q(18.8))},1,1,!0),L=new Ue,C=ge(1024,192,function(D,z,O){var k=O/A;D.fillStyle="#62564b",D.fillRect(0,0,z,O),Cn(D,0,O-13.4*k,z,12.6*k,3),D.fillStyle="#3f3833";for(var q=0;q<=8;q++)D.fillRect(q*z/8-4,O-13.4*k,8,O);D.fillRect(0,O-13.6*k,z,5)},1,1,!0);L.quad([-h/2,T,w],[h/2,T,w],[h/2,T+A,w],[-h/2,T+A,w],[0,0],[1,0],[1,1],[0,1]),c.add(L.mesh(re("#ffffff",{map:G,roughness:.4,metalness:.1,side:Me})));var U=new Ue;[-1,1].forEach(function(D){U.quad([D*h/2,T,c.zs-1],[D*h/2,T,w],[D*h/2,T+A,w],[D*h/2,T+A,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(U.mesh(re("#ffffff",{map:C,roughness:.4,metalness:.1,side:Me}))),c.sol.quad([-h/2,T+A-4,c.zs],[h/2,T+A-4,c.zs],[h/2,T+A-4,w],[-h/2,T+A-4,w],"#5d534b"),c.sol.box(-h/2,h/2,T+A-4,T+A,w-1.4,w-.1,"#6b5f54"),[-1,1].forEach(function(D){c.sol.box(D*h/2-.7,D*h/2+.7,T+A-4,T+A,c.zs,w-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,T+A-1,T+A+8,w-14,w-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(D){c.sol.box(D[0],D[0]+14,T+A-4,T+A+1.5,c.zs+D[1],c.zs+D[1]+8,"#a7abad")});var F=new be(new yn(33,12.4),re("#ffffff",{map:ge(512,192,function(D,z,O){D.clearRect(0,0,z,O),D.fillStyle="#e3231a",D.font="italic 900 190px Arial, sans-serif",D.textAlign="center",D.textBaseline="middle",D.fillText("\u0410\u0422\u0411",z/2,O*.54)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return F.position.set(h/2-20,T+A+4.6,w+.5),F.userData.keep=1,c.add(F),[-.075,.32].forEach(function(D){c.sol.box(D*h-8,D*h+8,T,T+.7,w,w+5,"#cbc6bc","#d8d3c9")}),c.done()}var A1={frame:"#f7f7f5",dark:4};function mn(i){return Object.assign({},A1,i)}function R1(i,t,e){var n=tr(i,t,e,{floors:4,rh:15.6}),r=n.L,s=n.H,a=15.6,o=s-2,l=n.W,c="#f7f7f5",h="#454a52",g=16,m=33,u="#f1efea",d=[["e",.155,1],["h",.21],["r",.272],["h",.33],["c",.39],["h",.45,1],["h",.527,1],["c",.59],["h",.654],["r",.724],["h",.8],["e",.873,1],["c",.955]];function M(C,U){for(var F=0;F<4;F++)C.opening("e",U*r,F*lt+.3,mn({w:8.8,hh:10.6}))}var p=n.side(1,n.zs,function(C){C.rect(0,r,0,s,sn),[[.126,.186],[.424,.484],[.494,.556],[.838,.915]].forEach(function(F){C.rect(F[0]*r,F[1]*r,lt*3,s,h),C.rect(F[0]*r,F[1]*r,0,lt-1,h)}),d.forEach(function(F){var D=F[1]*r;if(F[0]==="r")for(var z=1;z<4;z++)C.rect(D-6.6,D+6.6,z*lt,z*lt+12.2,Lf)}),C.rect(.768*r,.776*r,lt*2,s,"#e8c420"),d.forEach(function(F){if(F[0]==="c")return M(C,F[1]);for(var D=0;D<4;D++)C.opening(F[0]==="h"?"h":"e",F[1]*r,D*lt,mn({w:F[0]==="h"?7.4:9.6}))});for(var U=0;U<5;U++)U===4&&C.rect(g,m,s,s+9,sn),C.opening("e",.108*r,U*lt+.3,mn({w:8.8,hh:U===4?7.4:10.6}))},9);p.q(g,r,0,s,0),p.q(g,m,s,s+9,1.8),p.q(g,m,0,s,1.8),d.forEach(function(C){var U=C[1]*r;C[0]==="c"&&(p.q(U-7,U+7,0,s-1.2,2.4),n.sol.box(U-r/2-7,U-r/2+7,0,s-1.25,n.zs,n.zs+2.35,sn))}),[[.1475,.241],[.2425,.302],[.3035,.358],[.422,.482],[.496,.556],[.624,.69],[.6915,.7575],[.759,.922]].forEach(function(C){for(var U=1;U<4;U++)n.strip(1,C[0]*r,C[1]*r,U*lt+.5,5.2,u)}),p.done(),dh(n,i,-r/2+2,-r/2+.37*r,-13,0,n.zs-1,n.zs+7,{fascia:"#26292c",fh:2.6,mull:7,draw:function(C,U,F){[[.18,7],[.55,7],[.8,7]].forEach(function(D){["#3aa0dc","#e8463c","#f2b52c","#7a5bb0"].forEach(function(z,O){C.fillStyle=z,C.fillRect((D[0]*F+O*3)*U,.9*U,3*U,.8*U)})}),C.fillStyle="#d8202a",C.fillRect(4*U,.3*U,13*U,2*U),C.fillStyle="#ffffff",C.font="700 "+1.6*U+"px Arial",C.textBaseline="middle",C.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",5*U,1.35*U),C.fillStyle="#e9ecee",C.fillRect(30*U,4*U,.3*U,9*U),C.fillRect(34*U,4*U,.3*U,9*U)}}),Je(n.rail("#2f3133"),[-r/2+2,0,n.zs+6.6],[-r/2+.37*r,0,n.zs+6.6],4.7),dh(n,i,-r/2+.37*r,-r/2+.555*r,-13,3.4,n.zs-1,n.zs+11,{fascia:"#d9c08f",fh:6,mull:6.6,roof:"#c9b283",draw:function(C,U,F){C.fillStyle="#1f2225",C.fillRect(7*U,1.6*U,17*U,2.6*U),C.fillRect(29*U,1.8*U,9*U,2*U),C.fillStyle="#fff",C.font="700 "+1.9*U+"px Arial",C.textBaseline="middle",C.fillText("\u0424\u0406\u041B\u0406\u0416\u0410\u041D\u041A\u0410",9.4*U,3*U),C.fillStyle="#e9c33a",C.fillRect((F-7)*U,7*U,6*U,9*U)}}),n.sol.slab([-r/2+.24*r,-3,n.zs+7],[-r/2+.37*r,-3,n.zs+7],[-r/2+.37*r,-4.6,n.zs+16],[-r/2+.24*r,-4.6,n.zs+16],.6,"#eadfc8"),[[.245,15.5],[.365,15.5]].forEach(function(C){n.sol.box(-r/2+C[0]*r-.3,-r/2+C[0]*r+.3,-13,-4.6,n.zs+C[1],n.zs+C[1]+.6,"#8a7a5e")}),n.terraces(1,[[.575,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var f=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.861]],E=[.232,.735],S={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},x=n.side(-1,n.zy,function(C){C.rect(0,r,0,s,sn),[[.424,.4975],[.5025,.572]].forEach(function(F){C.rect(F[0]*r,F[1]*r,lt*3,s,h),C.rect(F[0]*r,F[1]*r,0,lt-1,h)}),E.forEach(function(F){var D=F*r;C.rect(D-25,D+25,lt*3,s,h),C.rect(D-6,D+6,lt*.95,s,Lf),C.rect(D-8.6,D+8.6,0,lt*.95,"#fbfbfa"),fs(C,D,S)}),f.forEach(function(F){var D=F[1]*r;if(F[0]==="c")return M(C,F[1]);if(F[0]==="t")C.opening("t",D,0,mn({y0:lt*3+.6,y1:lt*3+10.8,md:lt*3+5.8})),C.opening("t",D,0,mn({y0:lt*2+.7,y1:lt*2+11.2,md:lt*2+6,two:1})),C.opening("t",D,0,mn({y0:lt+1.2,y1:lt+7})),C.door(D,0,{portal:"#ffffff",w:6.4});else for(var z=0;z<4;z++)C.opening(F[0],D,z*lt,mn({w:F[0]==="h"?7.4:9.6,flip:F[2]}))}),C.rect(r-m,r-g,s,s+9,sn);for(var U=0;U<5;U++)C.opening("e",(1-.108)*r,U*lt+.3,mn({w:8.8,hh:U===4?7.4:10.6}))},19);x.q(0,r-g,0,s,0),x.q(r-m,r-g,0,s+9,1.8),E.forEach(function(C){ds(x,C*r,S,.2),n.strip(-1,C*r-11.3,C*r+11.3,o+.4,5.6,u),n.entrance(-1,C*r,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),f.forEach(function(C){var U=C[1]*r,F=r/2-U;C[0]==="c"&&(x.q(U-7,U+7,0,s-1.2,2.4),n.sol.box(F-7,F+7,0,s-1.25,n.zy-2.35,n.zy,sn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8325],[.834,.8565]].forEach(function(C){for(var U=1;U<4;U++)n.strip(-1,C[0]*r,C[1]*r,U*lt+.5,5.2,u)}),x.done(),n.terraces(-1,[[.004,.19],[.274,.693],[.777,.88]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var v=-r/2,b=21,_=ge(Math.round(l*n.S),Math.round((s+9+13)*n.S),function(C,U,F){var D={S:n.S,H:s+9,top:0,g:C,x:Di.prototype.x,rect:Di.prototype.rect,opening:Di.prototype.opening,y:function(O){return(s+9-O)*this.S}};D.rect(0,l,-13,s+9,sn),D.rect(0,l,-13,0,"#34373b");var z=l/2;D.rect(z-2.6,z+2.6,lt*.9,s+9,"#c23a2a"),[z-12,z+12].forEach(function(O){for(var k=0;k<4;k++)D.opening("c",O,k*lt,{frame:k===3?"#3b3f45":c,w:12,dark:4});D.rect(O-7.4,O+7.4,s,s+9,"#3b3f45");for(var q=0;q<8;q+=1.5)D.rect(O-6.4,O+6.4,s+.8+q,s+1.3+q,"#aeb6bb");D.rect(O-7.4,O-6.4,lt*3,s+9,"#3b3f45"),D.rect(O+6.4,O+7.4,lt*3,s+9,"#3b3f45")}),D.rect(z-30,z-14,-13,-2.6,"#1b1d20"),D.rect(z-30,z-14,-4.4,-2.6,"#4a4e53")},1,1,!0),y=new Ue,P=s+22,w=function(C){return(C+13)/P},T=function(C){return(C+l/2)/l};y.quad([v,0,-b],[v,0,b],[v,s+9,b],[v,s+9,-b],[T(-b),w(0)],[T(b),w(0)],[T(b),1],[T(-b),1]),y.quad([v+.6,-13,-l/2],[v+.6,-13,l/2],[v+.6,0,l/2],[v+.6,0,-l/2],[0,0],[1,0],[1,w(0)],[0,w(0)]),n.add(y.mesh(re("#ffffff",{map:_,side:Me}))),n.sol.box(v+.2,v+g,0,s+9,-b,b,sn,"#8d9092"),n.sol.box(v+g,v+m,0,s+9,n.zy-1.6,n.zs+1.6,sn,"#8d9092"),[[-1,1],[1,1]].forEach(function(C){for(var U=0;U<=4;U++){var F=C[0]*b,D=C[0]*l/2;n.sol.box(v,v+g,U*lt-1.2,U*lt+(U===4?2.4:0),Math.min(F,D),Math.max(F,D),"#f4f3f0"),U<4&&(Je(n.rail("#2f3133"),[v+.3,U*lt,F],[v+.3,U*lt,D],4.7),Je(n.rail("#2f3133"),[v+.3,U*lt,D],[v+g,U*lt,D],4.7))}}),n.sol.box(v+1,r/2,-e.z,0,n.zy+.3,n.zs-.3,"#3a3e42"),n.roof({x0:v+m,rh:a,ov:3.6,color:"#37302f",edge:"#2a2423",gutter:"#e9e9e6",end1:.5,tex:"tile",gables:E.map(function(C){return{sd:-1,x:n.sideU(-1,C),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),n.end(1,{col:"#eeece8",rh:a,num:"31",par:"#33302f",nz:14}),n.cage(1,-13,lt*1.2,s+16),n.fire(1,-16,-9,[lt*1.2]);var A=new be(new yn(9,6.75),re("#ffffff",{map:i.numTex("31"),transparent:!0,side:Me}));A.position.set(v-.3,s+.6,b+9),A.rotation.y=-Math.PI/2,A.userData.keep=1,n.add(A);var G=a/(l/2),L=function(C,U,F,D,z){for(var O=Math.round((U-C)/6.4),k=0;k<O;k++){var q=C+(U-C)*k/O+.12,st=C+(U-C)*(k+1)/O-.12,H=[q,s+a-z*G+1.9,F*z],j=[st,s+a-z*G+1.9,F*z],tt=[st,s+a-D*G+1.9,F*D],$=[q,s+a-D*G+1.9,F*D];F>0?n.sol.slab(H,j,tt,$,.5,k%2?"#2a3a56":"#263450","#c9ced2"):n.sol.slab($,tt,j,H,.5,k%2?"#2a3a56":"#263450","#c9ced2")}};return L(v+m+22,v+m+66,1,24,38),L(v+m+72,v+m+104,1,24,38),L(-r/2+.53*r,-r/2+.64*r,1,24,38),L(-r/2+.66*r,r/2-8,1,24,38),L(r*.024,r*.108,-1,15,33),L(-r*.104,-r*.026,-1,15,33),L(r*.398,r*.485,-1,12,33),n.party(0,4.4,"#4a403e"),[[-.265,12,14,1],[-.12,12,15,1],[-.045,10,9,0],[0,10,9,0],[.075,10,10,0],[.215,11,13,1],[.35,11,14,1],[.455,9,12,1]].forEach(function(C){n.stack(C[0]*r,1,C[1],3,C[2],7,"#3f3331","#2a2322"),C[3]&&n.stack(C[0]*r+4.4,1,C[1]-3,3,C[2]*.6,8,"#3f3331","#2a2322"),n.stack(C[0]*r+2,-1,9,3,8,6,"#3f3331","#2a2322")}),n.done()}function C1(i,t,e){var n=tr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#efebdf",h="#f3f1eb",g="#c9201f",m=14,u=r/m;function d(x,v){v.forEach(function(b){for(var _=1;_<3;_++)n.strip(x,b[0]*u+.3,b[1]*u-.3,_*lt+.5,5.4,h);for(var y=Math.ceil(b[0]+.5);y<b[1];y++)n.fin(x,y*u,0,lt*2+5.2,5.2,h,.8)})}var M={0:1,6:1,7:1,13:1},p=n.side(1,n.zs,function(x){x.rect(0,r,0,s,c),[0,6,7,13].forEach(function(y){x.rect(y*u,(y+1)*u,lt*2,s,l),x.rect(y*u,(y+1)*u,0,lt-.8,l)}),[3,10].forEach(function(y){x.rect((y+.06)*u,(y+.94)*u,lt,lt*2-.9,g),x.rect((y+.06)*u,(y+.94)*u,lt*2,s,g)}),x.rect(7*u-.9,7*u+.9,0,s,"#8e1a1c");for(var v=0;v<m;v++)for(var b=0;b<3;b++){var _=M[v]||(v===3||v===10)&&b;x.opening(_?"h":"e",(v+.5)*u,b*lt,mn({w:_?7.4:9.6,flip:v>6}))}});p.q(0,r,0,s,0),p.done(),d(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.01,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var f=[3.5/14,10.5/14],E={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},S=n.side(-1,n.zy,function(x){x.rect(0,r,0,s,c),[0,6,7,13].forEach(function(y){x.rect(y*u,(y+1)*u,lt*2,s,l)}),[6,7].forEach(function(y){x.rect(y*u,(y+1)*u,0,lt-.8,l)}),x.rect(7*u-.9,7*u+.9,0,s,"#8e1a1c"),f.forEach(function(y){var P=y*r;x.rect(P-24,P+24,lt*2,s,l),fs(x,P,E),x.rect(P-7.3,P+7.3,0,a,g),x.rect(P-2.9,P+2.9,lt,a,c),x.opening("t",P,0,mn({w:4.4,y0:lt*2-1.4,y1:lt*2+9.6,md:lt*2+2.6,two:1})),x.opening("t",P,0,mn({w:4.8,y0:lt+.8,y1:lt+7})),x.door(P,0,{portal:"#33363a",col:"#26292c",w:7})});for(var v=0;v<m;v++)if(!(v===3||v===10))for(var b={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[v],_=0;_<3;_++)x.opening(b?"h":"e",(v+.5)*u,_*lt,mn({w:b?7.4:9.6,flip:v%2}))},19);return S.q(0,r,0,s,0),f.forEach(function(x){ds(S,x*r,E,.2),n.strip(-1,x*r-11,x*r+11,a+.4,6,h),n.entrance(-1,x*r,0,{canopy:"#26292c",w:13,d:7})}),S.done(),d(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:"#34353a",edge:"#3a2c29",gutter:"#f0f0ed",end0:.5,end1:.5,gables:f.map(function(x){return{sd:-1,x:n.sideU(-1,x),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(x){n.end(x,{col:"#ece9df",rh:15,num:"33",par:"#34353a",nz:17}),n.cage(x,-10,lt*1.25,s+14),n.fire(x,-13.5,-5,[lt*1.25])}),n.party(0,4.4,"#44454b"),[[-.33,9,9,1],[-.23,12,16,0],[-.1,9,8,1],[0,10,9,0],[.14,8,6,0],[.27,12,15,0],[.385,12,15,0]].forEach(function(x){n.stack(x[0]*r,1,x[1],3.2,x[2],7,"#34353b","#26262a"),x[3]&&n.stack(x[0]*r+5.4,1,x[1],3.2,x[2],7.6,"#34353b","#26262a"),n.stack(x[0]*r+3,-1,8,3.2,7,6,"#34353b","#26262a")}),n.done()}function I1(i,t,e){var n=tr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",g="#3f302b",m="#3b3e42",u="#2b2d30",d=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function M(v,b,_,y){v.stripes(b,_,y*lt+.2,(y+1)*lt-(y===2?0:.8),g,"#2f231f",1)}var p=n.side(1,n.zs,function(v){v.rect(0,r,0,s,sn),[.206,.69].forEach(function(b){v.rect(b*r-6.4,b*r+6.4,0,lt*2,l),v.rect(b*r-6.4,b*r+6.4,lt*2,s,h)}),v.rect(.362*r,.513*r,0,lt,"#5a5a5e"),v.rect(.362*r,.513*r,lt,lt*2,h),v.rect(.362*r,.513*r,lt*2,s,l),v.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(b,_){v.rect(b*r-1.9,b*r+1.9,lt,lt*2,h),(_===1||_===2)&&v.rect(b*r-1.9,b*r+1.9,lt*2,s,l)}),M(v,.031*r-6.4,.031*r-3.9,2),M(v,.4*r+3.9,.4*r+6.6,2),M(v,.475*r-6.6,.475*r-3.9,2),M(v,.93*r+3.9,.93*r+7.6,2),M(v,.93*r-7.4,.93*r-3.9,1),d.forEach(function(b,_){for(var y=0;y<3;y++)v.opening(b[0]==="e"||!y?"e":"h",b[1]*r,y*lt,mn({w:b[0]==="e"?9.8:y?7.2:8.6,flip:_>6&&_%2}))})});p.q(0,r,0,s,0),p.done(),d.forEach(function(v){for(var b=v[0]==="e"?5.9:4.7,_=1;_<3;_++)n.strip(1,v[1]*r-b,v[1]*r+b,_*lt+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var f=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],E=[.26,.765],S={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},x=n.side(-1,n.zy,function(v){v.rect(0,r,0,s,sn),v.rect(.442*r,.597*r,0,lt-.6,g),v.rect(.505*r,.535*r,lt*2,s,c),v.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),E.forEach(function(b){v.rect(b*r-22,b*r+22,0,s,c),fs(v,b*r,S)}),f.forEach(function(b){if(b[0]==="n"){var _=b[1]*r,y=b[1]<.23||b[1]>.6&&b[1]<.74?-1:1;v.rect(_-6,_+6,lt,lt*2-.4,h),v.stripes(_-6,_+6,0,lt-.8,g,"#2f231f",1)}b[0]==="e"&&v.rect(b[1]*r-5.2,b[1]*r+5.2,lt*2-2,lt*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(b){var _=f[b[0]][1]*r,y=b[1]>0;M(v,y?_-6.4:_+3.9,y?_-3.9:_+6.4,2),M(v,y?_+3.9:_-6.4,y?_+6.4:_-3.9,1)}),f.forEach(function(b,_){var y=b[1]*r;if(b[0]==="t")v.opening("t",y,0,mn({w:5.4,y0:25.6,y1:33.6,md:31})),v.opening("t",y,0,mn({w:5.4,y0:20.2,y1:23.8})),v.opening("t",y,0,mn({w:5.4,y0:13.4,y1:18.8})),v.door(y,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var P=0;P<3;P++)v.opening(b[0]==="e"||!P?"e":"h",y,P*lt,mn({w:b[0]==="e"?9.8:P?7.2:8.6,flip:_%2}))})},19);return x.q(0,r,0,s,0),E.forEach(function(v){ds(x,v*r,S,.2),[-6.4,6.4].forEach(function(b){n.strip(-1,v*r+b-4,v*r+b+4,a+.4,3,m,u)}),n.entrance(-1,v*r,0,{canopy:"#26282b",w:9.5})}),f.forEach(function(v){if(v[0]!=="t")for(var b=v[0]==="e"?5.9:4.7,_=1;_<3;_++)n.strip(-1,v[1]*r-b,v[1]*r+b,_*lt+.4,3,m,u)}),x.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(v){n.boards(-1,v[0],v[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:"#2f3036",edge:"#33272a",end0:.5,end1:.5,gables:E.map(function(v){return{sd:-1,x:n.sideU(-1,v),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(v){n.end(v,{col:"#ebe9e4",rh:14,num:"35",par:"#35353b",nz:19}),n.fire(v,-15,2,[7,20,33]),n.cage(v,-13,33,s+15)}),n.party(-.0635*r,4.4,"#44454b"),[[-.385,12,14],[-.265,13,17],[-.155,12,14],[-.045,9,9],[.11,12,14],[.235,13,15],[.385,13,17]].forEach(function(v,b){n.stack(v[0]*r,1,v[1],3.2,v[2],8,"#37323a","#242226"),n.stack(v[0]*r+7,-1,7,3.2,b%2?12:7,b%2?7.4:3,"#37302f","#242226")}),n.done()}function P1(i,t,e){var n=tr(i,t,e,{floors:3,rh:13}),r=n.L,s=n.H,a=[["S",1.15],["I",.95],["P",1.1],["I",.95],["S",1.1],["J",1.65],["S",1.1],["I",.95],["P",1.1],["I",.95],["S",1.15]],o=a.reduce(function(f,E){return f+E[1]},0),l=0,c=a.map(function(f){var E=l,S=l+f[1]/o*r;return l=S,[f[0],E,S]}),h="#e6dfd0",g="#5a382a",m="#9a5a30";function u(f,E){f.rect(0,r,0,s+4,h);for(var S=0;S<s;S+=3.2)f.rect(0,r,S,S+.14,"#cfc6b4");c.forEach(function(x,v){var b=x[1],_=x[2],y=(b+_)/2,P=_-b;if(x[0]==="S"){f.rect(y-5.4,y+5.4,.4,s-2.2,g);for(var w=0;w<3;w++){for(var T=0;T<3;T++)Cn(f.g,f.x(y-4.9+T*3.35),f.y(w*lt+11),3*f.S,9.6*f.S,!0);w&&f.rect(y-4.9,y+4.9,w*lt+1.2,w*lt+5,"rgba(200,225,230,.45)")}}else if(x[0]==="P"){f.rect(b,_,0,s+3,"#f6f5f2"),f.rect(y-5,y+5,0,s-2.6,"#3a3633"),Cn(f.g,f.x(y-4.6),f.y(s-3),9.2*f.S,(s-16)*f.S,!0);var A=f.g;A.strokeStyle="#b9b4ab",A.lineWidth=f.S*.32;var G=qn(11+v);A.save(),A.beginPath(),A.rect(f.x(y-4.6),f.y(s-3),9.2*f.S,(s-16)*f.S),A.clip();for(var L=0;L<26;L++){A.beginPath();var C=y-4.6+G()*9.2,U=13+G()*(s-16),F=G()*3.14;A.moveTo(f.x(C-Math.cos(F)*7),f.y(U-Math.sin(F)*7)),A.lineTo(f.x(C+Math.cos(F)*7),f.y(U+Math.sin(F)*7)),A.stroke()}A.restore(),f.door(y,0,{portal:"#5a382a",col:"#4a2d20",w:6.6,h:10.6})}else{var D=x[0]==="J"?[y-P*.27,y+P*.27]:[y];f.ivy(b,_,s-5.6,s-1.6,E+v),f.ivy(b,b+2.2,lt,s-2,E+v+3),f.ivy(b,_,lt*2-1.6,lt*2+.6,E+v+9),f.ivy(b,_,lt-1.8,lt+.6,E+v+5),x[0]==="J"&&f.ivy(y-1.8,y+1.8,lt*1.9,s-2,31),f.rect(b+2,_-1,lt+.8,lt*2-1.8,m),x[0]!=="J"&&f.ivy(_-2,_,lt,lt*2,12+v),D.forEach(function(z){for(var O=0;O<3;O++)f.opening("d",z,O*lt,{frame:g,dark:1,w:6.8})})}})}[1,-1].forEach(function(f){var E=n.side(f,f>0?n.zs:n.zy,function(v){u(v,f>0?3:40)},4);E.q(0,r,0,s,0),c.forEach(function(v){var b=f>0?v[1]-r/2:r/2-v[2],_=b+v[2]-v[1],y=f*n.W/2,P=v[0]==="P"?3.4:v[0]==="S"?2:0,w=v[0]==="P"?s+3:v[0]==="S"?s+1.4:0;P?(E.q(v[1],v[2],0,w,P),n.sol.box(b+.05,_-.05,0,w-.05,Math.min(y-f*4,y+f*(P-.1)),Math.max(y-f*4,y+f*(P-.1)),v[0]==="P"?"#f6f5f2":h)):(n.sol.box(b,_,s-1.6,s+1.2,Math.min(y,y+f*2.8),Math.max(y,y+f*2.8),"#33353a"),(v[0]==="J"?[.23,.77]:[.5]).forEach(function(T){for(var A=1;A<3;A++)n.balcony(f,v[1]+(v[2]-v[1])*T,A*lt+.4,7.6,1.6,"#3b3230","#3b3230")}))}),E.done();var S=c.filter(function(v){return v[0]==="P"});S.forEach(function(v){n.entrance(f,(v[1]+v[2])/2,0,{canopy:"#f6f5f2",w:11,d:8})});var x=[[0,S[0][1]],[S[0][2],S[1][1]],[S[1][2],r]];n.terraces(f,x.map(function(v){return[v[0]/r+.004,v[1]/r-.004]}),11,{part:"#f4f2ee",step:14,deck:11,ph:5,front:"#4b3a33",deckC:"#cdbfa8",fh:4.2})});for(var d=[-r/2,c[4][2]-r/2+2,r/2],M="#5c6b7a",p=0;p<2;p++)n.roof({x0:d[p],x1:d[p+1],rh:13+(p?0:1.2),ov:2.8,color:M,edge:"#3a4450",tex:"seam",metal:.25,rough:.5});return[d[0]+.6,d[1],d[2]-.6].forEach(function(f){[-1,1].forEach(function(E){n.sol.slab([f-1.3,s+2.2,E*(n.W/2+2.8)],[f+1.3,s+2.2,E*(n.W/2+2.8)],[f+1.3,s+17.2,0],[f-1.3,s+17.2,0],3.4,"#f6f5f2")})}),[-1,1].forEach(function(f){n.end(f,{col:h,rh:14,num:"37",nz:6})}),[-.4,-.24,-.1,.07,.2,.32,.43].forEach(function(f){n.chimney(f*r,5,3.4,3.4,6,"#f4f2ee","#8f959b")}),n.done()}function L1(i,t,e){var n=tr(i,t,e,{floors:2,rh:9}),r=n.L,s=n.H,a=7,o=r/a,l="#ffffff",c="#7a5642",h="#a07a5c",g="#f0ebe0",m=n.side(1,n.zs,function(w){w.rect(0,r,0,s,g);for(var T=0;T<a;T++){var A=(T+.5)*o;[A-6.2,A+6.2].forEach(function(L){w.opening("c",L,-.6,{frame:l,w:9.6})}),w.rect(A-11.6,A+11.6,lt+.4,s,c),w.opening("c",A-5.4,lt-.4,{frame:l,w:7.6}),w.opening("c",A+5.4,lt-.4,{frame:l,w:7.6}),w.rect(T*o-.4,T*o+.4,0,s,"#d9d2c4");var G=w.g;G.fillStyle="#e8dfcf",G.fillRect(w.x(T*o),w.y(s+10),w.x(o)+1,10*w.S)}},10);m.q(0,r,0,s,0);var u=n.side(-1,n.zy,function(w){w.rect(0,r,0,s,g);for(var T=0;T<a;T++){var A=T*o,G=T===2||T===3;w.stripes(A+1,A+7,0,s,G?"#9a4a3c":c,G?"#6d3a30":h,2.1),w.rect(A+8,A+18.6,0,10.6,"#ffffff");for(var L=1;L<10;L+=1.3)w.rect(A+8.4,A+18.2,L,L+.16,"#cfd2d3");w.stripes(A+19.4,A+21.6,0,lt,c,h,2.1),w.rect(A+22.2,A+27.6,0,9.6,"#4a3428"),Cn(w.g,w.x(A+23.6),w.y(8.4),2.6*w.S,5*w.S,!0),w.rect(A+22.2-.5,A+22.2,0,10.2,l),w.rect(A+27.6,A+28.1,0,10.2,l),w.rect(A+21.7,A+28.1,9.6,10.2,l),w.rect(A+7.6,A+20,lt,s-.6,g),w.opening("c",A+13.8,lt+.2,{frame:l,w:8.6}),w.opening("w",A+25,lt,{frame:l,w:5}),(T===2||T===5)&&w.rect(A+20.4,A+29,lt+.6,lt+4.2,"#d8574a"),w.rect(A,A+o+.1,s,s+10,"#e8dfcf")}},10);u.q(0,r,0,s,0);for(var d=0;d<a;d++){var M=-r/2+(d+.5)*o,p=d*o;m.t([d*o,s],[(d+1)*o,s],[(d+.5)*o,s+9.2],.05),n.balcony(1,(d+.5)*o,lt+.5,23,6,g,"#5a3a2a"),[-11.6,11.6].forEach(function(w){n.sol.box(M+w-.6,M+w+.6,lt,s+.6,n.zs+4.8,n.zs+6,"#5a3a2a")}),n.sol.box(M-12.4,M+12.4,s-.2,s+1,n.zs,n.zs+6.2,"#5a3a2a");var f=r/2-(p+13.8);u.q(p+7.6,p+20,lt-.6,s-.6,3.4),n.sol.box(f-6.2,f+6.2,lt-1,lt-.6,n.zy-3.4,n.zy,"#3b2a22"),n.sol.box(f-6.4,f-5.7,lt-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(f+5.7,f+6.4,lt-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(f-13.6,f+6.8,s-.6,s+.4,n.zy-5,n.zy,"#3b2a22"),u.t([p,s],[p+o,s],[p+o/2,s+9.2],.05);var E=r/2-(p+24.9);n.sol.box(E-4,E+4,0,.9,n.zy-5,n.zy,"#cfcbc2"),n.chimney(M+o*.36,-2,4,7,5,"#e6e0d4","#4a4642")}m.done(),u.done();for(var S=new Ue,x=n.W/2+4,v=0;v<a;v++){var b=-r/2+(v+.5)*o;[-1,1].forEach(function(w){var T=[b+w*o/2,s-.2,x],A=[b,s+9.6,x],G=[b,s+9.6,-x],L=[b+w*o/2,s-.2,-x];S.quad(T,A,G,L,[0,0],[1.7,0],[1.7,x/5],[0,x/5]),n.sol.skirt(T,A,G,L,1.1,"#efece6")})}n.add(S.mesh(re("#4d4a49",{map:i.roofTex("tile"),side:Me}))),[-1,1].forEach(function(w){n.end(w,{col:"#f1eee7",rh:0})});for(var _=n.zs+31,y=[n.zs,_],P=0;P<=a;P++)Je(n.rail("#ffffff"),[-r/2+P*o,0,y[0]],[-r/2+P*o,0,y[1]],4.4);return Je(n.rail("#ffffff"),[-r/2,0,_],[r/2,0,_],4.4),n.sol.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8"),n.done()}function Df(i,t){var e={b31:R1,b33:C1,b35:I1,b37:P1,b21:L1,b41:T1,b43:E1,b45:w1};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function Nf(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),g=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=g;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],g=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(g){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/g,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/g;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function Uf(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(g){var m=new Xn;g.o.forEach(function(v,b){b?m.lineTo(v[0],v[1]):m.moveTo(v[0],v[1])}),g.h.forEach(function(v){var b=new Ci;v.forEach(function(_,y){y?b.lineTo(_[0],_[1]):b.moveTo(_[0],_[1])}),m.holes.push(b)});var u=null;g.z&&(u={},g.o.forEach(function(v,b){u[Math.round(v[0]*10)+","+Math.round(v[1]*10)]=g.z[b]}),(g.zh||[]).forEach(function(v,b){v.forEach(function(_,y){u[Math.round(g.h[b][y][0]*10)+","+Math.round(g.h[b][y][1]*10)]=_})}));for(var d=new Yi(m),M=d.attributes.position,p=d.index.array,f=0;f<p.length;f++){var E=f-f%3+2-f%3,S=M.getX(p[E]),x=M.getY(p[E]);r.push(i.vx(S),(u&&u[Math.round(S*10)+","+Math.round(x*10)]||0)+n.dy,i.vz(x)),e[n.m][0]==="meadow"?s.push((S-i.cx)*a,-(x-i.cy)*a):s.push(S*a,x*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Ve;c.setAttribute("position",new ce(r,3)),c.setAttribute("normal",new ce(o,3)),c.setAttribute("uv",new ce(s,2));var h=new be(c,re("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new Qt("#ffffff")},i.register(n.id,h))}})}function Ff(i,t){function e(n,r,s,a){var o=[],l=[];n.forEach(function(g){var m=g[2]-g[0],u=g[3]-g[1],d=Math.hypot(m,u)||1,M=-u/d*r/2,p=m/d*r/2,f=i.gy(g[0],g[1])+s,E=i.gy(g[2],g[3])+s,S=[i.vx(g[0]+M),f,i.vz(g[1]+p)],x=[i.vx(g[2]+M),E,i.vz(g[3]+p)],v=[i.vx(g[2]-M),E,i.vz(g[3]-p)],b=[i.vx(g[0]-M),f,i.vz(g[1]-p)];[S,x,v,S,v,b].forEach(function(_){o.push(_[0],_[1],_[2]),l.push(0,1,0)})});var c=new Ve;c.setAttribute("position",new ce(o,3)),c.setAttribute("normal",new ce(l,3));var h=new be(c,re(a));h.receiveShadow=!0,i.scene.add(h)}e(t.lines.dash,.9,.55,"#f1f1ec"),e(t.lines.stall,.55,.62,"#f2f2ee"),e(t.lines.cross,2.4,.56,"#f4f4f0")}function Of(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,g,m,u,d){for(var M=[],p=[],f=[],E=[],S=0;S<l;S++){var x=[[S,h],[S,g],[S+1,g],[S,h],[S+1,g],[S+1,h]].map(function(_){var y=_[0]/l,P=e.a[0]+a*s*y-o*_[1],w=e.a[1]+o*s*y+a*_[1];return[i.vx(P),i.gy(P,w)+d,i.vz(w),1-y*y*(3-2*y),P*u,w*u]});x.forEach(function(_){M.push(_[0],_[1],_[2]),p.push(1,1,1,_[3]),f.push(_[4],_[5]),E.push(0,1,0)})}var v=new Ve;v.setAttribute("position",new ce(M,3)),v.setAttribute("normal",new ce(E,3)),v.setAttribute("color",new ce(p,4)),v.setAttribute("uv",new ce(f,2));var b=new be(v,re("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));b.receiveShadow=!0,i.scene.add(b)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Bf(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8,"#2f5f4c"]},n=new Le,r={},s=ge(64,64,function(o){o.fillStyle="#7da65f",o.fillRect(0,0,64,64),o.fillStyle="#4d7536";for(var l=0;l<64;l+=10)o.fillRect(0,l,64,3);o.fillRect(0,0,4,64)},1,1),a=new Ue;t.fences.forEach(function(o){if(o[4]==="stone"){var l=i.vx(o[0]),c=i.vz(o[1]),h=i.vx(o[2]),g=i.vz(o[3]),m=Math.hypot(h-l,g-c),u=Math.max(1,Math.round(m/11)),d=i.gy(o[0],o[1]);n.slab([l,d+8.6,c-.6],[h,d+8.6,g-.6],[h,d+8.6,g+.6],[l,d+8.6,c+.6],9.4,"#a39b90","#a39b90");for(var M=0;M<5;M++)n.slab([l,d+1.2+M*1.7,c-.68],[h,d+1.2+M*1.7,g-.68],[h,d+1.2+M*1.7,g+.68],[l,d+1.2+M*1.7,c+.68],.18,"#857d73","#857d73");for(var p=0;p<=u;p++){var f=l+(h-l)*p/u,E=c+(g-c)*p/u;n.box(f-1.1,f+1.1,d,d+10,E-1.1,E+1.1,"#968e84"),n.box(f-1.5,f+1.5,d+10,d+10.7,E-1.5,E+1.5,"#7d766d")}return}for(var S=e[o[4]],x=Math.hypot(o[2]-o[0],o[3]-o[1]),v=Math.max(1,Math.ceil(x/16)),b=[],_=0;_<=v;_++){var y=o[0]+(o[2]-o[0])*_/v,P=o[1]+(o[3]-o[1])*_/v;b.push([i.vx(y),i.gy(y,P),i.vz(P)])}for(var w=0;w<v;w++){var T=b[w],A=b[w+1];o[4]==="slat"?a.quad(T,A,[A[0],A[1]+S[0],A[2]],[T[0],T[1]+S[0],T[2]],[0,0],[1,0],[1,1],[0,1]):Je(r[S[1]]=r[S[1]]||new Ue,T,A,S[0]),n.box(T[0]-.35,T[0]+.35,T[1],T[1]+S[0]+.5,T[2]-.35,T[2]+.35,S[1])}}),i.put(a.mesh(re("#ffffff",{map:s,side:Me}))),Object.keys(r).forEach(function(o){var l=r[o].mesh(xa(o),!1);l.receiveShadow=!1,i.put(l)}),i.put(n.mesh())}function zf(i,t){var e=new Le,n=qn(9),r=ge(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Ue;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,g=a[4]/2,m=0;m<l;m++){var u=m*o/l,d=(m+1)*o/l,M=a[5]*(.94+n()*.12),p=function(y,P){var w=a[0]+c*y-h*P,T=a[1]+h*y+c*P;return[i.vx(w),i.gy(a[0]+c*y,a[1]+h*y),i.vz(T)]},f=p(u,-g),E=p(d,-g),S=p(d,g),x=p(u,g),v=function(y){return[y[0],y[1]+M,y[2]]},b=(d-u)/7,_=M/7;s.quad(x,S,v(S),v(x),[0,0],[b,0],[b,_],[0,_]),s.quad(E,f,v(f),v(E),[0,0],[b,0],[b,_],[0,_]),s.quad(v(x),v(S),v(E),v(f),[0,0],[b,0],[b,g/3.5],[0,g/3.5]),s.quad(f,x,v(x),v(f),[0,0],[.6,0],[.6,_],[0,_]),s.quad(S,E,v(E),v(S),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(re("#ffffff",{map:r,side:Me})))}function kf(i,t){var e=new Le,n=new Ue;t.stairs.forEach(function(r){var s=[r[0],r[1]],a=[r[2],r[3]],o=r[4]/2,l=r[5],c=r[6],h=Math.hypot(a[0]-s[0],a[1]-s[1]),g=Math.max(6,Math.round((l-c)/.8)),m=(a[0]-s[0])/h,u=(a[1]-s[1])/h;function d(y,P,w){return[i.vx(s[0]+m*y-u*P),w,i.vz(s[1]+u*y+m*P)]}for(var M=0;M<g;M++){var p=h*M/g,f=h*(M+1)/g,E=l-(l-c)*M/g+.7,S=l-(l-c)*(M+1)/g+.7;e.quad(d(p,-o,E),d(f,-o,E),d(f,o,E),d(p,o,E),"#dfdad0"),e.quad(d(f,-o,E),d(f,-o,S),d(f,o,S),d(f,o,E),"#a9a49a")}if([-1,1].forEach(function(y){var P=y*o,w=y*(o+1.3),T=d(0,P,l+2.6),A=d(h,P,c+2.6),G=d(h,w,c+2.6),L=d(0,w,l+2.6);e.quad(T,A,G,L,"#f4f2ee"),[[T,A],[L,G]].forEach(function(z){e.quad([z[0][0],z[0][1]-5,z[0][2]],[z[1][0],z[1][1]-5,z[1][2]],z[1],z[0],"#f1efea")}),e.quad([A[0],A[1]-5,A[2]],[G[0],G[1]-5,G[2]],G,A,"#f1efea");var C=d(0,y*(o+.65),l+2.6),U=d(h,y*(o+.65),c+2.6);e.bar([C[0],C[1]+4,C[2]],[U[0],U[1]+4,U[2]],.45,"#3a3d40");for(var F=0;F<=4;F++){var D=[C[0]+(U[0]-C[0])*F/4,C[1]+(U[1]-C[1])*F/4,C[2]+(U[2]-C[2])*F/4];e.box(D[0]-.22,D[0]+.22,D[1],D[1]+4,D[2]-.22,D[2]+.22,"#3a3d40")}}),r[4]>11.5){var x=d(0,0,l+.7),v=d(h,0,c+.7);e.bar([x[0],x[1]+5,x[2]],[v[0],v[1]+5,v[2]],.45,"#3a3d40");for(var b=0;b<=5;b++){var _=[x[0]+(v[0]-x[0])*b/5,x[1]+(v[1]-x[1])*b/5,x[2]+(v[2]-x[2])*b/5];e.box(_[0]-.2,_[0]+.2,_[1],_[1]+5,_[2]-.2,_[2]+.2,"#3a3d40")}}}),t.walls.forEach(function(r){var s=Math.hypot(r[2]-r[0],r[3]-r[1]),a=-(r[3]-r[1])/s*.8,o=(r[2]-r[0])/s*.8;e.poly([[i.vx(r[0]+a),i.vz(r[1]+o)],[i.vx(r[2]+a),i.vz(r[3]+o)],[i.vx(r[2]-a),i.vz(r[3]-o)],[i.vx(r[0]-a),i.vz(r[1]-o)]],r[4],r[5],"#9d9890","#cfcac1")}),t.barriers.forEach(function(r){var s=i.gy(r[0],r[1]),a=i.vx(r[0]),o=i.vz(r[1]),l=Math.cos(r[2]),c=Math.sin(r[2]);e.box(a-1.3,a+1.3,s,s+5,o-1.3,o+1.3,"#d8dadb");for(var h=Math.round(r[3]/4),g=r[3]/h,m=0;m<h;m++)e.bar([a+l*m*g,s+4.4,o+c*m*g],[a+l*(m+1)*g,s+4.4,o+c*(m+1)*g],.7,m%2?"#d0312d":"#ffffff");e.box(a+l*r[3]-.7,a+l*r[3]+.7,i.gy(r[0]+l*r[3],r[1]+c*r[3]),s+4.2,o+c*r[3]-.7,o+c*r[3]+.7,"#d8dadb")}),i.put(e.mesh())}function Gf(i,t){var e=new ke,n=Qi([new Ri(.35,.5,30,6).translate(0,15,0),new ln(6,.5,.6).translate(0,30,2.4).rotateY(0),new ln(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new Qe(n,re("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=Qi([new ln(8,.5,2.2).translate(0,2.1,0),new ln(8,2,.4).translate(0,3.4,-1.1),new ln(.6,2,2).translate(-3,1,0),new ln(.6,2,2).translate(3,1,0)]),a=new Qe(s,re("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function Vf(i,t){(t.stops||[]).forEach(function(e,n){var r=Sn(i,{c:e,ang:e[2]},0),s=new Le,a=new Ue;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(re("#a9cbd8",{transparent:!0,opacity:.42,side:Me,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),cn(i,r,s.mesh(),n?null:"bus-stop")})}function Sn(i,t,e){var n=new ke;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function cn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Hf(i,t){var e=new Le,n=new Ue,r=ge(256,128,function(w){w.fillStyle="#efe2c9",w.fillRect(0,0,256,128),[[26,1],[154,0]].forEach(function(T){w.fillStyle="#fff",w.fillRect(T[0]-5,24,74,T[1]?104:74),w.fillStyle="#4c606d",w.fillRect(T[0],30,30,T[1]?98:62),w.fillRect(T[0]+34,30,30,T[1]?98:62)}),w.fillStyle="#7c5a3e",w.fillRect(0,122,256,6)},1,1),s=new Ue;function a(w,T,A,G,L){var C=Math.cos(w.ang),U=Math.sin(w.ang),F=w.len/2+L,D=w.wid/2+L,z=Math.min(D,F*.6),O=function(gt,Gt,vt){return[i.vx(w.c[0]+C*gt-U*vt),T+Gt,i.vz(w.c[1]+U*gt+C*vt)]},k=O(-F,A,-D),q=O(F,A,-D),st=O(F,A,D),H=O(-F,A,D),j=O(-F+z,A+G,0),tt=O(F-z,A+G,0),$=w.len/10,X=Math.hypot(D,G)/10;n.quad(H,st,tt,j,[0,0],[$,0],[$-z/10,X],[z/10,X]),n.quad(q,k,j,tt,[0,0],[$,0],[$-z/10,X],[z/10,X]),n.tri(k,H,j,[0,0],[D/5,0],[D/10,X]),n.tri(st,q,tt,[0,0],[D/5,0],[D/10,X]),e.quad(k,q,st,H,"#efe9dd")}function o(w,T,A,G){for(var L=0;L<w.length;L++){var C=w[L],U=w[(L+1)%w.length],F=Math.max(1,Math.round(Math.hypot(U[0]-C[0],U[1]-C[1])/22)),D=[i.vx(C[0]),T-6,i.vz(C[1])],z=[i.vx(U[0]),T-6,i.vz(U[1])];e.quad(D,z,[z[0],T,z[2]],[D[0],T,D[2]],"#8d8478"),s.quad([D[0],T,D[2]],[z[0],T,z[2]],[z[0],T+A,z[2]],[D[0],T+A,D[2]],[0,0],[F,0],[F,G],[0,G])}}t.cottages.forEach(function(w,T){o(w.poly,w.z,26,2),a(w.r,w.z,26,12,3.4);var A=w.r.c;e.box(i.vx(A[0])+6,i.vx(A[0])+9,w.z+28,w.z+43,i.vz(A[1])-1.5,i.vz(A[1])+1.5,"#8a5a48");var G=w.poly.reduce(function(U,F){return F[1]>U[1]?F:U}),L=i.vx(A[0]),C=i.vz(Math.max.apply(0,w.poly.map(function(U){return U[1]})));e.box(L-3.4,L+3.4,w.z,w.z+9.6,C-3,C+.4,"#5b4032"),e.box(L-5,L+5,w.z+10,w.z+10.8,C-2,C+5,"#5b4a41")}),l("cottages");function l(w){[e.mesh(),s.mesh(re("#ffffff",{map:r,side:Me})),n.mesh(re("#5b4a41",{map:i.roofTex("tile"),side:Me}))].forEach(function(T){T&&(T.userData={id:w,part:w},i.scene.add(T),i.register(w,T))}),e=new Le,s=new Ue,n=new Ue}var c=t.priv,h=Math.cos(c.ang),g=Math.sin(c.ang),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(w){var T=w[0]*c.len/2,A=w[1]*c.wid/2;return[c.c[0]+h*T-g*A,c.c[1]+g*T+h*A]});o(m,c.z,13,1),a(c,c.z,13,10,3),l("pool-eco");var u=t.locker,d=Sn(i,{c:[u[0],u[1]],ang:u[3]},u[2]),M=ge(256,160,function(w,T,A){w.fillStyle="#e2001a",w.fillRect(0,0,T,A),w.fillStyle="#ffffff";for(var G=0;G<8;G++)for(var L=0;L<4;L++)G===3&&L<2||(w.fillStyle="#f7f7f5",w.fillRect(G*32+2,34+L*31,28,28));w.fillStyle="#26282b",w.fillRect(99,36,26,56),w.fillStyle="#ffffff",w.font="700 21px Arial",w.textAlign="center",w.fillText("\u041D\u041E\u0412\u0410 \u041F\u041E\u0428\u0422\u0410",T/2,24)},1,1,!0),p=new Le;p.box(-7.5,7.5,.5,10,-2,2,"#e2001a"),p.box(-8.4,8.4,10.6,11.2,-3.6,3.4,"#c9ccce"),p.box(-8,8,.5,1.1,-4,3,"#b9b5ac"),cn(i,d,p.mesh(),"np-locker");var f=new Ue;[[-1,-2.1],[1,2.1]].forEach(function(w){f.quad([-w[0]*-7.4*-1,1,w[1]],[w[0]*7.4,1,w[1]],[w[0]*7.4,10,w[1]],[-w[0]*7.4,10,w[1]],[0,0],[1,0],[1,1],[0,1])}),cn(i,d,f.mesh(re("#ffffff",{map:M,side:Me})),"np-locker");var E=t.tramp,S=Sn(i,{c:E,ang:-.168},E[2]),x=new Le,v=13,b=8.6,_=new Ue,y=[[-v,-b],[-v/3,-b],[v/3,-b],[v,-b],[v,b],[v/3,b],[-v/3,b],[-v,b]];x.box(-v,v,3,3.5,-b,b,"#2b3a8c","#2f6fd0"),x.box(-v+1.7,v-1.7,3.5,3.7,-b+1.7,b-1.7,"#1c1e21"),x.box(-v+1.7,-v+2.6,3.5,3.8,-b+1.7,b-1.7,"#f2c230"),x.box(v-2.6,v-1.7,3.5,3.8,-b+1.7,b-1.7,"#f2c230"),y.forEach(function(w,T){for(var A=0;A<14;A+=1.4)x.box(w[0]-.42,w[0]+.42,A,A+1.4,w[1]-.42,w[1]+.42,Math.round(A/1.4)%2?"#ffffff":"#d8242e");for(var G=y[(T+1)%8],L=Math.hypot(G[0]-w[0],G[1]-w[1]),C=Math.round(L/1.7),U=0;U<C;U++){var F=[w[0]+(G[0]-w[0])*U/C,14,w[1]+(G[1]-w[1])*U/C],D=[w[0]+(G[0]-w[0])*(U+1)/C,14,w[1]+(G[1]-w[1])*(U+1)/C];x.bar(F,D,.8,U%2?"#ffffff":"#d8242e")}mh(_,[w[0],3.8,w[1]],[G[0],3.8,G[1]],10)}),x.bar([v+4,0,0],[v,3.2,0],.7,"#8d9398"),cn(i,S,x.mesh(),"trampoline");var P=_.mesh(i.net("#dfe3e2",.75),!1);P.receiveShadow=!1,S.add(P),Wf(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function Wf(i,t,e,n,r){var s=Sn(i,t,e+.8),a=new Le,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",g="#f2c230",m="#2f6fd0",u="#3f9a4a",d="#8a5a3a",M="#7d4fb0";function p($,X,gt,Gt,vt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(zt){a.box($+zt[0]-.4,$+zt[0]+.4,0,14.5,X+zt[1]-.4,X+zt[1]+.4,gt)}),a.box($-3.8,$+3.8,6,6.6,X-3.8,X+3.8,"#b98b5a"),[-1,1].forEach(function(zt){a.box($-3.8,$+3.8,7,9,X+zt*3.7-.2,X+zt*3.7+.2,Gt)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(zt,Xt,ht){var Et=ht[(Xt+1)%4];a.tri([$+zt[0],14,X+zt[1]],[$+Et[0],14,X+Et[1]],[$,14+vt,X],c?"#d4733a":Gt)})}function f($,X,gt,Gt,vt){a.slab([$-1.5*(Gt?1:0),6.8,X-1.5*(gt?1:0)],[$+1.5*(Gt?1:0),6.8,X+1.5*(gt?1:0)],[$+gt+1.5*(Gt?1:0),1.2,X+Gt+1.5*(gt?1:0)],[$+gt-1.5*(Gt?1:0),1.2,X+Gt-1.5*(gt?1:0)],.8,vt)}function E($,X,gt,Gt){[-1,1].forEach(function(vt){[-1,1].forEach(function(zt){a.bar([$+vt*gt/2,0,X+zt*3.2],[$+vt*gt/2,11.4,X],.8,Gt)})}),a.bar([$-gt/2,11.4,X],[$+gt/2,11.4,X],.8,g),[-.24,.24].forEach(function(vt){[-1.2,1.2].forEach(function(zt){a.bar([$+vt*gt+zt,11.2,X],[$+vt*gt+zt,3,X],.18,"#3a3f44")}),a.box($+vt*gt-1.7,$+vt*gt+1.7,2.6,3.1,X-.9,X+.9,vt>0?m:h)})}function S($,X,gt){a.box($-4,$+4,1.8,2.4,X-1.1,X+1.1,d),a.box($-4,$+4,2.6,4.6,X+.9*gt,X+1.3*gt,d),a.box($-3.2,$-2.6,0,1.8,X-1,X+1,"#33373b"),a.box($+2.6,$+3.2,0,1.8,X-1,X+1,"#33373b")}if(c){var x=-o*.3,v=-3;p(x,v,"#5a3626",g,6),p(x+14,v-2,"#5a3626",g,8),p(x+27,v+1,"#5a3626",g,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function($){for(var X=7,gt=0;gt<X;gt++){var Gt=$[0]+($[1]-$[0])*gt/X,vt=$[0]+($[1]-$[0])*(gt+1)/X,zt=function(Xt){var ht=(Xt-$[0])/($[1]-$[0]);return 6.3+Math.sin(ht*3.1416)*1.3};a.slab([x+Gt,zt(Gt),v+$[2]-2],[x+vt-.1,zt(vt),v+$[2]-2],[x+vt-.1,zt(vt),v+$[2]+2],[x+Gt,zt(Gt),v+$[2]+2],.5,gt%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Xt){[2.2,3.8].forEach(function(ht){a.bar([x+Gt,zt(Gt)+ht,v+$[2]+Xt],[x+vt,zt(vt)+ht,v+$[2]+Xt],.35,g)})})}});var b=[x+14,v+7.4];a.cyl(b[0],b[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var y=-1.6+_*.36,P=y+.36,w=6.6-_*.39,T=w-.39,A=function($,X,gt){return[b[0]+X*Math.cos($),gt,b[1]+X*Math.sin($)]};a.slab(A(y,1.6,w),A(P,1.6,T),A(P,4.4,T),A(y,4.4,w),.5,h),a.slab(A(y,4.3,w+1.2),A(P,4.3,T+1.2),A(P,4.7,T+1.2),A(y,4.7,w+1.2),1.4,"#b7252b")}f(x+27,v+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function($){a.bar([x+27+$,7.6,v+5],[x+27+$,2,v+15],.5,g)}),f(x-4,v,-8,0,"#b98b5a");var G=o*.24,L=-l*.22,C=34;a.bar([G-C/2,12,L],[G+C/2,12,L],.9,g),[-1,1].forEach(function($){[-1,1].forEach(function(X){a.bar([G+$*C/2,0,L+X*3.6],[G+$*C/2,12,L],.8,m)}),[3,6,9].forEach(function(X){var gt=3.6*(1-X/12);a.bar([G+$*C/2,X,L-gt],[G+$*C/2,X,L+gt],.5,m)}),[-1,1].forEach(function(X){a.bar([G+$*C/6,0,L+X*3.6],[G+$*C/6,12,L],.8,h)})}),[-C/3,C/3].forEach(function($){[-3,3].forEach(function(X){a.bar([G+$+X,11.8,L],[G+$+X,3,L-1.6],.35,"#e0722a"),a.bar([G+$+X,11.8,L],[G+$+X,3,L+1.6],.35,"#e0722a")}),[-1,1].forEach(function(X){a.box(G+$-2.8,G+$+2.8,3,3.5,L+X*1.8-.9,L+X*1.8+.9,h),a.box(G+$-2.8,G+$+2.8,3.5,6,L+X*2.7-.2,L+X*2.7+.2,h)}),a.box(G+$-2.4,G+$+2.4,1.6,1.9,L-1.6,L+1.6,"#e0722a")}),[-1.8,1.8].forEach(function($){[-.9,.9].forEach(function(X){a.bar([G+$+X,11.8,L],[G+$+X,3.2,L],.18,"#3a3f44")}),a.box(G+$-1.2,G+$+1.2,2.8,3.2,L-.8,L+.8,$>0?m:h)});var U=o*.3,F=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function($){a.box(U+$[0]-.4,U+$[0]+.4,0,10.5,F+$[1]-.4,F+$[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function($){a.bar([U+$[0],10.3,F+$[1]],[U+$[2],10.3,F+$[3]],.5,"#4a4f54")}),a.box(U-7,U-6.4,.4,9.4,F-3.4,F+3.4,h);for(var D=0;D<9;D++)a.box(U-6.4,U-6,1.4+D%3*2.8,2.2+D%3*2.8,F-2.4+Math.floor(D/3)*2,F-1.6+Math.floor(D/3)*2,[g,"#ffffff",m][D%3]);for(var z=-6;z<=6;z+=2)a.bar([U+z,0,F-4],[U+z,10.3,F-4],.2,"#2b2e31");for(var O=2;O<10;O+=2)a.bar([U-7,O,F-4],[U+7,O,F-4],.2,"#2b2e31");S(0,l*.38,1),S(-o*.32,l*.38,1)}else{var k=0;p(-o*.42,k-1,M,h,5),p(-o*.42+10,k-1,M,g,6),a.box(-o*.42+3.6,-o*.42+6.4,6,6.5,-3,1,"#b98b5a"),f(-o*.42+10,3,0,8,g),f(-o*.42-1,3,0,8,h),a.cyl(-o*.42+4,7,1.6,1.6,0,6.5,M,10);var q=-o*.16;a.box(q-5,q+1,1.2,4.4,-2,2,u),a.box(q+1,q+5,1.2,8,-2.2,2.2,"#2f7f3b"),a.box(q+.6,q+5.4,8,8.7,-2.6,2.6,g),a.cyl(q-3.4,0,.8,1,4.4,7,"#26282b"),[-4,-1,3].forEach(function($){a.cyl(q+$,-2.2,1.1,1.1,.2,2.2,h),a.cyl(q+$,2.2,1.1,1.1,.2,2.2,h)}),a.box(q+6,q+12,1.2,3.4,-2,2,"#4fb05b");for(var st=0;st<8;st++){var H=st/8*6.2832,j=(st+1)/8*6.2832;a.tri([o*.06,1.8,0],[o*.06+5.4*Math.cos(H),1.5,5.4*Math.sin(H)],[o*.06+5.4*Math.cos(j),1.5,5.4*Math.sin(j)],[h,"#ffffff",m,"#ffffff",g,"#ffffff",u,"#ffffff"][st])}a.cyl(o*.06,0,.4,.4,0,5,"#8d9398"),a.bar([o*.06-3.4,4.6,0],[o*.06+3.4,4.6,0],.4,h),a.poly([[o*.2-7,-4],[o*.2+6,-4.6],[o*.2+7,-2],[o*.2-5,-1.4]],0,9,"#2f86d6","#66b3ea");for(var tt=0;tt<12;tt++)a.box(o*.2-5+tt%4*3.2,o*.2-4.2+tt%4*3.2,1.4+Math.floor(tt/4)*2.6,2.2+Math.floor(tt/4)*2.6,-2.2,-.9,[h,g,u][tt%3]);E(o*.37,-1,15,m),S(-o*.02,l*.33,1),S(o*.24,l*.33,1)}cn(i,s,a.mesh(),n)}function Xf(i,t){var e=t.s43,n,r;r=Sn(i,e.pool,0),n=new Le;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(O){n.box(O[0],O[1],0,1.5,O[2],O[3],"#eeeae1","#f6f4ee")});var o=s-s*.6;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(O){[-1,1].forEach(function(k){n.bar([O[0]+k,1.4,O[1]+1.2],[O[0]+k,4.2,O[1]+.6],.3,"#c5cace"),n.bar([O[0]+k,4.2,O[1]+.6],[O[0]+k,1,O[1]-1],.3,"#c5cace")})});function l(O,k,q){var st=Math.cos(q),H=Math.sin(q),j=function(tt,$,X){return[O+st*tt-H*X,$,k+H*tt+st*X]};n.slab(j(-3.6,2,-1.5),j(1.6,2,-1.5),j(1.6,2,1.5),j(-3.6,2,1.5),.5,"#ffffff"),n.slab(j(1.6,2,-1.5),j(4.4,4,-1.5),j(4.4,4,1.5),j(1.6,2,1.5),.5,"#ffffff"),n.slab(j(-3.2,2.3,-1.2),j(1.4,2.3,-1.2),j(1.4,2.3,1.2),j(-3.2,2.3,1.2),.3,"#7fb6d6"),[-3,1.2].forEach(function(tt){[-1.1,1.1].forEach(function($){var X=j(tt,0,$);n.box(X[0]-.2,X[0]+.2,.6,1.8,X[2]-.2,X[2]+.2,"#9aa0a5")})})}function c(O,k,q){q=q||5.6,n.box(O-.25,O+.25,.6,12,k-.25,k+.25,"#8d9398"),[[-q,-q],[q,-q],[q,q],[-q,q]].forEach(function(st,H,j){var tt=j[(H+1)%4],$=[O+st[0],9.6,k+st[1]],X=[O+tt[0],9.6,k+tt[1]];n.tri($,X,[O,12.6,k],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][H]),n.quad([$[0],8.7,$[2]],[X[0],8.7,X[2]],X,$,"#cdd5da"),n.tri([O,9.5,k],[X[0],9.5,X[2]],[$[0],9.5,$[2]],"#b9c1c6")})}function h(O,k,q){var st=Math.abs(Math.cos(q))>.5,H=st?4.4:3.6,j=st?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(tt){n.box(O+tt[0]*H-.3,O+tt[0]*H+.3,.6,9.4,k+tt[1]*j-.3,k+tt[1]*j+.3,"#f2f0ea")}),n.box(O-H-.5,O+H+.5,9.4,10,k-j-.5,k+j+.5,"#fbfaf6"),n.box(O-H+.6,O+H-.6,1,2.6,k-j+.8,k+j-.8,"#e9e5da","#ffffff"),n.box(O-H+.4,O+H-.4,2.6,4.6,k-j+.4,k-j+1,"#d9d4c7")}for(var g=2*s/8,m=0;m<8;m++)m%2?(l(-s+g*(m+.28),-a-8,-Math.PI/2),l(-s+g*(m+.72),-a-8,-Math.PI/2)):c(-s+g*(m+.5),-a-8.6);for(var u=0;u<8;u++)u===2||u===5?c(-s+g*(u+.5),a+8):(l(-s+g*(u+.28),a+7.6,Math.PI/2),l(-s+g*(u+.72),a+7.6,Math.PI/2));for(var d=0;d<7;d++)l(-s-9,-a+3+d*(2*a-6)/6,Math.PI);cn(i,r,n.mesh(),"pool"),Wf(i,e.kids2,0,"kids2","pool"),D1(i,e.cafe),r=Sn(i,e.terrace,0),n=new Le;for(var M=e.terrace.len/2,p=e.terrace.wid/2,f=p,E=0;E<5;E++){var S=-M+(E+.5)*2*M/5;c(S,f-8.4,M/5-.7),[-1,1].forEach(function(O){n.box(S-4,S+4,1,2.8,f-8.4+O*5-.9,f-8.4+O*5+.9,"#8a6a4c","#e9e2d2")}),n.box(S-2,S+2,3,3.5,f-10,f-6.8,"#7a5a3f"),n.box(S-.3,S+.3,1,3,f-8.7,f-8.1,"#54483d")}n.box(-M,M,.9,5,f-.9,f,"#e9eaea","#f6f6f4");for(var x=0;x<5;x++){var v=-M+(x+.5)*2*M/5,b=-p+9;n.cyl(v,b,.3,.3,.8,3.3,"#7d858b",6),n.cyl(v,b,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(O){var k=O*1.5708+.6;n.box(v+4*Math.cos(k)-.9,v+4*Math.cos(k)+.9,.8,2.5,b+4*Math.sin(k)-.9,b+4*Math.sin(k)+.9,"#9aa3a9","#c7ced2")})}cn(i,r,n.mesh(),"cafe"),N1(i,e.field),n=new Le;var _=e.bbq[0].map(function(O){return[i.vx(O[0]),i.vz(O[1])]}),y=function(O,k){var q=_[0][0]*(1-O)+_[1][0]*O,st=_[0][1]*(1-O)+_[1][1]*O,H=_[3][0]*(1-O)+_[2][0]*O,j=_[3][1]*(1-O)+_[2][1]*O;return[q*(1-k)+H*k,st*(1-k)+j*k]};[.18,.4,.62,.84].forEach(function(O,k){var q=y(O,.62);n.box(q[0]-5,q[0]+5,2.9,3.5,q[1]-1.7,q[1]+1.7,"#ffffff"),n.box(q[0]-4,q[0]-3.4,.8,2.9,q[1]-1,q[1]+1,"#c9c5bc"),n.box(q[0]+3.4,q[0]+4,.8,2.9,q[1]-1,q[1]+1,"#c9c5bc"),[-1,1].forEach(function(st){n.box(q[0]-4.6,q[0]+4.6,1.8,2.2,q[1]+st*3.3-.7,q[1]+st*3.3+.7,"#a0714a")}),k%2&&P(q[0],q[1])});function P(O,k){n.box(O-.2,O+.2,3,11,k-.2,k+.2,"#8d9398"),n.box(O-5,O+5,11,11.5,k-4,k+4,"#ffffff")}[.3,.52,.74].forEach(function(O){var k=y(O,.16);n.box(k[0]-3,k[0]+3,.8,4.2,k[1]-1.4,k[1]+1.4,"#7f7a72","#33363a"),n.box(k[0]+1.4,k[0]+2.8,4.2,10,k[1]-1.1,k[1]+.5,"#8e877d"),n.box(k[0]-2.4,k[0]+1,4.2,4.6,k[1]-1,k[1]+1,"#c2512a")});var w=n.mesh();w.userData={id:"bbq"},i.scene.add(w),i.register("bbq",w),r=Sn(i,{c:e.plaza,ang:0},0),n=new Le,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var T=0;T<20;T++)if(T%5!==0){var A=T/20*6.2832,G=(T+1)/20*6.2832;n.slab([7.4*Math.cos(A),2.8,7.4*Math.sin(A)],[7.4*Math.cos(G),2.8,7.4*Math.sin(G)],[5.6*Math.cos(G),2.8,5.6*Math.sin(G)],[5.6*Math.cos(A),2.8,5.6*Math.sin(A)],1.8,"#9a6a44")}e.ham.forEach(function(O,k){var q=O[0]-e.plaza[0],st=O[1]-e.plaza[1],H=-.825*5.4,j=.565*5.4,tt=.565*1.7,$=.825*1.7;[-1,1].forEach(function(ht){n.bar([q+ht*H,.8,st+ht*j],[q+ht*H*1.22,8.2,st+ht*j*1.22],.55,"#6b4a33")});for(var X=0;X<6;X++){var gt=function(ht){return[q+H*(ht/3-1),2.8+3.4*Math.pow(ht/3-1,2),st+j*(ht/3-1)]},Gt=gt(X),vt=gt(X+1),zt=.35+.65*Math.sin(X/6*3.1416),Xt=.35+.65*Math.sin((X+1)/6*3.1416);n.quad([Gt[0]+tt*zt,Gt[1],Gt[2]+$*zt],[vt[0]+tt*Xt,vt[1],vt[2]+$*Xt],[vt[0]-tt*Xt,vt[1],vt[2]-$*Xt],[Gt[0]-tt*zt,Gt[1],Gt[2]-$*zt],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][k%4])}}),cn(i,r,n.mesh()),e.swg.forEach(function(O){var k=Sn(i,{c:O,ang:O[2]},0),q=new Le;[-4.4,4.4].forEach(function(st){[-1,1].forEach(function(H){q.bar([st,.8,H*2.6],[st,8.6,H*.7],.5,"#e9e6df")})}),q.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),q.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),q.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(st){q.bar([st,8.6,0],[st,3,.6],.22,"#7d858b")}),cn(i,k,q.mesh())});var L=Sn(i,e.gym,.9),C=new Le;[-7,0,7].forEach(function(O,k){var q=k%2?"#e0b23a":"#2f7d4f";C.box(O-.5,O+.5,0,7.4,-.5,.5,q),C.box(O-1.9,O+1.9,6.6,7.2,-.3,.3,q),k===1?(C.bar([O,3,0],[O,1,2.8],.5,"#3a3f44"),C.box(O-1.6,O+1.6,.8,1.2,2,3.6,"#3a3f44")):(C.box(O-1.1,O+1.1,2.2,2.7,1.2,3,"#3a3f44"),C.bar([O,2.4,0],[O,2.4,2],.5,"#3a3f44"),C.box(O-1,O+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),cn(i,L,C.mesh()),e.cano.forEach(function(O,k){var q=Sn(i,O,0),st=new Le,H=O.len/2+1.5,j=O.wid/2+2,tt=12.4,$=Math.round(O.len/23);st.slab([-H,tt+1.8,-j],[H,tt+1.8,-j],[H,tt+.4,j],[-H,tt+.4,j],1,"#776e6b","#2f3235");for(var X=0;X<=$;X++){var gt=-H+1+X*(2*H-2)/$;st.box(gt-.5,gt+.5,0,tt+.6,-j+1,-j+2,"#2f3235"),st.box(gt-.5,gt+.5,0,tt-.4,j-5,j-4,"#2f3235"),st.box(gt-.35,gt+.35,tt-.9,tt-.2,-j+1,j-.5,"#2f3235")}for(var Gt=0;Gt<2*H;Gt+=5)st.quad([-H+Gt,tt+1.95,-j],[-H+Gt+.4,tt+1.95,-j],[-H+Gt+.4,tt+.55,j],[-H+Gt,tt+.55,j],"#625a57");if(k){st.box(-H+1.5,H-2,0,9.6,j-3.4,j-2.4,"#d9cfbb","#cfc4ae");for(var vt=1.8;vt<9;vt+=2)st.box(-H+1.5,H-2,vt,vt+.14,j-2.45,j-2.3,"#b9ad97");var zt=new be(new yn(22,4.4),re("#ffffff",{map:ge(512,104,function(Xt,ht,Et){Xt.fillStyle="#3a2c22",Xt.fillRect(0,0,ht,Et),Xt.fillStyle="#fff",Xt.font="700 74px Arial",Xt.textAlign="center",Xt.textBaseline="middle",Xt.fillText("PARKING",ht/2,Et*.54)},1,1,!0)}));zt.position.set(H+.6,tt+2.6,0),zt.rotation.y=Math.PI/2,q.add(zt),st.box(H-.2,H+.5,tt+.4,tt+4.8,-11.2,11.2,"#3a2c22")}q.add(st.mesh())});var U=Sn(i,{c:e.kpp,ang:e.kpp[2]},.55),F=new Le;F.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),F.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),F.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(O){F.box(-3.2,3.2,4.4,8.4,Math.min(O*3.9,O*4.05),Math.max(O*3.9,O*4.05),"#54483a"),F.box(-.15,.15,4.4,8.4,Math.min(O*4,O*4.15),Math.max(O*4,O*4.15),"#c9c3bd")}),F.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),F.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),cn(i,U,F.mesh()),r=Sn(i,e.wash,0),n=new Le,s=e.wash.len/2,a=e.wash.wid/2;var D="#4a3a30";n.box(-s,s,13,14.4,-a-1,a+2.4,D,"#6a6560"),n.box(-s-.6,s+.6,14.4,18,-a-1.6,a+3,"#3b2f28","#6f6a65"),[-s,0,s].forEach(function(O){n.box(O-.7,O+.7,0,13,-a,a,"#8d9398")}),n.box(-s,s,.2,.72,-a,a+.4,"#a4abaf","#aeb5b9"),n.box(-s,s,0,13,-a,-a+.8,"#a9b2b8"),[-s/2,s/2].forEach(function(O){n.box(O-6,O+6,11.4,12.4,-2,-1,"#e2b430"),n.box(O+5.6,O+7.2,0,6.4,a-5,a-3.4,"#1f6fd0"),n.quad([O-7,.75,-a+1],[O+7,.75,-a+1],[O+7,.75,a],[O-7,.75,a],"#9aa3a8")}),cn(i,r,n.mesh(),"wash");var z=new be(new yn(2*s,3.2),re("#ffffff",{map:ge(1024,96,function(O,k,q){O.fillStyle="#3b2f28",O.fillRect(0,0,k,q),O.fillStyle="#fff",O.font="700 54px Arial",O.textAlign="center",O.textBaseline="middle",O.fillText("SELF-SERVICE CAR WASH",k/2,q*.54)},1,1,!0)}));z.position.set(0,16.2,a+3.2),cn(i,r,z,"wash"),U1(i,e.dogs)}function D1(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Le,l=new Ue,c=(a-s)/r,h=-1,g=Math.sin(t.ang);h=g>=0?1:-1,[-1,1].forEach(function(M){o.quad([-n,0,M*r],[n,0,M*r],[n,s,M*r],[-n,s,M*r],"#dde1e4");for(var p=1;p<14;p++){var f=-n+p*n/7;o.box(f-.1,f+.1,.6,s-.3,M*r-.1,M*r+.12*M,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,M*r-.1,M*r+.3*M,"#565c62")}),o.quad([-h*n,0,-r],[-h*n,0,r],[-h*n,s,r],[-h*n,s,-r],"#dde1e4"),o.tri([-h*n,s,-r],[-h*n,s,r],[-h*n,a,0],"#dde1e4");var m=ge(256,384,function(M,p,f){var E=M.createLinearGradient(0,0,0,f);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),M.fillStyle=E,M.fillRect(0,0,p,f),M.fillStyle="#3a332d";for(var S=0;S<=p;S+=42)M.fillRect(S-2,0,5,f);[.62,.81].forEach(function(x){M.fillRect(0,f*x,p,5)}),M.fillStyle="#ffffff",M.font="700 34px Arial",M.textAlign="center",M.fillText("CAFE 43",p/2,f*.57),M.fillRect(p*.36,f*.7,p*.28,5),M.fillRect(p*.36,f*.7,5,f),M.fillRect(p*.64,f*.7,5,f)},1,1,!0),u=h*(n-1.2);l.quad([u,0,h*r],[u,0,-h*r],[u,s,-h*r],[u,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([u,s,h*r],[u,s,-h*r],[u,a,0],[0,s/a],[1,s/a],[.5,1]);var d=n+1.4;[-1,1].forEach(function(M){if(o.slab([-d,s-c*1.4,M*(r+1.4)],[d,s-c*1.4,M*(r+1.4)],[d,a+1,0],[-d,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(v){o.slab([v*d-.9,s-c*1.4+.3,M*(r+1.6)],[v*d+.9,s-c*1.4+.3,M*(r+1.6)],[v*d+.9,a+1.4,0],[v*d-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(v*d-.9,v*d+.9,0,s,M*(r+.6)-.8,M*(r+.6)+.8,"#fbfbf8")}),M===h)for(var p=-n+1.6;p<n-5;p+=7.2)for(var f=0;f<2;f++){var E=.16+f*.4,S=E+.34,x=function(v,b){return[v,s-c*1.4+(a+1-s+c*1.4)*b+.5,M*(r+1.4)*(1-b)]};o.slab(x(p,E),x(p+6.4,E),x(p+6.4,S),x(p,S),.4,"#4d6296","#dfe3e8")}}),cn(i,e,o.mesh(),"cafe"),cn(i,e,l.mesh(re("#ffffff",{map:m,roughness:.12,metalness:.4,side:Me})),"cafe")}function N1(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=new Ue,a=new Le,o=function(d,M,p,f){a.quad([d,1.1,p],[M,1.1,p],[M,1.1,f],[d,1.1,f],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,g=(c+1)/24*6.2832,m=function(d,M){return[d*Math.cos(M),1.1,d*Math.sin(M)]};a.quad(m(5,h),m(5,g),m(4.6,g),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(d){var M=function(b,_,y,P,w){for(var T=0;T<w;T++){var A=y+(P-y)*T/w,G=y+(P-y)*(T+1)/w,L=function(C,U){return[b-d*C*Math.cos(U),1.1,C*Math.sin(U)]};a.quad(L(_,A),L(_,G),L(_-l,G),L(_-l,A),"#f6f6f2")}},p=d*(n-1.5),f=d*(n-12.2);o(f-l/2,f+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(b){o(Math.min(f,p),Math.max(f,p),b-l/2,b+l/2)}),M(f,3.8,-1.5708,1.5708,12),M(d*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(b){o(Math.min(d*(n-4),p),Math.max(d*(n-4),p),b-l/2,b+l/2)});for(var E=0;E<8;E++){var S=E/8*6.2832,x=(E+1)/8*6.2832,v=d*(n-2.6);a.bar([v+1.1*Math.cos(S),13,1.1*Math.sin(S)],[v+1.1*Math.cos(x),13,1.1*Math.sin(x)],.3,"#e0602a")}[-4,4].forEach(function(b){a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,.8,9,b-.3,b+.3,"#ffffff")}),a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(d*(n-.6)-.15,d*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(d){var M=Math.hypot(d[2]-d[0],d[3]-d[1]),p=Math.round(M/12);mh(s,[d[0],.8,d[1]],[d[2],.8,d[3]],17);for(var f=0;f<p;f++){var E=d[0]+(d[2]-d[0])*f/p,S=d[1]+(d[3]-d[1])*f/p;a.box(E-.35,E+.35,0,18.4,S-.35,S+.35,"#1f5a32")}a.box(Math.min(d[0],d[2])-.2,Math.max(d[0],d[2])+.2,17.6,18,Math.min(d[1],d[3])-.2,Math.max(d[1],d[3])+.2,"#1f5a32"),a.cyl(d[0],d[1],.5,.4,0,34,"#c5cace",6),a.box(d[0]-2,d[0]+2,33,35,d[1]-.6,d[1]+.6,"#eef1f2")}),cn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#2c7a45",.55),!1);u.receiveShadow=!1,e.add(u)}function mh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function U1(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=new Le,a=new Ue,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,y,P,w){Je(a,[_,.8,y],[P,.8,w],7),s.box(_-.35,_+.35,0,8.4,y-.35,y+.35,o),s.box(P-.35,P+.35,0,8.4,w-.35,w+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),Je(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var y=-n*.25+_*4.4;s.box(y-.2,y+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(y-.2,y+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(y-.15,y+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var g=0;g<6;g++)s.box(n*.14+g*1.8,n*.14+g*1.8+.35,.8,4.6,r*.5,r*.5+.35,g%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,d=(m+1)/8*3.1416,M=function(_,y){return[_,.9+2*Math.sin(y),-r*.3+2*Math.cos(y)]};s.quad(M(-n*.3,u),M(n*.06,u),M(n*.06,d),M(-n*.3,d),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var p=[Math.sin(-t.ang),-Math.cos(t.ang)],f=[-p[1],p[0]],E=function(_,y,P,w,T){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(A){for(var G=[_+(f[0]*A[0]+p[0]*A[1])*P,y+(f[1]*A[0]+p[1]*A[1])*P],L=16,C=function(F){var D=Math.cos(F)*A[2]*P,z=Math.sin(F)*A[3]*P;return[G[0]+f[0]*D+p[0]*z,T,G[1]+f[1]*D+p[1]*z]},U=0;U<L;U++)s.tri([G[0],T,G[1]],C(U/L*6.2832),C((U+1)/L*6.2832),w)})};E(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function S(_,y,P,w,T,A){var G=Math.cos(P),L=Math.sin(P),C=function(U,F,D,z,O,k,q){var st=function(H,j){return[_+(G*H-L*j)*A,.95+z*A,y+(L*H+G*j)*A]};s.slab(st(U,O),st(F,O),st(F,k),st(U,k),(z-D)*A,q)};C(-1.9,1.7,1.5,3,-.65,.65,w),C(1.5,3,2.7,4.2,-.6,.6,w),C(3,3.8,2.8,3.4,-.35,.35,T),C(1.6,2.1,4.2,4.8,-.6,-.2,T),C(1.6,2.1,4.2,4.8,.2,.6,T),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(U){C(U[0],U[0]+.5,0,1.6,U[1],U[1]+.4,w)}),C(-2.8,-1.8,2.8,3.2,-.2,.2,T)}S(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),S(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),S(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var x=ge(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(y){_.beginPath(),_.ellipse(y[0],y[1],y[2],y[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),v=new be(new yn(10.4,7.2),re("#ffffff",{map:x,side:Me}));v.position.set(n*.3,7.6,r+1.1),cn(i,e,v,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),cn(i,e,s.mesh(),"dogs");var b=a.mesh(xa(o),!1);b.receiveShadow=!1,e.add(b)}function Yf(i,t){for(var e=t.m33.poly,n=38,r=new Le,s=new Ue,a=ge(512,256,function(E,S,x){E.fillStyle="#eff0ee",E.fillRect(0,0,S,x),E.fillStyle="rgba(0,0,0,.06)";for(var v=0;v<S;v+=42)E.fillRect(v,0,2,x);E.fillStyle="#2e9b4a",E.fillRect(0,0,S,x*.2),E.fillRect(0,x*.62,S,x*.035),E.fillStyle="#9a9d9f",E.fillRect(0,x*.92,S,x*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(E){return[i.vx(E[0]),i.vz(E[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var g=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(g+30+u*34,g+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(E){r.box(g+E[0],g+E[0]+16,n-2,n+6,m+E[1],m+E[1]+11,"#a7abad")});var d=i.vz(521.5),M=i.vx(1480);r.box(M-40,M+40,0,27,d-2,d+7,"#2e9b4a"),r.box(M-33,M+33,0,19,d+6.6,d+7.4,"#3f5a68");for(var p=0;p<=6;p++)r.box(M-33+p*11-.4,M-33+p*11+.4,0,19,d+7.2,d+7.8,"#e9eceb");r.box(M-46,M+46,0,.8,d,d+16,"#cfcbc2","#d9d5cb");var f=ge(1024,200,function(E,S,x){E.fillStyle="#2e9b4a",E.fillRect(0,0,S,x),E.fillStyle="#ffffff",E.textAlign="center",E.textBaseline="middle",E.font="800 140px Arial",E.fillText("33 \u043C\xB2",S*.25,x*.54),E.font="700 58px Arial",E.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",S*.68,x*.32),E.fillText("\u043C\u0435\u0442\u0440\u0438",S*.68,x*.7)},1,1,!0);[[M,33,d+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(E){var S=new be(new yn(E[4],E[4]*.195),re("#ffffff",{map:f,side:Me}));S.position.set(E[0],E[1],E[2]),S.rotation.y=E[3],S.userData={id:"m33"},i.scene.add(S),i.register("m33",S)}),[s.mesh(re("#ffffff",{map:a,side:Me})),r.mesh()].forEach(function(E){E.userData={id:"m33",part:"m33"},i.scene.add(E),i.register("m33",E)})}function Zf(i,t){var e=13,n=new Le,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(x,v,b){return ge(128,64,function(_){if(_.fillStyle=x,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",b){_.fillRect(0,16,128,30),_.fillStyle=v,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var y=0;y<128;y+=21)_.fillRect(y,16,3,30)}else[10,74].forEach(function(P){_.fillStyle="#ffffff",_.fillRect(P,13,44,36),_.fillStyle=v,_.fillRect(P+3,16,18,30),_.fillRect(P+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return ge(128,128,function(x){x.fillStyle="#e4e3dd",x.fillRect(0,0,128,128),x.fillStyle="#54707f",x.fillRect(0,16,128,34),x.fillStyle="#eef0ee";for(var v=0;v<128;v+=21)x.fillRect(v,14,5,38);x.fillStyle="#3d78b4",x.fillRect(0,100,128,7),x.fillStyle="#c9c7bf",x.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(x){for(var v=x.fl*e,b=x.poly,_=r[x.st]=r[x.st]||new Ue,y=b.map(function(Vt){return[i.vx(Vt[0]),i.vz(Vt[1])]}),P=x.st==="hall",w=0;w<y.length;w++){var T=y[w],A=y[(w+1)%y.length],G=Math.max(.4,Math.hypot(A[0]-T[0],A[1]-T[1])/(P?40:30)),L=P?1:x.fl;_.quad([T[0],0,T[1]],[A[0],0,A[1]],[A[0],v,A[1]],[T[0],v,T[1]],[0,0],[G,0],[G,L],[0,L])}if(P){var C=[y[0],y[1],y[5],y[6]],U=function(Vt,_e,Pt){return[Vt[0]+(_e[0]-Vt[0])*Pt,Vt[1]+(_e[1]-Vt[1])*Pt]},F=function(Vt,_e,Pt){var ze=U(U(C[0],C[1],_e),U(C[3],C[2],_e),Vt);return[ze[0],Pt,ze[1]]};n.poly(y,v-.1,v+1.6,"#d5d4ce","#6f767c"),n.quad(F(.03,.06,v+1.8),F(.97,.06,v+1.8),F(.97,.2,v+1.8),F(.03,.2,v+1.8),"#4d545a"),n.quad(F(.02,.2,v+1.9),F(.98,.2,v+1.9),F(.98,.3,v+1.9),F(.02,.3,v+1.9),"#c3c8ca");for(var D=0;D<=11;D++)n.bar(F(.03+D*.0855,0,v*.35),F(.03+D*.0855,.2,v+2.2),1.5,"#c9cccc");for(var z=1;z<9;z++)n.bar(F(z/9,.32,v+1.8),F(z/9,.98,v+1.8),.5,"#5f666c")}else if(x.st==="yellow"){var O=y[0],k=null,q=[0,1].map(function(Vt){return Math.hypot(y[(Vt+1)%4][0]-y[Vt][0],y[(Vt+1)%4][1]-y[Vt][1])});P&&(y=[y[0],y[1],y[5],y[6]]),x.id==="west"&&(y=y.slice(0,4)),x.id==="ne"&&(y=[y[0],y[1],y[2],y[3]]);var st=[0,1,2,3].map(function(Vt){return Math.hypot(y[(Vt+1)%4][0]-y[Vt][0],y[(Vt+1)%4][1]-y[Vt][1])}),H=st[0]+st[2]>st[1]+st[3]?0:1,j=function(Vt){return y[(Vt+H)%4]},tt=[(j(0)[0]+j(3)[0])/2,(j(0)[1]+j(3)[1])/2],$=[(j(1)[0]+j(2)[0])/2,(j(1)[1]+j(2)[1])/2],X=P?7:6,gt=function(Vt,_e){return[Vt[0]+(Vt[0]-_e[0])*.035,v+.2,Vt[1]+(Vt[1]-_e[1])*.035]},Gt=[(tt[0]+$[0])/2,(tt[1]+$[1])/2];n.slab(gt(j(0),Gt),gt(j(1),Gt),[$[0],v+X,$[1]],[tt[0],v+X,tt[1]],.8,l[x.st]),n.slab(gt(j(3),Gt),gt(j(2),Gt),[$[0],v+X,$[1]],[tt[0],v+X,tt[1]],.8,l[x.st]),n.tri([j(0)[0],v,j(0)[1]],[j(3)[0],v,j(3)[1]],[tt[0],v+X,tt[1]],"#e8e0c8"),n.tri([j(1)[0],v,j(1)[1]],[j(2)[0],v,j(2)[1]],[$[0],v+X,$[1]],"#e8e0c8");for(var vt=1;vt<(P?14:9);vt++){var zt=vt/(P?14:9),Xt=function(Vt,_e){return[Vt[0]+(_e[0]-Vt[0])*zt,Vt[1]+(_e[1]-Vt[1])*zt]},ht=Xt(j(0),j(1)),Et=Xt(tt,$),bt=Xt(j(3),j(2));n.bar([ht[0],v+.5,ht[1]],[Et[0],v+X+.3,Et[1]],.5,P?"#545b61":"#c9a24f"),n.bar([bt[0],v+.5,bt[1]],[Et[0],v+X+.3,Et[1]],.5,P?"#545b61":"#c9a24f")}}else if(n.poly(y,v-.1,v+2.2,"#d5d4ce",l[x.st]),x.st==="strip")for(var Rt=1;Rt<8;Rt++){var xt=Rt/8,Yt=function(Vt,_e){return[Vt[0]+(_e[0]-Vt[0])*xt,Vt[1]+(_e[1]-Vt[1])*xt]},Zt=Yt(y[0],y[1]),pe=Yt(y[3],y[2]);n.bar([Zt[0],v+3,Zt[1]],[pe[0],v+3,pe[1]],2.4,Rt%2?"#c5cacd":"#737b82")}if(x.st!=="grey"||x.fl>1.5){var xe=y[0],oe=y[1],J=(xe[0]+oe[0])/2,Ie=(xe[1]+oe[1])/2;n.box(J-4.5,J+4.5,9.6,10.4,Ie-5,Ie+5,"#4a5158"),n.box(J-3,J+3,0,9,Ie-1.2,Ie+1.2,"#33414a")}}),Object.keys(r).forEach(function(x){var v=r[x].mesh(re("#ffffff",{map:s[x],side:Me}));v.userData={id:c,part:"all"},i.scene.add(v),i.register(c,v)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function g(x,v){var b=Sn(i,x,0),_=new Le,y=x.len/2,P=x.wid/2,w=.62,T=v.l||y-4,A=v.w||P-4,G=v.line||"#f4f4f0";function L(k,q,st,H,j,tt){_.quad([k,j,st],[q,j,st],[q,j,H],[k,j,H],tt)}function C(k,q,st,H){L(k,q,st,H,1,G)}function U(k,q,st,H){for(var j=0,tt=26;j<tt;j++){var $=st+(H-st)*j/tt,X=st+(H-st)*(j+1)/tt,gt=function(Gt,vt){return[k+vt*Math.cos(Gt),1,vt*Math.sin(Gt)]};_.quad(gt($,q),gt(X,q),gt(X,q-w),gt($,q-w),G)}}if(L(-y,y,-P,P,.6,v.base),v.inner&&L(-T-8,T+8,-A-6,A+6,.78,v.inner),C(-T,T,-A,-A+w),C(-T,T,A-w,A),C(-T,-T+w,-A,A),C(T-w,T,-A,A),v.foot)C(-w/2,w/2,-A,A),U(0,13.4,0,6.2832),L(-.8,.8,-.8,.8,1.02,G),U(-T,26,-1.5708,1.5708),U(T,26,1.5708,4.7124),[-1,1].forEach(function(k){[-6.7,6.7].forEach(function(q){_.box(k*T-.3,k*T+.3,.6,9.6,q-.3,q+.3,"#fff"),_.bar([k*T,9.4,q],[k*(T+4.6),.8,q],.4,"#d9dcdc")}),_.box(k*T-.3,k*T+.3,9,9.6,-7,7,"#fff")});else{var F=18.4,D=28.6;C(-T,T,-F,-F+w),C(-T,T,F-w,F),[-D,D].forEach(function(k){C(k-w/2,k+w/2,-F,F)}),C(-D,D,-w/2,w/2),_.box(-.2,.2,.8,4.6,-A-3,A+3,"#33383c"),_.box(-.3,.3,4.4,5,-A-3,A+3,"#fff");var z=new Ue;[[-y,-P,y,-P],[y,-P,y,P],[y,P,-y,P],[-y,P,-y,-P]].forEach(function(k){mh(z,[k[0],0,k[1]],[k[2],0,k[3]],13)}),b.add(z.mesh(i.net("#6d8f7a",.45),!1))}var O=_.mesh();b.add(O),O.userData={id:c,part:"all"},i.register(c,O)}g(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),g(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),g(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),d=i.vz(m[1]),M=new Le,p=0;p<28;p++){var f=p/28*6.2832,E=(p+1)/28*6.2832,S=function(x,v,b){return[u+v*Math.cos(x),b,d+v*Math.sin(x)]};M.quad(S(f,17,1.8),S(E,17,1.8),S(E,17,.4),S(f,17,.4),"#ece8df"),M.quad(S(f,17,1.8),S(E,17,1.8),S(E,14.6,1.8),S(f,14.6,1.8),"#f3f0e8"),M.tri(S(f,14.6,1.7),S(E,14.6,1.7),[u,1.7,d],"#7fa655"),(Math.abs(Math.sin(f))>.3||Math.cos(f)>0)&&(M.bar(S(f,40,4.6),S(E,40,4.6),.9,"#f1eee6"),M.bar(S(f,40,.4),S(f,40,4.6),.8,"#e6e2d8"))}i.put(M.mesh())}function qf(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return ge(512,256,function(l,c,h){var g=qn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var d=0;d<4;d++)for(var M=0;M<4;M++){var p=d*m,f=M*u;if(d===1){l.fillStyle=a[2],l.fillRect(p+6,f,m-12,u),l.fillStyle=a[1],l.fillRect(p+10,f+u*.58,m-20,u*.36);var E=g()<.72;if(l.fillStyle=E?"#7f98a5":"#5a4a41",l.fillRect(p+12,f+6,m-24,u*.5),E){l.fillStyle="#f2f2ee";for(var S=0;S<=4;S++)l.fillRect(p+11+S*(m-24)/4,f+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(p+14,f+7,m*.2,u*.42)}}else{var x=d===3?62:48,v=p+(m-x)/2;l.fillStyle="#ffffff",l.fillRect(v-4,f+13,x+8,u-28);var b=l.createLinearGradient(0,f+15,0,f+u-17);b.addColorStop(0,"#a3b8c3"),b.addColorStop(1,"#465965"),l.fillStyle=b,l.fillRect(v,f+17,x,u-36),l.fillStyle="#ffffff",l.fillRect(v+x/2-1.5,f+14,3,u-30),g()<.22&&(l.fillStyle="#eef0ef",l.fillRect(v+x+6,f+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(p,f+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Le;o[a.pal]=new Ue;for(var c=n[a.pal],h=a.f*e+6,g=a.poly.map(function(xt){return[i.vx(xt[0]),i.vz(xt[1])]}),m=g.length,u=o[a.pal],d=0,M=0;M<m;M++){var p=g[M],f=g[(M+1)%m];d+=p[0]*f[1]-f[0]*p[1]}for(var E=0;E<m;E++){var S=g[E],x=g[(E+1)%m],v=Math.hypot(x[0]-S[0],x[1]-S[1]),b=Math.max(1,Math.round(v/15))/4;v<11?l.quad([S[0],0,S[1]],[x[0],0,x[1]],[x[0],h,x[1]],[S[0],h,S[1]],c[0]):u.quad([S[0],6,S[1]],[x[0],6,x[1]],[x[0],h,x[1]],[S[0],h,S[1]],[0,0],[b,0],[b,a.f/4],[0,a.f/4]),l.quad([S[0],0,S[1]],[x[0],0,x[1]],[x[0],6,x[1]],[S[0],6,S[1]],"#a79b8c");var _=(x[1]-S[1])/v*(d>0?1:-1),y=-(x[0]-S[0])/v*(d>0?1:-1);l.slab([S[0]+_*2,h+3.4,S[1]+y*2],[x[0]+_*2,h+3.4,x[1]+y*2],[x[0]-_*1.2,h+3.4,x[1]-y*1.2],[S[0]-_*1.2,h+3.4,S[1]-y*1.2],3.6,c[2]);var P=Math.max(1,Math.round(v/15));if(v>40)for(var w=1;w<P;w+=4){var T=(w+.1)/P,A=(w+.9)/P,G=function(xt,Yt){return[S[0]+(x[0]-S[0])*xt+_*Yt,S[1]+(x[1]-S[1])*xt+y*Yt]},L=G(T,0),C=G(T,3),U=G(A,3),F=G(A,0),D=(w+.1)/4,z=(w+.9)/4;u.quad([C[0],6,C[1]],[U[0],6,U[1]],[U[0],h-1,U[1]],[C[0],h-1,C[1]],[D,0],[z,0],[z,a.f/4],[D,a.f/4]),l.quad([L[0],6,L[1]],[C[0],6,C[1]],[C[0],h-1,C[1]],[L[0],h-1,L[1]],c[1]),l.quad([U[0],6,U[1]],[F[0],6,F[1]],[F[0],h-1,F[1]],[U[0],h-1,U[1]],c[1]),l.quad([L[0],h-1,L[1]],[C[0],h-1,C[1]],[U[0],h-1,U[1]],[F[0],h-1,F[1]],"#8d8f8f")}}var O=new Xn;g.forEach(function(xt,Yt){Yt?O.lineTo(xt[0],xt[1]):O.moveTo(xt[0],xt[1])});for(var k=new Yi(O),q=k.attributes.position,st=k.index.array,H=0;H<st.length;H+=3)l.tri([q.getX(st[H]),h,q.getY(st[H])],[q.getX(st[H+1]),h,q.getY(st[H+1])],[q.getX(st[H+2]),h,q.getY(st[H+2])],"#a6a6a2");for(var j=0;j<m;j++){var tt=g[j],$=g[(j+1)%m],X=Math.hypot($[0]-tt[0],$[1]-tt[1]);if(!(X<90))for(var gt=-($[1]-tt[1])/X*(d>0?1:-1),Gt=($[0]-tt[0])/X*(d>0?1:-1),vt=0;vt<Math.round(X/95);vt++){var zt=(vt+.5)/Math.round(X/95),Xt=tt[0]+($[0]-tt[0])*zt+gt*24,ht=tt[1]+($[1]-tt[1])*zt+Gt*24;ph(g,Xt,ht)&&ph(g,Xt+10,ht+8)&&ph(g,Xt-10,ht-8)&&l.box(Xt-8,Xt+8,h,h+9,ht-6,ht+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(xt){if(xt[3]===a.id){var Yt=i.vx(xt[0]),Zt=i.vz(xt[1]),pe=Math.cos(xt[2]),xe=Math.sin(xt[2]),oe=function(J,Ie){return[Yt+pe*J-xe*Ie,Zt+xe*J+pe*Ie]};l.poly([oe(3,-5),oe(9,-5),oe(9,5),oe(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([oe(3,-3.2),oe(3.4,-3.2),oe(3.4,3.2),oe(3,3.2)],0,8.4,"#5a4336"),l.poly([oe(.5,-5),oe(9,-5),oe(9,5),oe(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var Et=[i.put(o[a.pal].mesh(re("#ffffff",{map:r[a.pal],side:Me,roughness:.85}))),i.put(l.mesh())],bt=g.map(function(xt){return xt[0]}),Rt=g.map(function(xt){return xt[1]});i.cityB.push({m:Et,o:1,min:[Math.min.apply(0,bt)-6,0,Math.min.apply(0,Rt)-6],max:[Math.max.apply(0,bt)+6,h+8,Math.max.apply(0,Rt)+6]})});var s=new Le;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function ph(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(N,Z){return(Z||document).querySelector(N)},e=function(N,Z){return Array.prototype.slice.call((Z||document).querySelectorAll(N))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),g=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},d=null,M=null,p="all",f=function(){},E=function(){};c.forEach(function(N){u[N.getAttribute("data-gp-obj")]=N.getAttribute("data-status")||""});var S;try{S=new Ml({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{S=null}if(!S||!S.getContext()){i.classList.add("is-nogl"),qt(null);return}var x=g.matches||(navigator.hardwareConcurrency||8)<=4;S.setPixelRatio(Math.min(window.devicePixelRatio||1,x?1.6:2)),S.outputColorSpace=dn,S.toneMapping=aa,S.toneMappingExposure=1,S.shadowMap.enabled=!0,S.shadowMap.type=dr,S.setClearColor(0,0),S.domElement.className="gp__gl",S.domElement.setAttribute("aria-hidden","true"),r.insertBefore(S.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:S.info,get scene(){return b},get camera(){return y},get controls(){return T},view:function(N,Z,Q,V,et){var nt=new Y(N,0,Z);T.target.copy(nt),y.position.set(N+Q*Math.sin(et)*Math.sin(V),Q*Math.cos(et),Z+Q*Math.sin(et)*Math.cos(V)),T.update(),k=!0},tile:function(N,Z,Q,V,et,nt){S.setPixelRatio(1),S.setSize(et,nt,!1),er(),y.aspect=N/Z,y.setViewOffset(N,Z,Q,V,et,nt),y.updateProjectionMatrix(),S.render(b,y);var yt=S.domElement.toDataURL("image/png");return y.clearViewOffset(),y.updateProjectionMatrix(),yt},quality:function(){P.shadow.mapSize.set(8192,8192),P.shadow.map&&P.shadow.map.dispose(),P.shadow.map=null,S.shadowMap.needsUpdate=!0},project:function(N,Z){y.aspect=N/Z,y.clearViewOffset(),y.updateProjectionMatrix(),b.updateMatrixWorld(!0);var Q={parts:{},pins:{},tags:{},dirs:{}},V=new Y;function et(nt){return nt.project(y),[+((nt.x*.5+.5)*N).toFixed(1),+((-nt.y*.5+.5)*Z).toFixed(1)]}return Object.keys(F).forEach(function(nt){F[nt].forEach(function(yt){if(!(yt.isInstancedMesh||!yt.geometry||!yt.geometry.attributes.position))for(var St=nt+"|"+(yt.userData.part||nt),It=yt.geometry.attributes.position,At=Q.parts[St]=Q.parts[St]||[],se=Math.max(1,Math.floor(It.count/400)),_t=0;_t<It.count;_t+=se)V.fromBufferAttribute(It,_t).applyMatrix4(yt.matrixWorld),At.push(et(V))})}),Object.keys(D).forEach(function(nt){Q.pins[nt]=et(D[nt].clone())}),Object.keys(z).forEach(function(nt){Q.tags[nt]=et(z[nt].clone())}),Object.keys(A.extdir||{}).forEach(function(nt){var yt=A.extdir[nt],St=D.b41.clone(),It=D.b41.clone();It.x+=yt[0]*400,It.z+=yt[1]*400;var At=et(St),se=et(It);Q.dirs[nt]=+Math.atan2(se[1]-At[1],se[0]-At[0]).toFixed(3)}),Q}});var v=new Qt("#e4ebef"),b=new hr;b.fog=new Ns(v,4200,10500);var _=new os(S);b.environment=_.fromScene(new Rl,.04).texture,b.environmentIntensity=.5;var y=new xn(30,1,10,16e3);b.add(new Qs(14543350,6251088,.75));var P=new ra(16772300,2.9);P.position.set(-1250,1150,900),P.castShadow=!0,P.shadow.mapSize.set(x?2048:4096,x?2048:4096);var w=P.shadow.camera;w.left=-2700,w.right=2700,w.top=1500,w.bottom=-1500,w.near=100,w.far=5200,P.shadow.bias=-3e-4,P.shadow.normalBias=2.2,b.add(P),b.add(P.target);var T=new Al(y,S.domElement);T.enableDamping=!0,T.dampingFactor=.09,T.minDistance=160,T.maxDistance=5200,T.minPolarAngle=.12,T.maxPolarAngle=1.25,T.zoomToCursor=!0,T.zoomSpeed=1.2,S.domElement.style.touchAction="pan-y";var A,G,L,C=1600,U=[],F={},D={},z={},O=e(".gp-tag",i),k=!0;function q(N,Z,Q,V,et,nt){return function(yt,St,It){var At=qn(et||3);yt.fillStyle=N,yt.fillRect(0,0,St,It);for(var se=0;se<Q;se++){var _t=(At()-.5)*Z;yt.fillStyle="rgba("+(_t>0?"255,255,255,":"0,0,0,")+Math.abs(_t).toFixed(3)+")",yt.fillRect(At()*St,At()*It,V*(.5+At()),V*(.5+At()))}nt&&nt(yt,St,It,At)}}function st(N,Z,Q,V){return q(N,.12,900,2,9,function(et,nt,yt){et.strokeStyle=Z,et.lineWidth=1.5;for(var St=0;St<=yt;St+=V)et.beginPath(),et.moveTo(0,St),et.lineTo(nt,St),et.stroke();for(var It=0;It*V<yt;It++)for(var At=It%2*Q/2;At<=nt;At+=Q)et.beginPath(),et.moveTo(At,It*V),et.lineTo(At,It*V+V),et.stroke()})}var H={};function j(){H.grass=ge(256,256,q("#80a458",.2,5e3,2.2,5),1/70,1/70),H.meadow=ge(1024,1024,q("#84a259",.15,26e3,2.4,6,function(N,Z,Q,V){for(var et=0;et<46;et++){var nt=V()*Z,yt=V()*Q,St=60+V()*190,It=V(),At=N.createRadialGradient(nt,yt,0,nt,yt,St),se=It<.35?"166,170,98":It<.7?"110,146,72":"132,160,84";At.addColorStop(0,"rgba("+se+",.5)"),At.addColorStop(1,"rgba("+se+",0)");for(var _t=-Z;_t<=Z;_t+=Z)for(var ot=-Q;ot<=Q;ot+=Q)N.save(),N.translate(_t,ot),N.fillStyle=At,N.fillRect(nt-St,yt-St,St*2,St*2),N.restore()}}),1,1),H.asphalt=ge(256,256,q("#5f6368",.14,6e3,1.6,8),1/60,1/60),H.road=ge(256,256,q("#5f6368",.14,6e3,1.6,8),1/60,1/60),H.paving=ge(256,256,st("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),H.deck=ge(256,256,st("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),H.sand=ge(256,256,q("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),H.court=ge(256,256,q("#3fae4a",.07,1500,2,11,function(N,Z,Q){N.fillStyle="rgba(255,255,255,.09)";for(var V=0;V<Z;V+=64)N.fillRect(V,0,32,Q)}),1/36,1/36),H.lawn=ge(256,256,q("#7ba453",.2,5e3,2,15),1,1),H.wood=ge(256,256,q("#b08a62",.12,2500,2,16,function(N,Z,Q){N.fillStyle="rgba(70,45,25,.35)";for(var V=0;V<Q;V+=21)N.fillRect(0,V,Z,2)}),1,1),H.stone=ge(256,256,st("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),H.curb=ge(32,32,q("#d3cfc6",.06,60,2,21),1,1),H.dirt=ge(256,256,q("#bfa980",.18,6e3,2.4,17),1,1),H.dogs=ge(256,256,q("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(N){H[N].repeat.set(1,1)}),H.gravel=ge(256,256,q("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function tt(N){return N-G}function $(N){return-(N-L)}function X(N){return N-L}function gt(N){var Z=new Xn;return N.forEach(function(Q,V){V?Z.lineTo(tt(Q[0]),$(Q[1])):Z.moveTo(tt(Q[0]),$(Q[1]))}),Z}function Gt(N,Z){var Q=gt(N);return(Z||[]).forEach(function(V){var et=new Ci;V.forEach(function(nt,yt){yt?et.lineTo(tt(nt[0]),$(nt[1])):et.moveTo(tt(nt[0]),$(nt[1]))}),Q.holes.push(et)}),Q}function vt(N,Z,Q){if(!N.length)return null;var V=new Yi(N);V.rotateX(-Math.PI/2);var et=new be(V,Z);return et.position.y=Q,et.receiveShadow=!0,b.add(et),et}function zt(N,Z,Q,V){var et=[];N.forEach(function(St){var It=tt(St[0]),At=X(St[1]),se=tt(St[2]),_t=X(St[3]),ot=se-It,$t=_t-At,te=Math.hypot(ot,$t)||1,he=-$t/te*Z/2,ve=ot/te*Z/2;et.push(It+he,Q,At+ve,se+he,Q,_t+ve,se-he,Q,_t-ve,It+he,Q,At+ve,se-he,Q,_t-ve,It-he,Q,At-ve)});var nt=new Ve;nt.setAttribute("position",new ce(et,3)),nt.computeVertexNormals();var yt=new be(nt,V);return yt.receiveShadow=!0,b.add(yt),yt}var Xt={},ht={},Et=null,bt=function(){return 0},Rt={TX:H,vx:tt,vz:X,lite:x,brick:!x,get scene(){return b},get cx(){return G},get cy(){return L},gy:function(N,Z){return bt(N,Z)},put:function(N){return N&&b.add(N),N},register:function(N,Z){R(N,Z)},anchor:function(N,Z,Q,V){D[N]=new Y(Z,Q,V)},net:function(N,Z){return Et=Et||ge(64,64,function(Q){Q.clearRect(0,0,64,64),Q.strokeStyle="#fff",Q.lineWidth=5;for(var V=0;V<=64;V+=32)Q.beginPath(),Q.moveTo(V,0),Q.lineTo(V,64),Q.stroke(),Q.beginPath(),Q.moveTo(0,V),Q.lineTo(64,V),Q.stroke()},1,1),re(N,{map:Et,transparent:!0,opacity:Z,depthWrite:!1,side:Me})},roofTex:function(N){return Xt[N]=Xt[N]||(N==="seam"?ge(128,128,function(Z,Q,V){Z.fillStyle="#ffffff",Z.fillRect(0,0,Q,V);for(var et=0;et<Q;et+=32)Z.fillStyle="rgba(0,0,0,.35)",Z.fillRect(et,0,3,V),Z.fillStyle="rgba(255,255,255,.6)",Z.fillRect(et+3,0,2,V)},1,1):ge(256,256,function(Z,Q,V){var et=qn(4);Z.fillStyle="#f4f2ee",Z.fillRect(0,0,Q,V);for(var nt=0;nt<16;nt++)for(var yt=0;yt<12;yt++)Z.fillStyle="rgba(0,0,0,"+(et()*.13).toFixed(3)+")",Z.fillRect(yt*21.3+nt%2*10,nt*16,20,15);Z.fillStyle="rgba(0,0,0,.16)";for(var St=0;St<V;St+=16)Z.fillRect(0,St,Q,2)},1,1))},numTex:function(N){return ht[N]=ht[N]||ge(256,192,function(Z,Q,V){Z.clearRect(0,0,Q,V),Z.fillStyle="#c4161c",Z.font="900 170px Arial, sans-serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText(N,Q/2,V*.54)},1,1,!0)}};function xt(N){A=N,G=N.center[0],L=N.center[1],fh.aniso=Math.min(8,S.capabilities.getMaxAnisotropy()),bt=Nf(N.tin),P.target.position.set(tt(1e3),0,150),P.position.copy(P.target.position).add(new Y(-1050,1450,1e3)),j(),Vt(N),Pt(N),ze(N),Uf(Rt,N),Of(Rt,N),Ff(Rt,N),N.water.forEach(function(V){var et=vt([gt(V.q)],re("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),V.z+1.15);et.userData={id:V.id,flat:!0,base:new Qt("#2fa6cc")},R(V.id,et)});var Z=N.water[0],Q=new Le;Z.q.forEach(function(V,et){var nt=Z.q[(et+1)%4];Q.bar([tt(V[0]),Z.z+1.1,X(V[1])],[tt(nt[0]),Z.z+1.1,X(nt[1])],1.6,"#f4f1ea")}),b.add(Q.mesh()),Df(Rt,N.houses),Hf(Rt,N),Xf(Rt,N),Yf(Rt,N),Zf(Rt,N),qf(Rt,N),kf(Rt,N),Bf(Rt,N),zf(Rt,N),Gf(Rt,N),Vf(Rt,N),ie(N),ue(N),Object.keys(N.anchors).forEach(function(V){var et=N.anchors[V];D[V]=new Y(tt(et[0]),et[2],X(et[1]))}),Object.keys(N.tags).forEach(function(V){var et=N.tags[V];z[V]=new Y(tt(et[0]),et[2],X(et[1]))})}var Yt=null;function Zt(N){var Z=Yt.wl;if(N<=Z[0][1])return Z[0][0];for(var Q=1;Q<Z.length;Q++)if(N<=Z[Q][1]){var V=(N-Z[Q-1][1])/(Z[Q][1]-Z[Q-1][1]);return Z[Q-1][0]+V*(Z[Q][0]-Z[Q-1][0])}return Z[Z.length-1][0]}function pe(N){var Z=Yt.H,Q=Yt.B,V=Yt.C;if(N<=0)return-Z-4-Math.min(-N,300)*.06;if(N<=Q)return-Z-4+6*N/Q;if(N<=Q+V){var et=(N-Q)/V;return et=et*et*(3-2*et),-Z+2+(Z-2)*et}return 0}var xe=-7e3,oe=8200,J=-4600,Ie=5600;function Vt(N){Yt=N.coast;for(var Z=Yt.B+Yt.C,Q=[],V=J;V<=Ie;V+=30)Q.push(V);var et=new Xn;Q.forEach(function(gn,ir){var rr=tt(Zt(gn)+Z),We=-X(gn);ir?et.lineTo(rr,We):et.moveTo(rr,We)}),et.lineTo(tt(oe),-X(Ie)),et.lineTo(tt(oe),-X(J));var nt=H.meadow.clone();nt.repeat.set(1/900,1/900),nt.needsUpdate=!0,vt([et],re("#ffffff",{map:nt}),-.6);var yt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],St=[],It=[],At=[],se=[],_t=new Qt,ot=qn(77),$t=new Qt("#e8d6a6"),te=new Qt("#c9b78c"),he=new Qt("#5f8c8a"),ve=new Qt("#c4a273"),Ge=new Qt("#7f8d52"),tn=new Qt("#8aa35b");Q.forEach(function(gn){var ir=Zt(gn),rr=Math.sin(gn/37)*.5+Math.sin(gn/13.7+1.3)*.5;yt.forEach(function(We){var gs=pe(We);if(We>Yt.B&&We<Z&&(gs+=rr*2.2*Math.sin(Math.PI*(We-Yt.B)/Yt.C)),St.push(tt(ir+We),gs,X(gn)),At.push((ir+We)/60,gn/60),We<-60)_t.copy(he).lerp(te,Math.max(0,(We+900)/840)*.6);else if(We<Yt.B*.62)_t.copy(te).lerp($t,Math.max(0,(We+60)/(60+Yt.B*.62)));else if(We<Yt.B+4)_t.copy($t);else if(We<Z-4){var Jf=(We-Yt.B)/Yt.C,Kf=Math.sin(We*.9+gn*.004)*.5+.5;_t.copy(ve).lerp(Ge,Jf>.78?.75:.12+.2*Kf+(ot()-.5)*.15)}else _t.copy(tn);It.push(_t.r,_t.g,_t.b)})});for(var un=yt.length,fn=0;fn<Q.length-1;fn++)for(var Gn=0;Gn<un-1;Gn++){var oi=fn*un+Gn,gi=oi+1,ee=oi+un,Ee=ee+1;se.push(oi,ee,gi,gi,ee,Ee)}var Se=new Ve;if(Se.setAttribute("position",new ce(St,3)),Se.setAttribute("color",new ce(It,3)),Se.setAttribute("uv",new ce(At,2)),Se.setIndex(se),Se.computeVertexNormals(),Se.attributes.normal.getY(0)<0){for(var Fe=0;Fe<se.length;Fe+=3){var Jn=se[Fe+1];se[Fe+1]=se[Fe+2],se[Fe+2]=Jn}Se.setIndex(se),Se.computeVertexNormals()}H.terr=H.terr||ge(256,256,q("#ffffff",.12,6e3,1.8,41),1,1);var _i=new be(Se,re("#ffffff",{vertexColors:!0,map:H.terr}));_i.receiveShadow=!0,b.add(_i);var Pe=ge(256,256,function(gn,ir,rr){gn.fillStyle="#ffffff",gn.fillRect(0,0,ir,rr);for(var We=qn(5),gs=0;gs<140;gs++)gn.fillStyle="rgba(255,255,255,"+(.25+We()*.3)+")",gn.globalAlpha=1,gn.fillStyle=We()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",gn.fillRect(We()*ir,We()*rr,10+We()*40,1.5+We()*2)},1/140,1/140),Ke=new yn(14e3,Ie-J);Ke.rotateX(-Math.PI/2);for(var Tn=Ke.attributes.uv,Ze=0;Ze<Tn.count;Ze++)Tn.setXY(Ze,Tn.getX(Ze)*14e3,Tn.getY(Ze)*(Ie-J));var Kn=new be(Ke,re("#2a7fb0",{map:Pe,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));Kn.position.set(tt(Zt(400)-7e3+20),-Yt.H-.5,X((J+Ie)/2)),Kn.renderOrder=2,b.add(Kn);for(var wr=[],gh=Yt.B*.58,$n=J;$n<Ie;$n+=30){var Ll=Zt($n)+gh,Dl=Zt($n+30)+gh,Nl=2.2+Math.sin($n/50)*1.2,Tr=-Yt.H-.25;wr.push(tt(Ll-Nl),Tr,X($n),tt(Dl-Nl),Tr,X($n+30),tt(Dl+1),Tr,X($n+30),tt(Ll-Nl),Tr,X($n),tt(Dl+1),Tr,X($n+30),tt(Ll+1),Tr,X($n))}var Ul=new Ve;Ul.setAttribute("position",new ce(wr,3)),Ul.computeVertexNormals();var _h=new be(Ul,re("#ffffff",{transparent:!0,opacity:.7,side:Me,depthWrite:!1}));_h.renderOrder=3,b.add(_h)}function _e(N){var Z={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[N],Q=Z.length<2;return ge(256,256,q(Z[0],.12,4e3,1.6,N.length*7,function(V,et,nt,yt){if(Q)for(var St=0;St<(N==="dry"?900:1500);St++){V.fillStyle=N==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][St%2]:N==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][St%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][St%3];var It=1.5+yt()*2.5;V.fillRect(yt()*et,yt()*nt,It,It)}else for(var At=0;At<nt;At+=8)V.fillStyle=Z[1],V.fillRect(0,At,et,3),V.fillStyle=Z[2],V.fillRect(0,At+4,et,2);if(N==="yellow"||N==="flower")for(var se=0;se<900;se++)V.fillStyle=N==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",V.fillRect(yt()*et,Math.floor(yt()*nt/8)*8+1,2,2);if(N==="steppe")for(var _t=0;_t<400;_t++)V.fillStyle=yt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",V.fillRect(yt()*et,yt()*nt,3,3)}),1/150,1/150)}function Pt(N){var Z={};N.fields.forEach(function(V){V.c||(Z[V.k]=Z[V.k]||[]).push(gt(V.o))});var Q={};N.fields.forEach(function(V){if(!V.c)return;var et=Q[V.k]=Q[V.k]||{p:[],c:[],u:[]},nt=[[0,.9],[.5,.8],[.8,.35],[1,0]],yt=V.o.length;function St(se,_t){var ot=V.o[se%yt],$t=V.c[0]+(ot[0]-V.c[0])*_t[0],te=V.c[1]+(ot[1]-V.c[1])*_t[0];et.p.push(tt($t),-.4,X(te)),et.c.push(1,1,1,_t[1]),et.u.push($t,te)}for(var It=0;It<yt;It++)for(var At=0;At<3;At++)St(It+1,nt[At+1]),St(It,nt[At+1]),St(It,nt[At]),At&&(St(It+1,nt[At]),St(It+1,nt[At+1]),St(It,nt[At]))}),Object.keys(Q).forEach(function(V){for(var et=Q[V],nt=new Ve,yt=[],St=0;St<et.p.length/3;St++)yt.push(0,1,0);nt.setAttribute("position",new ce(et.p,3)),nt.setAttribute("normal",new ce(yt,3)),nt.setAttribute("color",new ce(et.c,4)),nt.setAttribute("uv",new ce(et.u,2));var It=new be(nt,re("#ffffff",{map:_e(V),vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));It.receiveShadow=!0,b.add(It)}),Object.keys(Z).forEach(function(V){vt(Z[V],re("#ffffff",{map:_e(V)}),-.25)})}function ze(N){var Z=N.descent;if(Z){var Q=Zt(Z.y),V=Z.x0-Q,et=Z.x1-Q,nt=30,yt=(V-et)/nt,St=new ln(yt+.6,2.2,Z.w);St.translate(0,-1.1,0);var It=new Qe(St,re("#e9e5dc",{roughness:.8}),nt),At=new ln(yt+.6,4.5,1.4);At.translate(0,.6,0);for(var se=new Qe(At,re("#cfcac0"),nt*2),_t=new ke,ot=0;ot<nt;ot++){var $t=V-(ot+.5)*yt,te=pe($t)+.9;_t.position.set(tt(Q+$t),te,X(Z.y)),_t.rotation.set(0,0,0),_t.updateMatrix(),It.setMatrixAt(ot,_t.matrix),[-1,1].forEach(function(he,ve){_t.position.set(tt(Q+$t),te,X(Z.y+he*(Z.w/2+.7))),_t.updateMatrix(),se.setMatrixAt(ot*2+ve,_t.matrix)})}It.castShadow=It.receiveShadow=se.castShadow=!0,b.add(It),b.add(se),R("sea-descent",It),It.userData={id:"sea-descent"}}}function ie(N){var Z=qn(21);function Q(ee){for(var Ee=[],Se=0;Se<ee;Se++){var Fe=.5+Z()*.32,Jn=new Ks(Fe,1);Jn.deleteAttribute("normal"),Jn.deleteAttribute("uv"),Jn=Cf(Jn),Jn.translate((Z()-.5)*.75,(Z()-.35)*.6,(Z()-.5)*.75),Ee.push(Jn)}for(var _i=Qi(Ee),Pe=_i.attributes.position,Ke=0;Ke<Pe.count;Ke++){var Tn=Pe.getX(Ke),Ze=Pe.getY(Ke),Kn=Pe.getZ(Ke),wr=1+.09*Math.sin(Tn*9.1+Ze*4.3)*Math.cos(Kn*7.7-Ze*3.1);Pe.setXYZ(Ke,Tn*wr,Ze*wr,Kn*wr)}return _i.computeVertexNormals(),_i}function V(){return Qi([new Xi(.45,.42,8).translate(0,.5,0),new Xi(.38,.36,8).translate(0,.68,0),new Xi(.28,.3,8).translate(0,.84,0),new Xi(.15,.22,7).translate(0,.98,0)])}var et=N.trees,nt=et.filter(function(ee){return!ee[3]}),yt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],St=et.filter(function(ee){return ee[3]===1}),It=et.filter(function(ee){return ee[3]===2||ee[3]===4}),At=et.filter(function(ee){return ee[3]===3}),se=St.filter(function(ee,Ee){return Ee%10>-1}),_t=St.filter(function(ee,Ee){return Ee%10<0}),ot=new ke,$t=new Qt,te=new Ri(.5,.75,1,6);te.translate(0,.5,0);var he=new Qe(te,re("#5a4431"),et.length-It.length),ve=new Qe(Q(5),re("#ffffff",{roughness:.95}),nt.length),Ge=new Qe(Q(2),re("#ffffff",{roughness:.95}),_t.length),tn=new Qe(V(),re("#ffffff",{roughness:.95,flatShading:!0}),se.length),un=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],fn=0;nt.forEach(function(ee,Ee){var Se=ee[2]*1.25,Fe=6+Se*.7;ot.position.set(tt(ee[0]),bt(ee[0],ee[1]),X(ee[1])),ot.rotation.set(0,Ee*1.7,0),ot.scale.set(Se*.12,Fe,Se*.12),ot.updateMatrix(),he.setMatrixAt(fn++,ot.matrix),ot.position.y+=Fe+Se*.7,ot.scale.set(Se,Se*1.05,Se),ot.updateMatrix(),ve.setMatrixAt(Ee,ot.matrix),ve.setColorAt(Ee,$t.set(yt[Ee*7%yt.length]))}),_t.forEach(function(ee,Ee){var Se=19+ee[2]*2.3,Fe=6.4+ee[2]*.6;ot.position.set(tt(ee[0]),bt(ee[0],ee[1]),X(ee[1])),ot.rotation.set(0,Ee*2.3,0),ot.scale.set(Fe*.09,Se*.86,Fe*.09),ot.updateMatrix(),he.setMatrixAt(fn++,ot.matrix),ot.position.y+=Se-Fe*.5,ot.scale.set(Fe,Fe*.8,Fe),ot.updateMatrix(),Ge.setMatrixAt(Ee,ot.matrix),Ge.setColorAt(Ee,$t.set(un[Ee*3%un.length]))}),se.forEach(function(ee,Ee){var Se=22+ee[2]*3,Fe=ee[2]*1.6;ot.position.set(tt(ee[0]),bt(ee[0],ee[1]),X(ee[1])),ot.rotation.set(0,Ee*2.1,0),ot.scale.set(Fe*.07,Se*.5,Fe*.07),ot.updateMatrix(),he.setMatrixAt(fn++,ot.matrix),ot.position.y+=-Se*.12,ot.scale.set(Fe,Se,Fe),ot.updateMatrix(),tn.setMatrixAt(Ee,ot.matrix),tn.setColorAt(Ee,$t.set(un[Ee*5%un.length]))});var Gn=new Qe(Q(3),re("#ffffff",{roughness:1}),It.length),oi=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];It.forEach(function(ee,Ee){var Se=ee[2]*1.25;ot.position.set(tt(ee[0]),(ee[4]===void 0?bt(ee[0],ee[1]):ee[4])+Se*.42,X(ee[1])),ot.rotation.set(0,Ee*1.3,0),ot.scale.set(Se,Se*.72,Se),ot.updateMatrix(),Gn.setMatrixAt(Ee,ot.matrix),Gn.setColorAt(Ee,$t.set(ee[3]===4?yt[Ee%yt.length]:oi[Ee*3%oi.length]))});var gi=new Qe(Q(4),re("#ffffff",{roughness:.95}),At.length);At.forEach(function(ee,Ee){var Se=ee[2]*1.1,Fe=8;ot.position.set(tt(ee[0]),bt(ee[0],ee[1]),X(ee[1])),ot.rotation.set(0,Ee*2.7,0),ot.scale.set(Se*.1,Fe,Se*.1),ot.updateMatrix(),he.setMatrixAt(fn++,ot.matrix),ot.position.y+=Fe+Se*1.9,ot.scale.set(Se*.62,Se*2.5,Se*.62),ot.updateMatrix(),gi.setMatrixAt(Ee,ot.matrix),gi.setColorAt(Ee,$t.set(yt[Ee*5%yt.length]))}),[he,ve,Ge,tn,Gn,gi].forEach(function(ee){ee.castShadow=!0,ee.receiveShadow=!0,b.add(ee)})}function ue(N){if(!N.cars.length)return;function Z(_t,ot,$t){var te=new Xn;_t.forEach(function(ve,Ge){Ge?te.lineTo(ve[0],ve[1]):te.moveTo(ve[0],ve[1])});var he=new Js(te,{depth:ot,bevelEnabled:!!$t,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return he.translate(0,0,-ot/2),he}var Q=Qi([Z([[-13.4,1.4],[-13.6,4.2],[-12.2,5.4],[-5.4,5.9],[8.6,5.9],[12.8,5.2],[13.6,3.8],[13.4,1.4]],9.6,!0),Z([[-3.2,8.6],[5.2,8.6],[5.2,9.3],[-3.2,9.3]],9.4,!1)].map(function(_t){return _t.toNonIndexed&&_t.index?_t.toNonIndexed():_t})),V=Z([[-6.2,5.9],[-3.4,8.7],[5.4,8.7],[8.8,5.9]],9.8,!1),et=Qi([[-8.4,-4.4],[8.4,-4.4],[-8.4,4.4],[8.4,4.4]].map(function(_t){return new Ri(2.1,2.1,1.8,12).rotateX(Math.PI/2).translate(_t[0],2.1,_t[1]).toNonIndexed()})),nt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],yt=new Qe(Q,re("#ffffff",{roughness:.3,metalness:.5}),N.cars.length),St=new Qe(V,re("#26323b",{roughness:.08,metalness:.7,envMapIntensity:1.6}),N.cars.length),It=new Qe(et,re("#1b1d20"),N.cars.length),At=new ke,se=new Qt;N.cars.forEach(function(_t,ot){At.position.set(tt(_t[0]),bt(_t[0],_t[1])+.4,X(_t[1])),At.rotation.set(0,-_t[2],0),At.scale.set(.74,.8,.76);var $t=Math.cos(_t[2]),te=Math.sin(_t[2]);At.rotation.z=Math.atan2(bt(_t[0]+$t*8,_t[1]+te*8)-bt(_t[0]-$t*8,_t[1]-te*8),16),At.rotation.order="YXZ",At.updateMatrix(),yt.setMatrixAt(ot,At.matrix),St.setMatrixAt(ot,At.matrix),It.setMatrixAt(ot,At.matrix),yt.setColorAt(ot,se.set(nt[_t[3]]))}),[yt,St,It].forEach(function(_t){_t.castShadow=!0,b.add(_t)})}function B(N,Z){for(var Q=0,V=0,et=0,nt=0,yt=N.length;nt<yt;nt++){var St=N[nt],It=N[(nt+1)%yt],At=St[0]*It[1]-It[0]*St[1];Q+=At,V+=(St[0]+It[0])*At,et+=(St[1]+It[1])*At}return Math.abs(Q)<1e-6?(V=N[0][0],et=N[0][1]):(V/=3*Q,et/=3*Q),new Y(tt(V),Z,X(et))}function R(N,Z){(F[N]=F[N]||[]).push(Z),U.push(Z)}var it=0,Mt=0;function mt(){return{w:r.clientWidth,h:r.clientHeight}}function Lt(){var N=mt();S.setSize(N.w,N.h,!1),y.aspect=N.w/N.h,Ot(),k=!0}function Ot(){var N=mt();it>.5?y.setViewOffset(N.w+it,N.h,it,0,N.w,N.h):y.clearViewOffset(),y.updateProjectionMatrix()}var ft=zn.degToRad(15.5),dt=.8,Dt=new Y(Math.sin(dt)*Math.sin(ft),Math.cos(dt),Math.sin(dt)*Math.cos(ft)),W=-1400,pt=3560;function ut(){var N=mt(),Z=N.w/N.h,Q=Math.tan(zn.degToRad(y.fov/2)),V=(pt-W)/2,et=(V+40)/(Q*Z),nt=620/Q;return{target:new Y(tt((W+pt)/2),0,-40),dist:Math.min(T.maxDistance,Math.max(et,nt))}}var Bt=new Y(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function Ct(){return m.matches?{target:new Y(tt(260),0,600-L),dist:g.matches?2900:2500,dir:Bt}:ut()}function Nt(){var N=Ct();wt(N.target,N.dist,N.dir||Dt)}function jt(N){T.target.copy(N.target),y.position.copy(N.target).addScaledVector(N.dir||Dt,N.dist),y.lookAt(N.target),T.update(),k=!0}var ae=null;function wt(N,Z,Q){var V=Q||y.position.clone().sub(T.target).normalize(),et={t:T.target.clone(),p:y.position.clone()},nt={t:N.clone(),p:N.clone().addScaledVector(V,Z)};if(n){T.target.copy(nt.t),y.position.copy(nt.p),T.update(),k=!0;return}ae={from:et,to:nt,t0:performance.now(),dur:950}}function ne(N){return N<.5?4*N*N*N:1-Math.pow(-2*N+2,3)/2}function ye(){var N=T.target,Z=zn.clamp(N.x,tt(-1500),tt(4300)),Q=zn.clamp(N.z,-900,1500);if(Z!==N.x||Q!==N.z||N.y!==0){var V=new Y(Z-N.x,-N.y,Q-N.z);N.add(V),y.position.add(V)}}function Ht(N){var Z=new Fn;return(F[N]||[]).forEach(function(Q){Z.expandByObject(Q)}),Z}var De={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function $e(N){var Z=Ht(N);if(Z.isEmpty()){if(D[N])var Q=De[N];wt(new Y(D[N].x,0,D[N].z),Q?340:520,Q&&new Y(Math.sin(Q[1])*Math.sin(Q[0]),Math.cos(Q[1]),Math.sin(Q[1])*Math.cos(Q[0])));return}var V=Z.getCenter(new Y);V.y=0;var et=Z.getSize(new Y),nt=De[N],yt=zn.clamp(Math.max(et.x,et.z)*2.4+(nt?220:260),nt?300:380,1500);wt(V,yt,nt&&new Y(Math.sin(nt[1])*Math.sin(nt[0]),Math.cos(nt[1]),Math.sin(nt[1])*Math.cos(nt[0])))}function In(N){var Z=y.position.distanceTo(T.target)*N;wt(T.target.clone(),zn.clamp(Z,T.minDistance,T.maxDistance))}var ya=1300,hn=new Y,Ma=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],Mr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],Sr=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var N=[],Z=-168;Z<=168;Z+=21)for(var Q=-120;Q<=120;Q+=20)N.push([Z,Q]);Sr=Sr.concat(N.sort(function(V,et){return Math.hypot(V[0],V[1])-Math.hypot(et[0],et[1])}))})();function ai(N){var Z=N.classList,Q=i.classList;return!Z.contains("gp-pin--infra")||Z.contains("is-active")||Q.contains("is-detail")||Q.contains("is-infra")}function ps(N,Z){var Q=Z.getBoundingClientRect(),V=[],et=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(ot){var $t=ot.getBoundingClientRect();$t.width&&V.push([$t.left-Q.left,$t.top-Q.top,$t.right-Q.left,$t.bottom-Q.top])});var nt=V.length,yt=N.filter(function(ot){return!ot.el.classList.contains("gp-pin--ext")&&!ot.el.classList.contains("is-active")&&ai(ot.el)});yt.forEach(function(ot){ot.h=ot.el.offsetHeight});for(var St=0,It=!0;St<40&&It;St++)It=!1,yt.forEach(function(ot,$t){for(var te=$t+1;te<yt.length;te++){var he=yt[te],ve=he.x-ot.x,Ge=he.y-ot.y,tn=Math.hypot(ve,Ge)||1,un=Math.min(ot.h,he.h)+1-tn;un<=.4||(ve*=un/tn/2,Ge*=un/tn/2,ot.x-=ve,ot.y-=Ge,he.x+=ve,he.y+=Ge,ot.mv=he.mv=1,It=!0)}});var At=N.filter(function(ot){return ot.el.classList.contains("is-active")&&!ot.el.classList.contains("gp-pin--ext")})[0];if(At){var se=At.el.offsetWidth/2,_t=At.el.offsetHeight/2;yt.forEach(function(ot){var $t=ot.y-At.y;Math.abs(ot.x-At.x)<se+ot.h/2-3&&Math.abs($t)<_t+ot.h/2&&(ot.y=At.y+($t<0?-1:1)*(_t+ot.h/2+2),ot.mv=1)})}return yt.forEach(function(ot){ot.mv&&(ot.el.style.transform="translate3d("+ot.x.toFixed(1)+"px,"+ot.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),N.forEach(function(ot){if(ot.el.classList.contains("gp-pin--ext")){et.push(ot);return}if(ai(ot.el)){var $t=ot.el.offsetWidth,te=ot.el.offsetHeight;V.push([ot.x-$t/2,ot.y-te/2,ot.x+$t/2,ot.y+te/2])}}),et.sort(function(ot,$t){return Ma.indexOf(ot.el.getAttribute("data-gp-open"))-Ma.indexOf($t.el.getAttribute("data-gp-open"))}),et.forEach(function(ot){var $t=ot.el;$t.classList.contains("is-collapsed")||($t._w=$t.offsetWidth,$t._h=$t.offsetHeight);for(var te=$t._w||120,he=$t._h||36,ve=0,Ge=0,tn=!0,un=0;un<Mr.length&&tn;un++){ve=Mr[un][0]*te,Ge=Mr[un][1];var fn=[ot.x+ve-te/2-3,ot.y+Ge-he/2-3,ot.x+ve+te/2+3,ot.y+Ge+he/2+3];tn=fn[0]<0||fn[1]<0||fn[2]>Q.width||fn[3]>Q.height||V.some(function(Pe){return fn[0]<Pe[2]&&fn[2]>Pe[0]&&fn[1]<Pe[3]&&fn[3]>Pe[1]})}var Gn=!1,oi=$t.querySelector(".gp-pin__dir")?33:20;if(tn&&ot.alts){var gi=function(Pe,Ke,Tn){return!(Pe[0]-Ke<0||Pe[1]-Tn<0||Pe[0]+Ke>Q.width||Pe[1]+Tn>Q.height||V.some(function(Ze){return Pe[0]-Ke<Ze[2]&&Pe[0]+Ke>Ze[0]&&Pe[1]-Tn<Ze[3]&&Pe[1]+Tn>Ze[1]}))},ee=ot.alts().sort(function(Pe,Ke){return Math.hypot(Pe[0]-ot.x,Pe[1]-ot.y)-Math.hypot(Ke[0]-ot.x,Ke[1]-ot.y)}),Ee=ee.filter(function(Pe){return gi(Pe,te/2+3,he/2+3)})[0];tn=!Ee,Ee=Ee||ee.filter(function(Pe){return gi(Pe,22,20)})[0],Ee?(ve=Ee[0]-ot.x,Ge=Ee[1]-ot.y):Gn=!0}else if(tn){ve=Ge=0;var Se=function(Pe,Ke,Tn){var Ze=[ot.x+Pe-oi,ot.y+Ke-18,ot.x+Pe+oi,ot.y+Ke+18];return Ze[0]<0||Ze[1]<0||Ze[2]>Q.width||Ze[3]>Q.height||V.slice(0,Tn).some(function(Kn){return Ze[0]<Kn[2]&&Ze[2]>Kn[0]&&Ze[1]<Kn[3]&&Ze[3]>Kn[1]})},Fe=Sr.filter(function(Pe){return!Se(Pe[0],Pe[1],V.length)})[0];Fe?(ve=Fe[0],Ge=Fe[1]):Gn=Se(0,0,nt)}if($t.classList.toggle("is-off",Gn),!Gn){$t.classList.contains("is-collapsed")!==tn&&$t.classList.toggle("is-collapsed",tn),(ve||Ge)&&($t.style.transform="translate3d("+(ot.x+ve).toFixed(1)+"px,"+(ot.y+Ge).toFixed(1)+"px,0) translate(-50%,-50%)");var Jn=tn?oi*2-2:te,_i=tn?34:he;V.push([ot.x+ve-Jn/2,ot.y+Ge-_i/2,ot.x+ve+Jn/2,ot.y+Ge+_i/2])}}),V}var br=new Y,mi=new Y;function er(){var N=zn.clamp(y.position.distanceTo(T.target)*.045,10,240);Math.abs(N-y.near)>y.near*.1&&(y.near=N,y.updateProjectionMatrix())}function Sa(){er();var N=mt(),Z=y.position.distanceTo(T.target),Q=null,V=[];D.b41&&(br.copy(D.b41).project(y),Q={x:(br.x*.5+.5)*N.w,y:(-br.y*.5+.5)*N.h}),i.classList.toggle("is-detail",Z<ya),l.forEach(function(nt){var yt=D[nt.getAttribute("data-gp-open")];if(yt){hn.copy(yt).project(y);var St=(hn.x*.5+.5)*N.w,It=(-hn.y*.5+.5)*N.h,At=hn.z>1||St<-40||St>N.w+40||It<-40||It>N.h+40,se=nt.getAttribute("data-gp-open")==="sea"&&A.seaAlt;se&&(At=hn.z>1),nt.classList.toggle("is-off",At),At&&(nt.style.transform="translate3d(-400px,-400px,0)"),At||(nt.style.transform="translate3d("+St.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)",nt.classList.contains("is-dim")||V.push({el:nt,x:St,y:It,alts:se?function(){return A.seaAlt.map(function(ot){return hn.set(tt(ot[0]),ot[2],X(ot[1])).project(y),[(hn.x*.5+.5)*N.w,(-hn.y*.5+.5)*N.h,hn.z]}).filter(function(ot){return ot[2]<1})}:null}));var _t=Q&&!At&&A.extdir&&A.extdir[nt.getAttribute("data-gp-open")];_t&&(mi.copy(D.b41),mi.x+=_t[0]*400,mi.z+=_t[1]*400,mi.project(y),nt.style.setProperty("--rot",Math.atan2(-mi.y*.5*N.h-Q.y+.5*N.h,(mi.x*.5+.5)*N.w-Q.x).toFixed(3)+"rad"))}});var et=ps(V,r)||[];O.forEach(function(nt){var yt=z[nt.getAttribute("data-tag")];if(yt){hn.copy(yt).project(y);var St=(hn.x*.5+.5)*N.w,It=(-hn.y*.5+.5)*N.h,At=(nt._w=nt.offsetWidth||nt._w||120)/2+8,se=hn.z>1||St<At||St>N.w-At||It<14||It>N.h-14||et.some(function(_t){return St-At<_t[2]&&St+At>_t[0]&&It-9<_t[3]&&It+9>_t[1]});nt.classList.toggle("is-off",se),se||(nt.style.transform="translate3d("+St.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var ms=new Qt("#25b1ce"),nr=new Qt("#c9cdc8"),Pl=new Qt(.36,.37,.36);function Ni(N){return p==="all"||(u[N]||"").split(" ").indexOf(p)>-1}function Er(){Object.keys(F).forEach(function(N){var Z=Ni(N),Q=N===M?.42:N===d?.26:0;F[N].forEach(function(V){(Array.isArray(V.material)?V.material:[V.material]).forEach(function(et){V.userData.flat?et.color.copy(V.userData.base).lerp(ms,Q?Q+.25:0):et.emissive.copy(ms).multiplyScalar(Q*.1);var nt=et.userData.c0=et.userData.c0||et.color.clone();if(!V.userData.flat){if(et.userData.tr){V.visible=Z;return}et.color.copy(nt),Z||(V.userData.keep?et.color.copy(nr):(et.color.multiplyScalar(.3),et.emissive.add(Pl)))}}),V.castShadow=!V.userData.flat&&!V.userData.keep})}),l.forEach(function(N){N.classList.toggle("is-dim",!Ni(N.getAttribute("data-gp-open")))}),k=!0}var ba=new fr,Ea=new Tt,Ui=null,Fi=null;function I(N){var Z=S.domElement.getBoundingClientRect();Ea.set((N.clientX-Z.left)/Z.width*2-1,-((N.clientY-Z.top)/Z.height)*2+1),ba.setFromCamera(Ea,y);for(var Q=ba.intersectObjects(U,!1),V=0;V<Q.length;V++){var et=Q[V].object.userData.id;if(et&&Ni(et))return et}return null}S.domElement.addEventListener("pointerdown",function(N){Ui={x:N.clientX,y:N.clientY},ae=null}),S.domElement.addEventListener("pointermove",function(N){N.pointerType!=="mouse"||N.buttons||(Fi=N)}),S.domElement.addEventListener("pointerleave",function(){Fi=null,K(null)}),S.domElement.addEventListener("pointerup",function(N){if(!Ui||Math.hypot(N.clientX-Ui.x,N.clientY-Ui.y)>6){Ui=null;return}Ui=null;var Z=I(N);Z?f(Z):g.matches||E()});function K(N){N!==d&&(d&&ct(d,"is-hover",!1),d=N,N&&ct(N,"is-hover",!0),S.domElement.style.cursor=N?"pointer":"",Er())}function ct(N,Z,Q){c.concat(l).forEach(function(V){var et=V.getAttribute("data-gp-obj")||V.getAttribute("data-gp-open");et===N&&V.classList.toggle(Z,Q)})}var rt;function at(){o.classList.add("is-visible"),clearTimeout(rt),rt=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(N){T.enableZoom=!!(N.ctrlKey||N.metaKey),T.enableZoom?ae=null:at()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(N){(N.ctrlKey||N.metaKey)&&(N.preventDefault(),!(N.target===S.domElement||!N.isTrusted)&&(T.enableZoom=!0,ae=null,S.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:N.deltaX,deltaY:N.deltaY,deltaMode:N.deltaMode,clientX:N.clientX,clientY:N.clientY,ctrlKey:N.ctrlKey,metaKey:N.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1}),r.addEventListener("touchstart",function(N){T.enableZoom=!0,N.touches.length===1&&at()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(N){var Z=N.key,Q=y.position.distanceTo(T.target)*.12,V=new Y().subVectors(T.target,y.position).setY(0).normalize(),et=new Y(-V.z,0,V.x),nt=null;if(Z==="ArrowUp")nt=V.multiplyScalar(Q);else if(Z==="ArrowDown")nt=V.multiplyScalar(-Q);else if(Z==="ArrowLeft")nt=et.multiplyScalar(-Q);else if(Z==="ArrowRight")nt=et.multiplyScalar(Q);else if(Z==="+"||Z==="="){In(.7),N.preventDefault();return}else if(Z==="-"||Z==="_"){In(1.4),N.preventDefault();return}else if(Z==="0"){Nt(),N.preventDefault();return}nt&&(N.preventDefault(),wt(T.target.clone().add(nt),y.position.distanceTo(T.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){In(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){In(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",Nt);var Ut=t("[data-gp-fullscreen]",i);Ut&&document.fullscreenEnabled&&i.requestFullscreen&&(Ut.hidden=!1,Ut.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){Ut.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function qt(N){function Z(et,nt){var yt=c.filter(function(It){return It.getAttribute("data-gp-obj")===et})[0];if(yt){M&&ct(M,"is-active",!1),M=et,ct(et,"is-active",!0);var St=t("[data-gp-info]",yt).cloneNode(!0);St.hidden=!1,St.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(St),s.hidden=!1,s.scrollTop=0,N&&(Mt=g.matches?0:s.offsetWidth+32,N.paint(),nt&&nt.fly&&N.flyTo(et),setTimeout(N.paint,340)),nt&&nt.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+et)}}function Q(){if(!M)return null;ct(M,"is-active",!1);var et=M;return M=null,s.hidden=!0,Mt=0,N&&(N.paint(),setTimeout(N.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),et}f=Z,E=Q,t("[data-gp-close]",s).addEventListener("click",function(){var et=Q(),nt=et&&t('.gp-obj[data-gp-obj="'+et+'"] .gp-obj__btn');nt&&g.matches&&nt.focus({preventScroll:!0})}),document.addEventListener("keydown",function(et){et.key==="Escape"&&M&&!document.querySelector("dialog[open]")&&Q()}),l.forEach(function(et){var nt=et.getAttribute("data-gp-open");et.addEventListener("click",function(){Z(nt)}),et.addEventListener("mouseenter",function(){N&&N.hover(nt)}),et.addEventListener("mouseleave",function(){N&&N.hover(null)})}),c.forEach(function(et){var nt=et.getAttribute("data-gp-obj");t(".gp-obj__btn",et).addEventListener("click",function(){Z(nt,{fly:!0,focus:g.matches});var yt=i.getBoundingClientRect().top;(yt<0||yt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),et.addEventListener("mouseenter",function(){N&&N.hover(nt)}),et.addEventListener("mouseleave",function(){N&&N.hover(null)})}),h.forEach(function(et){et.addEventListener("click",function(){p=et.getAttribute("data-gp-filter"),h.forEach(function(nt){var yt=nt===et;nt.classList.toggle("is-active",yt),nt.setAttribute("aria-pressed",String(yt))}),c.forEach(function(nt){nt.classList.toggle("is-dim",!Ni(nt.getAttribute("data-gp-obj")))}),M&&!Ni(M)&&Q(),N&&N.paint(),i.classList.toggle("is-infra",p==="infra"),N&&p==="infra"&&N.overview()})});var V=decodeURIComponent(location.hash.slice(1));V&&u.hasOwnProperty(V)&&setTimeout(function(){Z(V,{fly:!0})},400)}var Ft=!0;new IntersectionObserver(function(N){Ft=N[0].isIntersecting,Ft&&(k=!0)}).observe(i),new ResizeObserver(Lt).observe(r),T.addEventListener("change",function(){k=!0});var kt=new Ti,Kt=new Fn,de=new Y,Ae=new Y,Jt=new Y;function Re(){var N=T.target,Z=y.position.distanceTo(N),Q=Z*Math.tan(zn.degToRad(y.fov/2))*y.aspect;Ae.set(1,0,0).applyQuaternion(y.quaternion),(Rt.cityB||[]).forEach(function(V){var et=!1;if(Z<1700&&N.z<V.max[2]-60){Kt.min.fromArray(V.min),Kt.max.fromArray(V.max);for(var nt=-4;nt<=4&&!et;nt++)if(Jt.copy(N).addScaledVector(Ae,nt*Q*.2),Jt.y=12,!Kt.containsPoint(Jt)){kt.origin.copy(y.position),kt.direction.subVectors(Jt,y.position);var yt=kt.direction.length();kt.direction.normalize(),et=Kt.containsPoint(y.position)||!!kt.intersectBox(Kt,de)&&de.distanceTo(y.position)<yt}}var St=et?.03:1;Math.abs(V.o-St)<.01&&V.o===St||(V.o=Math.abs(V.o-St)<.02||n?St:V.o+(St-V.o)*.2,V.m.forEach(function(It){var At=V.o<1;It.material.transparent!==At&&(It.material.transparent=At,It.material.needsUpdate=!0),It.material.opacity=V.o,It.material.depthWrite=!At}),k=!0)})}function Ye(N){if(requestAnimationFrame(Ye),!!Ft){if(ae){var Z=Math.min(1,(N-ae.t0)/ae.dur),Q=ne(Z);T.target.lerpVectors(ae.from.t,ae.to.t,Q),y.position.lerpVectors(ae.from.p,ae.to.p,Q),Z>=1&&(ae=null),k=!0}Math.abs(it-Mt)>.5?(it+=(Mt-it)*(n?1:.18),Ot(),k=!0):it!==Mt&&(it=Mt,Ot(),k=!0),T.update()&&(k=!0),ye(),Fi&&(K(I(Fi)),Fi=null),k&&(k=!1,Re(),S.render(b,y),Sa())}}fetch(i.getAttribute("data-gp-src")).then(function(N){return N.json()}).then(function(N){xt(N),Lt(),jt(Ct()),Er(),i.classList.add("is-ready"),qt({paint:Er,flyTo:$e,hover:function(Z){K(Z)},flyToPoint:function(Z,Q,V){wt(new Y(Z,0,Q),V)},overview:function(){var Z=ut();wt(Z.target,Z.dist,Dt)}}),requestAnimationFrame(Ye)}).catch(function(){i.classList.add("is-nogl"),qt(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
