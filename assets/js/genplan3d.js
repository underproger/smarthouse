/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jh=0,pc=1,qh=2;var hr=1,Kh=2,jr=3,Yi=0,ln=1,Me=2,ur=0,Qr=1,mc=2,gc=3,_c=4,$h=5;var fr=100,jh=101,Qh=102,tu=103,eu=104,nu=200,iu=201,ru=202,su=203,vc=204,xc=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,fu=212,du=213,pu=214,Za=0,Ja=1,qa=2,Br=3,Ka=4,$a=5,ja=6,Qa=7,Co=0,mu=1,gu=2,si=0,yc=1,Mc=2,Sc=3,na=4,bc=5,Ec=6,wc=7;var Tc=300,dr=301,ts=302,Io=303,Po=304,zr=1e3,On=1001,to=1002,nn=1003,_u=1004;var ia=1005;var _n=1006,Lo=1007;var wi=1008;var yn=1009,Ac=1010,Rc=1011,es=1012,Do=1013,Kn=1014,Gn=1015,$n=1016,No=1017,Uo=1018,pr=1020,Cc=35902,Ic=35899,Pc=1021,Lc=1022,jn=1023,xi=1026,Ti=1027,Fo=1028,Oo=1029,Zi=1030,Bo=1031;var zo=1033,ra=33776,sa=33777,aa=33778,oa=33779,ko=35840,Go=35841,Vo=35842,Ho=35843,Wo=36196,Xo=37492,Yo=37496,Zo=37488,Jo=37489,la=37490,qo=37491,Ko=37808,$o=37809,jo=37810,Qo=37811,tl=37812,el=37813,nl=37814,il=37815,rl=37816,sl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ca=36285,ml=36286;var ws=2300,eo=2301,Xa=2302,ec=2303,nc=2400,ic=2401,rc=2402;var vu=3200;var ha=0,xu=1,Ai="",on="srgb",Ts="srgb-linear",As="linear",Ne="srgb";var Ya=7680;var yu=519,Mu=512,Su=513,bu=514,Dc=515,Eu=516,wu=517,Nc=518,Uc=519,Tu=35044;var Fc="300 es",Bn=2e3,kr=2001;function Zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=Rs("canvas");return i.style.display="block",i}var ph={},Gr=null;function Oc(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Ru(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Ru(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Ru(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ys(...i){let t=i.join(" ");t in ph||(ph[t]=!0,oe(...i))}function Cu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Iu={[Za]:Za,[qa]:ja,[Ka]:Ka,[Br]:$a,[Ja]:Ja,[ja]:qa,[Qa]:Qa,[$a]:Br},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,Ms=Math.PI/180,Vr=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Bc(i,t){return(i%t+t)%t}function qf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Kf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ss(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return Ss(i,t,1-Math.exp(-e*n))}function jf(i,t=1){return t-Math.abs(Bc(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(mh=i);let t=mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(i){return i*Ms}function ad(i){return i*Vr}function od(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cd(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),g=s((t-n)/2),p=a((t-n)/2),f=s((n-t)/2),d=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*g,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*g,o*c);break;case"ZXZ":i.set(l*g,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*h,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,t){if(t.constructor===Float32Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lu(i,t){if(t.constructor===Float32Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vn={DEG2RAD:Ms,RAD2DEG:Vr,generateUUID:mr,clamp:be,euclideanModulo:Bc,mapLinear:qf,inverseLerp:Kf,lerp:Ss,damp:$f,pingpong:jf,smoothstep:Qf,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:rd,degToRad:sd,radToDeg:ad,isPowerOfTwo:od,ceilPowerOfTwo:ld,floorPowerOfTwo:zc,setQuaternionFromProperEuler:cd,normalize:Lu,denormalize:Pu},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],g=n[r+3],p=s[a+0],f=s[a+1],d=s[a+2],M=s[a+3];if(g!==M||l!==p||c!==f||h!==d){let m=l*p+c*f+h*d+g*M;m<0&&(p=-p,f=-f,d=-d,M=-M,m=-m);let u=1-o;if(m<.9995){let b=Math.acos(m),v=Math.sin(b);u=Math.sin(u*b)/v,o=Math.sin(o*b)/v,l=l*u+p*o,c=c*u+f*o,h=h*u+d*o,g=g*u+M*o}else{l=l*u+p*o,c=c*u+f*o,h=h*u+d*o,g=g*u+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=b,c*=b,h*=b,g*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],g=s[a],p=s[a+1],f=s[a+2],d=s[a+3];return t[e]=o*d+h*g+l*f-c*p,t[e+1]=l*d+h*p+c*g-o*f,t[e+2]=c*d+h*f+o*p-l*g,t[e+3]=h*d-o*g-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),g=o(s/2),p=l(n/2),f=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=p*h*g+c*f*d,this._y=c*f*g-p*h*d,this._z=c*h*d+p*f*g,this._w=c*h*g-p*f*d;break;case"YXZ":this._x=p*h*g+c*f*d,this._y=c*f*g-p*h*d,this._z=c*h*d-p*f*g,this._w=c*h*g+p*f*d;break;case"ZXY":this._x=p*h*g-c*f*d,this._y=c*f*g+p*h*d,this._z=c*h*d+p*f*g,this._w=c*h*g-p*f*d;break;case"ZYX":this._x=p*h*g-c*f*d,this._y=c*f*g+p*h*d,this._z=c*h*d-p*f*g,this._w=c*h*g+p*f*d;break;case"YZX":this._x=p*h*g+c*f*d,this._y=c*f*g+p*h*d,this._z=c*h*d-p*f*g,this._w=c*h*g-p*f*d;break;case"XZY":this._x=p*h*g-c*f*d,this._y=c*f*g-p*h*d,this._z=c*h*d+p*f*g,this._w=c*h*g+p*f*d;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],p=n+o+g;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>g){let f=2*Math.sqrt(1+n-o-g);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>g){let f=2*Math.sqrt(1+o-n-g);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+g-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),g=2*(s*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-s*g,this.z=r+l*g+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new W,gh=new Rn,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],p=n[2],f=n[5],d=n[8],M=r[0],m=r[3],u=r[6],b=r[1],v=r[4],_=r[7],y=r[2],E=r[5],x=r[8];return s[0]=a*M+o*b+l*y,s[3]=a*m+o*v+l*E,s[6]=a*u+o*_+l*x,s[1]=c*M+h*b+g*y,s[4]=c*m+h*v+g*E,s[7]=c*u+h*_+g*x,s[2]=p*M+f*b+d*y,s[5]=p*m+f*v+d*E,s[8]=p*u+f*_+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,p=o*l-h*s,f=c*s-a*l,d=e*g+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=g*M,t[1]=(r*c-h*n)*M,t[2]=(o*n-r*a)*M,t[3]=p*M,t[4]=(h*e-r*l)*M,t[5]=(r*s-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new me,_h=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ne&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?As:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:As,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Ae=hd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Rs("canvas")),br.width=t.width,br.height=t.height;let r=br.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=vi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Nl(r[a].image)):s.push(Nl(r[a]))}else s=Nl(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var fd=0,Ul=new W,vn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,r=On,s=_n,a=wi,o=jn,l=yn,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=mr(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Tc;vn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],g=l[8],p=l[1],f=l[5],d=l[9],M=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(g-M)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(g+M)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,y=(u+1)/2,E=(h+p)/4,x=(g+M)/4,S=(d+m)/4;return v>_&&v>y?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=E/n,s=x/n):_>y?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=S/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=x/s,r=S/s),this.set(n,r,s,e),this}let b=Math.sqrt((m-d)*(m-d)+(g-M)*(g-M)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(m-d)/b,this.y=(g-M)/b,this.z=(p-h)/b,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,g,p,f,d,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,g,p,f,d,M,m)}set(t,e,n,r,s,a,o,l,c,h,g,p,f,d,M,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=g,u[14]=p,u[3]=f,u[7]=d,u[11]=M,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Er.setFromMatrixColumn(t,0).length(),s=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let p=a*h,f=a*g,d=o*h,M=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=f+d*c,e[5]=p-M*c,e[9]=-o*l,e[2]=M-p*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*g,d=c*h,M=c*g;e[0]=p+M*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=M+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*g,d=c*h,M=c*g;e[0]=p-M*o,e[4]=-a*g,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=M-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*g,d=o*h,M=o*g;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+M,e[1]=l*g,e[5]=M*c+p,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,d=o*l,M=o*c;e[0]=l*h,e[4]=M-p*g,e[8]=d*g+f,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*g+d,e[10]=p-M*g}else if(t.order==="XZY"){let p=a*l,f=a*c,d=o*l,M=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=p*g+M,e[5]=a*h,e[9]=f*g-d,e[2]=d*g-f,e[6]=o*h,e[10]=M*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,pd)}lookAt(t,e,n){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(n,wn)),Li.normalize(),Sa.crossVectors(wn,Li),r[0]=Li.x,r[4]=Sa.x,r[8]=wn.x,r[1]=Li.y,r[5]=Sa.y,r[9]=wn.y,r[2]=Li.z,r[6]=Sa.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],p=n[9],f=n[13],d=n[2],M=n[6],m=n[10],u=n[14],b=n[3],v=n[7],_=n[11],y=n[15],E=r[0],x=r[4],S=r[8],N=r[12],w=r[1],A=r[5],I=r[9],L=r[13],R=r[2],O=r[6],D=r[10],T=r[14],F=r[3],z=r[7],V=r[11],G=r[15];return s[0]=a*E+o*w+l*R+c*F,s[4]=a*x+o*A+l*O+c*z,s[8]=a*S+o*I+l*D+c*V,s[12]=a*N+o*L+l*T+c*G,s[1]=h*E+g*w+p*R+f*F,s[5]=h*x+g*A+p*O+f*z,s[9]=h*S+g*I+p*D+f*V,s[13]=h*N+g*L+p*T+f*G,s[2]=d*E+M*w+m*R+u*F,s[6]=d*x+M*A+m*O+u*z,s[10]=d*S+M*I+m*D+u*V,s[14]=d*N+M*L+m*T+u*G,s[3]=b*E+v*w+_*R+y*F,s[7]=b*x+v*A+_*O+y*z,s[11]=b*S+v*I+_*D+y*V,s[15]=b*N+v*L+_*T+y*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],p=t[10],f=t[14],d=t[3],M=t[7],m=t[11],u=t[15],b=l*f-c*p,v=o*f-c*g,_=o*p-l*g,y=a*f-c*h,E=a*p-l*h,x=a*g-o*h;return e*(M*b-m*v+u*_)-n*(d*b-m*y+u*E)+r*(d*v-M*y+u*x)-s*(d*_-M*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],p=t[10],f=t[11],d=t[12],M=t[13],m=t[14],u=t[15],b=e*o-n*a,v=e*l-r*a,_=e*c-s*a,y=n*l-r*o,E=n*c-s*o,x=r*c-s*l,S=h*M-g*d,N=h*m-p*d,w=h*u-f*d,A=g*m-p*M,I=g*u-f*M,L=p*u-f*m,R=b*L-v*I+_*A+y*w-E*N+x*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*L-l*I+c*A)*O,t[1]=(r*I-n*L-s*A)*O,t[2]=(M*x-m*E+u*y)*O,t[3]=(p*E-g*x-f*y)*O,t[4]=(l*w-a*L-c*N)*O,t[5]=(e*L-r*w+s*N)*O,t[6]=(m*_-d*x-u*v)*O,t[7]=(h*x-p*_+f*v)*O,t[8]=(a*I-o*w+c*S)*O,t[9]=(n*w-e*I-s*S)*O,t[10]=(d*E-M*_+u*b)*O,t[11]=(g*_-h*E-f*b)*O,t[12]=(o*N-a*A-l*S)*O,t[13]=(e*A-n*N+r*S)*O,t[14]=(M*v-d*y-m*b)*O,t[15]=(h*y-g*v+p*b)*O,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,g=o+o,p=s*c,f=s*h,d=s*g,M=a*h,m=a*g,u=o*g,b=l*c,v=l*h,_=l*g,y=n.x,E=n.y,x=n.z;return r[0]=(1-(M+u))*y,r[1]=(f+_)*y,r[2]=(d-v)*y,r[3]=0,r[4]=(f-_)*E,r[5]=(1-(p+u))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(d+v)*x,r[9]=(m-b)*x,r[10]=(1-(p+M))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),l=Er.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,g=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=g,Xn.elements[9]*=g,Xn.elements[10]*=g,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=Bn,l=!1){let c=this.elements,h=2*s/(e-t),g=2*s/(n-r),p=(e+t)/(e-t),f=(n+r)/(n-r),d,M;if(l)d=s/(a-s),M=a*s/(a-s);else if(o===Bn)d=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===kr)d=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-r),p=-(e+t)/(e-t),f=-(n+r)/(n-r),d,M;if(l)d=1/(a-s),M=a/(a-s);else if(o===Bn)d=-2/(a-s),M=-(a+s)/(a-s);else if(o===kr)d=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Er=new W,Xn=new Fe,dd=new W(0,0,0),pd=new W(1,1,1),Li=new W,Sa=new W,wn=new W,xh=new Fe,yh=new Rn,ii=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],g=r[2],p=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},md=0,Mh=new W,wr=new Rn,di=new Fe,ba=new W,ds=new W,gd=new W,_d=new Rn,Sh=new W(1,0,0),bh=new W(0,1,0),Eh=new W(0,0,1),wh={type:"added"},vd={type:"removed"},Tr={type:"childadded",child:null},Fl={type:"childremoved",child:null},Be=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new ii,n=new Rn,r=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new me}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ds,ba,this.up):di.lookAt(ba,ds,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(di),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wh),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];s(t.shapes,g)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),p=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Be.DEFAULT_UP=new W(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ar=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),u=this._getHandJoint(c,M);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=h.position.distanceTo(g.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ar;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ae.workingColorSpace){if(t=Bc(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ol(a,s,t+1/3),this.g=Ol(a,s,t),this.b=Ol(a,s,t-1/3)}return Ae.colorSpaceToWorking(this,r),this}setStyle(t,e=on){function n(s){s!==void 0&&parseFloat(s)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ae.workingToColorSpace(fn.copy(this),t),Math.round(be(fn.r*255,0,255))*65536+Math.round(be(fn.g*255,0,255))*256+Math.round(be(fn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(fn.copy(this),e);let n=fn.r,r=fn.g,s=fn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(r-s)/g+(r<s?6:0);break;case r:l=(s-n)/g+2;break;case s:l=(n-r)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=on){Ae.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,r=fn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Ea);let n=Ss(Di.h,Ea.h,e),r=Ss(Di.s,Ea.s,e),s=Ss(Di.l,Ea.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ee;ee.NAMES=Du;var Is=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new W,pi=new W,Bl=new W,mi=new W,Ar=new W,Rr=new W,Th=new W,zl=new W,kl=new W,Gl=new W,Vl=new He,Hl=new He,Wl=new He,Oi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Yn.subVectors(t,e),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Yn.subVectors(r,e),pi.subVectors(n,e),Bl.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(pi),l=Yn.dot(Bl),c=pi.dot(pi),h=pi.dot(Bl),g=a*c-o*o;if(g===0)return s.set(0,0,0),null;let p=1/g,f=(c*l-o*h)*p,d=(a*h-o*l)*p;return s.set(1-f-d,d,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Vl.setScalar(0),Hl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Vl,s.x),a.addScaledVector(Hl,s.y),a.addScaledVector(Wl,s.z),a}static isFrontFacing(t,e,n,r){return Yn.subVectors(n,e),pi.subVectors(t,e),Yn.cross(pi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Ar.subVectors(r,n),Rr.subVectors(s,n),zl.subVectors(t,n);let l=Ar.dot(zl),c=Rr.dot(zl);if(l<=0&&c<=0)return e.copy(n);kl.subVectors(t,r);let h=Ar.dot(kl),g=Rr.dot(kl);if(h>=0&&g<=h)return e.copy(r);let p=l*g-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ar,a);Gl.subVectors(t,s);let f=Ar.dot(Gl),d=Rr.dot(Gl);if(d>=0&&f<=d)return e.copy(s);let M=f*c-l*d;if(M<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Rr,o);let m=h*d-f*g;if(m<=0&&g-h>=0&&f-d>=0)return Th.subVectors(s,r),o=(g-h)/(g-h+(f-d)),e.copy(r).addScaledVector(Th,o);let u=1/(m+M+p);return a=M*u,o=p*u,e.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(s,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Ta.subVectors(this.max,ps),Cr.subVectors(t.a,ps),Ir.subVectors(t.b,ps),Pr.subVectors(t.c,ps),Ni.subVectors(Ir,Cr),Ui.subVectors(Pr,Ir),nr.subVectors(Cr,Pr);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-nr.z,nr.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,nr.z,0,-nr.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-nr.y,nr.x,0];return!Xl(e,Cr,Ir,Pr,Ta)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,Cr,Ir,Pr,Ta))?!1:(Aa.crossVectors(Ni,Ui),e=[Aa.x,Aa.y,Aa.z],Xl(e,Cr,Ir,Pr,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,wa=new In,Cr=new W,Ir=new W,Pr=new W,Ni=new W,Ui=new W,nr=new W,ps=new W,Ta=new W,Aa=new W,ir=new W;function Xl(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ir.fromArray(i,s);let o=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=n.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new W,Ra=new wt,yd=0,An=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lu(t,this.array)}};var Ps=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new In,ms=new W,Yl=new W,Bi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ms,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Yl)),this.expandByPoint(ms.copy(t.center).sub(Yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,Fn=new Fe,Zl=new Be,Lr=new W,Tn=new In,gs=new In,en=new W,ze=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Tn.min,gs.min),Tn.expandByPoint(en),en.addVectors(Tn.max,gs.max),Tn.expandByPoint(en)):(Tn.expandByPoint(gs.min),Tn.expandByPoint(gs.max))}Tn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)en.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(en));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),en.add(Lr)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new W,l[N]=new W;let h=new W,g=new W,p=new W,f=new wt,d=new wt,M=new wt,m=new W,u=new W;function b(N,w,A){c[N]=c[w]=c[A]=1,h.fromBufferAttribute(n,N),g.fromBufferAttribute(n,w),p.fromBufferAttribute(n,A),f.fromBufferAttribute(s,N),d.fromBufferAttribute(s,w),M.fromBufferAttribute(s,A),g.sub(h),p.sub(h),d.sub(f),M.sub(f);let I=1/(d.x*M.y-M.x*d.y);isFinite(I)&&(m.copy(g).multiplyScalar(M.y).addScaledVector(p,-d.y).multiplyScalar(I),u.copy(p).multiplyScalar(d.x).addScaledVector(g,-M.x).multiplyScalar(I),o[N].add(m),o[w].add(m),o[A].add(m),l[N].add(u),l[w].add(u),l[A].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let N=0,w=v.length;N<w;++N){let A=v[N],I=A.start,L=A.count;for(let R=I,O=I+L;R<O;R+=3)b(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new W,y=new W,E=new W,x=new W;function S(N){E.fromBufferAttribute(r,N),x.copy(E);let w=o[N];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),y.crossVectors(x,w);let I=y.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,I)}for(let N=0,w=n.count;N<w;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,h=new W,g=new W;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),M=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,s),g.subVectors(r,s),h.cross(g),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),g.subVectors(r,s),h.cross(g),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let u=0;u<h;u++)p[d++]=c[f++]}return new An(p,h,g)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,g=c.length;h<g;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,p=c.length;g<p;g++){let f=c[g];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],g=s[c];for(let p=0,f=g.length;p<f;p++)h.push(g[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jl=new W,bd=new W,Ed=new me,gn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Jl.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Jl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ed.getNormalMatrix(t),r=this.coplanarPoint(Jl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wd=0,yi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Qr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=xc,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new W,ql=new W,Ca=new W,Ia=new W,Mi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ql.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(ql);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ca),o=Ia.dot(this.direction),l=-Ia.dot(Ca),c=Ia.lengthSq(),h=Math.abs(1-a*a),g,p,f,d;if(h>0)if(g=a*l-o,p=a*o-l,d=s*h,g>=0)if(p>=-d)if(p<=d){let M=1/h;g*=M,p*=M,f=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=s,g=Math.max(0,-(a*p+o)),f=-g*g+p*(p+2*l)+c;else p=-s,g=Math.max(0,-(a*p+o)),f=-g*g+p*(p+2*l)+c;else p<=-d?(g=Math.max(0,-(-a*s+o)),p=g>0?-s:Math.min(Math.max(-s,-l),s),f=-g*g+p*(p+2*l)+c):p<=d?(g=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(g=Math.max(0,-(a*s+o)),p=g>0?s:Math.min(Math.max(-s,-l),s),f=-g*g+p*(p+2*l)+c);else p=a>0?-s:s,g=Math.max(0,-(a*p+o)),f=-g*g+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(ql).addScaledVector(Ca,p),f}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),r=_i.dot(_i)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,r=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,r=(t.min.x-p.x)*c),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(o=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,p=t.y-a.y,f=t.z-a.z,d=e.x-a.x,M=e.y-a.y,m=e.z-a.z,u=n.x-a.x,b=n.y-a.y,v=n.z-a.z,_=Math.abs(l),y=Math.abs(c),E=Math.abs(h),x,S,N,w,A,I,L,R,O,D,T,F;if(_>=y&&_>=E?(N=l,I=g,O=d,F=u,l>=0?(x=c,S=h,w=p,A=f,L=M,R=m,D=b,T=v):(x=h,S=c,w=f,A=p,L=m,R=M,D=v,T=b)):y>=E?(N=c,I=p,O=M,F=b,c>=0?(x=h,S=l,w=f,A=g,L=m,R=d,D=v,T=u):(x=l,S=h,w=g,A=f,L=d,R=m,D=u,T=v)):(N=h,I=f,O=m,F=v,h>=0?(x=l,S=c,w=g,A=p,L=d,R=M,D=u,T=b):(x=c,S=l,w=p,A=g,L=M,R=d,D=b,T=u)),N===0)return null;let z=x/N,V=S/N,G=1/N,$=w-z*I,dt=A-V*I,X=L-z*O,rt=R-V*O,st=D-z*F,Q=T-V*F,K=st*rt-Q*X,vt=$*Q-dt*st,$t=X*dt-rt*$;if(r){if(K<0||vt<0||$t<0)return null}else if((K<0||vt<0||$t<0)&&(K>0||vt>0||$t>0))return null;let It=K+vt+$t;if(It===0)return null;let Xt=G*(K*I+vt*O+$t*F);return(It>0?Xt<0:Xt>0)?null:this.at(Xt/It,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},so=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ah=new Fe,rr=new Mi,Pa=new Bi,Rh=new W,La=new W,Da=new W,Na=new W,Kl=new W,Ua=new W,Ch=new W,Fa=new W,Se=class extends Be{constructor(t=new ze,e=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],g=s[l];h!==0&&(Kl.fromBufferAttribute(g,t),a?Ua.addScaledVector(Kl,h):Ua.addScaledVector(Kl.sub(e),h))}e.add(Ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),rr.copy(t.ray).recast(t.near),!(Pa.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Pa,Rh)===null||rr.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ah.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,g=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=p.length;d<M;d++){let m=p[d],u=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,y=v;_<y;_+=3){let E=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);r=Oa(this,u,t,n,c,h,g,E,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let d=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=d,u=M;m<u;m+=3){let b=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);r=Oa(this,a,t,n,c,h,g,b,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,M=p.length;d<M;d++){let m=p[d],u=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,y=v;_<y;_+=3){let E=_,x=_+1,S=_+2;r=Oa(this,u,t,n,c,h,g,E,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let d=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=d,u=M;m<u;m+=3){let b=m,v=m+1,_=m+2;r=Oa(this,a,t,n,c,h,g,b,v,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Td(i,t,e,n,r,s,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===Yi,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fa);return c<e.near||c>e.far?null:{distance:c,point:Fa.clone(),object:i}}function Oa(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,La),i.getVertexPosition(l,Da),i.getVertexPosition(c,Na);let h=Td(i,t,e,n,La,Da,Na,Ch);if(h){let g=new W;Oi.getBarycoord(Ch,La,Da,Na,g),r&&(h.uv=Oi.getInterpolatedAttribute(r,o,l,c,g,new wt)),s&&(h.uv1=Oi.getInterpolatedAttribute(s,o,l,c,g,new wt)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,l,c,g,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new W,materialIndex:0};Oi.getNormal(La,Da,Na,p.normal),h.face=p,h.barycoord=g}return h}var Ds=class extends vn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=nn,h=nn,g,p){super(null,a,o,l,c,h,r,s,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends An{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new Fe,Ih=new Fe,Ba=[],Ph=new In,Ad=new Fe,_s=new Se,vs=new Bi,Ke=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ad)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Ph.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),vs.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Dr),Ih.multiplyMatrices(n,Dr),_s.matrixWorld=Ih,_s.raycast(t,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=s,l.object=this,e.push(l)}Ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(r*this.count),r,this.count,Fo,Gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sr=new Bi,Rd=new wt(.5,.5),za=new W,zi=class{constructor(t=new gn,e=new gn,n=new gn,r=new gn,s=new gn,a=new gn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],g=s[5],p=s[6],f=s[7],d=s[8],M=s[9],m=s[10],u=s[11],b=s[12],v=s[13],_=s[14],y=s[15];if(r[0].setComponents(c-a,f-h,u-d,y-b).normalize(),r[1].setComponents(c+a,f+h,u+d,y+b).normalize(),r[2].setComponents(c+o,f+g,u+M,y+v).normalize(),r[3].setComponents(c-o,f-g,u-M,y-v).normalize(),n)r[4].setComponents(l,p,m,_).normalize(),r[5].setComponents(c-l,f-p,u-m,y-_).normalize();else if(r[4].setComponents(c-l,f-p,u-m,y-_).normalize(),e===Bn)r[5].setComponents(c+l,f+p,u+m,y+_).normalize();else if(e===kr)r[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=Rd.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(za.x=r.normal.x>0?t.max.x:t.min.x,za.y=r.normal.y>0?t.max.y:t.min.y,za.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new Fe,ao=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Lh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new zi),n[r].setFromProjectionMatrix(Lh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new zi),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends vn{constructor(t=[],e=dr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Us=class extends vn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends vn{constructor(t,e,n=Kn,r,s,a,o=nn,l=nn,c,h=xi,g=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fs=class extends Si{constructor(t,e=Kn,n=dr,r,s,a=nn,o=nn,l,c=xi){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Os=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends ze{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],g=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,r,a,2),d("x","z","y",1,-1,t,n,-e,r,a,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(g,2));function d(M,m,u,b,v,_,y,E,x,S,N){let w=_/x,A=y/S,I=_/2,L=y/2,R=E/2,O=x+1,D=S+1,T=0,F=0,z=new W;for(let V=0;V<D;V++){let G=V*A-L;for(let $=0;$<O;$++){let dt=$*w-I;z[M]=dt*b,z[m]=G*v,z[u]=R,c.push(z.x,z.y,z.z),z[M]=0,z[m]=0,z[u]=E>0?1:-1,h.push(z.x,z.y,z.z),g.push($/x),g.push(1-V/S),T+=1}}for(let V=0;V<S;V++)for(let G=0;G<x;G++){let $=p+G+O*V,dt=p+G+O*(V+1),X=p+(G+1)+O*(V+1),rt=p+(G+1)+O*V;l.push($,dt,rt),l.push(dt,X,rt),F+=6}o.addGroup(f,F,N),f+=F,p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bi=class i extends ze{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],g=[],p=[],f=[],d=0,M=[],m=n/2,u=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(p,3)),this.setAttribute("uv",new le(f,2));function b(){let _=new W,y=new W,E=0,x=(e-t)/n;for(let S=0;S<=s;S++){let N=[],w=S/s,A=w*(e-t)+t;for(let I=0;I<=r;I++){let L=I/r,R=L*l+o,O=Math.sin(R),D=Math.cos(R);y.x=A*O,y.y=-w*n+m,y.z=A*D,g.push(y.x,y.y,y.z),_.set(O,x,D).normalize(),p.push(_.x,_.y,_.z),f.push(L,1-w),N.push(d++)}M.push(N)}for(let S=0;S<r;S++)for(let N=0;N<s;N++){let w=M[N][S],A=M[N+1][S],I=M[N+1][S+1],L=M[N][S+1];(t>0||N!==0)&&(h.push(w,A,L),E+=3),(e>0||N!==s-1)&&(h.push(A,I,L),E+=3)}c.addGroup(u,E,0),u+=E}function v(_){let y=d,E=new wt,x=new W,S=0,N=_===!0?t:e,w=_===!0?1:-1;for(let I=1;I<=r;I++)g.push(0,m*w,0),p.push(0,w,0),f.push(.5,.5),d++;let A=d;for(let I=0;I<=r;I++){let R=I/r*l+o,O=Math.cos(R),D=Math.sin(R);x.x=N*D,x.y=m*w,x.z=N*O,g.push(x.x,x.y,x.z),p.push(0,w,0),E.x=O*.5+.5,E.y=D*.5*w+.5,f.push(E.x,E.y),d++}for(let I=0;I<r;I++){let L=y+I,R=A+I;_===!0?h.push(R,R+1,L):h.push(R+1,R,L),S+=3}c.addGroup(u,S,_===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ki=class i extends bi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class i extends ze{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new W,_=new W,y=new W;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],_),f(e[E+2],y),l(v,_,y,b)}function l(b,v,_,y){let E=y+1,x=[];for(let S=0;S<=E;S++){x[S]=[];let N=b.clone().lerp(_,S/E),w=v.clone().lerp(_,S/E),A=E-S;for(let I=0;I<=A;I++)I===0&&S===E?x[S][I]=N:x[S][I]=N.clone().lerp(w,I/A)}for(let S=0;S<E;S++)for(let N=0;N<2*(E-S)-1;N++){let w=Math.floor(N/2);N%2===0?(p(x[S][w+1]),p(x[S+1][w]),p(x[S][w])):(p(x[S][w+1]),p(x[S+1][w+1]),p(x[S+1][w]))}}function c(b){let v=new W;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(b),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){let b=new W;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let _=m(b)/2/Math.PI+.5,y=u(b)/Math.PI+.5;a.push(_,1-y)}d(),g()}function g(){for(let b=0;b<a.length;b+=6){let v=a[b+0],_=a[b+2],y=a[b+4],E=Math.max(v,_,y),x=Math.min(v,_,y);E>.9&&x<.1&&(v<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),y<.2&&(a[b+4]+=1))}}function p(b){s.push(b.x,b.y,b.z)}function f(b,v){let _=b*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function d(){let b=new W,v=new W,_=new W,y=new W,E=new wt,x=new wt,S=new wt;for(let N=0,w=0;N<s.length;N+=9,w+=6){b.set(s[N+0],s[N+1],s[N+2]),v.set(s[N+3],s[N+4],s[N+5]),_.set(s[N+6],s[N+7],s[N+8]),E.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),y.copy(b).add(v).add(_).divideScalar(3);let A=m(y);M(E,w+0,b,A),M(x,w+2,v,A),M(S,w+4,_,A)}}function M(b,v,_,y){y<0&&b.x===1&&(a[v]=b.x-1),_.x===0&&_.z===0&&(a[v]=y/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function u(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],p=n[r+1]-h,f=(a-h)/p;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new wt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,r=[],s=[],a=[],o=new W,l=new Fe;for(let f=0;f<=t;f++){let d=f/t;r[f]=this.getTangentAt(d,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),g=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(be(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(be(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],f*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends Pn{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*g+this.aX,c=p*g+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends Zr{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,g){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+g)+(l-o)/g;p*=h,f*=h,r(a,o,p,f)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Dh=new W,Nh=new W,$l=new Gc,jl=new Gc,Ql=new Gc,co=class extends Pn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new W){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Nh.subVectors(r[0],r[1]).add(r[0]),c=Nh);let g=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Dh.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Dh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(g),f),M=Math.pow(g.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);M<1e-4&&(M=1),d<1e-4&&(d=M),m<1e-4&&(m=M),$l.initNonuniformCatmullRom(c.x,g.x,p.x,h.x,d,M,m),jl.initNonuniformCatmullRom(c.y,g.y,p.y,h.y,d,M,m),Ql.initNonuniformCatmullRom(c.z,g.z,p.z,h.z,d,M,m)}else this.curveType==="catmullrom"&&($l.initCatmullRom(c.x,g.x,p.x,h.x,this.tension),jl.initCatmullRom(c.y,g.y,p.y,h.y,this.tension),Ql.initCatmullRom(c.z,g.z,p.z,h.z,this.tension));return n.set($l.calc(l),jl.calc(l),Ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uh(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Cd(i,t){let e=1-i;return e*e*t}function Id(i,t){return 2*(1-i)*i*t}function Pd(i,t){return i*i*t}function bs(i,t,e,n){return Cd(i,t)+Id(i,e)+Pd(i,n)}function Ld(i,t){let e=1-i;return e*e*e*t}function Dd(i,t){let e=1-i;return 3*e*e*i*t}function Nd(i,t){return 3*(1-i)*i*i*t}function Ud(i,t){return i*i*i*t}function Es(i,t,e,n,r){return Ld(i,t)+Dd(i,e)+Nd(i,n)+Ud(i,r)}var Bs=class extends Pn{constructor(t=new wt,e=new wt,n=new wt,r=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new wt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,r.x,s.x,a.x,o.x),Es(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Pn{constructor(t=new W,e=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,r.x,s.x,a.x,o.x),Es(t,r.y,s.y,a.y,o.y),Es(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zs=class extends Pn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Pn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ks=class extends Pn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,r.x,s.x,a.x),bs(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Pn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(t,r.x,s.x,a.x),bs(t,r.y,s.y,a.y),bs(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gs=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],g=r[a>r.length-3?r.length-1:a+2];return n.set(Uh(o,l.x,c.x,h.x,g.x),Uh(o,l.y,c.y,h.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new wt().fromArray(r))}return this}},sc=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:co,CubicBezierCurve:Bs,CubicBezierCurve3:ho,EllipseCurve:Zr,LineCurve:zs,LineCurve3:uo,QuadraticBezierCurve:ks,QuadraticBezierCurve3:fo,SplineCurve:Gs}),po=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new sc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ei=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zs(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ks(this.currentPoint.clone(),new wt(t,e),new wt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Bs(this.currentPoint.clone(),new wt(t,e),new wt(n,r),new wt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new Zr(t,e,n,r,s,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class extends Ei{constructor(t){super(t),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ei().fromJSON(r))}return this}};function Fd(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Nu(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Gd(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,g=l;for(let p=e;p<r;p+=e){let f=i[p],d=i[p+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>g&&(g=d)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return Vs(s,a,e,o,l,c,0),a}function Nu(i,t,e,n,r){let s;if(r===jd(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=Fh(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Fh(a/n|0,i[a],i[a+1],s);return s&&Jr(s,s.next)&&(Ws(s),s=s.next),s}function lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||We(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Yd(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Bd(i,n,r,s):Od(i)){t.push(l.i,i.i,c.i),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zd(lr(i),t),Vs(i,t,e,n,r,s,2)):a===2&&kd(i,t,e,n,r,s):Vs(lr(i),t,e,n,r,s,1);break}}}function Od(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),g=Math.min(o,l,c),p=Math.max(r,s,a),f=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=g&&d.y<=f&&xs(r,o,s,l,a,c,d.x,d.y)&&We(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Bd(i,t,e,n){let r=i.prev,s=i,a=i.next;if(We(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,g=s.y,p=a.y,f=Math.min(o,l,c),d=Math.min(h,g,p),M=Math.max(o,l,c),m=Math.max(h,g,p),u=ac(f,d,t,e,n),b=ac(M,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=u&&_&&_.z<=b;){if(v.x>=f&&v.x<=M&&v.y>=d&&v.y<=m&&v!==r&&v!==a&&xs(o,h,l,g,c,p,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=M&&_.y>=d&&_.y<=m&&_!==r&&_!==a&&xs(o,h,l,g,c,p,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=u;){if(v.x>=f&&v.x<=M&&v.y>=d&&v.y<=m&&v!==r&&v!==a&&xs(o,h,l,g,c,p,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=M&&_.y>=d&&_.y<=m&&_!==r&&_!==a&&xs(o,h,l,g,c,p,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Jr(n,r)&&Fu(n,e,e.next,r)&&Hs(n,r)&&Hs(r,n)&&(t.push(n.i,e.i,r.i),Ws(e),Ws(e.next),e=i=r),e=e.next}while(e!==i);return lr(e)}function kd(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qd(a,o)){let l=Ou(a,o);a=lr(a,a.next),l=lr(l,l.next),Vs(a,t,e,n,r,s,0),Vs(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Gd(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=Nu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Jd(c))}r.sort(Vd);for(let s=0;s<r.length;s++)e=Hd(r[s],e);return e}function Vd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Hd(i,t){let e=Wd(i,t);if(!e)return t;let n=Ou(e,i);return lr(n,n.next),lr(e,e.next)}function Wd(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Jr(i,e))return e;do{if(Jr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>s&&(s=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Uu(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let g=Math.abs(r-e.y)/(n-e.x);Hs(e,i)&&(g<h||g===h&&(e.x>a.x||e.x===a.x&&Xd(a,e)))&&(a=e,h=g)}e=e.next}while(e!==o);return a}function Xd(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Yd(i,t,e,n){let r=i;do r.z===0&&(r.z=ac(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Zd(r)}function Zd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function ac(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uu(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function xs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&Uu(i,t,e,n,r,s,a,o)}function qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kd(i,t)&&(Hs(i,t)&&Hs(t,i)&&$d(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Jr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function Fu(i,t,e,n){let r=Ga(We(i,t,e)),s=Ga(We(i,t,n)),a=Ga(We(e,n,i)),o=Ga(We(e,n,t));return!!(r!==s&&a!==o||r===0&&ka(i,e,t)||s===0&&ka(i,n,t)||a===0&&ka(e,i,n)||o===0&&ka(e,t,n))}function ka(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function Kd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function $d(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ou(i,t){let e=oc(i.i,i.x,i.y),n=oc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Fh(i,t,e,n){let r=oc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jd(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var lc=class{static triangulate(t,e,n=2){return Fd(t,e,n)}},ni=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Oh(t),Bh(n,t);let a=t.length;e.forEach(Oh);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Bh(n,e[l]);let o=lc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Oh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xs=class i extends ze{constructor(t=new zn([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(r,3)),this.setAttribute("uv",new le(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Qd,v,_=!1,y,E,x,S;if(u){v=u.getSpacedPoints(h),_=!0,p=!1;let ft=u.isCatmullRomCurve3?u.closed:!1;y=u.computeFrenetFrames(h,ft),E=new W,x=new W,S=new W}p||(m=0,f=0,d=0,M=0);let N=o.extractPoints(c),w=N.shape,A=N.holes;if(!ni.isClockWise(w)){w=w.reverse();for(let ft=0,Tt=A.length;ft<Tt;ft++){let bt=A[ft];ni.isClockWise(bt)&&(A[ft]=bt.reverse())}}function L(ft){let bt=10000000000000001e-36,Rt=ft[0];for(let Mt=1;Mt<=ft.length;Mt++){let Ht=Mt%ft.length,Wt=ft[Ht],de=Wt.x-Rt.x,ve=Wt.y-Rt.y,ae=de*de+ve*ve,Y=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Re=bt*Y*Y;if(ae<=Re){ft.splice(Ht,1),Mt--;continue}Rt=Wt}}L(w),A.forEach(L);let R=A.length,O=w;for(let ft=0;ft<R;ft++){let Tt=A[ft];w=w.concat(Tt)}function D(ft,Tt,bt){return Tt||he("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Tt,bt)}let T=w.length;function F(ft,Tt,bt){let Rt,Mt,Ht,Wt=ft.x-Tt.x,de=ft.y-Tt.y,ve=bt.x-ft.x,ae=bt.y-ft.y,Y=Wt*Wt+de*de,Re=Wt*ae-de*ve;if(Math.abs(Re)>Number.EPSILON){let kt=Math.sqrt(Y),ge=Math.sqrt(ve*ve+ae*ae),Pt=Tt.x-de/kt,Oe=Tt.y+Wt/kt,ie=bt.x-ae/ge,ce=bt.y+ve/ge,B=((ie-Pt)*ae-(ce-Oe)*ve)/(Wt*ae-de*ve);Rt=Pt+Wt*B-ft.x,Mt=Oe+de*B-ft.y;let C=Rt*Rt+Mt*Mt;if(C<=2)return new wt(Rt,Mt);Ht=Math.sqrt(C/2)}else{let kt=!1;Wt>Number.EPSILON?ve>Number.EPSILON&&(kt=!0):Wt<-Number.EPSILON?ve<-Number.EPSILON&&(kt=!0):Math.sign(de)===Math.sign(ae)&&(kt=!0),kt?(Rt=-de,Mt=Wt,Ht=Math.sqrt(Y)):(Rt=Wt,Mt=de,Ht=Math.sqrt(Y/2))}return new wt(Rt/Ht,Mt/Ht)}let z=[];for(let ft=0,Tt=O.length,bt=Tt-1,Rt=ft+1;ft<Tt;ft++,bt++,Rt++)bt===Tt&&(bt=0),Rt===Tt&&(Rt=0),z[ft]=F(O[ft],O[bt],O[Rt]);let V=[],G,$=z.concat();for(let ft=0,Tt=R;ft<Tt;ft++){let bt=A[ft];G=[];for(let Rt=0,Mt=bt.length,Ht=Mt-1,Wt=Rt+1;Rt<Mt;Rt++,Ht++,Wt++)Ht===Mt&&(Ht=0),Wt===Mt&&(Wt=0),G[Rt]=F(bt[Rt],bt[Ht],bt[Wt]);V.push(G),$=$.concat(G)}let dt;if(m===0)dt=ni.triangulateShape(O,A);else{let ft=[],Tt=[];for(let bt=0;bt<m;bt++){let Rt=bt/m,Mt=f*Math.cos(Rt*Math.PI/2),Ht=d*Math.sin(Rt*Math.PI/2)+M;for(let Wt=0,de=O.length;Wt<de;Wt++){let ve=D(O[Wt],z[Wt],Ht);vt(ve.x,ve.y,-Mt),Rt===0&&ft.push(ve)}for(let Wt=0,de=R;Wt<de;Wt++){let ve=A[Wt];G=V[Wt];let ae=[];for(let Y=0,Re=ve.length;Y<Re;Y++){let kt=D(ve[Y],G[Y],Ht);vt(kt.x,kt.y,-Mt),Rt===0&&ae.push(kt)}Rt===0&&Tt.push(ae)}}dt=ni.triangulateShape(ft,Tt)}let X=dt.length,rt=d+M;for(let ft=0;ft<T;ft++){let Tt=p?D(w[ft],$[ft],rt):w[ft];_?(x.copy(y.normals[0]).multiplyScalar(Tt.x),E.copy(y.binormals[0]).multiplyScalar(Tt.y),S.copy(v[0]).add(x).add(E),vt(S.x,S.y,S.z)):vt(Tt.x,Tt.y,0)}for(let ft=1;ft<=h;ft++)for(let Tt=0;Tt<T;Tt++){let bt=p?D(w[Tt],$[Tt],rt):w[Tt];_?(x.copy(y.normals[ft]).multiplyScalar(bt.x),E.copy(y.binormals[ft]).multiplyScalar(bt.y),S.copy(v[ft]).add(x).add(E),vt(S.x,S.y,S.z)):vt(bt.x,bt.y,g/h*ft)}for(let ft=m-1;ft>=0;ft--){let Tt=ft/m,bt=f*Math.cos(Tt*Math.PI/2),Rt=d*Math.sin(Tt*Math.PI/2)+M;for(let Mt=0,Ht=O.length;Mt<Ht;Mt++){let Wt=D(O[Mt],z[Mt],Rt);vt(Wt.x,Wt.y,g+bt)}for(let Mt=0,Ht=A.length;Mt<Ht;Mt++){let Wt=A[Mt];G=V[Mt];for(let de=0,ve=Wt.length;de<ve;de++){let ae=D(Wt[de],G[de],Rt);_?vt(ae.x,ae.y+v[h-1].y,v[h-1].x+bt):vt(ae.x,ae.y,g+bt)}}}st(),Q();function st(){let ft=r.length/3;if(p){let Tt=0,bt=T*Tt;for(let Rt=0;Rt<X;Rt++){let Mt=dt[Rt];$t(Mt[2]+bt,Mt[1]+bt,Mt[0]+bt)}Tt=h+m*2,bt=T*Tt;for(let Rt=0;Rt<X;Rt++){let Mt=dt[Rt];$t(Mt[0]+bt,Mt[1]+bt,Mt[2]+bt)}}else{for(let Tt=0;Tt<X;Tt++){let bt=dt[Tt];$t(bt[2],bt[1],bt[0])}for(let Tt=0;Tt<X;Tt++){let bt=dt[Tt];$t(bt[0]+T*h,bt[1]+T*h,bt[2]+T*h)}}n.addGroup(ft,r.length/3-ft,0)}function Q(){let ft=r.length/3,Tt=0;K(O,Tt),Tt+=O.length;for(let bt=0,Rt=A.length;bt<Rt;bt++){let Mt=A[bt];K(Mt,Tt),Tt+=Mt.length}n.addGroup(ft,r.length/3-ft,1)}function K(ft,Tt){let bt=ft.length;for(;--bt>=0;){let Rt=bt,Mt=bt-1;Mt<0&&(Mt=ft.length-1);for(let Ht=0,Wt=h+m*2;Ht<Wt;Ht++){let de=T*Ht,ve=T*(Ht+1),ae=Tt+Rt+de,Y=Tt+Mt+de,Re=Tt+Mt+ve,kt=Tt+Rt+ve;It(ae,Y,Re,kt)}}}function vt(ft,Tt,bt){l.push(ft),l.push(Tt),l.push(bt)}function $t(ft,Tt,bt){Xt(ft),Xt(Tt),Xt(bt);let Rt=r.length/3,Mt=b.generateTopUV(n,r,Rt-3,Rt-2,Rt-1);te(Mt[0]),te(Mt[1]),te(Mt[2])}function It(ft,Tt,bt,Rt){Xt(ft),Xt(Tt),Xt(Rt),Xt(Tt),Xt(bt),Xt(Rt);let Mt=r.length/3,Ht=b.generateSideWallUV(n,r,Mt-6,Mt-3,Mt-2,Mt-1);te(Ht[0]),te(Ht[1]),te(Ht[3]),te(Ht[1]),te(Ht[2]),te(Ht[3])}function Xt(ft){r.push(l[ft*3+0]),r.push(l[ft*3+1]),r.push(l[ft*3+2])}function te(ft){s.push(ft.x),s.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new sc[r.type]().fromJSON(r)),new i(n,t.options)}},Qd={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new wt(s,a),new wt(o,l),new wt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],g=t[n*3+2],p=t[r*3],f=t[r*3+1],d=t[r*3+2],M=t[s*3],m=t[s*3+1],u=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-g),new wt(p,1-d),new wt(M,1-u)]:[new wt(o,1-l),new wt(h,1-g),new wt(f,1-d),new wt(m,1-u)]}};function tp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ys=class i extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xn=class i extends ze{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,g=t/o,p=e/l,f=[],d=[],M=[],m=[];for(let u=0;u<h;u++){let b=u*p-a;for(let v=0;v<c;v++){let _=v*g-s;d.push(_,-b,0),M.push(0,0,1),m.push(v/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<o;b++){let v=b+c*u,_=b+c*(u+1),y=b+1+c*(u+1),E=b+1+c*u;f.push(v,_,E),f.push(_,y,E)}this.setIndex(f),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(M,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gi=class i extends ze{constructor(t=new zn([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(s,3)),this.setAttribute("uv",new le(a,2));function c(h){let g=r.length/3,p=h.extractPoints(e),f=p.shape,d=p.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,u=d.length;m<u;m++){let b=d[m];ni.isClockWise(b)===!0&&(d[m]=b.reverse())}let M=ni.triangulateShape(f,d);for(let m=0,u=d.length;m<u;m++){let b=d[m];f=f.concat(b)}for(let m=0,u=f.length;m<u;m++){let b=f[m];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let m=0,u=M.length;m<u;m++){let b=M[m],v=b[0]+g,_=b[1]+g,y=b[2]+g;n.push(v,_,y),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ep(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(zh(r))r.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(zh(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let r in n)t[r]=n[r]}return t}function zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Bu={clone:gr,merge:pn},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(r.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new He().fromArray(r.value);break;case"m3":this.uniforms[n].value=new me().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zs=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_o=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vo=class extends Hi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:s=t,o=2*e-n;break;case rc:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case rc:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(r-e),M=d*d,m=M*d,u=-p*m+2*p*M-p*d,b=(1+p)*m+(-1.5-2*p)*M+(-.5+p)*d+1,v=(-1-f)*m+(1.5+f)*M+.5*d,_=f*m-f*M;for(let y=0;y!==o;++y)s[y]=u*a[h+y]+b*a[c+y]+v*a[l+y]+_*a[g+y];return s}},xo=class extends Hi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),g=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*g+a[l+p]*h;return s}},yo=class extends Hi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Hi{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let d=(n-e)/(r-e),M=1-d;for(let m=0;m!==o;++m)s[m]=a[c+m]*M+a[l+m]*d;return s}let p=o*2,f=t-1;for(let d=0;d!==o;++d){let M=a[c+d],m=a[l+d],u=f*p+d*2,b=g[u],v=g[u+1],_=t*p+d*2,y=h[_],E=h[_+1],x=ap(n,e,b,y,r);s[d]=zu(x,M,v,E,m)}return s}};function zu(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function sp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function ap(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=zu(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=sp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ln=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Va(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Va(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Va(this.settings)&&(Gh(this.settings.inTangents,t),Gh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){he("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Jf(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Xa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let g=o*n,p=g-n,f=g+n;for(let d=0;d!==n;++d){let M=e[g+d];if(M!==e[p+d]||M!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[g+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Va(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=eo;var Wi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=ws;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};So.prototype.ValueTypeName="color";var bo=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};bo.prototype.ValueTypeName="number";var Eo=class extends Hi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Js=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=ws;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Ln{constructor(t,e,n,r){super(t,e,n,r)}};wo.prototype.ValueTypeName="vector";var To=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,p=c.length;g<p;g+=2){let f=c[g],d=c[g+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new To,Ao=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qs=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tc=new Fe,Vh=new W,Hh=new W,Ks=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new W,Wa=new Rn,ei=new W,$s=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Wa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ha,Wa,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new W,Wh=new wt,Xh=new wt,dn=class extends $s{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cc=class extends Ks{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends qr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends $s{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hc=class extends Ks{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,Fr=1,Kr=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let s=new dn(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let a=new dn(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let o=new dn(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let l=new dn(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ro=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",op=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",lp="[^"+Hc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),dp=new RegExp("^"+cp+hp+up+fp+"$"),pp=["material","materials","bones","map"],uc=class{constructor(t,e,n){let r=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);pp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=uc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Yh=new Fe,cr=class{constructor(t,e,n=0,r=1/0){this.ray=new Mi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):he("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(Zh),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)fc(t[r],this,n,e);return n.sort(Zh),n}};function Zh(i,t){return i.distance-t.distance}function fc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)fc(s[a],t,e,!0)}}var $r=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var ea=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Xc(i,t,e,n){let r=mp(n);switch(e){case Pc:return i*t;case Fo:return i*t/r.components*r.byteLength;case Oo:return i*t/r.components*r.byteLength;case Zi:return i*t*2/r.components*r.byteLength;case Bo:return i*t*2/r.components*r.byteLength;case Lc:return i*t*3/r.components*r.byteLength;case jn:return i*t*4/r.components*r.byteLength;case zo:return i*t*4/r.components*r.byteLength;case ra:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Ho:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case la:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ca:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(i){switch(i){case yn:case Ac:return{byteLength:1,components:1};case es:case Rc:case $n:return{byteLength:2,components:1};case No:case Uo:return{byteLength:2,components:4};case Kn:case Do:case Gn:return{byteLength:4,components:1};case Cc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cf(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Sp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,g=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let h=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,h);else{g.sort((f,d)=>f.start-d.start);let p=0;for(let f=1;f<g.length;f++){let d=g[p],M=g[f];M.start<=d.start+d.count+1?d.count=Math.max(d.count,M.start+M.count-d.start):(++p,g[p]=M)}g.length=p+1;for(let f=0,d=g.length;f<d;f++){let M=g[f];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,X0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,q0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:bp,alphahash_pars_fragment:Ep,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:Xp,common:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:qp,emissivemap_fragment:Kp,emissivemap_pars_fragment:$p,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:rm,fog_vertex:sm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:bm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:km,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Hm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:qm,opaque_fragment:Km,packing:$m,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:t0,dithering_pars_fragment:e0,roughnessmap_fragment:n0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:s0,shadowmap_vertex:a0,shadowmask_pars_fragment:o0,skinbase_vertex:l0,skinning_pars_vertex:c0,skinning_vertex:h0,skinnormal_vertex:u0,specularmap_fragment:f0,specularmap_pars_fragment:d0,tonemapping_fragment:p0,tonemapping_pars_fragment:m0,transmission_fragment:g0,transmission_pars_fragment:_0,uv_pars_fragment:v0,uv_pars_vertex:x0,uv_vertex:y0,worldpos_vertex:M0,background_vert:S0,background_frag:b0,backgroundCube_vert:E0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:A0,depth_vert:R0,depth_frag:C0,distance_vert:I0,distance_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:N0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:k0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:W0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:q0,points_vert:K0,points_frag:$0,shadow_vert:j0,shadow_frag:Q0,sprite_vert:tg,sprite_frag:eg},Vt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},oi={basic:{uniforms:pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:pn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:pn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:pn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:pn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:pn([Vt.points,Vt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:pn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:pn([Vt.common,Vt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:pn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:pn([Vt.sprite,Vt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:pn([Vt.common,Vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:pn([Vt.lights,Vt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var gl={r:0,b:0,g:0},ng=new Fe,hf=new me;hf.set(-1,0,0,0,1,0,0,0,1);function ig(i,t,e,n,r,s){let a=new ee(0),o=r===!0?0:1,l,c,h=null,g=0,p=null;function f(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let _=b.backgroundBlurriness>0;v=t.get(v,_)}return v}function d(b){let v=!1,_=f(b);_===null?m(a,o):_&&_.isColor&&(m(_,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,v){let _=f(v);_&&_.isCubeTexture?(c===void 0&&(c=new Se(new rn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:gr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hf),c.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Ne,(h!==_||g!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,g=_.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new xn(2,2),new ri({name:"BackgroundMaterial",uniforms:gr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(_.colorSpace)!==Ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||g!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,g=_.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,v){b.getRGB(gl,Vc(i)),e.buffers.color.setClear(gl.r,gl.g,gl.b,v,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:d,addToRenderList:M,dispose:u}}function rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(A,I,L,R,O){let D=!1,T=g(A,R,L,I);s!==T&&(s=T,c(s.object)),D=f(A,R,L,O),D&&d(A,R,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(A,I,L,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function g(A,I,L,R){let O=R.wireframe===!0,D=n[I.id];D===void 0&&(D={},n[I.id]=D);let T=A.isInstancedMesh===!0?A.id:0,F=D[T];F===void 0&&(F={},D[T]=F);let z=F[L.id];z===void 0&&(z={},F[L.id]=z);let V=z[O];return V===void 0&&(V=p(l()),z[O]=V),V}function p(A){let I=[],L=[],R=[];for(let O=0;O<e;O++)I[O]=0,L[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:R,object:A,attributes:{},index:null}}function f(A,I,L,R){let O=s.attributes,D=I.attributes,T=0,F=L.getAttributes();for(let z in F)if(F[z].location>=0){let G=O[z],$=D[z];if($===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&($=A.instanceColor)),G===void 0||G.attribute!==$||$&&G.data!==$.data)return!0;T++}return s.attributesNum!==T||s.index!==R}function d(A,I,L,R){let O={},D=I.attributes,T=0,F=L.getAttributes();for(let z in F)if(F[z].location>=0){let G=D[z];G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));let $={};$.attribute=G,G&&G.data&&($.data=G.data),O[z]=$,T++}s.attributes=O,s.attributesNum=T,s.index=R}function M(){let A=s.newAttributes;for(let I=0,L=A.length;I<L;I++)A[I]=0}function m(A){u(A,0)}function u(A,I){let L=s.newAttributes,R=s.enabledAttributes,O=s.attributeDivisors;L[A]=1,R[A]===0&&(i.enableVertexAttribArray(A),R[A]=1),O[A]!==I&&(i.vertexAttribDivisor(A,I),O[A]=I)}function b(){let A=s.newAttributes,I=s.enabledAttributes;for(let L=0,R=I.length;L<R;L++)I[L]!==A[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function v(A,I,L,R,O,D,T){T===!0?i.vertexAttribIPointer(A,I,L,O,D):i.vertexAttribPointer(A,I,L,R,O,D)}function _(A,I,L,R){M();let O=R.attributes,D=L.getAttributes(),T=I.defaultAttributeValues;for(let F in D){let z=D[F];if(z.location>=0){let V=O[F];if(V===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let G=V.normalized,$=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let X=dt.buffer,rt=dt.type,st=dt.bytesPerElement,Q=rt===i.INT||rt===i.UNSIGNED_INT||V.gpuType===Do;if(V.isInterleavedBufferAttribute){let K=V.data,vt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,$t=V.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let It=0;It<z.locationSize;It++)u(z.location+It,K.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let It=0;It<z.locationSize;It++)m(z.location+It);i.bindBuffer(i.ARRAY_BUFFER,X);for(let It=0;It<z.locationSize;It++)v(z.location+It,$/z.locationSize,rt,G,vt*st,($t+$/z.locationSize*It)*st,Q)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)u(z.location+K,V.meshPerAttribute);A.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,X);for(let K=0;K<z.locationSize;K++)v(z.location+K,$/z.locationSize,rt,G,$*st,$/z.locationSize*K*st,Q)}}else if(T!==void 0){let G=T[F];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(z.location,G);break;case 3:i.vertexAttrib3fv(z.location,G);break;case 4:i.vertexAttrib4fv(z.location,G);break;default:i.vertexAttrib1fv(z.location,G)}}}}b()}function y(){N();for(let A in n){let I=n[A];for(let L in I){let R=I[L];for(let O in R){let D=R[O];for(let T in D)h(D[T].object),delete D[T];delete R[O]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let L in I){let R=I[L];for(let O in R){let D=R[O];for(let T in D)h(D[T].object),delete D[T];delete R[O]}}delete n[A.id]}function x(A){for(let I in n){let L=n[I];for(let R in L){let O=L[R];if(O[A.id]===void 0)continue;let D=O[A.id];for(let T in D)h(D[T].object),delete D[T];delete O[A.id]}}}function S(A){for(let I in n){let L=n[I],R=A.isInstancedMesh===!0?A.id:0,O=L[R];if(O!==void 0){for(let D in O){let T=O[D];for(let F in T)h(T[F].object),delete T[F];delete O[D]}delete L[R],Object.keys(L).length===0&&delete n[I]}}}function N(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function sg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ag(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Gn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:y,samples:E}}function og(i){let t=this,e=null,n=0,r=!1,s=!1,a=new gn,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let f=g.length!==0||p||n!==0||r;return r=p,n=g.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,p){e=h(g,p,0)},this.setState=function(g,p,f){let d=g.clippingPlanes,M=g.clipIntersection,m=g.clipShadows,u=i.get(g);if(!r||d===null||d.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,v=b*4,_=u.clippingState||null;l.value=_,_=h(d,p,v,f);for(let y=0;y!==v;++y)_[y]=e[y];u.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,p,f,d){let M=g!==null?g.length:0,m=null;if(M!==0){if(m=l.value,d!==!0||m===null){let u=f+M*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,_=f;v!==M;++v,_+=4)a.copy(g[v]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var da=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ns(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ur});s.uniforms.tEquirect.value=e;let a=new Se(r,s),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=_n),new Kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Gu=256,lg=3,cg=20,uf=256,ff=16,hg=3,ug=new W,fg=new ee,is=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Se(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=ug}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(fg));let m=new Kr(n,r,h);return m.position.copy(o),m.update(l,t),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gu,zc(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ts?this._setSize(t.image.length===0?Gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vu(t,!1,!1),n=Math.log2(t)-lg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=pg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hg)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(uf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Vu(i,t,e){return new da(i,{minFilter:wi,generateMipmaps:t,type:$n,colorSpace:Ts,depthBuffer:e})}function pa(i,t,e){return new ri({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:ln,blending:ur,depthTest:!1,depthWrite:!1})}function dg(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function pg(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function mg(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function Hu(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,f=!1){return p==null?null:f?a(p):s(p)}function s(p){if(p&&p.isTexture){let f=p.mapping;if(f===Io||f===Po)if(t.has(p)){let d=t.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let M=new da(d.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",c),o(M.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Io||f===Po,M=f===dr||f===ts;if(d||M){let m=e.get(p),u=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==u)return n===null&&(n=new is(i)),m=d?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let b=p.image;return d&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new is(i)),m=d?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,f){return f===Io?p.mapping=dr:f===Po&&(p.mapping=ts),p}function l(p){let f=0,d=6;for(let M=0;M<d;M++)p[M]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ys("WebGLRenderer: "+n+" extension not supported."),r}}}function vg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let M=s.get(d);M&&(t.remove(M),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(d){let M=d.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function g(d){let M=d.index,m=d.attributes.position,u=0;if(m===void 0)return;let b=M!==null?M.array.length:m.array.length/3-1,v=m.count>=65535?Ls:Ps,_=new v(Math.ceil(b/3)*6,1),y=_.array;if(M!==null){let x=M.array;u=M.version;for(let S=0,N=0;S<b;S+=3){let w=x[S+0],A=x[S+1],I=x[S+2];y[N++]=w,y[N++]=A,y[N++]=A,y[N++]=I,y[N++]=I,y[N++]=w}}else{u=m.version;for(let x=0,S=0;x<b;x+=3){let N=x+0,w=x+1,A=x+2;y[S++]=N,y[S++]=w,y[S++]=w,y[S++]=A,y[S++]=A,y[S++]=N}}_.version=u;let E=s.get(d);E&&t.remove(E),s.set(d,_)}function p(d){let M=s.get(d);if(M){let m=d.index;m!==null&&M.version<m.version&&g(d)}else g(d);return s.get(d)}function f(){for(let d in r){let M=r[d].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function xg(i,t,e){let n;function r(g){n=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,s,g*a),e.update(p,n,1)}function c(g,p,f){f!==0&&(i.drawElementsInstanced(n,p,s,g*a,f),e.update(p,n,f))}function h(g,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,g,0,f);let M=0;for(let m=0;m<f;m++)M+=p[m];e.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:he("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Mg(i,t,e){let n=new WeakMap,r=new He;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==g){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),d===!0&&(v=2),M===!0&&(v=3);let _=o.attributes.position.count*v,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*y*4*g),x=new Cs(E,_,y,g);x.type=Gn,x.needsUpdate=!0;let S=v*4;for(let w=0;w<g;w++){let A=m[w],I=u[w],L=b[w],R=_*y*4*w;for(let O=0;O<A.count;O++){let D=O*S;f===!0&&(r.fromBufferAttribute(A,O),E[R+D+0]=r.x,E[R+D+1]=r.y,E[R+D+2]=r.z,E[R+D+3]=0),d===!0&&(r.fromBufferAttribute(I,O),E[R+D+4]=r.x,E[R+D+5]=r.y,E[R+D+6]=r.z,E[R+D+7]=0),M===!0&&(r.fromBufferAttribute(L,O),E[R+D+8]=r.x,E[R+D+9]=r.y,E[R+D+10]=r.z,E[R+D+11]=L.itemSize===4?r.w:1)}}p={count:g,texture:x,size:new wt(_,y)},n.set(o,p),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let d=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Sg(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,g=c.geometry,p=t.get(c,g);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return p}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var bg={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[na]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function Eg(i,t,e,n,r,s){let a=new Cn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let g=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Se(h,g),f=new Qs(-1,1,1,-1,0,1),d=null,M=null,m=!1,u,b=null,v=[],_=!1;this.setSize=function(y,E){a.setSize(y,E),o!==null&&o.setSize(y,E),l!==null&&l.setSize(y,E);for(let x=0;x<v.length;x++){let S=v[x];S.setSize&&S.setSize(y,E)}},this.setEffects=function(y){v=y,_=v.length>0&&v[0].isRenderPass===!0;let E=a.width,x=a.height;v.length>0&&o===null&&(o=new Cn(E,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(E,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&v.some(N=>N.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Si(E,x),s===!0&&(c.format=Ti,c.type=pr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let N=0;N<v.length;N++){let w=v[N];w.setSize&&w.setSize(E,x),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(y,E){if(m||y.toneMapping===si&&v.length===0)return!1;if(b=E,E!==null){let x=E.width,S=E.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return _===!1&&y.setRenderTarget(a),u=y.toneMapping,y.toneMapping=si,!0},this.hasRenderPass=function(){return _},this.end=function(y,E){y.toneMapping=u,m=!0;let x=a,S=o;for(let N=0;N<v.length;N++){let w=v[N];w.enabled!==!1&&(w.render(y,S,x,E),w.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(d!==y.outputColorSpace||M!==y.toneMapping){d=y.outputColorSpace,M=y.toneMapping,g.defines={},Ae.getTransfer(d)===Ne&&(g.defines.SRGB_TRANSFER="");let N=bg[M];N&&(g.defines[N]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=x.texture,y.setRenderTarget(b),y.render(p,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var df=new vn,pf=new Si(1,1),mf=new Fs(1),gf=new Cs,_f=new ro,vf=new Ns,Xu=[],Yu=[],Zu=new Float32Array(16),Ju=new Float32Array(9),qu=new Float32Array(4);function rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Xu[r];if(s===void 0&&(s=new Float32Array(r),Xu[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),je(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),je(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),je(e,n)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Uc,i.needsUpdate=!0),i}function kg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=yl(pf):s=df,e.setTexture2D(t||s,r)}function Gg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||_f,r)}function Vg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=yl(mf):s=vf,e.setTextureCube(t||s,r)}function Hg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||gf,r)}function Wg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Xg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Jg(i,t){let e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){let e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $g(i,t){let e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jg(i,t){i.uniform1iv(this.addr,t)}function Qg(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function r_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function a_(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=yl(pf):a=df;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function o_(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||_f,s[a])}function l_(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),je(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yl(mf):a=vf;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function c_(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),je(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||gf,s[a])}function h_(i){switch(i){case 5126:return Xg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return qg;case 35675:return Kg;case 35676:return $g;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return r_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,r=n.length;for(Yc.lastIndex=0;;){let s=Yc.exec(n),a=Yc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ku(e,c===void 0?new Jc(o,i,t):new qc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Kc(o),Ku(e,g)),e=g}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);u_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function $u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ju=new me;function m_(i){Ae._getMatrix(ju,Ae.workingColorSpace,i);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+p_(i.getShaderSource(t),o)}else return s}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[na]:"ACESFilmic",[Ec]:"AgX",[wc]:"Neutral",[bc]:"Custom"};function v_(i,t){let e=__[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new W;function x_(){Ae.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fa(i){return i!==""}function tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(b_,E_)}function E_(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(w_,T_)}function T_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var A_={[hr]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function R_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[ts]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[Co]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=R_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=I_(e),g=L_(e),p=y_(e),f=M_(s),d=r.createProgram(),M,m,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(M=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Ee.tonemapping_pars_fragment:"",e.toneMapping!==si?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=$c(a),a=tf(a,e),a=ef(a,e),o=$c(o),o=tf(o,e),o=ef(o,e),a=nf(a),o=nf(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=u+M+a,v=u+m+o,_=$u(r,r.VERTEX_SHADER,b),y=$u(r,r.FRAGMENT_SHADER,v);r.attachShader(d,_),r.attachShader(d,y),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function E(w){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(d)||"",I=r.getShaderInfoLog(_)||"",L=r.getShaderInfoLog(y)||"",R=A.trim(),O=I.trim(),D=L.trim(),T=!0,F=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,_,y);else{let z=Qu(r,_,"vertex"),V=Qu(r,y,"fragment");he("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?oe("WebGLProgram: Program Info Log:",R):(O===""||D==="")&&(F=!1);F&&(w.diagnostics={runnable:T,programLog:R,vertexShader:{log:O,prefix:M},fragmentShader:{log:D,prefix:m}})}r.deleteShader(_),r.deleteShader(y),x=new ns(r,d),S=S_(r,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(d,f_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=y,this}var N_=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qc(t),e.set(t,n)),n}},Qc=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(i){return i===Zi||i===la||i===ca}function F_(i,t,e,n,r,s){let a=new Wr,o=new jc,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,S,N,w,A,I){let L=w.fog,R=A.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,T=t.get(x.envMap||O,D),F=p[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,G=V!==void 0?V.length:0,$=0;R.morphAttributes.position!==void 0&&($=1),R.morphAttributes.normal!==void 0&&($=2),R.morphAttributes.color!==void 0&&($=3);let dt,X,rt,st;if(F){let Gt=oi[F];dt=Gt.vertexShader,X=Gt.fragmentShader}else{dt=x.vertexShader,X=x.fragmentShader;let Gt=o.getVertexShaderStage(x),Ie=o.getFragmentShaderStage(x);o.update(x,Gt,Ie),rt=Gt.id,st=Ie.id}let Q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),vt=A.isInstancedMesh===!0,$t=A.isBatchedMesh===!0,It=!!x.map,Xt=!!x.matcap,te=!!T,ft=te&&T.isPMREMTexture===!0,Tt=!!x.aoMap,bt=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Ht=!!x.displacementMap,Wt=!!x.emissiveMap,de=!!x.metalnessMap,ve=!!x.roughnessMap,ae=x.anisotropy>0,Y=x.clearcoat>0,Re=x.diffuseRoughness>0,kt=x.dispersion>0,ge=x.retroreflectivity>0,Pt=x.iridescence>0,Oe=x.sheen>0,ie=x.transmission>0,ce=ae&&!!x.anisotropyMap,B=Y&&!!x.clearcoatMap,C=Y&&!!x.clearcoatNormalMap,et=Y&&!!x.clearcoatRoughnessMap,St=Re&&!!x.diffuseRoughnessMap,_t=Pt&&!!x.iridescenceMap,Lt=Pt&&!!x.iridescenceThicknessMap,Ft=Oe&&!!x.sheenColorMap,pt=Oe&&!!x.sheenRoughnessMap,mt=!!x.specularMap,Dt=!!x.specularColorMap,H=!!x.specularIntensityMap,gt=ie&&!!x.transmissionMap,ht=ie&&!!x.thicknessMap,Ot=!!x.gradientMap,Ct=!!x.alphaMap,Nt=x.alphaTest>0,jt=!!x.alphaHash,se=!!x.extensions,Et=si;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Et=i.toneMapping);let ne=ft?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,xe={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:X,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:st,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:$t,batchingColor:$t&&A._colorsTexture!==null,instancing:vt,instancingColor:vt&&A.instanceColor!==null,instancingMorph:vt&&A.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:Xt,envMap:te,envMapMode:te&&T.mapping,envMapPMREM:ft,envMapMaxLod:ft?ne.length-1:null,envMapSize:ft?ne[0].width:null,aoMap:Tt,lightMap:bt,bumpMap:Rt,normalMap:Mt,displacementMap:Ht,emissiveMap:Wt,normalMapObjectSpace:Mt&&x.normalMapType===xu,normalMapTangentSpace:Mt&&x.normalMapType===ha,packedNormalMap:Mt&&x.normalMapType===ha&&U_(x.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:ae,anisotropyMap:ce,clearcoat:Y,clearcoatMap:B,clearcoatNormalMap:C,clearcoatRoughnessMap:et,diffuseRoughness:Re,diffuseRoughnessMap:St,dispersion:kt,retroreflection:ge,iridescence:Pt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:Oe,sheenColorMap:Ft,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Dt,specularIntensityMap:H,transmission:ie,transmissionMap:gt,thicknessMap:ht,gradientMap:Ot,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Nt,alphaHash:jt,combine:x.combine,mapUv:It&&f(x.map.channel),aoMapUv:Tt&&f(x.aoMap.channel),lightMapUv:bt&&f(x.lightMap.channel),bumpMapUv:Rt&&f(x.bumpMap.channel),normalMapUv:Mt&&f(x.normalMap.channel),displacementMapUv:Ht&&f(x.displacementMap.channel),emissiveMapUv:Wt&&f(x.emissiveMap.channel),metalnessMapUv:de&&f(x.metalnessMap.channel),roughnessMapUv:ve&&f(x.roughnessMap.channel),anisotropyMapUv:ce&&f(x.anisotropyMap.channel),clearcoatMapUv:B&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(x.sheenRoughnessMap.channel),specularMapUv:mt&&f(x.specularMap.channel),specularColorMapUv:Dt&&f(x.specularColorMap.channel),specularIntensityMapUv:H&&f(x.specularIntensityMap.channel),transmissionMapUv:gt&&f(x.transmissionMap.channel),thicknessMapUv:ht&&f(x.thicknessMap.channel),alphaMapUv:Ct&&f(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Mt||ae),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!R.attributes.uv&&(It||Ct),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:K,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Ne,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Me,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function M(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(S,x),u(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function u(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=p[x.type],N;if(S){let w=oi[S];N=Bu.clone(w.uniforms)}else N=x.uniforms;return N}function v(x,S){let N=h.get(S);return N!==void 0?++N.usedTimes:(N=new D_(i,S,x,r),c.push(N),h.set(S,N)),N}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function E(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:E}}function O_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function B_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,d,M,m,u){let b=i[t];return b===void 0?(b={id:p.id,object:p,geometry:f,material:d,materialVariant:a(p),groupOrder:M,renderOrder:p.renderOrder,z:m,group:u},i[t]=b):(b.id=p.id,b.object=p,b.geometry=f,b.material=d,b.materialVariant=a(p),b.groupOrder=M,b.renderOrder=p.renderOrder,b.z=m,b.group=u),t++,b}function l(p,f,d,M,m,u,b){b.reversedDepth===!0&&(m=-m);let v=o(p,f,d,M,m,u);d.transmission>0?n.push(v):d.transparent===!0?r.push(v):e.push(v)}function c(p,f,d,M,m,u){let b=o(p,f,d,M,m,u);d.transmission>0?n.unshift(b):d.transparent===!0?r.unshift(b):e.unshift(b)}function h(p,f){e.length>1&&e.sort(p||B_),n.length>1&&n.sort(f||sf),r.length>1&&r.sort(f||sf)}function g(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:g,sort:h}}function z_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new af,i.set(n,[a])):r>=s.length?(a=new af,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ee};break;case"SpotLight":e={position:new W,direction:new W,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new k_,e=G_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new Fe,a=new Fe;function o(c){let h=0,g=0,p=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,d=0,M=0,m=0,u=0,b=0,v=0,_=0,y=0,E=0,x=0,S=0,N=0,w=0;c.sort(H_);for(let I=0,L=c.length;I<L;I++){let R=c[I],O=R.color,D=R.intensity,T=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Zi?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*D,g+=O.g*D,p+=O.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);w++}else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,G=e.get(R);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=G,n.sunShadowMap[d]=F;let $=V.getViewportCount();for(let dt=0;dt<$;dt++)n.sunShadowMatrix[M+dt]=V.getMatrix(dt),n.sunShadowCascade[M+dt]=V._cascadeData[dt];M+=$,d++}n.sun[f]=z,f++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,G=e.get(R);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=z,m++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(D),z.distance=T,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[b]=z;let V=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,V.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[b]=V.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[b]=G,n.spotShadowMap[b]=F,x++}b++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(O).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=z,v++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,G=e.get(R);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[u]=G,n.pointShadowMap[u]=F,n.pointShadowMatrix[u]=R.shadow.matrix,E++}n.point[u]=z,u++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[_]=z,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=p;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==u||A.spotLength!==b||A.rectAreaLength!==v||A.hemiLength!==_||A.numSunShadows!==d||A.numDirectionalShadows!==y||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=v,n.point.length=u,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=w,A.sunLength=f,A.directionalLength=m,A.pointLength=u,A.spotLength=b,A.rectAreaLength=v,A.hemiLength=_,A.numSunShadows=d,A.numDirectionalShadows=y,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=S,A.numLightProbes=w,n.version=V_++)}function l(c,h){let g=0,p=0,f=0,d=0,M=0,m=0,u=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let y=n.sun[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(u),g++}else if(_.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(u),p++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(u),d++}else if(_.isRectAreaLight){let y=n.rectArea[M];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),a.identity(),s.copy(_.matrixWorld),s.premultiply(u),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(u),f++}else if(_.isHemisphereLight){let y=n.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(u),m++}}}return{setup:o,setupView:l,state:n}}function of(i){let t=new W_(i),e=[],n=[],r=[];function s(g){h.camera=g,e.length=0,n.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),r.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new of(i),t.set(r,[o])):s>=a.length?(o=new of(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y_=`void main() {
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
}`,J_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],q_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],lf=new Fe,ua=new W,Zc=new W;function K_(i,t,e){let n=new zi,r=new wt,s=new wt,a=new He,o=new go,l=new _o,c={},h=e.maxTextureSize,g={[Yi]:ln,[ln]:Yi,[Me]:Me},p=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new ze;d.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Se(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let u=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Kh&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let N=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ur),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=u!==this.type;L&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=E.length;R<O;R++){let D=E[R],T=D.shadow;if(T===void 0){oe("WebGLShadowMap:",D,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;r.copy(T.mapSize);let F=T.getFrameExtents();r.multiply(F),s.copy(T.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/F.x),r.x=s.x*F.x,T.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/F.y),r.y=s.y*F.y,T.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=z,T.map===null||L===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===jr){if(D.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Cn(r.x,r.y,{format:Zi,type:$n,minFilter:_n,magFilter:_n,generateMipmaps:!1}),T.map.texture.name=D.name+".shadowMap",T.map.depthTexture=new Si(r.x,r.y,Gn),T.map.depthTexture.name=D.name+".shadowMapDepth",T.map.depthTexture.format=xi,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=nn,T.map.depthTexture.magFilter=nn}else D.isPointLight?(T.map=new da(r.x),T.map.depthTexture=new Fs(r.x,Kn)):(T.map=new Cn(r.x,r.y),T.map.depthTexture=new Si(r.x,r.y,Kn)),T.map.depthTexture.name=D.name+".shadowMap",T.map.depthTexture.format=xi,this.type===hr?(T.map.depthTexture.compareFunction=z?Nc:Dc,T.map.depthTexture.minFilter=_n,T.map.depthTexture.magFilter=_n):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=nn,T.map.depthTexture.magFilter=nn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==r.x||T.map.height!==r.y)&&T.map.setSize(r.x,r.y);let V=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();D.isPointLight!==!0&&T.updateMatrices(D,S);let G=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:S.layers;for(let $=0;$<V;$++){let dt=T.getCamera($);if(D.isPointLight){let X=T.camera,rt=T.matrix,st=D.distance||X.far;st!==X.far&&(X.far=st,X.updateProjectionMatrix()),ua.setFromMatrixPosition(D.matrixWorld),X.position.copy(ua),Zc.copy(X.position),Zc.add(J_[$]),X.up.copy(q_[$]),X.lookAt(Zc),X.updateMatrixWorld(),rt.makeTranslation(-ua.x,-ua.y,-ua.z),lf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),T._frustum.setFromProjectionMatrix(lf,X.coordinateSystem,X.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,$),i.clear();else{$===0&&(i.setRenderTarget(T.map),i.clear());let X=T.getViewport($);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),I.viewport(a)}n=T.getFrustum($),_(x,S,dt,D,G,this.type)}T.isPointLightShadow!==!0&&this.type===jr&&b(T,S),T.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(N,w,A)};function b(E,x){let S=t.update(M);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(r.x,r.y,{format:Zi,type:$n}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,p,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,f,M,null)}function v(E,x,S,N){let w=null,A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)w=A;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=w.uuid,L=x.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let O=R[L];O===void 0&&(O=w.clone(),R[L]=O,x.addEventListener("dispose",y)),w=O}if(w.visible=x.visible,w.wireframe=x.wireframe,N===jr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:g[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=S}return w}function _(E,x,S,N,w,A){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let R=t.update(E),O=E.material;if(Array.isArray(O)){let D=R.groups;for(let T=0,F=D.length;T<F;T++){let z=D[T],V=O[z.materialIndex];if(V&&V.visible){let G=v(E,V,N,A);E.onBeforeShadow(i,E,x,S,R,G,z),i.renderBufferDirect(S,null,R,G,E,z),E.onAfterShadow(i,E,x,S,R,G,z)}}}else if(O.visible){let D=v(E,O,N,A);E.onBeforeShadow(i,E,x,S,R,D,null),i.renderBufferDirect(S,null,R,D,E,null),E.onAfterShadow(i,E,x,S,R,D,null)}}let L=E.children;for(let R=0,O=L.length;R<O;R++)_(L[R],x,S,N,w,A)}function y(E){E.target.removeEventListener("dispose",y);for(let S in c){let N=c[S],w=E.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function $_(i,t){function e(){let H=!1,gt=new He,ht=null,Ot=new He(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!H&&(i.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){H=Ct},setClear:function(Ct,Nt,jt,se,Et){Et===!0&&(Ct*=se,Nt*=se,jt*=se),gt.set(Ct,Nt,jt,se),Ot.equals(gt)===!1&&(i.clearColor(Ct,Nt,jt,se),Ot.copy(gt))},reset:function(){H=!1,ht=null,Ot.set(-1,0,0,0)}}}function n(){let H=!1,gt=!1,ht=null,Ot=null,Ct=null;return{setReversed:function(Nt){if(gt!==Nt){let jt=t.get("EXT_clip_control");Nt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),gt=Nt;let se=Ct;Ct=null,this.setClear(se)}},getReversed:function(){return gt},setTest:function(Nt){Nt?K(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Nt){ht!==Nt&&!H&&(i.depthMask(Nt),ht=Nt)},setFunc:function(Nt){if(gt&&(Nt=Iu[Nt]),Ot!==Nt){switch(Nt){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=Nt}},setLocked:function(Nt){H=Nt},setClear:function(Nt){Ct!==Nt&&(Ct=Nt,gt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){H=!1,ht=null,Ot=null,Ct=null,gt=!1}}}function r(){let H=!1,gt=null,ht=null,Ot=null,Ct=null,Nt=null,jt=null,se=null,Et=null;return{setTest:function(ne){H||(ne?K(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ne){gt!==ne&&!H&&(i.stencilMask(ne),gt=ne)},setFunc:function(ne,xe,Gt){(ht!==ne||Ot!==xe||Ct!==Gt)&&(i.stencilFunc(ne,xe,Gt),ht=ne,Ot=xe,Ct=Gt)},setOp:function(ne,xe,Gt){(Nt!==ne||jt!==xe||se!==Gt)&&(i.stencilOp(ne,xe,Gt),Nt=ne,jt=xe,se=Gt)},setLocked:function(ne){H=ne},setClear:function(ne){Et!==ne&&(i.clearStencil(ne),Et=ne)},reset:function(){H=!1,gt=null,ht=null,Ot=null,Ct=null,Nt=null,jt=null,se=null,Et=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},g={},p={},f=new WeakMap,d=[],M=null,m=!1,u=null,b=null,v=null,_=null,y=null,E=null,x=null,S=new ee(0,0,0),N=0,w=!1,A=null,I=null,L=null,R=null,O=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,F=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(z)[1]),T=F>=1):z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),T=F>=2);let V=null,G={},$=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),X=new He().fromArray($),rt=new He().fromArray(dt);function st(H,gt,ht,Ot){let Ct=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(H,Nt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ht;jt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(gt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Nt}let Q={};Q[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Br),Rt(!1),Mt(pc),K(i.CULL_FACE),Tt(ur);function K(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function vt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function $t(H,gt){return p[H]!==gt?(i.bindFramebuffer(H,gt),p[H]=gt,H===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=gt),H===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function It(H,gt){let ht=d,Ot=!1;if(H){ht=f.get(gt),ht===void 0&&(ht=[],f.set(gt,ht));let Ct=H.textures;if(ht.length!==Ct.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,jt=Ct.length;Nt<jt;Nt++)ht[Nt]=i.COLOR_ATTACHMENT0+Nt;ht.length=Ct.length,Ot=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(ht)}function Xt(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let te={[fr]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};te[tu]=i.MIN,te[eu]=i.MAX;let ft={[nu]:i.ZERO,[iu]:i.ONE,[ru]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[au]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(H,gt,ht,Ot,Ct,Nt,jt,se,Et,ne){if(H===ur){m===!0&&(vt(i.BLEND),m=!1);return}if(m===!1&&(K(i.BLEND),m=!0),H!==$h){if(H!==u||ne!==w){if((b!==fr||y!==fr)&&(i.blendEquation(i.FUNC_ADD),b=fr,y=fr),ne)switch(H){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",H);break}else switch(H){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",H);break}v=null,_=null,E=null,x=null,S.set(0,0,0),N=0,u=H,w=ne}return}Ct=Ct||gt,Nt=Nt||ht,jt=jt||Ot,(gt!==b||Ct!==y)&&(i.blendEquationSeparate(te[gt],te[Ct]),b=gt,y=Ct),(ht!==v||Ot!==_||Nt!==E||jt!==x)&&(i.blendFuncSeparate(ft[ht],ft[Ot],ft[Nt],ft[jt]),v=ht,_=Ot,E=Nt,x=jt),(se.equals(S)===!1||Et!==N)&&(i.blendColor(se.r,se.g,se.b,Et),S.copy(se),N=Et),u=H,w=!1}function bt(H,gt){H.side===Me?vt(i.CULL_FACE):K(i.CULL_FACE);let ht=H.side===ln;gt&&(ht=!ht),Rt(ht),H.blending===Qr&&H.transparent===!1?Tt(ur):Tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ot=H.stencilWrite;o.setTest(Ot),Ot&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Wt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(H){A!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),A=H)}function Mt(H){H!==Jh?(K(i.CULL_FACE),H!==I&&(H===pc?i.cullFace(i.BACK):H===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),I=H}function Ht(H){H!==L&&(T&&i.lineWidth(H),L=H)}function Wt(H,gt,ht){H?(K(i.POLYGON_OFFSET_FILL),(R!==gt||O!==ht)&&(R=gt,O=ht,a.getReversed()&&(gt=-gt,ht=-ht),i.polygonOffset(gt,ht))):vt(i.POLYGON_OFFSET_FILL)}function de(H){H?K(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function ve(H){H===void 0&&(H=i.TEXTURE0+D-1),V!==H&&(i.activeTexture(H),V=H)}function ae(H,gt,ht){ht===void 0&&(V===null?ht=i.TEXTURE0+D-1:ht=V);let Ot=G[ht];Ot===void 0&&(Ot={type:void 0,texture:void 0},G[ht]=Ot),(Ot.type!==H||Ot.texture!==gt)&&(V!==ht&&(i.activeTexture(ht),V=ht),i.bindTexture(H,gt||Q[H]),Ot.type=H,Ot.texture=gt)}function Y(){let H=G[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function ge(){try{i.texSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function ce(){try{i.texStorage2D(...arguments)}catch(H){he("WebGLState:",H)}}function B(){try{i.texStorage3D(...arguments)}catch(H){he("WebGLState:",H)}}function C(){try{i.texImage2D(...arguments)}catch(H){he("WebGLState:",H)}}function et(){try{i.texImage3D(...arguments)}catch(H){he("WebGLState:",H)}}function St(H){return g[H]!==void 0?g[H]:i.getParameter(H)}function _t(H,gt){g[H]!==gt&&(i.pixelStorei(H,gt),g[H]=gt)}function Lt(H){X.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function Ft(H){rt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),rt.copy(H))}function pt(H,gt){let ht=c.get(gt);ht===void 0&&(ht=new WeakMap,c.set(gt,ht));let Ot=ht.get(H);Ot===void 0&&(Ot=i.getUniformBlockIndex(gt,H.name),i.uniformBlockBinding(gt,Ot,Ot),ht.set(H,Ot))}function mt(H,gt,ht){let Ct=c.get(gt).get(H);l[Ct]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ht),l[Ct]=ht)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},V=null,G={},p={},l={},f=new WeakMap,d=[],M=null,m=!1,u=null,b=null,v=null,_=null,y=null,E=null,x=null,S=new ee(0,0,0),N=0,w=!1,A=null,I=null,L=null,R=null,O=null,X.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:vt,bindFramebuffer:$t,drawBuffers:It,useProgram:Xt,setBlending:Tt,setMaterial:bt,setFlipSided:Rt,setCullFace:Mt,setLineWidth:Ht,setPolygonOffset:Wt,setScissorTest:de,activeTexture:ve,bindTexture:ae,unbindTexture:Y,compressedTexImage2D:Re,compressedTexImage3D:kt,texImage2D:C,texImage3D:et,pixelStorei:_t,getParameter:St,updateUBOMapping:pt,uniformBlockBinding:mt,texStorage2D:ce,texStorage3D:B,texSubImage2D:ge,texSubImage3D:Pt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ie,scissor:Lt,viewport:Ft,reset:Dt}}function j_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,g=new Set,p,f=new WeakMap,d=new Set,M=new FinalizationRegistry(B=>d.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(B,C){return m?new OffscreenCanvas(B,C):Rs("canvas")}function b(B,C,et){let St=1,_t=ce(B);if((_t.width>et||_t.height>et)&&(St=et/Math.max(_t.width,_t.height)),St<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Lt=Math.floor(St*_t.width),Ft=Math.floor(St*_t.height);p===void 0&&(p=u(Lt,Ft));let pt=C?u(Lt,Ft):p;return pt.width=Lt,pt.height=Ft,pt.getContext("2d").drawImage(B,0,0,Lt,Ft),oe("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Lt+"x"+Ft+")."),pt}else return"data"in B&&oe("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),B;return B}function v(B){return B.generateMipmaps}function _(B){i.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(B,C,et,St,_t,Lt=!1){if(B!==null){if(i[B]!==void 0)return i[B];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Ft;St&&(Ft=t.get("EXT_texture_norm16"),Ft||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=C;if(C===i.RED&&(et===i.FLOAT&&(pt=i.R32F),et===i.HALF_FLOAT&&(pt=i.R16F),et===i.UNSIGNED_BYTE&&(pt=i.R8),et===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.R16_EXT),et===i.SHORT&&Ft&&(pt=Ft.R16_SNORM_EXT)),C===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.R8UI),et===i.UNSIGNED_SHORT&&(pt=i.R16UI),et===i.UNSIGNED_INT&&(pt=i.R32UI),et===i.BYTE&&(pt=i.R8I),et===i.SHORT&&(pt=i.R16I),et===i.INT&&(pt=i.R32I)),C===i.RG&&(et===i.FLOAT&&(pt=i.RG32F),et===i.HALF_FLOAT&&(pt=i.RG16F),et===i.UNSIGNED_BYTE&&(pt=i.RG8),et===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RG16_EXT),et===i.SHORT&&Ft&&(pt=Ft.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RG8UI),et===i.UNSIGNED_SHORT&&(pt=i.RG16UI),et===i.UNSIGNED_INT&&(pt=i.RG32UI),et===i.BYTE&&(pt=i.RG8I),et===i.SHORT&&(pt=i.RG16I),et===i.INT&&(pt=i.RG32I)),C===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),et===i.UNSIGNED_INT&&(pt=i.RGB32UI),et===i.BYTE&&(pt=i.RGB8I),et===i.SHORT&&(pt=i.RGB16I),et===i.INT&&(pt=i.RGB32I)),C===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),et===i.UNSIGNED_INT&&(pt=i.RGBA32UI),et===i.BYTE&&(pt=i.RGBA8I),et===i.SHORT&&(pt=i.RGBA16I),et===i.INT&&(pt=i.RGBA32I)),C===i.RGB&&(et===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RGB16_EXT),et===i.SHORT&&Ft&&(pt=Ft.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),C===i.RGBA){let mt=Lt?As:Ae.getTransfer(_t);et===i.FLOAT&&(pt=i.RGBA32F),et===i.HALF_FLOAT&&(pt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(pt=mt===Ne?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Ft&&(pt=Ft.RGBA16_EXT),et===i.SHORT&&Ft&&(pt=Ft.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function x(B,C){let et;return B?C===null||C===Kn||C===pr?et=i.DEPTH24_STENCIL8:C===Gn?et=i.DEPTH32F_STENCIL8:C===es&&(et=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Kn||C===pr?et=i.DEPTH_COMPONENT24:C===Gn?et=i.DEPTH_COMPONENT32F:C===es&&(et=i.DEPTH_COMPONENT16),et}function S(B,C){return v(B)===!0||B.isFramebufferTexture&&B.minFilter!==nn&&B.minFilter!==_n?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function N(B){let C=new WeakRef(B);n.get(B).__ref=C,d.add(C),M.register(B,C,C)}function w(B){let C=n.get(B).__ref;C!==void 0&&(d.delete(C),M.unregister(C))}function A(B){L(B.target)}function I(B){R(B.target)}function L(B){B.removeEventListener("dispose",A),w(B),D(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&g.delete(B)}function R(B){B.removeEventListener("dispose",I),w(B),F(B)}function O(){for(let B of d){let C=B.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):L(C))}d.clear(),g.clear()}function D(B){let C=n.get(B);if(C.__webglInit===void 0)return;let et=B.source,St=f.get(et);if(St){let _t=St[C.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&T(B),Object.keys(St).length===0&&f.delete(et)}n.remove(B)}function T(B){let C=n.get(B);i.deleteTexture(C.__webglTexture);let et=B.source,St=f.get(et);delete St[C.__cacheKey],a.memory.textures--}function F(B){let C=n.get(B);C.__depthDisposeCallback&&C.__depthDisposeCallback();let et=B.depthTexture;if(et&&et.renderTarget===B&&L(et),B.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(C.__webglFramebuffer[_t]))for(let Lt=0;Lt<C.__webglFramebuffer[_t].length;Lt++)i.deleteFramebuffer(C.__webglFramebuffer[_t][Lt]);else i.deleteFramebuffer(C.__webglFramebuffer[_t]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[_t])}else{if(Array.isArray(C.__webglFramebuffer))for(let _t=0;_t<C.__webglFramebuffer.length;_t++)i.deleteFramebuffer(C.__webglFramebuffer[_t]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let _t=0;_t<C.__webglColorRenderbuffer.length;_t++)C.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[_t]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let St=B.textures;for(let _t=0,Lt=St.length;_t<Lt;_t++){let Ft=n.get(St[_t]);Ft.__webglTexture&&(i.deleteTexture(Ft.__webglTexture),a.memory.textures--),n.remove(St[_t])}n.remove(B)}let z=0;function V(){z=0}function G(){return z}function $(B){z=B}function dt(){let B=z;return B>=r.maxTextures&&oe("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,B}function X(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.mipmapsAutoUpdate),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function rt(B,C){let et=n.get(B);if(B.isVideoTexture&&Oe(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&et.__version!==B.version){let St=B.image;if(St===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(et,B,C);return}}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+C)}function st(B,C){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){bt(et,B,C);return}else B.isExternalTexture&&(et.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+C)}function Q(B,C){let et=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){bt(et,B,C);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+C)}function K(B,C){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Rt(et,B,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+C)}let vt={[zr]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},$t={[nn]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},It={[Mu]:i.NEVER,[Uc]:i.ALWAYS,[Su]:i.LESS,[Dc]:i.LEQUAL,[bu]:i.EQUAL,[Nc]:i.GEQUAL,[Eu]:i.GREATER,[wu]:i.NOTEQUAL};function Xt(B,C){if(C.type===Gn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===_n||C.magFilter===Lo||C.magFilter===ia||C.magFilter===wi||C.minFilter===_n||C.minFilter===Lo||C.minFilter===ia||C.minFilter===wi)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,vt[C.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,vt[C.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,vt[C.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,$t[C.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,$t[C.minFilter]),C.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,It[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==ia&&C.minFilter!==wi||C.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function te(B,C){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",A),N(C));let St=C.source,_t=f.get(St);_t===void 0&&(_t={},f.set(St,_t));let Lt=X(C);if(Lt!==B.__cacheKey){_t[Lt]===void 0&&(_t[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),_t[Lt].usedTimes++;let Ft=_t[B.__cacheKey];Ft!==void 0&&(_t[B.__cacheKey].usedTimes--,Ft.usedTimes===0&&T(C)),B.__cacheKey=Lt,B.__webglTexture=_t[Lt].texture}return et}function ft(B,C,et){return Math.floor(Math.floor(B/et)/C)}function Tt(B,C,et,St){let Lt=B.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,et,St,C.data);else{Lt.sort((H,gt)=>H.start-gt.start);let Ft=0;for(let H=1;H<Lt.length;H++){let gt=Lt[Ft],ht=Lt[H],Ot=gt.start+gt.count,Ct=ft(ht.start,C.width,4),Nt=ft(gt.start,C.width,4);ht.start<=Ot+1&&Ct===Nt&&ft(ht.start+ht.count-1,C.width,4)===Ct?gt.count=Math.max(gt.count,ht.start+ht.count-gt.start):(++Ft,Lt[Ft]=ht)}Lt.length=Ft+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let H=0,gt=Lt.length;H<gt;H++){let ht=Lt[H],Ot=Math.floor(ht.start/4),Ct=Math.ceil(ht.count/4),Nt=Ot%C.width,jt=Math.floor(Ot/C.width),se=Ct,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(i.TEXTURE_2D,0,Nt,jt,se,Et,et,St,C.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function bt(B,C,et){let St=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(St=i.TEXTURE_3D);let _t=te(B,C),Lt=C.source;e.bindTexture(St,B.__webglTexture,i.TEXTURE0+et);let Ft=n.get(Lt);if(Lt.version!==Ft.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Et=Ae.getPrimaries(Ae.workingColorSpace),ne=C.colorSpace===Ai?null:Ae.getPrimaries(C.colorSpace),xe=C.colorSpace===Ai||Et===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let mt=b(C.image,!1,r.maxTextureSize);mt=ie(C,mt);let Dt=s.convert(C.format,C.colorSpace),H=s.convert(C.type),gt=E(C.internalFormat,Dt,H,C.normalized,C.colorSpace,C.isVideoTexture);Xt(St,C);let ht,Ot=C.mipmaps,Ct=C.isVideoTexture!==!0,Nt=Ft.__version===void 0||_t===!0,jt=Lt.dataReady,se=S(C,mt);if(C.isDepthTexture)gt=x(C.format===Ti,C.type),Nt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,gt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Dt,H,null));else if(C.isDataTexture)if(Ot.length>0){Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,se,gt,Ot[0].width,Ot[0].height);for(let Et=0,ne=Ot.length;Et<ne;Et++)ht=Ot[Et],Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,H,ht.data):e.texImage2D(i.TEXTURE_2D,Et,gt,ht.width,ht.height,0,Dt,H,ht.data);C.generateMipmaps=!1}else Ct?(Nt&&e.texStorage2D(i.TEXTURE_2D,se,gt,mt.width,mt.height),jt&&Tt(C,mt,Dt,H)):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,Dt,H,mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ct&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,gt,Ot[0].width,Ot[0].height,mt.depth);for(let Et=0,ne=Ot.length;Et<ne;Et++)if(ht=Ot[Et],C.format!==jn)if(Dt!==null)if(Ct){if(jt)if(C.layerUpdates.size>0){let xe=Xc(ht.width,ht.height,C.format,C.type);for(let Gt of C.layerUpdates){let Ie=ht.data.subarray(Gt*xe/ht.data.BYTES_PER_ELEMENT,(Gt+1)*xe/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Gt,ht.width,ht.height,1,Dt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,mt.depth,Dt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,gt,ht.width,ht.height,mt.depth,0,ht.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,ht.width,ht.height,mt.depth,Dt,H,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,gt,ht.width,ht.height,mt.depth,0,Dt,H,ht.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,se,gt,Ot[0].width,Ot[0].height);for(let Et=0,ne=Ot.length;Et<ne;Et++)ht=Ot[Et],C.format!==jn?Dt!==null?Ct?jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,gt,ht.width,ht.height,0,ht.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,ht.width,ht.height,Dt,H,ht.data):e.texImage2D(i.TEXTURE_2D,Et,gt,ht.width,ht.height,0,Dt,H,ht.data)}else if(C.isDataArrayTexture)if(Ct){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,gt,mt.width,mt.height,mt.depth),jt)if(C.layerUpdates.size>0){let Et=Xc(mt.width,mt.height,C.format,C.type);for(let ne of C.layerUpdates){let xe=mt.data.subarray(ne*Et/mt.data.BYTES_PER_ELEMENT,(ne+1)*Et/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,mt.width,mt.height,1,Dt,H,xe)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,H,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,mt.width,mt.height,mt.depth,0,Dt,H,mt.data);else if(C.isData3DTexture)Ct?(Nt&&e.texStorage3D(i.TEXTURE_3D,se,gt,mt.width,mt.height,mt.depth),jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,H,mt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,mt.width,mt.height,mt.depth,0,Dt,H,mt.data);else if(C.isFramebufferTexture){if(Nt)if(Ct)e.texStorage2D(i.TEXTURE_2D,se,gt,mt.width,mt.height);else{let Et=mt.width,ne=mt.height;for(let xe=0;xe<se;xe++)e.texImage2D(i.TEXTURE_2D,xe,gt,Et,ne,0,Dt,H,null),Et>>=1,ne>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),mt.parentNode!==Et){Et.appendChild(mt),g.add(C),Et.onpaint=ne=>{let xe=ne.changedElements;for(let Gt of g)xe.includes(Gt.image)&&(Gt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let xe=i.RGBA,Gt=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xe,Gt,Ie,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Ct&&Nt){let Et=ce(Ot[0]);e.texStorage2D(i.TEXTURE_2D,se,gt,Et.width,Et.height)}for(let Et=0,ne=Ot.length;Et<ne;Et++)ht=Ot[Et],Ct?jt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Dt,H,ht):e.texImage2D(i.TEXTURE_2D,Et,gt,Dt,H,ht);C.generateMipmaps=!1}else if(Ct){if(Nt){let Et=ce(mt);e.texStorage2D(i.TEXTURE_2D,se,gt,Et.width,Et.height)}jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,H,mt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Dt,H,mt);v(C)&&C.mipmapsAutoUpdate===!0&&_(St),Ft.__version=Lt.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Rt(B,C,et){if(C.image.length!==6)return;let St=te(B,C),_t=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let Lt=n.get(_t);if(_t.version!==Lt.__version||St===!0){e.activeTexture(i.TEXTURE0+et);let Ft=Ae.getPrimaries(Ae.workingColorSpace),pt=C.colorSpace===Ai?null:Ae.getPrimaries(C.colorSpace),mt=C.colorSpace===Ai||Ft===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,H=C.image[0]&&C.image[0].isDataTexture,gt=[];for(let Gt=0;Gt<6;Gt++)!Dt&&!H?gt[Gt]=b(C.image[Gt],!0,r.maxCubemapSize):gt[Gt]=H?C.image[Gt].image:C.image[Gt],gt[Gt]=ie(C,gt[Gt]);let ht=gt[0],Ot=s.convert(C.format,C.colorSpace),Ct=s.convert(C.type),Nt=E(C.internalFormat,Ot,Ct,C.normalized,C.colorSpace),jt=C.isVideoTexture!==!0,se=Lt.__version===void 0||St===!0,Et=_t.dataReady,ne=S(C,ht);Xt(i.TEXTURE_CUBE_MAP,C);let xe;if(C.isDepthTexture){if(Nt=x(C.format===Ti,C.type),se)if(jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ht.width,ht.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Nt,ht.width,ht.height,0,Ot,Ct,null)}else if(Dt){jt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,ht.width,ht.height);for(let Gt=0;Gt<6;Gt++){xe=gt[Gt].mipmaps;for(let Ie=0;Ie<xe.length;Ie++){let Ze=xe[Ie];C.format!==jn?Ot!==null?jt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie,0,0,Ze.width,Ze.height,Ot,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie,Nt,Ze.width,Ze.height,0,Ze.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie,0,0,Ze.width,Ze.height,Ot,Ct,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie,Nt,Ze.width,Ze.height,0,Ot,Ct,Ze.data)}}}else{if(xe=C.mipmaps,jt&&se){xe.length>0&&ne++;let Gt=ce(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Nt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(H){jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,gt[Gt].width,gt[Gt].height,Ot,Ct,gt[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Nt,gt[Gt].width,gt[Gt].height,0,Ot,Ct,gt[Gt].data);for(let Ie=0;Ie<xe.length;Ie++){let En=xe[Ie].image[Gt].image;jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie+1,0,0,En.width,En.height,Ot,Ct,En.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie+1,Nt,En.width,En.height,0,Ot,Ct,En.data)}}else{jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Ot,Ct,gt[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Nt,Ot,Ct,gt[Gt]);for(let Ie=0;Ie<xe.length;Ie++){let Ze=xe[Ie];jt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie+1,0,0,Ot,Ct,Ze.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Ie+1,Nt,Ot,Ct,Ze.image[Gt])}}}v(C)&&C.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Lt.__version=_t.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Mt(B,C,et,St,_t,Lt){let Ft=s.convert(et.format,et.colorSpace),pt=s.convert(et.type),mt=E(et.internalFormat,Ft,pt,et.normalized,et.colorSpace),Dt=n.get(C),H=n.get(et);if(H.__renderTarget=C,!Dt.__hasExternalTextures){let gt=Math.max(1,C.width>>Lt),ht=Math.max(1,C.height>>Lt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Lt,mt,gt,ht,C.depth,0,Ft,pt,null):e.texImage2D(_t,Lt,mt,gt,ht,0,Ft,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Pt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,_t,H.__webglTexture,0,ge(C)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,_t,H.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(B,C,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),C.depthBuffer){let St=C.depthTexture,_t=St&&St.isDepthTexture?St.type:null,Lt=x(C.stencilBuffer,_t),Ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(C),Lt,C.width,C.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(C),Lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,B)}else{let St=C.textures;for(let _t=0;_t<St.length;_t++){let Lt=St[_t],Ft=s.convert(Lt.format,Lt.colorSpace),pt=s.convert(Lt.type),mt=E(Lt.internalFormat,Ft,pt,Lt.normalized,Lt.colorSpace);Pt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(C),mt,C.width,C.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(C),mt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,mt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(B,C,et){let St=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(C.depthTexture);_t.__renderTarget=C;let Lt=St?C.depthTexture.image[0]:C.depthTexture.image;(!_t.__webglTexture||Lt.width!==C.width||Lt.height!==C.height)&&(Lt.width=C.width,Lt.height=C.height,C.depthTexture.needsUpdate=!0),St?K(C.depthTexture,0):rt(C.depthTexture,0);let Ft=_t.__webglTexture,pt=ge(C),mt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Dt=C.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===xi)Pt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,mt,Ft,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,mt,Ft,0);else if(C.depthTexture.format===Ti)Pt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,mt,Ft,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,mt,Ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(B){let C=n.get(B),et=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let St=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),St){let _t=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,St.removeEventListener("dispose",_t)};St.addEventListener("dispose",_t),C.__depthDisposeCallback=_t}C.__boundDepthTexture=St}if(B.depthTexture&&!C.__autoAllocateDepthBuffer)if(et)for(let St=0;St<6;St++)Wt(C.__webglFramebuffer[St],B,St);else B.texture.mipmaps.length>0?Wt(C.__webglFramebuffer[0],B,0):Wt(C.__webglFramebuffer,B,0);else if(et){C.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[St]),C.__webglDepthbuffer[St]===void 0)C.__webglDepthbuffer[St]=i.createRenderbuffer(),Ht(C.__webglDepthbuffer[St],B,!1);else{let _t=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Lt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ht(C.__webglDepthbuffer,B,!1);else{let _t=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(B,C,et){let St=n.get(B);C!==void 0&&Mt(St.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&de(B)}function ae(B){let C=B.texture,et=n.get(B),St=n.get(C);B.addEventListener("dispose",I),N(B);let _t=B.textures,Lt=B.isWebGLCubeRenderTarget===!0,Ft=_t.length>1;if(Ft||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=C.version,a.memory.textures++),Lt){et.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0){et.__webglFramebuffer[pt]=[];for(let mt=0;mt<C.mipmaps.length;mt++)et.__webglFramebuffer[pt][mt]=i.createFramebuffer()}else et.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){et.__webglFramebuffer=[];for(let pt=0;pt<C.mipmaps.length;pt++)et.__webglFramebuffer[pt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let pt=0,mt=_t.length;pt<mt;pt++){let Dt=n.get(_t[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Pt(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let pt=0;pt<_t.length;pt++){let mt=_t[pt];et.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[pt]);let Dt=s.convert(mt.format,mt.colorSpace),H=s.convert(mt.type),gt=E(mt.internalFormat,Dt,H,mt.normalized,mt.colorSpace,B.isXRRenderTarget===!0),ht=ge(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,gt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,et.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,C);for(let pt=0;pt<6;pt++)if(C.mipmaps.length>0)for(let mt=0;mt<C.mipmaps.length;mt++)Mt(et.__webglFramebuffer[pt][mt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else Mt(et.__webglFramebuffer[pt],B,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);v(C)?_(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Ft){for(let pt=0,mt=_t.length;pt<mt;pt++){let Dt=_t[pt],H=n.get(Dt),gt=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(gt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,H.__webglTexture),Xt(gt,Dt),Mt(et.__webglFramebuffer,B,Dt,i.COLOR_ATTACHMENT0+pt,gt,0),v(Dt)&&_(gt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(pt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,St.__webglTexture),Xt(pt,C),C.mipmaps.length>0)for(let mt=0;mt<C.mipmaps.length;mt++)Mt(et.__webglFramebuffer[mt],B,C,i.COLOR_ATTACHMENT0,pt,mt);else Mt(et.__webglFramebuffer,B,C,i.COLOR_ATTACHMENT0,pt,0);v(C)?_(pt):C.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&de(B)}function Y(B){let C=B.textures;for(let et=0,St=C.length;et<St;et++){let _t=C[et];if(v(_t)&&_t.mipmapsAutoUpdate===!0){let Lt=y(B),Ft=n.get(_t).__webglTexture;e.bindTexture(Lt,Ft),_(Lt),e.unbindTexture()}}}let Re=[];function kt(B){if(B.samples>0){if(Pt(B)===!1){let C=B.textures,et=B.width,St=B.height,_t=i.COLOR_BUFFER_BIT,Lt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(B),pt=C.length>1;if(pt)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let H=n.get(C[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,et,St,0,0,et,St,_t,i.NEAREST),l===!0&&(Re.length=0,Re.push(i.COLOR_ATTACHMENT0+Dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Re.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[Dt]);let H=n.get(C[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let C=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ge(B){return Math.min(r.maxSamples,B.samples)}function Pt(B){let C=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Oe(B){let C=a.render.frame;h.get(B)!==C&&(h.set(B,C),B.update())}function ie(B,C){let et=B.colorSpace,St=B.format,_t=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==Ts&&et!==Ai&&(Ae.getTransfer(et)===Ne?(St!==jn||_t!==yn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",et)),C}function ce(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=V,this.getTextureUnits=G,this.setTextureUnits=$,this.setTexture2D=rt,this.setTexture2DArray=st,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=ve,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Pt,this.dispose=O}function Q_(i,t){function e(n,r=Ai){let s,a=Ae.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Rc)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===jn)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===ra||n===sa||n===aa||n===oa)if(a===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Go||n===Vo||n===Ho)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===Yo||n===Zo||n===Jo||n===la||n===qo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wo||n===Xo)return a===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return s.COMPRESSED_R11_EAC;if(n===Jo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===la)return s.COMPRESSED_RG11_EAC;if(n===qo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ko)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===hl)return a===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===ca||n===ml)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===dl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tv=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Os(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends Jn{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,p=null,f=null,d=null,M=typeof XRWebGLBinding<"u",m=new th,u={},b=e.getContextAttributes(),v=null,_=null,y=[],E=[],x=new wt,S=null,N=null,w=new dn;w.viewport=new He;let A=new dn;A.viewport=new He;let I=[w,A],L=new Ro,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=y[X];return rt===void 0&&(rt=new Xr,y[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=y[X];return rt===void 0&&(rt=new Xr,y[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=y[X];return rt===void 0&&(rt=new Xr,y[X]=rt),rt.getHandSpace()};function D(X){let rt=E.indexOf(X.inputSource);if(rt===-1)return;let st=y[rt];st!==void 0&&(st.update(X.inputSource,X.frame,c||a),st.dispatchEvent({type:X.type,data:X.inputSource}))}function T(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",F);for(let X=0;X<y.length;X++){let rt=E[X];rt!==null&&(E[X]=null,y[X].disconnect(rt))}R=null,O=null,m.reset();for(let X in u)delete u[X];if(t.setRenderTarget(v),f=null,p=null,g=null,r=null,_=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),N!==null){let X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",T),r.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Q=null,K=null;b.depth&&(K=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=b.stencil?Ti:xi,Q=b.stencil?pr:Kn);let vt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:s};g=this.getBinding(),p=g.createProjectionLayer(vt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Cn(p.textureWidth,p.textureHeight,{format:jn,type:yn,depthTexture:new Si(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let st={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Cn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),dt.setContext(r),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(X){for(let rt=0;rt<X.removed.length;rt++){let st=X.removed[rt],Q=E.indexOf(st);Q>=0&&(E[Q]=null,y[Q].disconnect(st))}for(let rt=0;rt<X.added.length;rt++){let st=X.added[rt],Q=E.indexOf(st);if(Q===-1){for(let vt=0;vt<y.length;vt++)if(vt>=E.length){E.push(st),Q=vt;break}else if(E[vt]===null){E[vt]=st,Q=vt;break}if(Q===-1)break}let K=y[Q];K&&K.connect(st)}}function z(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let rt=X.near,st=X.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(st=m.depthFar)),L.near=A.near=w.near=rt,L.far=A.far=w.far=st,(R!==L.near||O!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,O=L.far),L.layers.mask=X.layers.mask|6,w.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let Q=X.parent,K=L.cameras;z(L,Q);for(let vt=0;vt<K.length;vt++)z(K[vt],Q);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),V(X,L,Q)};function V(X,rt,st){st===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(st.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return u[X]};let G=null;function $(X,rt){if(h=rt.getViewerPose(c||a),d=rt,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Q=!1;st.length!==L.cameras.length&&(L.cameras.length=0,Q=!0);for(let It=0;It<st.length;It++){let Xt=st[It],te=null;if(f!==null)te=f.getViewport(Xt);else{let Tt=g.getViewSubImage(p,Xt);te=Tt.viewport,It===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let ft=I[It];ft===void 0&&(ft=new dn,ft.layers.enable(It),ft.viewport=new He,I[It]=ft),ft.matrix.fromArray(Xt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Xt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(te.x,te.y,te.width,te.height),It===0&&(L.matrix.copy(ft.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Q===!0&&L.cameras.push(ft)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){g=n.getBinding();let It=g.getDepthInformation(st[0]);It&&It.isValid&&It.texture&&m.init(It,r.renderState)}if(K&&K.includes("camera-access")&&M){t.state.unbindTexture(),g=n.getBinding();for(let It=0;It<st.length;It++){let Xt=st[It].camera;if(Xt){let te=u[Xt];te||(te=new Os,u[Xt]=te);let ft=g.getCameraImage(Xt);te.sourceTexture=ft}}}}for(let st=0;st<y.length;st++){let Q=E[st],K=y[st];Q!==null&&K!==void 0&&K.update(Q,rt,c||a)}G&&G(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),d=null}let dt=new cf;dt.setAnimationLoop($),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},nv=new Fe,xf=new me;xf.set(-1,0,0,0,1,0,0,0,1);function iv(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Vc(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,b,v,_){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(m,u):u.isMeshLambertMaterial?(s(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(m,u),g(m,u)):u.isMeshPhongMaterial?(s(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,_)):u.isMeshMatcapMaterial?(s(m,u),d(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),M(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,b,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===ln&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===ln&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xf),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function g(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,b){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,u){u.matcap&&(m.matcap.value=u.matcap)}function M(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rv(i,t,e,n){let r={},s={};function a(b,v){let _=v.program;n.uniformBlockBinding(b,_,r[b.id])}function o(b,v){let _=r[b.id];_===void 0&&(d(b),_=l(b),r[b.id]=_,b.addEventListener("dispose",m));let y=v.program;n.updateUBOMapping(b,y);let E=t.render.frame;s[b.id]!==E&&(c(b),s[b.id]=E)}function l(b){let v=i.createBuffer(),_=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(b){let v=r[b.id],_=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,x=_.length;E<x;E++){let S=_[E];if(Array.isArray(S))for(let N=0,w=S.length;N<w;N++)h(S[N],E,N,y);else h(S,E,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,v,_,y){if(p(b,v,_,y)===!0){let E=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let N=0;N<x.length;N++){let w=x[N],A=M(w,!0);g(w,b.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function g(b,v,_){typeof b=="number"||typeof b=="boolean"?v[_]=b:b.isMatrix3?(v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-_),_):b.toArray(v,_)}function p(b,v,_,y){let E=b.value,x=v+"_"+_;if(Array.isArray(E)){y[x]===void 0&&(y[x]=[]);let S=y[x],N=!1;for(let w=0;w<E.length;w++)f(E[w],S,w)===!0&&(N=!0);return N}return f(E,y,x)}function f(b,v,_){if(v[_]===void 0)return typeof b=="number"||typeof b=="boolean"?v[_]=b:ArrayBuffer.isView(b)?v[_]=b.slice():v[_]=b.clone(),!0;{let y=v[_];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return v[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(y.equals(b)===!1)return y.copy(b),!0}}return!1}function d(b){let v=b.uniforms,_=0,y=16;for(let x=0,S=v.length;x<S;x++){let N=Array.isArray(v[x])?v[x]:[v[x]];for(let w=0,A=N.length;w<A;w++){let I=N[w],L=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(v[x])||Array.isArray(I.value),O=_;for(let T=0,F=L.length;T<F;T++){let z=L[T],V=M(z,R),G=_%y,$=G%V.boundary,dt=G+$;_+=$,dt!==0&&y-dt<V.storage&&(_+=y-dt),T===0&&(O=_),_+=V.storage}let D=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new D((_-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let E=_%y;return E>0&&(_+=y-E),b.__size=_,b.__cache={},this}function M(b,v){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let v=b.target;v.removeEventListener("dispose",m),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function u(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:u}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function av(){return ai===null&&(ai=new Ds(sv,16,16,Zi,$n),ai.name="DFG_LUT",ai.minFilter=_n,ai.magFilter=_n,ai.wrapS=On,ai.wrapT=On,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var vl=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=f,m=new Set([zo,Bo,Oo]),u=new Set([yn,Kn,es,pr,No,Uo]),b=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},y=null,E=null,x=[],S=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,I=null,L=null,R=null,O=null;this._outputColorSpace=on;let D=0,T=0,F=null,z=-1,V=null,G=new He,$=new He,dt=null,X=new ee(0),rt=0,st=e.width,Q=e.height,K=1,vt=null,$t=null,It=new He(0,0,st,Q),Xt=new He(0,0,st,Q),te=!1,ft=new zi,Tt=new ao,bt=!1,Rt=!1,Mt=new Fe,Ht=new W,Wt=new He,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ae(){return F===null?K:1}let Y=n;function Re(P,Z){return e.getContext(P,Z)}let kt,ge,Pt,Oe,ie,ce,B,C,et,St,_t,Lt,Ft,pt,mt,Dt,H,gt,ht,Ot,Ct,Nt,jt;try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),Y===null){let Z="webgl2";if(Y=Re(Z,P),Y===null)throw Re(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(P){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),he("WebGLRenderer: "+P.message),P}function se(){kt=new _g(Y),kt.init(),Ct=new Q_(Y,kt),ge=new ag(Y,kt,t,Ct),Pt=new $_(Y,kt),ge.reversedDepthBuffer&&p&&Pt.buffers.depth.setReversed(!0),L=Y.createFramebuffer(),R=Y.createFramebuffer(),O=Y.createFramebuffer(),Oe=new yg(Y),ie=new O_,ce=new j_(Y,kt,Pt,ie,ge,Ct,Oe),B=new gg(w),C=new Sp(Y),Nt=new rg(Y,C),et=new vg(Y,C,Oe,Nt),St=new Sg(Y,et,C,Nt,Oe),gt=new Mg(Y,ge,ce),mt=new og(ie),_t=new F_(w,B,kt,ge,Nt,mt),Lt=new iv(w,ie),Ft=new z_,pt=new X_(kt),H=new ig(w,B,Pt,St,d,l),Dt=new K_(w,St,ge),jt=new rv(Y,Oe,ge,Pt),ht=new sg(Y,kt,Oe),Ot=new xg(Y,kt,Oe),Oe.programs=_t.programs,w.capabilities=ge,w.extensions=kt,w.properties=ie,w.renderLists=Ft,w.shadowMap=Dt,w.state=Pt,w.info=Oe}M!==yn&&(N=new Eg(M,e.width,e.height,o,r,s));let Et=new eh(w,Y);this.xr=Et,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize(st,Q,!1))},this.getSize=function(P){return P.set(st,Q)},this.setSize=function(P,Z,lt=!0){if(Et.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}st=P,Q=Z,e.width=Math.floor(P*K),e.height=Math.floor(Z*K),lt===!0&&(e.style.width=P+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(st*K,Q*K).floor()},this.setDrawingBufferSize=function(P,Z,lt){st=P,Q=Z,K=lt,e.width=Math.floor(P*lt),e.height=Math.floor(Z*lt),this.setViewport(0,0,P,Z)},this.setEffects=function(P){if(M===yn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Z=0;Z<P.length;Z++)if(P[Z].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(G)},this.getViewport=function(P){return P.copy(It)},this.setViewport=function(P,Z,lt,nt){P.isVector4?It.set(P.x,P.y,P.z,P.w):It.set(P,Z,lt,nt),Pt.viewport(G.copy(It).multiplyScalar(ae()).round())},this.getScissor=function(P){return P.copy(Xt)},this.setScissor=function(P,Z,lt,nt){P.isVector4?Xt.set(P.x,P.y,P.z,P.w):Xt.set(P,Z,lt,nt),Pt.scissor($.copy(Xt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(P){Pt.setScissorTest(te=P)},this.setOpaqueSort=function(P){vt=P},this.setTransparentSort=function(P){$t=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,lt=!0){let nt=0;if(P){let it=!1;if(F!==null){let Ut=F.texture.format;it=m.has(Ut)}if(it){let Ut=F.texture.type,Yt=u.has(Ut),Bt=H.getClearColor(),zt=H.getClearAlpha(),qt=Bt.r,fe=Bt.g,U=Bt.b;Yt?(b[0]=qt,b[1]=fe,b[2]=U,b[3]=zt,Y.clearBufferuiv(Y.COLOR,0,b)):(v[0]=qt,v[1]=fe,v[2]=U,v[3]=zt,Y.clearBufferiv(Y.COLOR,0,v))}else nt|=Y.COLOR_BUFFER_BIT}Z&&(nt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(nt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&Y.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),H.dispose(),Ft.dispose(),pt.dispose(),ce.dispose(),ie.dispose(),B.dispose(),St.dispose(),et.dispose(),Nt.dispose(),jt.dispose(),_t.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",vr),Et.removeEventListener("sessionend",va),li.stop()};function ne(P){P.preventDefault(),Oc("WebGLRenderer: Context Lost."),A=!0}function xe(){Oc("WebGLRenderer: Context Restored."),A=!1;let P=Oe.autoReset,Z=Dt.enabled,lt=Dt.autoUpdate,nt=Dt.needsUpdate,it=Dt.type;se(),Oe.autoReset=P,Dt.enabled=Z,Dt.autoUpdate=lt,Dt.needsUpdate=nt,Dt.type=it}function Gt(P){he("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ie(P){let Z=P.target;Z.removeEventListener("dispose",Ie),Ze(Z)}function Ze(P){En(P),ie.remove(P)}function En(P){let Z=ie.get(P).programs;Z!==void 0&&(Z.forEach(function(lt){_t.releaseProgram(lt)}),P.isShaderMaterial&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,lt,nt,it,Ut){Z===null&&(Z=de);let Yt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Bt=Ma(P,Z,lt,nt,it);Pt.setMaterial(nt,Yt);let zt=lt.index,qt=1;if(nt.wireframe===!0){if(zt=et.getWireframeAttribute(lt),zt===void 0)return;qt=2}let fe=lt.drawRange,U=lt.attributes.position,k=fe.start*qt,q=(fe.start+fe.count)*qt;Ut!==null&&(k=Math.max(k,Ut.start*qt),q=Math.min(q,(Ut.start+Ut.count)*qt)),zt!==null?(k=Math.max(k,0),q=Math.min(q,zt.count)):U!=null&&(k=Math.max(k,0),q=Math.min(q,U.count));let J=q-k;if(J<0||J===1/0)return;Nt.setup(it,nt,Bt,lt,zt);let j,tt=ht;if(zt!==null&&(j=C.get(zt),tt=Ot,tt.setIndex(j)),it.isMesh)nt.wireframe===!0?(Pt.setLineWidth(nt.wireframeLinewidth*ae()),tt.setMode(Y.LINES)):tt.setMode(Y.TRIANGLES);else if(it.isLine){let xt=nt.linewidth;xt===void 0&&(xt=1),Pt.setLineWidth(xt*ae()),it.isLineSegments?tt.setMode(Y.LINES):it.isLineLoop?tt.setMode(Y.LINE_LOOP):tt.setMode(Y.LINE_STRIP)}else it.isPoints?tt.setMode(Y.POINTS):it.isSprite&&tt.setMode(Y.TRIANGLES);if(it.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))tt.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let xt=it._multiDrawStarts,ct=it._multiDrawCounts,ot=it._multiDrawCount,ut=zt?C.get(zt).bytesPerElement:1,Jt=ie.get(nt).currentProgram.getUniforms();for(let yt=0;yt<ot;yt++)Jt.setValue(Y,"_gl_DrawID",yt),tt.render(xt[yt]/ut,ct[yt])}else if(it.isInstancedMesh)tt.renderInstances(k,J,it.count);else if(lt.isInstancedBufferGeometry){let xt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,ct=Math.min(lt.instanceCount,xt);tt.renderInstances(k,J,ct)}else tt.render(k,J)};function ga(P,Z,lt,nt){I!==null&&P.isNodeMaterial&&I.setObject(nt,P),bt===!0&&mt.setState(P,lt,!1),P.transparent===!0&&P.side===Me&&P.forceSinglePass===!1?(P.side=ln,P.needsUpdate=!0,Ii(P,Z,nt),P.side=Yi,P.needsUpdate=!0,Ii(P,Z,nt),P.side=Me):Ii(P,Z,nt)}this.compile=function(P,Z,lt=null){lt===null&&(lt=P),I!==null&&I.renderStart(P,Z,lt),E=pt.get(lt),E.init(Z),S.push(E),lt.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(E.pushLight(it),it.castShadow&&E.pushShadow(it))}),P!==lt&&P.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(E.pushLight(it),it.castShadow&&E.pushShadow(it))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Rt=this.localClippingEnabled,bt=mt.init(this.clippingPlanes,Rt),bt===!0&&mt.setGlobalState(this.clippingPlanes,Z),I!==null&&Dt.render(E.state.shadowsArray,lt,Z);let nt=new Set;return P.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ut=it.material;if(Ut)if(Array.isArray(Ut))for(let Yt=0;Yt<Ut.length;Yt++){let Bt=Ut[Yt];ga(Bt,lt,Z,it),nt.add(Bt)}else ga(Ut,lt,Z,it),nt.add(Ut)}),E=S.pop(),I!==null&&I.renderEnd(),nt},this.compileAsync=function(P,Z,lt=null){let nt=this.compile(P,Z,lt);return new Promise(it=>{function Ut(){if(nt.forEach(function(Yt){let zt=ie.get(Yt).currentProgram;(zt===void 0||zt.isReady())&&nt.delete(Yt)}),nt.size===0){it(P);return}setTimeout(Ut,10)}kt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let sn=null;function _a(P){sn&&sn(P)}function vr(){li.stop()}function va(){li.start()}let li=new cf;li.setAnimationLoop(_a),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(P){sn=P,Et.setAnimationLoop(P),P===null?li.stop():li.start()},Et.addEventListener("sessionstart",vr),Et.addEventListener("sessionend",va),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(P,Z);let lt=Et.enabled===!0&&Et.isPresenting===!0,nt=N!==null&&(F===null||lt)&&N.begin(w,F);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Z),Z=Et.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,Z,F),E=pt.get(P,S.length),E.init(Z),E.state.textureUnits=ce.getTextureUnits(),S.push(E),Mt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Tt.setFromArrayCamera(Z):ft.setFromProjectionMatrix(Mt,Bn,Z.reversedDepth),Rt=this.localClippingEnabled,bt=mt.init(this.clippingPlanes,Rt),y=Ft.get(P,x.length),y.init(),x.push(y),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Yt=w.xr.getDepthSensingMesh();Yt!==null&&Ki(Yt,Z,-1/0,w.sortObjects)}Ki(P,Z,0,w.sortObjects),y.finish(),I!==null&&I.updateLights(E.state.lightsArray),w.sortObjects===!0&&y.sort(vt,$t),ve=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ve&&H.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),bt===!0&&mt.beginShadows();let it=E.state.shadowsArray;if(Dt.render(it,P,Z),bt===!0&&mt.endShadows(),(nt&&N.hasRenderPass())===!1){let Yt=y.opaque,Bt=y.transmissive;if(E.setupLights(),Z.isArrayCamera){let zt=Z.cameras;if(Bt.length>0)for(let qt=0,fe=zt.length;qt<fe;qt++){let U=zt[qt];xa(Yt,Bt,P,U)}ve&&H.render(P);for(let qt=0,fe=zt.length;qt<fe;qt++){let U=zt[qt];ci(y,P,U,U.viewport)}}else Bt.length>0&&xa(Yt,Bt,P,Z),ve&&H.render(P),ci(y,P,Z)}F!==null&&T===0&&(ce.updateMultisampleRenderTarget(F),ce.updateRenderTargetMipmap(F)),nt&&N.end(w),P.isScene===!0&&P.onAfterRender(w,P,Z),Nt.resetDefaultState(),z=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],ce.setTextureUnits(E.state.textureUnits),bt===!0&&mt.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,I!==null&&I.renderEnd()};function Ki(P,Z,lt,nt){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Yt=Z.isArrayCamera?Tt:ft;if(!P.frustumCulled||P.intersectsFrustum(Yt)){nt&&Wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Mt);let Bt=St.update(P),zt=P.material;zt.visible&&y.push(P,Bt,zt,lt,Wt.z,null,Z)}}else if(P.isMesh||P.isLine||P.isPoints){let Yt=Z.isArrayCamera?Tt:ft;if(!P.frustumCulled||P.intersectsFrustum(Yt)){let Bt=St.update(P),zt=P.material;if(nt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Wt.copy(P.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Wt.copy(Bt.boundingSphere.center)),Wt.applyMatrix4(P.matrixWorld).applyMatrix4(Mt)),Array.isArray(zt)){let qt=Bt.groups;for(let fe=0,U=qt.length;fe<U;fe++){let k=qt[fe],q=zt[k.materialIndex];q&&q.visible&&y.push(P,Bt,q,lt,Wt.z,k,Z)}}else zt.visible&&y.push(P,Bt,zt,lt,Wt.z,null,Z)}}}let Ut=P.children;for(let Yt=0,Bt=Ut.length;Yt<Bt;Yt++)Ki(Ut[Yt],Z,lt,nt)}function ci(P,Z,lt,nt){let{opaque:it,transmissive:Ut,transparent:Yt}=P;E.setupLightsView(lt),bt===!0&&mt.setGlobalState(w.clippingPlanes,lt),nt&&Pt.viewport(G.copy(nt)),it.length>0&&$i(it,Z,lt),Ut.length>0&&$i(Ut,Z,lt),Yt.length>0&&$i(Yt,Z,lt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function xa(P,Z,lt,nt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[nt.id]===void 0){let k=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[nt.id]=new Cn(1,1,{generateMipmaps:!0,type:k?$n:yn,minFilter:wi,samples:Math.max(4,ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Ut=E.state.transmissionRenderTarget[nt.id],Yt=nt.viewport||G;Ut.setSize(Yt.z*w.transmissionResolutionScale,Yt.w*w.transmissionResolutionScale);let Bt=w.getRenderTarget(),zt=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(Ut),w.getClearColor(X),rt=w.getClearAlpha(),rt<1&&w.setClearColor(16777215,.5),w.clear(),ve&&H.render(lt);let fe=w.toneMapping;w.toneMapping=si;let U=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),E.setupLightsView(nt),bt===!0&&mt.setGlobalState(w.clippingPlanes,nt),$i(P,lt,nt),ce.updateMultisampleRenderTarget(Ut),ce.updateRenderTargetMipmap(Ut),kt.has("WEBGL_multisampled_render_to_texture")===!1){let k=!1;for(let q=0,J=Z.length;q<J;q++){let j=Z[q],{object:tt,geometry:xt,material:ct,group:ot}=j;if(ct.side===Me&&tt.layers.test(nt.layers)){let ut=ct.side;ct.side=ln,ct.needsUpdate=!0,Ci(tt,lt,nt,xt,ct,ot),ct.side=ut,ct.needsUpdate=!0,k=!0}}k===!0&&(ce.updateMultisampleRenderTarget(Ut),ce.updateRenderTargetMipmap(Ut))}w.setRenderTarget(Bt,zt,qt),w.setClearColor(X,rt),U!==void 0&&(nt.viewport=U),w.toneMapping=fe}function $i(P,Z,lt){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let it=0,Ut=P.length;it<Ut;it++){let Yt=P[it],{object:Bt,geometry:zt,group:qt}=Yt,fe=Yt.material;fe.allowOverride===!0&&nt!==null&&(fe=nt),Bt.layers.test(lt.layers)&&Ci(Bt,Z,lt,zt,fe,qt)}}function Ci(P,Z,lt,nt,it,Ut){I!==null&&it.isNodeMaterial&&I.setObject(P,it),P.onBeforeRender(w,Z,lt,nt,it,Ut),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),it.onBeforeRender(w,Z,lt,nt,P,Ut),it.transparent===!0&&it.side===Me&&it.forceSinglePass===!1?(it.side=ln,it.needsUpdate=!0,w.renderBufferDirect(lt,Z,nt,it,P,Ut),it.side=Yi,it.needsUpdate=!0,w.renderBufferDirect(lt,Z,nt,it,P,Ut),it.side=Me):w.renderBufferDirect(lt,Z,nt,it,P,Ut),P.onAfterRender(w,Z,lt,nt,it,Ut)}function xr(P){let Z=0;for(let lt of P)lt.texture!==null&&Z++;return Z}function Ii(P,Z,lt){Z.isScene!==!0&&(Z=de);let nt=ie.get(P),it=E.state.lights,Ut=E.state.shadowsArray,Yt=it.state.version,Bt=_t.getParameters(P,it.state,Ut,Z,lt,E.state.lightProbeGridArray),zt=_t.getProgramCacheKey(Bt),qt=nt.programs;nt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Z.environment:null,nt.fog=Z.fog;let fe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;nt.envMap=B.get(P.envMap||nt.environment,fe),nt.envMapRotation=nt.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",Ie),qt=new Map,nt.programs=qt,nt.programVariants=new Map);let U=qt.get(zt);if(U!==void 0){if(nt.currentProgram===U&&nt.lightsStateVersion===Yt)return Pi(P,Bt),U}else Bt.uniforms=_t.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,lt,Bt),P.onBeforeCompile(Bt,w),U=_t.acquireProgram(Bt,zt),qt.set(zt,U),nt.uniforms=Bt.uniforms;let k=nt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(k.clippingPlanes=mt.uniform),Pi(P,Bt),nt.needsLights=ji(P),nt.lightsStateVersion=Yt,nt.needsLights&&(k.ambientLightColor.value=it.state.ambient,k.lightProbe.value=it.state.probe,k.sunLights.value=it.state.sun,k.sunLightShadows.value=it.state.sunShadow,k.directionalLights.value=it.state.directional,k.directionalLightShadows.value=it.state.directionalShadow,k.spotLights.value=it.state.spot,k.spotLightShadows.value=it.state.spotShadow,k.rectAreaLights.value=it.state.rectArea,k.ltc_1.value=it.state.rectAreaLTC1,k.ltc_2.value=it.state.rectAreaLTC2,k.pointLights.value=it.state.point,k.pointLightShadows.value=it.state.pointShadow,k.hemisphereLights.value=it.state.hemi,k.sunShadowMatrix.value=it.state.sunShadowMatrix,k.sunShadowCascade.value=it.state.sunShadowCascade,k.directionalShadowMatrix.value=it.state.directionalShadowMatrix,k.spotLightMatrix.value=it.state.spotLightMatrix,k.spotLightMap.value=it.state.spotLightMap,k.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=xr(E.state.lightProbeGridArray),nt.currentProgram=U,nt.uniformsList=null,U}function ya(P,Z,lt,nt,it){let Ut=ie.get(P),Yt=Ut.currentProgram.id+","+nt+","+it,Bt=Ut.programVariants.get(Yt);return Bt===void 0?(Bt=Ii(P,Z,lt),Ut.programVariants.set(Yt,Bt)):(Ut.currentProgram=Bt,Ut.uniformsList=null,Ut.outputColorSpace=nt,Ut.toneMapping=it),Bt}function hi(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=ns.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Pi(P,Z){let lt=ie.get(P);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function Ma(P,Z,lt,nt,it){Z.isScene!==!0&&(Z=de),ce.resetTextureUnits();let Ut=Z.fog,Yt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?Z.environment:null,Bt=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ae.workingColorSpace,zt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,qt=B.get(nt.envMap||Yt,zt),fe=nt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,U=!!lt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),k=!!lt.morphAttributes.position,q=!!lt.morphAttributes.normal,J=!!lt.morphAttributes.color,j=si;nt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(j=w.toneMapping);let tt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,xt=tt!==void 0?tt.length:0,ct=ie.get(nt),ot=E.state.lights;if(bt===!0&&(Rt===!0||P!==V)){let Ce=P===V&&nt.id===z;mt.setState(nt,P,Ce)}let ut=!1,Jt=!1;nt.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==ot.state.version||it.isBatchedMesh&&ct.batching===!1||!it.isBatchedMesh&&ct.batching===!0||it.isBatchedMesh&&ct.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&ct.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&ct.instancing===!1||!it.isInstancedMesh&&ct.instancing===!0||it.isSkinnedMesh&&ct.skinning===!1||!it.isSkinnedMesh&&ct.skinning===!0||it.isInstancedMesh&&ct.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&ct.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&ct.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&ct.instancingMorph===!1&&it.morphTexture!==null||ct.envMap!==qt||nt.fog===!0&&ct.fog!==Ut||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==mt.numPlanes||ct.numIntersection!==mt.numIntersection)||ct.vertexAlphas!==fe||ct.vertexTangents!==U||ct.morphTargets!==k||ct.morphNormals!==q||ct.morphColors!==J||ct.morphTargetsCount!==xt||ct.numLightProbeGrids!==xr(E.state.lightProbeGridArray)?ut=!0:(ct.outputColorSpace!==Bt||ct.toneMapping!==j)&&(Jt=!0):(ut=!0,ct.__version=nt.version);let yt=ct.currentProgram;(ut===!0||Jt===!0)&&(yt=Jt===!0?ya(nt,Z,it,Bt,j):Ii(nt,Z,it),I&&nt.isNodeMaterial&&I.onUpdateProgram(nt,yt,ct));let At=!1,ue=!1,ye=!1,Kt=yt.getUniforms(),pe=ct.uniforms;if(Pt.useProgram(yt.program)&&(At=!0,ue=!0,ye=!0),nt.id!==z&&(z=nt.id,ue=!0),At||V!==P){Pt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Kt.setValue(Y,"projectionMatrix",P.projectionMatrix),Kt.setValue(Y,"viewMatrix",P.matrixWorldInverse);let De=Kt.map.cameraPosition;De!==void 0&&De.setValue(Y,Ht.setFromMatrixPosition(P.matrixWorld)),ge.logarithmicDepthBuffer&&Kt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Kt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),V!==P&&(V=P,ue=!0,ye=!0)}if(ct.needsLights&&(ot.state.sunShadowMap.length>0&&Kt.setValue(Y,"sunShadowMap",ot.state.sunShadowMap,ce),ot.state.directionalShadowMap.length>0&&Kt.setValue(Y,"directionalShadowMap",ot.state.directionalShadowMap,ce),ot.state.spotShadowMap.length>0&&Kt.setValue(Y,"spotShadowMap",ot.state.spotShadowMap,ce),ot.state.pointShadowMap.length>0&&Kt.setValue(Y,"pointShadowMap",ot.state.pointShadowMap,ce)),it.isSkinnedMesh){Kt.setOptional(Y,it,"bindMatrix"),Kt.setOptional(Y,it,"bindMatrixInverse");let Ce=it.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),Kt.setValue(Y,"boneTexture",Ce.boneTexture,ce))}it.isBatchedMesh&&(Kt.setOptional(Y,it,"batchingTexture"),Kt.setValue(Y,"batchingTexture",it._matricesTexture,ce),Kt.setOptional(Y,it,"batchingIdTexture"),Kt.setValue(Y,"batchingIdTexture",it._indirectTexture,ce),Kt.setOptional(Y,it,"batchingColorTexture"),it._colorsTexture!==null&&Kt.setValue(Y,"batchingColorTexture",it._colorsTexture,ce));let Ge=lt.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&gt.update(it,lt,yt),(ue||ct.receiveShadow!==it.receiveShadow)&&(ct.receiveShadow=it.receiveShadow,Kt.setValue(Y,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&Z.environment!==null&&(pe.envMapIntensity.value=Z.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=av()),ue){if(Kt.setValue(Y,"toneMappingExposure",w.toneMappingExposure),ct.needsLights&&hs(pe,ye),Ut&&nt.fog===!0&&Lt.refreshFogUniforms(pe,Ut),Lt.refreshMaterialUniforms(pe,nt,K,Q,E.state.transmissionRenderTarget[P.id]),ct.needsLights&&ct.numLightProbeGrids>0){let Ce=_,De=0;for(let Ye of E.state.lightProbeGridArray)Ye.texture!==null&&(Ce.textures[De]=Ye.texture,Ce.min[De]=Ye.boundingBox.min,Ce.max[De]=Ye.boundingBox.max,Ce.resolution[De]=Ye.resolution,De++);for(let Ye in Ce)Ce[Ye].length=De;pe.probesSH.value=Ce.textures,pe.probesMin.value=Ce.min,pe.probesMax.value=Ce.max,pe.probesResolution.value=Ce.resolution}ns.upload(Y,hi(ct),pe,ce)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ns.upload(Y,hi(ct),pe,ce),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Kt.setValue(Y,"center",it.center),Kt.setValue(Y,"modelViewMatrix",it.modelViewMatrix),Kt.setValue(Y,"normalMatrix",it.normalMatrix),Kt.setValue(Y,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Ce=nt.uniformsGroups;for(let De=0,Ye=Ce.length;De<Ye;De++){let an=Ce[De];jt.update(an,yt),jt.bind(an,yt)}}return yt}function hs(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.sunLights.needsUpdate=Z,P.sunLightShadows.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function ji(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,Z,lt){let nt=ie.get(P);nt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ie.get(P.texture).__webglTexture=Z,ie.get(P.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:lt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){let lt=ie.get(P);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(P,Z=0,lt=0){F=P,D=Z,T=lt;let nt=null,it=!1,Ut=!1;if(P){let Bt=ie.get(P);if(Bt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Y.FRAMEBUFFER,Bt.__webglFramebuffer),G.copy(P.viewport),$.copy(P.scissor),dt=P.scissorTest,Pt.viewport(G),Pt.scissor($),Pt.setScissorTest(dt),z=-1;return}else if(Bt.__webglFramebuffer===void 0)ce.setupRenderTarget(P);else if(Bt.__hasExternalTextures)ce.rebindTextures(P,ie.get(P.texture).__webglTexture,ie.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let fe=P.depthTexture;if(Bt.__boundDepthTexture!==fe){if(fe!==null&&ie.has(fe)&&(P.width!==fe.image.width||P.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(P)}}let zt=P.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ut=!0);let qt=ie.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[Z])?nt=qt[Z][lt]:nt=qt[Z],it=!0):P.samples>0&&ce.useMultisampledRTT(P)===!1?nt=ie.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?nt=qt[lt]:nt=qt,G.copy(P.viewport),$.copy(P.scissor),dt=P.scissorTest}else G.copy(It).multiplyScalar(K).floor(),$.copy(Xt).multiplyScalar(K).floor(),dt=te;if(lt!==0&&(nt=L),Pt.bindFramebuffer(Y.FRAMEBUFFER,nt)&&Pt.drawBuffers(P,nt),Pt.viewport(G),Pt.scissor($),Pt.setScissorTest(dt),it){let Bt=ie.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,lt)}else if(Ut){let Bt=Z;for(let zt=0;zt<P.textures.length;zt++){let qt=ie.get(P.textures[zt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+zt,qt.__webglTexture,lt,Bt)}}else if(P!==null&&lt!==0){let Bt=ie.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bt.__webglTexture,lt)}z=-1};function us(P){let Z=ie.get(P);return(Z.__readFormat!==P.format||Z.__readType!==P.type)&&(Z.__readFormat=P.format,Z.__readType=P.type,Z.__formatReadable=ge.textureFormatReadable(P.format),Z.__typeReadable=ge.textureTypeReadable(P.type)),Z}this.readRenderTargetPixels=function(P,Z,lt,nt,it,Ut,Yt,Bt=0){if(!(P&&P.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt){Pt.bindFramebuffer(Y.FRAMEBUFFER,zt);try{let qt=P.textures[Bt],fe=qt.format,U=qt.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let k=us(qt);if(k.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(k.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-nt&&lt>=0&&lt<=P.height-it&&Y.readPixels(Z,lt,nt,it,Ct.convert(fe),Ct.convert(U),Ut)}finally{let qt=F!==null?ie.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,lt,nt,it,Ut,Yt,Bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Yt!==void 0&&(zt=zt[Yt],Array.isArray(zt)&&(zt=zt[0])),zt)if(Z>=0&&Z<=P.width-nt&&lt>=0&&lt<=P.height-it){Pt.bindFramebuffer(Y.FRAMEBUFFER,zt);let qt=P.textures[Bt],fe=qt.format,U=qt.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let k=us(qt);if(k.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(k.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let q=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,q),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ut.byteLength,Y.STREAM_READ),Y.readPixels(Z,lt,nt,it,Ct.convert(fe),Ct.convert(U),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let J=F!==null?ie.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,J);let j=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Cu(Y,j,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,q),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ut),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(q),Y.deleteSync(j),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,lt=0){let nt=Math.pow(2,-lt),it=Math.floor(P.image.width*nt),Ut=Math.floor(P.image.height*nt),Yt=Z!==null?Z.x:0,Bt=Z!==null?Z.y:0;ce.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,lt,0,0,Yt,Bt,it,Ut),Pt.unbindTexture()},this.copyTextureToTexture=function(P,Z,lt=null,nt=null,it=0,Ut=0){let Yt,Bt,zt,qt,fe,U,k,q,J,j=P.isCompressedTexture?P.mipmaps[Ut]:P.image;if(lt!==null)Yt=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,zt=lt.isBox3?lt.max.z-lt.min.z:1,qt=lt.min.x,fe=lt.min.y,U=lt.isBox3?lt.min.z:0;else{let Kt=Math.pow(2,-it);Yt=Math.floor(j.width*Kt),Bt=Math.floor(j.height*Kt),P.isDataArrayTexture?zt=j.depth:P.isData3DTexture?zt=Math.floor(j.depth*Kt):zt=1,qt=0,fe=0,U=0}nt!==null?(k=nt.x,q=nt.y,J=nt.z):(k=0,q=0,J=0);let tt=Ct.convert(Z.format),xt=Ct.convert(Z.type),ct;Z.isData3DTexture?(ce.setTexture3D(Z,0),ct=Y.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ce.setTexture2DArray(Z,0),ct=Y.TEXTURE_2D_ARRAY):(ce.setTexture2D(Z,0),ct=Y.TEXTURE_2D),Pt.activeTexture(Y.TEXTURE0),Pt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Z.flipY),Pt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Pt.pixelStorei(Y.UNPACK_ALIGNMENT,Z.unpackAlignment);let ot=Pt.getParameter(Y.UNPACK_ROW_LENGTH),ut=Pt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Jt=Pt.getParameter(Y.UNPACK_SKIP_PIXELS),yt=Pt.getParameter(Y.UNPACK_SKIP_ROWS),At=Pt.getParameter(Y.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,j.width),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,j.height),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,qt),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,fe),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,U);let ue=P.isDataArrayTexture||P.isData3DTexture,ye=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let Kt=ie.get(P),pe=ie.get(Z),Ge=ie.get(Kt.__renderTarget),Ce=ie.get(pe.__renderTarget);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let De=0;De<zt;De++)ue&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ie.get(P).__webglTexture,it,U+De),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ie.get(Z).__webglTexture,Ut,J+De)),Y.blitFramebuffer(qt,fe,qt+Yt,fe+Bt,k,q,k+Yt,q+Bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(it!==0||P.isRenderTargetTexture||ie.has(P)){let Kt=ie.get(P),pe=ie.get(Z);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,R),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,O);for(let Ge=0;Ge<zt;Ge++)ue?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.__webglTexture,it,U+Ge):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Kt.__webglTexture,it),ye?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pe.__webglTexture,Ut,J+Ge):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pe.__webglTexture,Ut),it!==0?Y.blitFramebuffer(qt,fe,qt+Yt,fe+Bt,k,q,k+Yt,q+Bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):ye?Y.copyTexSubImage3D(ct,Ut,k,q,J+Ge,qt,fe,Yt,Bt):Y.copyTexSubImage2D(ct,Ut,k,q,qt,fe,Yt,Bt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ye?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D(ct,Ut,k,q,J,Yt,Bt,zt,tt,xt,j.data):Z.isCompressedArrayTexture?Y.compressedTexSubImage3D(ct,Ut,k,q,J,Yt,Bt,zt,tt,j.data):Y.texSubImage3D(ct,Ut,k,q,J,Yt,Bt,zt,tt,xt,j):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ut,k,q,Yt,Bt,tt,xt,j.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ut,k,q,j.width,j.height,tt,j.data):Y.texSubImage2D(Y.TEXTURE_2D,Ut,k,q,Yt,Bt,tt,xt,j);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,ot),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ut),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Jt),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,yt),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,At),Ut===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Y.generateMipmap(ct),Pt.unbindTexture()},this.initRenderTarget=function(P){ie.get(P).__webglFramebuffer===void 0&&ce.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ce.setTextureCube(P,0):P.isData3DTexture?ce.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ce.setTexture2DArray(P,0):ce.setTexture2D(P,0),Pt.unbindTexture()},this.resetState=function(){D=0,T=0,F=null,Pt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var yf={type:"change"},ih={type:"start"},Sf={type:"end"},Ml=new Mi,Mf=new gn,ov=Math.cos(70*Vn.DEG2RAD),Qe=new W,Mn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nh=1e-6,Sl=class extends ea{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:qn.ROTATE,TWO:qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Rn,this._lastTargetPosition=new W,this._quat=new Rn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $r,this._sphericalDelta=new $r,this._scale=1,this._panOffset=new W,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new W,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=hv.bind(this),this._onContextMenu=_v.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=vv.bind(this),this._interceptControlUp=xv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=Pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),r<-Math.PI?r+=Mn:r>Math.PI&&(r-=Mn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ml.origin.copy(this.object.position),Ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ml.direction))<ov?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ml.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nh||this._lastTargetPosition.distanceToSquared(this.target)>nh?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Qe.copy(r).sub(this.target);let s=Qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sf),this.state=Pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ih)}function fv(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function dv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sf))}function pv(i){this.enabled!==!1&&this._handleKeyDown(i)}function mv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qn.ROTATE:if(this.enableRotate===!1){this.state=Pe.NONE;break}this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case qn.PAN:if(this.enablePan===!1){this.state=Pe.NONE;break}this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(ih)}function gv(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function _v(i){this.enabled!==!1&&i.preventDefault()}function vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var rh=new gn,bl=new cr,ss=new wt,sh=new W,El=class extends Sl{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:kn.PAN,MIDDLE:kn.DOLLY,RIGHT:kn.ROTATE},this.touches={ONE:qn.PAN,TWO:qn.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;rh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();ss.x=(t.clientX-n.left)/n.width*2-1,ss.y=-((t.clientY-n.top)/n.height)*2+1,bl.setFromCamera(ss,this.object),bl.ray.intersectPlane(rh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();ss.x=(t.clientX-n.left)/n.width*2-1,ss.y=-((t.clientY-n.top)/n.height)*2+1,bl.setFromCamera(ss,this.object),bl.ray.intersectPlane(rh,sh)&&(sh.sub(this._panWorldStart),this._panOffset.copy(sh).negate(),this.update())}};var wl=class extends or{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new rn;t.deleteAttribute("uv");let e=new Vi({side:ln}),n=new Vi,r=new js(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Se(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ke(t,n,6),o=new Be;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(t,as(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,as(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,as(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new Se(t,as(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let p=new Se(t,as(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Se(t,as(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function as(i){return new Zs({color:0,emissive:16777215,emissiveIntensity:i})}function Ji(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let g=i[h],p=0,f=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in g.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(g.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in g.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(g.morphAttributes[d]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=g.index.count;else if(g.attributes.position!==void 0)d=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,g=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)g.push(f.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(g)}for(let h in s){let g=bf(s[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<g;++p){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][p]);let d=bf(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function bf(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new An(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let g=l/e;for(let p=0,f=h.count;p<f;p++)for(let d=0;d<e;d++){let M=h.getComponent(p,d);o.setComponent(p+g,d,M)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function wf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],g=["getX","getY","getZ","getW"],p=t*.5,f=Math.log10(1/t),d=Math.pow(10,f),M=p*d;for(let u=0;u<s;u++){let b=n?n.getX(u):u,v="";for(let _=0,y=o.length;_<y;_++){let E=o[_],x=i.getAttribute(E),S=x.itemSize;for(let N=0;N<S;N++)v+=`${Math.trunc(x[g[N]](b)*d+M)},`}v in e?h.push(e[v]):(l.push(b),e[v]=a,h.push(a),a++)}let m=i.clone();for(let u in i.attributes)m.setAttribute(u,Ef(i.attributes[u],l,c));for(let u in i.morphAttributes)m.morphAttributes[u]=i.morphAttributes[u].map(b=>Ef(b,l,c));return m.setIndex(h),m}function Ef(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var lh={aniso:8,scene:null};function Hn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function _e(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new Us(a);return o.colorSpace=on,o.anisotropy=lh.aniso,o.wrapS=o.wrapT=s?On:zr,o.repeat.set(n||1,r||1),o}function re(i,t){var e=new Vi(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function oh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function Af(i,t,e){var n=oh(t,i),r=oh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Tl=new ee;function Ue(){this.p=[],this.n=[],this.c=[]}Ue.prototype={tri:function(i,t,e,n){var r=Af(i,t,e);Tl.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Tl.r,Tl.g,Tl.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],g=[i,e,s],p=[i,n,r],f=[t,n,r],d=[t,n,s],M=[i,n,s];return this.quad(g,h,d,M,a),this.quad(c,l,p,f,a),this.quad(h,c,f,d,a),this.quad(l,g,M,p,a),this.quad(M,d,f,p,o||a),this.quad(l,c,h,g,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=oh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(p){return p/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],g=function(p,f,d){return[p[0]+l[0]*f+h[0]*d,p[1]+l[1]*f+h[1]*d,p[2]+l[2]*f+h[2]*d]};return this.quad(g(i,-1,-1),g(i,1,-1),g(t,1,-1),g(t,-1,-1),n),this.quad(g(i,1,-1),g(i,1,1),g(t,1,1),g(t,1,-1),n),this.quad(g(i,1,1),g(i,-1,1),g(t,-1,1),g(t,1,1),n),this.quad(g(i,-1,1),g(i,-1,-1),g(t,-1,-1),g(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new ze;t.setAttribute("position",new le(this.p,3)),t.setAttribute("normal",new le(this.n,3)),t.setAttribute("color",new le(this.c,3));var e=new Se(t,re("#ffffff",Object.assign({vertexColors:!0,side:Me,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Le(){this.p=[],this.n=[],this.u=[]}Le.prototype={tri:function(i,t,e,n,r,s){var a=Af(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new ze;e.setAttribute("position",new le(this.p,3)),e.setAttribute("normal",new le(this.n,3)),e.setAttribute("uv",new le(this.u,2));var n=new Se(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var ah=null,Tf={};function ma(i){return ah=ah||_e(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,7),t.fillRect(0,n-8,e,5);for(var r=4;r<e;r+=16)t.fillRect(r,0,5,n)},1,1),Tf[i]=Tf[i]||re(i,{map:ah,transparent:!0,depthWrite:!1,side:Me,roughness:.6})}function Xe(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var at=13,tn="#f1efea";var _r="#403c39",Dn="#d9822b",Rf="#c4232a";function Sn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#8b8174"),a.addColorStop(.45,"#5d5449"),a.addColorStop(1,"#423a32")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Ri(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Ri.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function g(O,D,T,F){Sn(s,h.x(O),h.y(F),(D-O)*r,(F-T)*r,n.dark)}function p(O,D,T,F,z){h.rect(O,D,T,F,z)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,p(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var f=o*.4;g(t-o/2,t-o/2+f-.2,l+2.6,l+8),g(t-o/2,t-o/2+f-.2,l+8.35,l+c),p(t-o/2+.3,t-o/2+f-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),g(t-o/2+f+.1,t+o/2,l+.1,l+8),g(t-o/2+f+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,p(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var d=o*.38,M=n.flip?t+o/2-d:t-o/2,m=n.flip?t-o/2:t-o/2+d+.45;g(M,M+d,l+2.7,l+7.7),g(M,M+d,l+8.15,l+c),g(M,M+d,l+.2,l+2.3),g(m,m+o-d-.45,l+.2,l+2.3),g(m,m+o-d-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,p(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),p(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var u=0;u<3;u++){var b=t-o/2+u*o/3+(u?.22:0),v=t-o/2+(u+1)*o/3-(u<2?.22:0);g(b,v,l+.2,l+2.3),g(b,v,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,p(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.36,y=t-_/2-.35,E=t+_/2+.35;g(t-o/2,y,l+.2,l+3.1),g(t-o/2,y,l+3.6,l+c),g(E,t+o/2,l+.2,l+3.1),g(E,t+o/2,l+3.6,l+c),g(t-_/2+.3,t+_/2-.3,l+.4,l+3.1),g(t-_/2+.3,t+_/2-.3,l+3.6,l+8.2),g(t-_/2+.3,t+_/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,p(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var x=o*.46,S=n.flip?t+o/2-x:t-o/2,N=n.flip?t-o/2:t-o/2+x+.4,w=o-x-.4;g(S+.35,S+x-.35,l+.4,l+3.1),g(S+.35,S+x-.35,l+3.6,l+8.2),g(S+.35,S+x-.35,l+8.8,l+c-.2),g(N,N+w,l+.2,l+3.1),g(N,N+w,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,p(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var A=n.md;A?(g(t-o/2,t+o/2,A+.2,n.y1),n.two?(g(t-o/2,t-.18,n.y0,A-.2),g(t+.18,t+o/2,n.y0,A-.2)):g(t-o/2,t+o/2,n.y0,A-.2)):(g(t-o/2,t-.18,n.y0,n.y1),g(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,p(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),g(t-o/2,t-.2,e+4,e+10.2),g(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,p(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var I=0;I<3;I++){var L=t-o/2+I*o/3+.18,R=L+o/3-.36;g(L,R,e+1,e+3.6),g(L,R,e+3.95,e+9),g(L,R,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,p(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),g(t-o/2,t-.15,e+1.8,e+8),g(t+.15,t+o/2,e+1.8,e+8),g(t-o/2,t-.15,e+8.35,e+10.8),g(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Sn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Sn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Sn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=Hn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return _e(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};function qi(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*at,l=new Ue,c={},h=new Be,g=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var p={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return p.add=function(f){return f?(f.userData=Object.assign({id:i.obj||t,part:t},f.userData),h.add(f),g.push(f),i.register(i.obj||t,f),f):null},p.rail=function(f){return c[f]=c[f]||new Le},p.sideU=function(f,d){return(f>0?d-.5:.5-d)*s},p.side=function(f,d,M,m){var u=new Ri(s,o,m||0,r);M(u);var b=null,v=new Le,_=o+(m||0),y={P:u,T:v,uv:function(E,x){return[E/s,x/_]},q:function(E,x,S,N,w){var A=function(L){return f>0?L-s/2:s/2-L},I=d+(f>0?w||0:-(w||0));v.quad([A(E),S,I],[A(x),S,I],[A(x),N,I],[A(E),N,I],y.uv(E,S),y.uv(x,S),y.uv(x,N),y.uv(E,N))},t:function(E,x,S,N){var w=function(I){return f>0?I-s/2:s/2-I},A=d+(f>0?N:-N);v.tri([w(E[0]),E[1],A],[w(x[0]),x[1],A],[w(S[0]),S[1],A],y.uv(E[0],E[1]),y.uv(x[0],x[1]),y.uv(S[0],S[1]))},done:function(E){p.add(v.mesh(re("#ffffff",Object.assign({map:u.tex(),side:Me,roughness:.7},E||{}))))}};return y},p.balcony=function(f,d,M,m,u,b,v,_){_=_||{};var y=f>0?d-s/2:s/2-d,E=f*a/2,x=f*(a/2+u),S=p.rail(v||n.rail||"#2f3133");l.box(y-m/2,y+m/2,M-1.3,M,Math.min(E,x),Math.max(E,x),b),Xe(S,[y-m/2,M,x-f*.2],[y+m/2,M,x-f*.2],4.7),_.open||(Xe(S,[y-m/2,M,E],[y-m/2,M,x],4.7),Xe(S,[y+m/2,M,E],[y+m/2,M,x],4.7))},p.fin=function(f,d,M,m,u,b,v){var _=f>0?d-s/2:s/2-d,y=f*a/2,E=f*(a/2+u);v=v||.9,l.box(_-v/2,_+v/2,M,m,Math.min(y,E),Math.max(y,E),b)},p.entrance=function(f,d,M,m){m=m||{};var u=f>0?d-s/2:s/2-d,b=f*a/2,v=m.d||7,_=m.w||12,y=function(x){return b+f*x},E=function(x,S,N,w,A,I,L,R){l.box(x,S,N,w,Math.min(y(A),y(I)),Math.max(y(A),y(I)),L,R)};E(u-_/2,u+_/2,M+11.2,M+12.1,0,v,m.canopy||"#2f3235"),m.posts&&(E(u-_/2,u-_/2+.7,M,M+11.2,v-.8,v,m.posts),E(u+_/2-.7,u+_/2,M,M+11.2,v-.8,v,m.posts)),E(u-_/2-1,u+_/2+1,M,M+1.1,0,v+.6,"#c9c5bc","#d9d5cc"),E(u-_/2-1,u+_/2+1,M,M+.55,v+.6,v+2.2,"#bdb9b0","#cfcbc2"),m.side&&(E(u-_/2-.2,u-_/2+.8,M,M+12,0,1.6,m.side),E(u+_/2-.8,u+_/2+.2,M,M+12,0,1.6,m.side))},p.roof=function(f){var d=f.x0===void 0?-s/2:f.x0,M=f.x1===void 0?s/2:f.x1,m=f.ov===void 0?3:f.ov,u=f.E||o,b=f.rh,v=1.1,_=new Le,y=a/2,E=b/y,x=u-m*E+.9,S=u+b+.9,N=d-(f.end0||0),w=M+(f.end1||0);function A(I,L,R,O,D){var T=Math.hypot(L[0]-I[0],L[1]-I[1],L[2]-I[2]),F=Math.hypot(O[0]-I[0],O[1]-I[1],O[2]-I[2]);_.quad(I,L,R,O,[0,0],[T/10,0],[T/10,F/10],[0,F/10]);var z=function(V){return[V[0],V[1]-.08,V[2]]};l.slab(z(I),z(L),z(R),z(O),v,D||f.edge||f.color,D||f.edge||"#5b5550")}[1,-1].forEach(function(I){var L=(f.gables||[]).filter(function(F){return F.sd===I}).sort(function(F,z){return F.x-z.x}),R=[N];L.forEach(function(F){F.kn!==void 0&&R.push(F.x-F.hw-.2,F.x+F.hw+.2)}),R.push(w);for(var O=0;O+1<R.length;O++){var D=O%2?y-.6:y+m,T=O%2?u+.6*E+.9:x;R[O+1]-R[O]>.3&&A([R[O],T,I*D],[R[O+1],T,I*D],[R[O+1],S,0],[R[O],S,0]),!(O%2)&&f.gutter&&l.box(R[O],R[O+1],x-1.5,x-.4,Math.min(I*(y+m),I*(y+m+.8)),Math.max(I*(y+m),I*(y+m+.8)),f.gutter)}L.forEach(function(F){var z=F.kn||0,V=F.h,G=I*(y+(F.kn===void 0?m+.8:5)),$=u+z+V+1.5,dt=I*Math.max(-y*.35,y-($-u)/E-1),X=V/F.hw,rt=3.2;if(F.kn&&[-1,1].forEach(function(Q){var K=F.x+Q*F.hw,vt=Math.max(0,y-z/E);l.tri([K,u,I*y],[K,u+z,I*y],[K,u+z,I*vt],F.col||"#46474a")}),[-1,1].forEach(function(Q){var K=$-X*(F.hw+rt),vt=I*Math.max(0,y-Math.max(0,K-u)/E-2);A([F.x+Q*(F.hw+rt),K,G],[F.x,$,G],[F.x,$,dt],[F.x+Q*(F.hw+rt),K,F.kn===void 0?dt:vt],F.edge)}),$>S+.4){var st=($-S)/X;l.tri([F.x-st,S-.2,dt],[F.x+st,S-.2,dt],[F.x,$,dt],f.color)}})}),p.add(_.mesh(re(f.color,{map:i.roofTex(f.tex||"tile"),side:Me,roughness:f.rough||.85,metalness:f.metal||0})))},p.end=function(f,d){var M=f*s/2*1,m=d.E||o,u=d.rh||0,b=-e.z,v=[M,b,a/2],_=[M,b,-a/2],y=[M,m,-a/2],E=[M,m+u,0],x=[M,m,a/2];if(l.quad(v,_,y,x,d.col),u&&l.tri(y,E,x,d.col),d.plinth){var S=M+f*.15;l.quad([S,b,a/2],[S,b,-a/2],[S,d.ph||8,-a/2],[S,d.ph||8,a/2],d.plinth)}if(d.num){var N=new Se(new xn(13,9.75),re("#ffffff",{map:i.numTex(d.num),transparent:!0,side:Me}));N.position.set(M+f*.5,m-6,d.nz===void 0?a/2-13:d.nz),N.rotation.y=f*Math.PI/2,N.castShadow=!1,N.userData.keep=1,p.add(N)}if(d.par&&[-1,1].forEach(function(I){var L=u/(a/2);l.slab([M-f*2.4,m+2.4-L*2,I*(a/2+2)],[M+f*.4,m+2.4-L*2,I*(a/2+2)],[M+f*.4,m+u+2.4,0],[M-f*2.4,m+u+2.4,0],3,d.par)}),d.ladder){var w=d.ladder;[-1.2,1.2].forEach(function(I){l.box(M+f*1.2-.15,M+f*1.2+.15,at*.9,m+u*.6+5,w+I-.15,w+I+.15,"#4a4d50")});for(var A=at;A<m+6;A+=2)l.box(M+f*1.2-.12,M+f*1.2+.12,A,A+.25,w-1.2,w+1.2,"#4a4d50")}},p.chimney=function(f,d,M,m,u,b,v){var _=(n.rh||14)/(a/2),y=o+(n.rh||14)-Math.abs(d)*_;if(l.box(f-M/2,f+M/2,y-6,y+u,d-m/2,d+m/2,b),l.box(f-M/2-.5,f+M/2+.5,y+u,y+u+.9,d-m/2-.5,d+m/2+.5,v||"#3a3634"),i.brick&&b==="#8a5a48")for(var E=-M/2+.8;E<M/2;E+=1.6)l.box(f+E-.2,f+E+.2,y-5,y+u,d-m/2-.12,d+m/2+.12,"#5d3b30")},p.terraces=function(f,d,M,m){m=m||{};var u=m.y||0,b=f*a/2,v=function(_,y,E,x,S,N,w,A){var I=b+f*S,L=b+f*N;l.box(Math.min(_,y),Math.max(_,y),E,x,Math.min(I,L),Math.max(I,L),w,A)};d.forEach(function(_){var y=p.sideU(f,_[0]),E=p.sideU(f,_[1]),x=Math.max(1,Math.round(Math.abs(E-y)/(m.step||16)));v(y,E,u,u+.9,0,m.deck||5,"#b9b2a6",m.deckC||"#cdbfa8"),m.grass&&v(y,E,u,u+.85,m.deck||5,M,"#6d9a4a","#79a854");for(var S=0;S<=x;S++){var N=y+(E-y)*S/x;v(N-.35,N+.35,u,u+(m.ph||5),0,m.pd||M,m.part||"#e9e7e2")}m.hedge&&v(y,E,u,u+m.hedge,M-2.8,M,"#47702f","#5a8a3a"),m.front&&Xe(p.rail(m.front),[y,u+.8,b+f*M],[E,u+.8,b+f*M],m.fh||4.6)})},p.cage=function(f,d,M,m){var u=f*s/2,b="#34373a",v=function(x){return u+f*x},_=function(x,S,N,w,A,I){l.box(Math.min(v(x),v(S)),Math.max(v(x),v(S)),N,w,A,I,b)};[-1.1,1.1].forEach(function(x){_(1,1.35,M,m,d+x-.16,d+x+.16)});for(var y=M+1;y<m;y+=1.5)_(1.05,1.25,y,y+.22,d-1.1,d+1.1);for(var E=M+8;E<=m;E+=3.4)_(1,4,E,E+.3,d-1.7,d-1.45),_(1,4,E,E+.3,d+1.45,d+1.7),_(3.8,4.05,E,E+.3,d-1.7,d+1.7);[-1.6,0,1.6].forEach(function(x){_(3.8,4.05,M+8,m,d+x-.12,d+x+.12)})},p.fire=function(f,d,M,m){var u=f*s/2,b="#2f3235",v=function(E){return u+f*E},_=5.4,y=p.rail("#2f3235");m.forEach(function(E,x){if(l.box(Math.min(v(.2),v(_)),Math.max(v(.2),v(_)),E-.5,E,d,M,b),Xe(y,[v(_),E,d],[v(_),E,M],4.6),Xe(y,[v(.4),E,d],[v(_),E,d],4.6),Xe(y,[v(.4),E,M],[v(_),E,M],4.6),[d+1.5,M-1.5].forEach(function(R){l.bar([v(.2),E-6,R],[v(_-.6),E-.4,R],.45,b)}),x){for(var S=m[x-1],N=9,w=0;w<N;w++){var A=(w+.5)/N,I=d+3+(M-d-6)*A,L=S+(E-S)*A;l.box(Math.min(v(2.6),v(_-.2)),Math.max(v(2.6),v(_-.2)),L,L+.35,I-.9,I+.9,b)}[2.5,_-.1].forEach(function(R){l.bar([v(R),S,d+3],[v(R),E,M-3],.5,b)}),Xe(y,[v(_),S,d+3],[v(_),E,M-3],4.4)}})},p.stack=function(f,d,M,m,u,b,v,_){var y=a/2,E=n.rh,x=d*(M-u/2),S=d*(M+u/2),N=o+E*(1-(M+u/2)/y)-1,w=o+E+b;if(l.box(f-m/2,f+m/2,N,w,Math.min(x,S),Math.max(x,S),v),l.box(f-m/2-.5,f+m/2+.5,w,w+.8,Math.min(x,S)-.5,Math.max(x,S)+.5,_||"#26262a"),n.plank)for(var A=x;Math.abs(A-x)<u;A+=d*1.5)[-1,1].forEach(function(L){l.box(f+L*m/2-.12,f+L*m/2+.12,N,w,Math.min(A,A+d*.5),Math.max(A,A+d*.5),n.plank)});if(n.plank)for(var I=-m/2+.4;I<m/2;I+=1.3)[x,S].forEach(function(L){l.box(f+I,f+I+.5,N,w,L-.12,L+.12,n.plank)})},p.party=function(f,d,M){var m=a/2,u=n.rh,b=2.4,v=u/m;[-1,1].forEach(function(_){l.slab([f-d/2,o-b*v+2.6,_*(m+b)],[f+d/2,o-b*v+2.6,_*(m+b)],[f+d/2,o+u+2.8,0],[f-d/2,o+u+2.8,0],2.2,M)})},p.strip=function(f,d,M,m,u,b,v){var _=(d+M)/2,y=f>0?d-s/2:s/2-d,E=f>0?M-s/2:s/2-M,x=f*a/2,S=f*(a/2+u);l.box(Math.min(y,E),Math.max(y,E),m-1.3,m,Math.min(x,S),Math.max(x,S),b);var N=p.rail(v||n.rail||"#2f3133");Xe(N,[y,m,S-f*.2],[E,m,S-f*.2],4.7),[y,E].forEach(function(w){Xe(N,[w,m,x],[w,m,S],4.7)})},p.boards=function(f,d,M,m,u,b){var v=p.sideU(f,d),_=p.sideU(f,M),y=f*(a/2+m);if(v>_){var E=v;v=_,_=E}l.box(v,_,u,u+1.4,y-.5,y+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(w){l.box(v,_,u+w,u+w+.75,y-.2,y+.2,b)});for(var x=0,S=Math.max(1,Math.round((_-v)/9));x<=S;x++){var N=v+(_-v)*x/S;l.box(N-.3,N+.3,u,u+6.2,y-.4,y+.4,b)}},p.done=function(){return p.add(l.mesh()),Object.keys(c).forEach(function(f){var d=c[f].mesh(ma(f),!1);d.receiveShadow=!1,d.userData.keep=1,p.add(d)}),{group:h,meshes:g,top:o+(n.rh||14)}},p}function ls(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var g=t+h[0]-h[1]/2,p=t+h[0]+h[1]/2,f=Math.min(c(g-t),r+17),d=Math.min(c(p-t),r+17),M=r+(h[2]?.7:1.4);function m(v){n.beginPath(),n.moveTo(i.x(g+v),i.y(M+v)),n.lineTo(i.x(p-v),i.y(M+v)),n.lineTo(i.x(p-v),i.y(d-v)),n.lineTo(i.x(g+v),i.y(f-v)),n.closePath()}m(0),n.fillStyle=l,n.fill(),n.save(),m(.45),n.clip(),Sn(n,i.x(g),i.y(Math.max(f,d)),h[1]*i.S,(Math.max(f,d)-M)*i.S,e.dark),n.restore();var u=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(f,d)-1.6;i.rect(u-.22,u+.22,M,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(g,p,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(g,p,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function cs(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function os(i,t,e,n){return{H:i,hw:31,kn:4.8,gh:12.4,col:e||_r,acc:t||Dn,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function yv(i,t,e){var n=qi(i,t,e,{rail:"#57514c",floors:5,rh:15,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(p){p.rect(0,r,0,s,_r);var f=a.map(function(d,M){return[M?(a[M-1]+d)/2:0,M<13?(d+a[M+1])/2:1]});a.forEach(function(d,M){o[M]||p.rect(f[M][0]*r,f[M][1]*r,at,at*4,tn),(M===6||M===7)&&p.rect(f[M][0]*r,f[M][1]*r,at*2,at*3,Dn)}),a.forEach(function(d,M){for(var m=0;m<5;m++)(m||M>2)&&p.opening("d",d*r,m*at,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(p,f){for(var d=1;d<5;d++)d===1&&f<3||n.balcony(1,p*r,d*at+.6,12.6,o[f]?4:5.4,o[f]?"#4b4744":f===3||f===10?Dn:"#ece9e4")}),[1,5,8,12].forEach(function(p){[-1,1].forEach(function(f){n.fin(1,a[p]*r+f*6.8,p===1?at:0,s,2.6,"#38342f",1.4)})}),ch(n,i,-r/2-4,Al(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9}),Xe(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Al(r),12.6,n.zs+8.6],4.7),Xe(n.rail("#2f3133"),[Al(r),12.6,n.zs],[Al(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],g=n.side(-1,n.zy,function(p){p.rect(0,r,0,s,_r),p.rect(0,r,at,at*4,tn),c.forEach(function(f,d){for(var M=d===3||d===10,m=0;m<5;m++)M?m&&p.opening("t",f*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:m*at+1,y1:m*at+11,md:m*at+4.6,two:1}):p.opening("d",f*r,m*at,{frame:"#f4f4f2",dark:2});M&&p.door(f*r,0,{portal:"#ffffff"})}),h.forEach(function(f){ls(p,f*r,os(s))})},18);return g.q(0,r,0,s,0),h.forEach(function(p){cs(g,p*r,os(s),.2),n.balcony(-1,p*r,s+.4,23,6,Dn),n.fin(-1,p*r,s,s+11,5.8,Dn,1.4)}),g.done(),c.forEach(function(p,f){if(f===3||f===10){n.entrance(-1,p*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var d=1;d<5;d++)n.balcony(-1,p*r,d*at+.6,12.6,5.4,f===2||f===4?Dn:f>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:15,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:h.map(function(p){return{sd:-1,x:n.sideU(-1,p),hw:31,h:12.4,kn:4.8,edge:"#8f877e",col:_r}})}),[-1,1].forEach(function(p){n.end(p,{col:"#e9e8e6",rh:15,plinth:"#4a4644",ph:p<0?.1:9,num:"43",par:"#55504c"})}),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(p,f){n.stack(p[0]*r,1,p[1],2.8,p[2],5.5,"#9a7a63","#4a4039"),f%3!==1&&n.stack(p[0]*r+4.6,1,p[1]-3,2.8,p[2]*.55,6.5,"#9a7a63","#4a4039"),n.stack(p[0]*r+1.5,-1,9,2.8,f%2?9:6,5.5,"#9a7a63","#4a4039")}),n.done()}function Al(i){return-i/2+.212*i}function ch(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,g=i.S,p=o>a?1:-1,f=function(u){return _e(Math.max(64,Math.round(u*g)),Math.round(h*g),function(b,v,_){b.fillStyle=l.fascia,b.fillRect(0,0,v,_);var y=l.fh*g;Sn(b,0,y,v,_-y-.7*g,!0),b.fillStyle=l.frame||"#26282b";for(var E=0;E<=u;E+=l.mull)b.fillRect(E*g-g*.25,y,g*.5,_);b.fillRect(0,y+(_-y)*.24,v,g*.35),b.fillRect(0,_-.8*g,v,g),l.draw&&u>40&&l.draw(b,g,u,h)},1,1,!0)},d=new Le;d.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(d.mesh(re("#ffffff",{map:f(c),roughness:.35,metalness:.15,side:Me})));var M=new Le,m=Math.abs(o-a);[e,n].forEach(function(u){M.quad([u,r,a],[u,r,o],[u,s,o],[u,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(M.mesh(re("#ffffff",{map:f(m),roughness:.35,metalness:.15,side:Me}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function Mv(i,t,e){var n=qi(i,t,e,{rail:"#57514c",floors:5,rh:15,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(m){m.rect(0,r,0,s,_r),m.rect(0,r,at,at*4,tn),a.forEach(function(u,b){for(var v=0;v<5;v++)o[b]?v&&m.opening("t",u*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:v*at+1,y1:v*at+11,md:v*at+4.6,two:1}):m.opening("d",u*r,v*at,{frame:"#f4f4f2",dark:2,w:7});o[b]&&m.door(u*r,0,{portal:"#ffffff"})}),c.forEach(function(u){ls(m,u*r,os(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(m){cs(h,m*r,os(s),.2),n.balcony(1,m*r,s+.4,23,6,Dn),n.fin(1,m*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(m,u){if(o[u]){n.entrance(1,m*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,m*r,b*at+.6,12.4,5.4,l[u]?Dn:b===4&&u<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var g="t d p d t d p d t d p d t".split(" "),p=[];g.forEach(function(m){for(var u=m==="t"?3:m==="p"?2:1,b=0;b<u;b++)p.push([m,b])});var f=p.length,d=r/f,M=n.side(-1,n.zy,function(m){m.rect(0,r,0,s,_r),p.forEach(function(u,b){u[0]!=="d"&&m.rect(b*d,(b+1)*d,at,at*4,tn),u[0]==="p"&&m.rect(b*d,(b+1)*d,at*2,at*3,Dn)}),p.forEach(function(u,b){for(var v=0;v<5;v++)m.opening("d",(b+.5)*d,v*at,{frame:"#f4f4f2",dark:2,w:7})})});return M.q(0,r,0,s,0),M.done(),p.forEach(function(m,u){for(var b=1;b<5;b++)n.balcony(-1,(u+.5)*d,b*at+.6,11.8,m[0]==="d"?4:5.4,m[0]==="d"?"#4b4744":m[0]==="t"&&m[1]===1?Dn:"#ece9e4");m[0]==="d"&&[0,1].forEach(function(v){n.fin(-1,(u+v)*d,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:d,deck:6,grass:1,ph:5}),n.roof({rh:15,ov:4,color:"#cfa987",edge:"#aaa197",end0:.5,end1:.5,gables:c.map(function(m){return{sd:1,x:n.sideU(1,m),hw:31,h:12.4,kn:4.8,edge:"#8f877e",col:_r}})}),[-1,1].forEach(function(m){n.end(m,{col:"#e9e8e6",rh:15,plinth:"#6d6660",ph:at,num:"45",par:"#55504c"})}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(m,u){var b=u%3?15:9;n.stack(m*r,-1,b/2+4,2.8,b,5.5,"#9a7a63","#4a4039"),u%2&&n.stack(m*r+4.6,-1,6,2.8,8,6.5,"#9a7a63","#4a4039"),[1,5,9].includes(u)||n.stack(m*r+2,1,7,2.8,7,5.5,"#9a7a63","#4a4039")}),n.done()}function Sv(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=qi(i,t,o,{floors:4,rh:15}),h=c.L;c.group.position.y+=0;var g=c.H,p="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var f="#e6e3de",d="#77716b",M="#b9652a",m=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function u(T,F,z){var V=F[1];T.opening(V==="v"?"v":"a",F[0]*h,z*at,{frame:f,dark:2,flip:V==="b"})}var b=c.side(1,c.zs,function(T){T.rect(0,h,0,g,tn),T.rect(.7144*h,.779*h,at,at*3,M),m.forEach(function(F){for(var z=0;z<4;z++)u(T,F,z)})});b.q(0,h,0,g,0),b.done();function v(T,F,z){for(var V=0;V<4;V++){for(var G=V*at+.6,$=0;$+1<F.length;$++)c.balcony(T,(F[$]+F[$+1])/2*h,G,(F[$+1]-F[$])*h,5.4,V&&z[$]?Dn:"#f1efea",d,{open:1});[F[0],F[F.length-1]].forEach(function(X,rt){var st=X*h+(rt?-.15:.15),Q=T>0?st-h/2:h/2-st;Xe(c.rail(d),[Q,G,T*n/2],[Q,G,T*(n/2+5.4)],4.7)})}for(var dt=1;dt+1<F.length;dt++)c.fin(T,F[dt]*h,0,g,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,at,at*3+.6,5.6,M,1.3),c.fin(1,.7144*h,at,at*3,5.2,M,.8),c.fin(1,.779*h,at,at*3,5.2,M,.8);var _=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],y=[.292,.72],E=c.side(-1,c.zy,function(T){T.rect(0,h,0,g,tn),[[.2423,.295],[.7207,.772]].forEach(function(F){T.rect(F[0]*h,F[1]*h,0,g,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(F){T.stripes(F[0]*h,F[1]*h,0,g,p,"#443829",1.4)}),_.forEach(function(F){for(var z=0;z<4;z++)if(F[1]==="s"){var V=F[0]*h,G=z*at+1.6;T.rect(V-2.9,V+2.9,G,G+7.6,f),Sn(T.g,T.x(V-2.5),T.y(G+7.2),2.3*T.S,6.8*T.S,2),Sn(T.g,T.x(V+.2),T.y(G+7.2),2.3*T.S,6.8*T.S,2)}else u(T,F,z)}),y.forEach(function(F){ls(T,F*h,os(g,Dn,tn,f))})},18);E.q(0,h,0,g,0),y.forEach(function(T){cs(E,T*h,os(g),.2),c.balcony(-1,T*h,g+.4,31,6.4,"#f1efea",d),c.fin(-1,T*h,g,g+12,6,Dn,1.4)}),E.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,at*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15,ov:4.5,color:"#cfa987",edge:"#6f665d",end0:.5,end1:.5,gables:y.map(function(T){return{sd:-1,x:c.sideU(-1,T),hw:31,h:12.4,kn:4.8,edge:"#8f877e",col:tn}})}),[-1,1].forEach(function(T){c.end(T,{col:"#eceae6",rh:15,plinth:"#7d746c",ph:-l+4,num:"41",par:"#8b8278"})}),[-.44,-.32,-.19,.07,.2,.32,.44].forEach(function(T,F){c.chimney(T*h,7,3,9,7,"#9a9590","#54504c"),c.chimney(T*h+4.4,-7,3,6,7,"#9a9590","#54504c")});var x=_e(Math.round(h*c.S),Math.round(l*c.S),function(T,F,z){var V={S:c.S,H:l,top:0,g:T,x:Ri.prototype.x,y:Ri.prototype.y,rect:Ri.prototype.rect,door:Ri.prototype.door};V.rect(0,h,0,l,"#7d746c");function G($,dt){V.rect($*h-dt/2-.4,$*h+dt/2+.4,5.6,13.4,f),Sn(T,V.x($*h-dt/2),V.y(13),dt*c.S,7*c.S,2),V.rect($*h-.2,$*h+.2,5.6,13.4,f)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function($){V.rect($[0]*h,$[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function($){V.rect($[0]*h,$[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function($){G($,6)}),V.rect(.155*h,.22*h,0,15,"#6b523c"),V.rect(.715*h,.775*h,0,16,"#e6a22e"),V.door(.19*h,0,{portal:"#d9d6d1",h:11}),V.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),S=new Le;S.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(S.mesh(re("#ffffff",{map:x,side:Me}))),[[.19,"#ffffff"],[.745,"#ffffff"]].forEach(function(T){c.entrance(-1,T[0]*h,-l,{canopy:"#ffffff",w:21,d:10,posts:T[0]<.5?"#6b523c":"#e6a22e"})});var N=c.zs+e.wid-n,w=-l,A=24,I=_e(2048,Math.round(A*2048/h),function(T,F,z){var V=F/h,G=function(X){return z-X*V};T.fillStyle="#62564b",T.fillRect(0,0,F,z),T.fillStyle="#4b423a";for(var $=0;$<F;$+=15*V)T.fillRect($,0,2,z);T.fillRect(0,G(18.6),F,2),Sn(T,0,G(13.4),F,12.6*V,3),T.fillStyle="#3f3833";for(var dt=0;dt<=26;dt++)T.fillRect(dt*F/26-2,G(13.4),dt%4?4:16,13.4*V);T.fillRect(0,G(13.6),F,5),T.fillRect(0,G(10.6),F,3),[[.29,.365],[.47,.495]].forEach(function(X){T.fillStyle="#8a6440",T.fillRect(X[0]*F,G(13.4),(X[1]-X[0])*F,13.4*V),T.fillStyle="rgba(50,30,15,.35)";for(var rt=0;rt<13;rt+=1)T.fillRect(X[0]*F,G(rt),(X[1]-X[0])*F,2)}),[[.44,0],[.8,1],[.93,1]].forEach(function(X){T.fillStyle="#d7dadb",T.strokeStyle="#cfd3d4",T.lineWidth=3,T.strokeRect(X[0]*F,G(10),8*V,10*V),T.fillRect(X[0]*F+4*V,G(10),2,10*V)}),T.fillStyle="#f4f4f2",T.font="700 "+4.6*V+"px Arial, sans-serif",T.textAlign="right",T.textBaseline="middle",T.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",F*.985,G(18.8))},1,1,!0),L=new Le,R=_e(1024,192,function(T,F,z){var V=z/A;T.fillStyle="#62564b",T.fillRect(0,0,F,z),Sn(T,0,z-13.4*V,F,12.6*V,3),T.fillStyle="#3f3833";for(var G=0;G<=8;G++)T.fillRect(G*F/8-4,z-13.4*V,8,z);T.fillRect(0,z-13.6*V,F,5)},1,1,!0);L.quad([-h/2,w,N],[h/2,w,N],[h/2,w+A,N],[-h/2,w+A,N],[0,0],[1,0],[1,1],[0,1]),c.add(L.mesh(re("#ffffff",{map:I,roughness:.4,metalness:.1,side:Me})));var O=new Le;[-1,1].forEach(function(T){O.quad([T*h/2,w,c.zs-1],[T*h/2,w,N],[T*h/2,w+A,N],[T*h/2,w+A,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(O.mesh(re("#ffffff",{map:R,roughness:.4,metalness:.1,side:Me}))),c.sol.quad([-h/2,w+A-4,c.zs],[h/2,w+A-4,c.zs],[h/2,w+A-4,N],[-h/2,w+A-4,N],"#5d534b"),c.sol.box(-h/2,h/2,w+A-4,w+A,N-1.4,N-.1,"#6b5f54"),[-1,1].forEach(function(T){c.sol.box(T*h/2-.7,T*h/2+.7,w+A-4,w+A,c.zs,N-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,w+A-1,w+A+8,N-14,N-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(T){c.sol.box(T[0],T[0]+14,w+A-4,w+A+1.5,c.zs+T[1],c.zs+T[1]+8,"#a7abad")});var D=new Se(new xn(33,12.4),re("#ffffff",{map:_e(512,192,function(T,F,z){T.clearRect(0,0,F,z),T.fillStyle="#e3231a",T.font="italic 900 190px Arial, sans-serif",T.textAlign="center",T.textBaseline="middle",T.fillText("\u0410\u0422\u0411",F/2,z*.54)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return D.position.set(h/2-20,w+A+4.6,N+.5),D.userData.keep=1,c.add(D),[-.075,.32].forEach(function(T){c.sol.box(T*h-8,T*h+8,w,w+.7,N,N+5,"#cbc6bc","#d8d3c9")}),c.done()}var bv={frame:"#f7f7f5",dark:4};function cn(i){return Object.assign({},bv,i)}function Ev(i,t,e){var n=qi(i,t,e,{floors:4,rh:13}),r=n.L,s=n.H,a=n.W,o="#f7f7f5",l="#454a52",c=16,h=33,g="#f1efea",p=[["e",.155,1],["h",.21],["r",.272],["h",.33],["c",.39],["h",.45,1],["h",.527,1],["c",.59],["h",.654],["r",.724],["h",.8],["e",.873,1],["c",.955]];function f(L,R){for(var O=0;O<4;O++)L.opening("e",R*r,O*at+.3,cn({w:8.8,hh:10.6}))}var d=n.side(1,n.zs,function(L){L.rect(0,r,0,s,tn),[[.126,.186],[.424,.484],[.494,.556],[.838,.915]].forEach(function(O){L.rect(O[0]*r,O[1]*r,at*3,s,l),L.rect(O[0]*r,O[1]*r,0,at-1,l)}),p.forEach(function(O){var D=O[1]*r;if(O[0]==="r")for(var T=1;T<4;T++)L.rect(D-6.6,D+6.6,T*at,T*at+12.2,Rf)}),L.rect(.768*r,.776*r,at*2,s,"#e8c420"),p.forEach(function(O){if(O[0]==="c")return f(L,O[1]);for(var D=0;D<4;D++)L.opening(O[0]==="h"?"h":"e",O[1]*r,D*at,cn({w:O[0]==="h"?7.4:9.6}))});for(var R=0;R<5;R++)R===4&&L.rect(c,h,s,s+9,tn),L.opening("e",.108*r,R*at+.3,cn({w:8.8,hh:R===4?7.4:10.6}))},9);d.q(c,r,0,s,0),d.q(c,h,s,s+9,1.8),d.q(c,h,0,s,1.8),p.forEach(function(L){var R=L[1]*r;L[0]==="c"&&(d.q(R-7,R+7,0,s-1.2,2.4),n.sol.box(R-r/2-7,R-r/2+7,0,s-1.25,n.zs,n.zs+2.35,tn))}),[[.1475,.241],[.2425,.302],[.3035,.358],[.422,.482],[.496,.556],[.624,.69],[.6915,.7575],[.759,.922]].forEach(function(L){for(var R=1;R<4;R++)n.strip(1,L[0]*r,L[1]*r,R*at+.5,5.2,g)}),d.done(),ch(n,i,-r/2+2,-r/2+.37*r,-13,0,n.zs-1,n.zs+7,{fascia:"#26292c",fh:2.6,mull:7,draw:function(L,R,O){[[.18,7],[.55,7],[.8,7]].forEach(function(D){["#3aa0dc","#e8463c","#f2b52c","#7a5bb0"].forEach(function(T,F){L.fillStyle=T,L.fillRect((D[0]*O+F*3)*R,.9*R,3*R,.8*R)})}),L.fillStyle="#d8202a",L.fillRect(4*R,.3*R,13*R,2*R),L.fillStyle="#ffffff",L.font="700 "+1.6*R+"px Arial",L.textBaseline="middle",L.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",5*R,1.35*R),L.fillStyle="#e9ecee",L.fillRect(30*R,4*R,.3*R,9*R),L.fillRect(34*R,4*R,.3*R,9*R)}}),Xe(n.rail("#2f3133"),[-r/2+2,0,n.zs+6.6],[-r/2+.37*r,0,n.zs+6.6],4.7),ch(n,i,-r/2+.37*r,-r/2+.555*r,-13,3.4,n.zs-1,n.zs+11,{fascia:"#d9c08f",fh:6,mull:6.6,roof:"#c9b283",draw:function(L,R,O){L.fillStyle="#1f2225",L.fillRect(7*R,1.6*R,17*R,2.6*R),L.fillRect(29*R,1.8*R,9*R,2*R),L.fillStyle="#fff",L.font="700 "+1.9*R+"px Arial",L.textBaseline="middle",L.fillText("\u0424\u0406\u041B\u0406\u0416\u0410\u041D\u041A\u0410",9.4*R,3*R),L.fillStyle="#e9c33a",L.fillRect((O-7)*R,7*R,6*R,9*R)}}),n.sol.slab([-r/2+.24*r,-3,n.zs+7],[-r/2+.37*r,-3,n.zs+7],[-r/2+.37*r,-4.6,n.zs+16],[-r/2+.24*r,-4.6,n.zs+16],.6,"#eadfc8"),[[.245,15.5],[.365,15.5]].forEach(function(L){n.sol.box(-r/2+L[0]*r-.3,-r/2+L[0]*r+.3,-13,-4.6,n.zs+L[1],n.zs+L[1]+.6,"#8a7a5e")}),n.terraces(1,[[.575,.985]],15,{part:"#e4e1db",step:15,deck:7,grass:1,ph:4.6,front:"#2f3133"});var M=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.861]],m=[.232,.735],u={H:s,hw:25,kn:7.2,gh:10.4,col:l,fr:o,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},b=n.side(-1,n.zy,function(L){L.rect(0,r,0,s,tn),[[.424,.4975],[.5025,.572]].forEach(function(O){L.rect(O[0]*r,O[1]*r,at*3,s,l),L.rect(O[0]*r,O[1]*r,0,at-1,l)}),m.forEach(function(O){var D=O*r;L.rect(D-25,D+25,at*3,s,l),L.rect(D-6,D+6,at*.95,s,Rf),L.rect(D-8.6,D+8.6,0,at*.95,"#fbfbfa"),ls(L,D,u)}),M.forEach(function(O){var D=O[1]*r;if(O[0]==="c")return f(L,O[1]);if(O[0]==="t")L.opening("t",D,0,cn({y0:at*3+.6,y1:at*3+10.8,md:at*3+5.8})),L.opening("t",D,0,cn({y0:at*2+.7,y1:at*2+11.2,md:at*2+6,two:1})),L.opening("t",D,0,cn({y0:at+1.2,y1:at+7})),L.door(D,0,{portal:"#ffffff",w:6.4});else for(var T=0;T<4;T++)L.opening(O[0],D,T*at,cn({w:O[0]==="h"?7.4:9.6,flip:O[2]}))}),L.rect(r-h,r-c,s,s+9,tn);for(var R=0;R<5;R++)L.opening("e",(1-.108)*r,R*at+.3,cn({w:8.8,hh:R===4?7.4:10.6}))},19);b.q(0,r-c,0,s,0),b.q(r-h,r-c,0,s+9,1.8),m.forEach(function(L){cs(b,L*r,u,.2),n.strip(-1,L*r-11.3,L*r+11.3,s+.4,5.6,g),n.entrance(-1,L*r,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),M.forEach(function(L){var R=L[1]*r,O=r/2-R;L[0]==="c"&&(b.q(R-7,R+7,0,s-1.2,2.4),n.sol.box(O-7,O+7,0,s-1.25,n.zy-2.35,n.zy,tn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8325],[.834,.8565]].forEach(function(L){for(var R=1;R<4;R++)n.strip(-1,L[0]*r,L[1]*r,R*at+.5,5.2,g)}),b.done(),n.terraces(-1,[[.004,.19],[.274,.693],[.777,.88]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var v=-r/2,_=21,y=_e(Math.round(a*n.S),Math.round((s+9+13)*n.S),function(L,R,O){var D={S:n.S,H:s+9,top:0,g:L,x:Ri.prototype.x,rect:Ri.prototype.rect,opening:Ri.prototype.opening,y:function(F){return(s+9-F)*this.S}};D.rect(0,a,-13,s+9,tn),D.rect(0,a,-13,0,"#34373b");var T=a/2;D.rect(T-2.6,T+2.6,at*.9,s+9,"#c23a2a"),[T-12,T+12].forEach(function(F){for(var z=0;z<4;z++)D.opening("c",F,z*at,{frame:z===3?"#3b3f45":o,w:12,dark:4});D.rect(F-7.4,F+7.4,s,s+9,"#3b3f45");for(var V=0;V<8;V+=1.5)D.rect(F-6.4,F+6.4,s+.8+V,s+1.3+V,"#aeb6bb");D.rect(F-7.4,F-6.4,at*3,s+9,"#3b3f45"),D.rect(F+6.4,F+7.4,at*3,s+9,"#3b3f45")}),D.rect(T-30,T-14,-13,-2.6,"#1b1d20"),D.rect(T-30,T-14,-4.4,-2.6,"#4a4e53")},1,1,!0),E=new Le,x=s+22,S=function(L){return(L+13)/x},N=function(L){return(L+a/2)/a};E.quad([v,0,-_],[v,0,_],[v,s+9,_],[v,s+9,-_],[N(-_),S(0)],[N(_),S(0)],[N(_),1],[N(-_),1]),E.quad([v+.6,-13,-a/2],[v+.6,-13,a/2],[v+.6,0,a/2],[v+.6,0,-a/2],[0,0],[1,0],[1,S(0)],[0,S(0)]),n.add(E.mesh(re("#ffffff",{map:y,side:Me}))),n.sol.box(v+.2,v+c,0,s+9,-_,_,tn,"#8d9092"),n.sol.box(v+c,v+h,0,s+9,n.zy-1.6,n.zs+1.6,tn,"#8d9092"),[[-1,1],[1,1]].forEach(function(L){for(var R=0;R<=4;R++){var O=L[0]*_,D=L[0]*a/2;n.sol.box(v,v+c,R*at-1.2,R*at+(R===4?2.4:0),Math.min(O,D),Math.max(O,D),"#f4f3f0"),R<4&&(Xe(n.rail("#2f3133"),[v+.3,R*at,O],[v+.3,R*at,D],4.7),Xe(n.rail("#2f3133"),[v+.3,R*at,D],[v+c,R*at,D],4.7))}}),n.sol.box(v+1,r/2,-e.z,0,n.zy+.3,n.zs-.3,"#3a3e42"),n.roof({x0:v+h,rh:13,ov:3.6,color:"#37302f",edge:"#2a2423",gutter:"#e9e9e6",end1:.5,tex:"tile",gables:m.map(function(L){return{sd:-1,x:n.sideU(-1,L),hw:25,h:10.4,kn:7.2,edge:"#2a2423",col:l}})}),n.end(1,{col:"#eeece8",rh:13,num:"31",par:"#33302f",nz:14}),n.cage(1,-13,at*1.2,s+14),n.fire(1,-16,-9,[at*1.2]);var w=new Se(new xn(9,6.75),re("#ffffff",{map:i.numTex("31"),transparent:!0,side:Me}));w.position.set(v-.3,s+.6,_+9),w.rotation.y=-Math.PI/2,w.userData.keep=1,n.add(w);var A=13/(a/2),I=function(L,R,O,D,T){for(var F=Math.round((R-L)/6.4),z=0;z<F;z++){var V=L+(R-L)*z/F+.12,G=L+(R-L)*(z+1)/F-.12,$=[V,s+13-T*A+1.9,O*T],dt=[G,s+13-T*A+1.9,O*T],X=[G,s+13-D*A+1.9,O*D],rt=[V,s+13-D*A+1.9,O*D];O>0?n.sol.slab($,dt,X,rt,.5,z%2?"#2a3a56":"#263450","#c9ced2"):n.sol.slab(rt,X,dt,$,.5,z%2?"#2a3a56":"#263450","#c9ced2")}};return I(v+h+22,v+h+66,1,24,38),I(v+h+72,v+h+104,1,24,38),I(-r/2+.53*r,-r/2+.64*r,1,24,38),I(-r/2+.66*r,r/2-8,1,24,38),I(r*.022,r*.1,-1,16,34),I(-r*.115,-r*.045,-1,16,34),I(r*.37,r*.46,-1,16,34),n.party(0,4.4,"#4a403e"),[[-.265,12,14,1],[-.12,12,15,1],[-.045,10,9,0],[0,10,9,0],[.075,10,10,0],[.215,11,13,1],[.35,11,14,1],[.455,9,12,1]].forEach(function(L){n.stack(L[0]*r,1,L[1],3,L[2],7,"#3f3331","#2a2322"),L[3]&&n.stack(L[0]*r+4.4,1,L[1]-3,3,L[2]*.6,8,"#3f3331","#2a2322"),n.stack(L[0]*r+2,-1,9,3,8,6,"#3f3331","#2a2322")}),n.done()}function wv(i,t,e){var n=qi(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a="#f7f7f5",o="#3f444c",l="#efebdf",c="#f3f1eb",h="#c9201f",g=14,p=r/g;function f(v,_){_.forEach(function(y){for(var E=1;E<3;E++)n.strip(v,y[0]*p+.3,y[1]*p-.3,E*at+.5,5.4,c);for(var x=Math.ceil(y[0]+.5);x<y[1];x++)n.fin(v,x*p,0,at*2+5.2,5.2,c,.8)})}var d={0:1,6:1,7:1,13:1},M=n.side(1,n.zs,function(v){v.rect(0,r,0,s,l),[0,6,7,13].forEach(function(x){v.rect(x*p,(x+1)*p,at*2,s,o),v.rect(x*p,(x+1)*p,0,at-.8,o)}),[3,10].forEach(function(x){v.rect((x+.06)*p,(x+.94)*p,at,at*2-.9,h),v.rect((x+.06)*p,(x+.94)*p,at*2,s,h)}),v.rect(7*p-.9,7*p+.9,0,s,"#8e1a1c");for(var _=0;_<g;_++)for(var y=0;y<3;y++){var E=d[_]||(_===3||_===10)&&y;v.opening(E?"h":"e",(_+.5)*p,y*at,cn({w:E?7.4:9.6,flip:_>6}))}});M.q(0,r,0,s,0),M.done(),f(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.01,.99]],26,{part:"#e4e1db",step:15,deck:7,grass:1,pd:8,ph:4.8});var m=[3.5/14,10.5/14],u={H:s,hw:24,kn:6,gh:10.8,col:o,fr:a,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},b=n.side(-1,n.zy,function(v){v.rect(0,r,0,s,l),[0,6,7,13].forEach(function(x){v.rect(x*p,(x+1)*p,at*2,s,o)}),[6,7].forEach(function(x){v.rect(x*p,(x+1)*p,0,at-.8,o)}),v.rect(7*p-.9,7*p+.9,0,s,"#8e1a1c"),m.forEach(function(x){var S=x*r;v.rect(S-24,S+24,at*2,s,o),ls(v,S,u),v.rect(S-7.3,S+7.3,0,s,h),v.rect(S-2.9,S+2.9,at,s,l),v.opening("t",S,0,cn({w:4.4,y0:at*2-1.4,y1:at*2+9.6,md:at*2+2.6,two:1})),v.opening("t",S,0,cn({w:4.8,y0:at+.8,y1:at+7})),v.door(S,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<g;_++)if(!(_===3||_===10))for(var y={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],E=0;E<3;E++)v.opening(y?"h":"e",(_+.5)*p,E*at,cn({w:y?7.4:9.6,flip:_%2}))},19);return b.q(0,r,0,s,0),m.forEach(function(v){cs(b,v*r,u,.2),n.strip(-1,v*r-11,v*r+11,s+.4,6,c),n.entrance(-1,v*r,0,{canopy:"#26292c",w:13,d:7})}),b.done(),f(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:14,ov:4,color:"#34353a",edge:"#3a2c29",gutter:"#f0f0ed",end0:.5,end1:.5,gables:m.map(function(v){return{sd:-1,x:n.sideU(-1,v),hw:24,h:10.8,kn:6,edge:"#3a2826",col:o}})}),[-1,1].forEach(function(v){n.end(v,{col:"#ece9df",rh:14,num:"33",par:"#34353a",nz:17}),n.cage(v,-10,at*1.25,s+14),n.fire(v,-13.5,-5,[at*1.25])}),n.party(0,4.4,"#44454b"),[[-.33,9,9,1],[-.23,12,16,0],[-.1,9,8,1],[0,10,9,0],[.14,8,6,0],[.27,12,15,0],[.385,12,15,0]].forEach(function(v){n.stack(v[0]*r,1,v[1],3.2,v[2],7,"#34353b","#26262a"),v[3]&&n.stack(v[0]*r+5.4,1,v[1],3.2,v[2],7.6,"#34353b","#26262a"),n.stack(v[0]*r+3,-1,8,3.2,7,6,"#34353b","#26262a")}),n.done()}function Tv(i,t,e){var n=qi(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a="#f7f7f5",o="#77767a",l="#837d7b",c="#b8474a",h="#3f302b",g="#3b3e42",p="#2b2d30",f=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function d(_,y,E,x){_.stripes(y,E,x*at+.2,(x+1)*at-(x===2?0:.8),h,"#2f231f",1)}var M=n.side(1,n.zs,function(_){_.rect(0,r,0,s,tn),[.206,.69].forEach(function(y){_.rect(y*r-6.4,y*r+6.4,0,at*2,o),_.rect(y*r-6.4,y*r+6.4,at*2,s,c)}),_.rect(.362*r,.513*r,0,at,"#5a5a5e"),_.rect(.362*r,.513*r,at,at*2,c),_.rect(.362*r,.513*r,at*2,s,o),_.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(y,E){_.rect(y*r-1.9,y*r+1.9,at,at*2,c),(E===1||E===2)&&_.rect(y*r-1.9,y*r+1.9,at*2,s,o)}),d(_,.031*r-6.4,.031*r-3.9,2),d(_,.4*r+3.9,.4*r+6.6,2),d(_,.475*r-6.6,.475*r-3.9,2),d(_,.93*r+3.9,.93*r+7.6,2),d(_,.93*r-7.4,.93*r-3.9,1),f.forEach(function(y,E){for(var x=0;x<3;x++)_.opening(y[0]==="e"||!x?"e":"h",y[1]*r,x*at,cn({w:y[0]==="e"?9.8:x?7.2:8.6,flip:E>6&&E%2}))})});M.q(0,r,0,s,0),M.done(),f.forEach(function(_){for(var y=_[0]==="e"?5.9:4.7,E=1;E<3;E++)n.strip(1,_[1]*r-y,_[1]*r+y,E*at+.4,3,g,p)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,grass:1,pd:8,ph:4.8});var m=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],u=[.26,.765],b={H:s,hw:24,kn:1,gh:15,gap:1.8,col:l,fr:a,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(_){_.rect(0,r,0,s,tn),_.rect(.442*r,.597*r,0,at-.6,h),_.rect(.505*r,.535*r,at*2,s,l),_.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),u.forEach(function(y){_.rect(y*r-24,y*r+24,0,s,l),ls(_,y*r,b)}),m.forEach(function(y){if(y[0]==="n"){var E=y[1]*r,x=y[1]<.23||y[1]>.6&&y[1]<.74?-1:1;_.rect(E-6,E+6,at,at*2-.4,c),_.stripes(E-6,E+6,0,at-.8,h,"#2f231f",1)}y[0]==="e"&&_.rect(y[1]*r-5.2,y[1]*r+5.2,at*2-2,at*2-.3,c)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(y){var E=m[y[0]][1]*r,x=y[1]>0;d(_,x?E-6.4:E+3.9,x?E-3.9:E+6.4,2),d(_,x?E+3.9:E-6.4,x?E+6.4:E-3.9,1)}),m.forEach(function(y,E){var x=y[1]*r;if(y[0]==="t")_.opening("t",x,0,cn({w:5.4,y0:25.6,y1:33.6,md:31})),_.opening("t",x,0,cn({w:5.4,y0:20.2,y1:23.8})),_.opening("t",x,0,cn({w:5.4,y0:13.4,y1:18.8})),_.door(x,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var S=0;S<3;S++)_.opening(y[0]==="e"||!S?"e":"h",x,S*at,cn({w:y[0]==="e"?9.8:S?7.2:8.6,flip:E%2}))})},19);return v.q(0,r,0,s,0),u.forEach(function(_){cs(v,_*r,b,.2),[-6.4,6.4].forEach(function(y){n.strip(-1,_*r+y-4,_*r+y+4,s+.4,3,g,p)}),n.entrance(-1,_*r,0,{canopy:"#26282b",w:9.5})}),m.forEach(function(_){if(_[0]!=="t")for(var y=_[0]==="e"?5.9:4.7,E=1;E<3;E++)n.strip(-1,_[1]*r-y,_[1]*r+y,E*at+.4,3,g,p)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(_){n.boards(-1,_[0],_[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:"#2f3036",edge:"#33272a",end0:.5,end1:.5,gables:u.map(function(_){return{sd:-1,x:n.sideU(-1,_),hw:24,h:15,kn:1,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(_){n.end(_,{col:"#ebe9e4",rh:14,num:"35",par:"#35353b",nz:19}),n.fire(_,-15,2,[7,20,33]),n.cage(_,-13,33,s+15)}),n.party(-.0635*r,4.4,"#44454b"),[[-.385,12,14],[-.265,13,17],[-.155,12,14],[-.045,9,9],[.11,12,14],[.235,13,15],[.385,13,17]].forEach(function(_,y){n.stack(_[0]*r,1,_[1],3.2,_[2],8,"#37323a","#242226"),n.stack(_[0]*r+7,-1,7,3.2,y%2?12:7,y%2?7.4:3,"#37302f","#242226")}),n.done()}function Av(i,t,e){var n=qi(i,t,e,{floors:3,rh:13}),r=n.L,s=n.H,a=[["S",1.15],["I",.95],["P",1.1],["I",.95],["S",1.1],["J",1.65],["S",1.1],["I",.95],["P",1.1],["I",.95],["S",1.15]],o=a.reduce(function(u,b){return u+b[1]},0),l=0,c=a.map(function(u){var b=l,v=l+u[1]/o*r;return l=v,[u[0],b,v]}),h="#e6dfd0",g="#5a382a",p="#9a5a30";function f(u,b){u.rect(0,r,0,s+4,h);for(var v=0;v<s;v+=3.2)u.rect(0,r,v,v+.14,"#cfc6b4");c.forEach(function(_,y){var E=_[1],x=_[2],S=(E+x)/2,N=x-E;if(_[0]==="S"){u.rect(S-5.4,S+5.4,.4,s-2.2,g);for(var w=0;w<3;w++){for(var A=0;A<3;A++)Sn(u.g,u.x(S-4.9+A*3.35),u.y(w*at+11),3*u.S,9.6*u.S,!0);w&&u.rect(S-4.9,S+4.9,w*at+1.2,w*at+5,"rgba(200,225,230,.45)")}}else if(_[0]==="P"){u.rect(E,x,0,s+3,"#f6f5f2"),u.rect(S-5,S+5,0,s-2.6,"#3a3633"),Sn(u.g,u.x(S-4.6),u.y(s-3),9.2*u.S,(s-16)*u.S,!0);var I=u.g;I.strokeStyle="#b9b4ab",I.lineWidth=u.S*.32;var L=Hn(11+y);I.save(),I.beginPath(),I.rect(u.x(S-4.6),u.y(s-3),9.2*u.S,(s-16)*u.S),I.clip();for(var R=0;R<26;R++){I.beginPath();var O=S-4.6+L()*9.2,D=13+L()*(s-16),T=L()*3.14;I.moveTo(u.x(O-Math.cos(T)*7),u.y(D-Math.sin(T)*7)),I.lineTo(u.x(O+Math.cos(T)*7),u.y(D+Math.sin(T)*7)),I.stroke()}I.restore(),u.door(S,0,{portal:"#5a382a",col:"#4a2d20",w:6.6,h:10.6})}else{var F=_[0]==="J"?[S-N*.27,S+N*.27]:[S];u.ivy(E,x,s-5.6,s-1.6,b+y),u.ivy(E,E+2.2,at,s-2,b+y+3),u.ivy(E,x,at*2-1.6,at*2+.6,b+y+9),u.ivy(E,x,at-1.8,at+.6,b+y+5),_[0]==="J"&&u.ivy(S-1.8,S+1.8,at*1.9,s-2,31),u.rect(E+2,x-1,at+.8,at*2-1.8,p),_[0]!=="J"&&u.ivy(x-2,x,at,at*2,12+y),F.forEach(function(z){for(var V=0;V<3;V++)u.opening("d",z,V*at,{frame:g,dark:1,w:6.8})})}})}[1,-1].forEach(function(u){var b=n.side(u,u>0?n.zs:n.zy,function(y){f(y,u>0?3:40)},4);b.q(0,r,0,s,0),c.forEach(function(y){var E=u>0?y[1]-r/2:r/2-y[2],x=E+y[2]-y[1],S=u*n.W/2,N=y[0]==="P"?3.4:y[0]==="S"?2:0,w=y[0]==="P"?s+3:y[0]==="S"?s+1.4:0;N?(b.q(y[1],y[2],0,w,N),n.sol.box(E+.05,x-.05,0,w-.05,Math.min(S-u*4,S+u*(N-.1)),Math.max(S-u*4,S+u*(N-.1)),y[0]==="P"?"#f6f5f2":h)):(n.sol.box(E,x,s-1.6,s+1.2,Math.min(S,S+u*2.8),Math.max(S,S+u*2.8),"#33353a"),(y[0]==="J"?[.23,.77]:[.5]).forEach(function(A){for(var I=1;I<3;I++)n.balcony(u,y[1]+(y[2]-y[1])*A,I*at+.4,7.6,1.6,"#3b3230","#3b3230")}))}),b.done();var v=c.filter(function(y){return y[0]==="P"});v.forEach(function(y){n.entrance(u,(y[1]+y[2])/2,0,{canopy:"#f6f5f2",w:11,d:8})});var _=[[0,v[0][1]],[v[0][2],v[1][1]],[v[1][2],r]];n.terraces(u,_.map(function(y){return[y[0]/r+.004,y[1]/r-.004]}),11,{part:"#f4f2ee",step:14,deck:11,ph:5,front:"#4b3a33",deckC:"#cdbfa8",fh:4.2})});for(var d=[-r/2,c[4][2]-r/2+2,r/2],M="#5c6b7a",m=0;m<2;m++)n.roof({x0:d[m],x1:d[m+1],rh:13+(m?0:1.2),ov:2.8,color:M,edge:"#3a4450",tex:"seam",metal:.25,rough:.5});return[d[0]+.6,d[1],d[2]-.6].forEach(function(u){[-1,1].forEach(function(b){n.sol.slab([u-1.3,s+2.2,b*(n.W/2+2.8)],[u+1.3,s+2.2,b*(n.W/2+2.8)],[u+1.3,s+17.2,0],[u-1.3,s+17.2,0],3.4,"#f6f5f2")})}),[-1,1].forEach(function(u){n.end(u,{col:h,rh:14,num:"37",nz:6})}),[-.4,-.24,-.1,.07,.2,.32,.43].forEach(function(u){n.chimney(u*r,5,3.4,3.4,6,"#f4f2ee","#8f959b")}),n.done()}function Rv(i,t,e){var n=qi(i,t,e,{floors:2,rh:9}),r=n.L,s=n.H,a=7,o=r/a,l="#ffffff",c="#7a5642",h="#a07a5c",g="#f0ebe0",p=n.side(1,n.zs,function(w){w.rect(0,r,0,s,g);for(var A=0;A<a;A++){var I=(A+.5)*o;[I-6.2,I+6.2].forEach(function(R){w.opening("c",R,-.6,{frame:l,w:9.6})}),w.rect(I-11.6,I+11.6,at+.4,s,c),w.opening("c",I-5.4,at-.4,{frame:l,w:7.6}),w.opening("c",I+5.4,at-.4,{frame:l,w:7.6}),w.rect(A*o-.4,A*o+.4,0,s,"#d9d2c4");var L=w.g;L.fillStyle="#e8dfcf",L.fillRect(w.x(A*o),w.y(s+10),w.x(o)+1,10*w.S)}},10);p.q(0,r,0,s,0);var f=n.side(-1,n.zy,function(w){w.rect(0,r,0,s,g);for(var A=0;A<a;A++){var I=A*o,L=A===2||A===3;w.stripes(I+1,I+7,0,s,L?"#9a4a3c":c,L?"#6d3a30":h,2.1),w.rect(I+8,I+18.6,0,10.6,"#ffffff");for(var R=1;R<10;R+=1.3)w.rect(I+8.4,I+18.2,R,R+.16,"#cfd2d3");w.stripes(I+19.4,I+21.6,0,at,c,h,2.1),w.rect(I+22.2,I+27.6,0,9.6,"#4a3428"),Sn(w.g,w.x(I+23.6),w.y(8.4),2.6*w.S,5*w.S,!0),w.rect(I+22.2-.5,I+22.2,0,10.2,l),w.rect(I+27.6,I+28.1,0,10.2,l),w.rect(I+21.7,I+28.1,9.6,10.2,l),w.rect(I+7.6,I+20,at,s-.6,g),w.opening("c",I+13.8,at+.2,{frame:l,w:8.6}),w.opening("w",I+25,at,{frame:l,w:5}),(A===2||A===5)&&w.rect(I+20.4,I+29,at+.6,at+4.2,"#d8574a"),w.rect(I,I+o+.1,s,s+10,"#e8dfcf")}},10);f.q(0,r,0,s,0);for(var d=0;d<a;d++){var M=-r/2+(d+.5)*o,m=d*o;p.t([d*o,s],[(d+1)*o,s],[(d+.5)*o,s+9.2],.05),n.balcony(1,(d+.5)*o,at+.5,23,6,g,"#5a3a2a"),[-11.6,11.6].forEach(function(w){n.sol.box(M+w-.6,M+w+.6,at,s+.6,n.zs+4.8,n.zs+6,"#5a3a2a")}),n.sol.box(M-12.4,M+12.4,s-.2,s+1,n.zs,n.zs+6.2,"#5a3a2a");var u=r/2-(m+13.8);f.q(m+7.6,m+20,at-.6,s-.6,3.4),n.sol.box(u-6.2,u+6.2,at-1,at-.6,n.zy-3.4,n.zy,"#3b2a22"),n.sol.box(u-6.4,u-5.7,at-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(u+5.7,u+6.4,at-1,s,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(u-13.6,u+6.8,s-.6,s+.4,n.zy-5,n.zy,"#3b2a22"),f.t([m,s],[m+o,s],[m+o/2,s+9.2],.05);var b=r/2-(m+24.9);n.sol.box(b-4,b+4,0,.9,n.zy-5,n.zy,"#cfcbc2"),n.chimney(M+o*.36,-2,4,7,5,"#e6e0d4","#4a4642")}p.done(),f.done();for(var v=new Le,_=n.W/2+4,y=0;y<a;y++){var E=-r/2+(y+.5)*o;[-1,1].forEach(function(w){var A=[E+w*o/2,s-.2,_],I=[E,s+9.6,_],L=[E,s+9.6,-_],R=[E+w*o/2,s-.2,-_];v.quad(A,I,L,R,[0,0],[1.7,0],[1.7,_/5],[0,_/5]),n.sol.slab([A[0],A[1]-.1,A[2]],[I[0],I[1]-.1,I[2]],[L[0],L[1]-.1,L[2]],[R[0],R[1]-.1,R[2]],1,"#efece6","#efece6")})}n.add(v.mesh(re("#4d4a49",{map:i.roofTex("tile"),side:Me}))),[-1,1].forEach(function(w){n.end(w,{col:"#f1eee7",rh:0})});for(var x=n.zs+31,S=[n.zs,x],N=0;N<=a;N++)Xe(n.rail("#ffffff"),[-r/2+N*o,0,S[0]],[-r/2+N*o,0,S[1]],4.4);return Xe(n.rail("#ffffff"),[-r/2,0,x],[r/2,0,x],4.4),n.sol.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8"),n.done()}function Cf(i,t){var e={b31:Ev,b33:wv,b35:Tv,b37:Av,b21:Rv,b41:Sv,b43:yv,b45:Mv};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function If(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),g=Math.floor(Math.max(s[1],a[1],o[1])/n),p=l;p<=c;p++)for(var f=h;f<=g;f++)(e[p+","+f]=e[p+","+f]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],g=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(g){var p=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/g,f=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/g;if(p>=-1e-6&&f>=-1e-6&&p+f<=1.000001)return p*l[2]+f*c[2]+(1-p-f)*h[2]}}return 0}}function Pf(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(g){var p=new zn;g.o.forEach(function(y,E){E?p.lineTo(y[0],y[1]):p.moveTo(y[0],y[1])}),g.h.forEach(function(y){var E=new Ei;y.forEach(function(x,S){S?E.lineTo(x[0],x[1]):E.moveTo(x[0],x[1])}),p.holes.push(E)});var f=null;g.z&&(f={},g.o.forEach(function(y,E){f[Math.round(y[0]*10)+","+Math.round(y[1]*10)]=g.z[E]}),(g.zh||[]).forEach(function(y,E){y.forEach(function(x,S){f[Math.round(g.h[E][S][0]*10)+","+Math.round(g.h[E][S][1]*10)]=x})}));for(var d=new Gi(p),M=d.attributes.position,m=d.index.array,u=0;u<m.length;u++){var b=u-u%3+2-u%3,v=M.getX(m[b]),_=M.getY(m[b]);r.push(i.vx(v),(f&&f[Math.round(v*10)+","+Math.round(_*10)]||0)+n.dy,i.vz(_)),e[n.m][0]==="meadow"?s.push((v-i.cx)*a,-(_-i.cy)*a):s.push(v*a,_*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new ze;c.setAttribute("position",new le(r,3)),c.setAttribute("normal",new le(o,3)),c.setAttribute("uv",new le(s,2));var h=new Se(c,re("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new ee("#ffffff")},i.register(n.id,h))}})}function Lf(i,t){function e(n,r,s,a){var o=[],l=[];n.forEach(function(g){var p=g[2]-g[0],f=g[3]-g[1],d=Math.hypot(p,f)||1,M=-f/d*r/2,m=p/d*r/2,u=i.gy(g[0],g[1])+s,b=i.gy(g[2],g[3])+s,v=[i.vx(g[0]+M),u,i.vz(g[1]+m)],_=[i.vx(g[2]+M),b,i.vz(g[3]+m)],y=[i.vx(g[2]-M),b,i.vz(g[3]-m)],E=[i.vx(g[0]-M),u,i.vz(g[1]-m)];[v,_,y,v,y,E].forEach(function(x){o.push(x[0],x[1],x[2]),l.push(0,1,0)})});var c=new ze;c.setAttribute("position",new le(o,3)),c.setAttribute("normal",new le(l,3));var h=new Se(c,re(a));h.receiveShadow=!0,i.scene.add(h)}e(t.lines.dash,.9,.55,"#f1f1ec"),e(t.lines.stall,.55,.62,"#f2f2ee"),e(t.lines.cross,2.4,.56,"#f4f4f0")}function Df(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,g,p,f,d){for(var M=[],m=[],u=[],b=[],v=0;v<l;v++){var _=[[v,h],[v,g],[v+1,g],[v,h],[v+1,g],[v+1,h]].map(function(x){var S=x[0]/l,N=e.a[0]+a*s*S-o*x[1],w=e.a[1]+o*s*S+a*x[1];return[i.vx(N),i.gy(N,w)+d,i.vz(w),1-S*S*(3-2*S),N*f,w*f]});_.forEach(function(x){M.push(x[0],x[1],x[2]),m.push(1,1,1,x[3]),u.push(x[4],x[5]),b.push(0,1,0)})}var y=new ze;y.setAttribute("position",new le(M,3)),y.setAttribute("normal",new le(b,3)),y.setAttribute("color",new le(m,4)),y.setAttribute("uv",new le(u,2));var E=new Se(y,re("#ffffff",{map:p,vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));E.receiveShadow=!0,i.scene.add(E)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Nf(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8,"#2f5f4c"]},n=new Ue,r={},s=_e(64,64,function(o){o.fillStyle="#7da65f",o.fillRect(0,0,64,64),o.fillStyle="#4d7536";for(var l=0;l<64;l+=10)o.fillRect(0,l,64,3);o.fillRect(0,0,4,64)},1,1),a=new Le;t.fences.forEach(function(o){if(o[4]==="stone"){var l=i.vx(o[0]),c=i.vz(o[1]),h=i.vx(o[2]),g=i.vz(o[3]),p=Math.hypot(h-l,g-c),f=Math.max(1,Math.round(p/11)),d=i.gy(o[0],o[1]);n.slab([l,d+8.6,c-.6],[h,d+8.6,g-.6],[h,d+8.6,g+.6],[l,d+8.6,c+.6],9.4,"#a39b90","#a39b90");for(var M=0;M<5;M++)n.slab([l,d+1.2+M*1.7,c-.68],[h,d+1.2+M*1.7,g-.68],[h,d+1.2+M*1.7,g+.68],[l,d+1.2+M*1.7,c+.68],.18,"#857d73","#857d73");for(var m=0;m<=f;m++){var u=l+(h-l)*m/f,b=c+(g-c)*m/f;n.box(u-1.1,u+1.1,d,d+10,b-1.1,b+1.1,"#968e84"),n.box(u-1.5,u+1.5,d+10,d+10.7,b-1.5,b+1.5,"#7d766d")}return}for(var v=e[o[4]],_=Math.hypot(o[2]-o[0],o[3]-o[1]),y=Math.max(1,Math.ceil(_/16)),E=[],x=0;x<=y;x++){var S=o[0]+(o[2]-o[0])*x/y,N=o[1]+(o[3]-o[1])*x/y;E.push([i.vx(S),i.gy(S,N),i.vz(N)])}for(var w=0;w<y;w++){var A=E[w],I=E[w+1];o[4]==="slat"?a.quad(A,I,[I[0],I[1]+v[0],I[2]],[A[0],A[1]+v[0],A[2]],[0,0],[1,0],[1,1],[0,1]):Xe(r[v[1]]=r[v[1]]||new Le,A,I,v[0]),n.box(A[0]-.35,A[0]+.35,A[1],A[1]+v[0]+.5,A[2]-.35,A[2]+.35,v[1])}}),i.put(a.mesh(re("#ffffff",{map:s,side:Me}))),Object.keys(r).forEach(function(o){var l=r[o].mesh(ma(o),!1);l.receiveShadow=!1,i.put(l)}),i.put(n.mesh())}function Uf(i,t){var e=new Ue,n=Hn(9),r=_e(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Le;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,g=a[4]/2,p=0;p<l;p++){var f=p*o/l,d=(p+1)*o/l,M=a[5]*(.94+n()*.12),m=function(S,N){var w=a[0]+c*S-h*N,A=a[1]+h*S+c*N;return[i.vx(w),i.gy(a[0]+c*S,a[1]+h*S),i.vz(A)]},u=m(f,-g),b=m(d,-g),v=m(d,g),_=m(f,g),y=function(S){return[S[0],S[1]+M,S[2]]},E=(d-f)/7,x=M/7;s.quad(_,v,y(v),y(_),[0,0],[E,0],[E,x],[0,x]),s.quad(b,u,y(u),y(b),[0,0],[E,0],[E,x],[0,x]),s.quad(y(_),y(v),y(b),y(u),[0,0],[E,0],[E,g/3.5],[0,g/3.5]),s.quad(u,_,y(_),y(u),[0,0],[.6,0],[.6,x],[0,x]),s.quad(v,b,y(b),y(v),[0,0],[.6,0],[.6,x],[0,x])}}),i.put(s.mesh(re("#ffffff",{map:r,side:Me})))}function Ff(i,t){var e=new Ue,n=new Le;t.stairs.forEach(function(r){var s=[r[0],r[1]],a=[r[2],r[3]],o=r[4]/2,l=r[5],c=r[6],h=Math.hypot(a[0]-s[0],a[1]-s[1]),g=Math.max(6,Math.round((l-c)/.8)),p=(a[0]-s[0])/h,f=(a[1]-s[1])/h;function d(S,N,w){return[i.vx(s[0]+p*S-f*N),w,i.vz(s[1]+f*S+p*N)]}for(var M=0;M<g;M++){var m=h*M/g,u=h*(M+1)/g,b=l-(l-c)*M/g+.7,v=l-(l-c)*(M+1)/g+.7;e.quad(d(m,-o,b),d(u,-o,b),d(u,o,b),d(m,o,b),"#dfdad0"),e.quad(d(u,-o,b),d(u,-o,v),d(u,o,v),d(u,o,b),"#a9a49a")}if([-1,1].forEach(function(S){var N=S*o,w=S*(o+1.3),A=d(0,N,l+2.6),I=d(h,N,c+2.6),L=d(h,w,c+2.6),R=d(0,w,l+2.6);e.quad(A,I,L,R,"#f4f2ee"),[[A,I],[R,L]].forEach(function(z){e.quad([z[0][0],z[0][1]-5,z[0][2]],[z[1][0],z[1][1]-5,z[1][2]],z[1],z[0],"#f1efea")}),e.quad([I[0],I[1]-5,I[2]],[L[0],L[1]-5,L[2]],L,I,"#f1efea");var O=d(0,S*(o+.65),l+2.6),D=d(h,S*(o+.65),c+2.6);e.bar([O[0],O[1]+4,O[2]],[D[0],D[1]+4,D[2]],.45,"#3a3d40");for(var T=0;T<=4;T++){var F=[O[0]+(D[0]-O[0])*T/4,O[1]+(D[1]-O[1])*T/4,O[2]+(D[2]-O[2])*T/4];e.box(F[0]-.22,F[0]+.22,F[1],F[1]+4,F[2]-.22,F[2]+.22,"#3a3d40")}}),r[4]>11.5){var _=d(0,0,l+.7),y=d(h,0,c+.7);e.bar([_[0],_[1]+5,_[2]],[y[0],y[1]+5,y[2]],.45,"#3a3d40");for(var E=0;E<=5;E++){var x=[_[0]+(y[0]-_[0])*E/5,_[1]+(y[1]-_[1])*E/5,_[2]+(y[2]-_[2])*E/5];e.box(x[0]-.2,x[0]+.2,x[1],x[1]+5,x[2]-.2,x[2]+.2,"#3a3d40")}}}),t.walls.forEach(function(r){var s=Math.hypot(r[2]-r[0],r[3]-r[1]),a=-(r[3]-r[1])/s*.8,o=(r[2]-r[0])/s*.8;e.poly([[i.vx(r[0]+a),i.vz(r[1]+o)],[i.vx(r[2]+a),i.vz(r[3]+o)],[i.vx(r[2]-a),i.vz(r[3]-o)],[i.vx(r[0]-a),i.vz(r[1]-o)]],r[4],r[5],"#9d9890","#cfcac1")}),t.barriers.forEach(function(r){var s=i.gy(r[0],r[1]),a=i.vx(r[0]),o=i.vz(r[1]),l=Math.cos(r[2]),c=Math.sin(r[2]);e.box(a-1.3,a+1.3,s,s+5,o-1.3,o+1.3,"#d8dadb");for(var h=Math.round(r[3]/4),g=r[3]/h,p=0;p<h;p++)e.bar([a+l*p*g,s+4.4,o+c*p*g],[a+l*(p+1)*g,s+4.4,o+c*(p+1)*g],.7,p%2?"#d0312d":"#ffffff");e.box(a+l*r[3]-.7,a+l*r[3]+.7,i.gy(r[0]+l*r[3],r[1]+c*r[3]),s+4.2,o+c*r[3]-.7,o+c*r[3]+.7,"#d8dadb")}),i.put(e.mesh())}function Of(i,t){var e=new Be,n=Ji([new bi(.35,.5,30,6).translate(0,15,0),new rn(6,.5,.6).translate(0,30,2.4).rotateY(0),new rn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new Ke(n,re("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=Ji([new rn(8,.5,2.2).translate(0,2.1,0),new rn(8,2,.4).translate(0,3.4,-1.1),new rn(.6,2,2).translate(-3,1,0),new rn(.6,2,2).translate(3,1,0)]),a=new Ke(s,re("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function Bf(i,t){(t.stops||[]).forEach(function(e,n){var r=Nn(i,{c:e,ang:e[2]},0),s=new Ue,a=new Le;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(re("#a9cbd8",{transparent:!0,opacity:.42,side:Me,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),bn(i,r,s.mesh(),n?null:"bus-stop")})}function Nn(i,t,e){var n=new Be;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function bn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function zf(i,t){var e=new Ue,n=new Le,r=_e(256,128,function(w){w.fillStyle="#efe2c9",w.fillRect(0,0,256,128),[[26,1],[154,0]].forEach(function(A){w.fillStyle="#fff",w.fillRect(A[0]-5,24,74,A[1]?104:74),w.fillStyle="#4c606d",w.fillRect(A[0],30,30,A[1]?98:62),w.fillRect(A[0]+34,30,30,A[1]?98:62)}),w.fillStyle="#7c5a3e",w.fillRect(0,122,256,6)},1,1),s=new Le;function a(w,A,I,L,R){var O=Math.cos(w.ang),D=Math.sin(w.ang),T=w.len/2+R,F=w.wid/2+R,z=Math.min(F,T*.6),V=function(vt,$t,It){return[i.vx(w.c[0]+O*vt-D*It),A+$t,i.vz(w.c[1]+D*vt+O*It)]},G=V(-T,I,-F),$=V(T,I,-F),dt=V(T,I,F),X=V(-T,I,F),rt=V(-T+z,I+L,0),st=V(T-z,I+L,0),Q=w.len/10,K=Math.hypot(F,L)/10;n.quad(X,dt,st,rt,[0,0],[Q,0],[Q-z/10,K],[z/10,K]),n.quad($,G,rt,st,[0,0],[Q,0],[Q-z/10,K],[z/10,K]),n.tri(G,X,rt,[0,0],[F/5,0],[F/10,K]),n.tri(dt,$,st,[0,0],[F/5,0],[F/10,K]),e.quad(G,$,dt,X,"#efe9dd")}function o(w,A,I,L){for(var R=0;R<w.length;R++){var O=w[R],D=w[(R+1)%w.length],T=Math.max(1,Math.round(Math.hypot(D[0]-O[0],D[1]-O[1])/22)),F=[i.vx(O[0]),A-6,i.vz(O[1])],z=[i.vx(D[0]),A-6,i.vz(D[1])];e.quad(F,z,[z[0],A,z[2]],[F[0],A,F[2]],"#8d8478"),s.quad([F[0],A,F[2]],[z[0],A,z[2]],[z[0],A+I,z[2]],[F[0],A+I,F[2]],[0,0],[T,0],[T,L],[0,L])}}t.cottages.forEach(function(w,A){o(w.poly,w.z,26,2),a(w.r,w.z,26,12,3.4);var I=w.r.c;e.box(i.vx(I[0])+6,i.vx(I[0])+9,w.z+28,w.z+43,i.vz(I[1])-1.5,i.vz(I[1])+1.5,"#8a5a48");var L=w.poly.reduce(function(D,T){return T[1]>D[1]?T:D}),R=i.vx(I[0]),O=i.vz(Math.max.apply(0,w.poly.map(function(D){return D[1]})));e.box(R-3.4,R+3.4,w.z,w.z+9.6,O-3,O+.4,"#5b4032"),e.box(R-5,R+5,w.z+10,w.z+10.8,O-2,O+5,"#5b4a41")}),l("cottages");function l(w){[e.mesh(),s.mesh(re("#ffffff",{map:r,side:Me})),n.mesh(re("#5b4a41",{map:i.roofTex("tile"),side:Me}))].forEach(function(A){A&&(A.userData={id:w,part:w},i.scene.add(A),i.register(w,A))}),e=new Ue,s=new Le,n=new Le}var c=t.priv,h=Math.cos(c.ang),g=Math.sin(c.ang),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(w){var A=w[0]*c.len/2,I=w[1]*c.wid/2;return[c.c[0]+h*A-g*I,c.c[1]+g*A+h*I]});o(p,c.z,13,1),a(c,c.z,13,10,3),l("pool-eco");var f=t.locker,d=Nn(i,{c:[f[0],f[1]],ang:f[3]},f[2]),M=_e(256,160,function(w,A,I){w.fillStyle="#e2001a",w.fillRect(0,0,A,I),w.fillStyle="#ffffff";for(var L=0;L<8;L++)for(var R=0;R<4;R++)L===3&&R<2||(w.fillStyle="#f7f7f5",w.fillRect(L*32+2,34+R*31,28,28));w.fillStyle="#26282b",w.fillRect(99,36,26,56),w.fillStyle="#ffffff",w.font="700 21px Arial",w.textAlign="center",w.fillText("\u041D\u041E\u0412\u0410 \u041F\u041E\u0428\u0422\u0410",A/2,24)},1,1,!0),m=new Ue;m.box(-7.5,7.5,.5,10,-2,2,"#e2001a"),m.box(-8.4,8.4,10.6,11.2,-3.6,3.4,"#c9ccce"),m.box(-8,8,.5,1.1,-4,3,"#b9b5ac"),bn(i,d,m.mesh(),"np-locker");var u=new Le;[[-1,-2.1],[1,2.1]].forEach(function(w){u.quad([-w[0]*-7.4*-1,1,w[1]],[w[0]*7.4,1,w[1]],[w[0]*7.4,10,w[1]],[-w[0]*7.4,10,w[1]],[0,0],[1,0],[1,1],[0,1])}),bn(i,d,u.mesh(re("#ffffff",{map:M,side:Me})),"np-locker");var b=t.tramp,v=Nn(i,{c:b,ang:-.168},b[2]),_=new Ue,y=13,E=8.6,x=new Le,S=[[-y,-E],[-y/3,-E],[y/3,-E],[y,-E],[y,E],[y/3,E],[-y/3,E],[-y,E]];_.box(-y,y,3,3.5,-E,E,"#2b3a8c","#2f6fd0"),_.box(-y+1.7,y-1.7,3.5,3.7,-E+1.7,E-1.7,"#1c1e21"),_.box(-y+1.7,-y+2.6,3.5,3.8,-E+1.7,E-1.7,"#f2c230"),_.box(y-2.6,y-1.7,3.5,3.8,-E+1.7,E-1.7,"#f2c230"),S.forEach(function(w,A){for(var I=0;I<14;I+=1.4)_.box(w[0]-.42,w[0]+.42,I,I+1.4,w[1]-.42,w[1]+.42,Math.round(I/1.4)%2?"#ffffff":"#d8242e");for(var L=S[(A+1)%8],R=Math.hypot(L[0]-w[0],L[1]-w[1]),O=Math.round(R/1.7),D=0;D<O;D++){var T=[w[0]+(L[0]-w[0])*D/O,14,w[1]+(L[1]-w[1])*D/O],F=[w[0]+(L[0]-w[0])*(D+1)/O,14,w[1]+(L[1]-w[1])*(D+1)/O];_.bar(T,F,.8,D%2?"#ffffff":"#d8242e")}uh(x,[w[0],3.8,w[1]],[L[0],3.8,L[1]],10)}),_.bar([y+4,0,0],[y,3.2,0],.7,"#8d9398"),bn(i,v,_.mesh(),"trampoline");var N=x.mesh(i.net("#dfe3e2",.75),!1);N.receiveShadow=!1,v.add(N),kf(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function kf(i,t,e,n,r){var s=Nn(i,t,e+.8),a=new Ue,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",g="#f2c230",p="#2f6fd0",f="#3f9a4a",d="#8a5a3a",M="#7d4fb0";function m(Q,K,vt,$t,It){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(Xt){a.box(Q+Xt[0]-.4,Q+Xt[0]+.4,0,14.5,K+Xt[1]-.4,K+Xt[1]+.4,vt)}),a.box(Q-3.8,Q+3.8,6,6.6,K-3.8,K+3.8,"#b98b5a"),[-1,1].forEach(function(Xt){a.box(Q-3.8,Q+3.8,7,9,K+Xt*3.7-.2,K+Xt*3.7+.2,$t)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(Xt,te,ft){var Tt=ft[(te+1)%4];a.tri([Q+Xt[0],14,K+Xt[1]],[Q+Tt[0],14,K+Tt[1]],[Q,14+It,K],c?"#d4733a":$t)})}function u(Q,K,vt,$t,It){a.slab([Q-1.5*($t?1:0),6.8,K-1.5*(vt?1:0)],[Q+1.5*($t?1:0),6.8,K+1.5*(vt?1:0)],[Q+vt+1.5*($t?1:0),1.2,K+$t+1.5*(vt?1:0)],[Q+vt-1.5*($t?1:0),1.2,K+$t-1.5*(vt?1:0)],.8,It)}function b(Q,K,vt,$t){[-1,1].forEach(function(It){[-1,1].forEach(function(Xt){a.bar([Q+It*vt/2,0,K+Xt*3.2],[Q+It*vt/2,11.4,K],.8,$t)})}),a.bar([Q-vt/2,11.4,K],[Q+vt/2,11.4,K],.8,g),[-.24,.24].forEach(function(It){[-1.2,1.2].forEach(function(Xt){a.bar([Q+It*vt+Xt,11.2,K],[Q+It*vt+Xt,3,K],.18,"#3a3f44")}),a.box(Q+It*vt-1.7,Q+It*vt+1.7,2.6,3.1,K-.9,K+.9,It>0?p:h)})}function v(Q,K,vt){a.box(Q-4,Q+4,1.8,2.4,K-1.1,K+1.1,d),a.box(Q-4,Q+4,2.6,4.6,K+.9*vt,K+1.3*vt,d),a.box(Q-3.2,Q-2.6,0,1.8,K-1,K+1,"#33373b"),a.box(Q+2.6,Q+3.2,0,1.8,K-1,K+1,"#33373b")}if(c){var _=-o*.3,y=-3;m(_,y,"#5a3626",g,6),m(_+14,y-2,"#5a3626",g,8),m(_+27,y+1,"#5a3626",g,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(Q){for(var K=7,vt=0;vt<K;vt++){var $t=Q[0]+(Q[1]-Q[0])*vt/K,It=Q[0]+(Q[1]-Q[0])*(vt+1)/K,Xt=function(te){var ft=(te-Q[0])/(Q[1]-Q[0]);return 6.3+Math.sin(ft*3.1416)*1.3};a.slab([_+$t,Xt($t),y+Q[2]-2],[_+It-.1,Xt(It),y+Q[2]-2],[_+It-.1,Xt(It),y+Q[2]+2],[_+$t,Xt($t),y+Q[2]+2],.5,vt%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(te){[2.2,3.8].forEach(function(ft){a.bar([_+$t,Xt($t)+ft,y+Q[2]+te],[_+It,Xt(It)+ft,y+Q[2]+te],.35,g)})})}});var E=[_+14,y+7.4];a.cyl(E[0],E[1],.4,.4,0,9,"#5a3626",6);for(var x=0;x<14;x++){var S=-1.6+x*.36,N=S+.36,w=6.6-x*.39,A=w-.39,I=function(Q,K,vt){return[E[0]+K*Math.cos(Q),vt,E[1]+K*Math.sin(Q)]};a.slab(I(S,1.6,w),I(N,1.6,A),I(N,4.4,A),I(S,4.4,w),.5,h),a.slab(I(S,4.3,w+1.2),I(N,4.3,A+1.2),I(N,4.7,A+1.2),I(S,4.7,w+1.2),1.4,"#b7252b")}u(_+27,y+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(Q){a.bar([_+27+Q,7.6,y+5],[_+27+Q,2,y+15],.5,g)}),u(_-4,y,-8,0,"#b98b5a");var L=o*.24,R=-l*.22,O=34;a.bar([L-O/2,12,R],[L+O/2,12,R],.9,g),[-1,1].forEach(function(Q){[-1,1].forEach(function(K){a.bar([L+Q*O/2,0,R+K*3.6],[L+Q*O/2,12,R],.8,p)}),[3,6,9].forEach(function(K){var vt=3.6*(1-K/12);a.bar([L+Q*O/2,K,R-vt],[L+Q*O/2,K,R+vt],.5,p)}),[-1,1].forEach(function(K){a.bar([L+Q*O/6,0,R+K*3.6],[L+Q*O/6,12,R],.8,h)})}),[-O/3,O/3].forEach(function(Q){[-3,3].forEach(function(K){a.bar([L+Q+K,11.8,R],[L+Q+K,3,R-1.6],.35,"#e0722a"),a.bar([L+Q+K,11.8,R],[L+Q+K,3,R+1.6],.35,"#e0722a")}),[-1,1].forEach(function(K){a.box(L+Q-2.8,L+Q+2.8,3,3.5,R+K*1.8-.9,R+K*1.8+.9,h),a.box(L+Q-2.8,L+Q+2.8,3.5,6,R+K*2.7-.2,R+K*2.7+.2,h)}),a.box(L+Q-2.4,L+Q+2.4,1.6,1.9,R-1.6,R+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(Q){[-.9,.9].forEach(function(K){a.bar([L+Q+K,11.8,R],[L+Q+K,3.2,R],.18,"#3a3f44")}),a.box(L+Q-1.2,L+Q+1.2,2.8,3.2,R-.8,R+.8,Q>0?p:h)});var D=o*.3,T=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(Q){a.box(D+Q[0]-.4,D+Q[0]+.4,0,10.5,T+Q[1]-.4,T+Q[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(Q){a.bar([D+Q[0],10.3,T+Q[1]],[D+Q[2],10.3,T+Q[3]],.5,"#4a4f54")}),a.box(D-7,D-6.4,.4,9.4,T-3.4,T+3.4,h);for(var F=0;F<9;F++)a.box(D-6.4,D-6,1.4+F%3*2.8,2.2+F%3*2.8,T-2.4+Math.floor(F/3)*2,T-1.6+Math.floor(F/3)*2,[g,"#ffffff",p][F%3]);for(var z=-6;z<=6;z+=2)a.bar([D+z,0,T-4],[D+z,10.3,T-4],.2,"#2b2e31");for(var V=2;V<10;V+=2)a.bar([D-7,V,T-4],[D+7,V,T-4],.2,"#2b2e31");v(0,l*.38,1),v(-o*.32,l*.38,1)}else{var G=0;m(-o*.42,G-1,M,h,5),m(-o*.42+10,G-1,M,g,6),a.box(-o*.42+3.6,-o*.42+6.4,6,6.5,-3,1,"#b98b5a"),u(-o*.42+10,3,0,8,g),u(-o*.42-1,3,0,8,h),a.cyl(-o*.42+4,7,1.6,1.6,0,6.5,M,10);var $=-o*.16;a.box($-5,$+1,1.2,4.4,-2,2,f),a.box($+1,$+5,1.2,8,-2.2,2.2,"#2f7f3b"),a.box($+.6,$+5.4,8,8.7,-2.6,2.6,g),a.cyl($-3.4,0,.8,1,4.4,7,"#26282b"),[-4,-1,3].forEach(function(Q){a.cyl($+Q,-2.2,1.1,1.1,.2,2.2,h),a.cyl($+Q,2.2,1.1,1.1,.2,2.2,h)}),a.box($+6,$+12,1.2,3.4,-2,2,"#4fb05b");for(var dt=0;dt<8;dt++){var X=dt/8*6.2832,rt=(dt+1)/8*6.2832;a.tri([o*.06,1.8,0],[o*.06+5.4*Math.cos(X),1.5,5.4*Math.sin(X)],[o*.06+5.4*Math.cos(rt),1.5,5.4*Math.sin(rt)],[h,"#ffffff",p,"#ffffff",g,"#ffffff",f,"#ffffff"][dt])}a.cyl(o*.06,0,.4,.4,0,5,"#8d9398"),a.bar([o*.06-3.4,4.6,0],[o*.06+3.4,4.6,0],.4,h),a.poly([[o*.2-7,-4],[o*.2+6,-4.6],[o*.2+7,-2],[o*.2-5,-1.4]],0,9,"#2f86d6","#66b3ea");for(var st=0;st<12;st++)a.box(o*.2-5+st%4*3.2,o*.2-4.2+st%4*3.2,1.4+Math.floor(st/4)*2.6,2.2+Math.floor(st/4)*2.6,-2.2,-.9,[h,g,f][st%3]);b(o*.37,-1,15,p),v(-o*.02,l*.33,1),v(o*.24,l*.33,1)}bn(i,s,a.mesh(),n)}function Gf(i,t){var e=t.s43,n,r;r=Nn(i,e.pool,0),n=new Ue;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(D){n.box(D[0],D[1],0,1.5,D[2],D[3],"#eeeae1","#f6f4ee")});var o=s-s*.6;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(D){[-1,1].forEach(function(T){n.bar([D[0]+T,1.4,D[1]+1.2],[D[0]+T,4.2,D[1]+.6],.3,"#c5cace"),n.bar([D[0]+T,4.2,D[1]+.6],[D[0]+T,1,D[1]-1],.3,"#c5cace")})});function l(D,T,F){var z=Math.cos(F),V=Math.sin(F),G=function($,dt,X){return[D+z*$-V*X,dt,T+V*$+z*X]};n.slab(G(-3.6,2,-1.5),G(1.6,2,-1.5),G(1.6,2,1.5),G(-3.6,2,1.5),.5,"#ffffff"),n.slab(G(1.6,2,-1.5),G(4.4,4,-1.5),G(4.4,4,1.5),G(1.6,2,1.5),.5,"#ffffff"),n.slab(G(-3.2,2.3,-1.2),G(1.4,2.3,-1.2),G(1.4,2.3,1.2),G(-3.2,2.3,1.2),.3,"#7fb6d6"),[-3,1.2].forEach(function($){[-1.1,1.1].forEach(function(dt){var X=G($,0,dt);n.box(X[0]-.2,X[0]+.2,.6,1.8,X[2]-.2,X[2]+.2,"#9aa0a5")})})}function c(D,T,F){F=F||5.6,n.box(D-.25,D+.25,.6,12,T-.25,T+.25,"#8d9398"),[[-F,-F],[F,-F],[F,F],[-F,F]].forEach(function(z,V,G){var $=G[(V+1)%4],dt=[D+z[0],9.6,T+z[1]],X=[D+$[0],9.6,T+$[1]];n.tri(dt,X,[D,12.6,T],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][V]),n.quad([dt[0],8.7,dt[2]],[X[0],8.7,X[2]],X,dt,"#cdd5da"),n.tri([D,9.5,T],[X[0],9.5,X[2]],[dt[0],9.5,dt[2]],"#b9c1c6")})}function h(D,T,F){var z=Math.abs(Math.cos(F))>.5,V=z?4.4:3.6,G=z?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function($){n.box(D+$[0]*V-.3,D+$[0]*V+.3,.6,9.4,T+$[1]*G-.3,T+$[1]*G+.3,"#f2f0ea")}),n.box(D-V-.5,D+V+.5,9.4,10,T-G-.5,T+G+.5,"#fbfaf6"),n.box(D-V+.6,D+V-.6,1,2.6,T-G+.8,T+G-.8,"#e9e5da","#ffffff"),n.box(D-V+.4,D+V-.4,2.6,4.6,T-G+.4,T-G+1,"#d9d4c7")}for(var g=2*s/8,p=0;p<8;p++)p%2?(l(-s+g*(p+.28),-a-8,-Math.PI/2),l(-s+g*(p+.72),-a-8,-Math.PI/2)):c(-s+g*(p+.5),-a-8.6);for(var f=0;f<8;f++)f===2||f===5?c(-s+g*(f+.5),a+8):(l(-s+g*(f+.28),a+7.6,Math.PI/2),l(-s+g*(f+.72),a+7.6,Math.PI/2));for(var d=0;d<7;d++)l(-s-9,-a+3+d*(2*a-6)/6,Math.PI);bn(i,r,n.mesh(),"pool"),kf(i,e.kids2,0,"kids2","pool"),Cv(i,e.cafe),r=Nn(i,e.terrace,0),n=new Ue;for(var M=e.terrace.len/2,m=e.terrace.wid/2,u=m,b=0;b<5;b++){var v=-M+(b+.5)*2*M/5;c(v,u-8.4,M/5-.7),[-1,1].forEach(function(D){n.box(v-4,v+4,1,2.8,u-8.4+D*5-.9,u-8.4+D*5+.9,"#8a6a4c","#e9e2d2")}),n.box(v-2,v+2,3,3.5,u-10,u-6.8,"#7a5a3f"),n.box(v-.3,v+.3,1,3,u-8.7,u-8.1,"#54483d")}n.box(-M,M,.9,5,u-.9,u,"#e9eaea","#f6f6f4");for(var _=0;_<5;_++){var y=-M+(_+.5)*2*M/5,E=-m+9;n.cyl(y,E,.3,.3,.8,3.3,"#7d858b",6),n.cyl(y,E,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(D){var T=D*1.5708+.6;n.box(y+4*Math.cos(T)-.9,y+4*Math.cos(T)+.9,.8,2.5,E+4*Math.sin(T)-.9,E+4*Math.sin(T)+.9,"#9aa3a9","#c7ced2")})}bn(i,r,n.mesh(),"cafe"),Iv(i,e.field),n=new Ue;var x=e.bbq[0].map(function(D){return[i.vx(D[0]),i.vz(D[1])]}),S=function(D,T){var F=x[0][0]*(1-D)+x[1][0]*D,z=x[0][1]*(1-D)+x[1][1]*D,V=x[3][0]*(1-D)+x[2][0]*D,G=x[3][1]*(1-D)+x[2][1]*D;return[F*(1-T)+V*T,z*(1-T)+G*T]};[.18,.4,.62,.84].forEach(function(D,T){var F=S(D,.62);n.box(F[0]-5,F[0]+5,2.9,3.5,F[1]-1.7,F[1]+1.7,"#ffffff"),n.box(F[0]-4,F[0]-3.4,.8,2.9,F[1]-1,F[1]+1,"#c9c5bc"),n.box(F[0]+3.4,F[0]+4,.8,2.9,F[1]-1,F[1]+1,"#c9c5bc"),[-1,1].forEach(function(z){n.box(F[0]-4.6,F[0]+4.6,1.8,2.2,F[1]+z*3.3-.7,F[1]+z*3.3+.7,"#a0714a")}),T%2&&N(F[0],F[1])});function N(D,T){n.box(D-.2,D+.2,3,11,T-.2,T+.2,"#8d9398"),n.box(D-5,D+5,11,11.5,T-4,T+4,"#ffffff")}[.3,.52,.74].forEach(function(D){var T=S(D,.16);n.box(T[0]-3,T[0]+3,.8,4.2,T[1]-1.4,T[1]+1.4,"#7f7a72","#33363a"),n.box(T[0]+1.4,T[0]+2.8,4.2,10,T[1]-1.1,T[1]+.5,"#8e877d"),n.box(T[0]-2.4,T[0]+1,4.2,4.6,T[1]-1,T[1]+1,"#c2512a")});var w=n.mesh();w.userData={id:"bbq"},i.scene.add(w),i.register("bbq",w),r=Nn(i,{c:e.plaza,ang:0},0),n=new Ue,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var A=0;A<20;A++)if(A%5!==0){var I=A/20*6.2832,L=(A+1)/20*6.2832;n.slab([7.4*Math.cos(I),2.8,7.4*Math.sin(I)],[7.4*Math.cos(L),2.8,7.4*Math.sin(L)],[5.6*Math.cos(L),2.8,5.6*Math.sin(L)],[5.6*Math.cos(I),2.8,5.6*Math.sin(I)],1.8,"#9a6a44")}[[27,-20,.5],[31,-4,1.1]].forEach(function(D){var T=Math.cos(D[2])*5,F=Math.sin(D[2])*5;[-1,1].forEach(function(rt){n.bar([D[0]+rt*T,.8,D[1]+rt*F],[D[0]+rt*T*1.2,8,D[1]+rt*F*1.2],.5,"#6b4a33")});for(var z=0;z<6;z++){var V=function(rt){return[D[0]+T*(rt/3-1),3+3.2*Math.pow(rt/3-1,2),D[1]+F*(rt/3-1)]},G=V(z),$=V(z+1),dt=-F/5*1.6,X=T/5*1.6;n.quad([G[0]+dt,G[1],G[2]+X],[$[0]+dt,$[1],$[2]+X],[$[0]-dt,$[1],$[2]-X],[G[0]-dt,G[1],G[2]-X],["#d97a36","#3f8f9a","#e2c24c"][Math.floor(D[2]*3)%3])}}),bn(i,r,n.mesh()),e.cano.forEach(function(D,T){var F=Nn(i,D,0),z=new Ue,V=D.len/2+1.5,G=D.wid/2+2,$=12.4,dt=Math.round(D.len/23);z.slab([-V,$+1.8,-G],[V,$+1.8,-G],[V,$+.4,G],[-V,$+.4,G],1,"#776e6b","#2f3235");for(var X=0;X<=dt;X++){var rt=-V+1+X*(2*V-2)/dt;z.box(rt-.5,rt+.5,0,$+.6,-G+1,-G+2,"#2f3235"),z.box(rt-.5,rt+.5,0,$-.4,G-5,G-4,"#2f3235"),z.box(rt-.35,rt+.35,$-.9,$-.2,-G+1,G-.5,"#2f3235")}for(var st=0;st<2*V;st+=5)z.quad([-V+st,$+1.95,-G],[-V+st+.4,$+1.95,-G],[-V+st+.4,$+.55,G],[-V+st,$+.55,G],"#625a57");if(T){var Q=new Se(new xn(22,4.4),re("#ffffff",{map:_e(512,104,function(K,vt,$t){K.fillStyle="#3a2c22",K.fillRect(0,0,vt,$t),K.fillStyle="#fff",K.font="700 74px Arial",K.textAlign="center",K.textBaseline="middle",K.fillText("PARKING",vt/2,$t*.54)},1,1,!0)}));Q.position.set(V+.6,$+2.6,0),Q.rotation.y=Math.PI/2,F.add(Q),z.box(V-.2,V+.5,$+.4,$+4.8,-11.2,11.2,"#3a2c22")}F.add(z.mesh())}),r=Nn(i,e.wash,0),n=new Ue,s=e.wash.len/2,a=e.wash.wid/2;var R="#4a3a30";n.box(-s,s,13,14.4,-a-1,a+2.4,R,"#6a6560"),n.box(-s-.6,s+.6,14.4,18,-a-1.6,a+3,"#3b2f28","#6f6a65"),[-s,0,s].forEach(function(D){n.box(D-.7,D+.7,0,13,-a,a,"#8d9398")}),n.box(-s,s,0,13,-a,-a+.8,"#a9b2b8"),[-s/2,s/2].forEach(function(D){n.box(D-6,D+6,11.4,12.4,-2,-1,"#e2b430"),n.box(D+5.6,D+7.2,0,6.4,a-5,a-3.4,"#1f6fd0"),n.quad([D-7,.75,-a+1],[D+7,.75,-a+1],[D+7,.75,a],[D-7,.75,a],"#9aa3a8")}),bn(i,r,n.mesh(),"wash");var O=new Se(new xn(2*s,3.2),re("#ffffff",{map:_e(1024,96,function(D,T,F){D.fillStyle="#3b2f28",D.fillRect(0,0,T,F),D.fillStyle="#fff",D.font="700 54px Arial",D.textAlign="center",D.textBaseline="middle",D.fillText("SELF-SERVICE CAR WASH",T/2,F*.54)},1,1,!0)}));O.position.set(0,16.2,a+3.2),bn(i,r,O,"wash"),Pv(i,e.dogs)}function Cv(i,t){var e=Nn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new Ue,l=new Le,c=(a-s)/r,h=-1,g=Math.sin(t.ang);h=g>=0?1:-1,[-1,1].forEach(function(M){o.quad([-n,0,M*r],[n,0,M*r],[n,s,M*r],[-n,s,M*r],"#dde1e4");for(var m=1;m<14;m++){var u=-n+m*n/7;o.box(u-.1,u+.1,.6,s-.3,M*r-.1,M*r+.12*M,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,M*r-.1,M*r+.3*M,"#565c62")}),o.quad([-h*n,0,-r],[-h*n,0,r],[-h*n,s,r],[-h*n,s,-r],"#dde1e4"),o.tri([-h*n,s,-r],[-h*n,s,r],[-h*n,a,0],"#dde1e4");var p=_e(256,384,function(M,m,u){var b=M.createLinearGradient(0,0,0,u);b.addColorStop(0,"#8d8278"),b.addColorStop(.6,"#5d544c"),b.addColorStop(1,"#3a342f"),M.fillStyle=b,M.fillRect(0,0,m,u),M.fillStyle="#3a332d";for(var v=0;v<=m;v+=42)M.fillRect(v-2,0,5,u);[.62,.81].forEach(function(_){M.fillRect(0,u*_,m,5)}),M.fillStyle="#ffffff",M.font="700 34px Arial",M.textAlign="center",M.fillText("CAFE 43",m/2,u*.57),M.fillRect(m*.36,u*.7,m*.28,5),M.fillRect(m*.36,u*.7,5,u),M.fillRect(m*.64,u*.7,5,u)},1,1,!0),f=h*(n-1.2);l.quad([f,0,h*r],[f,0,-h*r],[f,s,-h*r],[f,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([f,s,h*r],[f,s,-h*r],[f,a,0],[0,s/a],[1,s/a],[.5,1]);var d=n+1.4;[-1,1].forEach(function(M){if(o.slab([-d,s-c*1.4,M*(r+1.4)],[d,s-c*1.4,M*(r+1.4)],[d,a+1,0],[-d,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(y){o.slab([y*d-.9,s-c*1.4+.3,M*(r+1.6)],[y*d+.9,s-c*1.4+.3,M*(r+1.6)],[y*d+.9,a+1.4,0],[y*d-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(y*d-.9,y*d+.9,0,s,M*(r+.6)-.8,M*(r+.6)+.8,"#fbfbf8")}),M===h)for(var m=-n+1.6;m<n-5;m+=7.2)for(var u=0;u<2;u++){var b=.16+u*.4,v=b+.34,_=function(y,E){return[y,s-c*1.4+(a+1-s+c*1.4)*E+.5,M*(r+1.4)*(1-E)]};o.slab(_(m,b),_(m+6.4,b),_(m+6.4,v),_(m,v),.4,"#4d6296","#dfe3e8")}}),bn(i,e,o.mesh(),"cafe"),bn(i,e,l.mesh(re("#ffffff",{map:p,roughness:.12,metalness:.4,side:Me})),"cafe")}function Iv(i,t){var e=Nn(i,t,0),n=t.len/2,r=t.wid/2,s=new Le,a=new Ue,o=function(d,M,m,u){a.quad([d,1.1,m],[M,1.1,m],[M,1.1,u],[d,1.1,u],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,g=(c+1)/24*6.2832,p=function(d,M){return[d*Math.cos(M),1.1,d*Math.sin(M)]};a.quad(p(5,h),p(5,g),p(4.6,g),p(4.6,h),"#f6f6f2")}[-1,1].forEach(function(d){o(d*(n-9)-l/2,d*(n-9)+l/2,-6,6),[-6,6].forEach(function(M){o(Math.min(d*(n-9),d*(n-1.5)),Math.max(d*(n-9),d*(n-1.5)),M-l/2,M+l/2)}),[-4,4].forEach(function(M){a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,.8,9,M-.3,M+.3,"#ffffff")}),a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(d*(n-.6)-.15,d*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(d){var M=Math.hypot(d[2]-d[0],d[3]-d[1]),m=Math.round(M/12);uh(s,[d[0],.8,d[1]],[d[2],.8,d[3]],17);for(var u=0;u<m;u++){var b=d[0]+(d[2]-d[0])*u/m,v=d[1]+(d[3]-d[1])*u/m;a.box(b-.35,b+.35,0,18.4,v-.35,v+.35,"#1f5a32")}a.box(Math.min(d[0],d[2])-.2,Math.max(d[0],d[2])+.2,17.6,18,Math.min(d[1],d[3])-.2,Math.max(d[1],d[3])+.2,"#1f5a32"),a.cyl(d[0],d[1],.5,.4,0,34,"#c5cace",6),a.box(d[0]-2,d[0]+2,33,35,d[1]-.6,d[1]+.6,"#eef1f2")}),bn(i,e,a.mesh(),"sport");var f=s.mesh(i.net("#2c7a45",.55),!1);f.receiveShadow=!1,e.add(f)}function uh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function Pv(i,t){var e=Nn(i,t,0),n=t.len/2,r=t.wid/2,s=new Ue,a=new Le,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(u,b,v,_){Xe(a,[u,.8,b],[v,.8,_],7),s.box(u-.35,u+.35,0,8.4,b-.35,b+.35,o),s.box(v-.35,v+.35,0,8.4,_-.35,_+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(u){s.box(u[0]-3,u[0]+3,8.2,8.8,u[1]-.4,u[1]+.4,"#d9822b"),Xe(a,[u[0]-2.4,.8,u[1]],[u[0]+2.4,.8,u[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(u){s.box(u[0]-.3,u[0]+.3,.8,10,u[1]-.3,u[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(u){s.box(u-.3,u+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(u){var b=-n*.25+u*4.4;s.box(b-.2,b+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(b-.2,b+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(b-.15,b+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var g=0;g<6;g++)s.box(n*.14+g*1.8,n*.14+g*1.8+.35,.8,4.6,r*.5,r*.5+.35,g%2?"#d8352a":"#ffffff");for(var p=0;p<8;p++){var f=p/8*3.1416,d=(p+1)/8*3.1416,M=function(u,b){return[u,.9+2*Math.sin(b),-r*.3+2*Math.cos(b)]};s.quad(M(-n*.3,f),M(n*.06,f),M(n*.06,d),M(-n*.3,d),p%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(u){s.cyl(u,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)}),s.box(n*.06,n*.06+5,3,6.4,r+.6,r+1,"#ffffff"),s.box(n*.06+.3,n*.06+4.7,5.4,6.1,r+1,r+1.1,"#2f9a4a"),[.2,4.5].forEach(function(u){s.box(n*.06+u,n*.06+u+.3,0,3.4,r+.7,r+1,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(u){s.cyl(u[0],u[1],.3,.3,0,15,o,6),s.box(u[0]-.8,u[0]+.8,15,16.4,u[1]-.8,u[1]+.8,"#fff3cf")}),bn(i,e,s.mesh(),"dogs");var m=a.mesh(ma(o),!1);m.receiveShadow=!1,e.add(m)}function Vf(i,t){for(var e=t.m33.poly,n=38,r=new Ue,s=new Le,a=_e(512,256,function(b,v,_){b.fillStyle="#eff0ee",b.fillRect(0,0,v,_),b.fillStyle="rgba(0,0,0,.06)";for(var y=0;y<v;y+=42)b.fillRect(y,0,2,_);b.fillStyle="#2e9b4a",b.fillRect(0,0,v,_*.2),b.fillRect(0,_*.62,v,_*.035),b.fillStyle="#9a9d9f",b.fillRect(0,_*.92,v,_*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var g=i.vx(1300),p=i.vz(330),f=0;f<10;f++)r.box(g+30+f*34,g+44+f*34,n-2,n+1.4,p+20,p+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(g+b[0],g+b[0]+16,n-2,n+6,p+b[1],p+b[1]+11,"#a7abad")});var d=i.vz(521.5),M=i.vx(1480);r.box(M-40,M+40,0,27,d-2,d+7,"#2e9b4a"),r.box(M-33,M+33,0,19,d+6.6,d+7.4,"#3f5a68");for(var m=0;m<=6;m++)r.box(M-33+m*11-.4,M-33+m*11+.4,0,19,d+7.2,d+7.8,"#e9eceb");r.box(M-46,M+46,0,.8,d,d+16,"#cfcbc2","#d9d5cb");var u=_e(1024,200,function(b,v,_){b.fillStyle="#2e9b4a",b.fillRect(0,0,v,_),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",v*.25,_*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",v*.68,_*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",v*.68,_*.7)},1,1,!0);[[M,33,d+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var v=new Se(new xn(b[4],b[4]*.195),re("#ffffff",{map:u,side:Me}));v.position.set(b[0],b[1],b[2]),v.rotation.y=b[3],v.userData={id:"m33"},i.scene.add(v),i.register("m33",v)}),[s.mesh(re("#ffffff",{map:a,side:Me})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function Hf(i,t){var e=13,n=new Ue,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(_,y,E){return _e(128,64,function(x){if(x.fillStyle=_,x.fillRect(0,0,128,64),x.fillStyle="#ffffff",E){x.fillRect(0,16,128,30),x.fillStyle=y,x.fillRect(0,19,128,24),x.fillStyle="#fff";for(var S=0;S<128;S+=21)x.fillRect(S,16,3,30)}else[10,74].forEach(function(N){x.fillStyle="#ffffff",x.fillRect(N,13,44,36),x.fillStyle=y,x.fillRect(N+3,16,18,30),x.fillRect(N+23,16,18,30)});x.fillStyle="rgba(0,0,0,.08)",x.fillRect(0,60,128,4)},1,1)}function o(){return _e(128,128,function(_){_.fillStyle="#e4e3dd",_.fillRect(0,0,128,128),_.fillStyle="#54707f",_.fillRect(0,16,128,34),_.fillStyle="#eef0ee";for(var y=0;y<128;y+=21)_.fillRect(y,14,5,38);_.fillStyle="#3d78b4",_.fillRect(0,100,128,7),_.fillStyle="#c9c7bf",_.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(_){for(var y=_.fl*e,E=_.poly,x=r[_.st]=r[_.st]||new Le,S=E.map(function(kt){return[i.vx(kt[0]),i.vz(kt[1])]}),N=_.st==="hall",w=0;w<S.length;w++){var A=S[w],I=S[(w+1)%S.length],L=Math.max(.4,Math.hypot(I[0]-A[0],I[1]-A[1])/(N?40:30)),R=N?1:_.fl;x.quad([A[0],0,A[1]],[I[0],0,I[1]],[I[0],y,I[1]],[A[0],y,A[1]],[0,0],[L,0],[L,R],[0,R])}if(N){var O=[S[0],S[1],S[5],S[6]],D=function(kt,ge,Pt){return[kt[0]+(ge[0]-kt[0])*Pt,kt[1]+(ge[1]-kt[1])*Pt]},T=function(kt,ge,Pt){var Oe=D(D(O[0],O[1],ge),D(O[3],O[2],ge),kt);return[Oe[0],Pt,Oe[1]]};n.poly(S,y-.1,y+1.6,"#d5d4ce","#6f767c"),n.quad(T(.03,.06,y+1.8),T(.97,.06,y+1.8),T(.97,.2,y+1.8),T(.03,.2,y+1.8),"#4d545a"),n.quad(T(.02,.2,y+1.9),T(.98,.2,y+1.9),T(.98,.3,y+1.9),T(.02,.3,y+1.9),"#c3c8ca");for(var F=0;F<=11;F++)n.bar(T(.03+F*.0855,0,y*.35),T(.03+F*.0855,.2,y+2.2),1.5,"#c9cccc");for(var z=1;z<9;z++)n.bar(T(z/9,.32,y+1.8),T(z/9,.98,y+1.8),.5,"#5f666c")}else if(_.st==="yellow"){var V=S[0],G=null,$=[0,1].map(function(kt){return Math.hypot(S[(kt+1)%4][0]-S[kt][0],S[(kt+1)%4][1]-S[kt][1])});N&&(S=[S[0],S[1],S[5],S[6]]),_.id==="west"&&(S=S.slice(0,4)),_.id==="ne"&&(S=[S[0],S[1],S[2],S[3]]);var dt=[0,1,2,3].map(function(kt){return Math.hypot(S[(kt+1)%4][0]-S[kt][0],S[(kt+1)%4][1]-S[kt][1])}),X=dt[0]+dt[2]>dt[1]+dt[3]?0:1,rt=function(kt){return S[(kt+X)%4]},st=[(rt(0)[0]+rt(3)[0])/2,(rt(0)[1]+rt(3)[1])/2],Q=[(rt(1)[0]+rt(2)[0])/2,(rt(1)[1]+rt(2)[1])/2],K=N?7:6,vt=function(kt,ge){return[kt[0]+(kt[0]-ge[0])*.035,y+.2,kt[1]+(kt[1]-ge[1])*.035]},$t=[(st[0]+Q[0])/2,(st[1]+Q[1])/2];n.slab(vt(rt(0),$t),vt(rt(1),$t),[Q[0],y+K,Q[1]],[st[0],y+K,st[1]],.8,l[_.st]),n.slab(vt(rt(3),$t),vt(rt(2),$t),[Q[0],y+K,Q[1]],[st[0],y+K,st[1]],.8,l[_.st]),n.tri([rt(0)[0],y,rt(0)[1]],[rt(3)[0],y,rt(3)[1]],[st[0],y+K,st[1]],"#e8e0c8"),n.tri([rt(1)[0],y,rt(1)[1]],[rt(2)[0],y,rt(2)[1]],[Q[0],y+K,Q[1]],"#e8e0c8");for(var It=1;It<(N?14:9);It++){var Xt=It/(N?14:9),te=function(kt,ge){return[kt[0]+(ge[0]-kt[0])*Xt,kt[1]+(ge[1]-kt[1])*Xt]},ft=te(rt(0),rt(1)),Tt=te(st,Q),bt=te(rt(3),rt(2));n.bar([ft[0],y+.5,ft[1]],[Tt[0],y+K+.3,Tt[1]],.5,N?"#545b61":"#c9a24f"),n.bar([bt[0],y+.5,bt[1]],[Tt[0],y+K+.3,Tt[1]],.5,N?"#545b61":"#c9a24f")}}else if(n.poly(S,y-.1,y+2.2,"#d5d4ce",l[_.st]),_.st==="strip")for(var Rt=1;Rt<8;Rt++){var Mt=Rt/8,Ht=function(kt,ge){return[kt[0]+(ge[0]-kt[0])*Mt,kt[1]+(ge[1]-kt[1])*Mt]},Wt=Ht(S[0],S[1]),de=Ht(S[3],S[2]);n.bar([Wt[0],y+3,Wt[1]],[de[0],y+3,de[1]],2.4,Rt%2?"#c5cacd":"#737b82")}if(_.st!=="grey"||_.fl>1.5){var ve=S[0],ae=S[1],Y=(ve[0]+ae[0])/2,Re=(ve[1]+ae[1])/2;n.box(Y-4.5,Y+4.5,9.6,10.4,Re-5,Re+5,"#4a5158"),n.box(Y-3,Y+3,0,9,Re-1.2,Re+1.2,"#33414a")}}),Object.keys(r).forEach(function(_){var y=r[_].mesh(re("#ffffff",{map:s[_],side:Me}));y.userData={id:c,part:"all"},i.scene.add(y),i.register(c,y)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function g(_,y){var E=Nn(i,_,0),x=new Ue,S=_.len/2,N=_.wid/2,w=.62,A=y.l||S-4,I=y.w||N-4,L=y.line||"#f4f4f0";function R(G,$,dt,X,rt,st){x.quad([G,rt,dt],[$,rt,dt],[$,rt,X],[G,rt,X],st)}function O(G,$,dt,X){R(G,$,dt,X,1,L)}function D(G,$,dt,X){for(var rt=0,st=26;rt<st;rt++){var Q=dt+(X-dt)*rt/st,K=dt+(X-dt)*(rt+1)/st,vt=function($t,It){return[G+It*Math.cos($t),1,It*Math.sin($t)]};x.quad(vt(Q,$),vt(K,$),vt(K,$-w),vt(Q,$-w),L)}}if(R(-S,S,-N,N,.6,y.base),y.inner&&R(-A-8,A+8,-I-6,I+6,.78,y.inner),O(-A,A,-I,-I+w),O(-A,A,I-w,I),O(-A,-A+w,-I,I),O(A-w,A,-I,I),y.foot)O(-w/2,w/2,-I,I),D(0,13.4,0,6.2832),R(-.8,.8,-.8,.8,1.02,L),D(-A,26,-1.5708,1.5708),D(A,26,1.5708,4.7124),[-1,1].forEach(function(G){[-6.7,6.7].forEach(function($){x.box(G*A-.3,G*A+.3,.6,9.6,$-.3,$+.3,"#fff"),x.bar([G*A,9.4,$],[G*(A+4.6),.8,$],.4,"#d9dcdc")}),x.box(G*A-.3,G*A+.3,9,9.6,-7,7,"#fff")});else{var T=18.4,F=28.6;O(-A,A,-T,-T+w),O(-A,A,T-w,T),[-F,F].forEach(function(G){O(G-w/2,G+w/2,-T,T)}),O(-F,F,-w/2,w/2),x.box(-.2,.2,.8,4.6,-I-3,I+3,"#33383c"),x.box(-.3,.3,4.4,5,-I-3,I+3,"#fff");var z=new Le;[[-S,-N,S,-N],[S,-N,S,N],[S,N,-S,N],[-S,N,-S,-N]].forEach(function(G){uh(z,[G[0],0,G[1]],[G[2],0,G[3]],13)}),E.add(z.mesh(i.net("#6d8f7a",.45),!1))}var V=x.mesh();E.add(V),V.userData={id:c,part:"all"},i.register(c,V)}g(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),g(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),g(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var p=t.port.rot,f=i.vx(p[0]),d=i.vz(p[1]),M=new Ue,m=0;m<28;m++){var u=m/28*6.2832,b=(m+1)/28*6.2832,v=function(_,y,E){return[f+y*Math.cos(_),E,d+y*Math.sin(_)]};M.quad(v(u,17,1.8),v(b,17,1.8),v(b,17,.4),v(u,17,.4),"#ece8df"),M.quad(v(u,17,1.8),v(b,17,1.8),v(b,14.6,1.8),v(u,14.6,1.8),"#f3f0e8"),M.tri(v(u,14.6,1.7),v(b,14.6,1.7),[f,1.7,d],"#7fa655"),(Math.abs(Math.sin(u))>.3||Math.cos(u)>0)&&(M.bar(v(u,40,4.6),v(b,40,4.6),.9,"#f1eee6"),M.bar(v(u,40,.4),v(u,40,4.6),.8,"#e6e2d8"))}i.put(M.mesh())}function Wf(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return _e(512,256,function(l,c,h){var g=Hn(31+o*7),p=c/4,f=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var d=0;d<4;d++)for(var M=0;M<4;M++){var m=d*p,u=M*f;if(d===1){l.fillStyle=a[2],l.fillRect(m+6,u,p-12,f),l.fillStyle=a[1],l.fillRect(m+10,u+f*.58,p-20,f*.36);var b=g()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(m+12,u+6,p-24,f*.5),b){l.fillStyle="#f2f2ee";for(var v=0;v<=4;v++)l.fillRect(m+11+v*(p-24)/4,u+5,3,f*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(m+14,u+7,p*.2,f*.42)}}else{var _=d===3?62:48,y=m+(p-_)/2;l.fillStyle="#ffffff",l.fillRect(y-4,u+13,_+8,f-28);var E=l.createLinearGradient(0,u+15,0,u+f-17);E.addColorStop(0,"#a3b8c3"),E.addColorStop(1,"#465965"),l.fillStyle=E,l.fillRect(y,u+17,_,f-36),l.fillStyle="#ffffff",l.fillRect(y+_/2-1.5,u+14,3,f-30),g()<.22&&(l.fillStyle="#eef0ef",l.fillRect(y+_+6,u+f*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(m,u+f-3,p,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(p-4,0,5,h),l.fillRect(p*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Ue;o[a.pal]=new Le;for(var c=n[a.pal],h=a.f*e+6,g=a.poly.map(function(Mt){return[i.vx(Mt[0]),i.vz(Mt[1])]}),p=g.length,f=o[a.pal],d=0,M=0;M<p;M++){var m=g[M],u=g[(M+1)%p];d+=m[0]*u[1]-u[0]*m[1]}for(var b=0;b<p;b++){var v=g[b],_=g[(b+1)%p],y=Math.hypot(_[0]-v[0],_[1]-v[1]),E=Math.max(1,Math.round(y/15))/4;y<11?l.quad([v[0],0,v[1]],[_[0],0,_[1]],[_[0],h,_[1]],[v[0],h,v[1]],c[0]):f.quad([v[0],6,v[1]],[_[0],6,_[1]],[_[0],h,_[1]],[v[0],h,v[1]],[0,0],[E,0],[E,a.f/4],[0,a.f/4]),l.quad([v[0],0,v[1]],[_[0],0,_[1]],[_[0],6,_[1]],[v[0],6,v[1]],"#a79b8c");var x=(_[1]-v[1])/y*(d>0?1:-1),S=-(_[0]-v[0])/y*(d>0?1:-1);l.slab([v[0]+x*2,h+3.4,v[1]+S*2],[_[0]+x*2,h+3.4,_[1]+S*2],[_[0]-x*1.2,h+3.4,_[1]-S*1.2],[v[0]-x*1.2,h+3.4,v[1]-S*1.2],3.6,c[2]);var N=Math.max(1,Math.round(y/15));if(y>40)for(var w=1;w<N;w+=4){var A=(w+.1)/N,I=(w+.9)/N,L=function(Mt,Ht){return[v[0]+(_[0]-v[0])*Mt+x*Ht,v[1]+(_[1]-v[1])*Mt+S*Ht]},R=L(A,0),O=L(A,3),D=L(I,3),T=L(I,0),F=(w+.1)/4,z=(w+.9)/4;f.quad([O[0],6,O[1]],[D[0],6,D[1]],[D[0],h-1,D[1]],[O[0],h-1,O[1]],[F,0],[z,0],[z,a.f/4],[F,a.f/4]),l.quad([R[0],6,R[1]],[O[0],6,O[1]],[O[0],h-1,O[1]],[R[0],h-1,R[1]],c[1]),l.quad([D[0],6,D[1]],[T[0],6,T[1]],[T[0],h-1,T[1]],[D[0],h-1,D[1]],c[1]),l.quad([R[0],h-1,R[1]],[O[0],h-1,O[1]],[D[0],h-1,D[1]],[T[0],h-1,T[1]],"#8d8f8f")}}var V=new zn;g.forEach(function(Mt,Ht){Ht?V.lineTo(Mt[0],Mt[1]):V.moveTo(Mt[0],Mt[1])});for(var G=new Gi(V),$=G.attributes.position,dt=G.index.array,X=0;X<dt.length;X+=3)l.tri([$.getX(dt[X]),h,$.getY(dt[X])],[$.getX(dt[X+1]),h,$.getY(dt[X+1])],[$.getX(dt[X+2]),h,$.getY(dt[X+2])],"#a6a6a2");for(var rt=0;rt<p;rt++){var st=g[rt],Q=g[(rt+1)%p],K=Math.hypot(Q[0]-st[0],Q[1]-st[1]);if(!(K<90))for(var vt=-(Q[1]-st[1])/K*(d>0?1:-1),$t=(Q[0]-st[0])/K*(d>0?1:-1),It=0;It<Math.round(K/95);It++){var Xt=(It+.5)/Math.round(K/95),te=st[0]+(Q[0]-st[0])*Xt+vt*24,ft=st[1]+(Q[1]-st[1])*Xt+$t*24;hh(g,te,ft)&&hh(g,te+10,ft+8)&&hh(g,te-10,ft-8)&&l.box(te-8,te+8,h,h+9,ft-6,ft+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(Mt){if(Mt[3]===a.id){var Ht=i.vx(Mt[0]),Wt=i.vz(Mt[1]),de=Math.cos(Mt[2]),ve=Math.sin(Mt[2]),ae=function(Y,Re){return[Ht+de*Y-ve*Re,Wt+ve*Y+de*Re]};l.poly([ae(3,-5),ae(9,-5),ae(9,5),ae(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([ae(3,-3.2),ae(3.4,-3.2),ae(3.4,3.2),ae(3,3.2)],0,8.4,"#5a4336"),l.poly([ae(.5,-5),ae(9,-5),ae(9,5),ae(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var Tt=[i.put(o[a.pal].mesh(re("#ffffff",{map:r[a.pal],side:Me,roughness:.85}))),i.put(l.mesh())],bt=g.map(function(Mt){return Mt[0]}),Rt=g.map(function(Mt){return Mt[1]});i.cityB.push({m:Tt,o:1,min:[Math.min.apply(0,bt)-6,0,Math.min.apply(0,Rt)-6],max:[Math.max.apply(0,bt)+6,h+8,Math.max.apply(0,Rt)+6]})});var s=new Ue;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function hh(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(U,k){return(k||document).querySelector(U)},e=function(U,k){return Array.prototype.slice.call((k||document).querySelectorAll(U))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),g=window.matchMedia("(max-width: 767px)"),p=window.matchMedia("(max-width: 1023px)"),f={},d=null,M=null,m="all",u=function(){},b=function(){};c.forEach(function(U){f[U.getAttribute("data-gp-obj")]=U.getAttribute("data-status")||""});var v;try{v=new vl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{v=null}if(!v||!v.getContext()){i.classList.add("is-nogl"),lt(null);return}var _=g.matches||(navigator.hardwareConcurrency||8)<=4;v.setPixelRatio(Math.min(window.devicePixelRatio||1,_?1.6:2)),v.outputColorSpace=on,v.toneMapping=na,v.toneMappingExposure=1,v.shadowMap.enabled=!0,v.shadowMap.type=hr,v.setClearColor(0,0),v.domElement.className="gp__gl",v.domElement.setAttribute("aria-hidden","true"),r.insertBefore(v.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:v.info,get scene(){return E},get camera(){return S},get controls(){return A},view:function(U,k,q,J,j){var tt=new W(U,0,k);A.target.copy(tt),S.position.set(U+q*Math.sin(j)*Math.sin(J),q*Math.cos(j),k+q*Math.sin(j)*Math.cos(J)),A.update(),G=!0},tile:function(U,k,q,J,j,tt){v.setPixelRatio(1),v.setSize(j,tt,!1),S.aspect=U/k,S.setViewOffset(U,k,q,J,j,tt),S.updateProjectionMatrix(),v.render(E,S);var xt=v.domElement.toDataURL("image/png");return S.clearViewOffset(),S.updateProjectionMatrix(),xt},quality:function(){N.shadow.mapSize.set(8192,8192),N.shadow.map&&N.shadow.map.dispose(),N.shadow.map=null,v.shadowMap.needsUpdate=!0},project:function(U,k){S.aspect=U/k,S.clearViewOffset(),S.updateProjectionMatrix(),E.updateMatrixWorld(!0);var q={parts:{},pins:{},tags:{},dirs:{}},J=new W;function j(tt){return tt.project(S),[+((tt.x*.5+.5)*U).toFixed(1),+((-tt.y*.5+.5)*k).toFixed(1)]}return Object.keys(T).forEach(function(tt){T[tt].forEach(function(xt){if(!(xt.isInstancedMesh||!xt.geometry||!xt.geometry.attributes.position))for(var ct=tt+"|"+(xt.userData.part||tt),ot=xt.geometry.attributes.position,ut=q.parts[ct]=q.parts[ct]||[],Jt=Math.max(1,Math.floor(ot.count/400)),yt=0;yt<ot.count;yt+=Jt)J.fromBufferAttribute(ot,yt).applyMatrix4(xt.matrixWorld),ut.push(j(J))})}),Object.keys(F).forEach(function(tt){q.pins[tt]=j(F[tt].clone())}),Object.keys(z).forEach(function(tt){q.tags[tt]=j(z[tt].clone())}),Object.keys(I.extdir||{}).forEach(function(tt){var xt=I.extdir[tt],ct=F.b41.clone(),ot=F.b41.clone();ot.x+=xt[0]*400,ot.z+=xt[1]*400;var ut=j(ct),Jt=j(ot);q.dirs[tt]=+Math.atan2(Jt[1]-ut[1],Jt[0]-ut[0]).toFixed(3)}),q}});var y=new ee("#e4ebef"),E=new or;E.fog=new Is(y,4200,10500);var x=new is(v);E.environment=x.fromScene(new wl,.04).texture,E.environmentIntensity=.5;var S=new dn(30,1,10,16e3);E.add(new qs(14543350,6251088,.75));var N=new ta(16772300,2.9);N.position.set(-1250,1150,900),N.castShadow=!0,N.shadow.mapSize.set(_?2048:4096,_?2048:4096);var w=N.shadow.camera;w.left=-2700,w.right=2700,w.top=1500,w.bottom=-1500,w.near=100,w.far=5200,N.shadow.bias=-3e-4,N.shadow.normalBias=2.2,E.add(N),E.add(N.target);var A=new El(S,v.domElement);A.enableDamping=!0,A.dampingFactor=.09,A.minDistance=160,A.maxDistance=5200,A.minPolarAngle=.12,A.maxPolarAngle=1.25,A.zoomToCursor=!0,A.zoomSpeed=1.2,v.domElement.style.touchAction="pan-y";var I,L,R,O=1600,D=[],T={},F={},z={},V=e(".gp-tag",i),G=!0;function $(U,k,q,J,j,tt){return function(xt,ct,ot){var ut=Hn(j||3);xt.fillStyle=U,xt.fillRect(0,0,ct,ot);for(var Jt=0;Jt<q;Jt++){var yt=(ut()-.5)*k;xt.fillStyle="rgba("+(yt>0?"255,255,255,":"0,0,0,")+Math.abs(yt).toFixed(3)+")",xt.fillRect(ut()*ct,ut()*ot,J*(.5+ut()),J*(.5+ut()))}tt&&tt(xt,ct,ot,ut)}}function dt(U,k,q,J){return $(U,.12,900,2,9,function(j,tt,xt){j.strokeStyle=k,j.lineWidth=1.5;for(var ct=0;ct<=xt;ct+=J)j.beginPath(),j.moveTo(0,ct),j.lineTo(tt,ct),j.stroke();for(var ot=0;ot*J<xt;ot++)for(var ut=ot%2*q/2;ut<=tt;ut+=q)j.beginPath(),j.moveTo(ut,ot*J),j.lineTo(ut,ot*J+J),j.stroke()})}var X={};function rt(){X.grass=_e(256,256,$("#80a458",.2,5e3,2.2,5),1/70,1/70),X.meadow=_e(1024,1024,$("#84a259",.15,26e3,2.4,6,function(U,k,q,J){for(var j=0;j<46;j++){var tt=J()*k,xt=J()*q,ct=60+J()*190,ot=J(),ut=U.createRadialGradient(tt,xt,0,tt,xt,ct),Jt=ot<.35?"166,170,98":ot<.7?"110,146,72":"132,160,84";ut.addColorStop(0,"rgba("+Jt+",.5)"),ut.addColorStop(1,"rgba("+Jt+",0)");for(var yt=-k;yt<=k;yt+=k)for(var At=-q;At<=q;At+=q)U.save(),U.translate(yt,At),U.fillStyle=ut,U.fillRect(tt-ct,xt-ct,ct*2,ct*2),U.restore()}}),1,1),X.asphalt=_e(256,256,$("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.road=_e(256,256,$("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.paving=_e(256,256,dt("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),X.deck=_e(256,256,dt("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),X.sand=_e(256,256,$("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),X.court=_e(256,256,$("#3fae4a",.07,1500,2,11,function(U,k,q){U.fillStyle="rgba(255,255,255,.09)";for(var J=0;J<k;J+=64)U.fillRect(J,0,32,q)}),1/36,1/36),X.lawn=_e(256,256,$("#7ba453",.2,5e3,2,15),1,1),X.wood=_e(256,256,$("#b08a62",.12,2500,2,16,function(U,k,q){U.fillStyle="rgba(70,45,25,.35)";for(var J=0;J<q;J+=21)U.fillRect(0,J,k,2)}),1,1),X.stone=_e(256,256,dt("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),X.curb=_e(32,32,$("#d3cfc6",.06,60,2,21),1,1),X.dirt=_e(256,256,$("#bfa980",.18,6e3,2.4,17),1,1),X.dogs=_e(256,256,$("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(U){X[U].repeat.set(1,1)}),X.gravel=_e(256,256,$("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function st(U){return U-L}function Q(U){return-(U-R)}function K(U){return U-R}function vt(U){var k=new zn;return U.forEach(function(q,J){J?k.lineTo(st(q[0]),Q(q[1])):k.moveTo(st(q[0]),Q(q[1]))}),k}function $t(U,k){var q=vt(U);return(k||[]).forEach(function(J){var j=new Ei;J.forEach(function(tt,xt){xt?j.lineTo(st(tt[0]),Q(tt[1])):j.moveTo(st(tt[0]),Q(tt[1]))}),q.holes.push(j)}),q}function It(U,k,q){if(!U.length)return null;var J=new Gi(U);J.rotateX(-Math.PI/2);var j=new Se(J,k);return j.position.y=q,j.receiveShadow=!0,E.add(j),j}function Xt(U,k,q,J){var j=[];U.forEach(function(ct){var ot=st(ct[0]),ut=K(ct[1]),Jt=st(ct[2]),yt=K(ct[3]),At=Jt-ot,ue=yt-ut,ye=Math.hypot(At,ue)||1,Kt=-ue/ye*k/2,pe=At/ye*k/2;j.push(ot+Kt,q,ut+pe,Jt+Kt,q,yt+pe,Jt-Kt,q,yt-pe,ot+Kt,q,ut+pe,Jt-Kt,q,yt-pe,ot-Kt,q,ut-pe)});var tt=new ze;tt.setAttribute("position",new le(j,3)),tt.computeVertexNormals();var xt=new Se(tt,J);return xt.receiveShadow=!0,E.add(xt),xt}var te={},ft={},Tt=null,bt=function(){return 0},Rt={TX:X,vx:st,vz:K,lite:_,brick:!_,get scene(){return E},get cx(){return L},get cy(){return R},gy:function(U,k){return bt(U,k)},put:function(U){return U&&E.add(U),U},register:function(U,k){C(U,k)},anchor:function(U,k,q,J){F[U]=new W(k,q,J)},net:function(U,k){return Tt=Tt||_e(64,64,function(q){q.clearRect(0,0,64,64),q.strokeStyle="#fff",q.lineWidth=5;for(var J=0;J<=64;J+=32)q.beginPath(),q.moveTo(J,0),q.lineTo(J,64),q.stroke(),q.beginPath(),q.moveTo(0,J),q.lineTo(64,J),q.stroke()},1,1),re(U,{map:Tt,transparent:!0,opacity:k,depthWrite:!1,side:Me})},roofTex:function(U){return te[U]=te[U]||(U==="seam"?_e(128,128,function(k,q,J){k.fillStyle="#ffffff",k.fillRect(0,0,q,J);for(var j=0;j<q;j+=32)k.fillStyle="rgba(0,0,0,.35)",k.fillRect(j,0,3,J),k.fillStyle="rgba(255,255,255,.6)",k.fillRect(j+3,0,2,J)},1,1):_e(256,256,function(k,q,J){var j=Hn(4);k.fillStyle="#f4f2ee",k.fillRect(0,0,q,J);for(var tt=0;tt<16;tt++)for(var xt=0;xt<12;xt++)k.fillStyle="rgba(0,0,0,"+(j()*.13).toFixed(3)+")",k.fillRect(xt*21.3+tt%2*10,tt*16,20,15);k.fillStyle="rgba(0,0,0,.16)";for(var ct=0;ct<J;ct+=16)k.fillRect(0,ct,q,2)},1,1))},numTex:function(U){return ft[U]=ft[U]||_e(256,192,function(k,q,J){k.clearRect(0,0,q,J),k.fillStyle="#c4161c",k.font="900 170px Arial, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(U,q/2,J*.54)},1,1,!0)}};function Mt(U){I=U,L=U.center[0],R=U.center[1],lh.aniso=Math.min(8,v.capabilities.getMaxAnisotropy()),bt=If(U.tin),N.target.position.set(st(1e3),0,150),N.position.copy(N.target.position).add(new W(-1050,1450,1e3)),rt(),kt(U),Pt(U),Oe(U),Pf(Rt,U),Df(Rt,U),Lf(Rt,U),U.water.forEach(function(J){var j=It([vt(J.q)],re("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),J.z+1.15);j.userData={id:J.id,flat:!0,base:new ee("#2fa6cc")},C(J.id,j)});var k=U.water[0],q=new Ue;k.q.forEach(function(J,j){var tt=k.q[(j+1)%4];q.bar([st(J[0]),k.z+1.1,K(J[1])],[st(tt[0]),k.z+1.1,K(tt[1])],1.6,"#f4f1ea")}),E.add(q.mesh()),Cf(Rt,U.houses),zf(Rt,U),Gf(Rt,U),Vf(Rt,U),Hf(Rt,U),Wf(Rt,U),Ff(Rt,U),Nf(Rt,U),Uf(Rt,U),Of(Rt,U),Bf(Rt,U),ie(U),ce(U),Object.keys(U.anchors).forEach(function(J){var j=U.anchors[J];F[J]=new W(st(j[0]),j[2],K(j[1]))}),Object.keys(U.tags).forEach(function(J){var j=U.tags[J];z[J]=new W(st(j[0]),j[2],K(j[1]))})}var Ht=null;function Wt(U){var k=Ht.wl;if(U<=k[0][1])return k[0][0];for(var q=1;q<k.length;q++)if(U<=k[q][1]){var J=(U-k[q-1][1])/(k[q][1]-k[q-1][1]);return k[q-1][0]+J*(k[q][0]-k[q-1][0])}return k[k.length-1][0]}function de(U){var k=Ht.H,q=Ht.B,J=Ht.C;if(U<=0)return-k-4-Math.min(-U,300)*.06;if(U<=q)return-k-4+6*U/q;if(U<=q+J){var j=(U-q)/J;return j=j*j*(3-2*j),-k+2+(k-2)*j}return 0}var ve=-7e3,ae=8200,Y=-4600,Re=5600;function kt(U){Ht=U.coast;for(var k=Ht.B+Ht.C,q=[],J=Y;J<=Re;J+=30)q.push(J);var j=new zn;q.forEach(function(hn,tr){var er=st(Wt(hn)+k),Ve=-K(hn);tr?j.lineTo(er,Ve):j.moveTo(er,Ve)}),j.lineTo(st(ae),-K(Re)),j.lineTo(st(ae),-K(Y));var tt=X.meadow.clone();tt.repeat.set(1/900,1/900),tt.needsUpdate=!0,It([j],re("#ffffff",{map:tt}),-.6);var xt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],ct=[],ot=[],ut=[],Jt=[],yt=new ee,At=Hn(77),ue=new ee("#e8d6a6"),ye=new ee("#c9b78c"),Kt=new ee("#5f8c8a"),pe=new ee("#c4a273"),Ge=new ee("#7f8d52"),Ce=new ee("#8aa35b");q.forEach(function(hn){var tr=Wt(hn),er=Math.sin(hn/37)*.5+Math.sin(hn/13.7+1.3)*.5;xt.forEach(function(Ve){var fs=de(Ve);if(Ve>Ht.B&&Ve<k&&(fs+=er*2.2*Math.sin(Math.PI*(Ve-Ht.B)/Ht.C)),ct.push(st(tr+Ve),fs,K(hn)),ut.push((tr+Ve)/60,hn/60),Ve<-60)yt.copy(Kt).lerp(ye,Math.max(0,(Ve+900)/840)*.6);else if(Ve<Ht.B*.62)yt.copy(ye).lerp(ue,Math.max(0,(Ve+60)/(60+Ht.B*.62)));else if(Ve<Ht.B+4)yt.copy(ue);else if(Ve<k-4){var Xf=(Ve-Ht.B)/Ht.C,Yf=Math.sin(Ve*.9+hn*.004)*.5+.5;yt.copy(pe).lerp(Ge,Xf>.78?.75:.12+.2*Yf+(At()-.5)*.15)}else yt.copy(Ce);ot.push(yt.r,yt.g,yt.b)})});for(var De=xt.length,Ye=0;Ye<q.length-1;Ye++)for(var an=0;an<De-1;an++){var ui=Ye*De+an,Qn=ui+1,Qt=ui+De,we=Qt+1;Jt.push(ui,Qt,Qn,Qn,Qt,we)}var Zt=new ze;if(Zt.setAttribute("position",new le(ct,3)),Zt.setAttribute("color",new le(ot,3)),Zt.setAttribute("uv",new le(ut,2)),Zt.setIndex(Jt),Zt.computeVertexNormals(),Zt.attributes.normal.getY(0)<0){for(var Te=0;Te<Jt.length;Te+=3){var mn=Jt[Te+1];Jt[Te+1]=Jt[Te+2],Jt[Te+2]=mn}Zt.setIndex(Jt),Zt.computeVertexNormals()}X.terr=X.terr||_e(256,256,$("#ffffff",.12,6e3,1.8,41),1,1);var Je=new Se(Zt,re("#ffffff",{vertexColors:!0,map:X.terr}));Je.receiveShadow=!0,E.add(Je);var Un=_e(256,256,function(hn,tr,er){hn.fillStyle="#ffffff",hn.fillRect(0,0,tr,er);for(var Ve=Hn(5),fs=0;fs<140;fs++)hn.fillStyle="rgba(255,255,255,"+(.25+Ve()*.3)+")",hn.globalAlpha=1,hn.fillStyle=Ve()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",hn.fillRect(Ve()*tr,Ve()*er,10+Ve()*40,1.5+Ve()*2)},1/140,1/140),ti=new xn(14e3,Re-Y);ti.rotateX(-Math.PI/2);for(var Qi=ti.attributes.uv,fi=0;fi<Qi.count;fi++)Qi.setXY(fi,Qi.getX(fi)*14e3,Qi.getY(fi)*(Re-Y));var yr=new Se(ti,re("#2a7fb0",{map:Un,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));yr.position.set(st(Wt(400)-7e3+20),-Ht.H-.5,K((Y+Re)/2)),yr.renderOrder=2,E.add(yr);for(var Mr=[],fh=Ht.B*.58,Wn=Y;Wn<Re;Wn+=30){var Rl=Wt(Wn)+fh,Cl=Wt(Wn+30)+fh,Il=2.2+Math.sin(Wn/50)*1.2,Sr=-Ht.H-.25;Mr.push(st(Rl-Il),Sr,K(Wn),st(Cl-Il),Sr,K(Wn+30),st(Cl+1),Sr,K(Wn+30),st(Rl-Il),Sr,K(Wn),st(Cl+1),Sr,K(Wn+30),st(Rl+1),Sr,K(Wn))}var Pl=new ze;Pl.setAttribute("position",new le(Mr,3)),Pl.computeVertexNormals();var dh=new Se(Pl,re("#ffffff",{transparent:!0,opacity:.7,side:Me,depthWrite:!1}));dh.renderOrder=3,E.add(dh)}function ge(U){var k={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[U],q=k.length<2;return _e(256,256,$(k[0],.12,4e3,1.6,U.length*7,function(J,j,tt,xt){if(q)for(var ct=0;ct<(U==="dry"?900:1500);ct++){J.fillStyle=U==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][ct%2]:U==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][ct%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][ct%3];var ot=1.5+xt()*2.5;J.fillRect(xt()*j,xt()*tt,ot,ot)}else for(var ut=0;ut<tt;ut+=8)J.fillStyle=k[1],J.fillRect(0,ut,j,3),J.fillStyle=k[2],J.fillRect(0,ut+4,j,2);if(U==="yellow"||U==="flower")for(var Jt=0;Jt<900;Jt++)J.fillStyle=U==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",J.fillRect(xt()*j,Math.floor(xt()*tt/8)*8+1,2,2);if(U==="steppe")for(var yt=0;yt<400;yt++)J.fillStyle=xt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",J.fillRect(xt()*j,xt()*tt,3,3)}),1/150,1/150)}function Pt(U){var k={};U.fields.forEach(function(J){J.c||(k[J.k]=k[J.k]||[]).push(vt(J.o))});var q={};U.fields.forEach(function(J){if(!J.c)return;var j=q[J.k]=q[J.k]||{p:[],c:[],u:[]},tt=[[0,.9],[.5,.8],[.8,.35],[1,0]],xt=J.o.length;function ct(Jt,yt){var At=J.o[Jt%xt],ue=J.c[0]+(At[0]-J.c[0])*yt[0],ye=J.c[1]+(At[1]-J.c[1])*yt[0];j.p.push(st(ue),-.4,K(ye)),j.c.push(1,1,1,yt[1]),j.u.push(ue,ye)}for(var ot=0;ot<xt;ot++)for(var ut=0;ut<3;ut++)ct(ot+1,tt[ut+1]),ct(ot,tt[ut+1]),ct(ot,tt[ut]),ut&&(ct(ot+1,tt[ut]),ct(ot+1,tt[ut+1]),ct(ot,tt[ut]))}),Object.keys(q).forEach(function(J){for(var j=q[J],tt=new ze,xt=[],ct=0;ct<j.p.length/3;ct++)xt.push(0,1,0);tt.setAttribute("position",new le(j.p,3)),tt.setAttribute("normal",new le(xt,3)),tt.setAttribute("color",new le(j.c,4)),tt.setAttribute("uv",new le(j.u,2));var ot=new Se(tt,re("#ffffff",{map:ge(J),vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));ot.receiveShadow=!0,E.add(ot)}),Object.keys(k).forEach(function(J){It(k[J],re("#ffffff",{map:ge(J)}),-.25)})}function Oe(U){var k=U.descent;if(k){var q=Wt(k.y),J=k.x0-q,j=k.x1-q,tt=30,xt=(J-j)/tt,ct=new rn(xt+.6,2.2,k.w);ct.translate(0,-1.1,0);var ot=new Ke(ct,re("#e9e5dc",{roughness:.8}),tt),ut=new rn(xt+.6,4.5,1.4);ut.translate(0,.6,0);for(var Jt=new Ke(ut,re("#cfcac0"),tt*2),yt=new Be,At=0;At<tt;At++){var ue=J-(At+.5)*xt,ye=de(ue)+.9;yt.position.set(st(q+ue),ye,K(k.y)),yt.rotation.set(0,0,0),yt.updateMatrix(),ot.setMatrixAt(At,yt.matrix),[-1,1].forEach(function(Kt,pe){yt.position.set(st(q+ue),ye,K(k.y+Kt*(k.w/2+.7))),yt.updateMatrix(),Jt.setMatrixAt(At*2+pe,yt.matrix)})}ot.castShadow=ot.receiveShadow=Jt.castShadow=!0,E.add(ot),E.add(Jt),C("sea-descent",ot),ot.userData={id:"sea-descent"}}}function ie(U){var k=Hn(21);function q(Qt){for(var we=[],Zt=0;Zt<Qt;Zt++){var Te=.5+k()*.32,mn=new Ys(Te,1);mn.deleteAttribute("normal"),mn.deleteAttribute("uv"),mn=wf(mn),mn.translate((k()-.5)*.75,(k()-.35)*.6,(k()-.5)*.75),we.push(mn)}for(var Je=Ji(we),Un=Je.attributes.position,ti=0;ti<Un.count;ti++){var Qi=Un.getX(ti),fi=Un.getY(ti),yr=Un.getZ(ti),Mr=1+.09*Math.sin(Qi*9.1+fi*4.3)*Math.cos(yr*7.7-fi*3.1);Un.setXYZ(ti,Qi*Mr,fi*Mr,yr*Mr)}return Je.computeVertexNormals(),Je}function J(){return Ji([new ki(.45,.42,8).translate(0,.5,0),new ki(.38,.36,8).translate(0,.68,0),new ki(.28,.3,8).translate(0,.84,0),new ki(.15,.22,7).translate(0,.98,0)])}var j=U.trees,tt=j.filter(function(Qt){return!Qt[3]}),xt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],ct=j.filter(function(Qt){return Qt[3]===1}),ot=j.filter(function(Qt){return Qt[3]===2||Qt[3]===4}),ut=j.filter(function(Qt){return Qt[3]===3}),Jt=ct.filter(function(Qt,we){return we%10>-1}),yt=ct.filter(function(Qt,we){return we%10<0}),At=new Be,ue=new ee,ye=new bi(.5,.75,1,6);ye.translate(0,.5,0);var Kt=new Ke(ye,re("#5a4431"),j.length-ot.length),pe=new Ke(q(5),re("#ffffff",{roughness:.95}),tt.length),Ge=new Ke(q(2),re("#ffffff",{roughness:.95}),yt.length),Ce=new Ke(J(),re("#ffffff",{roughness:.95,flatShading:!0}),Jt.length),De=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Ye=0;tt.forEach(function(Qt,we){var Zt=Qt[2]*1.25,Te=6+Zt*.7;At.position.set(st(Qt[0]),bt(Qt[0],Qt[1]),K(Qt[1])),At.rotation.set(0,we*1.7,0),At.scale.set(Zt*.12,Te,Zt*.12),At.updateMatrix(),Kt.setMatrixAt(Ye++,At.matrix),At.position.y+=Te+Zt*.7,At.scale.set(Zt,Zt*1.05,Zt),At.updateMatrix(),pe.setMatrixAt(we,At.matrix),pe.setColorAt(we,ue.set(xt[we*7%xt.length]))}),yt.forEach(function(Qt,we){var Zt=19+Qt[2]*2.3,Te=6.4+Qt[2]*.6;At.position.set(st(Qt[0]),bt(Qt[0],Qt[1]),K(Qt[1])),At.rotation.set(0,we*2.3,0),At.scale.set(Te*.09,Zt*.86,Te*.09),At.updateMatrix(),Kt.setMatrixAt(Ye++,At.matrix),At.position.y+=Zt-Te*.5,At.scale.set(Te,Te*.8,Te),At.updateMatrix(),Ge.setMatrixAt(we,At.matrix),Ge.setColorAt(we,ue.set(De[we*3%De.length]))}),Jt.forEach(function(Qt,we){var Zt=22+Qt[2]*3,Te=Qt[2]*1.6;At.position.set(st(Qt[0]),bt(Qt[0],Qt[1]),K(Qt[1])),At.rotation.set(0,we*2.1,0),At.scale.set(Te*.07,Zt*.5,Te*.07),At.updateMatrix(),Kt.setMatrixAt(Ye++,At.matrix),At.position.y+=-Zt*.12,At.scale.set(Te,Zt,Te),At.updateMatrix(),Ce.setMatrixAt(we,At.matrix),Ce.setColorAt(we,ue.set(De[we*5%De.length]))});var an=new Ke(q(3),re("#ffffff",{roughness:1}),ot.length),ui=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];ot.forEach(function(Qt,we){var Zt=Qt[2]*1.25;At.position.set(st(Qt[0]),(Qt[4]===void 0?bt(Qt[0],Qt[1]):Qt[4])+Zt*.42,K(Qt[1])),At.rotation.set(0,we*1.3,0),At.scale.set(Zt,Zt*.72,Zt),At.updateMatrix(),an.setMatrixAt(we,At.matrix),an.setColorAt(we,ue.set(Qt[3]===4?xt[we%xt.length]:ui[we*3%ui.length]))});var Qn=new Ke(q(4),re("#ffffff",{roughness:.95}),ut.length);ut.forEach(function(Qt,we){var Zt=Qt[2]*1.1,Te=8;At.position.set(st(Qt[0]),bt(Qt[0],Qt[1]),K(Qt[1])),At.rotation.set(0,we*2.7,0),At.scale.set(Zt*.1,Te,Zt*.1),At.updateMatrix(),Kt.setMatrixAt(Ye++,At.matrix),At.position.y+=Te+Zt*1.9,At.scale.set(Zt*.62,Zt*2.5,Zt*.62),At.updateMatrix(),Qn.setMatrixAt(we,At.matrix),Qn.setColorAt(we,ue.set(xt[we*5%xt.length]))}),[Kt,pe,Ge,Ce,an,Qn].forEach(function(Qt){Qt.castShadow=!0,Qt.receiveShadow=!0,E.add(Qt)})}function ce(U){if(!U.cars.length)return;function k(yt,At,ue){var ye=new zn;yt.forEach(function(pe,Ge){Ge?ye.lineTo(pe[0],pe[1]):ye.moveTo(pe[0],pe[1])});var Kt=new Xs(ye,{depth:At,bevelEnabled:!!ue,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Kt.translate(0,0,-At/2),Kt}var q=Ji([k([[-13.4,1.4],[-13.6,4.2],[-12.2,5.4],[-5.4,5.9],[8.6,5.9],[12.8,5.2],[13.6,3.8],[13.4,1.4]],9.6,!0),k([[-3.2,8.6],[5.2,8.6],[5.2,9.3],[-3.2,9.3]],9.4,!1)].map(function(yt){return yt.toNonIndexed&&yt.index?yt.toNonIndexed():yt})),J=k([[-6.2,5.9],[-3.4,8.7],[5.4,8.7],[8.8,5.9]],9.8,!1),j=Ji([[-8.4,-4.4],[8.4,-4.4],[-8.4,4.4],[8.4,4.4]].map(function(yt){return new bi(2.1,2.1,1.8,12).rotateX(Math.PI/2).translate(yt[0],2.1,yt[1]).toNonIndexed()})),tt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],xt=new Ke(q,re("#ffffff",{roughness:.3,metalness:.5}),U.cars.length),ct=new Ke(J,re("#26323b",{roughness:.08,metalness:.7,envMapIntensity:1.6}),U.cars.length),ot=new Ke(j,re("#1b1d20"),U.cars.length),ut=new Be,Jt=new ee;U.cars.forEach(function(yt,At){ut.position.set(st(yt[0]),bt(yt[0],yt[1])+.4,K(yt[1])),ut.rotation.set(0,-yt[2],0),ut.scale.set(.74,.8,.76);var ue=Math.cos(yt[2]),ye=Math.sin(yt[2]);ut.rotation.z=Math.atan2(bt(yt[0]+ue*8,yt[1]+ye*8)-bt(yt[0]-ue*8,yt[1]-ye*8),16),ut.rotation.order="YXZ",ut.updateMatrix(),xt.setMatrixAt(At,ut.matrix),ct.setMatrixAt(At,ut.matrix),ot.setMatrixAt(At,ut.matrix),xt.setColorAt(At,Jt.set(tt[yt[3]]))}),[xt,ct,ot].forEach(function(yt){yt.castShadow=!0,E.add(yt)})}function B(U,k){for(var q=0,J=0,j=0,tt=0,xt=U.length;tt<xt;tt++){var ct=U[tt],ot=U[(tt+1)%xt],ut=ct[0]*ot[1]-ot[0]*ct[1];q+=ut,J+=(ct[0]+ot[0])*ut,j+=(ct[1]+ot[1])*ut}return Math.abs(q)<1e-6?(J=U[0][0],j=U[0][1]):(J/=3*q,j/=3*q),new W(st(J),k,K(j))}function C(U,k){(T[U]=T[U]||[]).push(k),D.push(k)}var et=0,St=0;function _t(){return{w:r.clientWidth,h:r.clientHeight}}function Lt(){var U=_t();v.setSize(U.w,U.h,!1),S.aspect=U.w/U.h,Ft(),G=!0}function Ft(){var U=_t();et>.5?S.setViewOffset(U.w+et,U.h,et,0,U.w,U.h):S.clearViewOffset(),S.updateProjectionMatrix()}var pt=Vn.degToRad(15.5),mt=.8,Dt=new W(Math.sin(mt)*Math.sin(pt),Math.cos(mt),Math.sin(mt)*Math.cos(pt)),H=-1400,gt=3560;function ht(){var U=_t(),k=U.w/U.h,q=Math.tan(Vn.degToRad(S.fov/2)),J=(gt-H)/2,j=(J+40)/(q*k),tt=620/q;return{target:new W(st((H+gt)/2),0,-40),dist:Math.min(A.maxDistance,Math.max(j,tt))}}var Ot=new W(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function Ct(){return p.matches?{target:new W(st(260),0,600-R),dist:g.matches?2900:2500,dir:Ot}:ht()}function Nt(){var U=Ct();Et(U.target,U.dist,U.dir||Dt)}function jt(U){A.target.copy(U.target),S.position.copy(U.target).addScaledVector(U.dir||Dt,U.dist),S.lookAt(U.target),A.update(),G=!0}var se=null;function Et(U,k,q){var J=q||S.position.clone().sub(A.target).normalize(),j={t:A.target.clone(),p:S.position.clone()},tt={t:U.clone(),p:U.clone().addScaledVector(J,k)};if(n){A.target.copy(tt.t),S.position.copy(tt.p),A.update(),G=!0;return}se={from:j,to:tt,t0:performance.now(),dur:950}}function ne(U){return U<.5?4*U*U*U:1-Math.pow(-2*U+2,3)/2}function xe(){var U=A.target,k=Vn.clamp(U.x,st(-1500),st(4300)),q=Vn.clamp(U.z,-900,1500);if(k!==U.x||q!==U.z||U.y!==0){var J=new W(k-U.x,-U.y,q-U.z);U.add(J),S.position.add(J)}}function Gt(U){var k=new In;return(T[U]||[]).forEach(function(q){k.expandByObject(q)}),k}var Ie={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function Ze(U){var k=Gt(U);if(k.isEmpty()){if(F[U])var q=Ie[U];Et(new W(F[U].x,0,F[U].z),q?340:520,q&&new W(Math.sin(q[1])*Math.sin(q[0]),Math.cos(q[1]),Math.sin(q[1])*Math.cos(q[0])));return}var J=k.getCenter(new W);J.y=0;var j=k.getSize(new W),tt=Ie[U],xt=Vn.clamp(Math.max(j.x,j.z)*2.4+(tt?220:260),tt?300:380,1500);Et(J,xt,tt&&new W(Math.sin(tt[1])*Math.sin(tt[0]),Math.cos(tt[1]),Math.sin(tt[1])*Math.cos(tt[0])))}function En(U){var k=S.position.distanceTo(A.target)*U;Et(A.target.clone(),Vn.clamp(k,A.minDistance,A.maxDistance))}var ga=1300,sn=new W,_a=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],vr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],va=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40]];function li(U,k){var q=k.getBoundingClientRect(),J=[],j=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(ot){var ut=ot.getBoundingClientRect();ut.width&&J.push([ut.left-q.left,ut.top-q.top,ut.right-q.left,ut.bottom-q.top])});for(var tt=J.length,xt=U.filter(function(ot){return/gp-pin--(built|building|soon)/.test(ot.el.className)&&!ot.el.classList.contains("is-active")}),ct=0;ct<3;ct++)xt.forEach(function(ot,ut){for(var Jt=ut+1;Jt<xt.length;Jt++){var yt=xt[Jt],At=yt.x-ot.x,ue=yt.y-ot.y,ye=Math.hypot(At,ue)||1,Kt=Math.min(ot.el.offsetHeight,yt.el.offsetHeight)+1-ye;Kt<=0||(At*=Kt/ye/2,ue*=Kt/ye/2,ot.x-=At,ot.y-=ue,yt.x+=At,yt.y+=ue,ot.mv=yt.mv=1)}});return xt.forEach(function(ot){ot.mv&&(ot.el.style.transform="translate3d("+ot.x.toFixed(1)+"px,"+ot.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),U.forEach(function(ot){if(ot.el.classList.contains("gp-pin--ext")){j.push(ot);return}if(getComputedStyle(ot.el).visibility==="visible"){var ut=ot.el.offsetWidth,Jt=ot.el.offsetHeight;J.push([ot.x-ut/2,ot.y-Jt/2,ot.x+ut/2,ot.y+Jt/2])}}),j.sort(function(ot,ut){return _a.indexOf(ot.el.getAttribute("data-gp-open"))-_a.indexOf(ut.el.getAttribute("data-gp-open"))}),j.forEach(function(ot){var ut=ot.el;ut.classList.contains("is-collapsed")||(ut._w=ut.offsetWidth,ut._h=ut.offsetHeight);for(var Jt=ut._w||120,yt=ut._h||36,At=0,ue=0,ye=!0,Kt=0;Kt<vr.length&&ye;Kt++){At=vr[Kt][0]*Jt,ue=vr[Kt][1];var pe=[ot.x+At-Jt/2-3,ot.y+ue-yt/2-3,ot.x+At+Jt/2+3,ot.y+ue+yt/2+3];ye=pe[0]<0||pe[1]<0||pe[2]>q.width||pe[3]>q.height||J.some(function(Zt){return pe[0]<Zt[2]&&pe[2]>Zt[0]&&pe[1]<Zt[3]&&pe[3]>Zt[1]})}var Ge=!1,Ce=ut.querySelector(".gp-pin__dir")?33:20;if(ye&&ot.alts){var De=function(Zt,Te,mn){return!(Zt[0]-Te<0||Zt[1]-mn<0||Zt[0]+Te>q.width||Zt[1]+mn>q.height||J.some(function(Je){return Zt[0]-Te<Je[2]&&Zt[0]+Te>Je[0]&&Zt[1]-mn<Je[3]&&Zt[1]+mn>Je[1]}))},Ye=ot.alts().sort(function(Zt,Te){return Math.hypot(Zt[0]-ot.x,Zt[1]-ot.y)-Math.hypot(Te[0]-ot.x,Te[1]-ot.y)}),an=Ye.filter(function(Zt){return De(Zt,Jt/2+3,yt/2+3)})[0];ye=!an,an=an||Ye.filter(function(Zt){return De(Zt,22,20)})[0],an?(At=an[0]-ot.x,ue=an[1]-ot.y):Ge=!0}else if(ye){At=ue=0;var ui=function(Zt,Te,mn){var Je=[ot.x+Zt-Ce,ot.y+Te-18,ot.x+Zt+Ce,ot.y+Te+18];return Je[0]<0||Je[1]<0||Je[2]>q.width||Je[3]>q.height||J.slice(0,mn).some(function(Un){return Je[0]<Un[2]&&Je[2]>Un[0]&&Je[1]<Un[3]&&Je[3]>Un[1]})},Qn=va.filter(function(Zt){return!ui(Zt[0],Zt[1],J.length)})[0];Qn?(At=Qn[0],ue=Qn[1]):Ge=ui(0,0,tt)}if(ut.classList.toggle("is-off",Ge),!Ge){ut.classList.contains("is-collapsed")!==ye&&ut.classList.toggle("is-collapsed",ye),(At||ue)&&(ut.style.transform="translate3d("+(ot.x+At).toFixed(1)+"px,"+(ot.y+ue).toFixed(1)+"px,0) translate(-50%,-50%)");var Qt=ye?Ce*2-2:Jt,we=ye?34:yt;J.push([ot.x+At-Qt/2,ot.y+ue-we/2,ot.x+At+Qt/2,ot.y+ue+we/2])}}),J}var Ki=new W,ci=new W;function xa(){var U=_t(),k=S.position.distanceTo(A.target),q=null,J=[];F.b41&&(Ki.copy(F.b41).project(S),q={x:(Ki.x*.5+.5)*U.w,y:(-Ki.y*.5+.5)*U.h}),i.classList.toggle("is-detail",k<ga),l.forEach(function(tt){var xt=F[tt.getAttribute("data-gp-open")];if(xt){sn.copy(xt).project(S);var ct=(sn.x*.5+.5)*U.w,ot=(-sn.y*.5+.5)*U.h,ut=sn.z>1||ct<-40||ct>U.w+40||ot<-40||ot>U.h+40,Jt=tt.getAttribute("data-gp-open")==="sea"&&I.seaAlt;Jt&&(ut=sn.z>1),tt.classList.toggle("is-off",ut),ut||(tt.style.transform="translate3d("+ct.toFixed(1)+"px,"+ot.toFixed(1)+"px,0) translate(-50%,-50%)",tt.classList.contains("is-dim")||J.push({el:tt,x:ct,y:ot,alts:Jt?function(){return I.seaAlt.map(function(At){return sn.set(st(At[0]),At[2],K(At[1])).project(S),[(sn.x*.5+.5)*U.w,(-sn.y*.5+.5)*U.h,sn.z]}).filter(function(At){return At[2]<1})}:null}));var yt=q&&!ut&&I.extdir&&I.extdir[tt.getAttribute("data-gp-open")];yt&&(ci.copy(F.b41),ci.x+=yt[0]*400,ci.z+=yt[1]*400,ci.project(S),tt.style.setProperty("--rot",Math.atan2(-ci.y*.5*U.h-q.y+.5*U.h,(ci.x*.5+.5)*U.w-q.x).toFixed(3)+"rad"))}});var j=li(J,r)||[];V.forEach(function(tt){var xt=z[tt.getAttribute("data-tag")];if(xt){sn.copy(xt).project(S);var ct=(sn.x*.5+.5)*U.w,ot=(-sn.y*.5+.5)*U.h,ut=(tt._w=tt.offsetWidth||tt._w||120)/2+8,Jt=sn.z>1||ct<ut||ct>U.w-ut||ot<14||ot>U.h-14||j.some(function(yt){return ct-ut<yt[2]&&ct+ut>yt[0]&&ot-9<yt[3]&&ot+9>yt[1]});tt.classList.toggle("is-off",Jt),Jt||(tt.style.transform="translate3d("+ct.toFixed(1)+"px,"+ot.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var $i=new ee("#25b1ce");function Ci(U){return m==="all"||(f[U]||"").split(" ").indexOf(m)>-1}function xr(){Object.keys(T).forEach(function(U){var k=Ci(U),q=U===M?.42:U===d?.26:0;T[U].forEach(function(J){(Array.isArray(J.material)?J.material:[J.material]).forEach(function(j){if(J.userData.flat?j.color.copy(J.userData.base).lerp($i,q?q+.25:0):j.emissive.copy($i).multiplyScalar(q*.1),J.userData.keep||j.userData.tr){J.visible=k;return}j.transparent!==!k&&(j.transparent=!k,j.needsUpdate=!0),j.opacity=k?1:.16,j.depthWrite=k}),J.castShadow=k&&!J.userData.flat&&!J.userData.keep})}),l.forEach(function(U){U.classList.toggle("is-dim",!Ci(U.getAttribute("data-gp-open")))}),G=!0}var Ii=new cr,ya=new wt,hi=null,Pi=null;function Ma(U){var k=v.domElement.getBoundingClientRect();ya.set((U.clientX-k.left)/k.width*2-1,-((U.clientY-k.top)/k.height)*2+1),Ii.setFromCamera(ya,S);for(var q=Ii.intersectObjects(D,!1),J=0;J<q.length;J++){var j=q[J].object.userData.id;if(j&&Ci(j))return j}return null}v.domElement.addEventListener("pointerdown",function(U){hi={x:U.clientX,y:U.clientY},se=null}),v.domElement.addEventListener("pointermove",function(U){U.pointerType!=="mouse"||U.buttons||(Pi=U)}),v.domElement.addEventListener("pointerleave",function(){Pi=null,hs(null)}),v.domElement.addEventListener("pointerup",function(U){if(!hi||Math.hypot(U.clientX-hi.x,U.clientY-hi.y)>6){hi=null;return}hi=null;var k=Ma(U);k?u(k):g.matches||b()});function hs(U){U!==d&&(d&&ji(d,"is-hover",!1),d=U,U&&ji(U,"is-hover",!0),v.domElement.style.cursor=U?"pointer":"",xr())}function ji(U,k,q){c.concat(l).forEach(function(J){var j=J.getAttribute("data-gp-obj")||J.getAttribute("data-gp-open");j===U&&J.classList.toggle(k,q)})}var us;function P(){o.classList.add("is-visible"),clearTimeout(us),us=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(U){A.enableZoom=!!(U.ctrlKey||U.metaKey),A.enableZoom?se=null:P()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(U){(U.ctrlKey||U.metaKey)&&(U.preventDefault(),!(U.target===v.domElement||!U.isTrusted)&&(A.enableZoom=!0,se=null,v.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:U.deltaX,deltaY:U.deltaY,deltaMode:U.deltaMode,clientX:U.clientX,clientY:U.clientY,ctrlKey:U.ctrlKey,metaKey:U.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1}),r.addEventListener("touchstart",function(U){A.enableZoom=!0,U.touches.length===1&&P()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(U){var k=U.key,q=S.position.distanceTo(A.target)*.12,J=new W().subVectors(A.target,S.position).setY(0).normalize(),j=new W(-J.z,0,J.x),tt=null;if(k==="ArrowUp")tt=J.multiplyScalar(q);else if(k==="ArrowDown")tt=J.multiplyScalar(-q);else if(k==="ArrowLeft")tt=j.multiplyScalar(-q);else if(k==="ArrowRight")tt=j.multiplyScalar(q);else if(k==="+"||k==="="){En(.7),U.preventDefault();return}else if(k==="-"||k==="_"){En(1.4),U.preventDefault();return}else if(k==="0"){Nt(),U.preventDefault();return}tt&&(U.preventDefault(),Et(A.target.clone().add(tt),S.position.distanceTo(A.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){En(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){En(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",Nt);var Z=t("[data-gp-fullscreen]",i);Z&&document.fullscreenEnabled&&i.requestFullscreen&&(Z.hidden=!1,Z.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){Z.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function lt(U){function k(j,tt){var xt=c.filter(function(ot){return ot.getAttribute("data-gp-obj")===j})[0];if(xt){M&&ji(M,"is-active",!1),M=j,ji(j,"is-active",!0);var ct=t("[data-gp-info]",xt).cloneNode(!0);ct.hidden=!1,ct.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(ct),s.hidden=!1,s.scrollTop=0,U&&(St=g.matches?0:s.offsetWidth+32,U.paint(),tt&&tt.fly&&U.flyTo(j)),tt&&tt.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+j)}}function q(){if(!M)return null;ji(M,"is-active",!1);var j=M;return M=null,s.hidden=!0,St=0,U&&U.paint(),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),j}u=k,b=q,t("[data-gp-close]",s).addEventListener("click",function(){var j=q(),tt=j&&t('.gp-obj[data-gp-obj="'+j+'"] .gp-obj__btn');tt&&g.matches&&tt.focus({preventScroll:!0})}),document.addEventListener("keydown",function(j){j.key==="Escape"&&M&&!document.querySelector("dialog[open]")&&q()}),l.forEach(function(j){var tt=j.getAttribute("data-gp-open");j.addEventListener("click",function(){k(tt)}),j.addEventListener("mouseenter",function(){U&&U.hover(tt)}),j.addEventListener("mouseleave",function(){U&&U.hover(null)})}),c.forEach(function(j){var tt=j.getAttribute("data-gp-obj");t(".gp-obj__btn",j).addEventListener("click",function(){k(tt,{fly:!0,focus:g.matches});var xt=i.getBoundingClientRect().top;(xt<0||xt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),j.addEventListener("mouseenter",function(){U&&U.hover(tt)}),j.addEventListener("mouseleave",function(){U&&U.hover(null)})}),h.forEach(function(j){j.addEventListener("click",function(){m=j.getAttribute("data-gp-filter"),h.forEach(function(tt){var xt=tt===j;tt.classList.toggle("is-active",xt),tt.setAttribute("aria-pressed",String(xt))}),c.forEach(function(tt){tt.classList.toggle("is-dim",!Ci(tt.getAttribute("data-gp-obj")))}),M&&!Ci(M)&&q(),U&&U.paint(),i.classList.toggle("is-infra",m==="infra"),U&&m==="infra"&&U.overview()})});var J=decodeURIComponent(location.hash.slice(1));J&&f.hasOwnProperty(J)&&setTimeout(function(){k(J,{fly:!0})},400)}var nt=!0;new IntersectionObserver(function(U){nt=U[0].isIntersecting,nt&&(G=!0)}).observe(i),new ResizeObserver(Lt).observe(r),A.addEventListener("change",function(){G=!0});var it=new Mi,Ut=new In,Yt=new W,Bt=new W,zt=new W;function qt(){var U=A.target,k=S.position.distanceTo(U),q=k*Math.tan(Vn.degToRad(S.fov/2))*S.aspect;Bt.set(1,0,0).applyQuaternion(S.quaternion),(Rt.cityB||[]).forEach(function(J){var j=!1;if(k<1700&&U.z<J.max[2]-60){Ut.min.fromArray(J.min),Ut.max.fromArray(J.max);for(var tt=-4;tt<=4&&!j;tt++)if(zt.copy(U).addScaledVector(Bt,tt*q*.2),zt.y=12,!Ut.containsPoint(zt)){it.origin.copy(S.position),it.direction.subVectors(zt,S.position);var xt=it.direction.length();it.direction.normalize(),j=Ut.containsPoint(S.position)||!!it.intersectBox(Ut,Yt)&&Yt.distanceTo(S.position)<xt}}var ct=j?.03:1;Math.abs(J.o-ct)<.01&&J.o===ct||(J.o=Math.abs(J.o-ct)<.02||n?ct:J.o+(ct-J.o)*.2,J.m.forEach(function(ot){var ut=J.o<1;ot.material.transparent!==ut&&(ot.material.transparent=ut,ot.material.needsUpdate=!0),ot.material.opacity=J.o,ot.material.depthWrite=!ut}),G=!0)})}function fe(U){if(requestAnimationFrame(fe),!!nt){if(se){var k=Math.min(1,(U-se.t0)/se.dur),q=ne(k);A.target.lerpVectors(se.from.t,se.to.t,q),S.position.lerpVectors(se.from.p,se.to.p,q),k>=1&&(se=null),G=!0}Math.abs(et-St)>.5?(et+=(St-et)*(n?1:.18),Ft(),G=!0):et!==St&&(et=St,Ft(),G=!0),A.update()&&(G=!0),xe(),Pi&&(hs(Ma(Pi)),Pi=null),G&&(G=!1,qt(),v.render(E,S),xa())}}fetch(i.getAttribute("data-gp-src")).then(function(U){return U.json()}).then(function(U){Mt(U),Lt(),jt(Ct()),xr(),i.classList.add("is-ready"),lt({paint:xr,flyTo:Ze,hover:function(k){hs(k)},flyToPoint:function(k,q,J){Et(new W(k,0,q),J)},overview:function(){var k=ht();Et(k.target,k.dist,Dt)}}),requestAnimationFrame(fe)}).catch(function(){i.classList.add("is-nogl"),lt(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
