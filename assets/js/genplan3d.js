/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nu=0,Mc=1,iu=2;var dr=1,ru=2,rs=3,ji=0,_n=1,fe=2,pr=0,ss=1,Sc=2,bc=3,Ec=4,su=5;var mr=100,au=101,ou=102,lu=103,cu=104,hu=200,uu=201,fu=202,du=203,wc=204,Tc=205,pu=206,mu=207,gu=208,_u=209,vu=210,xu=211,yu=212,Mu=213,Su=214,ja=0,Qa=1,to=2,Hr=3,eo=4,no=5,io=6,ro=7,No=0,bu=1,Eu=2,mi=0,Ac=1,Rc=2,Cc=3,ca=4,Ic=5,Pc=6,Lc=7;var Dc=300,gr=301,as=302,Uo=303,Fo=304,Wr=1e3,Xn=1001,so=1002,un=1003,wu=1004;var ha=1005;var wn=1006,Oo=1007;var Di=1008;var Rn=1009,Nc=1010,Uc=1011,os=1012,Bo=1013,ai=1014,Kn=1015,oi=1016,zo=1017,ko=1018,_r=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,li=1023,Ai=1026,Ni=1027,Go=1028,Vo=1029,Qi=1030,Ho=1031;var Wo=1033,ua=33776,fa=33777,da=33778,pa=33779,Xo=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,$o=37492,qo=37496,jo=37488,Qo=37489,ma=37490,tl=37491,el=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,_l=36495,vl=36283,xl=36284,ga=36285,yl=36286;var Ls=2300,ao=2301,$a=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Tu=3200;var _a=0,Au=1,Ui="",mn="srgb",Ds="srgb-linear",Ns="linear",Be="srgb";var qa=7680;var Ru=519,Cu=512,Iu=513,Pu=514,kc=515,Lu=516,Du=517,Gc=518,Vc=519,Nu=35044;var Hc="300 es",Yn=2e3,Xr=2001;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uu(){let i=Us("canvas");return i.style.display="block",i}var Sh={},Yr=null;function Wc(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function Fu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Fu(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=Fu(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function As(...i){let t=i.join(" ");t in Sh||(Sh[t]=!0,pe(...i))}function Ou(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Bu={[ja]:ja,[to]:io,[eo]:eo,[Hr]:no,[Qa]:Qa,[io]:to,[ro]:ro,[no]:Hr},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,Rs=Math.PI/180,Zr=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Xc(i,t){return(i%t+t)%t}function cd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function hd(i,t,e){return i!==t?(e-i)/(t-i):0}function Cs(i,t,e){return(1-e)*i+e*t}function ud(i,t,e,n){return Cs(i,t,1-Math.exp(-e*n))}function fd(i,t=1){return t-Math.abs(Xc(i,t*2)-t)}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function md(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gd(i,t){return i+Math.random()*(t-i)}function _d(i){return i*(.5-Math.random())}function vd(i){i!==void 0&&(bh=i);let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xd(i){return i*Rs}function yd(i){return i*Zr}function Md(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bd(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),m=s((t-n)/2),p=a((t-n)/2),u=s((n-t)/2),d=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*m,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*u,o*h,o*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ku(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zn={DEG2RAD:Rs,RAD2DEG:Zr,generateUUID:vr,clamp:Te,euclideanModulo:Xc,mapLinear:cd,inverseLerp:hd,lerp:Cs,damp:ud,pingpong:fd,smoothstep:dd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:_d,seededRandom:vd,degToRad:xd,radToDeg:yd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:Yc,setQuaternionFromProperEuler:bd,normalize:ku,denormalize:zu},At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],m=n[r+3],p=s[a+0],u=s[a+1],d=s[a+2],E=s[a+3];if(m!==E||l!==p||c!==u||h!==d){let f=l*p+c*u+h*d+m*E;f<0&&(p=-p,u=-u,d=-d,E=-E,f=-f);let _=1-o;if(f<.9995){let M=Math.acos(f),y=Math.sin(M);_=Math.sin(_*M)/y,o=Math.sin(o*M)/y,l=l*_+p*o,c=c*_+u*o,h=h*_+d*o,m=m*_+E*o}else{l=l*_+p*o,c=c*_+u*o,h=h*_+d*o,m=m*_+E*o;let M=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=M,c*=M,h*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],m=s[a],p=s[a+1],u=s[a+2],d=s[a+3];return t[e]=o*d+h*m+l*u-c*p,t[e+1]=l*d+h*p+c*m-o*u,t[e+2]=c*d+h*u+o*p-l*m,t[e+3]=h*d-o*m-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),m=o(s/2),p=l(n/2),u=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=p*h*m+c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m-p*u*d;break;case"YXZ":this._x=p*h*m+c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m+p*u*d;break;case"ZXY":this._x=p*h*m-c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m-p*u*d;break;case"ZYX":this._x=p*h*m-c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m+p*u*d;break;case"YZX":this._x=p*h*m+c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m-p*u*d;break;case"XZY":this._x=p*h*m-c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m+p*u*d;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],p=n+o+m;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>m){let u=2*Math.sqrt(1+n-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>m){let u=2*Math.sqrt(1+o-n-m);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+m-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),m=2*(s*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-s*m,this.z=r+l*m+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new Z,Eh=new Nn,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],p=n[2],u=n[5],d=n[8],E=r[0],f=r[3],_=r[6],M=r[1],y=r[4],v=r[7],b=r[2],S=r[5],g=r[8];return s[0]=a*E+o*M+l*b,s[3]=a*f+o*y+l*S,s[6]=a*_+o*v+l*g,s[1]=c*E+h*M+m*b,s[4]=c*f+h*y+m*S,s[7]=c*_+h*v+m*g,s[2]=p*E+u*M+d*b,s[5]=p*f+u*y+d*S,s[8]=p*_+u*v+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,p=o*l-h*s,u=c*s-a*l,d=e*m+n*p+r*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/d;return t[0]=m*E,t[1]=(r*c-h*n)*E,t[2]=(o*n-r*a)*E,t[3]=p*E,t[4]=(h*e-r*l)*E,t[5]=(r*s-o*e)*E,t[6]=u*E,t[7]=(n*l-c*e)*E,t[8]=(a*e-n*s)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kl.makeScale(t,e)),this}rotate(t){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kl.makeRotation(-t)),this}translate(t,e){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kl=new _e,wh=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Be&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(r.r=Vr(r.r),r.g=Vr(r.g),r.b=Vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:Ns,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Pe=Ed();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=Us("canvas")),Rr.width=t.width,Rr.height=t.height;let r=Rr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ti(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wd=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gl(r[a].image)):s.push(Gl(r[a]))}else s=Gl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Td=0,Vl=new Z,Tn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xn,r=Xn,s=wn,a=Di,o=li,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=vr(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Dc;Tn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],m=l[8],p=l[1],u=l[5],d=l[9],E=l[2],f=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-E)<.01&&Math.abs(d-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+E)<.1&&Math.abs(d+f)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(u+1)/2,b=(_+1)/2,S=(h+p)/4,g=(m+E)/4,x=(d+f)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=g/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=x/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=g/s,r=x/s),this.set(n,r,s,e),this}let M=Math.sqrt((f-d)*(f-d)+(m-E)*(m-E)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(f-d)/M,this.y=(m-E)/M,this.z=(p-h)/M,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fs=class extends Tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends Tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,m,p,u,d,E,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,m,p,u,d,E,f)}set(t,e,n,r,s,a,o,l,c,h,m,p,u,d,E,f){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=m,_[14]=p,_[3]=u,_[7]=d,_[11]=E,_[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Cr.setFromMatrixColumn(t,0).length(),s=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let p=a*h,u=a*m,d=o*h,E=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=u+d*c,e[5]=p-E*c,e[9]=-o*l,e[2]=E-p*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*m,d=c*h,E=c*m;e[0]=p+E*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=E+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*m,d=c*h,E=c*m;e[0]=p-E*o,e[4]=-a*m,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=E-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*m,d=o*h,E=o*m;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+E,e[1]=l*m,e[5]=E*c+p,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,d=o*l,E=o*c;e[0]=l*h,e[4]=E-p*m,e[8]=d*m+u,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*m+d,e[10]=p-E*m}else if(t.order==="XZY"){let p=a*l,u=a*c,d=o*l,E=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=p*m+E,e[5]=a*h,e[9]=u*m-d,e[2]=d*m-u,e[6]=o*h,e[10]=E*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,n){let r=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Bi.crossVectors(n,Pn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Bi.crossVectors(n,Pn)),Bi.normalize(),Aa.crossVectors(Pn,Bi),r[0]=Bi.x,r[4]=Aa.x,r[8]=Pn.x,r[1]=Bi.y,r[5]=Aa.y,r[9]=Pn.y,r[2]=Bi.z,r[6]=Aa.z,r[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],p=n[9],u=n[13],d=n[2],E=n[6],f=n[10],_=n[14],M=n[3],y=n[7],v=n[11],b=n[15],S=r[0],g=r[4],x=r[8],I=r[12],w=r[1],T=r[5],A=r[9],F=r[13],C=r[2],B=r[6],G=r[10],N=r[14],R=r[3],O=r[7],$=r[11],q=r[15];return s[0]=a*S+o*w+l*C+c*R,s[4]=a*g+o*T+l*B+c*O,s[8]=a*x+o*A+l*G+c*$,s[12]=a*I+o*F+l*N+c*q,s[1]=h*S+m*w+p*C+u*R,s[5]=h*g+m*T+p*B+u*O,s[9]=h*x+m*A+p*G+u*$,s[13]=h*I+m*F+p*N+u*q,s[2]=d*S+E*w+f*C+_*R,s[6]=d*g+E*T+f*B+_*O,s[10]=d*x+E*A+f*G+_*$,s[14]=d*I+E*F+f*N+_*q,s[3]=M*S+y*w+v*C+b*R,s[7]=M*g+y*T+v*B+b*O,s[11]=M*x+y*A+v*G+b*$,s[15]=M*I+y*F+v*N+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],p=t[10],u=t[14],d=t[3],E=t[7],f=t[11],_=t[15],M=l*u-c*p,y=o*u-c*m,v=o*p-l*m,b=a*u-c*h,S=a*p-l*h,g=a*m-o*h;return e*(E*M-f*y+_*v)-n*(d*M-f*b+_*S)+r*(d*y-E*b+_*g)-s*(d*v-E*S+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],p=t[10],u=t[11],d=t[12],E=t[13],f=t[14],_=t[15],M=e*o-n*a,y=e*l-r*a,v=e*c-s*a,b=n*l-r*o,S=n*c-s*o,g=r*c-s*l,x=h*E-m*d,I=h*f-p*d,w=h*_-u*d,T=m*f-p*E,A=m*_-u*E,F=p*_-u*f,C=M*F-y*A+v*T+b*w-S*I+g*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(o*F-l*A+c*T)*B,t[1]=(r*A-n*F-s*T)*B,t[2]=(E*g-f*S+_*b)*B,t[3]=(p*S-m*g-u*b)*B,t[4]=(l*w-a*F-c*I)*B,t[5]=(e*F-r*w+s*I)*B,t[6]=(f*v-d*g-_*y)*B,t[7]=(h*g-p*v+u*y)*B,t[8]=(a*A-o*w+c*x)*B,t[9]=(n*w-e*A-s*x)*B,t[10]=(d*S-E*v+_*M)*B,t[11]=(m*v-h*S-u*M)*B,t[12]=(o*I-a*T-l*x)*B,t[13]=(e*T-n*I+r*x)*B,t[14]=(E*y-d*b-f*M)*B,t[15]=(h*b-m*y+p*M)*B,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,m=o+o,p=s*c,u=s*h,d=s*m,E=a*h,f=a*m,_=o*m,M=l*c,y=l*h,v=l*m,b=n.x,S=n.y,g=n.z;return r[0]=(1-(E+_))*b,r[1]=(u+v)*b,r[2]=(d-y)*b,r[3]=0,r[4]=(u-v)*S,r[5]=(1-(p+_))*S,r[6]=(f+M)*S,r[7]=0,r[8]=(d+y)*g,r[9]=(f-M)*g,r[10]=(1-(p+E))*g,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Cr.set(r[0],r[1],r[2]).length(),o=Cr.set(r[4],r[5],r[6]).length(),l=Cr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ei.copy(this);let c=1/a,h=1/o,m=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=m,ei.elements[9]*=m,ei.elements[10]*=m,e.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=Yn,l=!1){let c=this.elements,h=2*s/(e-t),m=2*s/(n-r),p=(e+t)/(e-t),u=(n+r)/(n-r),d,E;if(l)d=s/(a-s),E=a*s/(a-s);else if(o===Yn)d=-(a+s)/(a-s),E=-2*a*s/(a-s);else if(o===Xr)d=-a/(a-s),E=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-r),p=-(e+t)/(e-t),u=-(n+r)/(n-r),d,E;if(l)d=1/(a-s),E=a/(a-s);else if(o===Yn)d=-2/(a-s),E=-(a+s)/(a-s);else if(o===Xr)d=-1/(a-s),E=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new Z,ei=new ke,Ad=new Z(0,0,0),Rd=new Z(1,1,1),Bi=new Z,Aa=new Z,Pn=new Z,Ah=new ke,Rh=new Nn,di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],m=r[2],p=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,Ch=new Z,Ir=new Nn,Mi=new ke,Ra=new Z,ys=new Z,Id=new Z,Pd=new Nn,Ih=new Z(1,0,0),Ph=new Z(0,1,0),Lh=new Z(0,0,1),Dh={type:"added"},Ld={type:"removed"},Pr={type:"childadded",child:null},Hl={type:"childremoved",child:null},Ge=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new di,n=new Nn,r=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new _e}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(ys,Ra,this.up):Mi.lookAt(Ra,ys,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];s(t.shapes,m)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),p=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new Z(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cr=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dd={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let E of t.hand.values()){let f=e.getJointPose(E,n),_=this._getHandJoint(c,E);f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=f.radius),_.visible=f!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Pe.workingColorSpace){if(t=Xc(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Wl(a,s,t+1/3),this.g=Wl(a,s,t),this.b=Wl(a,s,t-1/3)}return Pe.colorSpaceToWorking(this,r),this}setStyle(t,e=mn){function n(s){s!==void 0&&parseFloat(s)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Pe.workingToColorSpace(yn.copy(this),t),Math.round(Te(yn.r*255,0,255))*65536+Math.round(Te(yn.g*255,0,255))*256+Math.round(Te(yn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(yn.copy(this),e);let n=yn.r,r=yn.g,s=yn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-n)/m+2;break;case s:l=(n-r)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=mn){Pe.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,r=yn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Ca);let n=Cs(zi.h,Ca.h,e),r=Cs(zi.s,Ca.s,e),s=Cs(zi.l,Ca.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new oe;oe.NAMES=Gu;var Os=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new Z,Si=new Z,Xl=new Z,bi=new Z,Lr=new Z,Dr=new Z,Nh=new Z,Yl=new Z,Zl=new Z,Jl=new Z,Kl=new Ye,$l=new Ye,ql=new Ye,Hi=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ni.subVectors(t,e),r.cross(ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ni.subVectors(r,e),Si.subVectors(n,e),Xl.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Si),l=ni.dot(Xl),c=Si.dot(Si),h=Si.dot(Xl),m=a*c-o*o;if(m===0)return s.set(0,0,0),null;let p=1/m,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return s.set(1-u-d,d,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Kl.setScalar(0),$l.setScalar(0),ql.setScalar(0),Kl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Kl,s.x),a.addScaledVector($l,s.y),a.addScaledVector(ql,s.z),a}static isFrontFacing(t,e,n,r){return ni.subVectors(n,e),Si.subVectors(t,e),ni.cross(Si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Lr.subVectors(r,n),Dr.subVectors(s,n),Yl.subVectors(t,n);let l=Lr.dot(Yl),c=Dr.dot(Yl);if(l<=0&&c<=0)return e.copy(n);Zl.subVectors(t,r);let h=Lr.dot(Zl),m=Dr.dot(Zl);if(h>=0&&m<=h)return e.copy(r);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Lr,a);Jl.subVectors(t,s);let u=Lr.dot(Jl),d=Dr.dot(Jl);if(d>=0&&u<=d)return e.copy(s);let E=u*c-l*d;if(E<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Dr,o);let f=h*d-u*m;if(f<=0&&m-h>=0&&u-d>=0)return Nh.subVectors(s,r),o=(m-h)/(m-h+(u-d)),e.copy(r).addScaledVector(Nh,o);let _=1/(f+E+p);return a=E*_,o=p*_,e.copy(n).addScaledVector(Lr,a).addScaledVector(Dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),Pa.subVectors(this.max,Ms),Nr.subVectors(t.a,Ms),Ur.subVectors(t.b,Ms),Fr.subVectors(t.c,Ms),ki.subVectors(Ur,Nr),Gi.subVectors(Fr,Ur),sr.subVectors(Nr,Fr);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-sr.z,sr.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,sr.z,0,-sr.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-sr.y,sr.x,0];return!jl(e,Nr,Ur,Fr,Pa)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,Nr,Ur,Fr,Pa))?!1:(La.crossVectors(ki,Gi),e=[La.x,La.y,La.z],jl(e,Nr,Ur,Fr,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ii=new Z,Ia=new Fn,Nr=new Z,Ur=new Z,Fr=new Z,ki=new Z,Gi=new Z,sr=new Z,Ms=new Z,Pa=new Z,La=new Z,ar=new Z;function jl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ar.fromArray(i,s);let o=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rn=new Z,Da=new At,Nd=0,Dn=class extends ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ku(t,this.array)}};var Bs=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zs=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=new Fn,Ss=new Z,Ql=new Z,Wi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ss,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Ql)),this.expandByPoint(Ss.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fd=0,Wn=new ke,tc=new Ge,Or=new Z,Ln=new Fn,bs=new Fn,hn=new Z,Ve=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?zs:Bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _e().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Ln.min,bs.min),Ln.expandByPoint(hn),hn.addVectors(Ln.max,bs.max),Ln.expandByPoint(hn)):(Ln.expandByPoint(bs.min),Ln.expandByPoint(bs.max))}Ln.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)hn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(hn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Or.fromBufferAttribute(t,c),hn.add(Or)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new Z,l[I]=new Z;let h=new Z,m=new Z,p=new Z,u=new At,d=new At,E=new At,f=new Z,_=new Z;function M(I,w,T){c[I]=c[w]=c[T]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,w),p.fromBufferAttribute(n,T),u.fromBufferAttribute(s,I),d.fromBufferAttribute(s,w),E.fromBufferAttribute(s,T),m.sub(h),p.sub(h),d.sub(u),E.sub(u);let A=1/(d.x*E.y-E.x*d.y);isFinite(A)&&(f.copy(m).multiplyScalar(E.y).addScaledVector(p,-d.y).multiplyScalar(A),_.copy(p).multiplyScalar(d.x).addScaledVector(m,-E.x).multiplyScalar(A),o[I].add(f),o[w].add(f),o[T].add(f),l[I].add(_),l[w].add(_),l[T].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){let T=y[I],A=T.start,F=T.count;for(let C=A,B=A+F;C<B;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new Z,b=new Z,S=new Z,g=new Z;function x(I){S.fromBufferAttribute(r,I),g.copy(S);let w=o[I];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),b.crossVectors(g,w);let A=b.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,A)}for(let I=0,w=n.count;I<w;++I)c[I]&&x(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let r=new Z,s=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,m=new Z;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),E=t.getX(p+1),f=t.getX(p+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,E),a.fromBufferAttribute(e,f),h.subVectors(a,s),m.subVectors(r,s),h.cross(m),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),m.subVectors(r,s),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let E=0,f=l.length;E<f;E++){o.isInterleavedBufferAttribute?u=l[E]*o.data.stride+o.offset:u=l[E]*h;for(let _=0;_<h;_++)p[d++]=c[u++]}return new Dn(p,h,m)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let u=c[m];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],m=s[c];for(let p=0,u=m.length;p<u;p++)h.push(m[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new Z,Od=new Z,Bd=new _e,En=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=ec.subVectors(n,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(ec),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),r=this.coplanarPoint(ec).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zd=0,Ri=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=ss,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new Z,nc=new Z,Na=new Z,Ua=new Z,Ci=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){nc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(nc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),h=Math.abs(1-a*a),m,p,u,d;if(h>0)if(m=a*l-o,p=a*o-l,d=s*h,m>=0)if(p>=-d)if(p<=d){let E=1/h;m*=E,p*=E,u=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=s,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p=-s,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p<=-d?(m=Math.max(0,-(-a*s+o)),p=m>0?-s:Math.min(Math.max(-s,-l),s),u=-m*m+p*(p+2*l)+c):p<=d?(m=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(m=Math.max(0,-(a*s+o)),p=m>0?s:Math.min(Math.max(-s,-l),s),u=-m*m+p*(p+2*l)+c);else p=a>0?-s:s,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(nc).addScaledVector(Na,p),u}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,p=t.y-a.y,u=t.z-a.z,d=e.x-a.x,E=e.y-a.y,f=e.z-a.z,_=n.x-a.x,M=n.y-a.y,y=n.z-a.z,v=Math.abs(l),b=Math.abs(c),S=Math.abs(h),g,x,I,w,T,A,F,C,B,G,N,R;if(v>=b&&v>=S?(I=l,A=m,B=d,R=_,l>=0?(g=c,x=h,w=p,T=u,F=E,C=f,G=M,N=y):(g=h,x=c,w=u,T=p,F=f,C=E,G=y,N=M)):b>=S?(I=c,A=p,B=E,R=M,c>=0?(g=h,x=l,w=u,T=m,F=f,C=d,G=y,N=_):(g=l,x=h,w=m,T=u,F=d,C=f,G=_,N=y)):(I=h,A=u,B=f,R=y,h>=0?(g=l,x=c,w=m,T=p,F=d,C=E,G=_,N=M):(g=c,x=l,w=p,T=m,F=E,C=d,G=M,N=_)),I===0)return null;let O=g/I,$=x/I,q=1/I,ot=w-O*A,ut=T-$*A,J=F-O*B,U=C-$*B,K=G-O*R,j=N-$*R,at=K*U-j*J,pt=ot*j-ut*K,Lt=J*ut-U*ot;if(r){if(at<0||pt<0||Lt<0)return null}else if((at<0||pt<0||Lt<0)&&(at>0||pt>0||Lt>0))return null;let Et=at+pt+Lt;if(Et===0)return null;let jt=q*(at*A+pt*B+Lt*R);return(Et>0?jt<0:jt>0)?null:this.at(jt/Et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ho=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new ke,or=new Ci,Fa=new Wi,Fh=new Z,Oa=new Z,Ba=new Z,za=new Z,ic=new Z,ka=new Z,Oh=new Z,Ga=new Z,xe=class extends Ge{constructor(t=new Ve,e=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){ka.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],m=s[l];h!==0&&(ic.fromBufferAttribute(m,t),a?ka.addScaledVector(ic,h):ka.addScaledVector(ic.sub(e),h))}e.add(ka)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),or.copy(t.ray).recast(t.near),!(Fa.containsPoint(or.origin)===!1&&(or.intersectSphere(Fa,Fh)===null||or.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Uh.copy(s).invert(),or.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,m=s.attributes.normal,p=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,E=p.length;d<E;d++){let f=p[d],_=a[f.materialIndex],M=Math.max(f.start,u.start),y=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=M,b=y;v<b;v+=3){let S=o.getX(v),g=o.getX(v+1),x=o.getX(v+2);r=Va(this,_,t,n,c,h,m,S,g,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),E=Math.min(o.count,u.start+u.count);for(let f=d,_=E;f<_;f+=3){let M=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);r=Va(this,a,t,n,c,h,m,M,y,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,E=p.length;d<E;d++){let f=p[d],_=a[f.materialIndex],M=Math.max(f.start,u.start),y=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=M,b=y;v<b;v+=3){let S=v,g=v+1,x=v+2;r=Va(this,_,t,n,c,h,m,S,g,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),E=Math.min(l.count,u.start+u.count);for(let f=d,_=E;f<_;f+=3){let M=f,y=f+1,v=f+2;r=Va(this,a,t,n,c,h,m,M,y,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function kd(i,t,e,n,r,s,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===ji,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:i}}function Va(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Oa),i.getVertexPosition(l,Ba),i.getVertexPosition(c,za);let h=kd(i,t,e,n,Oa,Ba,za,Oh);if(h){let m=new Z;Hi.getBarycoord(Oh,Oa,Ba,za,m),r&&(h.uv=Hi.getInterpolatedAttribute(r,o,l,c,m,new At)),s&&(h.uv1=Hi.getInterpolatedAttribute(s,o,l,c,m,new At)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,m,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Z,materialIndex:0};Hi.getNormal(Oa,Ba,za,p.normal),h.face=p,h.barycoord=m}return h}var ks=class extends Tn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=un,h=un,m,p){super(null,a,o,l,c,h,r,s,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Dn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new ke,Bh=new ke,Ha=[],zh=new Fn,Gd=new ke,Es=new xe,ws=new Wi,nn=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),zh.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),ws.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Br),Bh.multiplyMatrices(n,Br),Es.matrixWorld=Bh,Es.raycast(t,Ha);for(let a=0,o=Ha.length;a<o;a++){let l=Ha[a];l.instanceId=s,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(r*this.count),r,this.count,Go,Kn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Wi,Vd=new At(.5,.5),Wa=new Z,Xi=class{constructor(t=new En,e=new En,n=new En,r=new En,s=new En,a=new En){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],m=s[5],p=s[6],u=s[7],d=s[8],E=s[9],f=s[10],_=s[11],M=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-a,u-h,_-d,b-M).normalize(),r[1].setComponents(c+a,u+h,_+d,b+M).normalize(),r[2].setComponents(c+o,u+m,_+E,b+y).normalize(),r[3].setComponents(c-o,u-m,_-E,b-y).normalize(),n)r[4].setComponents(l,p,f,v).normalize(),r[5].setComponents(c-l,u-p,_-f,b-v).normalize();else if(r[4].setComponents(c-l,u-p,_-f,b-v).normalize(),e===Yn)r[5].setComponents(c+l,u+p,_+f,b+v).normalize();else if(e===Xr)r[5].setComponents(l,p,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Vd.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Wa.x=r.normal.x>0?t.max.x:t.min.x,Wa.y=r.normal.y>0?t.max.y:t.min.y,Wa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new ke,uo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];kh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Xi),n[r].setFromProjectionMatrix(kh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Xi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gs=class extends Tn{constructor(t=[],e=gr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vs=class extends Tn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Tn{constructor(t,e,n=ai,r,s,a,o=un,l=un,c,h=Ai,m=1){if(h!==Ai&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hs=class extends Ii{constructor(t,e=ai,n=gr,r,s,a=un,o=un,l,c=Ai){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ws=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends Ve{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,r,a,2),d("x","z","y",1,-1,t,n,-e,r,a,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(m,2));function d(E,f,_,M,y,v,b,S,g,x,I){let w=v/g,T=b/x,A=v/2,F=b/2,C=S/2,B=g+1,G=x+1,N=0,R=0,O=new Z;for(let $=0;$<G;$++){let q=$*T-F;for(let ot=0;ot<B;ot++){let ut=ot*w-A;O[E]=ut*M,O[f]=q*y,O[_]=C,c.push(O.x,O.y,O.z),O[E]=0,O[f]=0,O[_]=S>0?1:-1,h.push(O.x,O.y,O.z),m.push(ot/g),m.push(1-$/x),N+=1}}for(let $=0;$<x;$++)for(let q=0;q<g;q++){let ot=p+q+B*$,ut=p+q+B*($+1),J=p+(q+1)+B*($+1),U=p+(q+1)+B*$;l.push(ot,ut,U),l.push(ut,J,U),R+=6}o.addGroup(u,R,I),u+=R,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class i extends Ve{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],m=[],p=[],u=[],d=0,E=[],f=n/2,_=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(u,2));function M(){let v=new Z,b=new Z,S=0,g=(e-t)/n;for(let x=0;x<=s;x++){let I=[],w=x/s,T=w*(e-t)+t;for(let A=0;A<=r;A++){let F=A/r,C=F*l+o,B=Math.sin(C),G=Math.cos(C);b.x=T*B,b.y=-w*n+f,b.z=T*G,m.push(b.x,b.y,b.z),v.set(B,g,G).normalize(),p.push(v.x,v.y,v.z),u.push(F,1-w),I.push(d++)}E.push(I)}for(let x=0;x<r;x++)for(let I=0;I<s;I++){let w=E[I][x],T=E[I+1][x],A=E[I+1][x+1],F=E[I][x+1];(t>0||I!==0)&&(h.push(w,T,F),S+=3),(e>0||I!==s-1)&&(h.push(T,A,F),S+=3)}c.addGroup(_,S,0),_+=S}function y(v){let b=d,S=new At,g=new Z,x=0,I=v===!0?t:e,w=v===!0?1:-1;for(let A=1;A<=r;A++)m.push(0,f*w,0),p.push(0,w,0),u.push(.5,.5),d++;let T=d;for(let A=0;A<=r;A++){let C=A/r*l+o,B=Math.cos(C),G=Math.sin(C);g.x=I*G,g.y=f*w,g.z=I*B,m.push(g.x,g.y,g.z),p.push(0,w,0),S.x=B*.5+.5,S.y=G*.5*w+.5,u.push(S.x,S.y),d++}for(let A=0;A<r;A++){let F=b+A,C=T+A;v===!0?h.push(C,C+1,F):h.push(C+1,C,F),x+=3}c.addGroup(_,x,v===!0?1:2),_+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class i extends Pi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class i extends Ve{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new Z,v=new Z,b=new Z;for(let S=0;S<e.length;S+=3)u(e[S+0],y),u(e[S+1],v),u(e[S+2],b),l(y,v,b,M)}function l(M,y,v,b){let S=b+1,g=[];for(let x=0;x<=S;x++){g[x]=[];let I=M.clone().lerp(v,x/S),w=y.clone().lerp(v,x/S),T=S-x;for(let A=0;A<=T;A++)A===0&&x===S?g[x][A]=I:g[x][A]=I.clone().lerp(w,A/T)}for(let x=0;x<S;x++)for(let I=0;I<2*(S-x)-1;I++){let w=Math.floor(I/2);I%2===0?(p(g[x][w+1]),p(g[x+1][w]),p(g[x][w])):(p(g[x][w+1]),p(g[x+1][w+1]),p(g[x+1][w]))}}function c(M){let y=new Z;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(M),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let M=new Z;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];let v=f(M)/2/Math.PI+.5,b=_(M)/Math.PI+.5;a.push(v,1-b)}d(),m()}function m(){for(let M=0;M<a.length;M+=6){let y=a[M+0],v=a[M+2],b=a[M+4],S=Math.max(y,v,b),g=Math.min(y,v,b);S>.9&&g<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function p(M){s.push(M.x,M.y,M.z)}function u(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function d(){let M=new Z,y=new Z,v=new Z,b=new Z,S=new At,g=new At,x=new At;for(let I=0,w=0;I<s.length;I+=9,w+=6){M.set(s[I+0],s[I+1],s[I+2]),y.set(s[I+3],s[I+4],s[I+5]),v.set(s[I+6],s[I+7],s[I+8]),S.set(a[w+0],a[w+1]),g.set(a[w+2],a[w+3]),x.set(a[w+4],a[w+5]),b.copy(M).add(y).add(v).divideScalar(3);let T=f(b);E(S,w+0,M,T),E(g,w+2,y,T),E(x,w+4,v,T)}}function E(M,y,v,b){b<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=b/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],p=n[r+1]-h,u=(a-h)/p;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new At:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,r=[],s=[],a=[],o=new Z,l=new ke;for(let u=0;u<=t;u++){let d=u/t;r[u]=this.getTangentAt(d,new Z)}s[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),m=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Te(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Te(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],u*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends On{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*m+this.aX,c=p*m+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},po=class extends jr{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,m){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,u*=h,r(a,o,p,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Gh=new Z,Vh=new Z,rc=new Jc,sc=new Jc,ac=new Jc,mo=class extends On{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new Z){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Vh.subVectors(r[0],r[1]).add(r[0]),c=Vh);let m=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Gh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Gh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(m),u),E=Math.pow(m.distanceToSquared(p),u),f=Math.pow(p.distanceToSquared(h),u);E<1e-4&&(E=1),d<1e-4&&(d=E),f<1e-4&&(f=E),rc.initNonuniformCatmullRom(c.x,m.x,p.x,h.x,d,E,f),sc.initNonuniformCatmullRom(c.y,m.y,p.y,h.y,d,E,f),ac.initNonuniformCatmullRom(c.z,m.z,p.z,h.z,d,E,f)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,m.x,p.x,h.x,this.tension),sc.initCatmullRom(c.y,m.y,p.y,h.y,this.tension),ac.initCatmullRom(c.z,m.z,p.z,h.z,this.tension));return n.set(rc.calc(l),sc.calc(l),ac.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hh(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Hd(i,t){let e=1-i;return e*e*t}function Wd(i,t){return 2*(1-i)*i*t}function Xd(i,t){return i*i*t}function Is(i,t,e,n){return Hd(i,t)+Wd(i,e)+Xd(i,n)}function Yd(i,t){let e=1-i;return e*e*e*t}function Zd(i,t){let e=1-i;return 3*e*e*i*t}function Jd(i,t){return 3*(1-i)*i*i*t}function Kd(i,t){return i*i*i*t}function Ps(i,t,e,n,r){return Yd(i,t)+Zd(i,e)+Jd(i,n)+Kd(i,r)}var Xs=class extends On{constructor(t=new At,e=new At,n=new At,r=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new At){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,r.x,s.x,a.x,o.x),Ps(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends On{constructor(t=new Z,e=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Z){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ps(t,r.x,s.x,a.x,o.x),Ps(t,r.y,s.y,a.y,o.y),Ps(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ys=class extends On{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends On{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends On{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(t,r.x,s.x,a.x),Is(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends On{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(t,r.x,s.x,a.x),Is(t,r.y,s.y,a.y),Is(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],m=r[a>r.length-3?r.length-1:a+2];return n.set(Hh(o,l.x,c.x,h.x,m.x),Hh(o,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new At().fromArray(r))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:mo,CubicBezierCurve:Xs,CubicBezierCurve3:go,EllipseCurve:jr,LineCurve:Ys,LineCurve3:_o,QuadraticBezierCurve:Zs,QuadraticBezierCurve3:vo,SplineCurve:Js}),xo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new fc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Li=class extends xo{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ys(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Zs(this.currentPoint.clone(),new At(t,e),new At(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Xs(this.currentPoint.clone(),new At(t,e),new At(n,r),new At(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new jr(t,e,n,r,s,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class extends Li{constructor(t){super(t),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Li().fromJSON(r))}return this}};function $d(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Vu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=ep(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,m=l;for(let p=e;p<r;p+=e){let u=i[p],d=i[p+1];u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>m&&(m=d)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return Ks(s,a,e,o,l,c,0),a}function Vu(i,t,e,n,r){let s;if(r===fp(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Wh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Wh(a/n|0,i[a],i[a+1],s);return s&&Qr(s,s.next)&&(qs(s),s=s.next),s}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,r,s,a){if(!i)return;!a&&s&&ap(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?jd(i,n,r,s):qd(i)){t.push(l.i,i.i,c.i),qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qd(ur(i),t),Ks(i,t,e,n,r,s,2)):a===2&&tp(i,t,e,n,r,s):Ks(ur(i),t,e,n,r,s,1);break}}}function qd(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),m=Math.min(o,l,c),p=Math.max(r,s,a),u=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=m&&d.y<=u&&Ts(r,o,s,l,a,c,d.x,d.y)&&Ke(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function jd(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Ke(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,m=s.y,p=a.y,u=Math.min(o,l,c),d=Math.min(h,m,p),E=Math.max(o,l,c),f=Math.max(h,m,p),_=dc(u,d,t,e,n),M=dc(E,f,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=_&&v&&v.z<=M;){if(y.x>=u&&y.x<=E&&y.y>=d&&y.y<=f&&y!==r&&y!==a&&Ts(o,h,l,m,c,p,y.x,y.y)&&Ke(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=u&&v.x<=E&&v.y>=d&&v.y<=f&&v!==r&&v!==a&&Ts(o,h,l,m,c,p,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=_;){if(y.x>=u&&y.x<=E&&y.y>=d&&y.y<=f&&y!==r&&y!==a&&Ts(o,h,l,m,c,p,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=E&&v.y>=d&&v.y<=f&&v!==r&&v!==a&&Ts(o,h,l,m,c,p,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Qr(n,r)&&Wu(n,e,e.next,r)&&$s(n,r)&&$s(r,n)&&(t.push(n.i,e.i,r.i),qs(e),qs(e.next),e=i=r),e=e.next}while(e!==i);return ur(e)}function tp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cp(a,o)){let l=Xu(a,o);a=ur(a,a.next),l=ur(l,l.next),Ks(a,t,e,n,r,s,0),Ks(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function ep(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Vu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(lp(c))}r.sort(np);for(let s=0;s<r.length;s++)e=ip(r[s],e);return e}function np(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function ip(i,t){let e=rp(i,t);if(!e)return t;let n=Xu(e,i);return ur(n,n.next),ur(e,e.next)}function rp(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Hu(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);$s(e,i)&&(m<h||m===h&&(e.x>a.x||e.x===a.x&&sp(a,e)))&&(a=e,h=m)}e=e.next}while(e!==o);return a}function sp(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function ap(i,t,e,n){let r=i;do r.z===0&&(r.z=dc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,op(r)}function op(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function dc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hu(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Ts(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&Hu(i,t,e,n,r,s,a,o)}function cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hp(i,t)&&($s(i,t)&&$s(t,i)&&up(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Qr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function Wu(i,t,e,n){let r=Ya(Ke(i,t,e)),s=Ya(Ke(i,t,n)),a=Ya(Ke(e,n,i)),o=Ya(Ke(e,n,t));return!!(r!==s&&a!==o||r===0&&Xa(i,e,t)||s===0&&Xa(i,n,t)||a===0&&Xa(e,i,n)||o===0&&Xa(e,t,n))}function Xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function up(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xu(i,t){let e=pc(i.i,i.x,i.y),n=pc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Wh(i,t,e,n){let r=pc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var mc=class{static triangulate(t,e,n=2){return $d(t,e,n)}},fi=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Xh(t),Yh(n,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Yh(n,e[l]);let o=mc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Xh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends Ve{constructor(t=new Zn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:dp,y,v=!1,b,S,g,x;if(_){y=_.getSpacedPoints(h),v=!0,p=!1;let H=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(h,H),S=new Z,g=new Z,x=new Z}p||(f=0,u=0,d=0,E=0);let I=o.extractPoints(c),w=I.shape,T=I.holes;if(!fi.isClockWise(w)){w=w.reverse();for(let H=0,st=T.length;H<st;H++){let z=T[H];fi.isClockWise(z)&&(T[H]=z.reverse())}}function F(H){let z=10000000000000001e-36,Y=H[0];for(let nt=1;nt<=H.length;nt++){let yt=nt%H.length,xt=H[yt],Tt=xt.x-Y.x,Yt=xt.y-Y.y,$t=Tt*Tt+Yt*Yt,W=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(Y.x),Math.abs(Y.y)),ve=z*W*W;if($t<=ve){H.splice(yt,1),nt--;continue}Y=xt}}F(w),T.forEach(F);let C=T.length,B=w;for(let H=0;H<C;H++){let st=T[H];w=w.concat(st)}function G(H,st,z){return st||ge("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(st,z)}let N=w.length;function R(H,st,z){let Y,nt,yt,xt=H.x-st.x,Tt=H.y-st.y,Yt=z.x-H.x,$t=z.y-H.y,W=xt*xt+Tt*Tt,ve=xt*$t-Tt*Yt;if(Math.abs(ve)>Number.EPSILON){let Dt=Math.sqrt(W),se=Math.sqrt(Yt*Yt+$t*$t),Ut=st.x-Tt/Dt,Fe=st.y+xt/Dt,ie=z.x-$t/se,de=z.y+Yt/se,k=((ie-Ut)*$t-(de-Fe)*Yt)/(xt*$t-Tt*Yt);Y=Ut+xt*k-H.x,nt=Fe+Tt*k-H.y;let P=Y*Y+nt*nt;if(P<=2)return new At(Y,nt);yt=Math.sqrt(P/2)}else{let Dt=!1;xt>Number.EPSILON?Yt>Number.EPSILON&&(Dt=!0):xt<-Number.EPSILON?Yt<-Number.EPSILON&&(Dt=!0):Math.sign(Tt)===Math.sign($t)&&(Dt=!0),Dt?(Y=-Tt,nt=xt,yt=Math.sqrt(W)):(Y=xt,nt=Tt,yt=Math.sqrt(W/2))}return new At(Y/yt,nt/yt)}let O=[];for(let H=0,st=B.length,z=st-1,Y=H+1;H<st;H++,z++,Y++)z===st&&(z=0),Y===st&&(Y=0),O[H]=R(B[H],B[z],B[Y]);let $=[],q,ot=O.concat();for(let H=0,st=C;H<st;H++){let z=T[H];q=[];for(let Y=0,nt=z.length,yt=nt-1,xt=Y+1;Y<nt;Y++,yt++,xt++)yt===nt&&(yt=0),xt===nt&&(xt=0),q[Y]=R(z[Y],z[yt],z[xt]);$.push(q),ot=ot.concat(q)}let ut;if(f===0)ut=fi.triangulateShape(B,T);else{let H=[],st=[];for(let z=0;z<f;z++){let Y=z/f,nt=u*Math.cos(Y*Math.PI/2),yt=d*Math.sin(Y*Math.PI/2)+E;for(let xt=0,Tt=B.length;xt<Tt;xt++){let Yt=G(B[xt],O[xt],yt);pt(Yt.x,Yt.y,-nt),Y===0&&H.push(Yt)}for(let xt=0,Tt=C;xt<Tt;xt++){let Yt=T[xt];q=$[xt];let $t=[];for(let W=0,ve=Yt.length;W<ve;W++){let Dt=G(Yt[W],q[W],yt);pt(Dt.x,Dt.y,-nt),Y===0&&$t.push(Dt)}Y===0&&st.push($t)}}ut=fi.triangulateShape(H,st)}let J=ut.length,U=d+E;for(let H=0;H<N;H++){let st=p?G(w[H],ot[H],U):w[H];v?(g.copy(b.normals[0]).multiplyScalar(st.x),S.copy(b.binormals[0]).multiplyScalar(st.y),x.copy(y[0]).add(g).add(S),pt(x.x,x.y,x.z)):pt(st.x,st.y,0)}for(let H=1;H<=h;H++)for(let st=0;st<N;st++){let z=p?G(w[st],ot[st],U):w[st];v?(g.copy(b.normals[H]).multiplyScalar(z.x),S.copy(b.binormals[H]).multiplyScalar(z.y),x.copy(y[H]).add(g).add(S),pt(x.x,x.y,x.z)):pt(z.x,z.y,m/h*H)}for(let H=f-1;H>=0;H--){let st=H/f,z=u*Math.cos(st*Math.PI/2),Y=d*Math.sin(st*Math.PI/2)+E;for(let nt=0,yt=B.length;nt<yt;nt++){let xt=G(B[nt],O[nt],Y);pt(xt.x,xt.y,m+z)}for(let nt=0,yt=T.length;nt<yt;nt++){let xt=T[nt];q=$[nt];for(let Tt=0,Yt=xt.length;Tt<Yt;Tt++){let $t=G(xt[Tt],q[Tt],Y);v?pt($t.x,$t.y+y[h-1].y,y[h-1].x+z):pt($t.x,$t.y,m+z)}}}K(),j();function K(){let H=r.length/3;if(p){let st=0,z=N*st;for(let Y=0;Y<J;Y++){let nt=ut[Y];Lt(nt[2]+z,nt[1]+z,nt[0]+z)}st=h+f*2,z=N*st;for(let Y=0;Y<J;Y++){let nt=ut[Y];Lt(nt[0]+z,nt[1]+z,nt[2]+z)}}else{for(let st=0;st<J;st++){let z=ut[st];Lt(z[2],z[1],z[0])}for(let st=0;st<J;st++){let z=ut[st];Lt(z[0]+N*h,z[1]+N*h,z[2]+N*h)}}n.addGroup(H,r.length/3-H,0)}function j(){let H=r.length/3,st=0;at(B,st),st+=B.length;for(let z=0,Y=T.length;z<Y;z++){let nt=T[z];at(nt,st),st+=nt.length}n.addGroup(H,r.length/3-H,1)}function at(H,st){let z=H.length;for(;--z>=0;){let Y=z,nt=z-1;nt<0&&(nt=H.length-1);for(let yt=0,xt=h+f*2;yt<xt;yt++){let Tt=N*yt,Yt=N*(yt+1),$t=st+Y+Tt,W=st+nt+Tt,ve=st+nt+Yt,Dt=st+Y+Yt;Et($t,W,ve,Dt)}}}function pt(H,st,z){l.push(H),l.push(st),l.push(z)}function Lt(H,st,z){jt(H),jt(st),jt(z);let Y=r.length/3,nt=M.generateTopUV(n,r,Y-3,Y-2,Y-1);rt(nt[0]),rt(nt[1]),rt(nt[2])}function Et(H,st,z,Y){jt(H),jt(st),jt(Y),jt(st),jt(z),jt(Y);let nt=r.length/3,yt=M.generateSideWallUV(n,r,nt-6,nt-3,nt-2,nt-1);rt(yt[0]),rt(yt[1]),rt(yt[3]),rt(yt[1]),rt(yt[2]),rt(yt[3])}function jt(H){r.push(l[H*3+0]),r.push(l[H*3+1]),r.push(l[H*3+2])}function rt(H){s.push(H.x),s.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new fc[r.type]().fromJSON(r)),new i(n,t.options)}},dp={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new At(s,a),new At(o,l),new At(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],m=t[n*3+2],p=t[r*3],u=t[r*3+1],d=t[r*3+2],E=t[s*3],f=t[s*3+1],_=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new At(a,1-l),new At(c,1-m),new At(p,1-d),new At(E,1-_)]:[new At(o,1-l),new At(h,1-m),new At(u,1-d),new At(f,1-_)]}};function pp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ta=class i extends Ve{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Te(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,m=new Z,p=new At,u=new Z,d=new Z,E=new Z,f=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:f=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,u.x=_*1,u.y=-f,u.z=_*0,E.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:f=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,u.x=_*1,u.y=-f,u.z=_*0,d.copy(u),u.x+=E.x,u.y+=E.y,u.z+=E.z,u.normalize(),l.push(u.x,u.y,u.z),E.copy(d)}for(let M=0;M<=e;M++){let y=n+M*h*r,v=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*v,m.y=t[S].y,m.z=t[S].x*b,a.push(m.x,m.y,m.z),p.x=M/e,p.y=S/(t.length-1),o.push(p.x,p.y);let g=l[3*S+0]*v,x=l[3*S+1],I=l[3*S+0]*b;c.push(g,x,I)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let v=y+M*t.length,b=v,S=v+t.length,g=v+t.length+1,x=v+1;s.push(b,S,x),s.push(g,x,S)}this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gn=class i extends Ve{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,m=t/o,p=e/l,u=[],d=[],E=[],f=[];for(let _=0;_<h;_++){let M=_*p-a;for(let y=0;y<c;y++){let v=y*m-s;d.push(v,-M,0),E.push(0,0,1),f.push(y/o),f.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<o;M++){let y=M+c*_,v=M+c*(_+1),b=M+1+c*(_+1),S=M+1+c*_;u.push(y,v,S),u.push(v,b,S)}this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(E,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zi=class i extends Ve{constructor(t=new Zn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(s,3)),this.setAttribute("uv",new he(a,2));function c(h){let m=r.length/3,p=h.extractPoints(e),u=p.shape,d=p.holes;fi.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,_=d.length;f<_;f++){let M=d[f];fi.isClockWise(M)===!0&&(d[f]=M.reverse())}let E=fi.triangulateShape(u,d);for(let f=0,_=d.length;f<_;f++){let M=d[f];u=u.concat(M)}for(let f=0,_=u.length;f<_;f++){let M=u[f];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let f=0,_=E.length;f<_;f++){let M=E[f],y=M[0]+m,v=M[1]+m,b=M[2]+m;n.push(y,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mp(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function mp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Zh(r))r.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Zh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let r in n)t[r]=n[r]}return t}function Zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var Yu={clone:xr,merge:Sn},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(r.value);break;case"v2":this.uniforms[n].value=new At().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yo=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ea=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends Ki{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:s=t,o=2*e-n;break;case uc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case uc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(r-e),E=d*d,f=E*d,_=-p*f+2*p*E-p*d,M=(1+p)*f+(-1.5-2*p)*E+(-.5+p)*d+1,y=(-1-u)*f+(1.5+u)*E+.5*d,v=u*f-u*E;for(let b=0;b!==o;++b)s[b]=_*a[h+b]+M*a[c+b]+y*a[l+b]+v*a[m+b];return s}},Eo=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),m=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*m+a[l+p]*h;return s}},wo=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends Ki{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let d=(n-e)/(r-e),E=1-d;for(let f=0;f!==o;++f)s[f]=a[c+f]*E+a[l+f]*d;return s}let p=o*2,u=t-1;for(let d=0;d!==o;++d){let E=a[c+d],f=a[l+d],_=u*p+d*2,M=m[_],y=m[_+1],v=t*p+d*2,b=h[v],S=h[v+1],g=yp(n,e,M,b,r);s[d]=Zu(g,E,y,S,f)}return s}};function Zu(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function xp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function yp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=Zu(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=xp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Bn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zr(e,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zr(t.times,Array),values:zr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Za(t.settings)&&(n.settings={inTangents:zr(t.settings.inTangents,Array),outTangents:zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Za(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Za(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ge("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&ld(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$a,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let m=o*n,p=m-n,u=m+n;for(let d=0;d!==n;++d){let E=e[m+d];if(E!==e[p+d]||E!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[m+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Za(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ao;var $i=class extends Bn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ls;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Ao.prototype.ValueTypeName="color";var Ro=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Ro.prototype.ValueTypeName="number";var Co=class extends Ki{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(s,0,a,c-o,a,c,l);return s}},na=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Bn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ls;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Bn{constructor(t,e,n,r){super(t,e,n,r)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let u=c[m],d=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new Po,Lo=class{constructor(t){this.manager=t!==void 0?t:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},oc=new ke,$h=new Z,qh=new Z,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new Z,Ka=new Nn,ui=new Z,sa=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ja,Ka,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new Z,jh=new At,Qh=new At,Mn=class extends sa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Qh),e.subVectors(Qh,jh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gc=class extends ra{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},aa=class extends ts{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},oa=class extends sa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_c=class extends ra{constructor(){super(new oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new _c}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kr=-90,Gr=1,ns=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(kr,Gr,t,e);r.layers=this.layers,this.add(r);let s=new Mn(kr,Gr,t,e);s.layers=this.layers,this.add(s);let a=new Mn(kr,Gr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(kr,Gr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(kr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(kr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Do=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",Mp=new RegExp("["+$c+"]","g"),qc="[^"+$c+"]",Sp="[^"+$c.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",qc),Ep=/(WCOD+)?/.source.replace("WCOD",Sp),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Ap=new RegExp("^"+bp+Ep+wp+Tp+"$"),Rp=["material","materials","bones","map"],vc=class{constructor(t,e,n){let r=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=vc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var tu=new ke,fr=class{constructor(t,e,n=0,r=1/0){this.ray=new Ci(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(eu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)xc(t[r],this,n,e);return n.sort(eu),n}};function eu(i,t){return i.distance-t.distance}function xc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)xc(s[a],t,e,!0)}}var is=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var la=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function jc(i,t,e,n){let r=Cp(n);switch(e){case Bc:return i*t;case Go:return i*t/r.components*r.byteLength;case Vo:return i*t/r.components*r.byteLength;case Qi:return i*t*2/r.components*r.byteLength;case Ho:return i*t*2/r.components*r.byteLength;case zc:return i*t*3/r.components*r.byteLength;case li:return i*t*4/r.components*r.byteLength;case Wo:return i*t*4/r.components*r.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case $o:case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case ma:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case Rn:case Nc:return{byteLength:1,components:1};case os:case Uc:case oi:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case ai:case Bo:case Kn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _f(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,m=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((u,d)=>u.start-d.start);let p=0;for(let u=1;u<m.length;u++){let d=m[p],E=m[u];E.start<=d.start+d.count+1?d.count=Math.max(d.count,E.start+E.count-d.start):(++p,m[p]=E)}m.length=p+1;for(let u=0,d=m.length;u<d;u++){let E=m[u];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,Yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform float backgroundBlurriness;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:kp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:$p,bumpmap_pars_fragment:qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:rm,color_vertex:sm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:Sm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Em,lights_lambert_fragment:wm,lights_lambert_pars_fragment:Tm,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Km,morphcolor_vertex:$m,morphnormal_vertex:qm,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:r0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:x0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:S0,skinning_pars_vertex:b0,skinning_vertex:E0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:N0,worldpos_vertex:U0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:k0,cube_frag:G0,depth_vert:V0,depth_frag:H0,distance_vert:W0,distance_frag:X0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:J0,linedashed_frag:K0,meshbasic_vert:$0,meshbasic_frag:q0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:rg,meshphong_frag:sg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},qt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},_i={basic:{uniforms:Sn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Sn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Sn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Sn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Sn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Sn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Sn([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Sn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Sn([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Sn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Sn([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Sn([qt.common,qt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Sn([qt.lights,qt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};_i.physical={uniforms:Sn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Ml={r:0,b:0,g:0},gg=new ke,vf=new _e;vf.set(-1,0,0,0,1,0,0,0,1);function _g(i,t,e,n,r,s){let a=new oe(0),o=r===!0?0:1,l,c,h=null,m=0,p=null;function u(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let v=M.backgroundBlurriness>0;y=t.get(y,v)}return y}function d(M){let y=!1,v=u(M);v===null?f(a,o):v&&v.isColor&&(f(v,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(M,y){let v=u(y);v&&v.isCubeTexture?(c===void 0&&(c=new xe(new fn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:xr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vf),c.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Be,(h!==v||m!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xe(new gn(2,2),new pi({name:"BackgroundMaterial",uniforms:xr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,y){M.getRGB(Ml,Kc(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,y,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:d,addToRenderList:E,dispose:_}}function vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(T,A,F,C,B){let G=!1,N=m(T,C,F,A);s!==N&&(s=N,c(s.object)),G=u(T,C,F,B),G&&d(T,C,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(T,A,F,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function m(T,A,F,C){let B=C.wireframe===!0,G=n[A.id];G===void 0&&(G={},n[A.id]=G);let N=T.isInstancedMesh===!0?T.id:0,R=G[N];R===void 0&&(R={},G[N]=R);let O=R[F.id];O===void 0&&(O={},R[F.id]=O);let $=O[B];return $===void 0&&($=p(l()),O[B]=$),$}function p(T){let A=[],F=[],C=[];for(let B=0;B<e;B++)A[B]=0,F[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:C,object:T,attributes:{},index:null}}function u(T,A,F,C){let B=s.attributes,G=A.attributes,N=0,R=F.getAttributes();for(let O in R)if(R[O].location>=0){let q=B[O],ot=G[O];if(ot===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),q===void 0||q.attribute!==ot||ot&&q.data!==ot.data)return!0;N++}return s.attributesNum!==N||s.index!==C}function d(T,A,F,C){let B={},G=A.attributes,N=0,R=F.getAttributes();for(let O in R)if(R[O].location>=0){let q=G[O];q===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(q=T.instanceColor));let ot={};ot.attribute=q,q&&q.data&&(ot.data=q.data),B[O]=ot,N++}s.attributes=B,s.attributesNum=N,s.index=C}function E(){let T=s.newAttributes;for(let A=0,F=T.length;A<F;A++)T[A]=0}function f(T){_(T,0)}function _(T,A){let F=s.newAttributes,C=s.enabledAttributes,B=s.attributeDivisors;F[T]=1,C[T]===0&&(i.enableVertexAttribArray(T),C[T]=1),B[T]!==A&&(i.vertexAttribDivisor(T,A),B[T]=A)}function M(){let T=s.newAttributes,A=s.enabledAttributes;for(let F=0,C=A.length;F<C;F++)A[F]!==T[F]&&(i.disableVertexAttribArray(F),A[F]=0)}function y(T,A,F,C,B,G,N){N===!0?i.vertexAttribIPointer(T,A,F,B,G):i.vertexAttribPointer(T,A,F,C,B,G)}function v(T,A,F,C){E();let B=C.attributes,G=F.getAttributes(),N=A.defaultAttributeValues;for(let R in G){let O=G[R];if(O.location>=0){let $=B[R];if($===void 0&&(R==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),R==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){let q=$.normalized,ot=$.itemSize,ut=t.get($);if(ut===void 0)continue;let J=ut.buffer,U=ut.type,K=ut.bytesPerElement,j=U===i.INT||U===i.UNSIGNED_INT||$.gpuType===Bo;if($.isInterleavedBufferAttribute){let at=$.data,pt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Lt=$.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Et=0;Et<O.locationSize;Et++)_(O.location+Et,at.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Et=0;Et<O.locationSize;Et++)f(O.location+Et);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Et=0;Et<O.locationSize;Et++)y(O.location+Et,ot/O.locationSize,U,q,pt*K,(Lt+ot/O.locationSize*Et)*K,j)}else{if($.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)_(O.location+at,$.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let at=0;at<O.locationSize;at++)f(O.location+at);i.bindBuffer(i.ARRAY_BUFFER,J);for(let at=0;at<O.locationSize;at++)y(O.location+at,ot/O.locationSize,U,q,ot*K,ot/O.locationSize*at*K,j)}}else if(N!==void 0){let q=N[R];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}M()}function b(){I();for(let T in n){let A=n[T];for(let F in A){let C=A[F];for(let B in C){let G=C[B];for(let N in G)h(G[N].object),delete G[N];delete C[B]}}delete n[T]}}function S(T){if(n[T.id]===void 0)return;let A=n[T.id];for(let F in A){let C=A[F];for(let B in C){let G=C[B];for(let N in G)h(G[N].object),delete G[N];delete C[B]}}delete n[T.id]}function g(T){for(let A in n){let F=n[A];for(let C in F){let B=F[C];if(B[T.id]===void 0)continue;let G=B[T.id];for(let N in G)h(G[N].object),delete G[N];delete B[T.id]}}}function x(T){for(let A in n){let F=n[A],C=T.isInstancedMesh===!0?T.id:0,B=F[C];if(B!==void 0){for(let G in B){let N=B[G];for(let R in N)h(N[R].object),delete N[R];delete B[G]}delete F[C],Object.keys(F).length===0&&delete n[A]}}}function I(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:E,enableAttribute:f,disableUnusedAttributes:M}}function xg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==li&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let x=g===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==Kn&&!x&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:d,maxTextureSize:E,maxCubemapSize:f,maxAttributes:_,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:b,samples:S}}function Mg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new En,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let u=m.length!==0||p||n!==0||r;return r=p,n=m.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,p){e=h(m,p,0)},this.setState=function(m,p,u){let d=m.clippingPlanes,E=m.clipIntersection,f=m.clipShadows,_=i.get(m);if(!r||d===null||d.length===0||s&&!f)s?h(null):c();else{let M=s?0:n,y=M*4,v=_.clippingState||null;l.value=v,v=h(d,p,y,u);for(let b=0;b!==y;++b)v[b]=e[b];_.clippingState=v,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,p,u,d){let E=m!==null?m.length:0,f=null;if(E!==0){if(f=l.value,d!==!0||f===null){let _=u+E*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<_)&&(f=new Float32Array(_));for(let y=0,v=u;y!==E;++y,v+=4)a.copy(m[y]).applyMatrix4(M,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,f}}var ya=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Gs(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:pr});s.uniforms.tEquirect.value=e;let a=new xe(r,s),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=wn),new ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Ku=256,Sg=3,bg=20,xf=256,yf=16,Eg=3,wg=new Z,Tg=new oe,cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ns(1,10,null),this._boxMesh=new xe(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=wg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,E=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(t.background=l.getClearColor(Tg));let f=new ns(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=E,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,Yc(t))}_fromTexture(t,e){t.mapping===gr||t.mapping===as?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$u(t,!1,!1),n=Math.log2(t)-Sg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$u(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gr||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/yf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Eg)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function $u(i,t,e){return new ya(i,{minFilter:Di,generateMipmaps:t,type:oi,colorSpace:Ds,depthBuffer:e})}function Ma(i,t,e){return new pi({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:_n,blending:pr,depthTest:!1,depthWrite:!1})}function Ag(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xf}u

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
	`)}function Rg(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function Cg(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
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
	`)}function qu(){return Ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(){return Ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,u=!1){return p==null?null:u?a(p):s(p)}function s(p){if(p&&p.isTexture){let u=p.mapping;if(u===Uo||u===Fo)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let E=new ya(d.height);return E.fromEquirectangularTexture(i,p),t.set(p,E),p.addEventListener("dispose",c),o(E.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===Uo||u===Fo,E=u===gr||u===as;if(d||E){let f=e.get(p),_=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new cs(i)),f=d?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let M=p.image;return d&&M&&M.height>0||E&&M&&l(M)?(n===null&&(n=new cs(i)),f=d?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,u){return u===Uo?p.mapping=gr:u===Fo&&(p.mapping=as),p}function l(p){let u=0,d=6;for(let E=0;E<d;E++)p[E]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&As("WebGLRenderer: "+n+" extension not supported."),r}}}function Lg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let E=s.get(d);E&&(t.remove(E),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,E){return r[E.id]!==void 0||(E.addEventListener("dispose",o),r[E.id]=new WeakRef(E),a.register(E,E.id,E),e.memory.geometries++),E}function h(d){let E=d.attributes;for(let f in E)t.update(E[f],i.ARRAY_BUFFER)}function m(d){let E=d.index,f=d.attributes.position,_=0;if(f===void 0)return;let M=E!==null?E.array.length:f.array.length/3-1,y=f.count>=65535?zs:Bs,v=new y(Math.ceil(M/3)*6,1),b=v.array;if(E!==null){let g=E.array;_=E.version;for(let x=0,I=0;x<M;x+=3){let w=g[x+0],T=g[x+1],A=g[x+2];b[I++]=w,b[I++]=T,b[I++]=T,b[I++]=A,b[I++]=A,b[I++]=w}}else{_=f.version;for(let g=0,x=0;g<M;g+=3){let I=g+0,w=g+1,T=g+2;b[x++]=I,b[x++]=w,b[x++]=w,b[x++]=T,b[x++]=T,b[x++]=I}}v.version=_;let S=s.get(d);S&&t.remove(S),s.set(d,v)}function p(d){let E=s.get(d);if(E){let f=d.index;f!==null&&E.version<f.version&&m(d)}else m(d);return s.get(d)}function u(){for(let d in r){let E=r[d].deref();E!==void 0&&l(E)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function Dg(i,t,e){let n;function r(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,p){i.drawElements(n,p,s,m*a),e.update(p,n,1)}function c(m,p,u){u!==0&&(i.drawElementsInstanced(n,p,s,m*a,u),e.update(p,n,u))}function h(m,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,m,0,u);let E=0;for(let f=0;f<u;f++)E+=p[f];e.update(E,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Ug(i,t,e){let n=new WeakMap,r=new Ye;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;u===!0&&(y=1),d===!0&&(y=2),E===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*m),g=new Fs(S,v,b,m);g.type=Kn,g.needsUpdate=!0;let x=y*4;for(let w=0;w<m;w++){let T=f[w],A=_[w],F=M[w],C=v*b*4*w;for(let B=0;B<T.count;B++){let G=B*x;u===!0&&(r.fromBufferAttribute(T,B),S[C+G+0]=r.x,S[C+G+1]=r.y,S[C+G+2]=r.z,S[C+G+3]=0),d===!0&&(r.fromBufferAttribute(A,B),S[C+G+4]=r.x,S[C+G+5]=r.y,S[C+G+6]=r.z,S[C+G+7]=0),E===!0&&(r.fromBufferAttribute(F,B),S[C+G+8]=r.x,S[C+G+9]=r.y,S[C+G+10]=r.z,S[C+G+11]=F.itemSize===4?r.w:1)}}p={count:m,texture:g,size:new At(v,b)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let E=0;E<c.length;E++)u+=c[E];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Fg(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,m=c.geometry,p=t.get(c,m);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return p}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Og={[Ac]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Bg(i,t,e,n,r,s){let a=new Un(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let m=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new xe(h,m),u=new oa(-1,1,1,-1,0,1),d=null,E=null,f=!1,_,M=null,y=[],v=!1;this.setSize=function(b,S){a.setSize(b,S),o!==null&&o.setSize(b,S),l!==null&&l.setSize(b,S);for(let g=0;g<y.length;g++){let x=y[g];x.setSize&&x.setSize(b,S)}},this.setEffects=function(b){y=b,v=y.length>0&&y[0].isRenderPass===!0;let S=a.width,g=a.height;y.length>0&&o===null&&(o=new Un(S,g,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(S,g,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&y.some(I=>I.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Ii(S,g),s===!0&&(c.format=Ni,c.type=_r)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let I=0;I<y.length;I++){let w=y[I];w.setSize&&w.setSize(S,g),x&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,S){if(f||b.toneMapping===mi&&y.length===0)return!1;if(M=S,S!==null){let g=S.width,x=S.height;(a.width!==g||a.height!==x)&&this.setSize(g,x)}return v===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=mi,!0},this.hasRenderPass=function(){return v},this.end=function(b,S){b.toneMapping=_,f=!0;let g=a,x=o;for(let I=0;I<y.length;I++){let w=y[I];w.enabled!==!1&&(w.render(b,x,g,S),w.needsSwap!==!1&&(g=x,x=x===o?l:o))}if(d!==b.outputColorSpace||E!==b.toneMapping){d=b.outputColorSpace,E=b.toneMapping,m.defines={},Pe.getTransfer(d)===Be&&(m.defines.SRGB_TRANSFER="");let I=Og[E];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(M),b.render(p,u),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var Mf=new Tn,Sf=new Ii(1,1),bf=new Hs(1),Ef=new Fs,wf=new co,Tf=new Gs,Qu=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),rf=new Float32Array(4);function hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Qu[r];if(s===void 0&&(s=new Float32Array(r),Qu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),on(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),on(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;ef.set(n),i.uniformMatrix4fv(this.addr,!1,ef),on(e,n)}}function Yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function wl(i){return i.version===0&&(i.compareFunction=Vc,i.needsUpdate=!0),i}function t1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=wl(Sf):s=Mf,e.setTexture2D(t||s,r)}function e1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||wf,r)}function n1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=wl(bf):s=Tf,e.setTextureCube(t||s,r)}function i1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ef,r)}function r1(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return $g;case 36294:return qg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function s1(i,t){i.uniform1fv(this.addr,t)}function a1(i,t){let e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function o1(i,t){let e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function l1(i,t){let e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function c1(i,t){let e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h1(i,t){let e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function d1(i,t){i.uniform2iv(this.addr,t)}function p1(i,t){i.uniform3iv(this.addr,t)}function m1(i,t){i.uniform4iv(this.addr,t)}function g1(i,t){i.uniform1uiv(this.addr,t)}function _1(i,t){i.uniform2uiv(this.addr,t)}function v1(i,t){i.uniform3uiv(this.addr,t)}function x1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,r=t.length,s=El(e,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=wl(Sf):a=Mf;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function M1(i,t,e){let n=this.cache,r=t.length,s=El(e,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||wf,s[a])}function S1(i,t,e){let n=this.cache,r=t.length,s=El(e,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wl(bf):a=Tf;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function b1(i,t,e){let n=this.cache,r=t.length,s=El(e,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Ef,s[a])}function E1(i){switch(i){case 5126:return s1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r1(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function sf(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,r=n.length;for(Qc.lastIndex=0;;){let s=Qc.exec(n),a=Qc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){sf(e,c===void 0?new eh(o,i,t):new nh(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new ih(o),sf(e,m)),e=m}}}var ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function af(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T1=37297,A1=0;function R1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var of=new _e;function C1(i){Pe._getMatrix(of,Pe.workingColorSpace,i);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Ns:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+R1(i.getShaderSource(t),o)}else return s}function I1(i,t){let e=C1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P1={[Ac]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[ca]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function L1(i,t){let e=P1[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new Z;function D1(){Pe.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function U1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xa(i){return i!==""}function cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(O1,B1)}function B1(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(z1,k1)}function k1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var G1={[dr]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function V1(i){return G1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[as]:"ENVMAP_MODE_REFRACTION"};function W1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X1={[No]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function Y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X1[i.combine]||"ENVMAP_BLENDING_NONE"}function Z1(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W1(e),m=Y1(e),p=N1(e),u=U1(s),d=r.createProgram(),E,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),E.length>0&&(E+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),f.length>0&&(f+=`
`)):(E=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),f=[ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==mi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),a=rh(a),a=cf(a,e),a=hf(a,e),o=rh(o),o=cf(o,e),o=hf(o,e),a=uf(a),o=uf(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,E=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,f=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+E+a,y=_+f+o,v=af(r,r.VERTEX_SHADER,M),b=af(r,r.FRAGMENT_SHADER,y);r.attachShader(d,v),r.attachShader(d,b),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function S(w){if(i.debug.checkShaderErrors){let T=r.getProgramInfoLog(d)||"",A=r.getShaderInfoLog(v)||"",F=r.getShaderInfoLog(b)||"",C=T.trim(),B=A.trim(),G=F.trim(),N=!0,R=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,v,b);else{let O=lf(r,v,"vertex"),$=lf(r,b,"fragment");ge("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+C+`
`+O+`
`+$)}else C!==""?pe("WebGLProgram: Program Info Log:",C):(B===""||G==="")&&(R=!1);R&&(w.diagnostics={runnable:N,programLog:C,vertexShader:{log:B,prefix:E},fragmentShader:{log:G,prefix:f}})}r.deleteShader(v),r.deleteShader(b),g=new ls(r,d),x=F1(r,d)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(d,T1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=b,this}var J1=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=J1++,this.code=t,this.usedTimes=0}};function K1(i){return i===Qi||i===ma||i===ga}function $1(i,t,e,n,r,s){let a=new Kr,o=new sh,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,x,I,w,T,A){let F=w.fog,C=T.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||B,G),R=p[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&pe("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=$!==void 0?$.length:0,ot=0;C.morphAttributes.position!==void 0&&(ot=1),C.morphAttributes.normal!==void 0&&(ot=2),C.morphAttributes.color!==void 0&&(ot=3);let ut,J,U,K;if(R){let Zt=_i[R];ut=Zt.vertexShader,J=Zt.fragmentShader}else{ut=g.vertexShader,J=g.fragmentShader;let Zt=o.getVertexShaderStage(g),Ne=o.getFragmentShaderStage(g);o.update(g,Zt,Ne),U=Zt.id,K=Ne.id}let j=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),pt=T.isInstancedMesh===!0,Lt=T.isBatchedMesh===!0,Et=!!g.map,jt=!!g.matcap,rt=!!N,H=rt&&N.isPMREMTexture===!0,st=!!g.aoMap,z=!!g.lightMap,Y=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,yt=!!g.displacementMap,xt=!!g.emissiveMap,Tt=!!g.metalnessMap,Yt=!!g.roughnessMap,$t=g.anisotropy>0,W=g.clearcoat>0,ve=g.diffuseRoughness>0,Dt=g.dispersion>0,se=g.retroreflectivity>0,Ut=g.iridescence>0,Fe=g.sheen>0,ie=g.transmission>0,de=$t&&!!g.anisotropyMap,k=W&&!!g.clearcoatMap,P=W&&!!g.clearcoatNormalMap,ct=W&&!!g.clearcoatRoughnessMap,Ct=ve&&!!g.diffuseRoughnessMap,bt=Ut&&!!g.iridescenceMap,Bt=Ut&&!!g.iridescenceThicknessMap,Ht=Fe&&!!g.sheenColorMap,vt=Fe&&!!g.sheenRoughnessMap,Mt=!!g.specularMap,zt=!!g.specularColorMap,X=!!g.specularIntensityMap,St=ie&&!!g.transmissionMap,_t=ie&&!!g.thicknessMap,Gt=!!g.gradientMap,Ft=!!g.alphaMap,kt=g.alphaTest>0,ae=!!g.alphaHash,Me=!!g.extensions,Rt=mi;g.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let re=H?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ye={shaderID:R,shaderType:g.type,shaderName:g.name,vertexShader:ut,fragmentShader:J,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:Lt,batchingColor:Lt&&T._colorsTexture!==null,instancing:pt,instancingColor:pt&&T.instanceColor!==null,instancingMorph:pt&&T.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Et,matcap:jt,envMap:rt,envMapMode:rt&&N.mapping,envMapPMREM:H,envMapMaxLod:H?re.length-1:null,envMapSize:H?re[0].width:null,aoMap:st,lightMap:z,bumpMap:Y,normalMap:nt,displacementMap:yt,emissiveMap:xt,normalMapObjectSpace:nt&&g.normalMapType===Au,normalMapTangentSpace:nt&&g.normalMapType===_a,packedNormalMap:nt&&g.normalMapType===_a&&K1(g.normalMap.format),metalnessMap:Tt,roughnessMap:Yt,anisotropy:$t,anisotropyMap:de,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:P,clearcoatRoughnessMap:ct,diffuseRoughness:ve,diffuseRoughnessMap:Ct,dispersion:Dt,retroreflection:se,iridescence:Ut,iridescenceMap:bt,iridescenceThicknessMap:Bt,sheen:Fe,sheenColorMap:Ht,sheenRoughnessMap:vt,specularMap:Mt,specularColorMap:zt,specularIntensityMap:X,transmission:ie,transmissionMap:St,thicknessMap:_t,gradientMap:Gt,opaque:g.transparent===!1&&g.blending===ss&&g.alphaToCoverage===!1,alphaMap:Ft,alphaTest:kt,alphaHash:ae,combine:g.combine,mapUv:Et&&u(g.map.channel),aoMapUv:st&&u(g.aoMap.channel),lightMapUv:z&&u(g.lightMap.channel),bumpMapUv:Y&&u(g.bumpMap.channel),normalMapUv:nt&&u(g.normalMap.channel),displacementMapUv:yt&&u(g.displacementMap.channel),emissiveMapUv:xt&&u(g.emissiveMap.channel),metalnessMapUv:Tt&&u(g.metalnessMap.channel),roughnessMapUv:Yt&&u(g.roughnessMap.channel),anisotropyMapUv:de&&u(g.anisotropyMap.channel),clearcoatMapUv:k&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:vt&&u(g.sheenRoughnessMap.channel),specularMapUv:Mt&&u(g.specularMap.channel),specularColorMapUv:zt&&u(g.specularColorMap.channel),specularIntensityMapUv:X&&u(g.specularIntensityMap.channel),transmissionMapUv:St&&u(g.transmissionMap.channel),thicknessMapUv:_t&&u(g.thicknessMap.channel),alphaMapUv:Ft&&u(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(nt||$t),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(Et||Ft),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:at,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ot,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:A.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Et&&g.map.isVideoTexture===!0&&Pe.getTransfer(g.map.colorSpace)===Be,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(g.emissiveMap.colorSpace)===Be,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===fe,flipSided:g.side===_n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Me&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&g.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function E(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)x.push(I),x.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(f(x,g),_(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function f(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function _(g,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let x=p[g.type],I;if(x){let w=_i[x];I=Yu.clone(w.uniforms)}else I=g.uniforms;return I}function y(g,x){let I=h.get(x);return I!==void 0?++I.usedTimes:(I=new Z1(i,x,g,r),c.push(I),h.set(x,I)),I}function v(g){if(--g.usedTimes===0){let x=c.indexOf(g);c[x]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function S(){o.dispose()}return{getParameters:d,getProgramCacheKey:E,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:S}}function q1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function j1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,E,f,_){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:E,renderOrder:p.renderOrder,z:f,group:_},i[t]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=d,M.materialVariant=a(p),M.groupOrder=E,M.renderOrder=p.renderOrder,M.z=f,M.group=_),t++,M}function l(p,u,d,E,f,_,M){M.reversedDepth===!0&&(f=-f);let y=o(p,u,d,E,f,_);d.transmission>0?n.push(y):d.transparent===!0?r.push(y):e.push(y)}function c(p,u,d,E,f,_){let M=o(p,u,d,E,f,_);d.transmission>0?n.unshift(M):d.transparent===!0?r.unshift(M):e.unshift(M)}function h(p,u){e.length>1&&e.sort(p||j1),n.length>1&&n.sort(u||df),r.length>1&&r.sort(u||df)}function m(){for(let p=t,u=i.length;p<u;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:m,sort:h}}function Q1(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new pf,i.set(n,[a])):r>=s.length?(a=new pf,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new oe};break;case"SpotLight":e={position:new Z,direction:new Z,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r_(i){let t=new t_,e=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let r=new Z,s=new ke,a=new ke;function o(c){let h=0,m=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,d=0,E=0,f=0,_=0,M=0,y=0,v=0,b=0,S=0,g=0,x=0,I=0,w=0;c.sort(i_);for(let A=0,F=c.length;A<F;A++){let C=c[A],B=C.color,G=C.intensity,N=C.distance,R=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qi?R=C.shadow.map.texture:R=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*G,m+=B.g*G,p+=B.b*G;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],G);w++}else if(C.isSunLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,q=e.get(C);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[d]=q,n.sunShadowMap[d]=R;let ot=$.getViewportCount();for(let ut=0;ut<ot;ut++)n.sunShadowMatrix[E+ut]=$.getMatrix(ut),n.sunShadowCascade[E+ut]=$._cascadeData[ut];E+=ot,d++}n.sun[u]=O,u++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,q=e.get(C);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=R,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=O,f++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(B).multiplyScalar(G),O.distance=N,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[M]=O;let $=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,$.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[M]=$.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=R,g++}M++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(B).multiplyScalar(G),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=O,y++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let $=C.shadow,q=e.get(C);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=R,n.pointShadowMatrix[_]=C.shadow.matrix,S++}n.point[_]=O,_++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(G),O.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[v]=O,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let T=n.hash;(T.sunLength!==u||T.directionalLength!==f||T.pointLength!==_||T.spotLength!==M||T.rectAreaLength!==y||T.hemiLength!==v||T.numSunShadows!==d||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==g||T.numSpotMaps!==x||T.numLightProbes!==w)&&(n.sun.length=u,n.directional.length=f,n.spot.length=M,n.rectArea.length=y,n.point.length=_,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+x-I,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,T.sunLength=u,T.directionalLength=f,T.pointLength=_,T.spotLength=M,T.rectAreaLength=y,T.hemiLength=v,T.numSunShadows=d,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=g,T.numSpotMaps=x,T.numLightProbes=w,n.version=n_++)}function l(c,h){let m=0,p=0,u=0,d=0,E=0,f=0,_=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let b=n.sun[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),m++}else if(v.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),p++}else if(v.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),d++}else if(v.isRectAreaLight){let b=n.rectArea[E];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),a.identity(),s.copy(v.matrixWorld),s.premultiply(_),a.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),E++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(_),f++}}}return{setup:o,setupView:l,state:n}}function mf(i){let t=new r_(i),e=[],n=[],r=[];function s(m){h.camera=m,e.length=0,n.length=0,r.length=0}function a(m){m.isLightProbeGrid?r.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),r.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new mf(i),t.set(r,[o])):s>=a.length?(o=new mf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,l_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],c_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],gf=new ke,va=new Z,th=new Z;function h_(i,t,e){let n=new Xi,r=new At,s=new At,a=new Ye,o=new Mo,l=new So,c={},h=e.maxTextureSize,m={[ji]:_n,[_n]:ji,[fe]:fe},p=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Ve;d.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new xe(d,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let _=this.type;this.render=function(S,g,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===ru&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),A=i.state;A.setBlending(pr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let F=_!==this.type;F&&g.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=S.length;C<B;C++){let G=S[C],N=G.shadow;if(N===void 0){pe("WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let R=N.getFrameExtents();r.multiply(R),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/R.x),r.x=s.x*R.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/R.y),r.y=s.y*R.y,N.mapSize.y=s.y));let O=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=O,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===rs){if(G.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Un(r.x,r.y,{format:Qi,type:oi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),N.map.texture.name=G.name+".shadowMap",N.map.depthTexture=new Ii(r.x,r.y,Kn),N.map.depthTexture.name=G.name+".shadowMapDepth",N.map.depthTexture.format=Ai,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=un,N.map.depthTexture.magFilter=un}else G.isPointLight?(N.map=new ya(r.x),N.map.depthTexture=new Hs(r.x,ai)):(N.map=new Un(r.x,r.y),N.map.depthTexture=new Ii(r.x,r.y,ai)),N.map.depthTexture.name=G.name+".shadowMap",N.map.depthTexture.format=Ai,this.type===dr?(N.map.depthTexture.compareFunction=O?Gc:kc,N.map.depthTexture.minFilter=wn,N.map.depthTexture.magFilter=wn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=un,N.map.depthTexture.magFilter=un);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);let $=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();G.isPointLight!==!0&&N.updateMatrices(G,x);let q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:x.layers;for(let ot=0;ot<$;ot++){let ut=N.getCamera(ot);if(G.isPointLight){let J=N.camera,U=N.matrix,K=G.distance||J.far;K!==J.far&&(J.far=K,J.updateProjectionMatrix()),va.setFromMatrixPosition(G.matrixWorld),J.position.copy(va),th.copy(J.position),th.add(l_[ot]),J.up.copy(c_[ot]),J.lookAt(th),J.updateMatrixWorld(),U.makeTranslation(-va.x,-va.y,-va.z),gf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(gf,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(N.map),i.clear());let J=N.getViewport(ot);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),A.viewport(a)}n=N.getFrustum(ot),v(g,x,ut,G,q,this.type)}N.isPointLightShadow!==!0&&this.type===rs&&M(N,x),N.needsUpdate=!1}_=this.type,f.needsUpdate=!1,i.setRenderTarget(I,w,T)};function M(S,g){let x=t.update(E);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(r.x,r.y,{format:Qi,type:oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,x,p,E,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,x,u,E,null)}function y(S,g,x,I){let w=null,T=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=x.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let A=w.uuid,F=g.uuid,C=c[A];C===void 0&&(C={},c[A]=C);let B=C[F];B===void 0&&(B=w.clone(),C[F]=B,g.addEventListener("dispose",b)),w=B}if(w.visible=g.visible,w.wireframe=g.wireframe,I===rs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:m[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=i.properties.get(w);A.light=x}return w}function v(S,g,x,I,w,T){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===rs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let C=t.update(S),B=S.material;if(Array.isArray(B)){let G=C.groups;for(let N=0,R=G.length;N<R;N++){let O=G[N],$=B[O.materialIndex];if($&&$.visible){let q=y(S,$,I,T);S.onBeforeShadow(i,S,g,x,C,q,O),i.renderBufferDirect(x,null,C,q,S,O),S.onAfterShadow(i,S,g,x,C,q,O)}}}else if(B.visible){let G=y(S,B,I,T);S.onBeforeShadow(i,S,g,x,C,G,null),i.renderBufferDirect(x,null,C,G,S,null),S.onAfterShadow(i,S,g,x,C,G,null)}}let F=S.children;for(let C=0,B=F.length;C<B;C++)v(F[C],g,x,I,w,T)}function b(S){S.target.removeEventListener("dispose",b);for(let x in c){let I=c[x],w=S.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function u_(i,t){function e(){let X=!1,St=new Ye,_t=null,Gt=new Ye(0,0,0,0);return{setMask:function(Ft){_t!==Ft&&!X&&(i.colorMask(Ft,Ft,Ft,Ft),_t=Ft)},setLocked:function(Ft){X=Ft},setClear:function(Ft,kt,ae,Me,Rt){Rt===!0&&(Ft*=Me,kt*=Me,ae*=Me),St.set(Ft,kt,ae,Me),Gt.equals(St)===!1&&(i.clearColor(Ft,kt,ae,Me),Gt.copy(St))},reset:function(){X=!1,_t=null,Gt.set(-1,0,0,0)}}}function n(){let X=!1,St=!1,_t=null,Gt=null,Ft=null;return{setReversed:function(kt){if(St!==kt){let ae=t.get("EXT_clip_control");kt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),St=kt;let Me=Ft;Ft=null,this.setClear(Me)}},getReversed:function(){return St},setTest:function(kt){kt?at(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(kt){_t!==kt&&!X&&(i.depthMask(kt),_t=kt)},setFunc:function(kt){if(St&&(kt=Bu[kt]),Gt!==kt){switch(kt){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case to:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=kt}},setLocked:function(kt){X=kt},setClear:function(kt){Ft!==kt&&(Ft=kt,St&&(kt=1-kt),i.clearDepth(kt))},reset:function(){X=!1,_t=null,Gt=null,Ft=null,St=!1}}}function r(){let X=!1,St=null,_t=null,Gt=null,Ft=null,kt=null,ae=null,Me=null,Rt=null;return{setTest:function(re){X||(re?at(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(re){St!==re&&!X&&(i.stencilMask(re),St=re)},setFunc:function(re,ye,Zt){(_t!==re||Gt!==ye||Ft!==Zt)&&(i.stencilFunc(re,ye,Zt),_t=re,Gt=ye,Ft=Zt)},setOp:function(re,ye,Zt){(kt!==re||ae!==ye||Me!==Zt)&&(i.stencilOp(re,ye,Zt),kt=re,ae=ye,Me=Zt)},setLocked:function(re){X=re},setClear:function(re){Rt!==re&&(i.clearStencil(re),Rt=re)},reset:function(){X=!1,St=null,_t=null,Gt=null,Ft=null,kt=null,ae=null,Me=null,Rt=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},m={},p={},u=new WeakMap,d=[],E=null,f=!1,_=null,M=null,y=null,v=null,b=null,S=null,g=null,x=new oe(0,0,0),I=0,w=!1,T=null,A=null,F=null,C=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,R=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=R>=1):O.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=R>=2);let $=null,q={},ot=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),J=new Ye().fromArray(ot),U=new Ye().fromArray(ut);function K(X,St,_t,Gt){let Ft=new Uint8Array(4),kt=i.createTexture();i.bindTexture(X,kt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<_t;ae++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(St+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return kt}let j={};j[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Hr),Y(!1),nt(Mc),at(i.CULL_FACE),st(pr);function at(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function pt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Lt(X,St){return p[X]!==St?(i.bindFramebuffer(X,St),p[X]=St,X===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=St),X===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Et(X,St){let _t=d,Gt=!1;if(X){_t=u.get(St),_t===void 0&&(_t=[],u.set(St,_t));let Ft=X.textures;if(_t.length!==Ft.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ae=Ft.length;kt<ae;kt++)_t[kt]=i.COLOR_ATTACHMENT0+kt;_t.length=Ft.length,Gt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(_t)}function jt(X){return E!==X?(i.useProgram(X),E=X,!0):!1}let rt={[mr]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[ou]:i.FUNC_REVERSE_SUBTRACT};rt[lu]=i.MIN,rt[cu]=i.MAX;let H={[hu]:i.ZERO,[uu]:i.ONE,[fu]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[yu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function st(X,St,_t,Gt,Ft,kt,ae,Me,Rt,re){if(X===pr){f===!0&&(pt(i.BLEND),f=!1);return}if(f===!1&&(at(i.BLEND),f=!0),X!==su){if(X!==_||re!==w){if((M!==mr||b!==mr)&&(i.blendEquation(i.FUNC_ADD),M=mr,b=mr),re)switch(X){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",X);break}else switch(X){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",X);break}y=null,v=null,S=null,g=null,x.set(0,0,0),I=0,_=X,w=re}return}Ft=Ft||St,kt=kt||_t,ae=ae||Gt,(St!==M||Ft!==b)&&(i.blendEquationSeparate(rt[St],rt[Ft]),M=St,b=Ft),(_t!==y||Gt!==v||kt!==S||ae!==g)&&(i.blendFuncSeparate(H[_t],H[Gt],H[kt],H[ae]),y=_t,v=Gt,S=kt,g=ae),(Me.equals(x)===!1||Rt!==I)&&(i.blendColor(Me.r,Me.g,Me.b,Rt),x.copy(Me),I=Rt),_=X,w=!1}function z(X,St){X.side===fe?pt(i.CULL_FACE):at(i.CULL_FACE);let _t=X.side===_n;St&&(_t=!_t),Y(_t),X.blending===ss&&X.transparent===!1?st(pr):st(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);let Gt=X.stencilWrite;o.setTest(Gt),Gt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(X){T!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),T=X)}function nt(X){X!==nu?(at(i.CULL_FACE),X!==A&&(X===Mc?i.cullFace(i.BACK):X===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),A=X}function yt(X){X!==F&&(N&&i.lineWidth(X),F=X)}function xt(X,St,_t){X?(at(i.POLYGON_OFFSET_FILL),(C!==St||B!==_t)&&(C=St,B=_t,a.getReversed()&&(St=-St,_t=-_t),i.polygonOffset(St,_t))):pt(i.POLYGON_OFFSET_FILL)}function Tt(X){X?at(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function Yt(X){X===void 0&&(X=i.TEXTURE0+G-1),$!==X&&(i.activeTexture(X),$=X)}function $t(X,St,_t){_t===void 0&&($===null?_t=i.TEXTURE0+G-1:_t=$);let Gt=q[_t];Gt===void 0&&(Gt={type:void 0,texture:void 0},q[_t]=Gt),(Gt.type!==X||Gt.texture!==St)&&($!==_t&&(i.activeTexture(_t),$=_t),i.bindTexture(X,St||j[X]),Gt.type=X,Gt.texture=St)}function W(){let X=q[$];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function se(){try{i.texSubImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function de(){try{i.texStorage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function k(){try{i.texStorage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function P(){try{i.texImage2D(...arguments)}catch(X){ge("WebGLState:",X)}}function ct(){try{i.texImage3D(...arguments)}catch(X){ge("WebGLState:",X)}}function Ct(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function bt(X,St){m[X]!==St&&(i.pixelStorei(X,St),m[X]=St)}function Bt(X){J.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),J.copy(X))}function Ht(X){U.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),U.copy(X))}function vt(X,St){let _t=c.get(St);_t===void 0&&(_t=new WeakMap,c.set(St,_t));let Gt=_t.get(X);Gt===void 0&&(Gt=i.getUniformBlockIndex(St,X.name),i.uniformBlockBinding(St,Gt,Gt),_t.set(X,Gt))}function Mt(X,St,_t){let Ft=c.get(St).get(X);l[Ft]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,_t),l[Ft]=_t)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},$=null,q={},p={},l={},u=new WeakMap,d=[],E=null,f=!1,_=null,M=null,y=null,v=null,b=null,S=null,g=null,x=new oe(0,0,0),I=0,w=!1,T=null,A=null,F=null,C=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:at,disable:pt,bindFramebuffer:Lt,drawBuffers:Et,useProgram:jt,setBlending:st,setMaterial:z,setFlipSided:Y,setCullFace:nt,setLineWidth:yt,setPolygonOffset:xt,setScissorTest:Tt,activeTexture:Yt,bindTexture:$t,unbindTexture:W,compressedTexImage2D:ve,compressedTexImage3D:Dt,texImage2D:P,texImage3D:ct,pixelStorei:bt,getParameter:Ct,updateUBOMapping:vt,uniformBlockBinding:Mt,texStorage2D:de,texStorage3D:k,texSubImage2D:se,texSubImage3D:Ut,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ie,scissor:Bt,viewport:Ht,reset:zt}}function f_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,m=new Set,p,u=new WeakMap,d=new Set,E=new FinalizationRegistry(k=>d.delete(k)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,P){return f?new OffscreenCanvas(k,P):Us("canvas")}function M(k,P,ct){let Ct=1,bt=de(k);if((bt.width>ct||bt.height>ct)&&(Ct=ct/Math.max(bt.width,bt.height)),Ct<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Bt=Math.floor(Ct*bt.width),Ht=Math.floor(Ct*bt.height);p===void 0&&(p=_(Bt,Ht));let vt=P?_(Bt,Ht):p;return vt.width=Bt,vt.height=Ht,vt.getContext("2d").drawImage(k,0,0,Bt,Ht),pe("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Bt+"x"+Ht+")."),vt}else return"data"in k&&pe("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),k;return k}function y(k){return k.generateMipmaps}function v(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(k,P,ct,Ct,bt,Bt=!1){if(k!==null){if(i[k]!==void 0)return i[k];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ht;Ct&&(Ht=t.get("EXT_texture_norm16"),Ht||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=P;if(P===i.RED&&(ct===i.FLOAT&&(vt=i.R32F),ct===i.HALF_FLOAT&&(vt=i.R16F),ct===i.UNSIGNED_BYTE&&(vt=i.R8),ct===i.UNSIGNED_SHORT&&Ht&&(vt=Ht.R16_EXT),ct===i.SHORT&&Ht&&(vt=Ht.R16_SNORM_EXT)),P===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(vt=i.R8UI),ct===i.UNSIGNED_SHORT&&(vt=i.R16UI),ct===i.UNSIGNED_INT&&(vt=i.R32UI),ct===i.BYTE&&(vt=i.R8I),ct===i.SHORT&&(vt=i.R16I),ct===i.INT&&(vt=i.R32I)),P===i.RG&&(ct===i.FLOAT&&(vt=i.RG32F),ct===i.HALF_FLOAT&&(vt=i.RG16F),ct===i.UNSIGNED_BYTE&&(vt=i.RG8),ct===i.UNSIGNED_SHORT&&Ht&&(vt=Ht.RG16_EXT),ct===i.SHORT&&Ht&&(vt=Ht.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(vt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(vt=i.RG16UI),ct===i.UNSIGNED_INT&&(vt=i.RG32UI),ct===i.BYTE&&(vt=i.RG8I),ct===i.SHORT&&(vt=i.RG16I),ct===i.INT&&(vt=i.RG32I)),P===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),ct===i.UNSIGNED_INT&&(vt=i.RGB32UI),ct===i.BYTE&&(vt=i.RGB8I),ct===i.SHORT&&(vt=i.RGB16I),ct===i.INT&&(vt=i.RGB32I)),P===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(vt=i.RGBA32UI),ct===i.BYTE&&(vt=i.RGBA8I),ct===i.SHORT&&(vt=i.RGBA16I),ct===i.INT&&(vt=i.RGBA32I)),P===i.RGB&&(ct===i.UNSIGNED_SHORT&&Ht&&(vt=Ht.RGB16_EXT),ct===i.SHORT&&Ht&&(vt=Ht.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),P===i.RGBA){let Mt=Bt?Ns:Pe.getTransfer(bt);ct===i.FLOAT&&(vt=i.RGBA32F),ct===i.HALF_FLOAT&&(vt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(vt=Mt===Be?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Ht&&(vt=Ht.RGBA16_EXT),ct===i.SHORT&&Ht&&(vt=Ht.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function g(k,P){let ct;return k?P===null||P===ai||P===_r?ct=i.DEPTH24_STENCIL8:P===Kn?ct=i.DEPTH32F_STENCIL8:P===os&&(ct=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ai||P===_r?ct=i.DEPTH_COMPONENT24:P===Kn?ct=i.DEPTH_COMPONENT32F:P===os&&(ct=i.DEPTH_COMPONENT16),ct}function x(k,P){return y(k)===!0||k.isFramebufferTexture&&k.minFilter!==un&&k.minFilter!==wn?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function I(k){let P=new WeakRef(k);n.get(k).__ref=P,d.add(P),E.register(k,P,P)}function w(k){let P=n.get(k).__ref;P!==void 0&&(d.delete(P),E.unregister(P))}function T(k){F(k.target)}function A(k){C(k.target)}function F(k){k.removeEventListener("dispose",T),w(k),G(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&m.delete(k)}function C(k){k.removeEventListener("dispose",A),w(k),R(k)}function B(){for(let k of d){let P=k.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):F(P))}d.clear(),m.clear()}function G(k){let P=n.get(k);if(P.__webglInit===void 0)return;let ct=k.source,Ct=u.get(ct);if(Ct){let bt=Ct[P.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&N(k),Object.keys(Ct).length===0&&u.delete(ct)}n.remove(k)}function N(k){let P=n.get(k);i.deleteTexture(P.__webglTexture);let ct=k.source,Ct=u.get(ct);delete Ct[P.__cacheKey],a.memory.textures--}function R(k){let P=n.get(k);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ct=k.depthTexture;if(ct&&ct.renderTarget===k&&F(ct),k.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(P.__webglFramebuffer[bt]))for(let Bt=0;Bt<P.__webglFramebuffer[bt].length;Bt++)i.deleteFramebuffer(P.__webglFramebuffer[bt][Bt]);else i.deleteFramebuffer(P.__webglFramebuffer[bt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[bt])}else{if(Array.isArray(P.__webglFramebuffer))for(let bt=0;bt<P.__webglFramebuffer.length;bt++)i.deleteFramebuffer(P.__webglFramebuffer[bt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let bt=0;bt<P.__webglColorRenderbuffer.length;bt++)P.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[bt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Ct=k.textures;for(let bt=0,Bt=Ct.length;bt<Bt;bt++){let Ht=n.get(Ct[bt]);Ht.__webglTexture&&(i.deleteTexture(Ht.__webglTexture),a.memory.textures--),n.remove(Ct[bt])}n.remove(k)}let O=0;function $(){O=0}function q(){return O}function ot(k){O=k}function ut(){let k=O;return k>=r.maxTextures&&pe("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,k}function J(k){let P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.mipmapsAutoUpdate),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function U(k,P){let ct=n.get(k);if(k.isVideoTexture&&Fe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ct.__version!==k.version){let Ct=k.image;if(Ct===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{z(ct,k,P);return}}else k.isExternalTexture&&(ct.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+P)}function K(k,P){let ct=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ct.__version!==k.version){z(ct,k,P);return}else k.isExternalTexture&&(ct.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+P)}function j(k,P){let ct=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ct.__version!==k.version){z(ct,k,P);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+P)}function at(k,P){let ct=n.get(k);if(k.version>0&&ct.__version!==k.version){Y(ct,k,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+P)}let pt={[Wr]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},Lt={[un]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[ha]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Et={[Cu]:i.NEVER,[Vc]:i.ALWAYS,[Iu]:i.LESS,[kc]:i.LEQUAL,[Pu]:i.EQUAL,[Gc]:i.GEQUAL,[Lu]:i.GREATER,[Du]:i.NOTEQUAL};function jt(k,P){if(P.type===Kn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===wn||P.magFilter===Oo||P.magFilter===ha||P.magFilter===Di||P.minFilter===wn||P.minFilter===Oo||P.minFilter===ha||P.minFilter===Di)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,pt[P.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,pt[P.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,pt[P.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Lt[P.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Lt[P.minFilter]),P.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Et[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===un||P.minFilter!==ha&&P.minFilter!==Di||P.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function rt(k,P){let ct=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",T),I(P));let Ct=P.source,bt=u.get(Ct);bt===void 0&&(bt={},u.set(Ct,bt));let Bt=J(P);if(Bt!==k.__cacheKey){bt[Bt]===void 0&&(bt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ct=!0),bt[Bt].usedTimes++;let Ht=bt[k.__cacheKey];Ht!==void 0&&(bt[k.__cacheKey].usedTimes--,Ht.usedTimes===0&&N(P)),k.__cacheKey=Bt,k.__webglTexture=bt[Bt].texture}return ct}function H(k,P,ct){return Math.floor(Math.floor(k/ct)/P)}function st(k,P,ct,Ct){let Bt=k.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,ct,Ct,P.data);else{Bt.sort((X,St)=>X.start-St.start);let Ht=0;for(let X=1;X<Bt.length;X++){let St=Bt[Ht],_t=Bt[X],Gt=St.start+St.count,Ft=H(_t.start,P.width,4),kt=H(St.start,P.width,4);_t.start<=Gt+1&&Ft===kt&&H(_t.start+_t.count-1,P.width,4)===Ft?St.count=Math.max(St.count,_t.start+_t.count-St.start):(++Ht,Bt[Ht]=_t)}Bt.length=Ht+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let X=0,St=Bt.length;X<St;X++){let _t=Bt[X],Gt=Math.floor(_t.start/4),Ft=Math.ceil(_t.count/4),kt=Gt%P.width,ae=Math.floor(Gt/P.width),Me=Ft,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,kt,ae,Me,Rt,ct,Ct,P.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function z(k,P,ct){let Ct=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Ct=i.TEXTURE_3D);let bt=rt(k,P),Bt=P.source;e.bindTexture(Ct,k.__webglTexture,i.TEXTURE0+ct);let Ht=n.get(Bt);if(Bt.version!==Ht.__version||bt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Rt=Pe.getPrimaries(Pe.workingColorSpace),re=P.colorSpace===Ui?null:Pe.getPrimaries(P.colorSpace),ye=P.colorSpace===Ui||Rt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let Mt=M(P.image,!1,r.maxTextureSize);Mt=ie(P,Mt);let zt=s.convert(P.format,P.colorSpace),X=s.convert(P.type),St=S(P.internalFormat,zt,X,P.normalized,P.colorSpace,P.isVideoTexture);jt(Ct,P);let _t,Gt=P.mipmaps,Ft=P.isVideoTexture!==!0,kt=Ht.__version===void 0||bt===!0,ae=Bt.dataReady,Me=x(P,Mt);if(P.isDepthTexture)St=g(P.format===Ni,P.type),kt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,St,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,St,Mt.width,Mt.height,0,zt,X,null));else if(P.isDataTexture)if(Gt.length>0){Ft&&kt&&e.texStorage2D(i.TEXTURE_2D,Me,St,Gt[0].width,Gt[0].height);for(let Rt=0,re=Gt.length;Rt<re;Rt++)_t=Gt[Rt],Ft?ae&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,zt,X,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,St,_t.width,_t.height,0,zt,X,_t.data);P.generateMipmaps=!1}else Ft?(kt&&e.texStorage2D(i.TEXTURE_2D,Me,St,Mt.width,Mt.height),ae&&st(P,Mt,zt,X)):e.texImage2D(i.TEXTURE_2D,0,St,Mt.width,Mt.height,0,zt,X,Mt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ft&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,St,Gt[0].width,Gt[0].height,Mt.depth);for(let Rt=0,re=Gt.length;Rt<re;Rt++)if(_t=Gt[Rt],P.format!==li)if(zt!==null)if(Ft){if(ae)if(P.layerUpdates.size>0){let ye=jc(_t.width,_t.height,P.format,P.type);for(let Zt of P.layerUpdates){let Ne=_t.data.subarray(Zt*ye/_t.data.BYTES_PER_ELEMENT,(Zt+1)*ye/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,Zt,_t.width,_t.height,1,zt,Ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,Mt.depth,zt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,St,_t.width,_t.height,Mt.depth,0,_t.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,_t.width,_t.height,Mt.depth,zt,X,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,St,_t.width,_t.height,Mt.depth,0,zt,X,_t.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ft&&kt&&e.texStorage2D(i.TEXTURE_2D,Me,St,Gt[0].width,Gt[0].height);for(let Rt=0,re=Gt.length;Rt<re;Rt++)_t=Gt[Rt],P.format!==li?zt!==null?Ft?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,zt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,St,_t.width,_t.height,0,_t.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?ae&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,_t.width,_t.height,zt,X,_t.data):e.texImage2D(i.TEXTURE_2D,Rt,St,_t.width,_t.height,0,zt,X,_t.data)}else if(P.isDataArrayTexture)if(Ft){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,St,Mt.width,Mt.height,Mt.depth),ae)if(P.layerUpdates.size>0){let Rt=jc(Mt.width,Mt.height,P.format,P.type);for(let re of P.layerUpdates){let ye=Mt.data.subarray(re*Rt/Mt.data.BYTES_PER_ELEMENT,(re+1)*Rt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,Mt.width,Mt.height,1,zt,X,ye)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,X,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,Mt.width,Mt.height,Mt.depth,0,zt,X,Mt.data);else if(P.isData3DTexture)Ft?(kt&&e.texStorage3D(i.TEXTURE_3D,Me,St,Mt.width,Mt.height,Mt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,zt,X,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,St,Mt.width,Mt.height,Mt.depth,0,zt,X,Mt.data);else if(P.isFramebufferTexture){if(kt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Me,St,Mt.width,Mt.height);else{let Rt=Mt.width,re=Mt.height;for(let ye=0;ye<Me;ye++)e.texImage2D(i.TEXTURE_2D,ye,St,Rt,re,0,zt,X,null),Rt>>=1,re>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let Rt=i.canvas;if(Rt.hasAttribute("layoutsubtree")||Rt.setAttribute("layoutsubtree","true"),Mt.parentNode!==Rt){Rt.appendChild(Mt),m.add(P),Rt.onpaint=re=>{let ye=re.changedElements;for(let Zt of m)ye.includes(Zt.image)&&(Zt.needsUpdate=!0)},Rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Mt);else{let ye=i.RGBA,Zt=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,Zt,Ne,Mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Gt.length>0){if(Ft&&kt){let Rt=de(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Me,St,Rt.width,Rt.height)}for(let Rt=0,re=Gt.length;Rt<re;Rt++)_t=Gt[Rt],Ft?ae&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,zt,X,_t):e.texImage2D(i.TEXTURE_2D,Rt,St,zt,X,_t);P.generateMipmaps=!1}else if(Ft){if(kt){let Rt=de(Mt);e.texStorage2D(i.TEXTURE_2D,Me,St,Rt.width,Rt.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,X,Mt)}else e.texImage2D(i.TEXTURE_2D,0,St,zt,X,Mt);y(P)&&P.mipmapsAutoUpdate===!0&&v(Ct),Ht.__version=Bt.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function Y(k,P,ct){if(P.image.length!==6)return;let Ct=rt(k,P),bt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ct);let Bt=n.get(bt);if(bt.version!==Bt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+ct);let Ht=Pe.getPrimaries(Pe.workingColorSpace),vt=P.colorSpace===Ui?null:Pe.getPrimaries(P.colorSpace),Mt=P.colorSpace===Ui||Ht===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let zt=P.isCompressedTexture||P.image[0].isCompressedTexture,X=P.image[0]&&P.image[0].isDataTexture,St=[];for(let Zt=0;Zt<6;Zt++)!zt&&!X?St[Zt]=M(P.image[Zt],!0,r.maxCubemapSize):St[Zt]=X?P.image[Zt].image:P.image[Zt],St[Zt]=ie(P,St[Zt]);let _t=St[0],Gt=s.convert(P.format,P.colorSpace),Ft=s.convert(P.type),kt=S(P.internalFormat,Gt,Ft,P.normalized,P.colorSpace),ae=P.isVideoTexture!==!0,Me=Bt.__version===void 0||Ct===!0,Rt=bt.dataReady,re=x(P,_t);jt(i.TEXTURE_CUBE_MAP,P);let ye;if(P.isDepthTexture){if(kt=g(P.format===Ni,P.type),Me)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,_t.width,_t.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,_t.width,_t.height,0,Gt,Ft,null)}else if(zt){ae&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,kt,_t.width,_t.height);for(let Zt=0;Zt<6;Zt++){ye=St[Zt].mipmaps;for(let Ne=0;Ne<ye.length;Ne++){let tn=ye[Ne];P.format!==li?Gt!==null?ae?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne,0,0,tn.width,tn.height,Gt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne,kt,tn.width,tn.height,0,tn.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne,0,0,tn.width,tn.height,Gt,Ft,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne,kt,tn.width,tn.height,0,Gt,Ft,tn.data)}}}else{if(ye=P.mipmaps,ae&&Me){ye.length>0&&re++;let Zt=de(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,kt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(X){ae?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,St[Zt].width,St[Zt].height,Gt,Ft,St[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,St[Zt].width,St[Zt].height,0,Gt,Ft,St[Zt].data);for(let Ne=0;Ne<ye.length;Ne++){let ci=ye[Ne].image[Zt].image;ae?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne+1,0,0,ci.width,ci.height,Gt,Ft,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne+1,kt,ci.width,ci.height,0,Gt,Ft,ci.data)}}else{ae?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Gt,Ft,St[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,kt,Gt,Ft,St[Zt]);for(let Ne=0;Ne<ye.length;Ne++){let tn=ye[Ne];ae?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne+1,0,0,Gt,Ft,tn.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Ne+1,kt,Gt,Ft,tn.image[Zt])}}}y(P)&&P.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Bt.__version=bt.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function nt(k,P,ct,Ct,bt,Bt){let Ht=s.convert(ct.format,ct.colorSpace),vt=s.convert(ct.type),Mt=S(ct.internalFormat,Ht,vt,ct.normalized,ct.colorSpace),zt=n.get(P),X=n.get(ct);if(X.__renderTarget=P,!zt.__hasExternalTextures){let St=Math.max(1,P.width>>Bt),_t=Math.max(1,P.height>>Bt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,Bt,Mt,St,_t,P.depth,0,Ht,vt,null):e.texImage2D(bt,Bt,Mt,St,_t,0,Ht,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Ut(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,bt,X.__webglTexture,0,se(P)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,bt,X.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(k,P,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,k),P.depthBuffer){let Ct=P.depthTexture,bt=Ct&&Ct.isDepthTexture?Ct.type:null,Bt=g(P.stencilBuffer,bt),Ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ut(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(P),Bt,P.width,P.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(P),Bt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,k)}else{let Ct=P.textures;for(let bt=0;bt<Ct.length;bt++){let Bt=Ct[bt],Ht=s.convert(Bt.format,Bt.colorSpace),vt=s.convert(Bt.type),Mt=S(Bt.internalFormat,Ht,vt,Bt.normalized,Bt.colorSpace);Ut(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(P),Mt,P.width,P.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(P),Mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(k,P,ct){let Ct=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=n.get(P.depthTexture);bt.__renderTarget=P;let Bt=Ct?P.depthTexture.image[0]:P.depthTexture.image;(!bt.__webglTexture||Bt.width!==P.width||Bt.height!==P.height)&&(Bt.width=P.width,Bt.height=P.height,P.depthTexture.needsUpdate=!0),Ct?at(P.depthTexture,0):U(P.depthTexture,0);let Ht=bt.__webglTexture,vt=se(P),Mt=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,zt=P.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ai)Ut(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,Mt,Ht,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,Mt,Ht,0);else if(P.depthTexture.format===Ni)Ut(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,Mt,Ht,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,zt,Mt,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(k){let P=n.get(k),ct=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){let Ct=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Ct){let bt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Ct.removeEventListener("dispose",bt)};Ct.addEventListener("dispose",bt),P.__depthDisposeCallback=bt}P.__boundDepthTexture=Ct}if(k.depthTexture&&!P.__autoAllocateDepthBuffer)if(ct)for(let Ct=0;Ct<6;Ct++)xt(P.__webglFramebuffer[Ct],k,Ct);else k.texture.mipmaps.length>0?xt(P.__webglFramebuffer[0],k,0):xt(P.__webglFramebuffer,k,0);else if(ct){P.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Ct]),P.__webglDepthbuffer[Ct]===void 0)P.__webglDepthbuffer[Ct]=i.createRenderbuffer(),yt(P.__webglDepthbuffer[Ct],k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=P.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,Bt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),yt(P.__webglDepthbuffer,k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(k,P,ct){let Ct=n.get(k);P!==void 0&&nt(Ct.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&Tt(k)}function $t(k){let P=k.texture,ct=n.get(k),Ct=n.get(P);k.addEventListener("dispose",A),I(k);let bt=k.textures,Bt=k.isWebGLCubeRenderTarget===!0,Ht=bt.length>1;if(Ht||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=P.version,a.memory.textures++),Bt){ct.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(P.mipmaps.length>0){ct.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<P.mipmaps.length;Mt++)ct.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else ct.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(P.mipmaps.length>0){ct.__webglFramebuffer=[];for(let vt=0;vt<P.mipmaps.length;vt++)ct.__webglFramebuffer[vt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let vt=0,Mt=bt.length;vt<Mt;vt++){let zt=n.get(bt[vt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Ut(k)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let vt=0;vt<bt.length;vt++){let Mt=bt[vt];ct.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[vt]);let zt=s.convert(Mt.format,Mt.colorSpace),X=s.convert(Mt.type),St=S(Mt.internalFormat,zt,X,Mt.normalized,Mt.colorSpace,k.isXRRenderTarget===!0),_t=se(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,St,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(ct.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),jt(i.TEXTURE_CUBE_MAP,P);for(let vt=0;vt<6;vt++)if(P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)nt(ct.__webglFramebuffer[vt][Mt],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else nt(ct.__webglFramebuffer[vt],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);y(P)?v(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Ht){for(let vt=0,Mt=bt.length;vt<Mt;vt++){let zt=bt[vt],X=n.get(zt),St=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(St=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,X.__webglTexture),jt(St,zt),nt(ct.__webglFramebuffer,k,zt,i.COLOR_ATTACHMENT0+vt,St,0),y(zt)&&v(St)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(vt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Ct.__webglTexture),jt(vt,P),P.mipmaps.length>0)for(let Mt=0;Mt<P.mipmaps.length;Mt++)nt(ct.__webglFramebuffer[Mt],k,P,i.COLOR_ATTACHMENT0,vt,Mt);else nt(ct.__webglFramebuffer,k,P,i.COLOR_ATTACHMENT0,vt,0);y(P)?v(vt):P.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Tt(k)}function W(k){let P=k.textures;for(let ct=0,Ct=P.length;ct<Ct;ct++){let bt=P[ct];if(y(bt)&&bt.mipmapsAutoUpdate===!0){let Bt=b(k),Ht=n.get(bt).__webglTexture;e.bindTexture(Bt,Ht),v(Bt),e.unbindTexture()}}}let ve=[];function Dt(k){if(k.samples>0){if(Ut(k)===!1){let P=k.textures,ct=k.width,Ct=k.height,bt=i.COLOR_BUFFER_BIT,Bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(k),vt=P.length>1;if(vt)for(let zt=0;zt<P.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let zt=0;zt<P.length;zt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[zt]);let X=n.get(P[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,ct,Ct,0,0,ct,Ct,bt,i.NEAREST),l===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+zt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&ve.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let zt=0;zt<P.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[zt]);let X=n.get(P[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let P=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function se(k){return Math.min(r.maxSamples,k.samples)}function Ut(k){let P=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Fe(k){let P=a.render.frame;h.get(k)!==P&&(h.set(k,P),k.update())}function ie(k,P){let ct=k.colorSpace,Ct=k.format,bt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ct!==Ds&&ct!==Ui&&(Pe.getTransfer(ct)===Be?(Ct!==li||bt!==Rn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",ct)),P}function de(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=$,this.getTextureUnits=q,this.setTextureUnits=ot,this.setTexture2D=U,this.setTexture2DArray=K,this.setTexture3D=j,this.setTextureCube=at,this.rebindTextures=Yt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ut,this.dispose=B}function d_(i,t){function e(n,r=Ui){let s,a=Pe.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===li)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===Be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Yo||n===Zo||n===Jo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===$o||n===qo||n===jo||n===Qo||n===ma||n===tl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ko||n===$o)return a===Be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qo)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jo)return s.COMPRESSED_R11_EAC;if(n===Qo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return s.COMPRESSED_RG11_EAC;if(n===tl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===el)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===_l)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ml)return a===Be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===xl||n===ga||n===yl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ws(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ri{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,u=null,d=null,E=typeof XRWebGLBinding<"u",f=new oh,_={},M=e.getContextAttributes(),y=null,v=null,b=[],S=[],g=new At,x=null,I=null,w=new Mn;w.viewport=new Ye;let T=new Mn;T.viewport=new Ye;let A=[w,T],F=new Do,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let U=b[J];return U===void 0&&(U=new $r,b[J]=U),U.getTargetRaySpace()},this.getControllerGrip=function(J){let U=b[J];return U===void 0&&(U=new $r,b[J]=U),U.getGripSpace()},this.getHand=function(J){let U=b[J];return U===void 0&&(U=new $r,b[J]=U),U.getHandSpace()};function G(J){let U=S.indexOf(J.inputSource);if(U===-1)return;let K=b[U];K!==void 0&&(K.update(J.inputSource,J.frame,c||a),K.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",R);for(let J=0;J<b.length;J++){let U=S[J];U!==null&&(S[J]=null,b[J].disconnect(U))}C=null,B=null,f.reset();for(let J in _)delete _[J];if(t.setRenderTarget(y),u=null,p=null,m=null,r=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(g.width,g.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",N),r.addEventListener("inputsourceschange",R),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(g),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,j=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=M.stencil?Ni:Ai,j=M.stencil?_r:ai);let pt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};m=this.getBinding(),p=m.createProjectionLayer(pt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Un(p.textureWidth,p.textureHeight,{format:li,type:Rn,depthTexture:new Ii(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let K={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,K),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Un(u.framebufferWidth,u.framebufferHeight,{format:li,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function R(J){for(let U=0;U<J.removed.length;U++){let K=J.removed[U],j=S.indexOf(K);j>=0&&(S[j]=null,b[j].disconnect(K))}for(let U=0;U<J.added.length;U++){let K=J.added[U],j=S.indexOf(K);if(j===-1){for(let pt=0;pt<b.length;pt++)if(pt>=S.length){S.push(K),j=pt;break}else if(S[pt]===null){S[pt]=K,j=pt;break}if(j===-1)break}let at=b[j];at&&at.connect(K)}}function O(J,U){U===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(U.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let U=J.near,K=J.far;f.texture!==null&&(f.depthNear>0&&(U=f.depthNear),f.depthFar>0&&(K=f.depthFar)),F.near=T.near=w.near=U,F.far=T.far=w.far=K,(C!==F.near||B!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,B=F.far),F.layers.mask=J.layers.mask|6,w.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let j=J.parent,at=F.cameras;O(F,j);for(let pt=0;pt<at.length;pt++)O(at[pt],j);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),$(J,F,j)};function $(J,U,K){K===null?J.matrix.copy(U.matrixWorld):(J.matrix.copy(K.matrixWorld),J.matrix.invert(),J.matrix.multiply(U.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(J){return _[J]};let q=null;function ot(J,U){if(h=U.getViewerPose(c||a),d=U,h!==null){let K=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let j=!1;K.length!==F.cameras.length&&(F.cameras.length=0,j=!0);for(let Et=0;Et<K.length;Et++){let jt=K[Et],rt=null;if(u!==null)rt=u.getViewport(jt);else{let st=m.getViewSubImage(p,jt);rt=st.viewport,Et===0&&(t.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(v))}let H=A[Et];H===void 0&&(H=new Mn,H.layers.enable(Et),H.viewport=new Ye,A[Et]=H),H.matrix.fromArray(jt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(jt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(rt.x,rt.y,rt.width,rt.height),Et===0&&(F.matrix.copy(H.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),j===!0&&F.cameras.push(H)}let at=r.enabledFeatures;if(at&&at.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let Et=m.getDepthInformation(K[0]);Et&&Et.isValid&&Et.texture&&f.init(Et,r.renderState)}if(at&&at.includes("camera-access")&&E){t.state.unbindTexture(),m=n.getBinding();for(let Et=0;Et<K.length;Et++){let jt=K[Et].camera;if(jt){let rt=_[jt];rt||(rt=new Ws,_[jt]=rt);let H=m.getCameraImage(jt);rt.sourceTexture=H}}}}for(let K=0;K<b.length;K++){let j=S[K],at=b[K];j!==null&&at!==void 0&&at.update(j,U,c||a)}q&&q(J,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let ut=new _f;ut.setAnimationLoop(ot),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},g_=new ke,Af=new _e;Af.set(-1,0,0,0,1,0,0,0,1);function __(i,t){function e(f,_){f.matrixAutoUpdate===!0&&f.updateMatrix(),_.value.copy(f.matrix)}function n(f,_){_.color.getRGB(f.fogColor.value,Kc(i)),_.isFog?(f.fogNear.value=_.near,f.fogFar.value=_.far):_.isFogExp2&&(f.fogDensity.value=_.density)}function r(f,_,M,y,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(f,_):_.isMeshLambertMaterial?(s(f,_),_.envMap&&(f.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(f,_),m(f,_)):_.isMeshPhongMaterial?(s(f,_),h(f,_),_.envMap&&(f.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(f,_),p(f,_),_.isMeshPhysicalMaterial&&u(f,_,v)):_.isMeshMatcapMaterial?(s(f,_),d(f,_)):_.isMeshDepthMaterial?s(f,_):_.isMeshDistanceMaterial?(s(f,_),E(f,_)):_.isMeshNormalMaterial?s(f,_):_.isLineBasicMaterial?(a(f,_),_.isLineDashedMaterial&&o(f,_)):_.isPointsMaterial?l(f,_,M,y):_.isSpriteMaterial?c(f,_):_.isShadowMaterial?(f.color.value.copy(_.color),f.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(f,_){f.opacity.value=_.opacity,_.color&&f.diffuse.value.copy(_.color),_.emissive&&f.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(f.map.value=_.map,e(_.map,f.mapTransform)),_.alphaMap&&(f.alphaMap.value=_.alphaMap,e(_.alphaMap,f.alphaMapTransform)),_.bumpMap&&(f.bumpMap.value=_.bumpMap,e(_.bumpMap,f.bumpMapTransform),f.bumpScale.value=_.bumpScale,_.side===_n&&(f.bumpScale.value*=-1)),_.normalMap&&(f.normalMap.value=_.normalMap,e(_.normalMap,f.normalMapTransform),f.normalScale.value.copy(_.normalScale),_.side===_n&&f.normalScale.value.negate()),_.displacementMap&&(f.displacementMap.value=_.displacementMap,e(_.displacementMap,f.displacementMapTransform),f.displacementScale.value=_.displacementScale,f.displacementBias.value=_.displacementBias),_.emissiveMap&&(f.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,f.emissiveMapTransform)),_.specularMap&&(f.specularMap.value=_.specularMap,e(_.specularMap,f.specularMapTransform)),_.alphaTest>0&&(f.alphaTest.value=_.alphaTest);let M=t.get(_),y=M.envMap,v=M.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Af),f.reflectivity.value=_.reflectivity,f.ior.value=_.ior,f.refractionRatio.value=_.refractionRatio),_.lightMap&&(f.lightMap.value=_.lightMap,f.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,f.lightMapTransform)),_.aoMap&&(f.aoMap.value=_.aoMap,f.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,f.aoMapTransform))}function a(f,_){f.diffuse.value.copy(_.color),f.opacity.value=_.opacity,_.map&&(f.map.value=_.map,e(_.map,f.mapTransform))}function o(f,_){f.dashSize.value=_.dashSize,f.totalSize.value=_.dashSize+_.gapSize,f.scale.value=_.scale}function l(f,_,M,y){f.diffuse.value.copy(_.color),f.opacity.value=_.opacity,f.size.value=_.size*M,f.scale.value=y*.5,_.map&&(f.map.value=_.map,e(_.map,f.uvTransform)),_.alphaMap&&(f.alphaMap.value=_.alphaMap,e(_.alphaMap,f.alphaMapTransform)),_.alphaTest>0&&(f.alphaTest.value=_.alphaTest)}function c(f,_){f.diffuse.value.copy(_.color),f.opacity.value=_.opacity,f.rotation.value=_.rotation,_.map&&(f.map.value=_.map,e(_.map,f.mapTransform)),_.alphaMap&&(f.alphaMap.value=_.alphaMap,e(_.alphaMap,f.alphaMapTransform)),_.alphaTest>0&&(f.alphaTest.value=_.alphaTest)}function h(f,_){f.specular.value.copy(_.specular),f.shininess.value=Math.max(_.shininess,1e-4)}function m(f,_){_.gradientMap&&(f.gradientMap.value=_.gradientMap)}function p(f,_){f.metalness.value=_.metalness,_.metalnessMap&&(f.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,f.metalnessMapTransform)),f.roughness.value=_.roughness,_.roughnessMap&&(f.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,f.roughnessMapTransform)),_.envMap&&(f.envMapIntensity.value=_.envMapIntensity)}function u(f,_,M){f.ior.value=_.ior,_.diffuseRoughness>0&&(f.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),_.sheen>0&&(f.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),f.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(f.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,f.sheenColorMapTransform)),_.sheenRoughnessMap&&(f.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,f.sheenRoughnessMapTransform))),_.clearcoat>0&&(f.clearcoat.value=_.clearcoat,f.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(f.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,f.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(f.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===_n&&f.clearcoatNormalScale.value.negate())),_.dispersion>0&&(f.dispersion.value=_.dispersion),_.retroreflectivity>0&&(f.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(f.iridescence.value=_.iridescence,f.iridescenceIOR.value=_.iridescenceIOR,f.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(f.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,f.iridescenceMapTransform)),_.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),_.transmission>0&&(f.transmission.value=_.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(f.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,f.transmissionMapTransform)),f.thickness.value=_.thickness,_.thicknessMap&&(f.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=_.attenuationDistance,f.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(f.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(f.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=_.specularIntensity,f.specularColor.value.copy(_.specularColor),_.specularColorMap&&(f.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,f.specularColorMapTransform)),_.specularIntensityMap&&(f.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,_){_.matcap&&(f.matcap.value=_.matcap)}function E(f,_){let M=t.get(_).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function v_(i,t,e,n){let r={},s={};function a(M,y){let v=y.program;n.uniformBlockBinding(M,v,r[M.id])}function o(M,y){let v=r[M.id];v===void 0&&(d(M),v=l(M),r[M.id]=v,M.addEventListener("dispose",f));let b=y.program;n.updateUBOMapping(M,b);let S=t.render.frame;s[M.id]!==S&&(c(M),s[M.id]=S)}function l(M){let y=i.createBuffer(),v=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(M){let y=r[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,g=v.length;S<g;S++){let x=v[S];if(Array.isArray(x))for(let I=0,w=x.length;I<w;I++)h(x[I],S,I,b);else h(x,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,v,b){if(p(M,y,v,b)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let x=0;for(let I=0;I<g.length;I++){let w=g[I],T=E(w,!0);m(w,M.__data,x),x+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function m(M,y,v){typeof M=="number"||typeof M=="boolean"?y[v]=M:M.isMatrix3?(y[v]=M.elements[0],y[v+1]=M.elements[1],y[v+2]=M.elements[2],y[v+3]=0,y[v+4]=M.elements[3],y[v+5]=M.elements[4],y[v+6]=M.elements[5],y[v+7]=0,y[v+8]=M.elements[6],y[v+9]=M.elements[7],y[v+10]=M.elements[8],y[v+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-v),v):M.toArray(y,v)}function p(M,y,v,b){let S=M.value,g=y+"_"+v;if(Array.isArray(S)){b[g]===void 0&&(b[g]=[]);let x=b[g],I=!1;for(let w=0;w<S.length;w++)u(S[w],x,w)===!0&&(I=!0);return I}return u(S,b,g)}function u(M,y,v){if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:ArrayBuffer.isView(M)?y[v]=M.slice():y[v]=M.clone(),!0;{let b=y[v];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return y[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function d(M){let y=M.uniforms,v=0,b=16;for(let g=0,x=y.length;g<x;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let w=0,T=I.length;w<T;w++){let A=I[w],F=Array.isArray(A.value)?A.value:[A.value],C=Array.isArray(y[g])||Array.isArray(A.value),B=v;for(let N=0,R=F.length;N<R;N++){let O=F[N],$=E(O,C),q=v%b,ot=q%$.boundary,ut=q+ot;v+=ot,ut!==0&&b-ut<$.storage&&(v+=b-ut),N===0&&(B=v),v+=$.storage}let G=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new G((v-B)/Float32Array.BYTES_PER_ELEMENT),A.__offset=B}}let S=v%b;return S>0&&(v+=b-S),M.__size=v,M.__cache={},this}function E(M,y){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(M){let y=M.target;y.removeEventListener("dispose",f),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function _(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:_}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function y_(){return gi===null&&(gi=new ks(x_,16,16,Qi,oi),gi.name="DFG_LUT",gi.minFilter=wn,gi.magFilter=wn,gi.wrapS=Xn,gi.wrapT=Xn,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var bl=class{constructor(t={}){let{canvas:e=Uu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Rn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let E=u,f=new Set([Wo,Ho,Vo]),_=new Set([Rn,ai,os,_r,zo,ko]),M=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,S=null,g=[],x=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1,A=null,F=null,C=null,B=null;this._outputColorSpace=mn;let G=0,N=0,R=null,O=-1,$=null,q=new Ye,ot=new Ye,ut=null,J=new oe(0),U=0,K=e.width,j=e.height,at=1,pt=null,Lt=null,Et=new Ye(0,0,K,j),jt=new Ye(0,0,K,j),rt=!1,H=new Xi,st=new uo,z=!1,Y=!1,nt=new ke,yt=new Z,xt=new Ye,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function $t(){return R===null?at:1}let W=n;function ve(L,et){return e.getContext(L,et)}let Dt,se,Ut,Fe,ie,de,k,P,ct,Ct,bt,Bt,Ht,vt,Mt,zt,X,St,_t,Gt,Ft,kt,ae;try{let L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",ye,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),W===null){let et="webgl2";if(W=ve(et,L),W===null)throw ve(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(L){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),ge("WebGLRenderer: "+L.message),L}function Me(){Dt=new Pg(W),Dt.init(),Ft=new d_(W,Dt),se=new yg(W,Dt,t,Ft),Ut=new u_(W,Dt),se.reversedDepthBuffer&&p&&Ut.buffers.depth.setReversed(!0),F=W.createFramebuffer(),C=W.createFramebuffer(),B=W.createFramebuffer(),Fe=new Ng(W),ie=new q1,de=new f_(W,Dt,Ut,ie,se,Ft,Fe),k=new Ig(w),P=new Fp(W),kt=new vg(W,P),ct=new Lg(W,P,Fe,kt),Ct=new Fg(W,ct,P,kt,Fe),St=new Ug(W,se,de),Mt=new Mg(ie),bt=new $1(w,k,Dt,se,kt,Mt),Bt=new __(w,ie),Ht=new Q1,vt=new s_(Dt),X=new _g(w,k,Ut,Ct,d,l),zt=new h_(w,Ct,se),ae=new v_(W,Fe,se,Ut),_t=new xg(W,Dt,Fe),Gt=new Dg(W,Dt,Fe),Fe.programs=bt.programs,w.capabilities=se,w.extensions=Dt,w.properties=ie,w.renderLists=Ht,w.shadowMap=zt,w.state=Ut,w.info=Fe}E!==Rn&&(I=new Bg(E,e.width,e.height,o,r,s));let Rt=new lh(w,W);this.xr=Rt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=Dt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Dt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(L){L!==void 0&&(at=L,this.setSize(K,j,!1))},this.getSize=function(L){return L.set(K,j)},this.setSize=function(L,et,gt=!0){if(Rt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,j=et,e.width=Math.floor(L*at),e.height=Math.floor(et*at),gt===!0&&(e.style.width=L+"px",e.style.height=et+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(K*at,j*at).floor()},this.setDrawingBufferSize=function(L,et,gt){K=L,j=et,at=gt,e.width=Math.floor(L*gt),e.height=Math.floor(et*gt),this.setViewport(0,0,L,et)},this.setEffects=function(L){if(E===Rn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let et=0;et<L.length;et++)if(L[et].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(Et)},this.setViewport=function(L,et,gt,lt){L.isVector4?Et.set(L.x,L.y,L.z,L.w):Et.set(L,et,gt,lt),Ut.viewport(q.copy(Et).multiplyScalar($t()).round())},this.getScissor=function(L){return L.copy(jt)},this.setScissor=function(L,et,gt,lt){L.isVector4?jt.set(L.x,L.y,L.z,L.w):jt.set(L,et,gt,lt),Ut.scissor(ot.copy(jt).multiplyScalar($t()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(L){Ut.setScissorTest(rt=L)},this.setOpaqueSort=function(L){pt=L},this.setTransparentSort=function(L){Lt=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,et=!0,gt=!0){let lt=0;if(L){let ht=!1;if(R!==null){let Wt=R.texture.format;ht=f.has(Wt)}if(ht){let Wt=R.texture.type,Qt=_.has(Wt),Vt=X.getClearColor(),Jt=X.getClearAlpha(),ee=Vt.r,me=Vt.g,Ce=Vt.b;Qt?(M[0]=ee,M[1]=me,M[2]=Ce,M[3]=Jt,W.clearBufferuiv(W.COLOR,0,M)):(y[0]=ee,y[1]=me,y[2]=Ce,y[3]=Jt,W.clearBufferiv(W.COLOR,0,y))}else lt|=W.COLOR_BUFFER_BIT}et&&(lt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(lt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&W.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),A=L},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",ye,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),X.dispose(),Ht.dispose(),vt.dispose(),de.dispose(),ie.dispose(),k.dispose(),Ct.dispose(),ct.dispose(),kt.dispose(),ae.dispose(),bt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",gs),Rt.removeEventListener("sessionend",br),$n.stop()};function re(L){L.preventDefault(),Wc("WebGLRenderer: Context Lost."),T=!0}function ye(){Wc("WebGLRenderer: Context Restored."),T=!1;let L=Fe.autoReset,et=zt.enabled,gt=zt.autoUpdate,lt=zt.needsUpdate,ht=zt.type;Me(),Fe.autoReset=L,zt.enabled=et,zt.autoUpdate=gt,zt.needsUpdate=lt,zt.type=ht}function Zt(L){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ne(L){let et=L.target;et.removeEventListener("dispose",Ne),tn(et)}function tn(L){ci(L),ie.remove(L)}function ci(L){let et=ie.get(L).programs;et!==void 0&&(et.forEach(function(gt){bt.releaseProgram(gt)}),L.isShaderMaterial&&bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,gt,lt,ht,Wt){et===null&&(et=Tt);let Qt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Vt=vs(L,et,gt,lt,ht);Ut.setMaterial(lt,Qt);let Jt=gt.index,ee=1;if(lt.wireframe===!0){if(Jt=ct.getWireframeAttribute(gt),Jt===void 0)return;ee=2}let me=gt.drawRange,Ce=gt.attributes.position,ne=me.start*ee,be=(me.start+me.count)*ee;Wt!==null&&(ne=Math.max(ne,Wt.start*ee),be=Math.min(be,(Wt.start+Wt.count)*ee)),Jt!==null?(ne=Math.max(ne,0),be=Math.min(be,Jt.count)):Ce!=null&&(ne=Math.max(ne,0),be=Math.min(be,Ce.count));let $e=be-ne;if($e<0||$e===1/0)return;kt.setup(ht,lt,Vt,gt,Jt);let ze,D=_t;if(Jt!==null&&(ze=P.get(Jt),D=Gt,D.setIndex(ze)),ht.isMesh)lt.wireframe===!0?(Ut.setLineWidth(lt.wireframeLinewidth*$t()),D.setMode(W.LINES)):D.setMode(W.TRIANGLES);else if(ht.isLine){let Q=lt.linewidth;Q===void 0&&(Q=1),Ut.setLineWidth(Q*$t()),ht.isLineSegments?D.setMode(W.LINES):ht.isLineLoop?D.setMode(W.LINE_LOOP):D.setMode(W.LINE_STRIP)}else ht.isPoints?D.setMode(W.POINTS):ht.isSprite&&D.setMode(W.TRIANGLES);if(ht.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))D.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Q=ht._multiDrawStarts,V=ht._multiDrawCounts,tt=ht._multiDrawCount,it=Jt?P.get(Jt).bytesPerElement:1,ft=ie.get(lt).currentProgram.getUniforms();for(let wt=0;wt<tt;wt++)ft.setValue(W,"_gl_DrawID",wt),D.render(Q[wt]/it,V[wt])}else if(ht.isInstancedMesh)D.renderInstances(ne,$e,ht.count);else if(gt.isInstancedBufferGeometry){let Q=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,V=Math.min(gt.instanceCount,Q);D.renderInstances(ne,$e,V)}else D.render(ne,$e)};function nr(L,et,gt,lt){A!==null&&L.isNodeMaterial&&A.setObject(lt,L),z===!0&&Mt.setState(L,gt,!1),L.transparent===!0&&L.side===fe&&L.forceSinglePass===!1?(L.side=_n,L.needsUpdate=!0,Fi(L,et,lt),L.side=ji,L.needsUpdate=!0,Fi(L,et,lt),L.side=fe):Fi(L,et,lt)}this.compile=function(L,et,gt=null){gt===null&&(gt=L),A!==null&&A.renderStart(L,et,gt),S=vt.get(gt),S.init(et),x.push(S),gt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(S.pushLight(ht),ht.castShadow&&S.pushShadow(ht))}),L!==gt&&L.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(S.pushLight(ht),ht.castShadow&&S.pushShadow(ht))}),S.setupLights(),A!==null&&A.updateLights(S.state.lightsArray),Y=this.localClippingEnabled,z=Mt.init(this.clippingPlanes,Y),z===!0&&Mt.setGlobalState(this.clippingPlanes,et),A!==null&&zt.render(S.state.shadowsArray,gt,et);let lt=new Set;return L.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Wt=ht.material;if(Wt)if(Array.isArray(Wt))for(let Qt=0;Qt<Wt.length;Qt++){let Vt=Wt[Qt];nr(Vt,gt,et,ht),lt.add(Vt)}else nr(Wt,gt,et,ht),lt.add(Wt)}),S=x.pop(),A!==null&&A.renderEnd(),lt},this.compileAsync=function(L,et,gt=null){let lt=this.compile(L,et,gt);return new Promise(ht=>{function Wt(){if(lt.forEach(function(Qt){let Jt=ie.get(Qt).currentProgram;(Jt===void 0||Jt.isReady())&&lt.delete(Qt)}),lt.size===0){ht(L);return}setTimeout(Wt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let ms=null;function bn(L){ms&&ms(L)}function gs(){$n.stop()}function br(){$n.start()}let $n=new _f;$n.setAnimationLoop(bn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(L){ms=L,Rt.setAnimationLoop(L),L===null?$n.stop():$n.start()},Rt.addEventListener("sessionstart",gs),Rt.addEventListener("sessionend",br),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;A!==null&&A.renderStart(L,et);let gt=Rt.enabled===!0&&Rt.isPresenting===!0,lt=I!==null&&(R===null||gt)&&I.begin(w,R);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(et),et=Rt.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,et,R),S=vt.get(L,x.length),S.init(et),S.state.textureUnits=de.getTextureUnits(),x.push(S),nt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?st.setFromArrayCamera(et):H.setFromProjectionMatrix(nt,Yn,et.reversedDepth),Y=this.localClippingEnabled,z=Mt.init(this.clippingPlanes,Y),b=Ht.get(L,g.length),b.init(),g.push(b),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Qt=w.xr.getDepthSensingMesh();Qt!==null&&Er(Qt,et,-1/0,w.sortObjects)}Er(L,et,0,w.sortObjects),b.finish(),A!==null&&A.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(pt,Lt),Yt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Yt&&X.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),z===!0&&Mt.beginShadows();let ht=S.state.shadowsArray;if(zt.render(ht,L,et),z===!0&&Mt.endShadows(),(lt&&I.hasRenderPass())===!1){let Qt=b.opaque,Vt=b.transmissive;if(S.setupLights(),et.isArrayCamera){let Jt=et.cameras;if(Vt.length>0)for(let ee=0,me=Jt.length;ee<me;ee++){let Ce=Jt[ee];wr(Qt,Vt,L,Ce)}Yt&&X.render(L);for(let ee=0,me=Jt.length;ee<me;ee++){let Ce=Jt[ee];Sa(b,L,Ce,Ce.viewport)}}else Vt.length>0&&wr(Qt,Vt,L,et),Yt&&X.render(L),Sa(b,L,et)}R!==null&&N===0&&(de.updateMultisampleRenderTarget(R),de.updateRenderTargetMipmap(R)),lt&&I.end(w),L.isScene===!0&&L.onAfterRender(w,L,et),kt.resetDefaultState(),O=-1,$=null,x.pop(),x.length>0?(S=x[x.length-1],de.setTextureUnits(S.state.textureUnits),z===!0&&Mt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,A!==null&&A.renderEnd()};function Er(L,et,gt,lt){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)gt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Qt=et.isArrayCamera?st:H;if(!L.frustumCulled||L.intersectsFrustum(Qt)){lt&&xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(nt);let Vt=Ct.update(L),Jt=L.material;Jt.visible&&b.push(L,Vt,Jt,gt,xt.z,null,et)}}else if(L.isMesh||L.isLine||L.isPoints){let Qt=et.isArrayCamera?st:H;if(!L.frustumCulled||L.intersectsFrustum(Qt)){let Vt=Ct.update(L),Jt=L.material;if(lt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xt.copy(L.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),xt.copy(Vt.boundingSphere.center)),xt.applyMatrix4(L.matrixWorld).applyMatrix4(nt)),Array.isArray(Jt)){let ee=Vt.groups;for(let me=0,Ce=ee.length;me<Ce;me++){let ne=ee[me],be=Jt[ne.materialIndex];be&&be.visible&&b.push(L,Vt,be,gt,xt.z,ne,et)}}else Jt.visible&&b.push(L,Vt,Jt,gt,xt.z,null,et)}}}let Wt=L.children;for(let Qt=0,Vt=Wt.length;Qt<Vt;Qt++)Er(Wt[Qt],et,gt,lt)}function Sa(L,et,gt,lt){let{opaque:ht,transmissive:Wt,transparent:Qt}=L;S.setupLightsView(gt),z===!0&&Mt.setGlobalState(w.clippingPlanes,gt),lt&&Ut.viewport(q.copy(lt)),ht.length>0&&qn(ht,et,gt),Wt.length>0&&qn(Wt,et,gt),Qt.length>0&&qn(Qt,et,gt),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function wr(L,et,gt,lt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[lt.id]===void 0){let ne=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[lt.id]=new Un(1,1,{generateMipmaps:!0,type:ne?oi:Rn,minFilter:Di,samples:Math.max(4,se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Wt=S.state.transmissionRenderTarget[lt.id],Qt=lt.viewport||q;Wt.setSize(Qt.z*w.transmissionResolutionScale,Qt.w*w.transmissionResolutionScale);let Vt=w.getRenderTarget(),Jt=w.getActiveCubeFace(),ee=w.getActiveMipmapLevel();w.setRenderTarget(Wt),w.getClearColor(J),U=w.getClearAlpha(),U<1&&w.setClearColor(16777215,.5),w.clear(),Yt&&X.render(gt);let me=w.toneMapping;w.toneMapping=mi;let Ce=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),z===!0&&Mt.setGlobalState(w.clippingPlanes,lt),qn(L,gt,lt),de.updateMultisampleRenderTarget(Wt),de.updateRenderTargetMipmap(Wt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let be=0,$e=et.length;be<$e;be++){let ze=et[be],{object:D,geometry:Q,material:V,group:tt}=ze;if(V.side===fe&&D.layers.test(lt.layers)){let it=V.side;V.side=_n,V.needsUpdate=!0,_s(D,gt,lt,Q,V,tt),V.side=it,V.needsUpdate=!0,ne=!0}}ne===!0&&(de.updateMultisampleRenderTarget(Wt),de.updateRenderTargetMipmap(Wt))}w.setRenderTarget(Vt,Jt,ee),w.setClearColor(J,U),Ce!==void 0&&(lt.viewport=Ce),w.toneMapping=me}function qn(L,et,gt){let lt=et.isScene===!0?et.overrideMaterial:null;for(let ht=0,Wt=L.length;ht<Wt;ht++){let Qt=L[ht],{object:Vt,geometry:Jt,group:ee}=Qt,me=Qt.material;me.allowOverride===!0&&lt!==null&&(me=lt),Vt.layers.test(gt.layers)&&_s(Vt,et,gt,Jt,me,ee)}}function _s(L,et,gt,lt,ht,Wt){A!==null&&ht.isNodeMaterial&&A.setObject(L,ht),L.onBeforeRender(w,et,gt,lt,ht,Wt),L.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ht.onBeforeRender(w,et,gt,lt,L,Wt),ht.transparent===!0&&ht.side===fe&&ht.forceSinglePass===!1?(ht.side=_n,ht.needsUpdate=!0,w.renderBufferDirect(gt,et,lt,ht,L,Wt),ht.side=ji,ht.needsUpdate=!0,w.renderBufferDirect(gt,et,lt,ht,L,Wt),ht.side=fe):w.renderBufferDirect(gt,et,lt,ht,L,Wt),L.onAfterRender(w,et,gt,lt,ht,Wt)}function ba(L){let et=0;for(let gt of L)gt.texture!==null&&et++;return et}function Fi(L,et,gt){et.isScene!==!0&&(et=Tt);let lt=ie.get(L),ht=S.state.lights,Wt=S.state.shadowsArray,Qt=ht.state.version,Vt=bt.getParameters(L,ht.state,Wt,et,gt,S.state.lightProbeGridArray),Jt=bt.getProgramCacheKey(Vt),ee=lt.programs;lt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,lt.fog=et.fog;let me=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;lt.envMap=k.get(L.envMap||lt.environment,me),lt.envMapRotation=lt.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,ee===void 0&&(L.addEventListener("dispose",Ne),ee=new Map,lt.programs=ee,lt.programVariants=new Map);let Ce=ee.get(Jt);if(Ce!==void 0){if(lt.currentProgram===Ce&&lt.lightsStateVersion===Qt)return Oi(L,Vt),Ce}else Vt.uniforms=bt.getUniforms(L),A!==null&&L.isNodeMaterial&&A.build(L,gt,Vt),L.onBeforeCompile(Vt,w),Ce=bt.acquireProgram(Vt,Jt),ee.set(Jt,Ce),lt.uniforms=Vt.uniforms;let ne=lt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ne.clippingPlanes=Mt.uniform),Oi(L,Vt),lt.needsLights=Ta(L),lt.lightsStateVersion=Qt,lt.needsLights&&(ne.ambientLightColor.value=ht.state.ambient,ne.lightProbe.value=ht.state.probe,ne.sunLights.value=ht.state.sun,ne.sunLightShadows.value=ht.state.sunShadow,ne.directionalLights.value=ht.state.directional,ne.directionalLightShadows.value=ht.state.directionalShadow,ne.spotLights.value=ht.state.spot,ne.spotLightShadows.value=ht.state.spotShadow,ne.rectAreaLights.value=ht.state.rectArea,ne.ltc_1.value=ht.state.rectAreaLTC1,ne.ltc_2.value=ht.state.rectAreaLTC2,ne.pointLights.value=ht.state.point,ne.pointLightShadows.value=ht.state.pointShadow,ne.hemisphereLights.value=ht.state.hemi,ne.sunShadowMatrix.value=ht.state.sunShadowMatrix,ne.sunShadowCascade.value=ht.state.sunShadowCascade,ne.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,ne.spotLightMatrix.value=ht.state.spotLightMatrix,ne.spotLightMap.value=ht.state.spotLightMap,ne.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=ba(S.state.lightProbeGridArray),lt.currentProgram=Ce,lt.uniformsList=null,Ce}function Nl(L,et,gt,lt,ht){let Wt=ie.get(L),Qt=Wt.currentProgram.id+","+lt+","+ht,Vt=Wt.programVariants.get(Qt);return Vt===void 0?(Vt=Fi(L,et,gt),Wt.programVariants.set(Qt,Vt)):(Wt.currentProgram=Vt,Wt.uniformsList=null,Wt.outputColorSpace=lt,Wt.toneMapping=ht),Vt}function Ea(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=ls.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Oi(L,et){let gt=ie.get(L);gt.outputColorSpace=et.outputColorSpace,gt.batching=et.batching,gt.batchingColor=et.batchingColor,gt.instancing=et.instancing,gt.instancingColor=et.instancingColor,gt.instancingMorph=et.instancingMorph,gt.skinning=et.skinning,gt.morphTargets=et.morphTargets,gt.morphNormals=et.morphNormals,gt.morphColors=et.morphColors,gt.morphTargetsCount=et.morphTargetsCount,gt.numClippingPlanes=et.numClippingPlanes,gt.numIntersection=et.numClipIntersection,gt.vertexAlphas=et.vertexAlphas,gt.vertexTangents=et.vertexTangents,gt.toneMapping=et.toneMapping}function vs(L,et,gt,lt,ht){et.isScene!==!0&&(et=Tt),de.resetTextureUnits();let Wt=et.fog,Qt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?et.environment:null,Vt=R===null?w.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pe.workingColorSpace,Jt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,ee=k.get(lt.envMap||Qt,Jt),me=lt.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Ce=!!gt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ne=!!gt.morphAttributes.position,be=!!gt.morphAttributes.normal,$e=!!gt.morphAttributes.color,ze=mi;lt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ze=w.toneMapping);let D=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Q=D!==void 0?D.length:0,V=ie.get(lt),tt=S.state.lights;if(z===!0&&(Y===!0||L!==$)){let Kt=L===$&&lt.id===O;Mt.setState(lt,L,Kt)}let it=!1,ft=!1;lt.version===V.__version?V.needsLights&&V.lightsStateVersion!==tt.state.version||ht.isBatchedMesh&&V.batching===!1||!ht.isBatchedMesh&&V.batching===!0||ht.isBatchedMesh&&V.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&V.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&V.instancing===!1||!ht.isInstancedMesh&&V.instancing===!0||ht.isSkinnedMesh&&V.skinning===!1||!ht.isSkinnedMesh&&V.skinning===!0||ht.isInstancedMesh&&V.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&V.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&V.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&V.instancingMorph===!1&&ht.morphTexture!==null||V.envMap!==ee||lt.fog===!0&&V.fog!==Wt||V.numClippingPlanes!==void 0&&(V.numClippingPlanes!==Mt.numPlanes||V.numIntersection!==Mt.numIntersection)||V.vertexAlphas!==me||V.vertexTangents!==Ce||V.morphTargets!==ne||V.morphNormals!==be||V.morphColors!==$e||V.morphTargetsCount!==Q||V.numLightProbeGrids!==ba(S.state.lightProbeGridArray)?it=!0:(V.outputColorSpace!==Vt||V.toneMapping!==ze)&&(ft=!0):(it=!0,V.__version=lt.version);let wt=V.currentProgram;(it===!0||ft===!0)&&(wt=ft===!0?Nl(lt,et,ht,Vt,ze):Fi(lt,et,ht),A&&lt.isNodeMaterial&&A.onUpdateProgram(lt,wt,V));let Ot=!1,Pt=!1,Nt=!1,Xt=wt.getUniforms(),It=V.uniforms;if(Ut.useProgram(wt.program)&&(Ot=!0,Pt=!0,Nt=!0),lt.id!==O&&(O=lt.id,Pt=!0),Ot||$!==L){Ut.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Xt.setValue(W,"projectionMatrix",L.projectionMatrix),Xt.setValue(W,"viewMatrix",L.matrixWorldInverse);let ue=Xt.map.cameraPosition;ue!==void 0&&ue.setValue(W,yt.setFromMatrixPosition(L.matrixWorld)),se.logarithmicDepthBuffer&&Xt.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Xt.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),$!==L&&($=L,Pt=!0,Nt=!0)}if(V.needsLights&&(tt.state.sunShadowMap.length>0&&Xt.setValue(W,"sunShadowMap",tt.state.sunShadowMap,de),tt.state.directionalShadowMap.length>0&&Xt.setValue(W,"directionalShadowMap",tt.state.directionalShadowMap,de),tt.state.spotShadowMap.length>0&&Xt.setValue(W,"spotShadowMap",tt.state.spotShadowMap,de),tt.state.pointShadowMap.length>0&&Xt.setValue(W,"pointShadowMap",tt.state.pointShadowMap,de)),ht.isSkinnedMesh){Xt.setOptional(W,ht,"bindMatrix"),Xt.setOptional(W,ht,"bindMatrixInverse");let Kt=ht.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Xt.setValue(W,"boneTexture",Kt.boneTexture,de))}ht.isBatchedMesh&&(Xt.setOptional(W,ht,"batchingTexture"),Xt.setValue(W,"batchingTexture",ht._matricesTexture,de),Xt.setOptional(W,ht,"batchingIdTexture"),Xt.setValue(W,"batchingIdTexture",ht._indirectTexture,de),Xt.setOptional(W,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Xt.setValue(W,"batchingColorTexture",ht._colorsTexture,de));let mt=gt.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&St.update(ht,gt,wt),(Pt||V.receiveShadow!==ht.receiveShadow)&&(V.receiveShadow=ht.receiveShadow,Xt.setValue(W,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&et.environment!==null&&(It.envMapIntensity.value=et.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=y_()),Pt){if(Xt.setValue(W,"toneMappingExposure",w.toneMappingExposure),V.needsLights&&wa(It,Nt),Wt&&lt.fog===!0&&Bt.refreshFogUniforms(It,Wt),Bt.refreshMaterialUniforms(It,lt,at,j,S.state.transmissionRenderTarget[L.id]),V.needsLights&&V.numLightProbeGrids>0){let Kt=v,ue=0;for(let Ee of S.state.lightProbeGridArray)Ee.texture!==null&&(Kt.textures[ue]=Ee.texture,Kt.min[ue]=Ee.boundingBox.min,Kt.max[ue]=Ee.boundingBox.max,Kt.resolution[ue]=Ee.resolution,ue++);for(let Ee in Kt)Kt[Ee].length=ue;It.probesSH.value=Kt.textures,It.probesMin.value=Kt.min,It.probesMax.value=Kt.max,It.probesResolution.value=Kt.resolution}ls.upload(W,Ea(V),It,de)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ls.upload(W,Ea(V),It,de),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Xt.setValue(W,"center",ht.center),Xt.setValue(W,"modelViewMatrix",ht.modelViewMatrix),Xt.setValue(W,"normalMatrix",ht.normalMatrix),Xt.setValue(W,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let Kt=lt.uniformsGroups;for(let ue=0,Ee=Kt.length;ue<Ee;ue++){let Ie=Kt[ue];ae.update(Ie,wt),ae.bind(Ie,wt)}}return wt}function wa(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.sunLights.needsUpdate=et,L.sunLightShadows.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Ta(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,et,gt){let lt=ie.get(L);lt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),ie.get(L.texture).__webglTexture=et,ie.get(L.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:gt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,et){let gt=ie.get(L);gt.__webglFramebuffer=et,gt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,gt=0){R=L,G=et,N=gt;let lt=null,ht=!1,Wt=!1;if(L){let Vt=ie.get(L);if(Vt.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(W.FRAMEBUFFER,Vt.__webglFramebuffer),q.copy(L.viewport),ot.copy(L.scissor),ut=L.scissorTest,Ut.viewport(q),Ut.scissor(ot),Ut.setScissorTest(ut),O=-1;return}else if(Vt.__webglFramebuffer===void 0)de.setupRenderTarget(L);else if(Vt.__hasExternalTextures)de.rebindTextures(L,ie.get(L.texture).__webglTexture,ie.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let me=L.depthTexture;if(Vt.__boundDepthTexture!==me){if(me!==null&&ie.has(me)&&(L.width!==me.image.width||L.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(L)}}let Jt=L.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Wt=!0);let ee=ie.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ee[et])?lt=ee[et][gt]:lt=ee[et],ht=!0):L.samples>0&&de.useMultisampledRTT(L)===!1?lt=ie.get(L).__webglMultisampledFramebuffer:Array.isArray(ee)?lt=ee[gt]:lt=ee,q.copy(L.viewport),ot.copy(L.scissor),ut=L.scissorTest}else q.copy(Et).multiplyScalar(at).floor(),ot.copy(jt).multiplyScalar(at).floor(),ut=rt;if(gt!==0&&(lt=F),Ut.bindFramebuffer(W.FRAMEBUFFER,lt)&&Ut.drawBuffers(L,lt),Ut.viewport(q),Ut.scissor(ot),Ut.setScissorTest(ut),ht){let Vt=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+et,Vt.__webglTexture,gt)}else if(Wt){let Vt=et;for(let Jt=0;Jt<L.textures.length;Jt++){let ee=ie.get(L.textures[Jt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Jt,ee.__webglTexture,gt,Vt)}}else if(L!==null&&gt!==0){let Vt=ie.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Vt.__webglTexture,gt)}O=-1};function vi(L){let et=ie.get(L);return(et.__readFormat!==L.format||et.__readType!==L.type)&&(et.__readFormat=L.format,et.__readType=L.type,et.__formatReadable=se.textureFormatReadable(L.format),et.__typeReadable=se.textureTypeReadable(L.type)),et}this.readRenderTargetPixels=function(L,et,gt,lt,ht,Wt,Qt,Vt=0){if(!(L&&L.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qt!==void 0&&(Jt=Jt[Qt],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Ut.bindFramebuffer(W.FRAMEBUFFER,Jt);try{let ee=L.textures[Vt],me=ee.format,Ce=ee.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Vt);let ne=vi(ee);if(ne.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-lt&&gt>=0&&gt<=L.height-ht&&W.readPixels(et,gt,lt,ht,Ft.convert(me),Ft.convert(Ce),Wt)}finally{let ee=R!==null?ie.get(R).__webglFramebuffer:null;Ut.bindFramebuffer(W.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(L,et,gt,lt,ht,Wt,Qt,Vt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Qt!==void 0&&(Jt=Jt[Qt],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(et>=0&&et<=L.width-lt&&gt>=0&&gt<=L.height-ht){Ut.bindFramebuffer(W.FRAMEBUFFER,Jt);let ee=L.textures[Vt],me=ee.format,Ce=ee.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Vt);let ne=vi(ee);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,be),W.bufferData(W.PIXEL_PACK_BUFFER,Wt.byteLength,W.STREAM_READ),W.readPixels(et,gt,lt,ht,Ft.convert(me),Ft.convert(Ce),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let $e=R!==null?ie.get(R).__webglFramebuffer:null;Ut.bindFramebuffer(W.FRAMEBUFFER,$e);let ze=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ou(W,ze,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,be),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Wt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(be),W.deleteSync(ze),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,et=null,gt=0){let lt=Math.pow(2,-gt),ht=Math.floor(L.image.width*lt),Wt=Math.floor(L.image.height*lt),Qt=et!==null?et.x:0,Vt=et!==null?et.y:0;de.setTexture2D(L,0),W.copyTexSubImage2D(W.TEXTURE_2D,gt,0,0,Qt,Vt,ht,Wt),Ut.unbindTexture()},this.copyTextureToTexture=function(L,et,gt=null,lt=null,ht=0,Wt=0){let Qt,Vt,Jt,ee,me,Ce,ne,be,$e,ze=L.isCompressedTexture?L.mipmaps[Wt]:L.image;if(gt!==null)Qt=gt.max.x-gt.min.x,Vt=gt.max.y-gt.min.y,Jt=gt.isBox3?gt.max.z-gt.min.z:1,ee=gt.min.x,me=gt.min.y,Ce=gt.isBox3?gt.min.z:0;else{let Xt=Math.pow(2,-ht);Qt=Math.floor(ze.width*Xt),Vt=Math.floor(ze.height*Xt),L.isDataArrayTexture?Jt=ze.depth:L.isData3DTexture?Jt=Math.floor(ze.depth*Xt):Jt=1,ee=0,me=0,Ce=0}lt!==null?(ne=lt.x,be=lt.y,$e=lt.z):(ne=0,be=0,$e=0);let D=Ft.convert(et.format),Q=Ft.convert(et.type),V;et.isData3DTexture?(de.setTexture3D(et,0),V=W.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(de.setTexture2DArray(et,0),V=W.TEXTURE_2D_ARRAY):(de.setTexture2D(et,0),V=W.TEXTURE_2D),Ut.activeTexture(W.TEXTURE0),Ut.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,et.flipY),Ut.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Ut.pixelStorei(W.UNPACK_ALIGNMENT,et.unpackAlignment);let tt=Ut.getParameter(W.UNPACK_ROW_LENGTH),it=Ut.getParameter(W.UNPACK_IMAGE_HEIGHT),ft=Ut.getParameter(W.UNPACK_SKIP_PIXELS),wt=Ut.getParameter(W.UNPACK_SKIP_ROWS),Ot=Ut.getParameter(W.UNPACK_SKIP_IMAGES);Ut.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),Ut.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),Ut.pixelStorei(W.UNPACK_SKIP_PIXELS,ee),Ut.pixelStorei(W.UNPACK_SKIP_ROWS,me),Ut.pixelStorei(W.UNPACK_SKIP_IMAGES,Ce);let Pt=L.isDataArrayTexture||L.isData3DTexture,Nt=et.isDataArrayTexture||et.isData3DTexture;if(L.isDepthTexture){let Xt=ie.get(L),It=ie.get(et),mt=ie.get(Xt.__renderTarget),Kt=ie.get(It.__renderTarget);Ut.bindFramebuffer(W.READ_FRAMEBUFFER,mt.__webglFramebuffer),Ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ue=0;ue<Jt;ue++)Pt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(L).__webglTexture,ht,Ce+ue),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(et).__webglTexture,Wt,$e+ue)),W.blitFramebuffer(ee,me,ee+Qt,me+Vt,ne,be,ne+Qt,be+Vt,W.DEPTH_BUFFER_BIT,W.NEAREST);Ut.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ht!==0||L.isRenderTargetTexture||ie.has(L)){let Xt=ie.get(L),It=ie.get(et);Ut.bindFramebuffer(W.READ_FRAMEBUFFER,C),Ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let mt=0;mt<Jt;mt++)Pt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.__webglTexture,ht,Ce+mt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Xt.__webglTexture,ht),Nt?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,Wt,$e+mt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,Wt),ht!==0?W.blitFramebuffer(ee,me,ee+Qt,me+Vt,ne,be,ne+Qt,be+Vt,W.COLOR_BUFFER_BIT,W.NEAREST):Nt?W.copyTexSubImage3D(V,Wt,ne,be,$e+mt,ee,me,Qt,Vt):W.copyTexSubImage2D(V,Wt,ne,be,ee,me,Qt,Vt);Ut.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Nt?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(V,Wt,ne,be,$e,Qt,Vt,Jt,D,Q,ze.data):et.isCompressedArrayTexture?W.compressedTexSubImage3D(V,Wt,ne,be,$e,Qt,Vt,Jt,D,ze.data):W.texSubImage3D(V,Wt,ne,be,$e,Qt,Vt,Jt,D,Q,ze):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Wt,ne,be,Qt,Vt,D,Q,ze.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Wt,ne,be,ze.width,ze.height,D,ze.data):W.texSubImage2D(W.TEXTURE_2D,Wt,ne,be,Qt,Vt,D,Q,ze);Ut.pixelStorei(W.UNPACK_ROW_LENGTH,tt),Ut.pixelStorei(W.UNPACK_IMAGE_HEIGHT,it),Ut.pixelStorei(W.UNPACK_SKIP_PIXELS,ft),Ut.pixelStorei(W.UNPACK_SKIP_ROWS,wt),Ut.pixelStorei(W.UNPACK_SKIP_IMAGES,Ot),Wt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&W.generateMipmap(V),Ut.unbindTexture()},this.initRenderTarget=function(L){ie.get(L).__webglFramebuffer===void 0&&de.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?de.setTextureCube(L,0):L.isData3DTexture?de.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?de.setTexture2DArray(L,0):de.setTexture2D(L,0),Ut.unbindTexture()},this.resetState=function(){G=0,N=0,R=null,Ut.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Rf={type:"change"},hh={type:"start"},If={type:"end"},Tl=new Ci,Cf=new En,M_=Math.cos(70*zn.DEG2RAD),ln=new Z,Cn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,Al=class extends la{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Nn,this._lastTargetPosition=new Z,this._quat=new Nn().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new is,this._sphericalDelta=new is,this._scale=1,this._panOffset=new Z,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new Z,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=S_.bind(this),this._onPointerUp=E_.bind(this),this._onContextMenu=P_.bind(this),this._onMouseWheel=A_.bind(this),this._onKeyDown=R_.bind(this),this._onTouchStart=C_.bind(this),this._onTouchMove=I_.bind(this),this._onMouseDown=w_.bind(this),this._onMouseMove=T_.bind(this),this._interceptControlDown=L_.bind(this),this._interceptControlUp=D_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rf),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),r<-Math.PI?r+=Cn:r>Math.PI&&(r-=Cn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ln.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new Z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tl.origin.copy(this.object.position),Tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tl.direction))<M_?this.object.lookAt(this.target):(Cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tl.intersectPlane(Cf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(Rf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;ln.copy(r).sub(this.target);let s=ln.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function S_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function b_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function E_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(If),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function w_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case Jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case Jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(hh)}function T_(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function A_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(hh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(If))}function R_(i){this.enabled!==!1&&this._handleKeyDown(i)}function C_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case si.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case si.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(hh)}function I_(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function P_(i){this.enabled!==!1&&i.preventDefault()}function L_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var uh=new En,Rl=new fr,us=new At,fh=new Z,Cl=class extends Al{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Jn.PAN,MIDDLE:Jn.DOLLY,RIGHT:Jn.ROTATE},this.touches={ONE:si.PAN,TWO:si.DOLLY_ROTATE},this._panWorldStart=new Z}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;uh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();us.x=(t.clientX-n.left)/n.width*2-1,us.y=-((t.clientY-n.top)/n.height)*2+1,Rl.setFromCamera(us,this.object),Rl.ray.intersectPlane(uh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();us.x=(t.clientX-n.left)/n.width*2-1,us.y=-((t.clientY-n.top)/n.height)*2+1,Rl.setFromCamera(us,this.object),Rl.ray.intersectPlane(uh,fh)&&(fh.sub(this._panWorldStart),this._panOffset.copy(fh).negate(),this.update())}};var Il=class extends hr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new fn;t.deleteAttribute("uv");let e=new Ji({side:_n}),n=new Ji,r=new aa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new xe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new nn(t,n,6),o=new Ge;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new xe(t,fs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new xe(t,fs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new xe(t,fs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new xe(t,fs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new xe(t,fs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new xe(t,fs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function fs(i){return new ea({color:0,emissive:16777215,emissiveIntensity:i})}function tr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let m=i[h],p=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in m.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(m.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in m.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(m.morphAttributes[d]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=m.index.count;else if(m.attributes.position!==void 0)d=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,m=[];for(let p=0;p<i.length;++p){let u=i[p].index;for(let d=0;d<u.count;++d)m.push(u.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(m)}for(let h in s){let m=Pf(s[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(let h in a){let m=a[h][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<m;++p){let u=[];for(let E=0;E<a[h].length;++E)u.push(a[h][E][p]);let d=Pf(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Pf(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Dn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let m=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let E=h.getComponent(p,d);o.setComponent(p+m,d,E)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function Df(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],m=["getX","getY","getZ","getW"],p=t*.5,u=Math.log10(1/t),d=Math.pow(10,u),E=p*d;for(let _=0;_<s;_++){let M=n?n.getX(_):_,y="";for(let v=0,b=o.length;v<b;v++){let S=o[v],g=i.getAttribute(S),x=g.itemSize;for(let I=0;I<x;I++)y+=`${Math.trunc(g[m[I]](M)*d+E)},`}y in e?h.push(e[y]):(l.push(M),e[y]=a,h.push(a),a++)}let f=i.clone();for(let _ in i.attributes)f.setAttribute(_,Lf(i.attributes[_],l,c));for(let _ in i.morphAttributes)f.morphAttributes[_]=i.morphAttributes[_].map(M=>Lf(M,l,c));return f.setIndex(h),f}function Lf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var gh={aniso:8,scene:null};function kn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function ce(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new Vs(a);return o.colorSpace=mn,o.anisotropy=gh.aniso,o.wrapS=o.wrapT=s?Xn:Wr,o.repeat.set(n||1,r||1),o}function te(i,t){var e=new Ji(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function mh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function Ff(i,t,e){var n=mh(t,i),r=mh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Pl=new oe;function Le(){this.p=[],this.n=[],this.c=[]}Le.prototype={tri:function(i,t,e,n){var r=Ff(i,t,e);Pl.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Pl.r,Pl.g,Pl.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],m=[i,e,s],p=[i,n,r],u=[t,n,r],d=[t,n,s],E=[i,n,s];return this.quad(m,h,d,E,a),this.quad(c,l,p,u,a),this.quad(h,c,u,d,a),this.quad(l,m,E,p,a),this.quad(E,d,u,p,o||a),this.quad(l,c,h,m,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=mh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(p){return p/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],m=function(p,u,d){return[p[0]+l[0]*u+h[0]*d,p[1]+l[1]*u+h[1]*d,p[2]+l[2]*u+h[2]*d]};return this.quad(m(i,-1,-1),m(i,1,-1),m(t,1,-1),m(t,-1,-1),n),this.quad(m(i,1,-1),m(i,1,1),m(t,1,1),m(t,1,-1),n),this.quad(m(i,1,1),m(i,-1,1),m(t,-1,1),m(t,1,1),n),this.quad(m(i,-1,1),m(i,-1,-1),m(t,-1,-1),m(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Ve;t.setAttribute("position",new he(this.p,3)),t.setAttribute("normal",new he(this.n,3)),t.setAttribute("color",new he(this.c,3));var e=new xe(t,te("#ffffff",Object.assign({vertexColors:!0,side:fe,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Re(){this.p=[],this.n=[],this.u=[]}Re.prototype={tri:function(i,t,e,n,r,s){var a=Ff(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Ve;e.setAttribute("position",new he(this.p,3)),e.setAttribute("normal",new he(this.n,3)),e.setAttribute("uv",new he(this.u,2));var n=new xe(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var dh=null,Nf={};function ds(i){return dh=dh||ce(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),Nf[i]=Nf[i]||te(i,{map:dh,transparent:!0,depthWrite:!1,side:fe,roughness:.6})}var ph=null,Uf={};function Of(i){return ph=ph||ce(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),Uf[i]=Uf[i]||te(i,{map:ph,transparent:!0,alphaTest:.35,side:fe,roughness:.8})}function qe(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var dt=13,He="#f1efea";var yr="#38342f",Gn="#d17c1f",Dl="#c4232a";function Vn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function In(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}In.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function m(B,G,N,R){Vn(s,h.x(B),h.y(R),(G-B)*r,(R-N)*r,n.dark)}function p(B,G,N,R,O){h.rect(B,G,N,R,O)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,p(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;m(t-o/2,t-o/2+u-.2,l+2.6,l+8),m(t-o/2,t-o/2+u-.2,l+8.35,l+c),p(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),m(t-o/2+u+.1,t+o/2,l+.1,l+8),m(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,p(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var d=o*.38,E=n.flip?t+o/2-d:t-o/2,f=n.flip?t-o/2:t-o/2+d+.45;m(E,E+d,l+2.7,l+7.7),m(E,E+d,l+8.15,l+c),m(E,E+d,l+.2,l+2.3),m(f,f+o-d-.45,l+.2,l+2.3),m(f,f+o-d-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,p(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),p(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var _=0;_<3;_++){var M=t-o/2+_*o/3+(_?.22:0),y=t-o/2+(_+1)*o/3-(_<2?.22:0);m(M,y,l+.2,l+2.3),m(M,y,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,p(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,b=t-v/2-.35,S=t+v/2+.35;m(t-o/2,b,l+.2,l+3.1),m(t-o/2,b,l+3.6,l+c),m(S,t+o/2,l+.2,l+3.1),m(S,t+o/2,l+3.6,l+c),m(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),m(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),m(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,p(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var g=o*.46,x=n.flip?t+o/2-g:t-o/2,I=n.flip?t-o/2:t-o/2+g+.4,w=o-g-.4;m(x+.35,x+g-.35,l+.4,l+3.1),m(x+.35,x+g-.35,l+3.6,l+8.2),m(x+.35,x+g-.35,l+8.8,l+c-.2),m(I,I+w,l+.2,l+3.1),m(I,I+w,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,p(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var T=n.md;T?(m(t-o/2,t+o/2,T+.2,n.y1),n.two?(m(t-o/2,t-.18,n.y0,T-.2),m(t+.18,t+o/2,n.y0,T-.2)):m(t-o/2,t+o/2,n.y0,T-.2)):(m(t-o/2,t-.18,n.y0,n.y1),m(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,p(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),m(t-o/2,t-.2,e+4,e+10.2),m(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,p(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var A=0;A<3;A++){var F=t-o/2+A*o/3+.18,C=F+o/3-.36;m(F,C,e+1,e+3.6),m(F,C,e+3.95,e+9),m(F,C,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,p(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),m(t-o/2,t-.15,e+1.8,e+8),m(t+.15,t+o/2,e+1.8,e+8),m(t-o/2,t-.15,e+8.35,e+10.8),m(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Vn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Vn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Vn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=kn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return ce(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};function er(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*dt,l=new Le,c={},h=new Ge,m=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var p={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return p.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),m.push(u),i.register(i.obj||t,u),u):null},p.rail=function(u){return c[u]=c[u]||new Re},p.sideU=function(u,d){return(u>0?d-.5:.5-d)*s},p.side=function(u,d,E,f){var _=new In(s,o,f||0,r);E(_);var M=null,y=new Re,v=o+(f||0),b={P:_,T:y,uv:function(S,g){return[S/s,g/v]},q:function(S,g,x,I,w){var T=function(F){return u>0?F-s/2:s/2-F},A=d+(u>0?w||0:-(w||0));y.quad([T(S),x,A],[T(g),x,A],[T(g),I,A],[T(S),I,A],b.uv(S,x),b.uv(g,x),b.uv(g,I),b.uv(S,I))},t:function(S,g,x,I){var w=function(A){return u>0?A-s/2:s/2-A},T=d+(u>0?I:-I);y.tri([w(S[0]),S[1],T],[w(g[0]),g[1],T],[w(x[0]),x[1],T],b.uv(S[0],S[1]),b.uv(g[0],g[1]),b.uv(x[0],x[1]))},done:function(S){p.add(y.mesh(te("#ffffff",Object.assign({map:_.tex(),side:fe,roughness:.7},S||{}))))}};return b},p.balcony=function(u,d,E,f,_,M,y,v){v=v||{};var b=u>0?d-s/2:s/2-d,S=u*a/2,g=u*(a/2+_),x=p.rail(y||n.rail||"#2f3133");l.box(b-f/2,b+f/2,E-1.3,E,Math.min(S,g),Math.max(S,g),M),qe(x,[b-f/2,E,g-u*.2],[b+f/2,E,g-u*.2],4.7),v.open||(qe(x,[b-f/2,E,S],[b-f/2,E,g],4.7),qe(x,[b+f/2,E,S],[b+f/2,E,g],4.7))},p.fin=function(u,d,E,f,_,M,y){var v=u>0?d-s/2:s/2-d,b=u*a/2,S=u*(a/2+_);y=y||.9,l.box(v-y/2,v+y/2,E,f,Math.min(b,S),Math.max(b,S),M)},p.entrance=function(u,d,E,f){f=f||{};var _=u>0?d-s/2:s/2-d,M=u*a/2,y=f.d||7,v=f.w||12,b=function(g){return M+u*g},S=function(g,x,I,w,T,A,F,C){l.box(g,x,I,w,Math.min(b(T),b(A)),Math.max(b(T),b(A)),F,C)};S(_-v/2,_+v/2,E+11.2,E+12.1,0,y,f.canopy||"#2f3235"),f.posts&&(S(_-v/2,_-v/2+.7,E,E+11.2,y-.8,y,f.posts),S(_+v/2-.7,_+v/2,E,E+11.2,y-.8,y,f.posts)),S(_-v/2-1,_+v/2+1,E,E+1.1,0,y+.6,"#c9c5bc","#d9d5cc"),S(_-v/2-1,_+v/2+1,E,E+.55,y+.6,y+2.2,"#bdb9b0","#cfcbc2"),f.side&&(S(_-v/2-.2,_-v/2+.8,E,E+12,0,1.6,f.side),S(_+v/2-.8,_+v/2+.2,E,E+12,0,1.6,f.side))},p.roof=function(u){var d=u.x0===void 0?-s/2:u.x0,E=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,_=u.E||o,M=u.rh,y=1.1,v=new Re,b=a/2,S=M/b,g=_-f*S+.9,x=_+M+.9,I=d-(u.end0||0),w=E+(u.end1||0);function T(A,F,C,B,G,N){var R=Math.hypot(F[0]-A[0],F[1]-A[1],F[2]-A[2]),O=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]);N=N||[[0,0],[R/10,0],[R/10,O/10],[0,O/10]],v.quad(A,F,C,B,N[0],N[1],N[2],N[3]),l.skirt(A,F,C,B,y,G||u.edge||"#5b5550")}[1,-1].forEach(function(A){var F=(u.gables||[]).filter(function(R){return R.sd===A}).sort(function(R,O){return R.x-O.x}),C=[I];F.forEach(function(R){R.kn!==void 0&&C.push(R.x-R.hw-.2,R.x+R.hw+.2)}),C.push(w);for(var B=0;B+1<C.length;B++){var G=B%2?b-.6:b+f,N=B%2?_+.6*S+.9:g;C[B+1]-C[B]>.3&&T([C[B],N,A*G],[C[B+1],N,A*G],[C[B+1],x,0],[C[B],x,0]),!(B%2)&&u.gutter&&l.box(C[B],C[B+1],g-1.5,g-.4,Math.min(A*(b+f),A*(b+f+.8)),Math.max(A*(b+f),A*(b+f+.8)),u.gutter)}F.forEach(function(R){var O=R.kn||0,$=R.h,q=R.dy||0,ot=R.eo||3.2,ut=A*(b+5),J=$/R.hw,U=Math.min(x,_+q+O+$+1.5),K=_+q+O,j=U-J*(R.hw+ot),at=function(Lt){return A*Math.max(0,(x-Lt)/S-.5)},pt=Math.hypot(R.hw+ot,U-j)/10;K>_&&[-1,1].forEach(function(Lt){var Et=R.x+Lt*R.hw,jt=Math.max(0,b-(K-_)/S);l.tri([Et,_,A*b],[Et,K,A*b],[Et,K,A*jt],R.col||"#46474a")}),[-1,1].forEach(function(Lt){var Et=at(j),jt=at(U),rt=R.x+Lt*(R.hw+ot);T([rt,j,ut],[R.x,U,ut],[R.x,U,jt],[rt,j,Et],R.edge,[[0,0],[0,pt],[Math.abs(ut-jt)/10,pt],[Math.abs(ut-Et)/10,0]])})})}),p.add(v.mesh(te(u.color,{map:i.roofTex(u.tex||"tile"),side:fe,roughness:u.rough||.85,metalness:u.metal||0})))},p.end=function(u,d){var E=u*s/2,f=d.E||o,_=d.rh||0,M=d.y0===void 0?-e.z:d.y0,y=a/2,v=_/y,b=d.par?2:0;if(l.quad([E,M,y],[E,M,-y],[E,f+b,-y],[E,f+b,y],d.col),_&&l.tri([E,f+b,-y],[E,f+_+b,0],[E,f+b,y],d.col),d.plinth){var S=E+u*.15;l.quad([S,M,y],[S,M,-y],[S,d.ph||8,-y],[S,d.ph||8,y],d.plinth)}d.num&&p.num(d.num,E+u*.5,f-(d.ny||6),d.nz===void 0?y-9:d.nz,u,d.ns),d.par&&[-1,1].forEach(function(g){var x=y+(d.pe===void 0?1.4:d.pe),I=f+b-(x-y)*v;l.slab([E-u*1.5,I,g*x],[E+u*.02,I,g*x],[E+u*.02,f+_+b,0],[E-u*1.5,f+_+b,0],3.4,d.col),l.slab([E-u*1.8,I+.75,g*(x+.2)],[E+u*.5,I+.75,g*(x+.2)],[E+u*.5,f+_+b+.75,0],[E-u*1.8,f+_+b+.75,0],.75,d.par)})},p.num=function(u,d,E,f,_,M){M=M||1;var y=new xe(new gn(11.6*M,8.7*M),te("#ffffff",{map:i.numTex(u),transparent:!0,side:fe}));y.position.set(d,E,f),y.rotation.y=_*Math.PI/2,y.castShadow=!1,y.userData.keep=1,p.add(y)},p.chimney=function(u,d,E,f,_,M,y){var v=(n.rh||14)/(a/2),b=o+(n.rh||14)-Math.abs(d)*v;if(l.box(u-E/2,u+E/2,b-6,b+_,d-f/2,d+f/2,M),l.box(u-E/2-.5,u+E/2+.5,b+_,b+_+.9,d-f/2-.5,d+f/2+.5,y||"#3a3634"),i.brick&&M==="#8a5a48")for(var S=-E/2+.8;S<E/2;S+=1.6)l.box(u+S-.2,u+S+.2,b-5,b+_,d-f/2-.12,d+f/2+.12,"#5d3b30")},p.terraces=function(u,d,E,f){f=f||{};var _=f.y||0,M=u*a/2,y=function(v,b,S,g,x,I,w,T){var A=M+u*x,F=M+u*I;l.box(Math.min(v,b),Math.max(v,b),S,g,Math.min(A,F),Math.max(A,F),w,T)};d.forEach(function(v){var b=p.sideU(u,v[0]),S=p.sideU(u,v[1]),g=Math.max(1,Math.round(Math.abs(S-b)/(f.step||16)));y(b,S,_,_+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&y(b,S,_,_+.85,f.deck||5,E,"#6d9a4a","#79a854");for(var x=0;x<=g;x++){var I=b+(S-b)*x/g;y(I-.35,I+.35,_,_+(f.ph||5),0,f.pd||E,f.part||"#e9e7e2")}f.hedge&&y(b,S,_,_+f.hedge,E-2.8,E,"#47702f","#5a8a3a"),f.front&&qe(p.rail(f.front),[b,_+.8,M+u*E],[S,_+.8,M+u*E],f.fh||4.6)})},p.cage=function(u,d,E,f){var _=u*s/2,M="#34373a",y=function(g){return _+u*g},v=function(g,x,I,w,T,A){l.box(Math.min(y(g),y(x)),Math.max(y(g),y(x)),I,w,T,A,M)};[-1.1,1.1].forEach(function(g){v(1,1.35,E,f,d+g-.16,d+g+.16)});for(var b=E+1;b<f;b+=1.5)v(1.05,1.25,b,b+.22,d-1.1,d+1.1);for(var S=E+8;S<=f;S+=3.4)v(1,4,S,S+.3,d-1.7,d-1.45),v(1,4,S,S+.3,d+1.45,d+1.7),v(3.8,4.05,S,S+.3,d-1.7,d+1.7);[-1.6,0,1.6].forEach(function(g){v(3.8,4.05,E+8,f,d+g-.12,d+g+.12)})},p.fire=function(u,d,E,f,_){var M=u*s/2,y="#2b2e32",v=function(C){return M+u*C},b=6.4,S=3.1,g=function(C,B,G,N,R,O){l.box(Math.min(v(C),v(B)),Math.max(v(C),v(B)),G,N,Math.min(R,O),Math.max(R,O),y)},x=function(C,B,G,N,R,O,$){l.bar([v(C),B,G],[v(N),R,O],$,y)};function I(C,B,G,N,R,O){O=O===void 0?R:O,[2.4,4.6].forEach(function(K){x(C,R+K,B,G,O+K,N,.3)});for(var $=0,q=Math.max(1,Math.round(Math.hypot(G-C,N-B)/5));$<=q;$++){var ot=$/q,ut=C+(G-C)*ot,J=B+(N-B)*ot,U=R+(O-R)*ot;x(ut,U,J,ut,U+4.7,J,.32)}}function w(C,B){x(.2,B-6,C,b-.5,B-.4,C,.5)}if(f.length<2){g(.2,b,f[0]-.5,f[0],d,E),I(b,d,b,E,f[0]),I(.3,d,b,d,f[0]),I(.3,E,b,E,f[0]),w(d+1,f[0]),w(E-1,f[0]);return}var T=_>0?d:E,A=_>0?E:d,F=A>T?1:-1;f.forEach(function(C,B){if(!B){g(.2,b,C-.5,C,T-F*1,T+F*8.5),I(b,T-F,b,T+F*4.5,C),I(.3,T-F,b,T-F,C),I(.3,T+F*8.5,S,T+F*8.5,C),w(T,C),w(T+F*7.5,C);return}g(.2,S,C-.5,C,T,A),g(S,b,C-.5,C,A-F*9,A),I(b,A-F*9,b,A,C),I(.3,A,b,A,C),I(S,T+F*6,S,A-F*9,C),w(A-F,C),w(A-F*8,C),B<f.length-1?(g(S,b,C-.5,C,T,T+F*5.5),I(b,T,b,T+F*5,C),I(.3,T,b,T,C),w(T+F,C)):I(.3,T,S,T,C);for(var G=f[B-1],N=T+F*5.2,R=A-F*9,O=9,$=0;$<O;$++){var q=($+.5)/O,ot=N+(R-N)*q,ut=G+(C-G)*q;g(S+.3,b-.2,ut,ut+.3,ot-.8,ot+.8)}[S+.25,b-.15].forEach(function(J){x(J,G,N,J,C,R,.5)}),I(b-.15,N,b-.15,R,G,C)})},p.pit=function(u,d,E,f,_){var M=u*s/2,y=function(x){return M+u*x},v=f-E,b=new Re,S=ce(Math.round(v*7),Math.round(d*7),function(x,I,w){x.fillStyle="#2f3132",x.fillRect(0,0,I,w),_.forEach(function(T){for(var A=Math.max(4,Math.round(Math.abs(T[1]-T[0])/1.7)),F=T[1]>T[0]?1:-1,C=Math.abs(T[1]-T[0])/A,B=0;B<A;B++){var G=1-B/A,N=Math.round(62+118*G),R=T[0]-E+F*B*C;x.fillStyle="rgb("+N+","+Math.round(N*.97)+","+Math.round(N*.92)+")",x.fillRect(Math.min(R,R+F*C)*7,0,C*7+1,w),x.fillStyle="rgba(0,0,0,.35)",x.fillRect((F>0?R+C-.3:R-C)*7,0,2,w)}})},1,1,!0);b.quad([y(.1),.66,E],[y(.1),.66,f],[y(d),.66,f],[y(d),.66,E],[0,0],[1,0],[1,1],[0,1]),p.add(b.mesh(te("#ffffff",{map:S,side:fe}),!1)),l.box(Math.min(y(d),y(d+.8)),Math.max(y(d),y(d+.8)),0,1.3,E,f,"#a7a299","#b9b4aa");var g=p.rail("#2b2e32");qe(g,[y(d+.4),1.2,E],[y(d+.4),1.2,f],4.4),[E,f].forEach(function(x){_.some(function(I){return Math.abs(I[0]-x)<4})||(l.box(Math.min(y(0),y(d)),Math.max(y(0),y(d)),0,1.3,x-.4,x+.4,"#a7a299"),qe(g,[y(.2),1.2,x],[y(d+.4),1.2,x],4.4))})},p.stack=function(u,d,E,f,_,M,y,v){var b=a/2,S=n.rh,g=d*(E-_/2),x=d*(E+_/2),I=o+S*(1-(E+_/2)/b)-1,w=o+S+M;if(l.box(u-f/2,u+f/2,I,w,Math.min(g,x),Math.max(g,x),y),l.box(u-f/2-.5,u+f/2+.5,w,w+.8,Math.min(g,x)-.5,Math.max(g,x)+.5,v||"#26262a"),n.plank)for(var T=g;Math.abs(T-g)<_;T+=d*1.5)[-1,1].forEach(function(F){l.box(u+F*f/2-.12,u+F*f/2+.12,I,w,Math.min(T,T+d*.5),Math.max(T,T+d*.5),n.plank)});if(n.plank)for(var A=-f/2+.4;A<f/2;A+=1.3)[g,x].forEach(function(F){l.box(u+A,u+A+.5,I,w,F-.12,F+.12,n.plank)})},p.party=function(u,d,E){var f=a/2,_=n.rh,M=2.4,y=_/f;[-1,1].forEach(function(v){l.slab([u-d/2,o-M*y+1.9,v*(f+M)],[u+d/2,o-M*y+1.9,v*(f+M)],[u+d/2,o+_+2.1,0],[u-d/2,o+_+2.1,0],1.6,E)})},p.strip=function(u,d,E,f,_,M,y){var v=(d+E)/2,b=u>0?d-s/2:s/2-d,S=u>0?E-s/2:s/2-E,g=u*a/2,x=u*(a/2+_);l.box(Math.min(b,S),Math.max(b,S),f-1.3,f,Math.min(g,x),Math.max(g,x),M);var I=p.rail(y||n.rail||"#2f3133");qe(I,[b,f,x-u*.2],[S,f,x-u*.2],4.7),[b,S].forEach(function(w){qe(I,[w,f,g],[w,f,x],4.7)})},p.boards=function(u,d,E,f,_,M){var y=p.sideU(u,d),v=p.sideU(u,E),b=u*(a/2+f);if(y>v){var S=y;y=v,v=S}l.box(y,v,_,_+1.4,b-.5,b+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(w){l.box(y,v,_+w,_+w+.75,b-.2,b+.2,M)});for(var g=0,x=Math.max(1,Math.round((v-y)/9));g<=x;g++){var I=y+(v-y)*g/x;l.box(I-.3,I+.3,_,_+6.2,b-.4,b+.4,M)}},p.done=function(){return p.add(l.mesh()),Object.keys(c).forEach(function(u){var d=c[u].mesh(ds(u),!1);d.receiveShadow=!1,d.userData.keep=1,p.add(d)}),{group:h,meshes:m,top:o+(n.rh||14)}},p}function Mr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var m=t+h[0]-h[1]/2,p=t+h[0]+h[1]/2,u=Math.min(c(m-t),r+17),d=Math.min(c(p-t),r+17),E=r+(h[2]?.7:1.4);function f(y){n.beginPath(),n.moveTo(i.x(m+y),i.y(E+y)),n.lineTo(i.x(p-y),i.y(E+y)),n.lineTo(i.x(p-y),i.y(d-y)),n.lineTo(i.x(m+y),i.y(u-y)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),Vn(n,i.x(m),i.y(Math.max(u,d)),h[1]*i.S,(Math.max(u,d)-E)*i.S,e.dark),n.restore();var _=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),M=Math.min(u,d)-1.6;i.rect(_-.22,_+.22,E,h[2]?Math.min(M,r+9.6):M+1.4,l),M>r+8&&i.rect(m,p,Math.min(M,r+9.4),Math.min(M,r+9.4)+.45,l),i.rect(m,p,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Sr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function ps(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||yr,acc:t||Gn,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function N_(i,t,e){var n=er(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,yr);var d=a.map(function(E,f){return[f?(a[f-1]+E)/2:0,f<13?(E+a[f+1])/2:1]});a.forEach(function(E,f){o[f]||u.rect(d[f][0]*r,d[f][1]*r,dt,dt*4,He),(f===6||f===7)&&u.rect(d[f][0]*r,d[f][1]*r,dt*2,dt*3,Gn)}),a.forEach(function(E,f){for(var _=0;_<5;_++)(_||f>2)&&u.opening("d",E*r,_*dt,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,d){for(var E=1;E<5;E++)E===1&&d<3||n.balcony(1,u*r,E*dt+.6,12.6,o[d]?4:5.4,o[d]?"#4b4744":d===3||d===10?Gn:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(d){n.fin(1,a[u]*r+d*6.8,u===1?dt:0,s,2.6,"#38342f",1.4)})}),_h(n,i,-r/2-4,Ll(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),qe(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Ll(r),12.6,n.zs+8.6],4.7),qe(n.rail("#2f3133"),[Ll(r),12.6,n.zs],[Ll(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],m=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,yr),u.rect(0,r,dt,dt*4,He),c.forEach(function(d,E){for(var f=E===3||E===10,_=0;_<5;_++)f?_&&u.opening("t",d*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:_*dt+1,y1:_*dt+11,md:_*dt+4.6,two:1}):u.opening("d",d*r,_*dt,{frame:"#f4f4f2",dark:2});f&&u.door(d*r,0,{portal:"#ffffff"})}),h.forEach(function(d){Mr(u,d*r,ps(s))})},18);m.q(0,r,0,s,0),h.forEach(function(u){Sr(m,u*r,ps(s),.2),n.balcony(-1,u*r,s+.4,23,6,Gn),n.fin(-1,u*r,s,s+11,5.8,Gn,1.4)}),m.done(),c.forEach(function(u,d){if(d===3||d===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var E=1;E<5;E++)n.balcony(-1,u*r,E*dt+.6,12.6,5.4,d===2||d===4?Gn:d>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#8f877e",col:yr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#5b544d",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),zf(n,1,-4,26);var p=r/2+2;return n.sol.box(p,p+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(p+.85,p+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(p+1.05,p+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(p-2,p,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,d){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#9a7a63","#4a4039"),d%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#9a7a63","#4a4039"),n.stack(u[0]*r+1.5,-1,9,2.8,d%2?9:6,3.8,"#9a7a63","#4a4039")}),n.done()}function Ll(i){return-i/2+.212*i}function _h(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,m=i.S,p=o>a?1:-1,u=function(_){return ce(Math.max(64,Math.round(_*m)),Math.round(h*m),function(M,y,v){M.fillStyle=l.fascia,M.fillRect(0,0,y,v);var b=l.fh*m;Vn(M,0,b,y,v-b-.7*m,l.glass||!0),M.fillStyle=l.frame||"#26282b";for(var S=0;S<=_;S+=l.mull)M.fillRect(S*m-m*.25,b,m*.5,v);M.fillRect(0,b+(v-b)*.24,y,m*.35),M.fillRect(0,v-.8*m,y,m),l.draw&&_>40&&l.draw(M,m,_,h)},1,1,!0)},d=new Re;d.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(d.mesh(te("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:fe})));var E=new Re,f=Math.abs(o-a);[e,n].forEach(function(_){E.quad([_,r,a],[_,r,o],[_,s,o],[_,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(E.mesh(te("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:fe}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function U_(i,t,e){var n=er(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,yr),f.rect(0,r,dt,dt*4,He),a.forEach(function(_,M){for(var y=0;y<5;y++)o[M]?y&&f.opening("t",_*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:y*dt+1,y1:y*dt+11,md:y*dt+4.6,two:1}):f.opening("d",_*r,y*dt,{frame:"#f4f4f2",dark:2,w:7});o[M]&&f.door(_*r,0,{portal:"#ffffff"})}),c.forEach(function(_){Mr(f,_*r,ps(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Sr(h,f*r,ps(s),.2),n.balcony(1,f*r,s+.4,23,6,Gn),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,_){if(o[_]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var M=1;M<5;M++)n.balcony(1,f*r,M*dt+.6,12.4,5.4,l[_]?Gn:M===4&&_<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var m="t d p d t d p d t d p d t".split(" "),p=[];m.forEach(function(f){for(var _=f==="t"?3:f==="p"?2:1,M=0;M<_;M++)p.push([f,M])});var u=p.length,d=r/u,E=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,yr),p.forEach(function(_,M){_[0]!=="d"&&f.rect(M*d,(M+1)*d,dt,dt*4,He),_[0]==="p"&&f.rect(M*d,(M+1)*d,dt*2,dt*3,Gn)}),p.forEach(function(_,M){for(var y=0;y<5;y++)f.opening("d",(M+.5)*d,y*dt,{frame:"#f4f4f2",dark:2,w:7})})});return E.q(0,r,0,s,0),E.done(),p.forEach(function(f,_){for(var M=1;M<5;M++)n.balcony(-1,(_+.5)*d,M*dt+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?Gn:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(y){n.fin(-1,(_+y)*d,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:d,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#8f877e",col:yr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:dt,num:"45",par:"#5b544d",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),W_(n,f),zf(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,_){var M=_%3?15:9;n.stack(f*r,-1,M/2+4,2.8,M,3.8,"#9a7a63","#4a4039"),_%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#9a7a63","#4a4039"),[1,5,9].includes(_)||n.stack(f*r+2,1,7,2.8,7,3.8,"#9a7a63","#4a4039")}),n.done()}function F_(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=er(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var m=c.H,p=m-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var d="#e6e3de",E="#77716b",f="#b9652a",_=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function M(R,O,$){var q=O[1];R.opening(q==="v"?"v":"a",O[0]*h,$*dt,{frame:d,dark:2,flip:q==="b"})}var y=c.side(1,c.zs,function(R){R.rect(0,h,0,m,He),R.rect(.7144*h,.779*h,dt,dt*3,f),_.forEach(function(O){for(var $=0;$<4;$++)M(R,O,$)})});y.q(0,h,0,m,0),y.done();function v(R,O,$){for(var q=0;q<4;q++){for(var ot=q*dt+.6,ut=0;ut+1<O.length;ut++)c.balcony(R,(O[ut]+O[ut+1])/2*h,ot,(O[ut+1]-O[ut])*h,5.4,q&&$[ut]?Gn:"#f1efea",E,{open:1});[O[0],O[O.length-1]].forEach(function(U,K){var j=U*h+(K?-.15:.15),at=R>0?j-h/2:h/2-j;qe(c.rail(E),[at,ot,R*n/2],[at,ot,R*(n/2+5.4)],4.7)})}for(var J=1;J+1<O.length;J++)c.fin(R,O[J]*h,0,m,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,dt,dt*3+.6,5.6,f,1.3),c.fin(1,.7144*h,dt,dt*3,5.2,f,.8),c.fin(1,.779*h,dt,dt*3,5.2,f,.8);var b=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],S=[.292,.72],g=c.side(-1,c.zy,function(R){R.rect(0,h,0,m,He),[[.2423,.295],[.7207,.772]].forEach(function(O){R.rect(O[0]*h,O[1]*h,0,m,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(O){R.stripes(O[0]*h,O[1]*h,0,m,u,"#443829",1.4)}),b.forEach(function(O){for(var $=0;$<4;$++)if(O[1]==="s"){var q=O[0]*h,ot=$*dt+1.6;R.rect(q-2.9,q+2.9,ot,ot+7.6,d),Vn(R.g,R.x(q-2.5),R.y(ot+7.2),2.3*R.S,6.8*R.S,2),Vn(R.g,R.x(q+.2),R.y(ot+7.2),2.3*R.S,6.8*R.S,2)}else M(R,O,$)}),S.forEach(function(O){Mr(R,O*h,ps(p,Gn,He,d))})},18);g.q(0,h,0,m,0),S.forEach(function(R){Sr(g,R*h,ps(p),.2),c.balcony(-1,R*h,p+.4,31,6.4,"#f1efea",E),c.fin(-1,R*h,p,p+13,6,Gn,1.4)}),g.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,dt*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:"#cfa987",edge:"#6f665d",end0:.5,end1:.5,gables:S.map(function(R){return{sd:-1,x:c.sideU(-1,R),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#8f877e",col:He}})}),[-1,1].forEach(function(R){c.end(R,{col:"#eceae6",rh:15.4,num:"41",par:"#6e665e",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(R){for(var O=0;O<R[1];O++)c.chimney(R[0]*h+(O-1)*1.2,11-O*6.4,3.3,3.5,5.4-(O===1?1.4:0),"#a39d97","#6c6661");R[1]>1&&c.chimney(R[0]*h+5,5,3.3,3.5,5,"#a39d97","#6c6661")});var x=ce(Math.round(h*c.S),Math.round(l*c.S),function(R,O,$){var q={S:c.S,H:l,top:0,g:R,x:In.prototype.x,y:In.prototype.y,rect:In.prototype.rect,door:In.prototype.door};q.rect(0,h,0,l,"#7d746c");function ot(ut,J){q.rect(ut*h-J/2-.4,ut*h+J/2+.4,5.6,13.4,d),Vn(R,q.x(ut*h-J/2),q.y(13),J*c.S,7*c.S,2),q.rect(ut*h-.2,ut*h+.2,5.6,13.4,d)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(ut){q.rect(ut[0]*h,ut[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(ut){q.rect(ut[0]*h,ut[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(ut){ot(ut,6)}),q.rect(.155*h,.22*h,0,15,"#6b523c"),q.rect(.715*h,.775*h,0,16,"#e6a22e"),q.door(.19*h,0,{portal:"#d9d6d1",h:11}),q.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),I=new Re;I.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(I.mesh(te("#ffffff",{map:x,side:fe}))),[[.19,"#ffffff"],[.745,"#ffffff"]].forEach(function(R){c.entrance(-1,R[0]*h,-l,{canopy:"#ffffff",w:21,d:10,posts:R[0]<.5?"#6b523c":"#e6a22e"})});var w=c.zs+e.wid-n,T=-l,A=24,F=ce(2048,Math.round(A*2048/h),function(R,O,$){var q=O/h,ot=function(U){return $-U*q};R.fillStyle="#62564b",R.fillRect(0,0,O,$),R.fillStyle="#4b423a";for(var ut=0;ut<O;ut+=15*q)R.fillRect(ut,0,2,$);R.fillRect(0,ot(18.6),O,2),Vn(R,0,ot(13.4),O,12.6*q,3),R.fillStyle="#3f3833";for(var J=0;J<=26;J++)R.fillRect(J*O/26-2,ot(13.4),J%4?4:16,13.4*q);R.fillRect(0,ot(13.6),O,5),R.fillRect(0,ot(10.6),O,3),[[.29,.365],[.47,.495]].forEach(function(U){R.fillStyle="#8a6440",R.fillRect(U[0]*O,ot(13.4),(U[1]-U[0])*O,13.4*q),R.fillStyle="rgba(50,30,15,.35)";for(var K=0;K<13;K+=1)R.fillRect(U[0]*O,ot(K),(U[1]-U[0])*O,2)}),[[.44,0],[.8,1],[.93,1]].forEach(function(U){R.fillStyle="#d7dadb",R.strokeStyle="#cfd3d4",R.lineWidth=3,R.strokeRect(U[0]*O,ot(10),8*q,10*q),R.fillRect(U[0]*O+4*q,ot(10),2,10*q)}),R.fillStyle="#f4f4f2",R.font="700 "+4.6*q+"px Arial, sans-serif",R.textAlign="right",R.textBaseline="middle",R.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",O*.985,ot(18.8))},1,1,!0),C=new Re,B=ce(1024,192,function(R,O,$){var q=$/A;R.fillStyle="#62564b",R.fillRect(0,0,O,$),Vn(R,0,$-13.4*q,O,12.6*q,3),R.fillStyle="#3f3833";for(var ot=0;ot<=8;ot++)R.fillRect(ot*O/8-4,$-13.4*q,8,$);R.fillRect(0,$-13.6*q,O,5)},1,1,!0);C.quad([-h/2,T,w],[h/2,T,w],[h/2,T+A,w],[-h/2,T+A,w],[0,0],[1,0],[1,1],[0,1]),c.add(C.mesh(te("#ffffff",{map:F,roughness:.4,metalness:.1,side:fe})));var G=new Re;[-1,1].forEach(function(R){G.quad([R*h/2,T,c.zs-1],[R*h/2,T,w],[R*h/2,T+A,w],[R*h/2,T+A,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(G.mesh(te("#ffffff",{map:B,roughness:.4,metalness:.1,side:fe}))),c.sol.quad([-h/2,T+A-4,c.zs],[h/2,T+A-4,c.zs],[h/2,T+A-4,w],[-h/2,T+A-4,w],"#5d534b"),c.sol.box(-h/2,h/2,T+A-4,T+A,w-1.4,w-.1,"#6b5f54"),[-1,1].forEach(function(R){c.sol.box(R*h/2-.7,R*h/2+.7,T+A-4,T+A,c.zs,w-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,T+A-1,T+A+8,w-14,w-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(R){c.sol.box(R[0],R[0]+14,T+A-4,T+A+1.5,c.zs+R[1],c.zs+R[1]+8,"#a7abad")});var N=new xe(new gn(37,14.4),te("#ffffff",{map:ce(740,288,function(R,O,$){R.clearRect(0,0,O,$),R.font="italic 900 262px Arial, sans-serif",R.textAlign="center",R.textBaseline="middle",R.lineJoin="miter",R.lineWidth=14,R.fillStyle=R.strokeStyle="#8f1109";for(var q=18;q>0;q-=2)R.fillText("\u0410\u0422\u0411",O/2+q,$*.53+q*.5),R.strokeText("\u0410\u0422\u0411",O/2+q,$*.53+q*.5);R.fillStyle=R.strokeStyle="#ee2418",R.fillText("\u0410\u0422\u0411",O/2-4,$*.53),R.strokeText("\u0410\u0422\u0411",O/2-4,$*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return N.position.set(h/2-20,T+A+5,w+.5),N.userData.keep=1,c.add(N),[-.075,.32].forEach(function(R){c.sol.box(R*h-8,R*h+8,T,T+.7,w,w+5,"#cbc6bc","#d8d3c9")}),c.done()}var O_={frame:"#f7f7f5",dark:4};function je(i){return Object.assign({},O_,i)}function B_(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,m=a+l[1]*n,p=e+r*.3,u=c===1||c===2;[[e,p-.22],u?[p+.22,e+r*.84]:[p+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(d){d&&Vn(o,i.x(h+(u?.3:0)),i.y(d[1]),(m-h-(u?.6:0))*i.S,(d[1]-d[0])*i.S,4)})})}function z_(i,t,e){var n=16.4,r=er(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",m=17.4,p=30.4,u=3.8,d=a+16.4,E="#f1efea",f=-s/2,_=13.2,M=16.5,y=21,v="#434b55",b=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function S(U,K){for(var j=0;j<4;j++)U.opening("e",K*s,j*dt+.3,je({w:8.8,hh:10.6}))}function g(U,K){U.rect(K-(p-m)/2,K+(p-m)/2,0,d,He);for(var j=0;j<5;j++)U.opening("e",K,j*dt+(j===4?1.4:.3),je({w:7.6,hh:10.6}));U.rect(K+5.2,K+5.7,0,d-2,"#dcdad5")}var x=r.side(1,r.zs,function(U){U.rect(0,s,0,a,He),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(j){U.rect(j[0]*s,j[1]*s,dt*3,a,h),U.rect(j[0]*s,j[1]*s,0,dt-1,h)}),b.forEach(function(j){var at=j[1]*s;if(j[0]==="r")for(var pt=1;pt<4;pt++)U.rect(at-6.6,at+6.6,pt*dt,pt*dt+12.2,Dl)}),U.rect(.7705*s,.7785*s,dt*2,a,"#e8c420"),b.forEach(function(j){if(j[0]==="c")return S(U,j[1]);for(var at=0;at<4;at++)U.opening(j[0]==="h"&&at?"h":"e",j[1]*s,at*dt,je({w:j[0]==="h"&&at?7.4:9.2}))});for(var K=0;K<4;K++)U.opening("h",m-4.4,K*dt,je({w:6.8,flip:1}));g(U,(m+p)/2)},17);x.q(p-.1,s,0,a,0),x.q(7,m+.1,0,a,0),x.q(m,p,0,d,u),b.forEach(function(U){var K=U[1]*s;U[0]==="c"&&(x.q(K-7,K+7,0,a-1.2,2.6),r.sol.box(K-s/2-7,K-s/2+7,0,a-1.25,r.zs,r.zs+2.55,He))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(U){for(var K=1;K<4;K++)r.strip(1,U[0]*s,U[1]*s,K*dt+.5,5.2,E)}),x.done();var I=-s/2+.373*s,w=-s/2+.562*s;_h(r,i,f-_,I,-13,-.05,r.zs-1,r.zs+M,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(U,K,j){[[.27,5],[.58,5],[.83,5]].forEach(function(at){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(pt,Lt){U.fillStyle=pt,U.fillRect((at[0]*j+Lt*4)*K,1.1*K,3.6*K,.7*K)})}),U.fillStyle="#e02a2e",U.font="900 "+2.7*K+"px Arial",U.textBaseline="middle",U.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*K,1.5*K),U.fillStyle="#e9ecee",[30,33.6].forEach(function(at){U.fillRect(at*K,4*K,.3*K,9*K)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(at){U.fillStyle=at[1],U.fillRect(at[0]*K,6*K,3*K,4*K)})}}),r.sol.quad([f-_,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-_,-.02,r.zs],"#bcb7ad"),r.sol.box(f-_+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-_+.4,r.zy+.4],[f-_+.4,r.zs+M-.4]],[[f-_+.4,r.zs+M-.4],[I,r.zs+M-.4]],[[f-_+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(U){qe(r.rail("#2f3133"),[U[0][0],0,U[0][1]],[U[1][0],0,U[1][1]],4.7)});var T=f-_-.08,A=ce(Math.round((l+M)*r.S),Math.round(13*r.S),function(U,K,j){var at={S:r.S,g:U,x:In.prototype.x,rect:In.prototype.rect,y:function(Et){return(13-Et)*this.S}},pt=l/2;at.rect(0,l+M,0,13,"#43474d"),at.rect(0,l+M,12,13,"#2c2f34"),at.rect(pt-33,pt-17,0,10.6,"#30343a"),at.rect(pt-32,pt-17.8,0,10,"#1b1d20"),at.rect(pt-32,pt-17.8,7,10,"#3c4148");for(var Lt=7.4;Lt<10;Lt+=.7)at.rect(pt-32,pt-17.8,Lt,Lt+.15,"#2c3036");[[pt-7,8,11.6,6.6],[pt-7,.8,7.6,6.6],[pt+19,7.4,11.6,5.4],[pt+33,7.4,11.4,5]].forEach(function(Et){at.rect(Et[0],Et[0]+Et[3],Et[1],Et[2],"#d9dcdc"),U.fillStyle="#5d6368",U.beginPath(),U.arc(at.x(Et[0]+Et[3]*.4),at.y((Et[1]+Et[2])/2),Math.min(Et[2]-Et[1],Et[3])*.36*at.S,0,7),U.fill()})},1,1,!0),F=new Re;F.quad([T,-13,r.zy],[T,-13,r.zs+M],[T,0,r.zs+M],[T,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(F.mesh(te("#ffffff",{map:A,side:fe}))),_h(r,i,I,w,-13,4.2,r.zs-1,r.zs+M+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(U,K,j){U.strokeStyle="rgba(120,95,50,.35)",U.lineWidth=Math.max(1,.1*K);for(var at=0;at<j;at+=4.4)U.beginPath(),U.moveTo(at*K,0),U.lineTo(at*K,6.4*K),U.stroke();U.beginPath(),U.moveTo(0,3.2*K),U.lineTo(j*K,3.2*K),U.stroke(),U.fillStyle="#1b1d20",U.fillRect(6*K,1.6*K,15*K,3*K),U.fillRect(27*K,1.6*K,12.6*K,3*K),U.fillStyle="#fff",U.font="900 "+2.2*K+"px Arial",U.textAlign="center",U.textBaseline="middle",U.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*K,3.2*K),U.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*K,3.2*K,11.6*K),U.fillStyle="#e8d9b0";for(var pt=7;pt<10;pt+=.9)U.fillRect(1.2*K,pt*K,(j-14)*K,.42*K);U.fillStyle="#efb51e",U.fillRect((j-6.6)*K,7*K,5.4*K,9.6*K),U.fillStyle="#f7f3e6",U.fillRect((j-6.2)*K,7.4*K,4.6*K,1.7*K)}});var C=r.zs+M,B=I-27;r.sol.slab([B,-2.6,C],[I,-2.6,C],[I,-4.2,C+9],[B,-4.2,C+9],.5,"#eadfc8");for(var G=B;G<I-.1;G+=1.8)r.sol.box(G,G+1.5,-5.4,-4.2,C+8.8,C+9,G%3.6<1.8?"#f3ead7":"#dccfb2");[B+.4,(B+I)/2,I-.6].forEach(function(U){r.sol.box(U-.3,U+.3,-13,-4.4,C+8.2,C+8.8,"#8a7a5e"),r.sol.box(U-1.3,U+1.3,-11,-5,C+8,C+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var N=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],R=[.232,.735],O={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},$=r.side(-1,r.zy,function(U){U.rect(0,s,0,a,He),[[.424,.4975],[.5025,.572]].forEach(function(j){U.rect(j[0]*s,j[1]*s,dt*3,a,h),U.rect(j[0]*s,j[1]*s,0,dt-1,h)}),R.forEach(function(j){var at=j*s;U.rect(at-25,at+25,dt*3,a,h),U.rect(at-6,at+6,dt*.95,a,Dl),U.rect(at-8.6,at+8.6,0,dt*.95,"#fbfbfa"),Mr(U,at,O)}),N.forEach(function(j){var at=j[1]*s;if(j[0]==="c")return S(U,j[1]);if(j[0]==="t")Bf(U,at,4),U.door(at,0,{portal:"#ffffff",w:6.4});else for(var pt=0;pt<4;pt++)U.opening(j[0],at,pt*dt,je({w:j[0]==="h"?7.4:9.6,flip:j[2]}))});for(var K=0;K<4;K++)U.opening("h",s-m+4.4,K*dt,je({w:6.8}));g(U,s-(m+p)/2)},19);$.q(0,s-p+.1,0,a,0),$.q(s-m-.1,s-7,0,a,0),$.q(s-p,s-m,0,d,u),R.forEach(function(U){Sr($,U*s,O,.2),r.strip(-1,U*s-11.3,U*s+11.3,o+.4,5.6,E),r.entrance(-1,U*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),N.forEach(function(U){var K=U[1]*s,j=s/2-K;U[0]==="c"&&($.q(K-7,K+7,0,a-1.2,2.6),r.sol.box(j-7,j+7,0,a-1.25,r.zy-2.55,r.zy,He))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(U){for(var K=1;K<4;K++)r.strip(-1,U[0]*s,U[1]*s,K*dt+.5,5.2,E)}),$.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var q=ce(Math.round(y*2*12),Math.round((a+4)*12),function(U,K,j){var at={S:12,g:U,x:In.prototype.x,rect:In.prototype.rect,y:function(pt){return(a+4-pt)*this.S}};at.rect(0,y*2,0,a+4,He),[-1,1].forEach(function(pt){for(var Lt=0;Lt<4;Lt++)B_(at,y+pt*11.4,Lt*dt+.7,14,11.2,c)})},1,1,!0),ot=new Re;ot.quad([f-.05,0,-y],[f-.05,0,y],[f-.05,a+4,y],[f-.05,a+4,-y],[0,0],[1,0],[1,1],[0,1]),r.add(ot.mesh(te("#ffffff",{map:q,side:fe}))),r.sol.box(f,f+m,0,a+4,-y,y,He,"#8d9092"),r.sol.box(f+m,f+p,0,d,r.zy-u+.05,r.zs+u-.05,He,"#8d9092"),r.sol.box(f+m-.3,f+p+.3,d,d+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(U){var K=function(Y,nt){return[Math.min(U*Y,U*nt),Math.max(U*Y,U*nt)]},j=K(y-.2,l/2-.05),at=K(y,l/2+4.6);r.sol.box(f+7,f+m+.2,0,a-1.4,j[0],j[1],He);for(var pt=1;pt<4;pt++)r.sol.box(f-2.2,f+m,pt*dt-1.2,pt*dt,at[0],at[1],"#f4f3f0"),qe(r.rail("#2f3133"),[f-2,pt*dt,U*y],[f-2,pt*dt,U*(l/2+4.4)],4.7),qe(r.rail("#2f3133"),[f-2,pt*dt,U*(l/2+4.4)],[f+m,pt*dt,U*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+m,a-1.6,a+4.8,at[0],at[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+m,a+4.8,a+5.2,at[0]-.2,at[1]+.2,"#5b5f64");var Lt=3.1,Et=18.3,jt=dt*3-1.4,rt=a+15.3,H=f-3,st=function(Y,nt,yt,xt,Tt,Yt,$t){var W=K(Tt,Yt);r.sol.box(Y,nt,yt,xt,W[0],W[1],$t)};st(H,f,jt,a+4,Lt,Lt+1.5,v),st(H,f,jt,a+4,Et-1.5,Et,v),st(H,f,jt,jt+1.5,Lt,Et,v),st(H,f+4,a+4,rt,Lt,Lt+1.5,v),st(H,f+4,a+4,rt,Et-1.5,Et,v),st(H,f+4,rt-1.4,rt,Lt,Et,v),st(f-1.1,f-.1,a-.8,a+5,Lt+1.4,Et-1.4,"#3d444d"),st(f-2.4,f-1.6,a+.2,rt-1.4,(Lt+Et)/2-.35,(Lt+Et)/2+.35,v);for(var z=a-.4;z<rt-1.8;z+=1.18)st(f-2.3,f-1.4,z,z+.42,Lt+1.4,Et-1.4,"#4a525c");r.sol.bar([f-1.8,rt-1.6,U*(U>0,Et-2)],[f+3.4,a+4.4,U*(Et-5)],.7,v)}),r.sol.box(f-1.1,f+2,dt+.3,dt*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,dt*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+p,rh:n,ov:3.6,color:"#332d2d",edge:"#2a2423",gutter:"#e9e9e6",end1:0,tex:"tile",gables:R.map(function(U){return{sd:-1,x:r.sideU(-1,U),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,dt*1.2,a+16),r.fire(1,-18,-8,[dt*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var ut=n/(l/2),J=function(U,K,j,at,pt){for(var Lt=Math.round((K-U)/6.4),Et=0;Et<Lt;Et++){var jt=U+(K-U)*Et/Lt+.12,rt=U+(K-U)*(Et+1)/Lt-.12,H=[jt,a+n-pt*ut+1.9,j*pt],st=[rt,a+n-pt*ut+1.9,j*pt],z=[rt,a+n-at*ut+1.9,j*at],Y=[jt,a+n-at*ut+1.9,j*at];j>0?r.sol.slab(H,st,z,Y,.5,Et%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(Y,z,st,H,.5,Et%2?"#2a3a56":"#263450","#c9ced2")}};return J(f+p+22,f+p+66,1,24,38),J(f+p+72,f+p+104,1,24,38),J(-s/2+.53*s,-s/2+.64*s,1,24,38),J(-s/2+.66*s,s/2-8,1,24,38),J(s*.024,s*.108,-1,15,33),J(-s*.104,-s*.026,-1,15,33),J(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#3f3736"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(U){r.stack(U[0]*s,1,U[1],2.8,U[2],U[4],"#332b2a","#231d1c"),U[3]&&r.stack(U[0]*s+4.4,1,U[1]-2,2.8,U[2]*.7,U[4]+.5,"#332b2a","#231d1c"),r.stack(U[0]*s+2,-1,9,3,8,6,"#332b2a","#231d1c")}),r.done()}function Bf(i,t,e){for(var n=e-1;n>0;n--){var r=n*dt;n===e-1?i.opening("t",t,0,je({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,je({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,je({y0:r+1.2,y1:r+7}))}}function k_(i,t,e){var n=15,r=er(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",m="#f1efea",p;function u(N,R){for(var O=0;O<3;O++)N.opening("e",R*s,O*dt+.3,je({w:8.8,hh:10.6}))}var d=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],E=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},_=r.side(1,r.zs,function(N){N.rect(0,s,0,a,He),[[.437,.4975],[.5025,.563]].forEach(function(R){N.rect(R[0]*s,R[1]*s,dt*2,a,h),N.rect(R[0]*s,R[1]*s,0,dt-1,h)}),E.forEach(function(R){var O=R*s;N.rect(O-25,O+25,dt*2,a,h),N.rect(O-6,O+6,dt*.95,a,Dl),N.rect(O-8.6,O+8.6,0,dt*.95,"#fbfbfa"),Mr(N,O,f)}),d.forEach(function(R){var O=R[1]*s;if(R[0]==="c")return u(N,R[1]);if(R[0]==="t")Bf(N,O,3),N.door(O,0,{portal:"#ffffff",w:6.4});else for(var $=0;$<3;$++)N.opening(R[0],O,$*dt,je({w:R[0]==="h"?7.4:9.6,flip:R[2]}))})},18);_.q(0,s,0,a,0),E.forEach(function(N){Sr(_,N*s,f,.2),r.strip(1,N*s-11.3,N*s+11.3,o+.4,5.6,m),r.entrance(1,N*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),d.forEach(function(N){var R=N[1]*s;N[0]==="c"&&(_.q(R-7,R+7,0,a-1.2,2.6),r.sol.box(R-s/2-7,R-s/2+7,0,a-1.25,r.zs,r.zs+2.55,He))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(N){for(var R=1;R<3;R++)r.strip(1,N[0]*s,N[1]*s,R*dt+.5,5.2,m)}),_.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var M=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],y=r.side(-1,r.zy,function(N){N.rect(0,s,0,a,He),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(R){N.rect(R[0]*s,R[1]*s,dt*2,a,h),N.rect(R[0]*s,R[1]*s,0,dt-1,h)}),M.forEach(function(R){var O=R[1]*s;if(R[0]==="r")for(var $=1;$<3;$++)N.rect(O-6.6,O+6.6,$*dt,$*dt+12.2,Dl)}),M.forEach(function(R){if(R[0]==="c")return u(N,R[1]);for(var O=0;O<3;O++)N.opening(R[0]==="h"&&O?"h":"e",R[1]*s,O*dt,je({w:R[0]==="h"&&O?7.4:9.2}))})});y.q(0,s,0,a,0),M.forEach(function(N){var R=N[1]*s,O=s/2-R;N[0]==="c"&&(y.q(R-7,R+7,0,a-1.2,2.6),r.sol.box(O-7,O+7,0,a-1.25,r.zy-2.55,r.zy,He))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(N){for(var R=1;R<3;R++)r.strip(-1,N[0]*s,N[1]*s,R*dt+.5,5.2,m)}),y.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"});var v=n/(l/2),b=l/2-23,S=s/2,g=s/2+24,x=function(N){return a+n-N*v},I=new Re,w=ce(Math.round(24*r.S),Math.round(a*r.S),function(N){var R={S:r.S,H:a,top:0,L:24,g:N,x:In.prototype.x,y:In.prototype.y,rect:In.prototype.rect,opening:In.prototype.opening};R.rect(0,24,0,a,He),R.rect(1.6,22.4,dt*2,a,h);for(var O=0;O<3;O++)[6.6,17.4].forEach(function($){R.opening("e",$,O*dt,je({w:8.8}))})},1,1,!0);[[r.zs,0],[b,1]].forEach(function(N){var R=N[1]?g:S,O=N[1]?S:g;I.quad([R,0,N[0]],[O,0,N[0]],[O,a,N[0]],[R,a,N[0]],[0,0],[1,0],[1,1],[0,1])}),r.add(I.mesh(te("#ffffff",{map:w,side:fe}))),r.sol.quad([g,-4,r.zs],[g,-4,b],[g,x(b),b],[g,a,r.zs],He),r.sol.quad([S,a,b-.02],[g,a,b-.02],[g,x(b),b-.02],[S,x(b),b-.02],He);for(var T=1;T<3;T++)r.strip(1,s+1.2,s+22.8,T*dt+.5,5.2,m);r.terraces(1,[[1.004,1.11]],18,{part:"#e4e1db",step:14,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var A=new Re,F=[S,x(r.zs+3.6)+.9,r.zs+3.6],C=[g+.3,F[1],F[2]],B=[g+.3,x(b)+.9,b-.6],G=[S,B[1],B[2]];return A.quad(F,C,B,G,[0,0],[2.4,0],[2.4,2.8],[0,2.8]),r.sol.skirt(F,C,B,G,1.1,"#2a2423"),r.sol.box(S,g+.3,F[1]-1.5,F[1]-.4,F[2],F[2]+.8,"#e9e9e6"),r.add(A.mesh(te("#332d2d",{map:i.roofTex("tile"),side:fe}))),r.sol.slab([g-1.4,x(r.zs+2.4)+2.1,r.zs+2.4],[g+.1,x(r.zs+2.4)+2.1,r.zs+2.4],[g+.1,x(b)+2.1,b-.4],[g-1.4,x(b)+2.1,b-.4],3.2,He),r.sol.slab([g-1.7,x(r.zs+2.6)+2.8,r.zs+2.6],[g+.5,x(r.zs+2.6)+2.8,r.zs+2.6],[g+.5,x(b)+2.8,b-.6],[g-1.7,x(b)+2.8,b-.6],.75,"#33302f"),r.roof({rh:n,ov:3.6,color:"#332d2d",edge:"#2a2423",gutter:"#e9e9e6",tex:"tile",gables:E.map(function(N){return{sd:1,x:r.sideU(1,N),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#3f3736"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(N){r.stack(N[0]*s,-1,N[1],3,N[2],7,"#332b2a","#231d1c"),N[3]&&r.stack(N[0]*s+4.4,-1,N[1]-3,3,N[2]*.6,8,"#332b2a","#231d1c"),Math.abs(Math.abs(N[0])-.245)>.1&&r.stack(N[0]*s+2,1,9,3,8,6,"#332b2a","#231d1c")}),r.done()}function G_(i,t,e){var n=er(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",m="#cb2418",p=14,u=r/p;function d(v,b){b.forEach(function(S){for(var g=1;g<3;g++)n.strip(v,S[0]*u+.3,S[1]*u-.3,g*dt+.5,5.4,h);for(var x=Math.ceil(S[0]+.5);x<S[1];x++)n.fin(v,x*u,0,dt*2+5.2,5.2,h,.8)})}var E={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(v){v.rect(0,r,0,s,c),[0,6,7,13].forEach(function(x){v.rect(x*u,(x+1)*u,dt*2,s,l),v.rect(x*u,(x+1)*u,0,dt-.8,l)}),[3,10].forEach(function(x){v.rect((x+.06)*u,(x+.94)*u,dt,dt*2-.9,m),v.rect((x+.06)*u,(x+.94)*u,dt*2,s,m)}),v.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var b=0;b<p;b++)for(var S=0;S<3;S++){var g=E[b]||(b===3||b===10)&&S;v.opening(g?"h":"e",(b+.5)*u,S*dt,je({w:g?7.4:9.6,flip:b>6}))}});f.q(0,r,0,s,0),f.done(),d(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var _=[3.5/14,10.5/14],M={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},y=n.side(-1,n.zy,function(v){v.rect(0,r,0,s,c),[0,6,7,13].forEach(function(x){v.rect(x*u,(x+1)*u,dt*2,s,l)}),[6,7].forEach(function(x){v.rect(x*u,(x+1)*u,0,dt-.8,l)}),v.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),_.forEach(function(x){var I=x*r;v.rect(I-24,I+24,dt*2,s,l),Mr(v,I,M),v.rect(I-7.3,I+7.3,0,a,m),v.rect(I-2.9,I+2.9,dt,a,c),v.opening("t",I,0,je({w:4.4,y0:dt*2-1.4,y1:dt*2+9.6,md:dt*2+2.6,two:1})),v.opening("t",I,0,je({w:4.8,y0:dt+.8,y1:dt+7})),v.door(I,0,{portal:"#33363a",col:"#26292c",w:7})});for(var b=0;b<p;b++)if(!(b===3||b===10))for(var S={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[b],g=0;g<3;g++)v.opening(S?"h":"e",(b+.5)*u,g*dt,je({w:S?7.4:9.6,flip:b%2}))},19);return y.q(0,r,0,s,0),_.forEach(function(v){Sr(y,v*r,M,.2),n.strip(-1,v*r-11,v*r+11,a+.4,6,h),n.entrance(-1,v*r,0,{canopy:"#26292c",w:13,d:7})}),y.done(),d(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:"#2b2c32",edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:_.map(function(v){return{sd:-1,x:n.sideU(-1,v),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(v){n.end(v,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(v,-3.5,dt*1.25,s+16),n.fire(v,-9,-1,[dt*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#2b2c32"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(v){n.stack(v[0]*r,1,v[1],3,v[2],v[3],"#2f3036","#232328")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#2f3036","#232328"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(v){n.stack(v[0]*r,-1,v[1],3,v[2],v[3],"#2f3036","#232328")}),n.done()}function V_(i,t,e){var n=er(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",m="#3f302b",p="#3b3e42",u="#2b2d30",d=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function E(S,g,x,I){S.stripes(g,x,I*dt+.2,(I+1)*dt-(I===2?0:.8),m,"#2f231f",1)}var f=n.side(1,n.zs,function(S){S.rect(0,r,0,s,He),[.206,.69].forEach(function(g){S.rect(g*r-6.4,g*r+6.4,0,dt*2,l),S.rect(g*r-6.4,g*r+6.4,dt*2,s,h)}),S.rect(.362*r,.513*r,0,dt,"#5a5a5e"),S.rect(.362*r,.513*r,dt,dt*2,h),S.rect(.362*r,.513*r,dt*2,s,l),S.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(g,x){S.rect(g*r-1.9,g*r+1.9,dt,dt*2,h),(x===1||x===2)&&S.rect(g*r-1.9,g*r+1.9,dt*2,s,l)}),E(S,.031*r-6.4,.031*r-3.9,2),E(S,.4*r+3.9,.4*r+6.6,2),E(S,.475*r-6.6,.475*r-3.9,2),E(S,.93*r+3.9,.93*r+7.6,2),E(S,.93*r-7.4,.93*r-3.9,1),d.forEach(function(g,x){for(var I=0;I<3;I++)S.opening(g[0]==="e"||!I?"e":"h",g[1]*r,I*dt,je({w:g[0]==="e"?9.8:I?7.2:8.6,flip:x>6&&x%2}))})});f.q(0,r,0,s,0),f.done(),d.forEach(function(S){for(var g=S[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(1,S[1]*r-g,S[1]*r+g,x*dt+.4,3,p,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var _=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],M=[.26,.765],y={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(S){S.rect(0,r,0,s,He),S.rect(.442*r,.597*r,0,dt-.6,m),S.rect(.505*r,.535*r,dt*2,s,c),S.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),M.forEach(function(g){S.rect(g*r-22,g*r+22,0,s,c),Mr(S,g*r,y)}),_.forEach(function(g){if(g[0]==="n"){var x=g[1]*r,I=g[1]<.23||g[1]>.6&&g[1]<.74?-1:1;S.rect(x-6,x+6,dt,dt*2-.4,h),S.stripes(x-6,x+6,0,dt-.8,m,"#2f231f",1)}g[0]==="e"&&S.rect(g[1]*r-5.2,g[1]*r+5.2,dt*2-2,dt*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(g){var x=_[g[0]][1]*r,I=g[1]>0;E(S,I?x-6.4:x+3.9,I?x-3.9:x+6.4,2),E(S,I?x+3.9:x-6.4,I?x+6.4:x-3.9,1)}),_.forEach(function(g,x){var I=g[1]*r;if(g[0]==="t")S.opening("t",I,0,je({w:5.4,y0:25.6,y1:33.6,md:31})),S.opening("t",I,0,je({w:5.4,y0:20.2,y1:23.8})),S.opening("t",I,0,je({w:5.4,y0:13.4,y1:18.8})),S.door(I,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var w=0;w<3;w++)S.opening(g[0]==="e"||!w?"e":"h",I,w*dt,je({w:g[0]==="e"?9.8:w?7.2:8.6,flip:x%2}))})},19);v.q(0,r,0,s,0),M.forEach(function(S){Sr(v,S*r,y,.2),[-6.4,6.4].forEach(function(g){n.strip(-1,S*r+g-4,S*r+g+4,a+.4,3,p,u)}),n.entrance(-1,S*r,0,{canopy:"#26282b",w:9.5})}),_.forEach(function(S){if(S[0]!=="t")for(var g=S[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(-1,S[1]*r-g,S[1]*r+g,x*dt+.4,3,p,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(S){n.boards(-1,S[0],S[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:"#25272e",edge:"#2a2225",end0:.5,end1:.5,gables:M.map(function(S){return{sd:-1,x:n.sideU(-1,S),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(S){n.end(S,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:S<0?27:-14,pe:3.2}),n.fire(S,-13,17,[7,17.5,29.5],S<0?1:-1),n.cage(S,S<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var b=new xe(new gn(8.4,6),te("#ffffff",{map:ce(224,160,function(S,g,x){S.fillStyle="#2b2e32",S.fillRect(0,0,g,x),S.fillStyle="#f7f7f5",S.fillRect(6,6,g-12,x-12),S.strokeStyle="#a02034",S.lineWidth=5,S.beginPath(),S.moveTo(24,62),S.lineTo(78,26),S.lineTo(200,26),S.lineTo(200,108),S.stroke(),S.fillStyle="#a02034",S.font="700 46px Arial, sans-serif",S.textAlign="center",S.textBaseline="middle",S.fillText("Smart",106,62),S.font="700 24px Arial, sans-serif",S.fillText("HOUSE",108,94),S.fillStyle="#26282b",S.font="700 25px Arial, sans-serif",S.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",g/2,132)},1,1,!0),side:fe}));return b.position.set(-r/2-.7,12,32),b.rotation.y=-Math.PI/2,b.userData.keep=1,n.add(b),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#25272e"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(S){n.stack(S[0]*r,1,S[1],S[4],S[2],S[3],"#2c2b31","#1f1f23")}),[-.35,-.128,-.017,.099,.326].forEach(function(S){n.stack(S*r,-1,11,3.2,12,1.8,"#2f2a2b","#1f1f23")}),n.done()}function H_(i,t,e){var n=er(i,t,e,{floors:2,rh:9}),r=n.L,s=n.H,a=7,o=r/a,l="#ffffff",c="#5f4637",h="#84664f",m="#f0ebe0",p=n.side(1,n.zs,function(T){T.rect(0,r,0,s,m);for(var A=0;A<a;A++){var F=(A+.5)*o;[F-6.2,F+6.2].forEach(function(B){T.opening("c",B,-.6,{frame:l,w:9.6})}),T.rect(F-11.6,F+11.6,dt+.4,s,c),T.opening("c",F-5.4,dt-.4,{frame:l,w:7.6}),T.opening("c",F+5.4,dt-.4,{frame:l,w:7.6}),T.rect(A*o-.4,A*o+.4,0,s,"#d9d2c4"),T.rect(A*o,(A+1)*o+.1,s,s+10,"#604738");for(var C=s+.5;C<s+10;C+=1.7)T.rect(A*o,(A+1)*o+.1,C,C+.5,"#3b2a20");T.rect(F-11.6,F+11.6,s-1.6,s,c)}},10);p.q(0,r,0,s,0);var u=n.side(-1,n.zy,function(T){T.rect(0,r,0,s,m);for(var A=0;A<a;A++){var F=A*o,C=A===2||A===3;T.stripes(F+1,F+7,0,s,C?"#9a4a3c":c,C?"#6d3a30":h,2.1),T.rect(F+8,F+18.6,0,10.6,"#ffffff");for(var B=1;B<10;B+=1.3)T.rect(F+8.4,F+18.2,B,B+.16,"#cfd2d3");T.stripes(F+19.4,F+21.6,0,dt,c,h,2.1),T.rect(F+22.2,F+27.6,0,9.6,"#4a3428"),Vn(T.g,T.x(F+23.6),T.y(8.4),2.6*T.S,5*T.S,!0),T.rect(F+22.2-.5,F+22.2,0,10.2,l),T.rect(F+27.6,F+28.1,0,10.2,l),T.rect(F+21.7,F+28.1,9.6,10.2,l),T.rect(F+7.6,F+20,dt,s-.6,m),T.opening("c",F+13.8,dt+.2,{frame:l,w:8.6}),T.opening("w",F+25,dt,{frame:l,w:5}),(A===2||A===5)&&T.rect(F+20.4,F+29,dt+.6,dt+4.2,"#d8574a"),T.rect(F,F+o+.1,s,s+10,"#efe9dd")}},10);u.q(0,r,0,s,0);for(var d=0;d<a;d++){var E=-r/2+(d+.5)*o,f=d*o;p.t([d*o,s],[(d+1)*o,s],[(d+.5)*o,s+9.2],.05),n.sol.box(E-11.7,E+11.7,dt-.8,dt+.5,n.zs,n.zs+6,"#f4f1ea"),n.sol.box(E-11.9,E+11.9,dt-1.7,dt-.8,n.zs,n.zs+6.1,"#4c3529"),[-11.4,11.4].forEach(function(T){n.sol.box(E+T-.55,E+T+.55,dt-1.4,s+3.4,n.zs+4.9,n.zs+6,"#4c3529"),[1.6,2.7,3.8].forEach(function(A){n.sol.bar([E+T,dt+.5+A,n.zs],[E+T,dt+.5+A,n.zs+5.4],.22,"#c9ccce")}),n.sol.box(E+T-.4,E+T+.4,dt+5.1,dt+5.7,n.zs,n.zs+5.4,"#5a4032")}),[1.6,2.7,3.8].forEach(function(T){n.sol.bar([E-11,dt+.5+T,n.zs+5.5],[E+11,dt+.5+T,n.zs+5.5],.22,"#c9ccce")}),n.sol.box(E-11.4,E+11.4,dt+5.1,dt+5.7,n.zs+5,n.zs+6,"#5a4032"),[-3.8,3.8].forEach(function(T){n.sol.box(E+T-.2,E+T+.2,dt+.5,dt+5.2,n.zs+5.3,n.zs+5.7,"#8d9196")}),n.sol.box(E-12,E+12,s-.4,s+.8,n.zs+4.7,n.zs+6.2,"#4c3529");var _=r/2-(f+13.8);u.q(f+7.6,f+20,dt-.6,s-.6,3.4),n.sol.box(_-6.2,_+6.2,dt-1,dt-.6,n.zy-3.4,n.zy,"#3b2a22"),n.sol.box(_-6.4,_-5.7,dt-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(_+5.7,_+6.4,dt-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(_-13.6,_+6.8,s-.6,s+.4,n.zy-5,n.zy,"#3b2a22"),u.t([f,s],[f+o,s],[f+o/2,s+9.2],.05);var M=r/2-(f+24.9);n.sol.box(M-4,M+4,0,.9,n.zy-5,n.zy,"#cfcbc2"),[[-2.4,9,17.4],[2.6,1,15.4]].forEach(function(T){var A=E+o/2+T[0];n.sol.box(A-1.7,A+1.7,s-3,s+T[2],T[1]-2.2,T[1]+2.2,"#f3f1ea"),[-1.2,1.2].forEach(function(F){n.sol.box(A+F-.3,A+F+.3,s+T[2],s+T[2]+1.1,T[1]-1.7,T[1]+1.7,"#d9d5ca")}),n.sol.box(A-2.1,A+2.1,s+T[2]+1.1,s+T[2]+1.8,T[1]-2.6,T[1]+2.6,"#e9e5da")})}p.done(),u.done();for(var y=new Re,v=n.W/2+4,b=0;b<a;b++){var S=-r/2+(b+.5)*o;[-1,1].forEach(function(T){var A=[S+T*o/2,s-.2,v],F=[S,s+9.6,v],C=[S,s+9.6,-v],B=[S+T*o/2,s-.2,-v];y.quad(A,F,C,B,[0,0],[1.7,0],[1.7,v/5],[0,v/5]),n.sol.skirt(A,F,C,B,1.1,"#efece6")})}n.add(y.mesh(te("#43444a",{map:i.roofTex("tile"),side:fe}))),[-1,1].forEach(function(T){n.end(T,{col:"#f1eee7",rh:0})});for(var g=n.zs+31,x=new Re,I=0;I<=a;I++)qe(x,[-r/2+I*o,0,n.zs+5],[-r/2+I*o,0,g],4.8);qe(x,[-r/2,0,g],[r/2,0,g],4.8);var w=x.mesh(Of("#ffffff"),!0);return w.userData.keep=1,n.add(w),n.sol.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8"),n.done()}function W_(i,t){var e=i.L,n=i.W,r=ce(96,128,function(m,p,u){var d=kn(17);m.fillStyle="#77726c",m.fillRect(0,0,p,u);for(var E=0;E<150;E++)m.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][E%5],m.beginPath(),m.ellipse(d()*p,d()*u,5+d()*6,3.5+d()*4,d()*3,0,7),m.fill()},1,1),s=new Re,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(m){s.quad([m[0][0],0,m[0][1]],[m[1][0],0,m[1][1]],[m[1][0],h,m[1][1]],[m[0][0],h,m[0][1]],[0,0],[m[2],0],[m[2],1],[0,1])}),i.add(s.mesh(te("#ffffff",{map:r,side:fe}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function zf(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function kf(i,t){var e={b31:z_,b33:G_,b35:V_,b37:k_,b21:H_,b41:F_,b43:N_,b45:U_};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function Gf(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),m=Math.floor(Math.max(s[1],a[1],o[1])/n),p=l;p<=c;p++)for(var u=h;u<=m;u++)(e[p+","+u]=e[p+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],m=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(m){var p=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/m,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/m;if(p>=-1e-6&&u>=-1e-6&&p+u<=1.000001)return p*l[2]+u*c[2]+(1-p-u)*h[2]}}return 0}}function Vf(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(m){var p=new Zn;m.o.forEach(function(b,S){S?p.lineTo(b[0],b[1]):p.moveTo(b[0],b[1])}),m.h.forEach(function(b){var S=new Li;b.forEach(function(g,x){x?S.lineTo(g[0],g[1]):S.moveTo(g[0],g[1])}),p.holes.push(S)});var u=null;m.z&&(u={},m.o.forEach(function(b,S){u[Math.round(b[0]*10)+","+Math.round(b[1]*10)]=m.z[S]}),(m.zh||[]).forEach(function(b,S){b.forEach(function(g,x){u[Math.round(m.h[S][x][0]*10)+","+Math.round(m.h[S][x][1]*10)]=g})}));for(var d=new Zi(p),E=d.attributes.position,f=d.index.array,_=0;_<f.length;_++){var M=_-_%3+2-_%3,y=E.getX(f[M]),v=E.getY(f[M]);r.push(i.vx(y),(u&&u[Math.round(y*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((y-i.cx)*a,-(v-i.cy)*a):s.push(y*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Ve;c.setAttribute("position",new he(r,3)),c.setAttribute("normal",new he(o,3)),c.setAttribute("uv",new he(s,2));var h=new xe(c,te("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new oe("#ffffff")},i.register(n.id,h))}})}function Hf(i,t){(t.lines.dis||[]).forEach(function(r){var s=new Ve,a=r.map(function(l){return[i.vx(l[0]),i.gy(l[0],l[1])+.58,i.vz(l[1])]});s.setAttribute("position",new he([].concat(a[0],a[2],a[1],a[0],a[3],a[2]),3)),s.setAttribute("normal",new he([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var o=new xe(s,te("#74bcae",{side:fe}));o.receiveShadow=!0,i.scene.add(o)});var e=null;(t.lines.wheel||[]).forEach(function(r){e=e||te("#ffffff",{map:ce(128,128,function(a){a.clearRect(0,0,128,128),a.strokeStyle=a.fillStyle="#ffffff",a.lineWidth=9,a.lineCap=a.lineJoin="round",a.beginPath(),a.arc(50,18,10,0,7),a.fill(),a.beginPath(),a.moveTo(51,34),a.lineTo(54,66),a.lineTo(86,66),a.lineTo(99,101),a.lineTo(112,96),a.stroke(),a.beginPath(),a.moveTo(53,48),a.lineTo(80,48),a.stroke(),a.beginPath(),a.arc(56,84,32,.12*Math.PI,1.32*Math.PI),a.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var s=new xe(new gn(8,8),e);s.rotation.order="YXZ",s.rotation.set(-Math.PI/2,-r[2],0),s.position.set(i.vx(r[0]),i.gy(r[0],r[1])+.74,i.vz(r[1])),s.receiveShadow=!0,i.scene.add(s)});function n(r,s,a,o){var l=[],c=[];r.forEach(function(p){var u=p[2]-p[0],d=p[3]-p[1],E=Math.hypot(u,d)||1,f=-d/E*s/2,_=u/E*s/2,M=i.gy(p[0],p[1])+a,y=i.gy(p[2],p[3])+a,v=[i.vx(p[0]+f),M,i.vz(p[1]+_)],b=[i.vx(p[2]+f),y,i.vz(p[3]+_)],S=[i.vx(p[2]-f),y,i.vz(p[3]-_)],g=[i.vx(p[0]-f),M,i.vz(p[1]-_)];[v,b,S,v,S,g].forEach(function(x){l.push(x[0],x[1],x[2]),c.push(0,1,0)})});var h=new Ve;h.setAttribute("position",new he(l,3)),h.setAttribute("normal",new he(c,3));var m=new xe(h,te(o));m.receiveShadow=!0,i.scene.add(m)}n(t.lines.dash,.9,.55,"#f1f1ec"),n(t.lines.stall,.55,.62,"#f2f2ee"),n(t.lines.cross,2.4,.56,"#f4f4f0")}function Wf(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,m,p,u,d){for(var E=[],f=[],_=[],M=[],y=0;y<l;y++){var v=[[y,h],[y,m],[y+1,m],[y,h],[y+1,m],[y+1,h]].map(function(g){var x=g[0]/l,I=e.a[0]+a*s*x-o*g[1],w=e.a[1]+o*s*x+a*g[1];return[i.vx(I),i.gy(I,w)+d,i.vz(w),1-x*x*(3-2*x),I*u,w*u]});v.forEach(function(g){E.push(g[0],g[1],g[2]),f.push(1,1,1,g[3]),_.push(g[4],g[5]),M.push(0,1,0)})}var b=new Ve;b.setAttribute("position",new he(E,3)),b.setAttribute("normal",new he(M,3)),b.setAttribute("color",new he(f,4)),b.setAttribute("uv",new he(_,2));var S=new xe(b,te("#ffffff",{map:p,vertexColors:!0,transparent:!0,depthWrite:!1,side:fe}));S.receiveShadow=!0,i.scene.add(S)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Xf(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8,"#2f5f4c"]},n=new Le,r={},s=ce(64,64,function(o){o.fillStyle="#7da65f",o.fillRect(0,0,64,64),o.fillStyle="#4d7536";for(var l=0;l<64;l+=10)o.fillRect(0,l,64,3);o.fillRect(0,0,4,64)},1,1),a=new Re;t.fences.forEach(function(o){if(o[4]==="stone"){var l=i.vx(o[0]),c=i.vz(o[1]),h=i.vx(o[2]),m=i.vz(o[3]),p=Math.hypot(h-l,m-c),u=Math.max(1,Math.round(p/10.5)),d=i.gy(o[0],o[1]),E=-(m-c)/p*.7,f=(h-l)/p*.7,_=function(G,N,R,O){n.slab([l+E*R,G+N,c+f*R],[h+E*R,G+N,m+f*R],[h-E*R,G+N,m-f*R],[l-E*R,G+N,c-f*R],N,O)};_(d-1,11.6,1,"#918a80");for(var M=0;M<6;M++)_(d+1.1+M*1.6,.22,1.08,"#766f66");_(d+10.6,.6,1.5,"#6f6961");for(var y=0;y<=u;y++){var v=l+(h-l)*y/u,b=c+(m-c)*y/u;n.box(v-1.15,v+1.15,d-1,d+12,b-1.15,b+1.15,"#857e74"),n.box(v-1.7,v+1.7,d+12,d+12.8,b-1.7,b+1.7,"#6b655d")}return}for(var S=e[o[4]],g=Math.hypot(o[2]-o[0],o[3]-o[1]),x=Math.max(1,Math.ceil(g/16)),I=[],w=0;w<=x;w++){var T=o[0]+(o[2]-o[0])*w/x,A=o[1]+(o[3]-o[1])*w/x;I.push([i.vx(T),i.gy(T,A),i.vz(A)])}for(var F=0;F<x;F++){var C=I[F],B=I[F+1];o[4]==="slat"?a.quad(C,B,[B[0],B[1]+S[0],B[2]],[C[0],C[1]+S[0],C[2]],[0,0],[1,0],[1,1],[0,1]):qe(r[S[1]]=r[S[1]]||new Re,C,B,S[0]),n.box(C[0]-.35,C[0]+.35,C[1],C[1]+S[0]+.5,C[2]-.35,C[2]+.35,S[1])}}),i.put(a.mesh(te("#ffffff",{map:s,side:fe}))),Object.keys(r).forEach(function(o){var l=r[o].mesh(ds(o),!1);l.receiveShadow=!1,i.put(l)}),i.put(n.mesh())}function Yf(i,t){var e=new Le,n=kn(9),r=ce(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Re;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,m=a[4]/2,p=0;p<l;p++){var u=p*o/l,d=(p+1)*o/l,E=a[5]*(.94+n()*.12),f=function(x,I){var w=a[0]+c*x-h*I,T=a[1]+h*x+c*I;return[i.vx(w),i.gy(a[0]+c*x,a[1]+h*x),i.vz(T)]},_=f(u,-m),M=f(d,-m),y=f(d,m),v=f(u,m),b=function(x){return[x[0],x[1]+E,x[2]]},S=(d-u)/7,g=E/7;s.quad(v,y,b(y),b(v),[0,0],[S,0],[S,g],[0,g]),s.quad(M,_,b(_),b(M),[0,0],[S,0],[S,g],[0,g]),s.quad(b(v),b(y),b(M),b(_),[0,0],[S,0],[S,m/3.5],[0,m/3.5]),s.quad(_,v,b(v),b(_),[0,0],[.6,0],[.6,g],[0,g]),s.quad(y,M,b(M),b(y),[0,0],[.6,0],[.6,g],[0,g])}}),i.put(s.mesh(te("#ffffff",{map:r,side:fe})))}function Zf(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new At(c[0],c[1])}),r=new ta(n,7),s=new nn(r,te("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new Ge,o=new oe,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function Jf(i,t){for(var e=t.gap33,n=cn(i,e,e.z),r=new Le,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,m=function(N,R){return[c-h*Math.cos(N),2.6+(l-2.6)*Math.sin(N),R]},p=kn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var d=0;d<8;d++)r.bar(m(d*Math.PI/8,u),m((d+1)*Math.PI/8,u),.35,s)}for(var E=0;E<=8;E+=1){var f=m(E*Math.PI/8,-19),_=m(E*Math.PI/8,-3);r.bar(f,_,.22,s)}for(var M=0;M<74;M++)for(var y=p()*p()*1.9+(M%3?0:1.1),v=-19.4+p()*16.8,b=m(y,v),S=.7+p()*1.1,g=["#5f8a3e","#4c7431","#6b9044"][M%3],x=b[1]+.35,I=S*.9,w=0;w<6;w++){var T=w/6*6.2832+M,A=(w+1)/6*6.2832+M;r.tri([b[0],x+.9,v],[b[0]+I*Math.cos(T),x-.2,v+I*Math.sin(T)],[b[0]+I*Math.cos(A),x-.2,v+I*Math.sin(A)],g),r.tri([b[0],x-.9,v],[b[0]+I*Math.cos(T),x-.2,v+I*Math.sin(T)],[b[0]+I*Math.cos(A),x-.2,v+I*Math.sin(A)],g)}Qe(i,n,r.mesh());var F=ce(320,160,function(N){N.clearRect(0,0,320,160);for(var R=0;R<26;R++)for(var O=8+R*12+p()*8,$=160,q=10+Math.floor(p()*26),ot=0;ot<q;ot++)N.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(R+ot)%4],N.beginPath(),N.arc(O,$,2.4+p()*2.8,0,7),N.fill(),O+=(p()-.5)*8,$-=3.4+p()*2},1,1,!0),C=new Re,B=-e.w/2+.35;C.quad([B,.5,34],[B,.5,-6],[B,15,-6],[B,15,34],[0,0],[1,0],[1,1],[0,1]);var G=C.mesh(te("#ffffff",{map:F,transparent:!0,alphaTest:.4,side:fe}),!1);Qe(i,n,G)}function Kf(i,t){var e=new Le,n=new Re,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],m=a[6],p=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.max(6,Math.round((h-m)/.72)),E=(l[0]-o[0])/u,f=(l[1]-o[1])/u,_=p==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],M=p==="t"?2.7:p==="w"?.35:1.1,y=c-(p==="t"?M:0);function v(R,O,$){return[i.vx(o[0]+E*R-f*O),$,i.vz(o[1]+f*R+E*O)]}function b(R){return h+(m-h)*R/u+.7}for(var S=0;S<d;S++){var g=u*S/d,x=u*(S+1)/d,I=b(g),w=b(x);e.quad(v(g,-y,I),v(x,-y,I),v(x,y,I),v(g,y,I),_[0]),e.quad(v(x,-y,I),v(x,-y,w-.1),v(x,y,w-.1),v(x,y,I),_[1])}[-1,1].forEach(function(R){var O=R*y,$=R*(y+M),q=p==="t"?1:p==="w"?.1:1.4,ot=v(-.6,O,h+.7+q),ut=v(u+.4,O,m+.7+q),J=v(u+.4,$,m+.7+q),U=v(-.6,$,h+.7+q),K=p==="t"?"#efe9db":"#efeeea";e.quad(ot,ut,J,U,K),[[ot,ut],[U,J]].forEach(function(j){e.quad([j[0][0],j[0][1]-5,j[0][2]],[j[1][0],j[1][1]-5,j[1][2]],j[1],j[0],K)}),e.quad([ut[0],ut[1]-5,ut[2]],[J[0],J[1]-5,J[2]],J,ut,K)});function T(R,O){var $=v(0,R,h+5.5),q=v(u,R,m+5.5);e.bar($,q,.5,r),O&&e.bar([$[0],$[1]-2.2,$[2]],[q[0],q[1]-2.2,q[2]],.3,r);for(var ot=0;ot<=5;ot++){var ut=v(u*ot/5,R,0),J=b(u*ot/5)-.6;e.box(ut[0]-.25,ut[0]+.25,J,J+5.4,ut[2]-.25,ut[2]+.25,r)}}if(p==="t"){T(0,0);var A=u+2.4,F=m+.5;[1.5,2.7,3.9,5].forEach(function(R){e.bar(v(A,-c+.6,F+R),v(A,c-.6,F+R),R>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(R){var O=v(A,R,0);e.box(O[0]-.28,O[0]+.28,F,F+5.2,O[2]-.28,O[2]+.28,r)})}else T(-c+.5,1),T(c-.5,1);if(p==="w"){var C="#1f5a40",B=h+.7,G=v(-1.6,-c-.4,B),N=v(-1.6,c+.4,B);[G,N].forEach(function(R){e.box(R[0]-.4,R[0]+.4,B-1,B+10.4,R[2]-.4,R[2]+.4,C)}),e.bar([G[0],B+10,G[2]],[N[0],B+10,N[2]],.7,C),e.bar([G[0],B+5,G[2]],[N[0],B+5,N[2]],.35,C),qe(n,[G[0],B+.4,G[2]],[N[0],B+.4,N[2]],9.2)}});var s=n.mesh(ds("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],m=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},p=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,d){var E=h[(d+1)%4];e.quad(p(u),p(E),m(E),m(u),"#a8a196")}),e.quad(m(h[0]),m(h[1]),m(h[2]),m(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),m=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var p=Math.round(a[3]/4),u=a[3]/p,d=0;d<p;d++)e.bar([l+h*d*u,o+4.4,c+m*d*u],[l+h*(d+1)*u,o+4.4,c+m*(d+1)*u],.7,d%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+m*a[3]),o+4.2,c+m*a[3]-.7,c+m*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function $f(i,t){var e=new Ge,n=tr([new Pi(.35,.5,30,6).translate(0,15,0),new fn(6,.5,.6).translate(0,30,2.4).rotateY(0),new fn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new nn(n,te("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=tr([new fn(8,.5,2.2).translate(0,2.1,0),new fn(8,2,.4).translate(0,3.4,-1.1),new fn(.6,2,2).translate(-3,1,0),new fn(.6,2,2).translate(3,1,0)]),a=new nn(s,te("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function qf(i,t){(t.stops||[]).forEach(function(e,n){var r=cn(i,{c:e,ang:e[2]},0),s=new Le,a=new Re;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(te("#a9cbd8",{transparent:!0,opacity:.42,side:fe,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),Qe(i,r,s.mesh(),n?null:"bus-stop")})}function jf(i,t){(t.buses||[]).forEach(function(e){var n=cn(i,{c:e,ang:e[2]},0),r=new Le,s=25,a=5.6,o=ce(512,128,function(c,h,m){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,m),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var p=70;p<h-20;p+=62)c.fillRect(p,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,m-12,h,12)},1,1,!0),l=new Re;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var m=0;m<10;m++){var p=m/10*6.2832,u=(m+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(p),2.2+2.2*Math.sin(p),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(te("#ffffff",{map:o,side:fe})))})}function cn(i,t,e){var n=new Ge;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function Qe(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Qf(i,t){var e=new Le,n=new Re,r=ce(256,128,function(w){w.fillStyle="#efe2c9",w.fillRect(0,0,256,128),[[26,1],[154,0]].forEach(function(T){w.fillStyle="#fff",w.fillRect(T[0]-5,24,74,T[1]?104:74),w.fillStyle="#4c606d",w.fillRect(T[0],30,30,T[1]?98:62),w.fillRect(T[0]+34,30,30,T[1]?98:62)}),w.fillStyle="#7c5a3e",w.fillRect(0,122,256,6)},1,1),s=new Re;function a(w,T,A,F,C){var B=Math.cos(w.ang),G=Math.sin(w.ang),N=w.len/2+C,R=w.wid/2+C,O=Math.min(R,N*.6),$=function(pt,Lt,Et){return[i.vx(w.c[0]+B*pt-G*Et),T+Lt,i.vz(w.c[1]+G*pt+B*Et)]},q=$(-N,A,-R),ot=$(N,A,-R),ut=$(N,A,R),J=$(-N,A,R),U=$(-N+O,A+F,0),K=$(N-O,A+F,0),j=w.len/10,at=Math.hypot(R,F)/10;n.quad(J,ut,K,U,[0,0],[j,0],[j-O/10,at],[O/10,at]),n.quad(ot,q,U,K,[0,0],[j,0],[j-O/10,at],[O/10,at]),n.tri(q,J,U,[0,0],[R/5,0],[R/10,at]),n.tri(ut,ot,K,[0,0],[R/5,0],[R/10,at]),e.quad(q,ot,ut,J,"#efe9dd")}function o(w,T,A,F){for(var C=0;C<w.length;C++){var B=w[C],G=w[(C+1)%w.length],N=Math.max(1,Math.round(Math.hypot(G[0]-B[0],G[1]-B[1])/22)),R=[i.vx(B[0]),T-6,i.vz(B[1])],O=[i.vx(G[0]),T-6,i.vz(G[1])];e.quad(R,O,[O[0],T,O[2]],[R[0],T,R[2]],"#8d8478"),s.quad([R[0],T,R[2]],[O[0],T,O[2]],[O[0],T+A,O[2]],[R[0],T+A,R[2]],[0,0],[N,0],[N,F],[0,F])}}t.cottages.forEach(function(w,T){o(w.poly,w.z,26,2),a(w.r,w.z,26,12,3.4);var A=w.r.c;e.box(i.vx(A[0])+6,i.vx(A[0])+9,w.z+28,w.z+43,i.vz(A[1])-1.5,i.vz(A[1])+1.5,"#8a5a48");var F=w.poly.reduce(function(G,N){return N[1]>G[1]?N:G}),C=i.vx(A[0]),B=i.vz(Math.max.apply(0,w.poly.map(function(G){return G[1]})));e.box(C-3.4,C+3.4,w.z,w.z+9.6,B-3,B+.4,"#5b4032"),e.box(C-5,C+5,w.z+10,w.z+10.8,B-2,B+5,"#5b4a41")}),l("cottages");function l(w){[e.mesh(),s.mesh(te("#ffffff",{map:r,side:fe})),n.mesh(te("#5b4a41",{map:i.roofTex("tile"),side:fe}))].forEach(function(T){T&&(T.userData={id:w,part:w},i.scene.add(T),i.register(w,T))}),e=new Le,s=new Re,n=new Re}var c=t.priv,h=Math.cos(c.ang),m=Math.sin(c.ang),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(w){var T=w[0]*c.len/2,A=w[1]*c.wid/2;return[c.c[0]+h*T-m*A,c.c[1]+m*T+h*A]});o(p,c.z,13,1),a(c,c.z,13,10,3),l("pool-eco");var u=t.locker,d=cn(i,{c:[u[0],u[1]],ang:u[3]},u[2]),E=ce(256,160,function(w,T,A){w.fillStyle="#e2001a",w.fillRect(0,0,T,A),w.fillStyle="#ffffff";for(var F=0;F<8;F++)for(var C=0;C<4;C++)F===3&&C<2||(w.fillStyle="#f7f7f5",w.fillRect(F*32+2,34+C*31,28,28));w.fillStyle="#26282b",w.fillRect(99,36,26,56),w.fillStyle="#ffffff",w.font="700 21px Arial",w.textAlign="center",w.fillText("\u041D\u041E\u0412\u0410 \u041F\u041E\u0428\u0422\u0410",T/2,24)},1,1,!0),f=new Le;f.box(-7.5,7.5,.5,10,-2,2,"#e2001a"),f.box(-8.4,8.4,10.6,11.2,-3.6,3.4,"#c9ccce"),f.box(-8,8,.5,1.1,-4,3,"#b9b5ac"),Qe(i,d,f.mesh(),"np-locker");var _=new Re;[[-1,-2.1],[1,2.1]].forEach(function(w){_.quad([-w[0]*-7.4*-1,1,w[1]],[w[0]*7.4,1,w[1]],[w[0]*7.4,10,w[1]],[-w[0]*7.4,10,w[1]],[0,0],[1,0],[1,1],[0,1])}),Qe(i,d,_.mesh(te("#ffffff",{map:E,side:fe})),"np-locker");var M=t.tramp,y=cn(i,{c:M,ang:-.168},M[2]),v=new Le,b=13,S=8.6,g=new Re,x=[[-b,-S],[-b/3,-S],[b/3,-S],[b,-S],[b,S],[b/3,S],[-b/3,S],[-b,S]];v.box(-b,b,3,3.5,-S,S,"#2b3a8c","#2f6fd0"),v.box(-b+1.7,b-1.7,3.5,3.7,-S+1.7,S-1.7,"#1c1e21"),v.box(-b+1.7,-b+2.6,3.5,3.8,-S+1.7,S-1.7,"#f2c230"),v.box(b-2.6,b-1.7,3.5,3.8,-S+1.7,S-1.7,"#f2c230"),x.forEach(function(w,T){for(var A=0;A<14;A+=1.4)v.box(w[0]-.42,w[0]+.42,A,A+1.4,w[1]-.42,w[1]+.42,Math.round(A/1.4)%2?"#ffffff":"#d8242e");for(var F=x[(T+1)%8],C=Math.hypot(F[0]-w[0],F[1]-w[1]),B=Math.round(C/1.7),G=0;G<B;G++){var N=[w[0]+(F[0]-w[0])*G/B,14,w[1]+(F[1]-w[1])*G/B],R=[w[0]+(F[0]-w[0])*(G+1)/B,14,w[1]+(F[1]-w[1])*(G+1)/B];v.bar(N,R,.8,G%2?"#ffffff":"#d8242e")}xh(g,[w[0],3.8,w[1]],[F[0],3.8,F[1]],10)}),v.bar([b+4,0,0],[b,3.2,0],.7,"#8d9398"),Qe(i,y,v.mesh(),"trampoline");var I=g.mesh(i.net("#dfe3e2",.75),!1);I.receiveShadow=!1,y.add(I),td(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function td(i,t,e,n,r){var s=cn(i,t,e+.8),a=new Le,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",m="#f2c230",p="#2f6fd0",u="#3f9a4a",d="#8a5a3a",E="#7d4fb0";function f(z,Y,nt,yt,xt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(Tt){a.box(z+Tt[0]-.4,z+Tt[0]+.4,0,14.5,Y+Tt[1]-.4,Y+Tt[1]+.4,nt)}),a.box(z-3.8,z+3.8,6,6.6,Y-3.8,Y+3.8,"#b98b5a"),[-1,1].forEach(function(Tt){a.box(z-3.8,z+3.8,7,9,Y+Tt*3.7-.2,Y+Tt*3.7+.2,yt)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(Tt,Yt,$t){var W=$t[(Yt+1)%4];a.tri([z+Tt[0],14,Y+Tt[1]],[z+W[0],14,Y+W[1]],[z,14+xt,Y],c?"#d4733a":yt)})}function _(z,Y,nt,yt,xt){a.slab([z-1.5*(yt?1:0),6.8,Y-1.5*(nt?1:0)],[z+1.5*(yt?1:0),6.8,Y+1.5*(nt?1:0)],[z+nt+1.5*(yt?1:0),1.2,Y+yt+1.5*(nt?1:0)],[z+nt-1.5*(yt?1:0),1.2,Y+yt-1.5*(nt?1:0)],.8,xt)}function M(z,Y,nt,yt){[-1,1].forEach(function(xt){[-1,1].forEach(function(Tt){a.bar([z+xt*nt/2,0,Y+Tt*3.2],[z+xt*nt/2,11.4,Y],.8,yt)})}),a.bar([z-nt/2,11.4,Y],[z+nt/2,11.4,Y],.8,m),[-.24,.24].forEach(function(xt){[-1.2,1.2].forEach(function(Tt){a.bar([z+xt*nt+Tt,11.2,Y],[z+xt*nt+Tt,3,Y],.18,"#3a3f44")}),a.box(z+xt*nt-1.7,z+xt*nt+1.7,2.6,3.1,Y-.9,Y+.9,xt>0?p:h)})}function y(z,Y,nt){a.box(z-4,z+4,1.8,2.4,Y-1.1,Y+1.1,d),a.box(z-4,z+4,2.6,4.6,Y+.9*nt,Y+1.3*nt,d),a.box(z-3.2,z-2.6,0,1.8,Y-1,Y+1,"#33373b"),a.box(z+2.6,z+3.2,0,1.8,Y-1,Y+1,"#33373b")}if(c){var v=-o*.3,b=-3;f(v,b,"#5a3626",m,6),f(v+14,b-2,"#5a3626",m,8),f(v+27,b+1,"#5a3626",m,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(z){for(var Y=7,nt=0;nt<Y;nt++){var yt=z[0]+(z[1]-z[0])*nt/Y,xt=z[0]+(z[1]-z[0])*(nt+1)/Y,Tt=function(Yt){var $t=(Yt-z[0])/(z[1]-z[0]);return 6.3+Math.sin($t*3.1416)*1.3};a.slab([v+yt,Tt(yt),b+z[2]-2],[v+xt-.1,Tt(xt),b+z[2]-2],[v+xt-.1,Tt(xt),b+z[2]+2],[v+yt,Tt(yt),b+z[2]+2],.5,nt%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Yt){[2.2,3.8].forEach(function($t){a.bar([v+yt,Tt(yt)+$t,b+z[2]+Yt],[v+xt,Tt(xt)+$t,b+z[2]+Yt],.35,m)})})}});var S=[v+14,b+7.4];a.cyl(S[0],S[1],.4,.4,0,9,"#5a3626",6);for(var g=0;g<14;g++){var x=-1.6+g*.36,I=x+.36,w=6.6-g*.39,T=w-.39,A=function(z,Y,nt){return[S[0]+Y*Math.cos(z),nt,S[1]+Y*Math.sin(z)]};a.slab(A(x,1.6,w),A(I,1.6,T),A(I,4.4,T),A(x,4.4,w),.5,h),a.slab(A(x,4.3,w+1.2),A(I,4.3,T+1.2),A(I,4.7,T+1.2),A(x,4.7,w+1.2),1.4,"#b7252b")}_(v+27,b+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(z){a.bar([v+27+z,7.6,b+5],[v+27+z,2,b+15],.5,m)}),_(v-4,b,-8,0,"#b98b5a");var F=o*.24,C=-l*.22,B=34;a.bar([F-B/2,12,C],[F+B/2,12,C],.9,m),[-1,1].forEach(function(z){[-1,1].forEach(function(Y){a.bar([F+z*B/2,0,C+Y*3.6],[F+z*B/2,12,C],.8,p)}),[3,6,9].forEach(function(Y){var nt=3.6*(1-Y/12);a.bar([F+z*B/2,Y,C-nt],[F+z*B/2,Y,C+nt],.5,p)}),[-1,1].forEach(function(Y){a.bar([F+z*B/6,0,C+Y*3.6],[F+z*B/6,12,C],.8,h)})}),[-B/3,B/3].forEach(function(z){[-3,3].forEach(function(Y){a.bar([F+z+Y,11.8,C],[F+z+Y,3,C-1.6],.35,"#e0722a"),a.bar([F+z+Y,11.8,C],[F+z+Y,3,C+1.6],.35,"#e0722a")}),[-1,1].forEach(function(Y){a.box(F+z-2.8,F+z+2.8,3,3.5,C+Y*1.8-.9,C+Y*1.8+.9,h),a.box(F+z-2.8,F+z+2.8,3.5,6,C+Y*2.7-.2,C+Y*2.7+.2,h)}),a.box(F+z-2.4,F+z+2.4,1.6,1.9,C-1.6,C+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(z){[-.9,.9].forEach(function(Y){a.bar([F+z+Y,11.8,C],[F+z+Y,3.2,C],.18,"#3a3f44")}),a.box(F+z-1.2,F+z+1.2,2.8,3.2,C-.8,C+.8,z>0?p:h)});var G=o*.3,N=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(z){a.box(G+z[0]-.4,G+z[0]+.4,0,10.5,N+z[1]-.4,N+z[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(z){a.bar([G+z[0],10.3,N+z[1]],[G+z[2],10.3,N+z[3]],.5,"#4a4f54")}),a.box(G-7,G-6.4,.4,9.4,N-3.4,N+3.4,h);for(var R=0;R<9;R++)a.box(G-6.4,G-6,1.4+R%3*2.8,2.2+R%3*2.8,N-2.4+Math.floor(R/3)*2,N-1.6+Math.floor(R/3)*2,[m,"#ffffff",p][R%3]);for(var O=-6;O<=6;O+=2)a.bar([G+O,0,N-4],[G+O,10.3,N-4],.2,"#2b2e31");for(var $=2;$<10;$+=2)a.bar([G-7,$,N-4],[G+7,$,N-4],.2,"#2b2e31");y(0,l*.38,1),y(-o*.32,l*.38,1)}else{var q="#4a5fc0",ot="#d3264f",ut="#b9cc3a",J=-52,U=3.6;f(J,U,q,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(z){a.box(J+9+z[0]-.4,J+9+z[0]+.4,0,10.4,U+z[1]-.4,U+z[1]+.4,E)}),a.box(J+5.2,J+12.8,6,6.6,U-3.8,U+3.8,"#b98b5a"),a.box(J+5.2,J+12.8,7,9.2,U-3.9,U-3.5,ot),_(J,U+4,0,8.6,ut),_(J+12.8,U,9,0,ot),a.cyl(J+9,U+6.4,1.5,1.5,0,6.5,E,10),a.tri([J+5,10.4,U-4],[J+13,10.4,U-4],[J+9,14,U-4],"#5f7fd6"),a.tri([J+5,10.4,U+4],[J+13,10.4,U+4],[J+9,14,U+4],"#5f7fd6"),a.quad([J+5,10.4,U-4],[J+9,14,U-4],[J+9,14,U+4],[J+5,10.4,U+4],"#4d6cc8"),a.quad([J+13,10.4,U-4],[J+9,14,U-4],[J+9,14,U+4],[J+13,10.4,U+4],"#7391e2");var K=-27,j=-3;a.box(K-2,K+1.6,5.4,6,j-1.8,j+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(z){a.box(K+z[0]-.3,K+z[0]+.3,0,9,j+z[1]-.3,j+z[1]+.3,ot)}),a.slab([K+1.6,5.8,j-1.4],[K+1.6,5.8,j+1.4],[K+10.4,1,j+1.4],[K+10.4,1,j-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(z){a.bar([K+1.6,6.8,j+z],[K+10.4,1.8,j+z],.5,ot),a.bar([K-5,0,j+z],[K-2,5.6,j+z],.5,p)});for(var at=1;at<5;at++)a.box(K-5+at*.62-.2,K-5+at*.62+.3,at*1.15,at*1.15+.35,j-1.5,j+1.5,m);for(var pt=-26,Lt=9.4,Et=0;Et<12;Et++){var jt=Et/12*6.2832,rt=(Et+1)/12*6.2832;a.tri([pt,2,Lt],[pt+5.6*Math.cos(jt),1.8,Lt+5.6*Math.sin(jt)],[pt+5.6*Math.cos(rt),1.8,Lt+5.6*Math.sin(rt)],[ot,"#ffffff",p,"#ffffff",m,"#ffffff",E,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][Et]),a.bar([pt+5.5*Math.cos(jt),4.6,Lt+5.5*Math.sin(jt)],[pt+5.5*Math.cos(rt),4.6,Lt+5.5*Math.sin(rt)],.35,Et%2?p:ot),Et%3===0&&a.bar([pt+5.5*Math.cos(jt),1.8,Lt+5.5*Math.sin(jt)],[pt+5.5*Math.cos(jt),4.6,Lt+5.5*Math.sin(jt)],.35,p)}a.cyl(pt,Lt,.5,.5,0,4.4,"#8d9398"),M(-7,-1.6,15,p),[-1,1].forEach(function(z){a.bar([-7+z*7.5,0,-1.6-3.2],[-7+z*7.5,0,-1.6+3.2],.5,m)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(z,Y){var nt=Math.cos(z[2]),yt=Math.sin(z[2]),xt=function($t,W){return[z[0]+nt*$t-yt*W,z[1]+yt*$t+nt*W]};a.poly([xt(-4.6,-.6),xt(4.6,-.6),xt(4.6,.6),xt(-4.6,.6)],0,10.4,Y===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var Tt=0;Tt<9;Tt++){var Yt=xt(-3.4+Tt%3*3.2+(Tt>2&&Tt<6?1:0),.75);a.box(Yt[0]-.5,Yt[0]+.5,1.6+Math.floor(Tt/3)*3,2.5+Math.floor(Tt/3)*3,Yt[1]-.35,Yt[1]+.35,[ot,m,u,"#ffffff","#e8742a"][(Tt+Y)%5])}});var H=9,st=3.8;a.box(H-8,H+1,1.2,4.6,st-2,st+2,u),a.box(H+1,H+6,1.2,3.6,st-2.2,st+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(z){a.box(H+z[0]-.3,H+z[0]+.3,3.6,8.4,st+z[1]-.3,st+z[1]+.3,"#2f7f3b")}),a.box(H+.4,H+6.6,8.4,9.2,st-2.8,st+2.8,u),a.cyl(H-6,st,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(H-8.4,H-8,1.6,4,st-1.6,st+1.6,m),[-6.4,-3,3.4].forEach(function(z){[-2.2,2.2].forEach(function(Y){a.cyl(H+z,st+Y,1.1,1.1,.2,2.3,m)})}),a.box(H+7.4,H+13,1.2,3.8,st-2,st+2,"#4fb05b"),[8.8,11.8].forEach(function(z){[-2.2,2.2].forEach(function(Y){a.cyl(H+z,st+Y,1.1,1.1,.2,2.3,m)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(z){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(Y,nt){var yt=-1.6+nt*.8;z[2]?a.box(z[0]+yt-.3,z[0]+yt+.3,2.1,2.5,z[1]-4.6,z[1]+4.6,Y):a.box(z[0]-4.6,z[0]+4.6,2.1,2.5,z[1]+yt-.3,z[1]+yt+.3,Y)}),[-3.4,3.4].forEach(function(Y){z[2]?a.box(z[0]-1.6,z[0]+1.6,0,2.1,z[1]+Y-.3,z[1]+Y+.3,"#4a4f54"):a.box(z[0]+Y-.3,z[0]+Y+.3,0,2.1,z[1]-1.6,z[1]+1.6,"#4a4f54")})})}Qe(i,s,a.mesh(),n)}function ed(i,t){var e=t.s43,n,r;r=cn(i,e.pool,0),n=new Le;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(rt){n.box(rt[0],rt[1],0,1.5,rt[2],rt[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(rt){[-1,1].forEach(function(H){n.bar([rt[0]+H,1.4,rt[1]+1.2],[rt[0]+H,4.2,rt[1]+.6],.3,"#c5cace"),n.bar([rt[0]+H,4.2,rt[1]+.6],[rt[0]+H,1,rt[1]-1],.3,"#c5cace")})});function l(rt,H,st,z){var Y=Math.cos(st),nt=Math.sin(st),yt=function(xt,Tt,Yt){return[rt+Y*xt-nt*Yt,Tt,H+nt*xt+Y*Yt]};n.slab(yt(-3.6,2,-1.45),yt(1.6,2,-1.45),yt(1.6,2,1.45),yt(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(yt(1.6,2,-1.45),yt(4.4,4.3,-1.45),yt(4.4,4.3,1.45),yt(1.6,2,1.45),.6,z?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(yt(-3.2,2.3,-1.2),yt(1.4,2.3,-1.2),yt(1.4,2.3,1.2),yt(-3.2,2.3,1.2),.3,z?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(xt){[-1.1,1.1].forEach(function(Tt){var Yt=yt(xt,0,Tt);n.box(Yt[0]-.2,Yt[0]+.2,.6,1.8,Yt[2]-.2,Yt[2]+.2,"#9aa0a5")})})}function c(rt,H,st){st=st||5.6,n.box(rt-.25,rt+.25,.6,12,H-.25,H+.25,"#8d9398"),[[-st,-st],[st,-st],[st,st],[-st,st]].forEach(function(z,Y,nt){var yt=nt[(Y+1)%4],xt=[rt+z[0],9.6,H+z[1]],Tt=[rt+yt[0],9.6,H+yt[1]];n.tri(xt,Tt,[rt,12.6,H],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][Y]),n.quad([xt[0],8.7,xt[2]],[Tt[0],8.7,Tt[2]],Tt,xt,"#cdd5da"),n.tri([rt,9.5,H],[Tt[0],9.5,Tt[2]],[xt[0],9.5,xt[2]],"#b9c1c6")})}function h(rt,H,st){var z=Math.abs(Math.cos(st))>.5,Y=z?4.4:3.6,nt=z?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(yt){n.box(rt+yt[0]*Y-.3,rt+yt[0]*Y+.3,.6,9.4,H+yt[1]*nt-.3,H+yt[1]*nt+.3,"#f2f0ea")}),n.box(rt-Y-.5,rt+Y+.5,9.4,10,H-nt-.5,H+nt+.5,"#fbfaf6"),n.box(rt-Y+.6,rt+Y-.6,1,2.6,H-nt+.8,H+nt-.8,"#e9e5da","#ffffff"),n.box(rt-Y+.4,rt+Y-.4,2.6,4.6,H-nt+.4,H-nt+1,"#d9d4c7")}var m=s+6,p;for(p=0;p<4;p++)c(-m+(p+.5)*2*m/4,-a-9.6,4.9);for(p=0;p<11;p++)l(-m+2+p*(2*m-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(rt){c(rt,a+9,4.9)}),p=0;p<14;p++){var u=-m+1+p*(2*m-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,p%2)}for(p=0;p<10;p++)l(-s-9.4,-a-1+p*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),Qe(i,r,n.mesh(),"pool"),td(i,e.kids2,0,"kids2","pool"),X_(i,e.cafe);for(var d=cn(i,e.cafe,0),E=new Le,f=e.cafe.len/2,_=e.cafe.wid/2,M=Math.sin(e.cafe.ang)>=0?1:-1,y=0;y<5;y++){var v=M*(-f*.78+y*f*.38),b=M*(_+5.2);E.box(v-1.5,v+1.5,3.6,4,b-1.5,b+1.5,"#8d9499","#b4babd"),E.box(v-.25,v+.25,.6,3.6,b-.25,b+.25,"#6d7479"),[-2.6,2.6].forEach(function(rt){E.box(v-.9,v+.9,.6,2.3,b+rt-.8,b+rt+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(rt,H){E.box(Math.min(M*(f-1),M*(f+3+H*2.2)),Math.max(M*(f-1),M*(f+3+H*2.2)),0,rt[1],-_*.8,_*.8,"#bdb8ae","#e6e2d9")}),E.box(Math.min(M*(f+.4),M*(f+2.6)),Math.max(M*(f+.4),M*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(rt){var H=M*(f+5),st=M*(_+3)+rt*1.9;[-1.7,1.7].forEach(function(z){for(var Y=0;Y<8;Y++)E.bar([H+z+1.1*Math.cos(Y*.7854),1.7+1.1*Math.sin(Y*.7854),st],[H+z+1.1*Math.cos(Y*.7854+.7854),1.7+1.1*Math.sin(Y*.7854+.7854),st],.2,"#2b2e32")}),E.bar([H-1.7,1.7,st],[H-.3,3.2,st],.22,"#33567a"),E.bar([H-.3,3.2,st],[H+1.2,3.4,st],.22,"#33567a"),E.bar([H+1.2,3.8,st],[H+1.7,1.7,st],.22,"#33567a")}),Qe(i,d,E.mesh(),"cafe"),r=cn(i,e.terrace,0),n=new Le;for(var S=e.terrace.len/2,g=e.terrace.wid/2,x=g,I=0;I<5;I++){var w=-S+(I+.5)*2*S/5;c(w,x-8.4,S/5-.7),[-1,1].forEach(function(rt){n.box(w-4,w+4,1,2.8,x-8.4+rt*5-.9,x-8.4+rt*5+.9,"#8a6a4c","#e9e2d2")}),n.box(w-2,w+2,3,3.5,x-10,x-6.8,"#7a5a3f"),n.box(w-.3,w+.3,1,3,x-8.7,x-8.1,"#54483d")}n.box(-S,S,.9,5,x-.9,x,"#e9eaea","#f6f6f4");for(var T=0;T<5;T++){var A=-S+(T+.5)*2*S/5,F=-g+9;n.cyl(A,F,.3,.3,.8,3.3,"#7d858b",6),n.cyl(A,F,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(rt){var H=rt*1.5708+.6;n.box(A+4*Math.cos(H)-.9,A+4*Math.cos(H)+.9,.8,2.5,F+4*Math.sin(H)-.9,F+4*Math.sin(H)+.9,"#9aa3a9","#c7ced2")})}Qe(i,r,n.mesh(),"cafe"),Y_(i,e.field),n=new Le;var C=e.bbq[0].map(function(rt){return[i.vx(rt[0]),i.vz(rt[1])]}),B=function(rt,H){var st=C[0][0]*(1-rt)+C[1][0]*rt,z=C[0][1]*(1-rt)+C[1][1]*rt,Y=C[3][0]*(1-rt)+C[2][0]*rt,nt=C[3][1]*(1-rt)+C[2][1]*rt;return[st*(1-H)+Y*H,z*(1-H)+nt*H]};[.18,.4,.62,.84].forEach(function(rt,H){var st=B(rt,.62);n.box(st[0]-5,st[0]+5,2.9,3.5,st[1]-1.7,st[1]+1.7,"#ffffff"),n.box(st[0]-4,st[0]-3.4,.8,2.9,st[1]-1,st[1]+1,"#c9c5bc"),n.box(st[0]+3.4,st[0]+4,.8,2.9,st[1]-1,st[1]+1,"#c9c5bc"),[-1,1].forEach(function(z){n.box(st[0]-4.6,st[0]+4.6,1.8,2.2,st[1]+z*3.3-.7,st[1]+z*3.3+.7,"#a0714a")}),H%2&&G(st[0],st[1])});function G(rt,H){n.box(rt-.2,rt+.2,3,11,H-.2,H+.2,"#8d9398"),n.box(rt-5,rt+5,11,11.5,H-4,H+4,"#ffffff")}var N=B(.22,.05),R=B(.8,.05);n.bar([N[0],1.2,N[1]],[R[0],1.2,R[1]],2.2,"#cbbf a6".replace(" ",""));for(var O=0;O<5;O++)n.bar([N[0],2.6+O*1.6,N[1]],[R[0],2.6+O*1.6,R[1]],1.55,O%2?"#d8ccb2":"#c6b99c");n.bar([N[0],10.4,N[1]],[R[0],10.4,R[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(rt){var H=B(rt,.16);n.box(H[0]-3,H[0]+3,.8,4.2,H[1]-1.4,H[1]+1.4,"#7f7a72","#33363a"),n.box(H[0]+1.4,H[0]+2.8,4.2,10,H[1]-1.1,H[1]+.5,"#8e877d"),n.box(H[0]-2.4,H[0]+1,4.2,4.6,H[1]-1,H[1]+1,"#c2512a")});var $=n.mesh();$.userData={id:"bbq"},i.scene.add($),i.register("bbq",$),r=cn(i,{c:e.plaza,ang:0},0),n=new Le,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var q=0;q<20;q++)if(q%5!==0){var ot=q/20*6.2832,ut=(q+1)/20*6.2832;n.slab([7.4*Math.cos(ot),2.8,7.4*Math.sin(ot)],[7.4*Math.cos(ut),2.8,7.4*Math.sin(ut)],[5.6*Math.cos(ut),2.8,5.6*Math.sin(ut)],[5.6*Math.cos(ot),2.8,5.6*Math.sin(ot)],1.8,"#9a6a44")}e.ham.forEach(function(rt,H){var st=rt[0]-e.plaza[0],z=rt[1]-e.plaza[1],Y=-.825*5.4,nt=.565*5.4,yt=.565*1.7,xt=.825*1.7;[-1,1].forEach(function(se){n.bar([st+se*Y,.8,z+se*nt],[st+se*Y*1.22,8.2,z+se*nt*1.22],.55,"#6b4a33")});for(var Tt=0;Tt<6;Tt++){var Yt=function(se){return[st+Y*(se/3-1),2.8+3.4*Math.pow(se/3-1,2),z+nt*(se/3-1)]},$t=Yt(Tt),W=Yt(Tt+1),ve=.35+.65*Math.sin(Tt/6*3.1416),Dt=.35+.65*Math.sin((Tt+1)/6*3.1416);n.quad([$t[0]+yt*ve,$t[1],$t[2]+xt*ve],[W[0]+yt*Dt,W[1],W[2]+xt*Dt],[W[0]-yt*Dt,W[1],W[2]-xt*Dt],[$t[0]-yt*ve,$t[1],$t[2]-xt*ve],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][H%4])}}),Qe(i,r,n.mesh()),e.swg.forEach(function(rt){var H=cn(i,{c:rt,ang:rt[2]},0),st=new Le;[-4.4,4.4].forEach(function(z){[-1,1].forEach(function(Y){st.bar([z,.8,Y*2.6],[z,8.6,Y*.7],.5,"#e9e6df")})}),st.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),st.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),st.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(z){st.bar([z,8.6,0],[z,3,.6],.22,"#7d858b")}),Qe(i,H,st.mesh())});var J=cn(i,e.gym,.9),U=new Le;[-7,0,7].forEach(function(rt,H){var st=H%2?"#e0b23a":"#2f7d4f";U.box(rt-.5,rt+.5,0,7.4,-.5,.5,st),U.box(rt-1.9,rt+1.9,6.6,7.2,-.3,.3,st),H===1?(U.bar([rt,3,0],[rt,1,2.8],.5,"#3a3f44"),U.box(rt-1.6,rt+1.6,.8,1.2,2,3.6,"#3a3f44")):(U.box(rt-1.1,rt+1.1,2.2,2.7,1.2,3,"#3a3f44"),U.bar([rt,2.4,0],[rt,2.4,2],.5,"#3a3f44"),U.box(rt-1,rt+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),Qe(i,J,U.mesh()),e.cano.forEach(function(rt,H){var st=cn(i,rt,0),z=new Le,Y=rt.len/2+1.5,nt=rt.wid/2+2,yt=12.4,xt=Math.round(rt.len/23);z.slab([-Y,yt+1.8,-nt],[Y,yt+1.8,-nt],[Y,yt+.4,nt],[-Y,yt+.4,nt],1,"#69615d","#2f3235");for(var Tt=0;Tt<=xt;Tt++){var Yt=-Y+1+Tt*(2*Y-2)/xt;z.box(Yt-.5,Yt+.5,0,yt+.6,-nt+1,-nt+2,"#2f3235"),z.box(Yt-.5,Yt+.5,0,yt-.4,nt-5,nt-4,"#2f3235"),z.box(Yt-.35,Yt+.35,yt-.9,yt-.2,-nt+1,nt-.5,"#2f3235")}for(var $t=0;$t<2*Y;$t+=2.4)z.quad([-Y+$t,yt+1.95,-nt],[-Y+$t+.5,yt+1.95,-nt],[-Y+$t+.5,yt+.55,nt],[-Y+$t,yt+.55,nt],"#57504c");if(H){z.box(-Y+1.5,Y-2,0,9.6,nt-3.4,nt-2.4,"#d9cfbb","#cfc4ae");for(var W=1.8;W<9;W+=2)z.box(-Y+1.5,Y-2,W,W+.14,nt-2.45,nt-2.3,"#b9ad97");var ve=new xe(new gn(22,4.4),te("#ffffff",{map:ce(512,104,function(ie,de,k){ie.fillStyle="#3a2c22",ie.fillRect(0,0,de,k),ie.fillStyle="#fff",ie.font="700 74px Arial",ie.textAlign="center",ie.textBaseline="middle",ie.fillText("PARKING",de/2,k*.54)},1,1,!0)}));ve.position.set(Y+.6,yt+2.6,0),ve.rotation.y=Math.PI/2,st.add(ve),z.box(Y-.2,Y+.5,yt+.4,yt+4.8,-11.2,11.2,"#3a2c22")}if(!H){z.box(Y-.6,Y+.8,0,yt+.2,-nt-1,nt+1.6,"#4a4138");for(var Dt=0;Dt<20;Dt++)for(var se=0;se<6;se++){var Ut=-nt+1.9+Dt*(2*nt-3)/19,Fe=function(ie){return Ut+.42*Math.sin(ie*1.15+Dt*.35)};z.bar([Y+.95,2.3+se*.9,Fe(se)],[Y+.95,3.2+se*.9,Fe(se+1)],.42,Dt%2?"#d9a93a":"#ecc868")}z.box(Y+.7,Y+.9,2,7.8,-nt+.8,nt-.2,"#2b2724")}st.add(z.mesh())});var K=cn(i,{c:e.kpp,ang:e.kpp[2]},.55),j=new Le;j.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),j.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),j.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(rt){j.box(-3.2,3.2,4.4,8.4,Math.min(rt*3.9,rt*4.05),Math.max(rt*3.9,rt*4.05),"#54483a"),j.box(-.15,.15,4.4,8.4,Math.min(rt*4,rt*4.15),Math.max(rt*4,rt*4.15),"#c9c3bd")}),j.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),j.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),Qe(i,K,j.mesh()),r=cn(i,e.wash,0),n=new Le,s=e.wash.len/2,a=e.wash.wid/2;var at="#453b34",pt="#7d7167",Lt=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,at,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[Lt-3.6,Lt+3.6],[s-1.6,s]].forEach(function(rt){n.box(rt[0],rt[1],0,11.4,a-1.6,a+.6,pt)}),[-s,s-1].forEach(function(rt){n.box(rt,rt+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(Lt-.5,Lt+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(Lt-1.9,Lt+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var Et=-2.6;Et<2.7;Et+=.7)n.box(Lt+Et,Lt+Et+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,Lt-3.6],[Lt+3.6,s-1.6]].forEach(function(rt){for(var H=9.2;H<11.2;H+=.7)n.box(rt[0],rt[1],H,H+.28,a-.2,a+.3,"#5d6468");var st=(rt[0]+rt[1])/2;n.box(st-3.4,st+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(rt[0]+.2,rt[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var z=rt[0];z<rt[1];z+=1.6)n.box(z,z+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),Qe(i,r,n.mesh(),"wash");var jt=new xe(new gn(2*s,5),te("#ffffff",{map:ce(1024,120,function(rt,H,st){rt.fillStyle="#453b34",rt.fillRect(0,0,H,st),rt.fillStyle="#f3efe8",rt.font='500 56px "Segoe UI", Arial, sans-serif',rt.textAlign="center",rt.textBaseline="middle",rt.fillText("Self-service car wash",H*.5,st*.42),rt.fillStyle="#e08a2a",rt.font="700 40px Arial, sans-serif",rt.fillText("1",H*.22,st*.82),rt.fillText("2",H*.76,st*.82)},1,1,!0)}));jt.position.set(0,14.7,a+1.75),Qe(i,r,jt,"wash"),Z_(i,e.dogs)}function X_(i,t){var e=cn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Le,l=new Re,c=(a-s)/r,h=-1,m=Math.sin(t.ang);h=m>=0?1:-1,[-1,1].forEach(function(M){o.quad([-n,0,M*r],[n,0,M*r],[n,s,M*r],[-n,s,M*r],"#dde1e4");for(var y=1;y<14;y++){var v=-n+y*n/7;o.box(v-.1,v+.1,.6,s-.3,M*r-.1,M*r+.12*M,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,M*r-.1,M*r+.3*M,"#565c62")});var p=ce(256,384,function(M,y,v){f(M,y,v),M.fillStyle="#ffffff",M.textAlign="center",M.font="500 30px Arial",M.fillText("CAFE",y*.64,v*.5),M.font="italic 900 54px Arial",M.fillText("43",y*.64,v*.605)},1,1,!0),u=ce(256,384,f,1,1,!0),d=h*(n-1.2),E=new Re;function f(M,y,v){var b=M.createLinearGradient(0,0,0,v);b.addColorStop(0,"#8d8278"),b.addColorStop(.6,"#5d544c"),b.addColorStop(1,"#3a342f"),M.fillStyle=b,M.fillRect(0,0,y,v),M.fillStyle="#3a332d";for(var S=0;S<=y;S+=42)M.fillRect(S-2,0,5,v);[.62,.81].forEach(function(g){M.fillRect(0,v*g,y,5)}),M.fillStyle="#ffffff",M.fillRect(y*.36,v*.7,y*.28,5),M.fillRect(y*.36,v*.7,5,v),M.fillRect(y*.64,v*.7,5,v)}E.quad([-d,0,-h*r],[-d,0,h*r],[-d,s,h*r],[-d,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),E.tri([-d,s,-h*r],[-d,s,h*r],[-d,a,0],[0,s/a],[1,s/a],[.5,1]),Qe(i,e,E.mesh(te("#ffffff",{map:u,roughness:.12,metalness:.4,side:fe})),"cafe"),l.quad([d,0,h*r],[d,0,-h*r],[d,s,-h*r],[d,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([d,s,h*r],[d,s,-h*r],[d,a,0],[0,s/a],[1,s/a],[.5,1]);var _=n+1.4;[-1,1].forEach(function(M){if(o.slab([-_,s-c*1.4,M*(r+1.4)],[_,s-c*1.4,M*(r+1.4)],[_,a+1,0],[-_,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(x){o.slab([x*_-.9,s-c*1.4+.3,M*(r+1.6)],[x*_+.9,s-c*1.4+.3,M*(r+1.6)],[x*_+.9,a+1.4,0],[x*_-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(x*_-.9,x*_+.9,0,s,M*(r+.6)-.8,M*(r+.6)+.8,"#fbfbf8")}),M===h)for(var y=-n+1.6;y<n-5;y+=7.2)for(var v=0;v<2;v++){var b=.16+v*.4,S=b+.34,g=function(x,I){return[x,s-c*1.4+(a+1-s+c*1.4)*I+.5,M*(r+1.4)*(1-I)]};o.slab(g(y,b),g(y+6.4,b),g(y+6.4,S),g(y,S),.4,"#7f8cc0","#e6e9ee")}}),Qe(i,e,o.mesh(),"cafe"),Qe(i,e,l.mesh(te("#ffffff",{map:p,roughness:.12,metalness:.4,side:fe})),"cafe")}function Y_(i,t){var e=cn(i,t,0),n=t.len/2,r=t.wid/2,s=new Re,a=new Le,o=function(d,E,f,_){a.quad([d,1.1,f],[E,1.1,f],[E,1.1,_],[d,1.1,_],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,m=(c+1)/24*6.2832,p=function(d,E){return[d*Math.cos(E),1.1,d*Math.sin(E)]};a.quad(p(5,h),p(5,m),p(4.6,m),p(4.6,h),"#f6f6f2")}[-1,1].forEach(function(d){var E=function(S,g,x,I,w){for(var T=0;T<w;T++){var A=x+(I-x)*T/w,F=x+(I-x)*(T+1)/w,C=function(B,G){return[S-d*B*Math.cos(G),1.1,B*Math.sin(G)]};a.quad(C(g,A),C(g,F),C(g-l,F),C(g-l,A),"#f6f6f2")}},f=d*(n-1.5),_=d*(n-12.2);o(_-l/2,_+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(S){o(Math.min(_,f),Math.max(_,f),S-l/2,S+l/2)}),E(_,3.8,-1.5708,1.5708,12),E(d*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(S){o(Math.min(d*(n-4),f),Math.max(d*(n-4),f),S-l/2,S+l/2)});for(var M=0;M<8;M++){var y=M/8*6.2832,v=(M+1)/8*6.2832,b=d*(n-2.6);a.bar([b+1.1*Math.cos(y),13,1.1*Math.sin(y)],[b+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(S){a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,.8,9,S-.3,S+.3,"#ffffff")}),a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(d*(n-.6)-.15,d*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(d){var E=Math.hypot(d[2]-d[0],d[3]-d[1]),f=Math.round(E/12);xh(s,[d[0],.8,d[1]],[d[2],.8,d[3]],17);for(var _=0;_<f;_++){var M=d[0]+(d[2]-d[0])*_/f,y=d[1]+(d[3]-d[1])*_/f;a.box(M-.24,M+.24,0,18.4,y-.24,y+.24,"#3f5348")}a.box(Math.min(d[0],d[2])-.2,Math.max(d[0],d[2])+.2,17.6,18,Math.min(d[1],d[3])-.2,Math.max(d[1],d[3])+.2,"#3f5348"),a.cyl(d[0],d[1],.5,.4,0,34,"#c5cace",6),a.box(d[0]-2,d[0]+2,33,35,d[1]-.6,d[1]+.6,"#eef1f2")}),Qe(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function xh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function Z_(i,t){var e=cn(i,t,0),n=t.len/2,r=t.wid/2,s=new Le,a=new Re,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(g,x,I,w){qe(a,[g,.8,x],[I,.8,w],7),s.box(g-.35,g+.35,0,8.4,x-.35,x+.35,o),s.box(I-.35,I+.35,0,8.4,w-.35,w+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(g){s.box(g[0]-3,g[0]+3,8.2,8.8,g[1]-.4,g[1]+.4,"#d9822b"),qe(a,[g[0]-2.4,.8,g[1]],[g[0]+2.4,.8,g[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(g){s.box(g[0]-.3,g[0]+.3,.8,10,g[1]-.3,g[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(g){s.box(g-.3,g+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(g){var x=-n*.25+g*4.4;s.box(x-.2,x+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(x-.2,x+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(x-.15,x+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var m=0;m<6;m++)s.box(n*.14+m*1.8,n*.14+m*1.8+.35,.8,4.6,r*.5,r*.5+.35,m%2?"#d8352a":"#ffffff");for(var p=0;p<8;p++){var u=p/8*3.1416,d=(p+1)/8*3.1416,E=function(g,x){return[g,.9+2*Math.sin(x),-r*.3+2*Math.cos(x)]};s.quad(E(-n*.3,u),E(n*.06,u),E(n*.06,d),E(-n*.3,d),p%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(g){s.cyl(g,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],_=[-f[1],f[0]],M=function(g,x,I,w,T){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(A){for(var F=[g+(_[0]*A[0]+f[0]*A[1])*I,x+(_[1]*A[0]+f[1]*A[1])*I],C=16,B=function(N){var R=Math.cos(N)*A[2]*I,O=Math.sin(N)*A[3]*I;return[F[0]+_[0]*R+f[0]*O,T,F[1]+_[1]*R+f[1]*O]},G=0;G<C;G++)s.tri([F[0],T,F[1]],B(G/C*6.2832),B((G+1)/C*6.2832),w)})};M(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function y(g,x,I,w,T,A){var F=Math.cos(I),C=Math.sin(I),B=function(G,N,R,O,$,q,ot){var ut=function(J,U){return[g+(F*J-C*U)*A,.95+O*A,x+(C*J+F*U)*A]};s.slab(ut(G,$),ut(N,$),ut(N,q),ut(G,q),(O-R)*A,ot)};B(-1.9,1.7,1.5,3,-.65,.65,w),B(1.5,3,2.7,4.2,-.6,.6,w),B(3,3.8,2.8,3.4,-.35,.35,T),B(1.6,2.1,4.2,4.8,-.6,-.2,T),B(1.6,2.1,4.2,4.8,.2,.6,T),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(G){B(G[0],G[0]+.5,0,1.6,G[1],G[1]+.4,w)}),B(-2.8,-1.8,2.8,3.2,-.2,.2,T)}y(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),y(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),y(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=ce(256,176,function(g){g.fillStyle="#2f9a4a",g.fillRect(0,0,256,176),g.fillStyle="#ffffff",g.fillRect(6,6,244,164),g.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(x){g.beginPath(),g.ellipse(x[0],x[1],x[2],x[3],0,0,7),g.fill()}),g.fillStyle="#26402e",g.font="700 30px Arial",g.textAlign="center",g.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),b=new xe(new gn(10.4,7.2),te("#ffffff",{map:v,side:fe}));b.position.set(n*.3,7.6,r+1.1),Qe(i,e,b,"dogs"),[-4.6,4.6].forEach(function(g){s.box(n*.3+g-.3,n*.3+g+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(g){s.cyl(g[0],g[1],.3,.3,0,15,o,6),s.box(g[0]-.8,g[0]+.8,15,16.4,g[1]-.8,g[1]+.8,"#fff3cf")}),Qe(i,e,s.mesh(),"dogs");var S=a.mesh(ds(o),!1);S.receiveShadow=!1,e.add(S)}function nd(i,t){for(var e=t.m33.poly,n=38,r=new Le,s=new Re,a=ce(512,256,function(M,y,v){M.fillStyle="#eff0ee",M.fillRect(0,0,y,v),M.fillStyle="rgba(0,0,0,.06)";for(var b=0;b<y;b+=42)M.fillRect(b,0,2,v);M.fillStyle="#2e9b4a",M.fillRect(0,0,y,v*.2),M.fillRect(0,v*.62,y,v*.035),M.fillStyle="#9a9d9f",M.fillRect(0,v*.92,y,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(M){return[i.vx(M[0]),i.vz(M[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var m=i.vx(1300),p=i.vz(330),u=0;u<10;u++)r.box(m+30+u*34,m+44+u*34,n-2,n+1.4,p+20,p+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(M){r.box(m+M[0],m+M[0]+16,n-2,n+6,p+M[1],p+M[1]+11,"#a7abad")});var d=i.vz(521.5),E=i.vx(1480);r.box(E-40,E+40,0,27,d-2,d+7,"#2e9b4a"),r.box(E-33,E+33,0,19,d+6.6,d+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(E-33+f*11-.4,E-33+f*11+.4,0,19,d+7.2,d+7.8,"#e9eceb");r.box(E-46,E+46,0,.8,d,d+16,"#cfcbc2","#d9d5cb");var _=ce(1024,200,function(M,y,v){M.fillStyle="#2e9b4a",M.fillRect(0,0,y,v),M.fillStyle="#ffffff",M.textAlign="center",M.textBaseline="middle",M.font="800 140px Arial",M.fillText("33 \u043C\xB2",y*.25,v*.54),M.font="700 58px Arial",M.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",y*.68,v*.32),M.fillText("\u043C\u0435\u0442\u0440\u0438",y*.68,v*.7)},1,1,!0);[[E,33,d+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(M){var y=new xe(new gn(M[4],M[4]*.195),te("#ffffff",{map:_,side:fe}));y.position.set(M[0],M[1],M[2]),y.rotation.y=M[3],y.userData={id:"m33"},i.scene.add(y),i.register("m33",y)}),[s.mesh(te("#ffffff",{map:a,side:fe})),r.mesh()].forEach(function(M){M.userData={id:"m33",part:"m33"},i.scene.add(M),i.register("m33",M)})}function id(i,t){var e=13,n=new Le,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,b,S){return ce(128,64,function(g){if(g.fillStyle=v,g.fillRect(0,0,128,64),g.fillStyle="#ffffff",S){g.fillRect(0,16,128,30),g.fillStyle=b,g.fillRect(0,19,128,24),g.fillStyle="#fff";for(var x=0;x<128;x+=21)g.fillRect(x,16,3,30)}else[10,74].forEach(function(I){g.fillStyle="#ffffff",g.fillRect(I,13,44,36),g.fillStyle=b,g.fillRect(I+3,16,18,30),g.fillRect(I+23,16,18,30)});g.fillStyle="rgba(0,0,0,.08)",g.fillRect(0,60,128,4)},1,1)}function o(){return ce(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var b=0;b<128;b+=21)v.fillRect(b,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var b=v.fl*e,S=v.poly,g=r[v.st]=r[v.st]||new Re,x=S.map(function(Dt){return[i.vx(Dt[0]),i.vz(Dt[1])]}),I=v.st==="hall",w=0;w<x.length;w++){var T=x[w],A=x[(w+1)%x.length],F=Math.max(.4,Math.hypot(A[0]-T[0],A[1]-T[1])/(I?40:30)),C=I?1:v.fl;g.quad([T[0],0,T[1]],[A[0],0,A[1]],[A[0],b,A[1]],[T[0],b,T[1]],[0,0],[F,0],[F,C],[0,C])}if(I){var B=[x[0],x[1],x[5],x[6]],G=function(Dt,se,Ut){return[Dt[0]+(se[0]-Dt[0])*Ut,Dt[1]+(se[1]-Dt[1])*Ut]},N=function(Dt,se,Ut){var Fe=G(G(B[0],B[1],se),G(B[3],B[2],se),Dt);return[Fe[0],Ut,Fe[1]]};n.poly(x,b-.1,b+1.6,"#d5d4ce","#6f767c"),n.quad(N(.03,.06,b+1.8),N(.97,.06,b+1.8),N(.97,.2,b+1.8),N(.03,.2,b+1.8),"#4d545a"),n.quad(N(.02,.2,b+1.9),N(.98,.2,b+1.9),N(.98,.3,b+1.9),N(.02,.3,b+1.9),"#c3c8ca");for(var R=0;R<=11;R++)n.bar(N(.03+R*.0855,0,b*.35),N(.03+R*.0855,.2,b+2.2),1.5,"#c9cccc");for(var O=1;O<9;O++)n.bar(N(O/9,.32,b+1.8),N(O/9,.98,b+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var $=x[0],q=null,ot=[0,1].map(function(Dt){return Math.hypot(x[(Dt+1)%4][0]-x[Dt][0],x[(Dt+1)%4][1]-x[Dt][1])});I&&(x=[x[0],x[1],x[5],x[6]]),v.id==="west"&&(x=x.slice(0,4)),v.id==="ne"&&(x=[x[0],x[1],x[2],x[3]]);var ut=[0,1,2,3].map(function(Dt){return Math.hypot(x[(Dt+1)%4][0]-x[Dt][0],x[(Dt+1)%4][1]-x[Dt][1])}),J=ut[0]+ut[2]>ut[1]+ut[3]?0:1,U=function(Dt){return x[(Dt+J)%4]},K=[(U(0)[0]+U(3)[0])/2,(U(0)[1]+U(3)[1])/2],j=[(U(1)[0]+U(2)[0])/2,(U(1)[1]+U(2)[1])/2],at=I?7:6,pt=function(Dt,se){return[Dt[0]+(Dt[0]-se[0])*.035,b+.2,Dt[1]+(Dt[1]-se[1])*.035]},Lt=[(K[0]+j[0])/2,(K[1]+j[1])/2];n.slab(pt(U(0),Lt),pt(U(1),Lt),[j[0],b+at,j[1]],[K[0],b+at,K[1]],.8,l[v.st]),n.slab(pt(U(3),Lt),pt(U(2),Lt),[j[0],b+at,j[1]],[K[0],b+at,K[1]],.8,l[v.st]),n.tri([U(0)[0],b,U(0)[1]],[U(3)[0],b,U(3)[1]],[K[0],b+at,K[1]],"#e8e0c8"),n.tri([U(1)[0],b,U(1)[1]],[U(2)[0],b,U(2)[1]],[j[0],b+at,j[1]],"#e8e0c8");for(var Et=1;Et<(I?14:9);Et++){var jt=Et/(I?14:9),rt=function(Dt,se){return[Dt[0]+(se[0]-Dt[0])*jt,Dt[1]+(se[1]-Dt[1])*jt]},H=rt(U(0),U(1)),st=rt(K,j),z=rt(U(3),U(2));n.bar([H[0],b+.5,H[1]],[st[0],b+at+.3,st[1]],.5,I?"#545b61":"#c9a24f"),n.bar([z[0],b+.5,z[1]],[st[0],b+at+.3,st[1]],.5,I?"#545b61":"#c9a24f")}}else if(n.poly(x,b-.1,b+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var Y=1;Y<8;Y++){var nt=Y/8,yt=function(Dt,se){return[Dt[0]+(se[0]-Dt[0])*nt,Dt[1]+(se[1]-Dt[1])*nt]},xt=yt(x[0],x[1]),Tt=yt(x[3],x[2]);n.bar([xt[0],b+3,xt[1]],[Tt[0],b+3,Tt[1]],2.4,Y%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Yt=x[0],$t=x[1],W=(Yt[0]+$t[0])/2,ve=(Yt[1]+$t[1])/2;n.box(W-4.5,W+4.5,9.6,10.4,ve-5,ve+5,"#4a5158"),n.box(W-3,W+3,0,9,ve-1.2,ve+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var b=r[v].mesh(te("#ffffff",{map:s[v],side:fe}));b.userData={id:c,part:"all"},i.scene.add(b),i.register(c,b)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function m(v,b){var S=cn(i,v,0),g=new Le,x=v.len/2,I=v.wid/2,w=.62,T=b.l||x-4,A=b.w||I-4,F=b.line||"#f4f4f0";function C(q,ot,ut,J,U,K){g.quad([q,U,ut],[ot,U,ut],[ot,U,J],[q,U,J],K)}function B(q,ot,ut,J){C(q,ot,ut,J,1,F)}function G(q,ot,ut,J){for(var U=0,K=26;U<K;U++){var j=ut+(J-ut)*U/K,at=ut+(J-ut)*(U+1)/K,pt=function(Lt,Et){return[q+Et*Math.cos(Lt),1,Et*Math.sin(Lt)]};g.quad(pt(j,ot),pt(at,ot),pt(at,ot-w),pt(j,ot-w),F)}}if(C(-x,x,-I,I,.6,b.base),b.inner&&C(-T-8,T+8,-A-6,A+6,.78,b.inner),B(-T,T,-A,-A+w),B(-T,T,A-w,A),B(-T,-T+w,-A,A),B(T-w,T,-A,A),b.foot)B(-w/2,w/2,-A,A),G(0,13.4,0,6.2832),C(-.8,.8,-.8,.8,1.02,F),G(-T,26,-1.5708,1.5708),G(T,26,1.5708,4.7124),[-1,1].forEach(function(q){[-6.7,6.7].forEach(function(ot){g.box(q*T-.3,q*T+.3,.6,9.6,ot-.3,ot+.3,"#fff"),g.bar([q*T,9.4,ot],[q*(T+4.6),.8,ot],.4,"#d9dcdc")}),g.box(q*T-.3,q*T+.3,9,9.6,-7,7,"#fff")});else{var N=18.4,R=28.6;B(-T,T,-N,-N+w),B(-T,T,N-w,N),[-R,R].forEach(function(q){B(q-w/2,q+w/2,-N,N)}),B(-R,R,-w/2,w/2),g.box(-.2,.2,.8,4.6,-A-3,A+3,"#33383c"),g.box(-.3,.3,4.4,5,-A-3,A+3,"#fff");var O=new Re;[[-x,-I,x,-I],[x,-I,x,I],[x,I,-x,I],[-x,I,-x,-I]].forEach(function(q){xh(O,[q[0],0,q[1]],[q[2],0,q[3]],13)}),S.add(O.mesh(i.net("#6d8f7a",.45),!1))}var $=g.mesh();S.add($),$.userData={id:c,part:"all"},i.register(c,$)}m(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),m(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),m(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var p=t.port.rot,u=i.vx(p[0]),d=i.vz(p[1]),E=new Le,f=0;f<28;f++){var _=f/28*6.2832,M=(f+1)/28*6.2832,y=function(v,b,S){return[u+b*Math.cos(v),S,d+b*Math.sin(v)]};E.quad(y(_,17,1.8),y(M,17,1.8),y(M,17,.4),y(_,17,.4),"#ece8df"),E.quad(y(_,17,1.8),y(M,17,1.8),y(M,14.6,1.8),y(_,14.6,1.8),"#f3f0e8"),E.tri(y(_,14.6,1.7),y(M,14.6,1.7),[u,1.7,d],"#7fa655"),(Math.abs(Math.sin(_))>.3||Math.cos(_)>0)&&(E.bar(y(_,40,4.6),y(M,40,4.6),.9,"#f1eee6"),E.bar(y(_,40,.4),y(_,40,4.6),.8,"#e6e2d8"))}i.put(E.mesh())}function rd(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return ce(512,256,function(l,c,h){var m=kn(31+o*7),p=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var d=0;d<4;d++)for(var E=0;E<4;E++){var f=d*p,_=E*u;if(d===1){l.fillStyle=a[2],l.fillRect(f+6,_,p-12,u),l.fillStyle=a[1],l.fillRect(f+10,_+u*.58,p-20,u*.36);var M=m()<.72;if(l.fillStyle=M?"#7f98a5":"#5a4a41",l.fillRect(f+12,_+6,p-24,u*.5),M){l.fillStyle="#f2f2ee";for(var y=0;y<=4;y++)l.fillRect(f+11+y*(p-24)/4,_+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,_+7,p*.2,u*.42)}}else{var v=d===3?62:48,b=f+(p-v)/2;l.fillStyle="#ffffff",l.fillRect(b-4,_+13,v+8,u-28);var S=l.createLinearGradient(0,_+15,0,_+u-17);S.addColorStop(0,"#a3b8c3"),S.addColorStop(1,"#465965"),l.fillStyle=S,l.fillRect(b,_+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(b+v/2-1.5,_+14,3,u-30),m()<.22&&(l.fillStyle="#eef0ef",l.fillRect(b+v+6,_+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,_+u-3,p,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(p-4,0,5,h),l.fillRect(p*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Le;o[a.pal]=new Re;for(var c=n[a.pal],h=a.f*e+6,m=a.poly.map(function(nt){return[i.vx(nt[0]),i.vz(nt[1])]}),p=m.length,u=o[a.pal],d=0,E=0;E<p;E++){var f=m[E],_=m[(E+1)%p];d+=f[0]*_[1]-_[0]*f[1]}for(var M=0;M<p;M++){var y=m[M],v=m[(M+1)%p],b=Math.hypot(v[0]-y[0],v[1]-y[1]),S=Math.max(1,Math.round(b/15))/4;b<11?l.quad([y[0],0,y[1]],[v[0],0,v[1]],[v[0],h,v[1]],[y[0],h,y[1]],c[0]):u.quad([y[0],6,y[1]],[v[0],6,v[1]],[v[0],h,v[1]],[y[0],h,y[1]],[0,0],[S,0],[S,a.f/4],[0,a.f/4]),l.quad([y[0],0,y[1]],[v[0],0,v[1]],[v[0],6,v[1]],[y[0],6,y[1]],"#a79b8c");var g=(v[1]-y[1])/b*(d>0?1:-1),x=-(v[0]-y[0])/b*(d>0?1:-1);l.slab([y[0]+g*2,h+3.4,y[1]+x*2],[v[0]+g*2,h+3.4,v[1]+x*2],[v[0]-g*1.2,h+3.4,v[1]-x*1.2],[y[0]-g*1.2,h+3.4,y[1]-x*1.2],3.6,c[2]);var I=Math.max(1,Math.round(b/15));if(b>40)for(var w=1;w<I;w+=4){var T=(w+.1)/I,A=(w+.9)/I,F=function(nt,yt){return[y[0]+(v[0]-y[0])*nt+g*yt,y[1]+(v[1]-y[1])*nt+x*yt]},C=F(T,0),B=F(T,3),G=F(A,3),N=F(A,0),R=(w+.1)/4,O=(w+.9)/4;u.quad([B[0],6,B[1]],[G[0],6,G[1]],[G[0],h-1,G[1]],[B[0],h-1,B[1]],[R,0],[O,0],[O,a.f/4],[R,a.f/4]),l.quad([C[0],6,C[1]],[B[0],6,B[1]],[B[0],h-1,B[1]],[C[0],h-1,C[1]],c[1]),l.quad([G[0],6,G[1]],[N[0],6,N[1]],[N[0],h-1,N[1]],[G[0],h-1,G[1]],c[1]),l.quad([C[0],h-1,C[1]],[B[0],h-1,B[1]],[G[0],h-1,G[1]],[N[0],h-1,N[1]],"#8d8f8f")}}var $=new Zn;m.forEach(function(nt,yt){yt?$.lineTo(nt[0],nt[1]):$.moveTo(nt[0],nt[1])});for(var q=new Zi($),ot=q.attributes.position,ut=q.index.array,J=0;J<ut.length;J+=3)l.tri([ot.getX(ut[J]),h,ot.getY(ut[J])],[ot.getX(ut[J+1]),h,ot.getY(ut[J+1])],[ot.getX(ut[J+2]),h,ot.getY(ut[J+2])],"#a6a6a2");for(var U=0;U<p;U++){var K=m[U],j=m[(U+1)%p],at=Math.hypot(j[0]-K[0],j[1]-K[1]);if(!(at<90))for(var pt=-(j[1]-K[1])/at*(d>0?1:-1),Lt=(j[0]-K[0])/at*(d>0?1:-1),Et=0;Et<Math.round(at/95);Et++){var jt=(Et+.5)/Math.round(at/95),rt=K[0]+(j[0]-K[0])*jt+pt*24,H=K[1]+(j[1]-K[1])*jt+Lt*24;vh(m,rt,H)&&vh(m,rt+10,H+8)&&vh(m,rt-10,H-8)&&l.box(rt-8,rt+8,h,h+9,H-6,H+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(nt){if(nt[3]===a.id){var yt=i.vx(nt[0]),xt=i.vz(nt[1]),Tt=Math.cos(nt[2]),Yt=Math.sin(nt[2]),$t=function(W,ve){return[yt+Tt*W-Yt*ve,xt+Yt*W+Tt*ve]};l.poly([$t(3,-5),$t(9,-5),$t(9,5),$t(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([$t(3,-3.2),$t(3.4,-3.2),$t(3.4,3.2),$t(3,3.2)],0,8.4,"#5a4336"),l.poly([$t(.5,-5),$t(9,-5),$t(9,5),$t(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var st=[i.put(o[a.pal].mesh(te("#ffffff",{map:r[a.pal],side:fe,roughness:.85}))),i.put(l.mesh())],z=m.map(function(nt){return nt[0]}),Y=m.map(function(nt){return nt[1]});i.cityB.push({m:st,o:1,min:[Math.min.apply(0,z)-6,0,Math.min.apply(0,Y)-6],max:[Math.max.apply(0,z)+6,h+8,Math.max.apply(0,Y)+6]})});var s=new Le;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function vh(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(D,Q){return(Q||document).querySelector(D)},e=function(D,Q){return Array.prototype.slice.call((Q||document).querySelectorAll(D))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),m=window.matchMedia("(max-width: 767px)"),p=window.matchMedia("(max-width: 1023px)"),u={},d=null,E=null,f="all",_=function(){},M=function(){};c.forEach(function(D){u[D.getAttribute("data-gp-obj")]=D.getAttribute("data-status")||""});var y;try{y=new bl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{y=null}if(!y||!y.getContext()){i.classList.add("is-nogl"),Vt(null);return}var v=m.matches||(navigator.hardwareConcurrency||8)<=4;y.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1.6:2)),y.outputColorSpace=mn,y.toneMapping=ca,y.toneMappingExposure=1,y.shadowMap.enabled=!0,y.shadowMap.type=dr,y.setClearColor(0,0),y.domElement.className="gp__gl",y.domElement.setAttribute("aria-hidden","true"),r.insertBefore(y.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:y.info,get scene(){return S},get camera(){return x},get controls(){return A},view:function(D,Q,V,tt,it){var ft=new Z(D,0,Q);A.target.copy(ft),x.position.set(D+V*Math.sin(it)*Math.sin(tt),V*Math.cos(it),Q+V*Math.sin(it)*Math.cos(tt)),A.update(),ot=!0},tile:function(D,Q,V,tt,it,ft){y.setPixelRatio(1),y.setSize(it,ft,!1),_s(),x.aspect=D/Q,x.setViewOffset(D,Q,V,tt,it,ft),x.updateProjectionMatrix(),y.render(S,x);var wt=y.domElement.toDataURL("image/png");return x.clearViewOffset(),x.updateProjectionMatrix(),wt},quality:function(){I.shadow.mapSize.set(8192,8192),I.shadow.map&&I.shadow.map.dispose(),I.shadow.map=null,y.shadowMap.needsUpdate=!0},project:function(D,Q){x.aspect=D/Q,x.clearViewOffset(),x.updateProjectionMatrix(),S.updateMatrixWorld(!0);var V={parts:{},pins:{},tags:{},dirs:{}},tt=new Z;function it(ft){return ft.project(x),[+((ft.x*.5+.5)*D).toFixed(1),+((-ft.y*.5+.5)*Q).toFixed(1)]}return Object.keys(R).forEach(function(ft){R[ft].forEach(function(wt){if(!(wt.isInstancedMesh||!wt.geometry||!wt.geometry.attributes.position))for(var Ot=ft+"|"+(wt.userData.part||ft),Pt=wt.geometry.attributes.position,Nt=V.parts[Ot]=V.parts[Ot]||[],Xt=Math.max(1,Math.floor(Pt.count/400)),It=0;It<Pt.count;It+=Xt)tt.fromBufferAttribute(Pt,It).applyMatrix4(wt.matrixWorld),Nt.push(it(tt))})}),Object.keys(O).forEach(function(ft){V.pins[ft]=it(O[ft].clone())}),Object.keys($).forEach(function(ft){V.tags[ft]=it($[ft].clone())}),Object.keys(F.extdir||{}).forEach(function(ft){var wt=F.extdir[ft],Ot=O.b41.clone(),Pt=O.b41.clone();Pt.x+=wt[0]*400,Pt.z+=wt[1]*400;var Nt=it(Ot),Xt=it(Pt);V.dirs[ft]=+Math.atan2(Xt[1]-Nt[1],Xt[0]-Nt[0]).toFixed(3)}),V}});var b=new oe("#e4ebef"),S=new hr;S.fog=new Os(b,4200,10500);var g=new cs(y);S.environment=g.fromScene(new Il,.04).texture,S.environmentIntensity=.5;var x=new Mn(30,1,10,16e3);S.add(new ia(14543350,6251088,.75));var I=new es(16772300,2.9);I.position.set(-1250,1150,900),I.castShadow=!0,I.shadow.mapSize.set(v?2048:4096,v?2048:4096);var w=I.shadow.camera;w.left=-2700,w.right=2700,w.top=1500,w.bottom=-1500,w.near=100,w.far=5200,I.shadow.bias=-3e-4,I.shadow.normalBias=2.2,S.add(I),S.add(I.target);var T=new es(14279922,.95);T.position.set(620,330,-1300),S.add(T);var A=new Cl(x,y.domElement);A.enableDamping=!0,A.dampingFactor=.09,A.minDistance=160,A.maxDistance=5200,A.minPolarAngle=.12,A.maxPolarAngle=1.25,A.zoomToCursor=!0,A.zoomSpeed=1.2,y.domElement.style.touchAction="pan-y";var F,C,B,G=1600,N=[],R={},O={},$={},q=e(".gp-tag",i),ot=!0;function ut(D,Q,V,tt,it,ft){return function(wt,Ot,Pt){var Nt=kn(it||3);wt.fillStyle=D,wt.fillRect(0,0,Ot,Pt);for(var Xt=0;Xt<V;Xt++){var It=(Nt()-.5)*Q;wt.fillStyle="rgba("+(It>0?"255,255,255,":"0,0,0,")+Math.abs(It).toFixed(3)+")",wt.fillRect(Nt()*Ot,Nt()*Pt,tt*(.5+Nt()),tt*(.5+Nt()))}ft&&ft(wt,Ot,Pt,Nt)}}function J(D,Q,V,tt){return ut(D,.12,900,2,9,function(it,ft,wt){it.strokeStyle=Q,it.lineWidth=1.5;for(var Ot=0;Ot<=wt;Ot+=tt)it.beginPath(),it.moveTo(0,Ot),it.lineTo(ft,Ot),it.stroke();for(var Pt=0;Pt*tt<wt;Pt++)for(var Nt=Pt%2*V/2;Nt<=ft;Nt+=V)it.beginPath(),it.moveTo(Nt,Pt*tt),it.lineTo(Nt,Pt*tt+tt),it.stroke()})}var U={};function K(){U.grass=ce(256,256,ut("#80a458",.2,5e3,2.2,5),1/70,1/70),U.meadow=ce(1024,1024,ut("#84a259",.15,26e3,2.4,6,function(D,Q,V,tt){for(var it=0;it<46;it++){var ft=tt()*Q,wt=tt()*V,Ot=60+tt()*190,Pt=tt(),Nt=D.createRadialGradient(ft,wt,0,ft,wt,Ot),Xt=Pt<.35?"166,170,98":Pt<.7?"110,146,72":"132,160,84";Nt.addColorStop(0,"rgba("+Xt+",.5)"),Nt.addColorStop(1,"rgba("+Xt+",0)");for(var It=-Q;It<=Q;It+=Q)for(var mt=-V;mt<=V;mt+=V)D.save(),D.translate(It,mt),D.fillStyle=Nt,D.fillRect(ft-Ot,wt-Ot,Ot*2,Ot*2),D.restore()}}),1,1),U.asphalt=ce(256,256,ut("#5f6368",.14,6e3,1.6,8),1/60,1/60),U.road=ce(256,256,ut("#5f6368",.14,6e3,1.6,8),1/60,1/60),U.paving=ce(256,256,J("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),U.deck=ce(256,256,J("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),U.sand=ce(256,256,ut("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),U.court=ce(256,256,ut("#79b356",.07,1500,2,11,function(D,Q,V){D.fillStyle="rgba(255,255,255,.09)";for(var tt=0;tt<Q;tt+=64)D.fillRect(tt,0,32,V)}),1/36,1/36),U.lawn=ce(256,256,ut("#7ba453",.2,5e3,2,15),1,1),U.pavers=ce(256,256,J("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),U.wood=ce(256,256,ut("#b08a62",.12,2500,2,16,function(D,Q,V){D.fillStyle="rgba(70,45,25,.35)";for(var tt=0;tt<V;tt+=21)D.fillRect(0,tt,Q,2)}),1,1),U.stone=ce(256,256,J("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),U.curb=ce(32,32,ut("#d3cfc6",.06,60,2,21),1,1),U.dirt=ce(256,256,ut("#bfa980",.18,6e3,2.4,17),1,1),U.dogs=ce(256,256,ut("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(D){U[D].repeat.set(1,1)}),U.gravel=ce(256,256,ut("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function j(D){return D-C}function at(D){return-(D-B)}function pt(D){return D-B}function Lt(D){var Q=new Zn;return D.forEach(function(V,tt){tt?Q.lineTo(j(V[0]),at(V[1])):Q.moveTo(j(V[0]),at(V[1]))}),Q}function Et(D,Q){var V=Lt(D);return(Q||[]).forEach(function(tt){var it=new Li;tt.forEach(function(ft,wt){wt?it.lineTo(j(ft[0]),at(ft[1])):it.moveTo(j(ft[0]),at(ft[1]))}),V.holes.push(it)}),V}function jt(D,Q,V){if(!D.length)return null;var tt=new Zi(D);tt.rotateX(-Math.PI/2);var it=new xe(tt,Q);return it.position.y=V,it.receiveShadow=!0,S.add(it),it}function rt(D,Q,V,tt){var it=[];D.forEach(function(Ot){var Pt=j(Ot[0]),Nt=pt(Ot[1]),Xt=j(Ot[2]),It=pt(Ot[3]),mt=Xt-Pt,Kt=It-Nt,ue=Math.hypot(mt,Kt)||1,Ee=-Kt/ue*Q/2,Ie=mt/ue*Q/2;it.push(Pt+Ee,V,Nt+Ie,Xt+Ee,V,It+Ie,Xt-Ee,V,It-Ie,Pt+Ee,V,Nt+Ie,Xt-Ee,V,It-Ie,Pt-Ee,V,Nt-Ie)});var ft=new Ve;ft.setAttribute("position",new he(it,3)),ft.computeVertexNormals();var wt=new xe(ft,tt);return wt.receiveShadow=!0,S.add(wt),wt}var H={},st={},z=null,Y=function(){return 0},nt={TX:U,vx:j,vz:pt,lite:v,brick:!v,get scene(){return S},get cx(){return C},get cy(){return B},gy:function(D,Q){return Y(D,Q)},put:function(D){return D&&S.add(D),D},register:function(D,Q){ct(D,Q)},anchor:function(D,Q,V,tt){O[D]=new Z(Q,V,tt)},net:function(D,Q){return z=z||ce(64,64,function(V){V.clearRect(0,0,64,64),V.strokeStyle="#fff",V.lineWidth=5;for(var tt=0;tt<=64;tt+=32)V.beginPath(),V.moveTo(tt,0),V.lineTo(tt,64),V.stroke(),V.beginPath(),V.moveTo(0,tt),V.lineTo(64,tt),V.stroke()},1,1),te(D,{map:z,transparent:!0,opacity:Q,depthWrite:!1,side:fe})},roofTex:function(D){return H[D]=H[D]||(D==="seam"?ce(128,128,function(Q,V,tt){Q.fillStyle="#ffffff",Q.fillRect(0,0,V,tt);for(var it=0;it<V;it+=32)Q.fillStyle="rgba(0,0,0,.35)",Q.fillRect(it,0,3,tt),Q.fillStyle="rgba(255,255,255,.6)",Q.fillRect(it+3,0,2,tt)},1,1):ce(256,256,function(Q,V,tt){var it=kn(4);Q.fillStyle="#f4f2ee",Q.fillRect(0,0,V,tt);for(var ft=0;ft<16;ft++)for(var wt=0;wt<12;wt++)Q.fillStyle="rgba(0,0,0,"+(it()*.13).toFixed(3)+")",Q.fillRect(wt*21.3+ft%2*10,ft*16,20,15);Q.fillStyle="rgba(0,0,0,.16)";for(var Ot=0;Ot<tt;Ot+=16)Q.fillRect(0,Ot,V,2)},1,1))},numTex:function(D){return st[D]=st[D]||ce(256,192,function(Q,V,tt){Q.clearRect(0,0,V,tt),Q.font="900 166px Arial, sans-serif",Q.textAlign="center",Q.textBaseline="middle",Q.fillStyle="#7f1226";for(var it=11;it>0;it--)Q.fillText(D,V/2-it,tt*.53+it);Q.fillStyle="#cf2340",Q.fillText(D,V/2,tt*.53)},1,1,!0)}};function yt(D){F=D,C=D.center[0],B=D.center[1],gh.aniso=Math.min(8,y.capabilities.getMaxAnisotropy()),Y=Gf(D.tin),I.target.position.set(j(1e3),0,150),I.position.copy(I.target.position).add(new Z(-1050,1450,1e3)),K(),se(D),Fe(D),ie(D),Vf(nt,D),Wf(nt,D),Hf(nt,D),D.water.forEach(function(tt){var it=jt([Lt(tt.q)],te("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),tt.z+1.15);it.userData={id:tt.id,flat:!0,base:new oe("#2fa6cc")},ct(tt.id,it)});var Q=D.water[0],V=new Le;Q.q.forEach(function(tt,it){var ft=Q.q[(it+1)%4];V.bar([j(tt[0]),Q.z+1.1,pt(tt[1])],[j(ft[0]),Q.z+1.1,pt(ft[1])],1.6,"#f4f1ea")}),S.add(V.mesh()),kf(nt,D.houses),Qf(nt,D),ed(nt,D),nd(nt,D),id(nt,D),rd(nt,D),Kf(nt,D),Xf(nt,D),Yf(nt,D),Zf(nt,D),Jf(nt,D),$f(nt,D),qf(nt,D),jf(nt,D),de(D),k(D),Object.keys(D.anchors).forEach(function(tt){var it=D.anchors[tt];O[tt]=new Z(j(it[0]),it[2],pt(it[1]))}),Object.keys(D.tags).forEach(function(tt){var it=D.tags[tt];$[tt]=new Z(j(it[0]),it[2],pt(it[1]))})}var xt=null;function Tt(D){var Q=xt.wl;if(D<=Q[0][1])return Q[0][0];for(var V=1;V<Q.length;V++)if(D<=Q[V][1]){var tt=(D-Q[V-1][1])/(Q[V][1]-Q[V-1][1]);return Q[V-1][0]+tt*(Q[V][0]-Q[V-1][0])}return Q[Q.length-1][0]}function Yt(D){var Q=xt.H,V=xt.B,tt=xt.C;if(D<=0)return-Q-4-Math.min(-D,300)*.06;if(D<=V)return-Q-4+6*D/V;if(D<=V+tt){var it=(D-V)/tt;return it=it*it*(3-2*it),-Q+2+(Q-2)*it}return 0}var $t=-7e3,W=8200,ve=-4600,Dt=5600;function se(D){xt=D.coast;for(var Q=xt.B+xt.C,V=[],tt=ve;tt<=Dt;tt+=30)V.push(tt);var it=new Zn;V.forEach(function(vn,ir){var rr=j(Tt(vn)+Q),Xe=-pt(vn);ir?it.lineTo(rr,Xe):it.moveTo(rr,Xe)}),it.lineTo(j(W),-pt(Dt)),it.lineTo(j(W),-pt(ve));var ft=U.meadow.clone();ft.repeat.set(1/900,1/900),ft.needsUpdate=!0,jt([it],te("#ffffff",{map:ft}),-.6);var wt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],Ot=[],Pt=[],Nt=[],Xt=[],It=new oe,mt=kn(77),Kt=new oe("#e8d6a6"),ue=new oe("#c9b78c"),Ee=new oe("#5f8c8a"),Ie=new oe("#c4a273"),Ze=new oe("#7f8d52"),sn=new oe("#8aa35b");V.forEach(function(vn){var ir=Tt(vn),rr=Math.sin(vn/37)*.5+Math.sin(vn/13.7+1.3)*.5;wt.forEach(function(Xe){var xs=Yt(Xe);if(Xe>xt.B&&Xe<Q&&(xs+=rr*2.2*Math.sin(Math.PI*(Xe-xt.B)/xt.C)),Ot.push(j(ir+Xe),xs,pt(vn)),Nt.push((ir+Xe)/60,vn/60),Xe<-60)It.copy(Ee).lerp(ue,Math.max(0,(Xe+900)/840)*.6);else if(Xe<xt.B*.62)It.copy(ue).lerp(Kt,Math.max(0,(Xe+60)/(60+xt.B*.62)));else if(Xe<xt.B+4)It.copy(Kt);else if(Xe<Q-4){var sd=(Xe-xt.B)/xt.C,ad=Math.sin(Xe*.9+vn*.004)*.5+.5;It.copy(Ie).lerp(Ze,sd>.78?.75:.12+.2*ad+(mt()-.5)*.15)}else It.copy(sn);Pt.push(It.r,It.g,It.b)})});for(var dn=wt.length,pn=0;pn<V.length-1;pn++)for(var Hn=0;Hn<dn-1;Hn++){var hi=pn*dn+Hn,xi=hi+1,le=hi+dn,we=le+1;Xt.push(hi,le,xi,xi,le,we)}var Se=new Ve;if(Se.setAttribute("position",new he(Ot,3)),Se.setAttribute("color",new he(Pt,3)),Se.setAttribute("uv",new he(Nt,2)),Se.setIndex(Xt),Se.computeVertexNormals(),Se.attributes.normal.getY(0)<0){for(var Oe=0;Oe<Xt.length;Oe+=3){var jn=Xt[Oe+1];Xt[Oe+1]=Xt[Oe+2],Xt[Oe+2]=jn}Se.setIndex(Xt),Se.computeVertexNormals()}U.terr=U.terr||ce(256,256,ut("#ffffff",.12,6e3,1.8,41),1,1);var yi=new xe(Se,te("#ffffff",{vertexColors:!0,map:U.terr}));yi.receiveShadow=!0,S.add(yi);var De=ce(256,256,function(vn,ir,rr){vn.fillStyle="#ffffff",vn.fillRect(0,0,ir,rr);for(var Xe=kn(5),xs=0;xs<140;xs++)vn.fillStyle="rgba(255,255,255,"+(.25+Xe()*.3)+")",vn.globalAlpha=1,vn.fillStyle=Xe()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",vn.fillRect(Xe()*ir,Xe()*rr,10+Xe()*40,1.5+Xe()*2)},1/140,1/140),en=new gn(14e3,Dt-ve);en.rotateX(-Math.PI/2);for(var An=en.attributes.uv,Je=0;Je<An.count;Je++)An.setXY(Je,An.getX(Je)*14e3,An.getY(Je)*(Dt-ve));var Qn=new xe(en,te("#2a7fb0",{map:De,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));Qn.position.set(j(Tt(400)-7e3+20),-xt.H-.5,pt((ve+Dt)/2)),Qn.renderOrder=2,S.add(Qn);for(var Tr=[],yh=xt.B*.58,ti=ve;ti<Dt;ti+=30){var Ul=Tt(ti)+yh,Fl=Tt(ti+30)+yh,Ol=2.2+Math.sin(ti/50)*1.2,Ar=-xt.H-.25;Tr.push(j(Ul-Ol),Ar,pt(ti),j(Fl-Ol),Ar,pt(ti+30),j(Fl+1),Ar,pt(ti+30),j(Ul-Ol),Ar,pt(ti),j(Fl+1),Ar,pt(ti+30),j(Ul+1),Ar,pt(ti))}var Bl=new Ve;Bl.setAttribute("position",new he(Tr,3)),Bl.computeVertexNormals();var Mh=new xe(Bl,te("#ffffff",{transparent:!0,opacity:.7,side:fe,depthWrite:!1}));Mh.renderOrder=3,S.add(Mh)}function Ut(D){var Q={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[D],V=Q.length<2;return ce(256,256,ut(Q[0],.12,4e3,1.6,D.length*7,function(tt,it,ft,wt){if(V)for(var Ot=0;Ot<(D==="dry"?900:1500);Ot++){tt.fillStyle=D==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][Ot%2]:D==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][Ot%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][Ot%3];var Pt=1.5+wt()*2.5;tt.fillRect(wt()*it,wt()*ft,Pt,Pt)}else for(var Nt=0;Nt<ft;Nt+=8)tt.fillStyle=Q[1],tt.fillRect(0,Nt,it,3),tt.fillStyle=Q[2],tt.fillRect(0,Nt+4,it,2);if(D==="yellow"||D==="flower")for(var Xt=0;Xt<900;Xt++)tt.fillStyle=D==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",tt.fillRect(wt()*it,Math.floor(wt()*ft/8)*8+1,2,2);if(D==="steppe")for(var It=0;It<400;It++)tt.fillStyle=wt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",tt.fillRect(wt()*it,wt()*ft,3,3)}),1/150,1/150)}function Fe(D){var Q={};D.fields.forEach(function(tt){tt.c||(Q[tt.k]=Q[tt.k]||[]).push(Lt(tt.o))});var V={};D.fields.forEach(function(tt){if(!tt.c)return;var it=V[tt.k]=V[tt.k]||{p:[],c:[],u:[]},ft=[[0,.9],[.5,.8],[.8,.35],[1,0]],wt=tt.o.length;function Ot(Xt,It){var mt=tt.o[Xt%wt],Kt=tt.c[0]+(mt[0]-tt.c[0])*It[0],ue=tt.c[1]+(mt[1]-tt.c[1])*It[0];it.p.push(j(Kt),-.4,pt(ue)),it.c.push(1,1,1,It[1]),it.u.push(Kt,ue)}for(var Pt=0;Pt<wt;Pt++)for(var Nt=0;Nt<3;Nt++)Ot(Pt+1,ft[Nt+1]),Ot(Pt,ft[Nt+1]),Ot(Pt,ft[Nt]),Nt&&(Ot(Pt+1,ft[Nt]),Ot(Pt+1,ft[Nt+1]),Ot(Pt,ft[Nt]))}),Object.keys(V).forEach(function(tt){for(var it=V[tt],ft=new Ve,wt=[],Ot=0;Ot<it.p.length/3;Ot++)wt.push(0,1,0);ft.setAttribute("position",new he(it.p,3)),ft.setAttribute("normal",new he(wt,3)),ft.setAttribute("color",new he(it.c,4)),ft.setAttribute("uv",new he(it.u,2));var Pt=new xe(ft,te("#ffffff",{map:Ut(tt),vertexColors:!0,transparent:!0,depthWrite:!1,side:fe}));Pt.receiveShadow=!0,S.add(Pt)}),Object.keys(Q).forEach(function(tt){jt(Q[tt],te("#ffffff",{map:Ut(tt)}),-.25)})}function ie(D){var Q=D.descent;if(Q){var V=Tt(Q.y),tt=Q.x0-V,it=Q.x1-V,ft=30,wt=(tt-it)/ft,Ot=new fn(wt+.6,2.2,Q.w);Ot.translate(0,-1.1,0);var Pt=new nn(Ot,te("#e9e5dc",{roughness:.8}),ft),Nt=new fn(wt+.6,4.5,1.4);Nt.translate(0,.6,0);for(var Xt=new nn(Nt,te("#cfcac0"),ft*2),It=new Ge,mt=0;mt<ft;mt++){var Kt=tt-(mt+.5)*wt,ue=Yt(Kt)+.9;It.position.set(j(V+Kt),ue,pt(Q.y)),It.rotation.set(0,0,0),It.updateMatrix(),Pt.setMatrixAt(mt,It.matrix),[-1,1].forEach(function(Ee,Ie){It.position.set(j(V+Kt),ue,pt(Q.y+Ee*(Q.w/2+.7))),It.updateMatrix(),Xt.setMatrixAt(mt*2+Ie,It.matrix)})}Pt.castShadow=Pt.receiveShadow=Xt.castShadow=!0,S.add(Pt),S.add(Xt),ct("sea-descent",Pt),Pt.userData={id:"sea-descent"}}}function de(D){var Q=kn(21);function V(le){for(var we=[],Se=0;Se<le;Se++){var Oe=.5+Q()*.32,jn=new Qs(Oe,1);jn.deleteAttribute("normal"),jn.deleteAttribute("uv"),jn=Df(jn),jn.translate((Q()-.5)*.75,(Q()-.35)*.6,(Q()-.5)*.75),we.push(jn)}for(var yi=tr(we),De=yi.attributes.position,en=0;en<De.count;en++){var An=De.getX(en),Je=De.getY(en),Qn=De.getZ(en),Tr=1+.09*Math.sin(An*9.1+Je*4.3)*Math.cos(Qn*7.7-Je*3.1);De.setXYZ(en,An*Tr,Je*Tr,Qn*Tr)}return yi.computeVertexNormals(),yi}function tt(){return tr([new Yi(.45,.42,8).translate(0,.5,0),new Yi(.38,.36,8).translate(0,.68,0),new Yi(.28,.3,8).translate(0,.84,0),new Yi(.15,.22,7).translate(0,.98,0)])}var it=D.trees,ft=it.filter(function(le){return!le[3]}),wt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],Ot=it.filter(function(le){return le[3]===1}),Pt=it.filter(function(le){return le[3]===2||le[3]===4}),Nt=it.filter(function(le){return le[3]===3}),Xt=Ot.filter(function(le,we){return we%10>-1}),It=Ot.filter(function(le,we){return we%10<0}),mt=new Ge,Kt=new oe,ue=new Pi(.5,.75,1,6);ue.translate(0,.5,0);var Ee=new nn(ue,te("#5a4431"),it.length-Pt.length),Ie=new nn(V(5),te("#ffffff",{roughness:.95}),ft.length),Ze=new nn(V(2),te("#ffffff",{roughness:.95}),It.length),sn=new nn(tt(),te("#ffffff",{roughness:.95,flatShading:!0}),Xt.length),dn=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],pn=0;ft.forEach(function(le,we){var Se=le[2]*1.25,Oe=6+Se*.7;mt.position.set(j(le[0]),Y(le[0],le[1]),pt(le[1])),mt.rotation.set(0,we*1.7,0),mt.scale.set(Se*.12,Oe,Se*.12),mt.updateMatrix(),Ee.setMatrixAt(pn++,mt.matrix),mt.position.y+=Oe+Se*.7,mt.scale.set(Se,Se*1.05,Se),mt.updateMatrix(),Ie.setMatrixAt(we,mt.matrix),Ie.setColorAt(we,Kt.set(wt[we*7%wt.length]))}),It.forEach(function(le,we){var Se=19+le[2]*2.3,Oe=6.4+le[2]*.6;mt.position.set(j(le[0]),Y(le[0],le[1]),pt(le[1])),mt.rotation.set(0,we*2.3,0),mt.scale.set(Oe*.09,Se*.86,Oe*.09),mt.updateMatrix(),Ee.setMatrixAt(pn++,mt.matrix),mt.position.y+=Se-Oe*.5,mt.scale.set(Oe,Oe*.8,Oe),mt.updateMatrix(),Ze.setMatrixAt(we,mt.matrix),Ze.setColorAt(we,Kt.set(dn[we*3%dn.length]))}),Xt.forEach(function(le,we){var Se=22+le[2]*3,Oe=le[2]*1.6;mt.position.set(j(le[0]),Y(le[0],le[1]),pt(le[1])),mt.rotation.set(0,we*2.1,0),mt.scale.set(Oe*.07,Se*.5,Oe*.07),mt.updateMatrix(),Ee.setMatrixAt(pn++,mt.matrix),mt.position.y+=-Se*.12,mt.scale.set(Oe,Se,Oe),mt.updateMatrix(),sn.setMatrixAt(we,mt.matrix),sn.setColorAt(we,Kt.set(dn[we*5%dn.length]))});var Hn=new nn(V(3),te("#ffffff",{roughness:1}),Pt.length),hi=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Pt.forEach(function(le,we){var Se=le[2]*1.25;mt.position.set(j(le[0]),(le[4]===void 0?Y(le[0],le[1]):le[4])+Se*.42,pt(le[1])),mt.rotation.set(0,we*1.3,0),mt.scale.set(Se,Se*.72,Se),mt.updateMatrix(),Hn.setMatrixAt(we,mt.matrix),Hn.setColorAt(we,Kt.set(le[3]===4?wt[we%wt.length]:hi[we*3%hi.length]))});var xi=new nn(V(4),te("#ffffff",{roughness:.95}),Nt.length);Nt.forEach(function(le,we){var Se=le[2]*1.1,Oe=8;mt.position.set(j(le[0]),Y(le[0],le[1]),pt(le[1])),mt.rotation.set(0,we*2.7,0),mt.scale.set(Se*.1,Oe,Se*.1),mt.updateMatrix(),Ee.setMatrixAt(pn++,mt.matrix),mt.position.y+=Oe+Se*1.9,mt.scale.set(Se*.62,Se*2.5,Se*.62),mt.updateMatrix(),xi.setMatrixAt(we,mt.matrix),xi.setColorAt(we,Kt.set(wt[we*5%wt.length]))}),[Ee,Ie,Ze,sn,Hn,xi].forEach(function(le){le.castShadow=!0,le.receiveShadow=!0,S.add(le)})}function k(D){if(!D.cars.length)return;function Q(It,mt,Kt){var ue=new Zn;It.forEach(function(Ie,Ze){Ze?ue.lineTo(Ie[0],Ie[1]):ue.moveTo(Ie[0],Ie[1])});var Ee=new js(ue,{depth:mt,bevelEnabled:!!Kt,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Ee.translate(0,0,-mt/2),Ee}var V=tr([Q([[-13.4,1.4],[-13.6,4.2],[-12.2,5.4],[-5.4,5.9],[8.6,5.9],[12.8,5.2],[13.6,3.8],[13.4,1.4]],9.6,!0),Q([[-3.2,8.6],[5.2,8.6],[5.2,9.3],[-3.2,9.3]],9.4,!1)].map(function(It){return It.toNonIndexed&&It.index?It.toNonIndexed():It})),tt=Q([[-6.2,5.9],[-3.4,8.7],[5.4,8.7],[8.8,5.9]],9.8,!1),it=tr([[-8.4,-4.4],[8.4,-4.4],[-8.4,4.4],[8.4,4.4]].map(function(It){return new Pi(2.1,2.1,1.8,12).rotateX(Math.PI/2).translate(It[0],2.1,It[1]).toNonIndexed()})),ft=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],wt=new nn(V,te("#ffffff",{roughness:.3,metalness:.5}),D.cars.length),Ot=new nn(tt,te("#26323b",{roughness:.08,metalness:.7,envMapIntensity:1.6}),D.cars.length),Pt=new nn(it,te("#1b1d20"),D.cars.length),Nt=new Ge,Xt=new oe;D.cars.forEach(function(It,mt){Nt.position.set(j(It[0]),Y(It[0],It[1])+.4,pt(It[1])),Nt.rotation.set(0,-It[2],0),Nt.scale.set(.74,.8,.76);var Kt=Math.cos(It[2]),ue=Math.sin(It[2]);Nt.rotation.z=Math.atan2(Y(It[0]+Kt*8,It[1]+ue*8)-Y(It[0]-Kt*8,It[1]-ue*8),16),Nt.rotation.order="YXZ",Nt.updateMatrix(),wt.setMatrixAt(mt,Nt.matrix),Ot.setMatrixAt(mt,Nt.matrix),Pt.setMatrixAt(mt,Nt.matrix),wt.setColorAt(mt,Xt.set(ft[It[3]]))}),[wt,Ot,Pt].forEach(function(It){It.castShadow=!0,S.add(It)})}function P(D,Q){for(var V=0,tt=0,it=0,ft=0,wt=D.length;ft<wt;ft++){var Ot=D[ft],Pt=D[(ft+1)%wt],Nt=Ot[0]*Pt[1]-Pt[0]*Ot[1];V+=Nt,tt+=(Ot[0]+Pt[0])*Nt,it+=(Ot[1]+Pt[1])*Nt}return Math.abs(V)<1e-6?(tt=D[0][0],it=D[0][1]):(tt/=3*V,it/=3*V),new Z(j(tt),Q,pt(it))}function ct(D,Q){(R[D]=R[D]||[]).push(Q),N.push(Q)}var Ct=0,bt=0;function Bt(){return{w:r.clientWidth,h:r.clientHeight}}function Ht(){var D=Bt();y.setSize(D.w,D.h,!1),x.aspect=D.w/D.h,vt(),ot=!0}function vt(){var D=Bt();Ct>.5?x.setViewOffset(D.w+Ct,D.h,Ct,0,D.w,D.h):x.clearViewOffset(),x.updateProjectionMatrix()}var Mt=zn.degToRad(15.5),zt=.8,X=new Z(Math.sin(zt)*Math.sin(Mt),Math.cos(zt),Math.sin(zt)*Math.cos(Mt)),St=-1400,_t=3560;function Gt(){var D=Bt(),Q=D.w/D.h,V=Math.tan(zn.degToRad(x.fov/2)),tt=(_t-St)/2,it=(tt+40)/(V*Q),ft=620/V;return{target:new Z(j((St+_t)/2),0,-40),dist:Math.min(A.maxDistance,Math.max(it,ft))}}var Ft=new Z(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function kt(){return p.matches?{target:new Z(j(260),0,600-B),dist:m.matches?2900:2500,dir:Ft}:Gt()}function ae(){var D=kt();re(D.target,D.dist,D.dir||X)}function Me(D){A.target.copy(D.target),x.position.copy(D.target).addScaledVector(D.dir||X,D.dist),x.lookAt(D.target),A.update(),ot=!0}var Rt=null;function re(D,Q,V){var tt=V||x.position.clone().sub(A.target).normalize(),it={t:A.target.clone(),p:x.position.clone()},ft={t:D.clone(),p:D.clone().addScaledVector(tt,Q)};if(n){A.target.copy(ft.t),x.position.copy(ft.p),A.update(),ot=!0;return}Rt={from:it,to:ft,t0:performance.now(),dur:950}}function ye(D){return D<.5?4*D*D*D:1-Math.pow(-2*D+2,3)/2}function Zt(){var D=A.target,Q=zn.clamp(D.x,j(-1500),j(4300)),V=zn.clamp(D.z,-900,1500);if(Q!==D.x||V!==D.z||D.y!==0){var tt=new Z(Q-D.x,-D.y,V-D.z);D.add(tt),x.position.add(tt)}}function Ne(D){var Q=new Fn;return(R[D]||[]).forEach(function(V){Q.expandByObject(V)}),Q}var tn={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function ci(D){var Q=Ne(D);if(Q.isEmpty()){if(O[D])var V=tn[D];re(new Z(O[D].x,0,O[D].z),V?340:520,V&&new Z(Math.sin(V[1])*Math.sin(V[0]),Math.cos(V[1]),Math.sin(V[1])*Math.cos(V[0])));return}var tt=Q.getCenter(new Z);tt.y=0;var it=Q.getSize(new Z),ft=tn[D],wt=zn.clamp(Math.max(it.x,it.z)*2.4+(ft?220:260),ft?300:380,1500);re(tt,wt,ft&&new Z(Math.sin(ft[1])*Math.sin(ft[0]),Math.cos(ft[1]),Math.sin(ft[1])*Math.cos(ft[0])))}function nr(D){var Q=x.position.distanceTo(A.target)*D;re(A.target.clone(),zn.clamp(Q,A.minDistance,A.maxDistance))}var ms=1300,bn=new Z,gs=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],br=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],$n=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var D=[],Q=-168;Q<=168;Q+=21)for(var V=-120;V<=120;V+=20)D.push([Q,V]);$n=$n.concat(D.sort(function(tt,it){return Math.hypot(tt[0],tt[1])-Math.hypot(it[0],it[1])}))})();function Er(D){var Q=D.classList,V=i.classList;return!Q.contains("gp-pin--infra")||Q.contains("is-active")||V.contains("is-detail")||V.contains("is-infra")}function Sa(D,Q){var V=Q.getBoundingClientRect(),tt=[],it=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(mt){var Kt=mt.getBoundingClientRect();Kt.width&&tt.push([Kt.left-V.left,Kt.top-V.top,Kt.right-V.left,Kt.bottom-V.top])});var ft=tt.length,wt=D.filter(function(mt){return!mt.el.classList.contains("gp-pin--ext")&&!mt.el.classList.contains("is-active")&&Er(mt.el)});wt.forEach(function(mt){mt.h=mt.el.offsetHeight});for(var Ot=0,Pt=!0;Ot<40&&Pt;Ot++)Pt=!1,wt.forEach(function(mt,Kt){for(var ue=Kt+1;ue<wt.length;ue++){var Ee=wt[ue],Ie=Ee.x-mt.x,Ze=Ee.y-mt.y,sn=Math.hypot(Ie,Ze)||1,dn=Math.min(mt.h,Ee.h)+1-sn;dn<=.4||(Ie*=dn/sn/2,Ze*=dn/sn/2,mt.x-=Ie,mt.y-=Ze,Ee.x+=Ie,Ee.y+=Ze,mt.mv=Ee.mv=1,Pt=!0)}});var Nt=D.filter(function(mt){return mt.el.classList.contains("is-active")&&!mt.el.classList.contains("gp-pin--ext")})[0];if(Nt){var Xt=Nt.el.offsetWidth/2,It=Nt.el.offsetHeight/2;wt.forEach(function(mt){var Kt=mt.y-Nt.y;Math.abs(mt.x-Nt.x)<Xt+mt.h/2-3&&Math.abs(Kt)<It+mt.h/2&&(mt.y=Nt.y+(Kt<0?-1:1)*(It+mt.h/2+2),mt.mv=1)})}return wt.forEach(function(mt){mt.mv&&(mt.el.style.transform="translate3d("+mt.x.toFixed(1)+"px,"+mt.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),D.forEach(function(mt){if(mt.el.classList.contains("gp-pin--ext")){it.push(mt);return}if(Er(mt.el)){var Kt=mt.el.offsetWidth,ue=mt.el.offsetHeight;tt.push([mt.x-Kt/2,mt.y-ue/2,mt.x+Kt/2,mt.y+ue/2])}}),it.sort(function(mt,Kt){return gs.indexOf(mt.el.getAttribute("data-gp-open"))-gs.indexOf(Kt.el.getAttribute("data-gp-open"))}),it.forEach(function(mt){var Kt=mt.el;Kt.classList.contains("is-collapsed")||(Kt._w=Kt.offsetWidth,Kt._h=Kt.offsetHeight);for(var ue=Kt._w||120,Ee=Kt._h||36,Ie=0,Ze=0,sn=!0,dn=0;dn<br.length&&sn;dn++){Ie=br[dn][0]*ue,Ze=br[dn][1];var pn=[mt.x+Ie-ue/2-3,mt.y+Ze-Ee/2-3,mt.x+Ie+ue/2+3,mt.y+Ze+Ee/2+3];sn=pn[0]<0||pn[1]<0||pn[2]>V.width||pn[3]>V.height||tt.some(function(De){return pn[0]<De[2]&&pn[2]>De[0]&&pn[1]<De[3]&&pn[3]>De[1]})}var Hn=!1,hi=Kt.querySelector(".gp-pin__dir")?33:20;if(sn&&mt.alts){var xi=function(De,en,An){return!(De[0]-en<0||De[1]-An<0||De[0]+en>V.width||De[1]+An>V.height||tt.some(function(Je){return De[0]-en<Je[2]&&De[0]+en>Je[0]&&De[1]-An<Je[3]&&De[1]+An>Je[1]}))},le=mt.alts().sort(function(De,en){return Math.hypot(De[0]-mt.x,De[1]-mt.y)-Math.hypot(en[0]-mt.x,en[1]-mt.y)}),we=le.filter(function(De){return xi(De,ue/2+3,Ee/2+3)})[0];sn=!we,we=we||le.filter(function(De){return xi(De,22,20)})[0],we?(Ie=we[0]-mt.x,Ze=we[1]-mt.y):Hn=!0}else if(sn){Ie=Ze=0;var Se=function(De,en,An){var Je=[mt.x+De-hi,mt.y+en-18,mt.x+De+hi,mt.y+en+18];return Je[0]<0||Je[1]<0||Je[2]>V.width||Je[3]>V.height||tt.slice(0,An).some(function(Qn){return Je[0]<Qn[2]&&Je[2]>Qn[0]&&Je[1]<Qn[3]&&Je[3]>Qn[1]})},Oe=$n.filter(function(De){return!Se(De[0],De[1],tt.length)})[0];Oe?(Ie=Oe[0],Ze=Oe[1]):Hn=Se(0,0,ft)}if(Kt.classList.toggle("is-off",Hn),!Hn){Kt.classList.contains("is-collapsed")!==sn&&Kt.classList.toggle("is-collapsed",sn),(Ie||Ze)&&(Kt.style.transform="translate3d("+(mt.x+Ie).toFixed(1)+"px,"+(mt.y+Ze).toFixed(1)+"px,0) translate(-50%,-50%)");var jn=sn?hi*2-2:ue,yi=sn?34:Ee;tt.push([mt.x+Ie-jn/2,mt.y+Ze-yi/2,mt.x+Ie+jn/2,mt.y+Ze+yi/2])}}),tt}var wr=new Z,qn=new Z;function _s(){var D=zn.clamp(x.position.distanceTo(A.target)*.045,10,240);Math.abs(D-x.near)>x.near*.1&&(x.near=D,x.updateProjectionMatrix())}function ba(){_s();var D=Bt(),Q=x.position.distanceTo(A.target),V=null,tt=[];O.b41&&(wr.copy(O.b41).project(x),V={x:(wr.x*.5+.5)*D.w,y:(-wr.y*.5+.5)*D.h}),i.classList.toggle("is-detail",Q<ms),l.forEach(function(ft){var wt=O[ft.getAttribute("data-gp-open")];if(wt){bn.copy(wt).project(x);var Ot=(bn.x*.5+.5)*D.w,Pt=(-bn.y*.5+.5)*D.h,Nt=bn.z>1||Ot<-40||Ot>D.w+40||Pt<-40||Pt>D.h+40,Xt=ft.getAttribute("data-gp-open")==="sea"&&F.seaAlt;Xt&&(Nt=bn.z>1),ft.classList.toggle("is-off",Nt),Nt&&(ft.style.transform="translate3d(-400px,-400px,0)"),Nt||(ft.style.transform="translate3d("+Ot.toFixed(1)+"px,"+Pt.toFixed(1)+"px,0) translate(-50%,-50%)",ft.classList.contains("is-dim")||tt.push({el:ft,x:Ot,y:Pt,alts:Xt?function(){return F.seaAlt.map(function(mt){return bn.set(j(mt[0]),mt[2],pt(mt[1])).project(x),[(bn.x*.5+.5)*D.w,(-bn.y*.5+.5)*D.h,bn.z]}).filter(function(mt){return mt[2]<1})}:null}));var It=V&&!Nt&&F.extdir&&F.extdir[ft.getAttribute("data-gp-open")];It&&(qn.copy(O.b41),qn.x+=It[0]*400,qn.z+=It[1]*400,qn.project(x),ft.style.setProperty("--rot",Math.atan2(-qn.y*.5*D.h-V.y+.5*D.h,(qn.x*.5+.5)*D.w-V.x).toFixed(3)+"rad"))}});var it=Sa(tt,r)||[];q.forEach(function(ft){var wt=$[ft.getAttribute("data-tag")];if(wt){bn.copy(wt).project(x);var Ot=(bn.x*.5+.5)*D.w,Pt=(-bn.y*.5+.5)*D.h,Nt=(ft._w=ft.offsetWidth||ft._w||120)/2+8,Xt=bn.z>1||Ot<Nt||Ot>D.w-Nt||Pt<14||Pt>D.h-14||it.some(function(It){return Ot-Nt<It[2]&&Ot+Nt>It[0]&&Pt-9<It[3]&&Pt+9>It[1]});ft.classList.toggle("is-off",Xt),Xt||(ft.style.transform="translate3d("+Ot.toFixed(1)+"px,"+Pt.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var Fi=new oe("#25b1ce"),Nl=new oe("#c9cdc8"),Ea=new oe(.36,.37,.36);function Oi(D){return f==="all"||(u[D]||"").split(" ").indexOf(f)>-1}function vs(){Object.keys(R).forEach(function(D){var Q=Oi(D),V=D===E?.42:D===d?.26:0;R[D].forEach(function(tt){(Array.isArray(tt.material)?tt.material:[tt.material]).forEach(function(it){tt.userData.flat?it.color.copy(tt.userData.base).lerp(Fi,V?V+.25:0):it.emissive.copy(Fi).multiplyScalar(V*.1);var ft=it.userData.c0=it.userData.c0||it.color.clone();if(!tt.userData.flat){if(it.userData.tr){tt.visible=Q;return}it.color.copy(ft),Q||(tt.userData.keep?it.color.copy(Nl):(it.color.multiplyScalar(.3),it.emissive.add(Ea)))}}),tt.castShadow=!tt.userData.flat&&!tt.userData.keep})}),l.forEach(function(D){D.classList.toggle("is-dim",!Oi(D.getAttribute("data-gp-open")))}),ot=!0}var wa=new fr,Ta=new At,vi=null,L=null;function et(D){var Q=y.domElement.getBoundingClientRect();Ta.set((D.clientX-Q.left)/Q.width*2-1,-((D.clientY-Q.top)/Q.height)*2+1),wa.setFromCamera(Ta,x);for(var V=wa.intersectObjects(N,!1),tt=0;tt<V.length;tt++){var it=V[tt].object.userData.id;if(it&&Oi(it))return it}return null}y.domElement.addEventListener("pointerdown",function(D){vi={x:D.clientX,y:D.clientY},Rt=null}),y.domElement.addEventListener("pointermove",function(D){D.pointerType!=="mouse"||D.buttons||(L=D)}),y.domElement.addEventListener("pointerleave",function(){L=null,gt(null)}),y.domElement.addEventListener("pointerup",function(D){if(!vi||Math.hypot(D.clientX-vi.x,D.clientY-vi.y)>6){vi=null;return}vi=null;var Q=et(D);Q?_(Q):m.matches||M()});function gt(D){D!==d&&(d&&lt(d,"is-hover",!1),d=D,D&&lt(D,"is-hover",!0),y.domElement.style.cursor=D?"pointer":"",vs())}function lt(D,Q,V){c.concat(l).forEach(function(tt){var it=tt.getAttribute("data-gp-obj")||tt.getAttribute("data-gp-open");it===D&&tt.classList.toggle(Q,V)})}var ht;function Wt(){o.classList.add("is-visible"),clearTimeout(ht),ht=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(D){A.enableZoom=!!(D.ctrlKey||D.metaKey),A.enableZoom?Rt=null:Wt()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(D){(D.ctrlKey||D.metaKey)&&(D.preventDefault(),!(D.target===y.domElement||!D.isTrusted)&&(A.enableZoom=!0,Rt=null,y.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:D.deltaX,deltaY:D.deltaY,deltaMode:D.deltaMode,clientX:D.clientX,clientY:D.clientY,ctrlKey:D.ctrlKey,metaKey:D.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1}),r.addEventListener("touchstart",function(D){A.enableZoom=!0,D.touches.length===1&&Wt()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(D){var Q=D.key,V=x.position.distanceTo(A.target)*.12,tt=new Z().subVectors(A.target,x.position).setY(0).normalize(),it=new Z(-tt.z,0,tt.x),ft=null;if(Q==="ArrowUp")ft=tt.multiplyScalar(V);else if(Q==="ArrowDown")ft=tt.multiplyScalar(-V);else if(Q==="ArrowLeft")ft=it.multiplyScalar(-V);else if(Q==="ArrowRight")ft=it.multiplyScalar(V);else if(Q==="+"||Q==="="){nr(.7),D.preventDefault();return}else if(Q==="-"||Q==="_"){nr(1.4),D.preventDefault();return}else if(Q==="0"){ae(),D.preventDefault();return}ft&&(D.preventDefault(),re(A.target.clone().add(ft),x.position.distanceTo(A.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){nr(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){nr(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",ae);var Qt=t("[data-gp-fullscreen]",i);Qt&&document.fullscreenEnabled&&i.requestFullscreen&&(Qt.hidden=!1,Qt.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){Qt.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function Vt(D){function Q(it,ft){var wt=c.filter(function(Pt){return Pt.getAttribute("data-gp-obj")===it})[0];if(wt){E&&lt(E,"is-active",!1),E=it,lt(it,"is-active",!0);var Ot=t("[data-gp-info]",wt).cloneNode(!0);Ot.hidden=!1,Ot.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(Ot),s.hidden=!1,s.scrollTop=0,D&&(bt=m.matches?0:s.offsetWidth+32,D.paint(),ft&&ft.fly&&D.flyTo(it),setTimeout(D.paint,340)),ft&&ft.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+it)}}function V(){if(!E)return null;lt(E,"is-active",!1);var it=E;return E=null,s.hidden=!0,bt=0,D&&(D.paint(),setTimeout(D.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),it}_=Q,M=V,t("[data-gp-close]",s).addEventListener("click",function(){var it=V(),ft=it&&t('.gp-obj[data-gp-obj="'+it+'"] .gp-obj__btn');ft&&m.matches&&ft.focus({preventScroll:!0})}),document.addEventListener("keydown",function(it){it.key==="Escape"&&E&&!document.querySelector("dialog[open]")&&V()}),l.forEach(function(it){var ft=it.getAttribute("data-gp-open");it.addEventListener("click",function(){Q(ft)}),it.addEventListener("mouseenter",function(){D&&D.hover(ft)}),it.addEventListener("mouseleave",function(){D&&D.hover(null)})}),c.forEach(function(it){var ft=it.getAttribute("data-gp-obj");t(".gp-obj__btn",it).addEventListener("click",function(){Q(ft,{fly:!0,focus:m.matches});var wt=i.getBoundingClientRect().top;(wt<0||wt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),it.addEventListener("mouseenter",function(){D&&D.hover(ft)}),it.addEventListener("mouseleave",function(){D&&D.hover(null)})}),h.forEach(function(it){it.addEventListener("click",function(){f=it.getAttribute("data-gp-filter"),h.forEach(function(ft){var wt=ft===it;ft.classList.toggle("is-active",wt),ft.setAttribute("aria-pressed",String(wt))}),c.forEach(function(ft){ft.classList.toggle("is-dim",!Oi(ft.getAttribute("data-gp-obj")))}),E&&!Oi(E)&&V(),D&&D.paint(),i.classList.toggle("is-infra",f==="infra"),D&&f==="infra"&&D.overview()})});var tt=decodeURIComponent(location.hash.slice(1));tt&&u.hasOwnProperty(tt)&&setTimeout(function(){Q(tt,{fly:!0})},400)}var Jt=!0;new IntersectionObserver(function(D){Jt=D[0].isIntersecting,Jt&&(ot=!0)}).observe(i),new ResizeObserver(Ht).observe(r),A.addEventListener("change",function(){ot=!0});var ee=new Ci,me=new Fn,Ce=new Z,ne=new Z,be=new Z;function $e(){var D=A.target,Q=x.position.distanceTo(D),V=Q*Math.tan(zn.degToRad(x.fov/2))*x.aspect;ne.set(1,0,0).applyQuaternion(x.quaternion),(nt.cityB||[]).forEach(function(tt){var it=!1;if(Q<1700&&D.z<tt.max[2]-60){me.min.fromArray(tt.min),me.max.fromArray(tt.max);for(var ft=-4;ft<=4&&!it;ft++)if(be.copy(D).addScaledVector(ne,ft*V*.2),be.y=12,!me.containsPoint(be)){ee.origin.copy(x.position),ee.direction.subVectors(be,x.position);var wt=ee.direction.length();ee.direction.normalize(),it=me.containsPoint(x.position)||!!ee.intersectBox(me,Ce)&&Ce.distanceTo(x.position)<wt}}var Ot=it?.03:1;Math.abs(tt.o-Ot)<.01&&tt.o===Ot||(tt.o=Math.abs(tt.o-Ot)<.02||n?Ot:tt.o+(Ot-tt.o)*.2,tt.m.forEach(function(Pt){var Nt=tt.o<1;Pt.material.transparent!==Nt&&(Pt.material.transparent=Nt,Pt.material.needsUpdate=!0),Pt.material.opacity=tt.o,Pt.material.depthWrite=!Nt}),ot=!0)})}function ze(D){if(requestAnimationFrame(ze),!!Jt){if(Rt){var Q=Math.min(1,(D-Rt.t0)/Rt.dur),V=ye(Q);A.target.lerpVectors(Rt.from.t,Rt.to.t,V),x.position.lerpVectors(Rt.from.p,Rt.to.p,V),Q>=1&&(Rt=null),ot=!0}Math.abs(Ct-bt)>.5?(Ct+=(bt-Ct)*(n?1:.18),vt(),ot=!0):Ct!==bt&&(Ct=bt,vt(),ot=!0),A.update()&&(ot=!0),Zt(),L&&(gt(et(L)),L=null),ot&&(ot=!1,$e(),y.render(S,x),ba())}}fetch(i.getAttribute("data-gp-src")).then(function(D){return D.json()}).then(function(D){yt(D),Ht(),Me(kt()),vs(),i.classList.add("is-ready"),Vt({paint:vs,flyTo:ci,hover:function(Q){gt(Q)},flyToPoint:function(Q,V,tt){re(new Z(Q,0,V),tt)},overview:function(){var Q=Gt();re(Q.target,Q.dist,X)}}),requestAnimationFrame(ze)}).catch(function(){i.classList.add("is-nogl"),Vt(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
