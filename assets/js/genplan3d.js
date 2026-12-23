/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var Bn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,dc=1,Zh=2;var hs=1,qh=2,$s=3,Xi=0,ln=1,ge=2,us=0,js=1,pc=2,mc=3,gc=4,Jh=5;var fs=100,Kh=101,$h=102,jh=103,Qh=104,tu=200,eu=201,nu=202,iu=203,_c=204,vc=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,fu=214,Ya=0,Za=1,qa=2,Os=3,Ja=4,Ka=5,$a=6,ja=7,Ro=0,du=1,pu=2,si=0,xc=1,yc=2,Mc=3,ea=4,Sc=5,bc=6,Ec=7;var wc=300,ds=301,Qs=302,Co=303,Io=304,Bs=1e3,Un=1001,Qa=1002,en=1003,mu=1004;var na=1005;var gn=1006,Po=1007;var Ei=1008;var xn=1009,Tc=1010,Ac=1011,tr=1012,Lo=1013,qn=1014,zn=1015,Jn=1016,Do=1017,No=1018,ps=1020,Rc=35902,Cc=35899,Ic=1021,Pc=1022,Kn=1023,vi=1026,wi=1027,Uo=1028,Fo=1029,Yi=1030,Oo=1031;var Bo=1033,ia=33776,sa=33777,ra=33778,aa=33779,zo=35840,ko=35841,Go=35842,Vo=35843,Ho=36196,Wo=37492,Xo=37496,Yo=37488,Zo=37489,oa=37490,qo=37491,Jo=37808,Ko=37809,$o=37810,jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,la=36285,pl=36286;var Er=2300,to=2301,Wa=2302,tc=2303,ec=2400,nc=2401,ic=2402;var gu=3200;var ca=0,_u=1,Ti="",on="srgb",wr="srgb-linear",Tr="linear",Le="srgb";var Xa=7680;var vu=519,xu=512,yu=513,Mu=514,Lc=515,Su=516,bu=517,Dc=518,Nc=519,Eu=35044;var Uc="300 es",Fn=2e3,zs=2001;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){let i=Ar("canvas");return i.style.display="block",i}var fh={},ks=null;function Fc(...i){let t="THREE."+i.shift();ks?ks("log",t,...i):console.log(t,...i)}function Tu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Tu(i);let t="THREE."+i.shift();if(ks)ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Tu(i);let t="THREE."+i.shift();if(ks)ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xr(...i){let t=i.join(" ");t in fh||(fh[t]=!0,se(...i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ru={[Ya]:Ya,[qa]:$a,[Ja]:Ja,[Os]:Ka,[Za]:Za,[$a]:qa,[ja]:ja,[Ka]:Os},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,yr=Math.PI/180,Gs=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function Yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zf(i,t,e){return i!==t?(e-i)/(t-i):0}function Mr(i,t,e){return(1-e)*i+e*t}function qf(i,t,e,n){return Mr(i,t,1-Math.exp(-e*n))}function Jf(i,t=1){return t-Math.abs(Oc(i,t*2)-t)}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qf(i,t){return i+Math.random()*(t-i)}function td(i){return i*(.5-Math.random())}function ed(i){i!==void 0&&(dh=i);let t=dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nd(i){return i*yr}function id(i){return i*Gs}function sd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),g=r((t-n)/2),m=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*g,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*g,o*c);break;case"ZXZ":i.set(l*g,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,t){if(t.constructor===Float32Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $n={DEG2RAD:yr,RAD2DEG:Gs,generateUUID:ms,clamp:ye,euclideanModulo:Oc,mapLinear:Yf,inverseLerp:Zf,lerp:Mr,damp:qf,pingpong:Jf,smoothstep:Kf,smootherstep:$f,randInt:jf,randFloat:Qf,randFloatSpread:td,seededRandom:ed,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:Bc,setQuaternionFromProperEuler:ad,normalize:Iu,denormalize:Cu},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],m=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(g!==_||l!==m||c!==d||h!==p){let u=l*m+c*d+h*p+g*_;u<0&&(m=-m,d=-d,p=-p,_=-_,u=-u);let f=1-o;if(u<.9995){let x=Math.acos(u),y=Math.sin(x);f=Math.sin(f*x)/y,o=Math.sin(o*x)/y,l=l*f+m*o,c=c*f+d*o,h=h*f+p*o,g=g*f+_*o}else{l=l*f+m*o,c=c*f+d*o,h=h*f+p*o,g=g*f+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=x,c*=x,h*=x,g*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],m=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*g+l*d-c*m,t[e+1]=l*p+h*m+c*g-o*d,t[e+2]=c*p+h*d+o*m-l*g,t[e+3]=h*p-o*g-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),m=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=m*h*g+c*d*p,this._y=c*d*g-m*h*p,this._z=c*h*p+m*d*g,this._w=c*h*g-m*d*p;break;case"YXZ":this._x=m*h*g+c*d*p,this._y=c*d*g-m*h*p,this._z=c*h*p-m*d*g,this._w=c*h*g+m*d*p;break;case"ZXY":this._x=m*h*g-c*d*p,this._y=c*d*g+m*h*p,this._z=c*h*p+m*d*g,this._w=c*h*g-m*d*p;break;case"ZYX":this._x=m*h*g-c*d*p,this._y=c*d*g+m*h*p,this._z=c*h*p-m*d*g,this._w=c*h*g+m*d*p;break;case"YZX":this._x=m*h*g+c*d*p,this._y=c*d*g+m*h*p,this._z=c*h*p-m*d*g,this._w=c*h*g-m*d*p;break;case"XZY":this._x=m*h*g-c*d*p,this._y=c*d*g-m*h*p,this._z=c*h*p+m*d*g,this._w=c*h*g+m*d*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],g=e[10],m=n+o+g;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>g){let d=2*Math.sqrt(1+n-o-g);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>g){let d=2*Math.sqrt(1+o-n-g);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+g-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pl.copy(this).projectOnVector(t),this.sub(Pl)}reflect(t){return this.sub(Pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new H,ph=new Tn,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],m=n[2],d=n[5],p=n[8],_=s[0],u=s[3],f=s[6],x=s[1],y=s[4],M=s[7],E=s[2],w=s[5],v=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*u+o*y+l*w,r[6]=a*f+o*M+l*v,r[1]=c*_+h*x+g*E,r[4]=c*u+h*y+g*w,r[7]=c*f+h*M+g*v,r[2]=m*_+d*x+p*E,r[5]=m*u+d*y+p*w,r[8]=m*f+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=h*a-o*c,m=o*l-h*r,d=c*r-a*l,p=e*g+n*m+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=g*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=m*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new ue,mh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Le&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var we=od();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Ar("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var cd=0,Nl=new H,_n=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=gn,a=Ei,o=Kn,l=xn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ms(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=wc;_n.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],g=l[8],m=l[1],d=l[5],p=l[9],_=l[2],u=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(g-_)<.01&&Math.abs(p-u)<.01){if(Math.abs(h+m)<.1&&Math.abs(g+_)<.1&&Math.abs(p+u)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,E=(f+1)/2,w=(h+m)/4,v=(g+_)/4,b=(p+u)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((u-p)*(u-p)+(g-_)*(g-_)+(m-h)*(m-h));return Math.abs(x)<.001&&(x=1),this.x=(u-p)/x,this.y=(g-_)/x,this.z=(m-h)/x,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends no{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,g,m,d,p,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,g,m,d,p,_,u)}set(t,e,n,s,r,a,o,l,c,h,g,m,d,p,_,u){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=g,f[14]=m,f[3]=d,f[7]=p,f[11]=_,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=a*h,d=a*g,p=o*h,_=o*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=d+p*c,e[5]=m-_*c,e[9]=-o*l,e[2]=_-m*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,d=l*g,p=c*h,_=c*g;e[0]=m+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*g,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,d=l*g,p=c*h,_=c*g;e[0]=m-_*o,e[4]=-a*g,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,d=a*g,p=o*h,_=o*g;e[0]=l*h,e[4]=p*c-d,e[8]=m*c+_,e[1]=l*g,e[5]=_*c+m,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-m*g,e[8]=p*g+d,e[1]=g,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*g+p,e[10]=m-_*g}else if(t.order==="XZY"){let m=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=m*g+_,e[5]=a*h,e[9]=d*g-p,e[2]=p*g-d,e[6]=o*h,e[10]=_*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hd,t,ud)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Pi.crossVectors(n,bn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Pi.crossVectors(n,bn)),Pi.normalize(),Ma.crossVectors(bn,Pi),s[0]=Pi.x,s[4]=Ma.x,s[8]=bn.x,s[1]=Pi.y,s[5]=Ma.y,s[9]=bn.y,s[2]=Pi.z,s[6]=Ma.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],m=n[9],d=n[13],p=n[2],_=n[6],u=n[10],f=n[14],x=n[3],y=n[7],M=n[11],E=n[15],w=s[0],v=s[4],b=s[8],U=s[12],T=s[1],P=s[5],N=s[9],F=s[13],S=s[2],I=s[6],L=s[10],R=s[14],B=s[3],z=s[7],G=s[11],q=s[15];return r[0]=a*w+o*T+l*S+c*B,r[4]=a*v+o*P+l*I+c*z,r[8]=a*b+o*N+l*L+c*G,r[12]=a*U+o*F+l*R+c*q,r[1]=h*w+g*T+m*S+d*B,r[5]=h*v+g*P+m*I+d*z,r[9]=h*b+g*N+m*L+d*G,r[13]=h*U+g*F+m*R+d*q,r[2]=p*w+_*T+u*S+f*B,r[6]=p*v+_*P+u*I+f*z,r[10]=p*b+_*N+u*L+f*G,r[14]=p*U+_*F+u*R+f*q,r[3]=x*w+y*T+M*S+E*B,r[7]=x*v+y*P+M*I+E*z,r[11]=x*b+y*N+M*L+E*G,r[15]=x*U+y*F+M*R+E*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],g=t[6],m=t[10],d=t[14],p=t[3],_=t[7],u=t[11],f=t[15],x=l*d-c*m,y=o*d-c*g,M=o*m-l*g,E=a*d-c*h,w=a*m-l*h,v=a*g-o*h;return e*(_*x-u*y+f*M)-n*(p*x-u*E+f*w)+s*(p*y-_*E+f*v)-r*(p*M-_*w+u*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],g=t[9],m=t[10],d=t[11],p=t[12],_=t[13],u=t[14],f=t[15],x=e*o-n*a,y=e*l-s*a,M=e*c-r*a,E=n*l-s*o,w=n*c-r*o,v=s*c-r*l,b=h*_-g*p,U=h*u-m*p,T=h*f-d*p,P=g*u-m*_,N=g*f-d*_,F=m*f-d*u,S=x*F-y*N+M*P+E*T-w*U+v*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return t[0]=(o*F-l*N+c*P)*I,t[1]=(s*N-n*F-r*P)*I,t[2]=(_*v-u*w+f*E)*I,t[3]=(m*w-g*v-d*E)*I,t[4]=(l*T-a*F-c*U)*I,t[5]=(e*F-s*T+r*U)*I,t[6]=(u*M-p*v-f*y)*I,t[7]=(h*v-m*M+d*y)*I,t[8]=(a*N-o*T+c*b)*I,t[9]=(n*T-e*N-r*b)*I,t[10]=(p*w-_*M+f*x)*I,t[11]=(g*M-h*w-d*x)*I,t[12]=(o*U-a*P-l*b)*I,t[13]=(e*P-n*U+s*b)*I,t[14]=(_*y-p*E-u*x)*I,t[15]=(h*E-g*y+m*x)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,g=o+o,m=r*c,d=r*h,p=r*g,_=a*h,u=a*g,f=o*g,x=l*c,y=l*h,M=l*g,E=n.x,w=n.y,v=n.z;return s[0]=(1-(_+f))*E,s[1]=(d+M)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(m+f))*w,s[6]=(u+x)*w,s[7]=0,s[8]=(p+y)*v,s[9]=(u-x)*v,s[10]=(1-(m+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,g=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=g,Hn.elements[9]*=g,Hn.elements[10]*=g,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),g=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Fn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=g,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Fn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===zs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=g,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new H,Hn=new Ue,hd=new H(0,0,0),ud=new H(1,1,1),Pi=new H,Ma=new H,bn=new H,_h=new Ue,vh=new Tn,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,xh=new H,Es=new Tn,fi=new Ue,Sa=new H,fr=new H,dd=new H,pd=new Tn,yh=new H(1,0,0),Mh=new H(0,1,0),Sh=new H(0,0,1),bh={type:"added"},md={type:"removed"},ws={type:"childadded",child:null},Ul={type:"childremoved",child:null},Oe=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ni,n=new Tn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ue}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(fr,Sa,this.up):fi.lookAt(Sa,fr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(fi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),ws.child=t,this.dispatchEvent(ws),ws.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),g=a(t.shapes),m=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new H(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var as=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let u=e.getJointPose(_,n),f=this._getHandJoint(c,_);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],m=h.position.distanceTo(g.position),d=.02,p=.005;c.inputState.pinching&&m>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new as;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Oc(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fl(a,r,t+1/3),this.g=Fl(a,r,t),this.b=Fl(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return we.workingToColorSpace(un.copy(this),t),Math.round(ye(un.r*255,0,255))*65536+Math.round(ye(un.g*255,0,255))*256+Math.round(ye(un.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=on){we.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ba);let n=Mr(Li.h,ba.h,e),s=Mr(Li.s,ba.s,e),r=Mr(Li.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new jt;jt.NAMES=Pu;var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new H,di=new H,Ol=new H,pi=new H,Ts=new H,As=new H,Eh=new H,Bl=new H,zl=new H,kl=new H,Gl=new He,Vl=new He,Hl=new He,Fi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),di.subVectors(n,e),Ol.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(di),l=Wn.dot(Ol),c=di.dot(di),h=di.dot(Ol),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let m=1/g,d=(c*l-o*h)*m,p=(a*h-o*l)*m;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Gl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),Gl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),di.subVectors(t,e),Wn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),Bl.subVectors(t,n);let l=Ts.dot(Bl),c=As.dot(Bl);if(l<=0&&c<=0)return e.copy(n);zl.subVectors(t,s);let h=Ts.dot(zl),g=As.dot(zl);if(h>=0&&g<=h)return e.copy(s);let m=l*g-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ts,a);kl.subVectors(t,r);let d=Ts.dot(kl),p=As.dot(kl);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(As,o);let u=h*p-d*g;if(u<=0&&g-h>=0&&d-p>=0)return Eh.subVectors(r,s),o=(g-h)/(g-h+(d-p)),e.copy(s).addScaledVector(Eh,o);let f=1/(u+_+m);return a=_*f,o=m*f,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),wa.subVectors(this.max,dr),Rs.subVectors(t.a,dr),Cs.subVectors(t.b,dr),Is.subVectors(t.c,dr),Di.subVectors(Cs,Rs),Ni.subVectors(Is,Cs),ns.subVectors(Rs,Is);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return!Wl(e,Rs,Cs,Is,wa)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,Rs,Cs,Is,wa))?!1:(Ta.crossVectors(Di,Ni),e=[Ta.x,Ta.y,Ta.z],Wl(e,Rs,Cs,Is,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,Ea=new Rn,Rs=new H,Cs=new H,Is=new H,Di=new H,Ni=new H,ns=new H,dr=new H,wa=new H,Ta=new H,is=new H;function Wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new H,Aa=new bt,_d=0,wn=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var Ir=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},vd=new Rn,pr=new H,Xl=new H,Oi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Xl)),this.expandByPoint(pr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xd=0,Nn=new Ue,Yl=new Oe,Ps=new H,En=new Rn,mr=new Rn,tn=new H,ze=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(En.min,mr.min),En.expandByPoint(tn),tn.addVectors(En.max,mr.max),En.expandByPoint(tn)):(En.expandByPoint(mr.min),En.expandByPoint(mr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),tn.add(Ps)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new H,l[U]=new H;let h=new H,g=new H,m=new H,d=new bt,p=new bt,_=new bt,u=new H,f=new H;function x(U,T,P){c[U]=c[T]=c[P]=1,h.fromBufferAttribute(n,U),g.fromBufferAttribute(n,T),m.fromBufferAttribute(n,P),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,P),g.sub(h),m.sub(h),p.sub(d),_.sub(d);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(u.copy(g).multiplyScalar(_.y).addScaledVector(m,-p.y).multiplyScalar(N),f.copy(m).multiplyScalar(p.x).addScaledVector(g,-_.x).multiplyScalar(N),o[U].add(u),o[T].add(u),o[P].add(u),l[U].add(f),l[T].add(f),l[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,T=y.length;U<T;++U){let P=y[U],N=P.start,F=P.count;for(let S=N,I=N+F;S<I;S+=3)x(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let M=new H,E=new H,w=new H,v=new H;function b(U){w.fromBufferAttribute(s,U),v.copy(w);let T=o[U];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(v,T);let N=E.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,N)}for(let U=0,T=n.count;U<T;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,g=new H;if(t)for(let m=0,d=t.count;m<d;m+=3){let p=t.getX(m+0),_=t.getX(m+1),u=t.getX(m+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,u),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,g=o.normalized,m=new c.constructor(l.length*h),d=0,p=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let f=0;f<h;f++)m[p++]=c[d++]}return new wn(m,h,g)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let m=c[h],d=t(m,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,m=c.length;g<m;g++){let d=c[g];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],g=r[c];for(let m=0,d=g.length;m<d;m++)h.push(g[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Zl=new H,yd=new H,Md=new ue,mn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zl.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Md.getNormalMatrix(t),s=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sd=0,xi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=js,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new H,ql=new H,Ra=new H,Ca=new H,yi=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ql.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-a*a),g,m,d,p;if(h>0)if(g=a*l-o,m=a*o-l,p=r*h,g>=0)if(m>=-p)if(m<=p){let _=1/h;g*=_,m*=_,d=g*(g+a*m+2*o)+m*(a*g+m+2*l)+c}else m=r,g=Math.max(0,-(a*m+o)),d=-g*g+m*(m+2*l)+c;else m=-r,g=Math.max(0,-(a*m+o)),d=-g*g+m*(m+2*l)+c;else m<=-p?(g=Math.max(0,-(-a*r+o)),m=g>0?-r:Math.min(Math.max(-r,-l),r),d=-g*g+m*(m+2*l)+c):m<=p?(g=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(g=Math.max(0,-(a*r+o)),m=g>0?r:Math.min(Math.max(-r,-l),r),d=-g*g+m*(m+2*l)+c);else m=a>0?-r:r,g=Math.max(0,-(a*m+o)),d=-g*g+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(ql).addScaledVector(Ra,m),d}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-m.z)*g,l=(t.max.z-m.z)*g):(o=(t.max.z-m.z)*g,l=(t.min.z-m.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=t.x-a.x,m=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,u=e.z-a.z,f=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(h),v,b,U,T,P,N,F,S,I,L,R,B;if(M>=E&&M>=w?(U=l,N=g,I=p,B=f,l>=0?(v=c,b=h,T=m,P=d,F=_,S=u,L=x,R=y):(v=h,b=c,T=d,P=m,F=u,S=_,L=y,R=x)):E>=w?(U=c,N=m,I=_,B=x,c>=0?(v=h,b=l,T=d,P=g,F=u,S=p,L=y,R=f):(v=l,b=h,T=g,P=d,F=p,S=u,L=f,R=y)):(U=h,N=d,I=u,B=y,h>=0?(v=l,b=c,T=g,P=m,F=p,S=_,L=f,R=x):(v=c,b=l,T=m,P=g,F=_,S=p,L=x,R=f)),U===0)return null;let z=v/U,G=b/U,q=1/U,et=T-z*N,gt=P-G*N,Z=F-z*I,mt=S-G*I,ot=L-z*B,Ot=R-G*B,dt=ot*mt-Ot*Z,Xt=et*Ot-gt*ot,Te=Z*gt-mt*et;if(s){if(dt<0||Xt<0||Te<0)return null}else if((dt<0||Xt<0||Te<0)&&(dt>0||Xt>0||Te>0))return null;let Vt=dt+Xt+Te;if(Vt===0)return null;let ne=q*(dt*N+Xt*I+Te*B);return(Vt>0?ne<0:ne>0)?null:this.at(ne/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},so=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wh=new Ue,ss=new yi,Ia=new Oi,Th=new H,Pa=new H,La=new H,Da=new H,Jl=new H,Na=new H,Ah=new H,Ua=new H,Me=class extends Oe{constructor(t=new ze,e=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],g=r[l];h!==0&&(Jl.fromBufferAttribute(g,t),a?Na.addScaledVector(Jl,h):Na.addScaledVector(Jl.sub(e),h))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Ia.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ia,Th)===null||ss.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(wh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,m=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=m.length;p<_;p++){let u=m[p],f=a[u.materialIndex],x=Math.max(u.start,d.start),y=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let M=x,E=y;M<E;M+=3){let w=o.getX(M),v=o.getX(M+1),b=o.getX(M+2);s=Fa(this,f,t,n,c,h,g,w,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let u=p,f=_;u<f;u+=3){let x=o.getX(u),y=o.getX(u+1),M=o.getX(u+2);s=Fa(this,a,t,n,c,h,g,x,y,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=m.length;p<_;p++){let u=m[p],f=a[u.materialIndex],x=Math.max(u.start,d.start),y=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let M=x,E=y;M<E;M+=3){let w=M,v=M+1,b=M+2;s=Fa(this,f,t,n,c,h,g,w,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let u=p,f=_;u<f;u+=3){let x=u,y=u+1,M=u+2;s=Fa(this,a,t,n,c,h,g,x,y,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function bd(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Pa),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=bd(i,t,e,n,Pa,La,Da,Ah);if(h){let g=new H;Fi.getBarycoord(Ah,Pa,La,Da,g),s&&(h.uv=Fi.getInterpolatedAttribute(s,o,l,c,g,new bt)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,o,l,c,g,new bt)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,g,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new H,materialIndex:0};Fi.getNormal(Pa,La,Da,m.normal),h.face=m,h.barycoord=g}return h}var Lr=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,h=en,g,m){super(null,a,o,l,c,h,s,r,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Ue,Rh=new Ue,Oa=[],Ch=new Rn,Ed=new Ue,gr=new Me,_r=new Oi,Je=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Ch.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),_r.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Rh.multiplyMatrices(n,Ls),gr.matrixWorld=Rh,gr.raycast(t,Oa);for(let a=0,o=Oa.length;a<o;a++){let l=Oa[a];l.instanceId=r,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Uo,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Oi,wd=new bt(.5,.5),Ba=new H,Bi=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],m=r[6],d=r[7],p=r[8],_=r[9],u=r[10],f=r[11],x=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,f-p,E-x).normalize(),s[1].setComponents(c+a,d+h,f+p,E+x).normalize(),s[2].setComponents(c+o,d+g,f+_,E+y).normalize(),s[3].setComponents(c-o,d-g,f-_,E-y).normalize(),n)s[4].setComponents(l,m,u,M).normalize(),s[5].setComponents(c-l,d-m,f-u,E-M).normalize();else if(s[4].setComponents(c-l,d-m,f-u,E-M).normalize(),e===Fn)s[5].setComponents(c+l,d+m,f+u,E+M).normalize();else if(e===zs)s[5].setComponents(l,m,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=wd.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new Ue,ro=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dr=class extends _n{constructor(t=[],e=ds,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends _n{constructor(t,e,n=qn,s,r,a,o=en,l=en,c,h=vi,g=1){if(h!==vi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends Mi{constructor(t,e=qn,n=ds,s,r,a=en,o=en,l,c=vi){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],m=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(g,2));function p(_,u,f,x,y,M,E,w,v,b,U){let T=M/v,P=E/b,N=M/2,F=E/2,S=w/2,I=v+1,L=b+1,R=0,B=0,z=new H;for(let G=0;G<L;G++){let q=G*P-F;for(let et=0;et<I;et++){let gt=et*T-N;z[_]=gt*x,z[u]=q*y,z[f]=S,c.push(z.x,z.y,z.z),z[_]=0,z[u]=0,z[f]=w>0?1:-1,h.push(z.x,z.y,z.z),g.push(et/v),g.push(1-G/b),R+=1}}for(let G=0;G<b;G++)for(let q=0;q<v;q++){let et=m+q+I*G,gt=m+q+I*(G+1),Z=m+(q+1)+I*(G+1),mt=m+(q+1)+I*G;l.push(et,gt,mt),l.push(gt,Z,mt),B+=6}o.addGroup(d,B,U),d+=B,m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Si=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],m=[],d=[],p=0,_=[],u=n/2,f=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(d,2));function x(){let M=new H,E=new H,w=0,v=(e-t)/n;for(let b=0;b<=r;b++){let U=[],T=b/r,P=T*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,S=F*l+o,I=Math.sin(S),L=Math.cos(S);E.x=P*I,E.y=-T*n+u,E.z=P*L,g.push(E.x,E.y,E.z),M.set(I,v,L).normalize(),m.push(M.x,M.y,M.z),d.push(F,1-T),U.push(p++)}_.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let T=_[U][b],P=_[U+1][b],N=_[U+1][b+1],F=_[U][b+1];(t>0||U!==0)&&(h.push(T,P,F),w+=3),(e>0||U!==r-1)&&(h.push(P,N,F),w+=3)}c.addGroup(f,w,0),f+=w}function y(M){let E=p,w=new bt,v=new H,b=0,U=M===!0?t:e,T=M===!0?1:-1;for(let N=1;N<=s;N++)g.push(0,u*T,0),m.push(0,T,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let S=N/s*l+o,I=Math.cos(S),L=Math.sin(S);v.x=U*L,v.y=u*T,v.z=U*I,g.push(v.x,v.y,v.z),m.push(0,T,0),w.x=I*.5+.5,w.y=L*.5*T+.5,d.push(w.x,w.y),p++}for(let N=0;N<s;N++){let F=E+N,S=P+N;M===!0?h.push(S,S+1,F):h.push(S+1,S,F),b+=3}c.addGroup(f,b,M===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class i extends Si{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new H,M=new H,E=new H;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],M),d(e[w+2],E),l(y,M,E,x)}function l(x,y,M,E){let w=E+1,v=[];for(let b=0;b<=w;b++){v[b]=[];let U=x.clone().lerp(M,b/w),T=y.clone().lerp(M,b/w),P=w-b;for(let N=0;N<=P;N++)N===0&&b===w?v[b][N]=U:v[b][N]=U.clone().lerp(T,N/P)}for(let b=0;b<w;b++)for(let U=0;U<2*(w-b)-1;U++){let T=Math.floor(U/2);U%2===0?(m(v[b][T+1]),m(v[b+1][T]),m(v[b][T])):(m(v[b][T+1]),m(v[b+1][T+1]),m(v[b+1][T]))}}function c(x){let y=new H;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let x=new H;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let M=u(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;a.push(M,1-E)}p(),g()}function g(){for(let x=0;x<a.length;x+=6){let y=a[x+0],M=a[x+2],E=a[x+4],w=Math.max(y,M,E),v=Math.min(y,M,E);w>.9&&v<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function m(x){r.push(x.x,x.y,x.z)}function d(x,y){let M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let x=new H,y=new H,M=new H,E=new H,w=new bt,v=new bt,b=new bt;for(let U=0,T=0;U<r.length;U+=9,T+=6){x.set(r[U+0],r[U+1],r[U+2]),y.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),w.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),E.copy(x).add(y).add(M).divideScalar(3);let P=u(E);_(w,T+0,x,P),_(v,T+2,y,P),_(b,T+4,M,P)}}function _(x,y,M,E){E<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=E/2/Math.PI+.5)}function u(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],m=n[s+1]-h,d=(a-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Ue;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*h-d*g+this.aX,c=m*g+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oo=class extends Ys{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+g)+(l-o)/g;m*=h,d*=h,s(a,o,m,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ph=new H,Lh=new H,Kl=new kc,$l=new kc,jl=new kc,lo=class extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let g=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(g),d),_=Math.pow(g.distanceToSquared(m),d),u=Math.pow(m.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),u<1e-4&&(u=_),Kl.initNonuniformCatmullRom(c.x,g.x,m.x,h.x,p,_,u),$l.initNonuniformCatmullRom(c.y,g.y,m.y,h.y,p,_,u),jl.initNonuniformCatmullRom(c.z,g.z,m.z,h.z,p,_,u)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,g.x,m.x,h.x,this.tension),$l.initCatmullRom(c.y,g.y,m.y,h.y,this.tension),jl.initCatmullRom(c.z,g.z,m.z,h.z,this.tension));return n.set(Kl.calc(l),$l.calc(l),jl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Td(i,t){let e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Rd(i,t){return i*i*t}function Sr(i,t,e,n){return Td(i,t)+Ad(i,e)+Rd(i,n)}function Cd(i,t){let e=1-i;return e*e*e*t}function Id(i,t){let e=1-i;return 3*e*e*i*t}function Pd(i,t){return 3*(1-i)*i*i*t}function Ld(i,t){return i*i*i*t}function br(i,t,e,n,s){return Cd(i,t)+Id(i,e)+Pd(i,n)+Ld(i,s)}var Or=class extends Cn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Cn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,s.x,r.x,a.x,o.x),br(t,s.y,r.y,a.y,o.y),br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Cn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Cn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Cn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Cn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y),Sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Dh(o,l.x,c.x,h.x,g.x),Dh(o,l.y,c.y,h.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},sc=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:lo,CubicBezierCurve:Or,CubicBezierCurve3:co,EllipseCurve:Ys,LineCurve:Br,LineCurve3:ho,QuadraticBezierCurve:zr,QuadraticBezierCurve3:uo,SplineCurve:kr}),fo=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bi=class extends fo{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Or(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ys(t,e,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},On=class extends bi{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bi().fromJSON(s))}return this}};function Dd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,g=l;for(let m=e;m<s;m+=e){let d=i[m],p=i[m+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>g&&(g=p)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return Gr(r,a,e,o,l,c,0),a}function Lu(i,t,e,n,s){let r;if(s===Jd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nh(a/n|0,i[a],i[a+1],r);return r&&Zs(r,r.next)&&(Hr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||We(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ud(i,n,s,r):Nd(i)){t.push(l.i,i.i,c.i),Hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fd(ls(i),t),Gr(i,t,e,n,s,r,2)):a===2&&Od(i,t,e,n,s,r):Gr(ls(i),t,e,n,s,r,1);break}}}function Nd(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),g=Math.min(o,l,c),m=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=g&&p.y<=d&&vr(s,o,r,l,a,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ud(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,g=r.y,m=a.y,d=Math.min(o,l,c),p=Math.min(h,g,m),_=Math.max(o,l,c),u=Math.max(h,g,m),f=rc(d,p,t,e,n),x=rc(_,u,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=f&&M&&M.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=u&&y!==s&&y!==a&&vr(o,h,l,g,c,m,y.x,y.y)&&We(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=u&&M!==s&&M!==a&&vr(o,h,l,g,c,m,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=u&&y!==s&&y!==a&&vr(o,h,l,g,c,m,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=u&&M!==s&&M!==a&&vr(o,h,l,g,c,m,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&Nu(n,e,e.next,s)&&Vr(n,s)&&Vr(s,n)&&(t.push(n.i,e.i,s.i),Hr(e),Hr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function Od(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yd(a,o)){let l=Uu(a,o);a=ls(a,a.next),l=ls(l,l.next),Gr(a,t,e,n,s,r,0),Gr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xd(c))}s.sort(zd);for(let r=0;r<s.length;r++)e=kd(s[r],e);return e}function zd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kd(i,t){let e=Gd(i,t);if(!e)return t;let n=Uu(e,i);return ls(n,n.next),ls(e,e.next)}function Gd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Du(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);Vr(e,i)&&(g<h||g===h&&(e.x>a.x||e.x===a.x&&Vd(a,e)))&&(a=e,h=g)}e=e.next}while(e!==o);return a}function Vd(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Hd(i,t,e,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Du(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function vr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Du(i,t,e,n,s,r,a,o)}function Yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(Vr(i,t)&&Vr(t,i)&&qd(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Zs(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function Nu(i,t,e,n){let s=ka(We(i,t,e)),r=ka(We(i,t,n)),a=ka(We(e,n,i)),o=ka(We(e,n,t));return!!(s!==r&&a!==o||s===0&&za(i,e,t)||r===0&&za(i,n,t)||a===0&&za(e,i,n)||o===0&&za(e,t,n))}function za(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ka(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function qd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){let e=ac(i.i,i.x,i.y),n=ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nh(i,t,e,n){let s=ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var oc=class{static triangulate(t,e,n=2){return Dd(t,e,n)}},ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uh(t),Fh(n,t);let a=t.length;e.forEach(Uh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fh(n,e[l]);let o=oc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Wr=class i extends ze{constructor(t=new On([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Kd,y,M=!1,E,w,v,b;if(f){y=f.getSpacedPoints(h),M=!0,m=!1;let it=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,it),w=new H,v=new H,b=new H}m||(u=0,d=0,p=0,_=0);let U=o.extractPoints(c),T=U.shape,P=U.holes;if(!ei.isClockWise(T)){T=T.reverse();for(let it=0,Et=P.length;it<Et;it++){let yt=P[it];ei.isClockWise(yt)&&(P[it]=yt.reverse())}}function F(it){let yt=10000000000000001e-36,At=it[0];for(let _t=1;_t<=it.length;_t++){let Gt=_t%it.length,Ht=it[Gt],pe=Ht.x-At.x,_e=Ht.y-At.y,oe=pe*pe+_e*_e,Y=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(At.x),Math.abs(At.y)),Ie=yt*Y*Y;if(oe<=Ie){it.splice(Gt,1),_t--;continue}At=Ht}}F(T),P.forEach(F);let S=P.length,I=T;for(let it=0;it<S;it++){let Et=P[it];T=T.concat(Et)}function L(it,Et,yt){return Et||ae("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Et,yt)}let R=T.length;function B(it,Et,yt){let At,_t,Gt,Ht=it.x-Et.x,pe=it.y-Et.y,_e=yt.x-it.x,oe=yt.y-it.y,Y=Ht*Ht+pe*pe,Ie=Ht*oe-pe*_e;if(Math.abs(Ie)>Number.EPSILON){let ve=Math.sqrt(Y),Ne=Math.sqrt(_e*_e+oe*oe),Ut=Et.x-pe/ve,ke=Et.y+Ht/ve,te=yt.x-oe/Ne,re=yt.y+_e/Ne,O=((te-Ut)*oe-(re-ke)*_e)/(Ht*oe-pe*_e);At=Ut+Ht*O-it.x,_t=ke+pe*O-it.y;let A=At*At+_t*_t;if(A<=2)return new bt(At,_t);Gt=Math.sqrt(A/2)}else{let ve=!1;Ht>Number.EPSILON?_e>Number.EPSILON&&(ve=!0):Ht<-Number.EPSILON?_e<-Number.EPSILON&&(ve=!0):Math.sign(pe)===Math.sign(oe)&&(ve=!0),ve?(At=-pe,_t=Ht,Gt=Math.sqrt(Y)):(At=Ht,_t=pe,Gt=Math.sqrt(Y/2))}return new bt(At/Gt,_t/Gt)}let z=[];for(let it=0,Et=I.length,yt=Et-1,At=it+1;it<Et;it++,yt++,At++)yt===Et&&(yt=0),At===Et&&(At=0),z[it]=B(I[it],I[yt],I[At]);let G=[],q,et=z.concat();for(let it=0,Et=S;it<Et;it++){let yt=P[it];q=[];for(let At=0,_t=yt.length,Gt=_t-1,Ht=At+1;At<_t;At++,Gt++,Ht++)Gt===_t&&(Gt=0),Ht===_t&&(Ht=0),q[At]=B(yt[At],yt[Gt],yt[Ht]);G.push(q),et=et.concat(q)}let gt;if(u===0)gt=ei.triangulateShape(I,P);else{let it=[],Et=[];for(let yt=0;yt<u;yt++){let At=yt/u,_t=d*Math.cos(At*Math.PI/2),Gt=p*Math.sin(At*Math.PI/2)+_;for(let Ht=0,pe=I.length;Ht<pe;Ht++){let _e=L(I[Ht],z[Ht],Gt);Xt(_e.x,_e.y,-_t),At===0&&it.push(_e)}for(let Ht=0,pe=S;Ht<pe;Ht++){let _e=P[Ht];q=G[Ht];let oe=[];for(let Y=0,Ie=_e.length;Y<Ie;Y++){let ve=L(_e[Y],q[Y],Gt);Xt(ve.x,ve.y,-_t),At===0&&oe.push(ve)}At===0&&Et.push(oe)}}gt=ei.triangulateShape(it,Et)}let Z=gt.length,mt=p+_;for(let it=0;it<R;it++){let Et=m?L(T[it],et[it],mt):T[it];M?(v.copy(E.normals[0]).multiplyScalar(Et.x),w.copy(E.binormals[0]).multiplyScalar(Et.y),b.copy(y[0]).add(v).add(w),Xt(b.x,b.y,b.z)):Xt(Et.x,Et.y,0)}for(let it=1;it<=h;it++)for(let Et=0;Et<R;Et++){let yt=m?L(T[Et],et[Et],mt):T[Et];M?(v.copy(E.normals[it]).multiplyScalar(yt.x),w.copy(E.binormals[it]).multiplyScalar(yt.y),b.copy(y[it]).add(v).add(w),Xt(b.x,b.y,b.z)):Xt(yt.x,yt.y,g/h*it)}for(let it=u-1;it>=0;it--){let Et=it/u,yt=d*Math.cos(Et*Math.PI/2),At=p*Math.sin(Et*Math.PI/2)+_;for(let _t=0,Gt=I.length;_t<Gt;_t++){let Ht=L(I[_t],z[_t],At);Xt(Ht.x,Ht.y,g+yt)}for(let _t=0,Gt=P.length;_t<Gt;_t++){let Ht=P[_t];q=G[_t];for(let pe=0,_e=Ht.length;pe<_e;pe++){let oe=L(Ht[pe],q[pe],At);M?Xt(oe.x,oe.y+y[h-1].y,y[h-1].x+yt):Xt(oe.x,oe.y,g+yt)}}}ot(),Ot();function ot(){let it=s.length/3;if(m){let Et=0,yt=R*Et;for(let At=0;At<Z;At++){let _t=gt[At];Te(_t[2]+yt,_t[1]+yt,_t[0]+yt)}Et=h+u*2,yt=R*Et;for(let At=0;At<Z;At++){let _t=gt[At];Te(_t[0]+yt,_t[1]+yt,_t[2]+yt)}}else{for(let Et=0;Et<Z;Et++){let yt=gt[Et];Te(yt[2],yt[1],yt[0])}for(let Et=0;Et<Z;Et++){let yt=gt[Et];Te(yt[0]+R*h,yt[1]+R*h,yt[2]+R*h)}}n.addGroup(it,s.length/3-it,0)}function Ot(){let it=s.length/3,Et=0;dt(I,Et),Et+=I.length;for(let yt=0,At=P.length;yt<At;yt++){let _t=P[yt];dt(_t,Et),Et+=_t.length}n.addGroup(it,s.length/3-it,1)}function dt(it,Et){let yt=it.length;for(;--yt>=0;){let At=yt,_t=yt-1;_t<0&&(_t=it.length-1);for(let Gt=0,Ht=h+u*2;Gt<Ht;Gt++){let pe=R*Gt,_e=R*(Gt+1),oe=Et+At+pe,Y=Et+_t+pe,Ie=Et+_t+_e,ve=Et+At+_e;Vt(oe,Y,Ie,ve)}}}function Xt(it,Et,yt){l.push(it),l.push(Et),l.push(yt)}function Te(it,Et,yt){ne(it),ne(Et),ne(yt);let At=s.length/3,_t=x.generateTopUV(n,s,At-3,At-2,At-1);Ft(_t[0]),Ft(_t[1]),Ft(_t[2])}function Vt(it,Et,yt,At){ne(it),ne(Et),ne(At),ne(Et),ne(yt),ne(At);let _t=s.length/3,Gt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Ft(Gt[0]),Ft(Gt[1]),Ft(Gt[3]),Ft(Gt[1]),Ft(Gt[2]),Ft(Gt[3])}function ne(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Ft(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $d(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sc[s.type]().fromJSON(s)),new i(n,t.options)}},Kd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],g=t[n*3+2],m=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],u=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-g),new bt(m,1-p),new bt(_,1-f)]:[new bt(o,1-l),new bt(h,1-g),new bt(d,1-p),new bt(u,1-f)]}};function $d(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xr=class i extends ao{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var vn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=t/o,m=e/l,d=[],p=[],_=[],u=[];for(let f=0;f<h;f++){let x=f*m-a;for(let y=0;y<c;y++){let M=y*g-r;p.push(M,-x,0),_.push(0,0,1),u.push(y/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let y=x+c*f,M=x+c*(f+1),E=x+1+c*(f+1),w=x+1+c*f;d.push(y,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ki=class i extends ze{constructor(t=new On([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(a,2));function c(h){let g=s.length/3,m=h.extractPoints(e),d=m.shape,p=m.holes;ei.isClockWise(d)===!1&&(d=d.reverse());for(let u=0,f=p.length;u<f;u++){let x=p[u];ei.isClockWise(x)===!0&&(p[u]=x.reverse())}let _=ei.triangulateShape(d,p);for(let u=0,f=p.length;u<f;u++){let x=p[u];d=d.concat(x)}for(let u=0,f=d.length;u<f;u++){let x=d[u];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let u=0,f=_.length;u<f;u++){let x=_[u],y=x[0]+g,M=x[1]+g,E=x[2]+g;n.push(y,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function jd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oh(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Fu={clone:gs,merge:dn},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gi=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yr=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mo=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=t,o=2*e-n;break;case ic:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=t,l=2*n-e;break;case ic:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,u=_*p,f=-m*u+2*m*_-m*p,x=(1+m)*u+(-1.5-2*m)*_+(-.5+m)*p+1,y=(-1-d)*u+(1.5+d)*_+.5*p,M=d*u-d*_;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+x*a[c+E]+y*a[l+E]+M*a[g+E];return r}},vo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),g=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*h;return r}},xo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let p=(n-e)/(s-e),_=1-p;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*p;return r}let m=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],u=a[l+p],f=d*m+p*2,x=g[f],y=g[f+1],M=t*m+p*2,E=h[M],w=h[M+1],v=ip(n,e,x,E,s);r[p]=Ou(v,_,y,w,u)}return r}};function Ou(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ip(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ou(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=np(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ga(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case to:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ga(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ga(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,m=g-n,d=g+n;for(let p=0;p!==n;++p){let _=e[g+p];if(_!==e[m+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,m=a*n;for(let d=0;d!==n;++d)e[m+d]=e[g+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=to;var Hi=class extends In{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Er;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="color";var So=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="number";var bo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends In{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Er;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,m=c.length;g<m;g+=2){let d=c[g],p=c[g+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new wo,To=class{constructor(t){this.manager=t!==void 0?t:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qr=class extends qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ql=new Ue,kh=new H,Gh=new H,Jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new H,Ha=new Tn,ti=new H,Kr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Va,Ha,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new H,Vh=new bt,Hh=new bt,fn=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Hh),e.subVectors(Hh,Vh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var lc=class extends Jr{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jr=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cc=class extends Jr{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new cc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=-90,Us=1,Js=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new fn(Ns,Us,t,e);r.layers=this.layers,this.add(r);let a=new fn(Ns,Us,t,e);a.layers=this.layers,this.add(a);let o=new fn(Ns,Us,t,e);o.layers=this.layers,this.add(o);let l=new fn(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new fn(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,m,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ao=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",sp=new RegExp("["+Vc+"]","g"),Hc="[^"+Vc+"]",rp="[^"+Vc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Hc),op=/(WCOD+)?/.source.replace("WCOD",rp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),hp=new RegExp("^"+ap+op+lp+cp+"$"),up=["material","materials","bones","map"],hc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(t){let e=hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=hc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var Wh=new Ue,cs=class{constructor(t,e,n=0,s=1/0){this.ray=new yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(Xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(Xh),n}};function Xh(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)uc(r[a],t,e,!0)}}var Ks=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ta=class extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wc(i,t,e,n){let s=fp(n);switch(e){case Ic:return i*t;case Uo:return i*t/s.components*s.byteLength;case Fo:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case Pc:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Bo:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Ho:case Wo:case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case oa:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fp(i){switch(i){case xn:case Tc:return{byteLength:1,components:1};case tr:case Ac:case Jn:return{byteLength:2,components:1};case Do:case No:return{byteLength:2,components:4};case qn:case Lo:case zn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,g=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,l,c){let h=l.array,g=l.updateRanges;if(i.bindBuffer(c,o),g.length===0)i.bufferSubData(c,0,h);else{g.sort((d,p)=>d.start-p.start);let m=0;for(let d=1;d<g.length;d++){let p=g[m],_=g[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++m,g[m]=_)}g.length=m+1;for(let d=0,p=g.length;d<p;d++){let _=g[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$p=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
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
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:yp,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:bp,alphatest_fragment:Ep,alphatest_pars_fragment:wp,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:kp,color_pars_vertex:Gp,color_vertex:Vp,common:Hp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Yp,emissivemap_fragment:Zp,emissivemap_pars_fragment:qp,colorspace_fragment:Jp,colorspace_pars_fragment:Kp,envmap_fragment:$p,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:om,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:_m,lights_fragment_begin:vm,lights_fragment_maps:xm,lights_fragment_end:ym,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:wm,map_fragment:Tm,map_pars_fragment:Am,map_particle_fragment:Rm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:km,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:qm,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:$m,dithering_pars_fragment:jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:a0,skinning_vertex:o0,skinnormal_vertex:l0,specularmap_fragment:c0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:_0,worldpos_vertex:v0,background_vert:x0,background_frag:y0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:b0,cube_frag:E0,depth_vert:w0,depth_frag:T0,distance_vert:A0,distance_frag:R0,equirect_vert:C0,equirect_frag:I0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:D0,meshbasic_frag:N0,meshlambert_vert:U0,meshlambert_frag:F0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:z0,meshnormal_frag:k0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:H0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:Z0,points_frag:q0,shadow_vert:J0,shadow_frag:K0,sprite_vert:$0,sprite_frag:j0},kt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ai={basic:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:dn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:dn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:dn([kt.points,kt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:dn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:dn([kt.common,kt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:dn([kt.sprite,kt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:dn([kt.common,kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:dn([kt.lights,kt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ai.physical={uniforms:dn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var ml={r:0,b:0,g:0},Q0=new Ue,lf=new ue;lf.set(-1,0,0,0,1,0,0,0,1);function tg(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,g=0,m=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1,M=d(x);M===null?u(a,o):M&&M.isColor&&(u(M,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Me(new nn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:gs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lf),c.material.toneMapped=we.getTransfer(M.colorSpace)!==Le,(h!==M||g!==M.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,g=M.version,m=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Me(new vn(2,2),new ii({name:"BackgroundMaterial",uniforms:gs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=we.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||g!==M.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,g=M.version,m=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,y){x.getRGB(ml,Gc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,y,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,u(a,o)},render:p,addToRenderList:_,dispose:f}}function eg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(P,N,F,S,I){let L=!1,R=g(P,S,F,N);r!==R&&(r=R,c(r.object)),L=d(P,S,F,I),L&&p(P,S,F,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(P,N,F,S),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function g(P,N,F,S){let I=S.wireframe===!0,L=n[N.id];L===void 0&&(L={},n[N.id]=L);let R=P.isInstancedMesh===!0?P.id:0,B=L[R];B===void 0&&(B={},L[R]=B);let z=B[F.id];z===void 0&&(z={},B[F.id]=z);let G=z[I];return G===void 0&&(G=m(l()),z[I]=G),G}function m(P){let N=[],F=[],S=[];for(let I=0;I<e;I++)N[I]=0,F[I]=0,S[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:S,object:P,attributes:{},index:null}}function d(P,N,F,S){let I=r.attributes,L=N.attributes,R=0,B=F.getAttributes();for(let z in B)if(B[z].location>=0){let q=I[z],et=L[z];if(et===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(et=P.instanceColor)),q===void 0||q.attribute!==et||et&&q.data!==et.data)return!0;R++}return r.attributesNum!==R||r.index!==S}function p(P,N,F,S){let I={},L=N.attributes,R=0,B=F.getAttributes();for(let z in B)if(B[z].location>=0){let q=L[z];q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let et={};et.attribute=q,q&&q.data&&(et.data=q.data),I[z]=et,R++}r.attributes=I,r.attributesNum=R,r.index=S}function _(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function u(P){f(P,0)}function f(P,N){let F=r.newAttributes,S=r.enabledAttributes,I=r.attributeDivisors;F[P]=1,S[P]===0&&(i.enableVertexAttribArray(P),S[P]=1),I[P]!==N&&(i.vertexAttribDivisor(P,N),I[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,S=N.length;F<S;F++)N[F]!==P[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function y(P,N,F,S,I,L,R){R===!0?i.vertexAttribIPointer(P,N,F,I,L):i.vertexAttribPointer(P,N,F,S,I,L)}function M(P,N,F,S){_();let I=S.attributes,L=F.getAttributes(),R=N.defaultAttributeValues;for(let B in L){let z=L[B];if(z.location>=0){let G=I[B];if(G===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let q=G.normalized,et=G.itemSize,gt=t.get(G);if(gt===void 0)continue;let Z=gt.buffer,mt=gt.type,ot=gt.bytesPerElement,Ot=mt===i.INT||mt===i.UNSIGNED_INT||G.gpuType===Lo;if(G.isInterleavedBufferAttribute){let dt=G.data,Xt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Te=G.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Vt=0;Vt<z.locationSize;Vt++)f(z.location+Vt,dt.meshPerAttribute);P.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<z.locationSize;Vt++)u(z.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Vt=0;Vt<z.locationSize;Vt++)y(z.location+Vt,et/z.locationSize,mt,q,Xt*ot,(Te+et/z.locationSize*Vt)*ot,Ot)}else{if(G.isInstancedBufferAttribute){for(let dt=0;dt<z.locationSize;dt++)f(z.location+dt,G.meshPerAttribute);P.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let dt=0;dt<z.locationSize;dt++)u(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let dt=0;dt<z.locationSize;dt++)y(z.location+dt,et/z.locationSize,mt,q,et*ot,et/z.locationSize*dt*ot,Ot)}}else if(R!==void 0){let q=R[B];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}x()}function E(){U();for(let P in n){let N=n[P];for(let F in N){let S=N[F];for(let I in S){let L=S[I];for(let R in L)h(L[R].object),delete L[R];delete S[I]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let F in N){let S=N[F];for(let I in S){let L=S[I];for(let R in L)h(L[R].object),delete L[R];delete S[I]}}delete n[P.id]}function v(P){for(let N in n){let F=n[N];for(let S in F){let I=F[S];if(I[P.id]===void 0)continue;let L=I[P.id];for(let R in L)h(L[R].object),delete L[R];delete I[P.id]}}}function b(P){for(let N in n){let F=n[N],S=P.isInstancedMesh===!0?P.id:0,I=F[S];if(I!==void 0){for(let L in I){let R=I[L];for(let B in R)h(R[B].object),delete R[B];delete I[L]}delete F[S],Object.keys(F).length===0&&delete n[N]}}}function U(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:u,disableUnusedAttributes:x}}function ng(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let d=0;d<h;d++)m+=c[d];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==xn&&v!==zn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:w}}function sg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let d=g.length!==0||m||n!==0||s;return s=m,n=g.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){e=h(g,m,0)},this.setState=function(g,m,d){let p=g.clippingPlanes,_=g.clipIntersection,u=g.clipShadows,f=i.get(g);if(!s||p===null||p.length===0||r&&!u)r?h(null):c();else{let x=r?0:n,y=x*4,M=f.clippingState||null;l.value=M,M=h(p,m,y,d);for(let E=0;E!==y;++E)M[E]=e[E];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,m,d,p){let _=g!==null?g.length:0,u=null;if(_!==0){if(u=l.value,p!==!0||u===null){let f=d+_*4,x=m.matrixWorldInverse;o.getNormalMatrix(x),(u===null||u.length<f)&&(u=new Float32Array(f));for(let y=0,M=d;y!==_;++y,M+=4)a.copy(g[y]).applyMatrix4(x,o),a.normal.toArray(u,M),u[M+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}var fa=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:us});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=gn),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zu=256,rg=3,ag=20,cf=256,hf=16,og=3,lg=new H,cg=new jt,nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new Me(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=lg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,m=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(cg));let u=new Js(n,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=g,l.autoClearColor=m,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zu,Bc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Qs?this._setSize(t.image.length===0?zu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ku(t,!1,!1),n=Math.log2(t)-rg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ds||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=ug());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-og)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ku(i,t,e){return new fa(i,{minFilter:Ei,generateMipmaps:t,type:Jn,colorSpace:wr,depthBuffer:e})}function da(i,t,e){return new ii({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:ln,blending:us,depthTest:!1,depthWrite:!1})}function hg(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cf}u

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
	`)}function ug(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`)}function fg(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ag}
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
	`)}function Gu(){return da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,d=!1){return m==null?null:d?a(m):r(m)}function r(m){if(m&&m.isTexture){let d=m.mapping;if(d===Co||d===Io)if(t.has(m)){let p=t.get(m).texture;return o(p,m.mapping)}else{let p=m.image;if(p&&p.height>0){let _=new fa(p.height);return _.fromEquirectangularTexture(i,m),t.set(m,_),m.addEventListener("dispose",c),o(_.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let d=m.mapping,p=d===Co||d===Io,_=d===ds||d===Qs;if(p||_){let u=e.get(m),f=u!==void 0?u.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return n===null&&(n=new nr(i)),u=p?n.fromEquirectangular(m,u):n.fromCubemap(m,u),u.texture.pmremVersion=m.pmremVersion,e.set(m,u),u.texture;if(u!==void 0)return u.texture;{let x=m.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new nr(i)),u=p?n.fromEquirectangular(m):n.fromCubemap(m),u.texture.pmremVersion=m.pmremVersion,e.set(m,u),m.addEventListener("dispose",h),u.texture):null}}}return m}function o(m,d){return d===Co?m.mapping=ds:d===Io&&(m.mapping=Qs),m}function l(m){let d=0,p=6;for(let _=0;_<p;_++)m[_]!==void 0&&d++;return d===p}function c(m){let d=m.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(m){let d=m.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xr("WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let u in p.attributes)t.remove(p.attributes[u]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let u in _)t.update(_[u],i.ARRAY_BUFFER)}function g(p){let _=p.index,u=p.attributes.position,f=0;if(u===void 0)return;let x=_!==null?_.array.length:u.array.length/3-1,y=u.count>=65535?Pr:Ir,M=new y(Math.ceil(x/3)*6,1),E=M.array;if(_!==null){let v=_.array;f=_.version;for(let b=0,U=0;b<x;b+=3){let T=v[b+0],P=v[b+1],N=v[b+2];E[U++]=T,E[U++]=P,E[U++]=P,E[U++]=N,E[U++]=N,E[U++]=T}}else{f=u.version;for(let v=0,b=0;v<x;v+=3){let U=v+0,T=v+1,P=v+2;E[b++]=U,E[b++]=T,E[b++]=T,E[b++]=P,E[b++]=P,E[b++]=U}}M.version=f;let w=r.get(p);w&&t.remove(w),r.set(p,M)}function m(p){let _=r.get(p);if(_){let u=p.index;u!==null&&_.version<u.version&&g(p)}else g(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:m,dispose:d}}function gg(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,m){i.drawElements(n,m,r,g*a),e.update(m,n,1)}function c(g,m,d){d!==0&&(i.drawElementsInstanced(n,m,r,g*a,d),e.update(m,n,d))}function h(g,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,d);let _=0;for(let u=0;u<d;u++)_+=m[u];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==g){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*g),v=new Rr(w,M,E,g);v.type=zn,v.needsUpdate=!0;let b=y*4;for(let T=0;T<g;T++){let P=u[T],N=f[T],F=x[T],S=M*E*4*T;for(let I=0;I<P.count;I++){let L=I*b;d===!0&&(s.fromBufferAttribute(P,I),w[S+L+0]=s.x,w[S+L+1]=s.y,w[S+L+2]=s.z,w[S+L+3]=0),p===!0&&(s.fromBufferAttribute(N,I),w[S+L+4]=s.x,w[S+L+5]=s.y,w[S+L+6]=s.z,w[S+L+7]=0),_===!0&&(s.fromBufferAttribute(F,I),w[S+L+8]=s.x,w[S+L+9]=s.y,w[S+L+10]=s.z,w[S+L+11]=F.itemSize===4?s.w:1)}}m={count:g,texture:v,size:new bt(M,E)},n.set(o,m),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function xg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,m=t.get(c,g);if(r.get(m)!==h&&(t.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return m}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yg={[xc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Mg(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let g=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Me(h,g),d=new jr(-1,1,1,-1,0,1),p=null,_=null,u=!1,f,x=null,y=[],M=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<y.length;v++){let b=y[v];b.setSize&&b.setSize(E,w)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;let w=a.width,v=a.height;y.length>0&&o===null&&(o=new An(w,v,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new An(w,v,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Mi(w,v),r===!0&&(c.format=wi,c.type=ps)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<y.length;U++){let T=y[U];T.setSize&&T.setSize(w,v),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,w){if(u||E.toneMapping===si&&y.length===0)return!1;if(x=w,w!==null){let v=w.width,b=w.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return M===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=f,u=!0;let v=a,b=o;for(let U=0;U<y.length;U++){let T=y[U];T.enabled!==!1&&(T.render(E,b,v,w),T.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,g.defines={},we.getTransfer(p)===Le&&(g.defines.SRGB_TRANSFER="");let U=yg[_];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(m,d),x=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var uf=new _n,ff=new Mi(1,1),df=new Ur(1),pf=new Rr,mf=new io,gf=new Dr,Hu=[],Wu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vl(i,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),$e(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),$e(e,n)}}function Rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ke(e,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),$e(e,n)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function xl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(ff):r=uf,e.setTexture2D(t||r,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mf,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(df):r=gf,e.setTextureCube(t||r,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pf,s)}function Gg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return Eg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Hg(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Wg(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Yg(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qg(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function Qg(i,t){i.uniform1uiv(this.addr,t)}function t_(i,t){i.uniform2uiv(this.addr,t)}function e_(i,t){i.uniform3uiv(this.addr,t)}function n_(i,t){i.uniform4uiv(this.addr,t)}function i_(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl(ff):a=uf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function s_(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mf,r[a])}function r_(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xl(df):a=gf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=vl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pf,r[a])}function o_(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return Yg;case 35675:return Zg;case 35676:return qg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return $g;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function l_(i,t,e){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),a=Xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qu(e,c===void 0?new Zc(o,i,t):new qc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Jc(o),qu(e,g)),e=g}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var c_=37297,h_=0;function u_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ku=new ue;function f_(i){we._getMatrix(Ku,we.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(t),o)}else return r}function d_(i,t){let e=f_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[xc]:"Linear",[yc]:"Reinhard",[Mc]:"Cineon",[ea]:"ACESFilmic",[bc]:"AgX",[Ec]:"Neutral",[Sc]:"Custom"};function m_(i,t){let e=p_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new H;function g_(){we.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function v_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(y_,M_)}function M_(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(S_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var E_={[hs]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function w_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[Qs]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=w_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(e),g=C_(e),m=__(e),d=v_(r),p=s.createProgram(),_,u,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),u.length>0&&(u+=`
`)):(_=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),u=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Se.tonemapping_pars_fragment:"",e.toneMapping!==si?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,d_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=Kc(a),a=ju(a,e),a=Qu(a,e),o=Kc(o),o=ju(o,e),o=Qu(o,e),a=tf(a),o=tf(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=f+_+a,y=f+u+o,M=Ju(s,s.VERTEX_SHADER,x),E=Ju(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(E)||"",S=P.trim(),I=N.trim(),L=F.trim(),R=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,E);else{let z=$u(s,M,"vertex"),G=$u(s,E,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+z+`
`+G)}else S!==""?se("WebGLProgram: Program Info Log:",S):(I===""||L==="")&&(B=!1);B&&(T.diagnostics={runnable:R,programLog:S,vertexShader:{log:I,prefix:_},fragmentShader:{log:L,prefix:u}})}s.deleteShader(M),s.deleteShader(E),v=new er(s,p),b=x_(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,c_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}var P_=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=P_++,this.code=t,this.usedTimes=0}};function L_(i){return i===Yi||i===oa||i===la}function D_(i,t,e,n,s,r){let a=new Hs,o=new $c,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,U,T,P,N){let F=T.fog,S=P.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=t.get(v.envMap||I,L),B=m[v.type],z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,q=G!==void 0?G.length:0,et=0;S.morphAttributes.position!==void 0&&(et=1),S.morphAttributes.normal!==void 0&&(et=2),S.morphAttributes.color!==void 0&&(et=3);let gt,Z,mt,ot;if(B){let zt=ai[B];gt=zt.vertexShader,Z=zt.fragmentShader}else{gt=v.vertexShader,Z=v.fragmentShader;let zt=o.getVertexShaderStage(v),Re=o.getFragmentShaderStage(v);o.update(v,zt,Re),mt=zt.id,ot=Re.id}let Ot=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Xt=P.isInstancedMesh===!0,Te=P.isBatchedMesh===!0,Vt=!!v.map,ne=!!v.matcap,Ft=!!R,it=Ft&&R.isPMREMTexture===!0,Et=!!v.aoMap,yt=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Gt=!!v.displacementMap,Ht=!!v.emissiveMap,pe=!!v.metalnessMap,_e=!!v.roughnessMap,oe=v.anisotropy>0,Y=v.clearcoat>0,Ie=v.diffuseRoughness>0,ve=v.dispersion>0,Ne=v.retroreflectivity>0,Ut=v.iridescence>0,ke=v.sheen>0,te=v.transmission>0,re=oe&&!!v.anisotropyMap,O=Y&&!!v.clearcoatMap,A=Y&&!!v.clearcoatNormalMap,$=Y&&!!v.clearcoatRoughnessMap,vt=Ie&&!!v.diffuseRoughnessMap,ft=Ut&&!!v.iridescenceMap,Rt=Ut&&!!v.iridescenceThicknessMap,Lt=ke&&!!v.sheenColorMap,lt=ke&&!!v.sheenRoughnessMap,ht=!!v.specularMap,Ct=!!v.specularColorMap,V=!!v.specularIntensityMap,ut=te&&!!v.transmissionMap,rt=te&&!!v.thicknessMap,Dt=!!v.gradientMap,wt=!!v.alphaMap,It=v.alphaTest>0,Kt=!!v.alphaHash,ee=!!v.extensions,Mt=si;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Qt=it?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,me={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:gt,fragmentShader:Z,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Te,batchingColor:Te&&P._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&P.instanceColor!==null,instancingMorph:Xt&&P.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:ne,envMap:Ft,envMapMode:Ft&&R.mapping,envMapPMREM:it,envMapMaxLod:it?Qt.length-1:null,envMapSize:it?Qt[0].width:null,aoMap:Et,lightMap:yt,bumpMap:At,normalMap:_t,displacementMap:Gt,emissiveMap:Ht,normalMapObjectSpace:_t&&v.normalMapType===_u,normalMapTangentSpace:_t&&v.normalMapType===ca,packedNormalMap:_t&&v.normalMapType===ca&&L_(v.normalMap.format),metalnessMap:pe,roughnessMap:_e,anisotropy:oe,anisotropyMap:re,clearcoat:Y,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Ie,diffuseRoughnessMap:vt,dispersion:ve,retroreflection:Ne,iridescence:Ut,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:ke,sheenColorMap:Lt,sheenRoughnessMap:lt,specularMap:ht,specularColorMap:Ct,specularIntensityMap:V,transmission:te,transmissionMap:ut,thicknessMap:rt,gradientMap:Dt,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:wt,alphaTest:It,alphaHash:Kt,combine:v.combine,mapUv:Vt&&d(v.map.channel),aoMapUv:Et&&d(v.aoMap.channel),lightMapUv:yt&&d(v.lightMap.channel),bumpMapUv:At&&d(v.bumpMap.channel),normalMapUv:_t&&d(v.normalMap.channel),displacementMapUv:Gt&&d(v.displacementMap.channel),emissiveMapUv:Ht&&d(v.emissiveMap.channel),metalnessMapUv:pe&&d(v.metalnessMap.channel),roughnessMapUv:_e&&d(v.roughnessMap.channel),anisotropyMapUv:re&&d(v.anisotropyMap.channel),clearcoatMapUv:O&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:lt&&d(v.sheenRoughnessMap.channel),specularMapUv:ht&&d(v.specularMap.channel),specularColorMapUv:Ct&&d(v.specularColorMap.channel),specularIntensityMapUv:V&&d(v.specularIntensityMap.channel),transmissionMapUv:ut&&d(v.transmissionMap.channel),thicknessMapUv:rt&&d(v.thicknessMap.channel),alphaMapUv:wt&&d(v.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(_t||oe),vertexNormals:!!S.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!S.attributes.uv&&(Vt||wt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||S.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:et,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:Ht&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ge,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ee&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&v.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(u(b,v),f(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function u(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function f(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let b=m[v.type],U;if(b){let T=ai[b];U=Fu.clone(T.uniforms)}else U=v.uniforms;return U}function y(v,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new I_(i,b,v,s),c.push(U),h.set(b,U)),U}function M(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function N_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let d=0;return m.isInstancedMesh&&(d+=2),m.isSkinnedMesh&&(d+=1),d}function o(m,d,p,_,u,f){let x=i[t];return x===void 0?(x={id:m.id,object:m,geometry:d,material:p,materialVariant:a(m),groupOrder:_,renderOrder:m.renderOrder,z:u,group:f},i[t]=x):(x.id=m.id,x.object=m,x.geometry=d,x.material=p,x.materialVariant=a(m),x.groupOrder=_,x.renderOrder=m.renderOrder,x.z=u,x.group=f),t++,x}function l(m,d,p,_,u,f,x){x.reversedDepth===!0&&(u=-u);let y=o(m,d,p,_,u,f);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(m,d,p,_,u,f){let x=o(m,d,p,_,u,f);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(m,d){e.length>1&&e.sort(m||U_),n.length>1&&n.sort(d||nf),s.length>1&&s.sort(d||nf)}function g(){for(let m=t,d=i.length;m<d;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sf,i.set(n,[a])):s>=r.length?(a=new sf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new jt};break;case"SpotLight":e={position:new H,direction:new H,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z_=0;function k_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G_(i){let t=new O_,e=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Ue,a=new Ue;function o(c){let h=0,g=0,m=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,p=0,_=0,u=0,f=0,x=0,y=0,M=0,E=0,w=0,v=0,b=0,U=0,T=0;c.sort(k_);for(let N=0,F=c.length;N<F;N++){let S=c[N],I=S.color,L=S.intensity,R=S.distance,B=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Yi?B=S.shadow.map.texture:B=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=I.r*L,g+=I.g*L,m+=I.b*L;else if(S.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(S.sh.coefficients[z],L);T++}else if(S.isSunLight){let z=t.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let G=S.shadow,q=e.get(S);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=B;let et=G.getViewportCount();for(let gt=0;gt<et;gt++)n.sunShadowMatrix[_+gt]=G.getMatrix(gt),n.sunShadowCascade[_+gt]=G._cascadeData[gt];_+=et,p++}n.sun[d]=z,d++}else if(S.isDirectionalLight){let z=t.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let G=S.shadow,q=e.get(S);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=S.shadow.matrix,E++}n.directional[u]=z,u++}else if(S.isSpotLight){let z=t.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(I).multiplyScalar(L),z.distance=R,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,n.spot[x]=z;let G=S.shadow;if(S.map&&(n.spotLightMap[b]=S.map,b++,G.updateMatrices(S),S.castShadow&&U++),n.spotLightMatrix[x]=G.matrix,S.castShadow){let q=e.get(S);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=B,v++}x++}else if(S.isRectAreaLight){let z=t.get(S);z.color.copy(I).multiplyScalar(L),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),n.rectArea[y]=z,y++}else if(S.isPointLight){let z=t.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity),z.distance=S.distance,z.decay=S.decay,S.castShadow){let G=S.shadow,q=e.get(S);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[f]=q,n.pointShadowMap[f]=B,n.pointShadowMatrix[f]=S.shadow.matrix,w++}n.point[f]=z,f++}else if(S.isHemisphereLight){let z=t.get(S);z.skyColor.copy(S.color).multiplyScalar(L),z.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[M]=z,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=m;let P=n.hash;(P.sunLength!==d||P.directionalLength!==u||P.pointLength!==f||P.spotLength!==x||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==b||P.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=u,n.spot.length=x,n.rectArea.length=y,n.point.length=f,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=T,P.sunLength=d,P.directionalLength=u,P.pointLength=f,P.spotLength=x,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=b,P.numLightProbes=T,n.version=z_++)}function l(c,h){let g=0,m=0,d=0,p=0,_=0,u=0,f=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let M=c[x];if(M.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),g++}else if(M.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),m++}else if(M.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),d++}else if(M.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),u++}}}return{setup:o,setupView:l,state:n}}function rf(i){let t=new G_(i),e=[],n=[],s=[];function r(g){h.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rf(i),t.set(s,[o])):r>=a.length?(o=new rf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Y_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],af=new Ue,ha=new H,Yc=new H;function Z_(i,t,e){let n=new Bi,s=new bt,r=new bt,a=new He,o=new mo,l=new go,c={},h=e.maxTextureSize,g={[Xi]:ln,[ln]:Xi,[ge]:ge},m=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(p,m),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let f=this.type;this.render=function(w,v,b){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===qh&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let U=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(us),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=f!==this.type;F&&v.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(I=>I.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,I=w.length;S<I;S++){let L=w[S],R=L.shadow;if(R===void 0){se("WebGLShadowMap:",L,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let B=R.getFrameExtents();s.multiply(B),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,R.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=z,R.map===null||F===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===$s){if(L.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new An(s.x,s.y,{format:Yi,type:Jn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),R.map.texture.name=L.name+".shadowMap",R.map.depthTexture=new Mi(s.x,s.y,zn),R.map.depthTexture.name=L.name+".shadowMapDepth",R.map.depthTexture.format=vi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=en,R.map.depthTexture.magFilter=en}else L.isPointLight?(R.map=new fa(s.x),R.map.depthTexture=new Ur(s.x,qn)):(R.map=new An(s.x,s.y),R.map.depthTexture=new Mi(s.x,s.y,qn)),R.map.depthTexture.name=L.name+".shadowMap",R.map.depthTexture.format=vi,this.type===hs?(R.map.depthTexture.compareFunction=z?Dc:Lc,R.map.depthTexture.minFilter=gn,R.map.depthTexture.magFilter=gn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=en,R.map.depthTexture.magFilter=en);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let G=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();L.isPointLight!==!0&&R.updateMatrices(L,b);let q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:b.layers;for(let et=0;et<G;et++){let gt=R.getCamera(et);if(L.isPointLight){let Z=R.camera,mt=R.matrix,ot=L.distance||Z.far;ot!==Z.far&&(Z.far=ot,Z.updateProjectionMatrix()),ha.setFromMatrixPosition(L.matrixWorld),Z.position.copy(ha),Yc.copy(Z.position),Yc.add(X_[et]),Z.up.copy(Y_[et]),Z.lookAt(Yc),Z.updateMatrixWorld(),mt.makeTranslation(-ha.x,-ha.y,-ha.z),af.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),R._frustum.setFromProjectionMatrix(af,Z.coordinateSystem,Z.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,et),i.clear();else{et===0&&(i.setRenderTarget(R.map),i.clear());let Z=R.getViewport(et);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=R.getFrustum(et),M(v,b,gt,L,q,this.type)}R.isPointLightShadow!==!0&&this.type===$s&&x(R,b),R.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(U,T,P)};function x(w,v){let b=t.update(_);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(s.x,s.y,{format:Yi,type:Jn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,b,m,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,b,d,_,null)}function y(w,v,b,U){let T=null,P=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=T.uuid,F=v.uuid,S=c[N];S===void 0&&(S={},c[N]=S);let I=S[F];I===void 0&&(I=T.clone(),S[F]=I,v.addEventListener("dispose",E)),T=I}if(T.visible=v.visible,T.wireframe=v.wireframe,U===$s?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:g[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=b}return T}function M(w,v,b,U,T,P){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===$s)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let S=t.update(w),I=w.material;if(Array.isArray(I)){let L=S.groups;for(let R=0,B=L.length;R<B;R++){let z=L[R],G=I[z.materialIndex];if(G&&G.visible){let q=y(w,G,U,P);w.onBeforeShadow(i,w,v,b,S,q,z),i.renderBufferDirect(b,null,S,q,w,z),w.onAfterShadow(i,w,v,b,S,q,z)}}}else if(I.visible){let L=y(w,I,U,P);w.onBeforeShadow(i,w,v,b,S,L,null),i.renderBufferDirect(b,null,S,L,w,null),w.onAfterShadow(i,w,v,b,S,L,null)}}let F=w.children;for(let S=0,I=F.length;S<I;S++)M(F[S],v,b,U,T,P)}function E(w){w.target.removeEventListener("dispose",E);for(let b in c){let U=c[b],T=w.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}function q_(i,t){function e(){let V=!1,ut=new He,rt=null,Dt=new He(0,0,0,0);return{setMask:function(wt){rt!==wt&&!V&&(i.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){V=wt},setClear:function(wt,It,Kt,ee,Mt){Mt===!0&&(wt*=ee,It*=ee,Kt*=ee),ut.set(wt,It,Kt,ee),Dt.equals(ut)===!1&&(i.clearColor(wt,It,Kt,ee),Dt.copy(ut))},reset:function(){V=!1,rt=null,Dt.set(-1,0,0,0)}}}function n(){let V=!1,ut=!1,rt=null,Dt=null,wt=null;return{setReversed:function(It){if(ut!==It){let Kt=t.get("EXT_clip_control");It?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ut=It;let ee=wt;wt=null,this.setClear(ee)}},getReversed:function(){return ut},setTest:function(It){It?dt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(It){rt!==It&&!V&&(i.depthMask(It),rt=It)},setFunc:function(It){if(ut&&(It=Ru[It]),Dt!==It){switch(It){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=It}},setLocked:function(It){V=It},setClear:function(It){wt!==It&&(wt=It,ut&&(It=1-It),i.clearDepth(It))},reset:function(){V=!1,rt=null,Dt=null,wt=null,ut=!1}}}function s(){let V=!1,ut=null,rt=null,Dt=null,wt=null,It=null,Kt=null,ee=null,Mt=null;return{setTest:function(Qt){V||(Qt?dt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Qt){ut!==Qt&&!V&&(i.stencilMask(Qt),ut=Qt)},setFunc:function(Qt,me,zt){(rt!==Qt||Dt!==me||wt!==zt)&&(i.stencilFunc(Qt,me,zt),rt=Qt,Dt=me,wt=zt)},setOp:function(Qt,me,zt){(It!==Qt||Kt!==me||ee!==zt)&&(i.stencilOp(Qt,me,zt),It=Qt,Kt=me,ee=zt)},setLocked:function(Qt){V=Qt},setClear:function(Qt){Mt!==Qt&&(i.clearStencil(Qt),Mt=Qt)},reset:function(){V=!1,ut=null,rt=null,Dt=null,wt=null,It=null,Kt=null,ee=null,Mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},g={},m={},d=new WeakMap,p=[],_=null,u=!1,f=null,x=null,y=null,M=null,E=null,w=null,v=null,b=new jt(0,0,0),U=0,T=!1,P=null,N=null,F=null,S=null,I=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),R=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),R=B>=2);let G=null,q={},et=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Z=new He().fromArray(et),mt=new He().fromArray(gt);function ot(V,ut,rt,Dt){let wt=new Uint8Array(4),It=i.createTexture();i.bindTexture(V,It),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<rt;Kt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(ut+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return It}let Ot={};Ot[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Os),At(!1),_t(dc),dt(i.CULL_FACE),Et(us);function dt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Xt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Te(V,ut){return m[V]!==ut?(i.bindFramebuffer(V,ut),m[V]=ut,V===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ut),V===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Vt(V,ut){let rt=p,Dt=!1;if(V){rt=d.get(ut),rt===void 0&&(rt=[],d.set(ut,rt));let wt=V.textures;if(rt.length!==wt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Kt=wt.length;It<Kt;It++)rt[It]=i.COLOR_ATTACHMENT0+It;rt.length=wt.length,Dt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(rt)}function ne(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let Ft={[fs]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ft[jh]=i.MIN,Ft[Qh]=i.MAX;let it={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(V,ut,rt,Dt,wt,It,Kt,ee,Mt,Qt){if(V===us){u===!0&&(Xt(i.BLEND),u=!1);return}if(u===!1&&(dt(i.BLEND),u=!0),V!==Jh){if(V!==f||Qt!==T){if((x!==fs||E!==fs)&&(i.blendEquation(i.FUNC_ADD),x=fs,E=fs),Qt)switch(V){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",V);break}else switch(V){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mc:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",V);break}y=null,M=null,w=null,v=null,b.set(0,0,0),U=0,f=V,T=Qt}return}wt=wt||ut,It=It||rt,Kt=Kt||Dt,(ut!==x||wt!==E)&&(i.blendEquationSeparate(Ft[ut],Ft[wt]),x=ut,E=wt),(rt!==y||Dt!==M||It!==w||Kt!==v)&&(i.blendFuncSeparate(it[rt],it[Dt],it[It],it[Kt]),y=rt,M=Dt,w=It,v=Kt),(ee.equals(b)===!1||Mt!==U)&&(i.blendColor(ee.r,ee.g,ee.b,Mt),b.copy(ee),U=Mt),f=V,T=!1}function yt(V,ut){V.side===ge?Xt(i.CULL_FACE):dt(i.CULL_FACE);let rt=V.side===ln;ut&&(rt=!rt),At(rt),V.blending===js&&V.transparent===!1?Et(us):Et(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Dt=V.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(V){P!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),P=V)}function _t(V){V!==Yh?(dt(i.CULL_FACE),V!==N&&(V===dc?i.cullFace(i.BACK):V===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),N=V}function Gt(V){V!==F&&(R&&i.lineWidth(V),F=V)}function Ht(V,ut,rt){V?(dt(i.POLYGON_OFFSET_FILL),(S!==ut||I!==rt)&&(S=ut,I=rt,a.getReversed()&&(ut=-ut,rt=-rt),i.polygonOffset(ut,rt))):Xt(i.POLYGON_OFFSET_FILL)}function pe(V){V?dt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function _e(V){V===void 0&&(V=i.TEXTURE0+L-1),G!==V&&(i.activeTexture(V),G=V)}function oe(V,ut,rt){rt===void 0&&(G===null?rt=i.TEXTURE0+L-1:rt=G);let Dt=q[rt];Dt===void 0&&(Dt={type:void 0,texture:void 0},q[rt]=Dt),(Dt.type!==V||Dt.texture!==ut)&&(G!==rt&&(i.activeTexture(rt),G=rt),i.bindTexture(V,ut||Ot[V]),Dt.type=V,Dt.texture=ut)}function Y(){let V=q[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(V){ae("WebGLState:",V)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(V){ae("WebGLState:",V)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(V){ae("WebGLState:",V)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(V){ae("WebGLState:",V)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(V){ae("WebGLState:",V)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(V){ae("WebGLState:",V)}}function re(){try{i.texStorage2D(...arguments)}catch(V){ae("WebGLState:",V)}}function O(){try{i.texStorage3D(...arguments)}catch(V){ae("WebGLState:",V)}}function A(){try{i.texImage2D(...arguments)}catch(V){ae("WebGLState:",V)}}function $(){try{i.texImage3D(...arguments)}catch(V){ae("WebGLState:",V)}}function vt(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function ft(V,ut){g[V]!==ut&&(i.pixelStorei(V,ut),g[V]=ut)}function Rt(V){Z.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Z.copy(V))}function Lt(V){mt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),mt.copy(V))}function lt(V,ut){let rt=c.get(ut);rt===void 0&&(rt=new WeakMap,c.set(ut,rt));let Dt=rt.get(V);Dt===void 0&&(Dt=i.getUniformBlockIndex(ut,V.name),i.uniformBlockBinding(ut,Dt,Dt),rt.set(V,Dt))}function ht(V,ut,rt){let wt=c.get(ut).get(V);l[wt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,rt),l[wt]=rt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},G=null,q={},m={},l={},d=new WeakMap,p=[],_=null,u=!1,f=null,x=null,y=null,M=null,E=null,w=null,v=null,b=new jt(0,0,0),U=0,T=!1,P=null,N=null,F=null,S=null,I=null,Z.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Xt,bindFramebuffer:Te,drawBuffers:Vt,useProgram:ne,setBlending:Et,setMaterial:yt,setFlipSided:At,setCullFace:_t,setLineWidth:Gt,setPolygonOffset:Ht,setScissorTest:pe,activeTexture:_e,bindTexture:oe,unbindTexture:Y,compressedTexImage2D:Ie,compressedTexImage3D:ve,texImage2D:A,texImage3D:$,pixelStorei:ft,getParameter:vt,updateUBOMapping:lt,uniformBlockBinding:ht,texStorage2D:re,texStorage3D:O,texSubImage2D:Ne,texSubImage3D:Ut,compressedTexSubImage2D:ke,compressedTexSubImage3D:te,scissor:Rt,viewport:Lt,reset:Ct}}function J_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,g=new Set,m,d=new WeakMap,p=new Set,_=new FinalizationRegistry(O=>p.delete(O)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,A){return u?new OffscreenCanvas(O,A):Ar("canvas")}function x(O,A,$){let vt=1,ft=re(O);if((ft.width>$||ft.height>$)&&(vt=$/Math.max(ft.width,ft.height)),vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Rt=Math.floor(vt*ft.width),Lt=Math.floor(vt*ft.height);m===void 0&&(m=f(Rt,Lt));let lt=A?f(Rt,Lt):m;return lt.width=Rt,lt.height=Lt,lt.getContext("2d").drawImage(O,0,0,Rt,Lt),se("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Rt+"x"+Lt+")."),lt}else return"data"in O&&se("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function y(O){return O.generateMipmaps}function M(O){i.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,A,$,vt,ft,Rt=!1){if(O!==null){if(i[O]!==void 0)return i[O];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Lt;vt&&(Lt=t.get("EXT_texture_norm16"),Lt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=A;if(A===i.RED&&($===i.FLOAT&&(lt=i.R32F),$===i.HALF_FLOAT&&(lt=i.R16F),$===i.UNSIGNED_BYTE&&(lt=i.R8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.R16_EXT),$===i.SHORT&&Lt&&(lt=Lt.R16_SNORM_EXT)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.R8UI),$===i.UNSIGNED_SHORT&&(lt=i.R16UI),$===i.UNSIGNED_INT&&(lt=i.R32UI),$===i.BYTE&&(lt=i.R8I),$===i.SHORT&&(lt=i.R16I),$===i.INT&&(lt=i.R32I)),A===i.RG&&($===i.FLOAT&&(lt=i.RG32F),$===i.HALF_FLOAT&&(lt=i.RG16F),$===i.UNSIGNED_BYTE&&(lt=i.RG8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RG16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RG8UI),$===i.UNSIGNED_SHORT&&(lt=i.RG16UI),$===i.UNSIGNED_INT&&(lt=i.RG32UI),$===i.BYTE&&(lt=i.RG8I),$===i.SHORT&&(lt=i.RG16I),$===i.INT&&(lt=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),$===i.UNSIGNED_INT&&(lt=i.RGB32UI),$===i.BYTE&&(lt=i.RGB8I),$===i.SHORT&&(lt=i.RGB16I),$===i.INT&&(lt=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),$===i.UNSIGNED_INT&&(lt=i.RGBA32UI),$===i.BYTE&&(lt=i.RGBA8I),$===i.SHORT&&(lt=i.RGBA16I),$===i.INT&&(lt=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RGB16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),A===i.RGBA){let ht=Rt?Tr:we.getTransfer(ft);$===i.FLOAT&&(lt=i.RGBA32F),$===i.HALF_FLOAT&&(lt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(lt=ht===Le?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RGBA16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function v(O,A){let $;return O?A===null||A===qn||A===ps?$=i.DEPTH24_STENCIL8:A===zn?$=i.DEPTH32F_STENCIL8:A===tr&&($=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qn||A===ps?$=i.DEPTH_COMPONENT24:A===zn?$=i.DEPTH_COMPONENT32F:A===tr&&($=i.DEPTH_COMPONENT16),$}function b(O,A){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==en&&O.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function U(O){let A=new WeakRef(O);n.get(O).__ref=A,p.add(A),_.register(O,A,A)}function T(O){let A=n.get(O).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function P(O){F(O.target)}function N(O){S(O.target)}function F(O){O.removeEventListener("dispose",P),T(O),L(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&g.delete(O)}function S(O){O.removeEventListener("dispose",N),T(O),B(O)}function I(){for(let O of p){let A=O.deref();A!==void 0&&(A.isRenderTarget===!0?S(A):F(A))}p.clear(),g.clear()}function L(O){let A=n.get(O);if(A.__webglInit===void 0)return;let $=O.source,vt=d.get($);if(vt){let ft=vt[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&R(O),Object.keys(vt).length===0&&d.delete($)}n.remove(O)}function R(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let $=O.source,vt=d.get($);delete vt[A.__cacheKey],a.memory.textures--}function B(O){let A=n.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=O.depthTexture;if($&&$.renderTarget===O&&F($),O.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(A.__webglFramebuffer[ft]))for(let Rt=0;Rt<A.__webglFramebuffer[ft].length;Rt++)i.deleteFramebuffer(A.__webglFramebuffer[ft][Rt]);else i.deleteFramebuffer(A.__webglFramebuffer[ft]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ft])}else{if(Array.isArray(A.__webglFramebuffer))for(let ft=0;ft<A.__webglFramebuffer.length;ft++)i.deleteFramebuffer(A.__webglFramebuffer[ft]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ft=0;ft<A.__webglColorRenderbuffer.length;ft++)A.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ft]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let vt=O.textures;for(let ft=0,Rt=vt.length;ft<Rt;ft++){let Lt=n.get(vt[ft]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),a.memory.textures--),n.remove(vt[ft])}n.remove(O)}let z=0;function G(){z=0}function q(){return z}function et(O){z=O}function gt(){let O=z;return O>=s.maxTextures&&se("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,O}function Z(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function mt(O,A){let $=n.get(O);if(O.isVideoTexture&&ke(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){let vt=O.image;if(vt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{yt($,O,A);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function ot(O,A){let $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){yt($,O,A);return}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function Ot(O,A){let $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){yt($,O,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function dt(O,A){let $=n.get(O);if(O.version>0&&$.__version!==O.version){At($,O,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let Xt={[Bs]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},Te={[en]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Vt={[xu]:i.NEVER,[Nc]:i.ALWAYS,[yu]:i.LESS,[Lc]:i.LEQUAL,[Mu]:i.EQUAL,[Dc]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function ne(O,A){if(A.type===zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===Po||A.magFilter===na||A.magFilter===Ei||A.minFilter===gn||A.minFilter===Po||A.minFilter===na||A.minFilter===Ei)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Xt[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Xt[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Xt[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Te[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Te[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===en||A.minFilter!==na&&A.minFilter!==Ei||A.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ft(O,A){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",P),U(A));let vt=A.source,ft=d.get(vt);ft===void 0&&(ft={},d.set(vt,ft));let Rt=Z(A);if(Rt!==O.__cacheKey){ft[Rt]===void 0&&(ft[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ft[Rt].usedTimes++;let Lt=ft[O.__cacheKey];Lt!==void 0&&(ft[O.__cacheKey].usedTimes--,Lt.usedTimes===0&&R(A)),O.__cacheKey=Rt,O.__webglTexture=ft[Rt].texture}return $}function it(O,A,$){return Math.floor(Math.floor(O/$)/A)}function Et(O,A,$,vt){let Rt=O.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,vt,A.data);else{Rt.sort((V,ut)=>V.start-ut.start);let Lt=0;for(let V=1;V<Rt.length;V++){let ut=Rt[Lt],rt=Rt[V],Dt=ut.start+ut.count,wt=it(rt.start,A.width,4),It=it(ut.start,A.width,4);rt.start<=Dt+1&&wt===It&&it(rt.start+rt.count-1,A.width,4)===wt?ut.count=Math.max(ut.count,rt.start+rt.count-ut.start):(++Lt,Rt[Lt]=rt)}Rt.length=Lt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let V=0,ut=Rt.length;V<ut;V++){let rt=Rt[V],Dt=Math.floor(rt.start/4),wt=Math.ceil(rt.count/4),It=Dt%A.width,Kt=Math.floor(Dt/A.width),ee=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(i.TEXTURE_2D,0,It,Kt,ee,Mt,$,vt,A.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function yt(O,A,$){let vt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=i.TEXTURE_3D);let ft=Ft(O,A),Rt=A.source;e.bindTexture(vt,O.__webglTexture,i.TEXTURE0+$);let Lt=n.get(Rt);if(Rt.version!==Lt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Mt=we.getPrimaries(we.workingColorSpace),Qt=A.colorSpace===Ti?null:we.getPrimaries(A.colorSpace),me=A.colorSpace===Ti||Mt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ht=x(A.image,!1,s.maxTextureSize);ht=te(A,ht);let Ct=r.convert(A.format,A.colorSpace),V=r.convert(A.type),ut=w(A.internalFormat,Ct,V,A.normalized,A.colorSpace,A.isVideoTexture);ne(vt,A);let rt,Dt=A.mipmaps,wt=A.isVideoTexture!==!0,It=Lt.__version===void 0||ft===!0,Kt=Rt.dataReady,ee=b(A,ht);if(A.isDepthTexture)ut=v(A.format===wi,A.type),It&&(wt?e.texStorage2D(i.TEXTURE_2D,1,ut,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Ct,V,null));else if(A.isDataTexture)if(Dt.length>0){wt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,ut,Dt[0].width,Dt[0].height);for(let Mt=0,Qt=Dt.length;Mt<Qt;Mt++)rt=Dt[Mt],wt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Ct,V,rt.data):e.texImage2D(i.TEXTURE_2D,Mt,ut,rt.width,rt.height,0,Ct,V,rt.data);A.generateMipmaps=!1}else wt?(It&&e.texStorage2D(i.TEXTURE_2D,ee,ut,ht.width,ht.height),Kt&&Et(A,ht,Ct,V)):e.texImage2D(i.TEXTURE_2D,0,ut,ht.width,ht.height,0,Ct,V,ht.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){wt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,ut,Dt[0].width,Dt[0].height,ht.depth);for(let Mt=0,Qt=Dt.length;Mt<Qt;Mt++)if(rt=Dt[Mt],A.format!==Kn)if(Ct!==null)if(wt){if(Kt)if(A.layerUpdates.size>0){let me=Wc(rt.width,rt.height,A.format,A.type);for(let zt of A.layerUpdates){let Re=rt.data.subarray(zt*me/rt.data.BYTES_PER_ELEMENT,(zt+1)*me/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,zt,rt.width,rt.height,1,Ct,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,rt.width,rt.height,ht.depth,Ct,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,ut,rt.width,rt.height,ht.depth,0,rt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,rt.width,rt.height,ht.depth,Ct,V,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,ut,rt.width,rt.height,ht.depth,0,Ct,V,rt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{wt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,ut,Dt[0].width,Dt[0].height);for(let Mt=0,Qt=Dt.length;Mt<Qt;Mt++)rt=Dt[Mt],A.format!==Kn?Ct!==null?wt?Kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Ct,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,ut,rt.width,rt.height,0,rt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Ct,V,rt.data):e.texImage2D(i.TEXTURE_2D,Mt,ut,rt.width,rt.height,0,Ct,V,rt.data)}else if(A.isDataArrayTexture)if(wt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,ut,ht.width,ht.height,ht.depth),Kt)if(A.layerUpdates.size>0){let Mt=Wc(ht.width,ht.height,A.format,A.type);for(let Qt of A.layerUpdates){let me=ht.data.subarray(Qt*Mt/ht.data.BYTES_PER_ELEMENT,(Qt+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,ht.width,ht.height,1,Ct,V,me)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,V,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ut,ht.width,ht.height,ht.depth,0,Ct,V,ht.data);else if(A.isData3DTexture)wt?(It&&e.texStorage3D(i.TEXTURE_3D,ee,ut,ht.width,ht.height,ht.depth),Kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,V,ht.data)):e.texImage3D(i.TEXTURE_3D,0,ut,ht.width,ht.height,ht.depth,0,Ct,V,ht.data);else if(A.isFramebufferTexture){if(It)if(wt)e.texStorage2D(i.TEXTURE_2D,ee,ut,ht.width,ht.height);else{let Mt=ht.width,Qt=ht.height;for(let me=0;me<ee;me++)e.texImage2D(i.TEXTURE_2D,me,ut,Mt,Qt,0,Ct,V,null),Mt>>=1,Qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ht.parentNode!==Mt){Mt.appendChild(ht),g.add(A),Mt.onpaint=Qt=>{let me=Qt.changedElements;for(let zt of g)me.includes(zt.image)&&(zt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let me=i.RGBA,zt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,me,zt,Re,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(wt&&It){let Mt=re(Dt[0]);e.texStorage2D(i.TEXTURE_2D,ee,ut,Mt.width,Mt.height)}for(let Mt=0,Qt=Dt.length;Mt<Qt;Mt++)rt=Dt[Mt],wt?Kt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct,V,rt):e.texImage2D(i.TEXTURE_2D,Mt,ut,Ct,V,rt);A.generateMipmaps=!1}else if(wt){if(It){let Mt=re(ht);e.texStorage2D(i.TEXTURE_2D,ee,ut,Mt.width,Mt.height)}Kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,V,ht)}else e.texImage2D(i.TEXTURE_2D,0,ut,Ct,V,ht);y(A)&&A.mipmapsAutoUpdate===!0&&M(vt),Lt.__version=Rt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function At(O,A,$){if(A.image.length!==6)return;let vt=Ft(O,A),ft=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+$);let Rt=n.get(ft);if(ft.version!==Rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+$);let Lt=we.getPrimaries(we.workingColorSpace),lt=A.colorSpace===Ti?null:we.getPrimaries(A.colorSpace),ht=A.colorSpace===Ti||Lt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,ut=[];for(let zt=0;zt<6;zt++)!Ct&&!V?ut[zt]=x(A.image[zt],!0,s.maxCubemapSize):ut[zt]=V?A.image[zt].image:A.image[zt],ut[zt]=te(A,ut[zt]);let rt=ut[0],Dt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),It=w(A.internalFormat,Dt,wt,A.normalized,A.colorSpace),Kt=A.isVideoTexture!==!0,ee=Rt.__version===void 0||vt===!0,Mt=ft.dataReady,Qt=b(A,rt);ne(i.TEXTURE_CUBE_MAP,A);let me;if(A.isDepthTexture){if(It=v(A.format===wi,A.type),ee)if(Kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,rt.width,rt.height,0,Dt,wt,null)}else if(Ct){Kt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,It,rt.width,rt.height);for(let zt=0;zt<6;zt++){me=ut[zt].mipmaps;for(let Re=0;Re<me.length;Re++){let Ye=me[Re];A.format!==Kn?Dt!==null?Kt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,0,0,Ye.width,Ye.height,Dt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,It,Ye.width,Ye.height,0,Ye.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,0,0,Ye.width,Ye.height,Dt,wt,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re,It,Ye.width,Ye.height,0,Dt,wt,Ye.data)}}}else{if(me=A.mipmaps,Kt&&ee){me.length>0&&Qt++;let zt=re(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,It,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(V){Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,ut[zt].width,ut[zt].height,Dt,wt,ut[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,ut[zt].width,ut[zt].height,0,Dt,wt,ut[zt].data);for(let Re=0;Re<me.length;Re++){let Sn=me[Re].image[zt].image;Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,0,0,Sn.width,Sn.height,Dt,wt,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,It,Sn.width,Sn.height,0,Dt,wt,Sn.data)}}else{Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Dt,wt,ut[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,Dt,wt,ut[zt]);for(let Re=0;Re<me.length;Re++){let Ye=me[Re];Kt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,0,0,Dt,wt,Ye.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Re+1,It,Dt,wt,Ye.image[zt])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Rt.__version=ft.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function _t(O,A,$,vt,ft,Rt){let Lt=r.convert($.format,$.colorSpace),lt=r.convert($.type),ht=w($.internalFormat,Lt,lt,$.normalized,$.colorSpace),Ct=n.get(A),V=n.get($);if(V.__renderTarget=A,!Ct.__hasExternalTextures){let ut=Math.max(1,A.width>>Rt),rt=Math.max(1,A.height>>Rt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Rt,ht,ut,rt,A.depth,0,Lt,lt,null):e.texImage2D(ft,Rt,ht,ut,rt,0,Lt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Ut(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ft,V.__webglTexture,0,Ne(A)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ft,V.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(O,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let vt=A.depthTexture,ft=vt&&vt.isDepthTexture?vt.type:null,Rt=v(A.stencilBuffer,ft),Lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ut(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(A),Rt,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(A),Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,O)}else{let vt=A.textures;for(let ft=0;ft<vt.length;ft++){let Rt=vt[ft],Lt=r.convert(Rt.format,Rt.colorSpace),lt=r.convert(Rt.type),ht=w(Rt.internalFormat,Lt,lt,Rt.normalized,Rt.colorSpace);Ut(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(A),ht,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(A),ht,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ht,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(O,A,$){let vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(A.depthTexture);ft.__renderTarget=A;let Rt=vt?A.depthTexture.image[0]:A.depthTexture.image;(!ft.__webglTexture||Rt.width!==A.width||Rt.height!==A.height)&&(Rt.width=A.width,Rt.height=A.height,A.depthTexture.needsUpdate=!0),vt?dt(A.depthTexture,0):mt(A.depthTexture,0);let Lt=ft.__webglTexture,lt=Ne(A),ht=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ct=A.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===vi)Ut(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ht,Lt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ht,Lt,0);else if(A.depthTexture.format===wi)Ut(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ht,Lt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ht,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(O){let A=n.get(O),$=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let vt=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){let ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",ft)};vt.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=vt}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let vt=0;vt<6;vt++)Ht(A.__webglFramebuffer[vt],O,vt);else O.texture.mipmaps.length>0?Ht(A.__webglFramebuffer[0],O,0):Ht(A.__webglFramebuffer,O,0);else if($){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=i.createRenderbuffer(),Gt(A.__webglDepthbuffer[vt],O,!1);else{let ft=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=A.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Rt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Gt(A.__webglDepthbuffer,O,!1);else{let ft=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(O,A,$){let vt=n.get(O);A!==void 0&&_t(vt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&pe(O)}function oe(O){let A=O.texture,$=n.get(O),vt=n.get(A);O.addEventListener("dispose",N),U(O);let ft=O.textures,Rt=O.isWebGLCubeRenderTarget===!0,Lt=ft.length>1;if(Lt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=A.version,a.memory.textures++),Rt){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let ht=0;ht<A.mipmaps.length;ht++)$.__webglFramebuffer[lt][ht]=i.createFramebuffer()}else $.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)$.__webglFramebuffer[lt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let lt=0,ht=ft.length;lt<ht;lt++){let Ct=n.get(ft[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&Ut(O)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let lt=0;lt<ft.length;lt++){let ht=ft[lt];$.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[lt]);let Ct=r.convert(ht.format,ht.colorSpace),V=r.convert(ht.type),ut=w(ht.internalFormat,Ct,V,ht.normalized,ht.colorSpace,O.isXRRenderTarget===!0),rt=Ne(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ut,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,$.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt($.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)_t($.__webglFramebuffer[lt][ht],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else _t($.__webglFramebuffer[lt],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let lt=0,ht=ft.length;lt<ht;lt++){let Ct=ft[lt],V=n.get(Ct),ut=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ut=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,V.__webglTexture),ne(ut,Ct),_t($.__webglFramebuffer,O,Ct,i.COLOR_ATTACHMENT0+lt,ut,0),y(Ct)&&M(ut)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(lt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,vt.__webglTexture),ne(lt,A),A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)_t($.__webglFramebuffer[ht],O,A,i.COLOR_ATTACHMENT0,lt,ht);else _t($.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,lt,0);y(A)?M(lt):A.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&pe(O)}function Y(O){let A=O.textures;for(let $=0,vt=A.length;$<vt;$++){let ft=A[$];if(y(ft)&&ft.mipmapsAutoUpdate===!0){let Rt=E(O),Lt=n.get(ft).__webglTexture;e.bindTexture(Rt,Lt),M(Rt),e.unbindTexture()}}}let Ie=[];function ve(O){if(O.samples>0){if(Ut(O)===!1){let A=O.textures,$=O.width,vt=O.height,ft=i.COLOR_BUFFER_BIT,Rt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(O),lt=A.length>1;if(lt)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let V=n.get(A[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,$,vt,0,0,$,vt,ft,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Ie.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let V=n.get(A[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ne(O){return Math.min(s.maxSamples,O.samples)}function Ut(O){let A=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(O){let A=a.render.frame;h.get(O)!==A&&(h.set(O,A),O.update())}function te(O,A){let $=O.colorSpace,vt=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==wr&&$!==Ti&&(we.getTransfer($)===Le?(vt!==Kn||ft!==xn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",$)),A}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=et,this.setTexture2D=mt,this.setTexture2DArray=ot,this.setTexture3D=Ot,this.setTextureCube=dt,this.rebindTextures=_e,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ut,this.dispose=I}function K_(i,t){function e(n,s=Ti){let r,a=we.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===Kn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Go||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo||n===Yo||n===Zo||n===oa||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===la||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:$_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,m=null,d=null,p=null,_=typeof XRWebGLBinding<"u",u=new Qc,f={},x=e.getContextAttributes(),y=null,M=null,E=[],w=[],v=new bt,b=null,U=null,T=new fn;T.viewport=new He;let P=new fn;P.viewport=new He;let N=[T,P],F=new Ao,S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Ws,E[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Ws,E[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=E[Z];return mt===void 0&&(mt=new Ws,E[Z]=mt),mt.getHandSpace()};function L(Z){let mt=w.indexOf(Z.inputSource);if(mt===-1)return;let ot=E[mt];ot!==void 0&&(ot.update(Z.inputSource,Z.frame,c||a),ot.dispatchEvent({type:Z.type,data:Z.inputSource}))}function R(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<E.length;Z++){let mt=w[Z];mt!==null&&(w[Z]=null,E[Z].disconnect(mt))}S=null,I=null,u.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(y),d=null,m=null,g=null,s=null,M=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",R),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Ot=null,dt=null;x.depth&&(dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?wi:vi,Ot=x.stencil?ps:qn);let Xt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(Xt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new An(m.textureWidth,m.textureHeight,{format:Kn,type:xn,depthTexture:new Mi(m.textureWidth,m.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function B(Z){for(let mt=0;mt<Z.removed.length;mt++){let ot=Z.removed[mt],Ot=w.indexOf(ot);Ot>=0&&(w[Ot]=null,E[Ot].disconnect(ot))}for(let mt=0;mt<Z.added.length;mt++){let ot=Z.added[mt],Ot=w.indexOf(ot);if(Ot===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=w.length){w.push(ot),Ot=Xt;break}else if(w[Xt]===null){w[Xt]=ot,Ot=Xt;break}if(Ot===-1)break}let dt=E[Ot];dt&&dt.connect(ot)}}function z(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,ot=Z.far;u.texture!==null&&(u.depthNear>0&&(mt=u.depthNear),u.depthFar>0&&(ot=u.depthFar)),F.near=P.near=T.near=mt,F.far=P.far=T.far=ot,(S!==F.near||I!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),S=F.near,I=F.far),F.layers.mask=Z.layers.mask|6,T.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Ot=Z.parent,dt=F.cameras;z(F,Ot);for(let Xt=0;Xt<dt.length;Xt++)z(dt[Xt],Ot);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,F,Ot)};function G(Z,mt,ot){ot===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(ot.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(F)},this.getCameraTexture=function(Z){return f[Z]};let q=null;function et(Z,mt){if(h=mt.getViewerPose(c||a),p=mt,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ot=!1;ot.length!==F.cameras.length&&(F.cameras.length=0,Ot=!0);for(let Vt=0;Vt<ot.length;Vt++){let ne=ot[Vt],Ft=null;if(d!==null)Ft=d.getViewport(ne);else{let Et=g.getViewSubImage(m,ne);Ft=Et.viewport,Vt===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let it=N[Vt];it===void 0&&(it=new fn,it.layers.enable(Vt),it.viewport=new He,N[Vt]=it),it.matrix.fromArray(ne.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ne.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Vt===0&&(F.matrix.copy(it.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ot===!0&&F.cameras.push(it)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let Vt=g.getDepthInformation(ot[0]);Vt&&Vt.isValid&&Vt.texture&&u.init(Vt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),g=n.getBinding();for(let Vt=0;Vt<ot.length;Vt++){let ne=ot[Vt].camera;if(ne){let Ft=f[ne];Ft||(Ft=new Fr,f[ne]=Ft);let it=g.getCameraImage(ne);Ft.sourceTexture=it}}}}for(let ot=0;ot<E.length;ot++){let Ot=w[ot],dt=E[ot];Ot!==null&&dt!==void 0&&dt.update(Ot,mt,c||a)}q&&q(Z,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let gt=new of;gt.setAnimationLoop(et),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},Q_=new Ue,_f=new ue;_f.set(-1,0,0,0,1,0,0,0,1);function tv(i,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,Gc(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,x,y,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),g(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),m(u,f),f.isMeshPhysicalMaterial&&d(u,f,M)):f.isMeshMatcapMaterial?(r(u,f),p(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),_(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,x,y):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===ln&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===ln&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let x=t.get(f),y=x.envMap,M=x.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(_f),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,x,y){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*x,u.scale.value=y*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function g(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function m(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function d(u,f,x){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function p(u,f){f.matcap&&(u.matcap.value=f.matcap)}function _(u,f){let x=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={};function a(x,y){let M=y.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",u));let E=y.program;n.updateUBOMapping(x,E);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let y=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,v=M.length;w<v;w++){let b=M[w];if(Array.isArray(b))for(let U=0,T=b.length;U<T;U++)h(b[U],w,U,E);else h(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,M,E){if(m(x,y,M,E)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let U=0;U<v.length;U++){let T=v[U],P=_(T,!0);g(T,x.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function g(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function m(x,y,M,E){let w=x.value,v=y+"_"+M;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let b=E[v],U=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(U=!0);return U}return d(w,E,v)}function d(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let E=y[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function p(x){let y=x.uniforms,M=0,E=16;for(let v=0,b=y.length;v<b;v++){let U=Array.isArray(y[v])?y[v]:[y[v]];for(let T=0,P=U.length;T<P;T++){let N=U[T],F=Array.isArray(N.value)?N.value:[N.value],S=Array.isArray(y[v])||Array.isArray(N.value),I=M;for(let R=0,B=F.length;R<B;R++){let z=F[R],G=_(z,S),q=M%E,et=q%G.boundary,gt=q+et;M+=et,gt!==0&&E-gt<G.storage&&(M+=E-gt),R===0&&(I=M),M+=G.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((M-I)/Float32Array.BYTES_PER_ELEMENT),N.__offset=I}}let w=M%E;return w>0&&(M+=E-w),x.__size=M,x.__cache={},this}function _(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(x){let y=x.target;y.removeEventListener("dispose",u),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function iv(){return ri===null&&(ri=new Lr(nv,16,16,Yi,Jn),ri.name="DFG_LUT",ri.minFilter=gn,ri.magFilter=gn,ri.wrapS=Un,ri.wrapT=Un,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var _l=class{constructor(t={}){let{canvas:e=wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,u=new Set([Bo,Oo,Fo]),f=new Set([xn,qn,tr,ps,Do,No]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,w=null,v=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,N=null,F=null,S=null,I=null;this._outputColorSpace=on;let L=0,R=0,B=null,z=-1,G=null,q=new He,et=new He,gt=null,Z=new jt(0),mt=0,ot=e.width,Ot=e.height,dt=1,Xt=null,Te=null,Vt=new He(0,0,ot,Ot),ne=new He(0,0,ot,Ot),Ft=!1,it=new Bi,Et=new ro,yt=!1,At=!1,_t=new Ue,Gt=new H,Ht=new He,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function oe(){return B===null?dt:1}let Y=n;function Ie(C,X){return e.getContext(C,X)}let ve,Ne,Ut,ke,te,re,O,A,$,vt,ft,Rt,Lt,lt,ht,Ct,V,ut,rt,Dt,wt,It,Kt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",zt,!1),Y===null){let X="webgl2";if(Y=Ie(X,C),Y===null)throw Ie(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(C){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ae("WebGLRenderer: "+C.message),C}function ee(){ve=new pg(Y),ve.init(),wt=new K_(Y,ve),Ne=new ig(Y,ve,t,wt),Ut=new q_(Y,ve),Ne.reversedDepthBuffer&&m&&Ut.buffers.depth.setReversed(!0),F=Y.createFramebuffer(),S=Y.createFramebuffer(),I=Y.createFramebuffer(),ke=new _g(Y),te=new N_,re=new J_(Y,ve,Ut,te,Ne,wt,ke),O=new dg(T),A=new xp(Y),It=new eg(Y,A),$=new mg(Y,A,ke,It),vt=new xg(Y,$,A,It,ke),ut=new vg(Y,Ne,re),ht=new sg(te),ft=new D_(T,O,ve,Ne,It,ht),Rt=new tv(T,te),Lt=new F_,lt=new V_(ve),V=new tg(T,O,Ut,vt,p,l),Ct=new Z_(T,vt,Ne),Kt=new ev(Y,ke,Ne,Ut),rt=new ng(Y,ve,ke),Dt=new gg(Y,ve,ke),ke.programs=ft.programs,T.capabilities=Ne,T.extensions=ve,T.properties=te,T.renderLists=Lt,T.shadowMap=Ct,T.state=Ut,T.info=ke}_!==xn&&(U=new Mg(_,e.width,e.height,o,s,r));let Mt=new th(T,Y);this.xr=Mt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(C){C!==void 0&&(dt=C,this.setSize(ot,Ot,!1))},this.getSize=function(C){return C.set(ot,Ot)},this.setSize=function(C,X,nt=!0){if(Mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=C,Ot=X,e.width=Math.floor(C*dt),e.height=Math.floor(X*dt),nt===!0&&(e.style.width=C+"px",e.style.height=X+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(ot*dt,Ot*dt).floor()},this.setDrawingBufferSize=function(C,X,nt){ot=C,Ot=X,dt=nt,e.width=Math.floor(C*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(_===xn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,X,nt,j){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,X,nt,j),Ut.viewport(q.copy(Vt).multiplyScalar(oe()).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,X,nt,j){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,X,nt,j),Ut.scissor(et.copy(ne).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(C){Ut.setScissorTest(Ft=C)},this.setOpaqueSort=function(C){Xt=C},this.setTransparentSort=function(C){Te=C},this.getClearColor=function(C){return C.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,nt=!0){let j=0;if(C){let tt=!1;if(B!==null){let Pt=B.texture.format;tt=u.has(Pt)}if(tt){let Pt=B.texture.type,Wt=f.has(Pt),Nt=V.getClearColor(),Bt=V.getClearAlpha(),Zt=Nt.r,le=Nt.g,D=Nt.b;Wt?(x[0]=Zt,x[1]=le,x[2]=D,x[3]=Bt,Y.clearBufferuiv(Y.COLOR,0,x)):(y[0]=Zt,y[1]=le,y[2]=D,y[3]=Bt,Y.clearBufferiv(Y.COLOR,0,y))}else j|=Y.COLOR_BUFFER_BIT}X&&(j|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Y.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),V.dispose(),Lt.dispose(),lt.dispose(),re.dispose(),te.dispose(),O.dispose(),vt.dispose(),$.dispose(),It.dispose(),Kt.dispose(),ft.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",_s),Mt.removeEventListener("sessionend",_a),oi.stop()};function Qt(C){C.preventDefault(),Fc("WebGLRenderer: Context Lost."),P=!0}function me(){Fc("WebGLRenderer: Context Restored."),P=!1;let C=ke.autoReset,X=Ct.enabled,nt=Ct.autoUpdate,j=Ct.needsUpdate,tt=Ct.type;ee(),ke.autoReset=C,Ct.enabled=X,Ct.autoUpdate=nt,Ct.needsUpdate=j,Ct.type=tt}function zt(C){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Re(C){let X=C.target;X.removeEventListener("dispose",Re),Ye(X)}function Ye(C){Sn(C),te.remove(C)}function Sn(C){let X=te.get(C).programs;X!==void 0&&(X.forEach(function(nt){ft.releaseProgram(nt)}),C.isShaderMaterial&&ft.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,nt,j,tt,Pt){X===null&&(X=pe);let Wt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Nt=ya(C,X,nt,j,tt);Ut.setMaterial(j,Wt);let Bt=nt.index,Zt=1;if(j.wireframe===!0){if(Bt=$.getWireframeAttribute(nt),Bt===void 0)return;Zt=2}let le=nt.drawRange,D=nt.attributes.position,k=le.start*Zt,W=(le.start+le.count)*Zt;Pt!==null&&(k=Math.max(k,Pt.start*Zt),W=Math.min(W,(Pt.start+Pt.count)*Zt)),Bt!==null?(k=Math.max(k,0),W=Math.min(W,Bt.count)):D!=null&&(k=Math.max(k,0),W=Math.min(W,D.count));let J=W-k;if(J<0||J===1/0)return;It.setup(tt,j,Nt,nt,Bt);let K,Q=rt;if(Bt!==null&&(K=A.get(Bt),Q=Dt,Q.setIndex(K)),tt.isMesh)j.wireframe===!0?(Ut.setLineWidth(j.wireframeLinewidth*oe()),Q.setMode(Y.LINES)):Q.setMode(Y.TRIANGLES);else if(tt.isLine){let xt=j.linewidth;xt===void 0&&(xt=1),Ut.setLineWidth(xt*oe()),tt.isLineSegments?Q.setMode(Y.LINES):tt.isLineLoop?Q.setMode(Y.LINE_LOOP):Q.setMode(Y.LINE_STRIP)}else tt.isPoints?Q.setMode(Y.POINTS):tt.isSprite&&Q.setMode(Y.TRIANGLES);if(tt.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Q.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let xt=tt._multiDrawStarts,at=tt._multiDrawCounts,st=tt._multiDrawCount,pt=Bt?A.get(Bt).bytesPerElement:1,Jt=te.get(j).currentProgram.getUniforms();for(let St=0;St<st;St++)Jt.setValue(Y,"_gl_DrawID",St),Q.render(xt[St]/pt,at[St])}else if(tt.isInstancedMesh)Q.renderInstances(k,J,tt.count);else if(nt.isInstancedBufferGeometry){let xt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,at=Math.min(nt.instanceCount,xt);Q.renderInstances(k,J,at)}else Q.render(k,J)};function ma(C,X,nt,j){N!==null&&C.isNodeMaterial&&N.setObject(j,C),yt===!0&&ht.setState(C,nt,!1),C.transparent===!0&&C.side===ge&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Ci(C,X,j),C.side=Xi,C.needsUpdate=!0,Ci(C,X,j),C.side=ge):Ci(C,X,j)}this.compile=function(C,X,nt=null){nt===null&&(nt=C),N!==null&&N.renderStart(C,X,nt),w=lt.get(nt),w.init(X),b.push(w),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),C!==nt&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(X.layers)&&(w.pushLight(tt),tt.castShadow&&w.pushShadow(tt))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),At=this.localClippingEnabled,yt=ht.init(this.clippingPlanes,At),yt===!0&&ht.setGlobalState(this.clippingPlanes,X),N!==null&&Ct.render(w.state.shadowsArray,nt,X);let j=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let Wt=0;Wt<Pt.length;Wt++){let Nt=Pt[Wt];ma(Nt,nt,X,tt),j.add(Nt)}else ma(Pt,nt,X,tt),j.add(Pt)}),w=b.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(C,X,nt=null){let j=this.compile(C,X,nt);return new Promise(tt=>{function Pt(){if(j.forEach(function(Wt){let Bt=te.get(Wt).currentProgram;(Bt===void 0||Bt.isReady())&&j.delete(Wt)}),j.size===0){tt(C);return}setTimeout(Pt,10)}ve.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let rn=null;function ga(C){rn&&rn(C)}function _s(){oi.stop()}function _a(){oi.start()}let oi=new of;oi.setAnimationLoop(ga),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(C){rn=C,Mt.setAnimationLoop(C),C===null?oi.stop():oi.start()},Mt.addEventListener("sessionstart",_s),Mt.addEventListener("sessionend",_a),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(C,X);let nt=Mt.enabled===!0&&Mt.isPresenting===!0,j=U!==null&&(B===null||nt)&&U.begin(T,B);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,X,B),w=lt.get(C,b.length),w.init(X),w.state.textureUnits=re.getTextureUnits(),b.push(w),_t.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Et.setFromArrayCamera(X):it.setFromProjectionMatrix(_t,Fn,X.reversedDepth),At=this.localClippingEnabled,yt=ht.init(this.clippingPlanes,At),E=Lt.get(C,v.length),E.init(),v.push(E),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=T.xr.getDepthSensingMesh();Wt!==null&&Ki(Wt,X,-1/0,T.sortObjects)}Ki(C,X,0,T.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(Xt,Te),_e=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,_e&&V.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ht.beginShadows();let tt=w.state.shadowsArray;if(Ct.render(tt,C,X),yt===!0&&ht.endShadows(),(j&&U.hasRenderPass())===!1){let Wt=E.opaque,Nt=E.transmissive;if(w.setupLights(),X.isArrayCamera){let Bt=X.cameras;if(Nt.length>0)for(let Zt=0,le=Bt.length;Zt<le;Zt++){let D=Bt[Zt];va(Wt,Nt,C,D)}_e&&V.render(C);for(let Zt=0,le=Bt.length;Zt<le;Zt++){let D=Bt[Zt];li(E,C,D,D.viewport)}}else Nt.length>0&&va(Wt,Nt,C,X),_e&&V.render(C),li(E,C,X)}B!==null&&R===0&&(re.updateMultisampleRenderTarget(B),re.updateRenderTargetMipmap(B)),j&&U.end(T),C.isScene===!0&&C.onAfterRender(T,C,X),It.resetDefaultState(),z=-1,G=null,b.pop(),b.length>0?(w=b[b.length-1],re.setTextureUnits(w.state.textureUnits),yt===!0&&ht.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function Ki(C,X,nt,j){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Wt=X.isArrayCamera?Et:it;if(!C.frustumCulled||C.intersectsFrustum(Wt)){j&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);let Nt=vt.update(C),Bt=C.material;Bt.visible&&E.push(C,Nt,Bt,nt,Ht.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Wt=X.isArrayCamera?Et:it;if(!C.frustumCulled||C.intersectsFrustum(Wt)){let Nt=vt.update(C),Bt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ht.copy(Nt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(Bt)){let Zt=Nt.groups;for(let le=0,D=Zt.length;le<D;le++){let k=Zt[le],W=Bt[k.materialIndex];W&&W.visible&&E.push(C,Nt,W,nt,Ht.z,k,X)}}else Bt.visible&&E.push(C,Nt,Bt,nt,Ht.z,null,X)}}}let Pt=C.children;for(let Wt=0,Nt=Pt.length;Wt<Nt;Wt++)Ki(Pt[Wt],X,nt,j)}function li(C,X,nt,j){let{opaque:tt,transmissive:Pt,transparent:Wt}=C;w.setupLightsView(nt),yt===!0&&ht.setGlobalState(T.clippingPlanes,nt),j&&Ut.viewport(q.copy(j)),tt.length>0&&$i(tt,X,nt),Pt.length>0&&$i(Pt,X,nt),Wt.length>0&&$i(Wt,X,nt),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function va(C,X,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let k=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new An(1,1,{generateMipmaps:!0,type:k?Jn:xn,minFilter:Ei,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Pt=w.state.transmissionRenderTarget[j.id],Wt=j.viewport||q;Pt.setSize(Wt.z*T.transmissionResolutionScale,Wt.w*T.transmissionResolutionScale);let Nt=T.getRenderTarget(),Bt=T.getActiveCubeFace(),Zt=T.getActiveMipmapLevel();T.setRenderTarget(Pt),T.getClearColor(Z),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),_e&&V.render(nt);let le=T.toneMapping;T.toneMapping=si;let D=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),yt===!0&&ht.setGlobalState(T.clippingPlanes,j),$i(C,nt,j),re.updateMultisampleRenderTarget(Pt),re.updateRenderTargetMipmap(Pt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let k=!1;for(let W=0,J=X.length;W<J;W++){let K=X[W],{object:Q,geometry:xt,material:at,group:st}=K;if(at.side===ge&&Q.layers.test(j.layers)){let pt=at.side;at.side=ln,at.needsUpdate=!0,Ri(Q,nt,j,xt,at,st),at.side=pt,at.needsUpdate=!0,k=!0}}k===!0&&(re.updateMultisampleRenderTarget(Pt),re.updateRenderTargetMipmap(Pt))}T.setRenderTarget(Nt,Bt,Zt),T.setClearColor(Z,mt),D!==void 0&&(j.viewport=D),T.toneMapping=le}function $i(C,X,nt){let j=X.isScene===!0?X.overrideMaterial:null;for(let tt=0,Pt=C.length;tt<Pt;tt++){let Wt=C[tt],{object:Nt,geometry:Bt,group:Zt}=Wt,le=Wt.material;le.allowOverride===!0&&j!==null&&(le=j),Nt.layers.test(nt.layers)&&Ri(Nt,X,nt,Bt,le,Zt)}}function Ri(C,X,nt,j,tt,Pt){N!==null&&tt.isNodeMaterial&&N.setObject(C,tt),C.onBeforeRender(T,X,nt,j,tt,Pt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(T,X,nt,j,C,Pt),tt.transparent===!0&&tt.side===ge&&tt.forceSinglePass===!1?(tt.side=ln,tt.needsUpdate=!0,T.renderBufferDirect(nt,X,j,tt,C,Pt),tt.side=Xi,tt.needsUpdate=!0,T.renderBufferDirect(nt,X,j,tt,C,Pt),tt.side=ge):T.renderBufferDirect(nt,X,j,tt,C,Pt),C.onAfterRender(T,X,nt,j,tt,Pt)}function vs(C){let X=0;for(let nt of C)nt.texture!==null&&X++;return X}function Ci(C,X,nt){X.isScene!==!0&&(X=pe);let j=te.get(C),tt=w.state.lights,Pt=w.state.shadowsArray,Wt=tt.state.version,Nt=ft.getParameters(C,tt.state,Pt,X,nt,w.state.lightProbeGridArray),Bt=ft.getProgramCacheKey(Nt),Zt=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=O.get(C.envMap||j.environment,le),j.envMapRotation=j.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",Re),Zt=new Map,j.programs=Zt,j.programVariants=new Map);let D=Zt.get(Bt);if(D!==void 0){if(j.currentProgram===D&&j.lightsStateVersion===Wt)return Ii(C,Nt),D}else Nt.uniforms=ft.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,nt,Nt),C.onBeforeCompile(Nt,T),D=ft.acquireProgram(Nt,Bt),Zt.set(Bt,D),j.uniforms=Nt.uniforms;let k=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(k.clippingPlanes=ht.uniform),Ii(C,Nt),j.needsLights=ji(C),j.lightsStateVersion=Wt,j.needsLights&&(k.ambientLightColor.value=tt.state.ambient,k.lightProbe.value=tt.state.probe,k.sunLights.value=tt.state.sun,k.sunLightShadows.value=tt.state.sunShadow,k.directionalLights.value=tt.state.directional,k.directionalLightShadows.value=tt.state.directionalShadow,k.spotLights.value=tt.state.spot,k.spotLightShadows.value=tt.state.spotShadow,k.rectAreaLights.value=tt.state.rectArea,k.ltc_1.value=tt.state.rectAreaLTC1,k.ltc_2.value=tt.state.rectAreaLTC2,k.pointLights.value=tt.state.point,k.pointLightShadows.value=tt.state.pointShadow,k.hemisphereLights.value=tt.state.hemi,k.sunShadowMatrix.value=tt.state.sunShadowMatrix,k.sunShadowCascade.value=tt.state.sunShadowCascade,k.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,k.spotLightMatrix.value=tt.state.spotLightMatrix,k.spotLightMap.value=tt.state.spotLightMap,k.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=vs(w.state.lightProbeGridArray),j.currentProgram=D,j.uniformsList=null,D}function xa(C,X,nt,j,tt){let Pt=te.get(C),Wt=Pt.currentProgram.id+","+j+","+tt,Nt=Pt.programVariants.get(Wt);return Nt===void 0?(Nt=Ci(C,X,nt),Pt.programVariants.set(Wt,Nt)):(Pt.currentProgram=Nt,Pt.uniformsList=null,Pt.outputColorSpace=j,Pt.toneMapping=tt),Nt}function ci(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=er.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Ii(C,X){let nt=te.get(C);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function ya(C,X,nt,j,tt){X.isScene!==!0&&(X=pe),re.resetTextureUnits();let Pt=X.fog,Wt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Nt=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:we.workingColorSpace,Bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Zt=O.get(j.envMap||Wt,Bt),le=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,D=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),k=!!nt.morphAttributes.position,W=!!nt.morphAttributes.normal,J=!!nt.morphAttributes.color,K=si;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(K=T.toneMapping);let Q=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,xt=Q!==void 0?Q.length:0,at=te.get(j),st=w.state.lights;if(yt===!0&&(At===!0||C!==G)){let Ae=C===G&&j.id===z;ht.setState(j,C,Ae)}let pt=!1,Jt=!1;j.version===at.__version?at.needsLights&&at.lightsStateVersion!==st.state.version||tt.isBatchedMesh&&at.batching===!1||!tt.isBatchedMesh&&at.batching===!0||tt.isBatchedMesh&&at.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&at.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&at.instancing===!1||!tt.isInstancedMesh&&at.instancing===!0||tt.isSkinnedMesh&&at.skinning===!1||!tt.isSkinnedMesh&&at.skinning===!0||tt.isInstancedMesh&&at.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&at.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&at.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&at.instancingMorph===!1&&tt.morphTexture!==null||at.envMap!==Zt||j.fog===!0&&at.fog!==Pt||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==ht.numPlanes||at.numIntersection!==ht.numIntersection)||at.vertexAlphas!==le||at.vertexTangents!==D||at.morphTargets!==k||at.morphNormals!==W||at.morphColors!==J||at.morphTargetsCount!==xt||at.numLightProbeGrids!==vs(w.state.lightProbeGridArray)?pt=!0:(at.outputColorSpace!==Nt||at.toneMapping!==K)&&(Jt=!0):(pt=!0,at.__version=j.version);let St=at.currentProgram;(pt===!0||Jt===!0)&&(St=Jt===!0?xa(j,X,tt,Nt,K):Ci(j,X,tt),N&&j.isNodeMaterial&&N.onUpdateProgram(j,St,at));let Tt=!1,fe=!1,xe=!1,qt=St.getUniforms(),he=at.uniforms;if(Ut.useProgram(St.program)&&(Tt=!0,fe=!0,xe=!0),j.id!==z&&(z=j.id,fe=!0),Tt||G!==C){Ut.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),qt.setValue(Y,"projectionMatrix",C.projectionMatrix),qt.setValue(Y,"viewMatrix",C.matrixWorldInverse);let Pe=qt.map.cameraPosition;Pe!==void 0&&Pe.setValue(Y,Gt.setFromMatrixPosition(C.matrixWorld)),Ne.logarithmicDepthBuffer&&qt.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qt.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,fe=!0,xe=!0)}if(at.needsLights&&(st.state.sunShadowMap.length>0&&qt.setValue(Y,"sunShadowMap",st.state.sunShadowMap,re),st.state.directionalShadowMap.length>0&&qt.setValue(Y,"directionalShadowMap",st.state.directionalShadowMap,re),st.state.spotShadowMap.length>0&&qt.setValue(Y,"spotShadowMap",st.state.spotShadowMap,re),st.state.pointShadowMap.length>0&&qt.setValue(Y,"pointShadowMap",st.state.pointShadowMap,re)),tt.isSkinnedMesh){qt.setOptional(Y,tt,"bindMatrix"),qt.setOptional(Y,tt,"bindMatrixInverse");let Ae=tt.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),qt.setValue(Y,"boneTexture",Ae.boneTexture,re))}tt.isBatchedMesh&&(qt.setOptional(Y,tt,"batchingTexture"),qt.setValue(Y,"batchingTexture",tt._matricesTexture,re),qt.setOptional(Y,tt,"batchingIdTexture"),qt.setValue(Y,"batchingIdTexture",tt._indirectTexture,re),qt.setOptional(Y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&qt.setValue(Y,"batchingColorTexture",tt._colorsTexture,re));let Ge=nt.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&ut.update(tt,nt,St),(fe||at.receiveShadow!==tt.receiveShadow)&&(at.receiveShadow=tt.receiveShadow,qt.setValue(Y,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(he.envMapIntensity.value=X.environmentIntensity),he.dfgLUT!==void 0&&(he.dfgLUT.value=iv()),fe){if(qt.setValue(Y,"toneMappingExposure",T.toneMappingExposure),at.needsLights&&cr(he,xe),Pt&&j.fog===!0&&Rt.refreshFogUniforms(he,Pt),Rt.refreshMaterialUniforms(he,j,dt,Ot,w.state.transmissionRenderTarget[C.id]),at.needsLights&&at.numLightProbeGrids>0){let Ae=M,Pe=0;for(let Xe of w.state.lightProbeGridArray)Xe.texture!==null&&(Ae.textures[Pe]=Xe.texture,Ae.min[Pe]=Xe.boundingBox.min,Ae.max[Pe]=Xe.boundingBox.max,Ae.resolution[Pe]=Xe.resolution,Pe++);for(let Xe in Ae)Ae[Xe].length=Pe;he.probesSH.value=Ae.textures,he.probesMin.value=Ae.min,he.probesMax.value=Ae.max,he.probesResolution.value=Ae.resolution}er.upload(Y,ci(at),he,re)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(er.upload(Y,ci(at),he,re),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qt.setValue(Y,"center",tt.center),qt.setValue(Y,"modelViewMatrix",tt.modelViewMatrix),qt.setValue(Y,"normalMatrix",tt.normalMatrix),qt.setValue(Y,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let Ae=j.uniformsGroups;for(let Pe=0,Xe=Ae.length;Pe<Xe;Pe++){let an=Ae[Pe];Kt.update(an,St),Kt.bind(an,St)}}return St}function cr(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function ji(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,X,nt){let j=te.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),te.get(C.texture).__webglTexture=X,te.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let nt=te.get(C);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,nt=0){B=C,L=X,R=nt;let j=null,tt=!1,Pt=!1;if(C){let Nt=te.get(C);if(Nt.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(Y.FRAMEBUFFER,Nt.__webglFramebuffer),q.copy(C.viewport),et.copy(C.scissor),gt=C.scissorTest,Ut.viewport(q),Ut.scissor(et),Ut.setScissorTest(gt),z=-1;return}else if(Nt.__webglFramebuffer===void 0)re.setupRenderTarget(C);else if(Nt.__hasExternalTextures)re.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(Nt.__boundDepthTexture!==le){if(le!==null&&te.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(C)}}let Bt=C.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Pt=!0);let Zt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[X])?j=Zt[X][nt]:j=Zt[X],tt=!0):C.samples>0&&re.useMultisampledRTT(C)===!1?j=te.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[nt]:j=Zt,q.copy(C.viewport),et.copy(C.scissor),gt=C.scissorTest}else q.copy(Vt).multiplyScalar(dt).floor(),et.copy(ne).multiplyScalar(dt).floor(),gt=Ft;if(nt!==0&&(j=F),Ut.bindFramebuffer(Y.FRAMEBUFFER,j)&&Ut.drawBuffers(C,j),Ut.viewport(q),Ut.scissor(et),Ut.setScissorTest(gt),tt){let Nt=te.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Nt.__webglTexture,nt)}else if(Pt){let Nt=X;for(let Bt=0;Bt<C.textures.length;Bt++){let Zt=te.get(C.textures[Bt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Bt,Zt.__webglTexture,nt,Nt)}}else if(C!==null&&nt!==0){let Nt=te.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Nt.__webglTexture,nt)}z=-1};function hr(C){let X=te.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=Ne.textureFormatReadable(C.format),X.__typeReadable=Ne.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,nt,j,tt,Pt,Wt,Nt=0){if(!(C&&C.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){Ut.bindFramebuffer(Y.FRAMEBUFFER,Bt);try{let Zt=C.textures[Nt],le=Zt.format,D=Zt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Nt);let k=hr(Zt);if(k.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(k.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-j&&nt>=0&&nt<=C.height-tt&&Y.readPixels(X,nt,j,tt,wt.convert(le),wt.convert(D),Pt)}finally{let Zt=B!==null?te.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(Y.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,X,nt,j,tt,Pt,Wt,Nt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=C.width-j&&nt>=0&&nt<=C.height-tt){Ut.bindFramebuffer(Y.FRAMEBUFFER,Bt);let Zt=C.textures[Nt],le=Zt.format,D=Zt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Nt);let k=hr(Zt);if(k.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(k.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,W),Y.bufferData(Y.PIXEL_PACK_BUFFER,Pt.byteLength,Y.STREAM_READ),Y.readPixels(X,nt,j,tt,wt.convert(le),wt.convert(D),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let J=B!==null?te.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(Y.FRAMEBUFFER,J);let K=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Au(Y,K,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,W),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Pt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(W),Y.deleteSync(K),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(C.image.width*j),Pt=Math.floor(C.image.height*j),Wt=X!==null?X.x:0,Nt=X!==null?X.y:0;re.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,nt,0,0,Wt,Nt,tt,Pt),Ut.unbindTexture()},this.copyTextureToTexture=function(C,X,nt=null,j=null,tt=0,Pt=0){let Wt,Nt,Bt,Zt,le,D,k,W,J,K=C.isCompressedTexture?C.mipmaps[Pt]:C.image;if(nt!==null)Wt=nt.max.x-nt.min.x,Nt=nt.max.y-nt.min.y,Bt=nt.isBox3?nt.max.z-nt.min.z:1,Zt=nt.min.x,le=nt.min.y,D=nt.isBox3?nt.min.z:0;else{let qt=Math.pow(2,-tt);Wt=Math.floor(K.width*qt),Nt=Math.floor(K.height*qt),C.isDataArrayTexture?Bt=K.depth:C.isData3DTexture?Bt=Math.floor(K.depth*qt):Bt=1,Zt=0,le=0,D=0}j!==null?(k=j.x,W=j.y,J=j.z):(k=0,W=0,J=0);let Q=wt.convert(X.format),xt=wt.convert(X.type),at;X.isData3DTexture?(re.setTexture3D(X,0),at=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(re.setTexture2DArray(X,0),at=Y.TEXTURE_2D_ARRAY):(re.setTexture2D(X,0),at=Y.TEXTURE_2D),Ut.activeTexture(Y.TEXTURE0),Ut.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Ut.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ut.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let st=Ut.getParameter(Y.UNPACK_ROW_LENGTH),pt=Ut.getParameter(Y.UNPACK_IMAGE_HEIGHT),Jt=Ut.getParameter(Y.UNPACK_SKIP_PIXELS),St=Ut.getParameter(Y.UNPACK_SKIP_ROWS),Tt=Ut.getParameter(Y.UNPACK_SKIP_IMAGES);Ut.pixelStorei(Y.UNPACK_ROW_LENGTH,K.width),Ut.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,K.height),Ut.pixelStorei(Y.UNPACK_SKIP_PIXELS,Zt),Ut.pixelStorei(Y.UNPACK_SKIP_ROWS,le),Ut.pixelStorei(Y.UNPACK_SKIP_IMAGES,D);let fe=C.isDataArrayTexture||C.isData3DTexture,xe=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let qt=te.get(C),he=te.get(X),Ge=te.get(qt.__renderTarget),Ae=te.get(he.__renderTarget);Ut.bindFramebuffer(Y.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<Bt;Pe++)fe&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(C).__webglTexture,tt,D+Pe),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,te.get(X).__webglTexture,Pt,J+Pe)),Y.blitFramebuffer(Zt,le,Zt+Wt,le+Nt,k,W,k+Wt,W+Nt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ut.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||te.has(C)){let qt=te.get(C),he=te.get(X);Ut.bindFramebuffer(Y.READ_FRAMEBUFFER,S),Ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,I);for(let Ge=0;Ge<Bt;Ge++)fe?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,qt.__webglTexture,tt,D+Ge):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,qt.__webglTexture,tt),xe?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,he.__webglTexture,Pt,J+Ge):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,he.__webglTexture,Pt),tt!==0?Y.blitFramebuffer(Zt,le,Zt+Wt,le+Nt,k,W,k+Wt,W+Nt,Y.COLOR_BUFFER_BIT,Y.NEAREST):xe?Y.copyTexSubImage3D(at,Pt,k,W,J+Ge,Zt,le,Wt,Nt):Y.copyTexSubImage2D(at,Pt,k,W,Zt,le,Wt,Nt);Ut.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else xe?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(at,Pt,k,W,J,Wt,Nt,Bt,Q,xt,K.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(at,Pt,k,W,J,Wt,Nt,Bt,Q,K.data):Y.texSubImage3D(at,Pt,k,W,J,Wt,Nt,Bt,Q,xt,K):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Pt,k,W,Wt,Nt,Q,xt,K.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Pt,k,W,K.width,K.height,Q,K.data):Y.texSubImage2D(Y.TEXTURE_2D,Pt,k,W,Wt,Nt,Q,xt,K);Ut.pixelStorei(Y.UNPACK_ROW_LENGTH,st),Ut.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,pt),Ut.pixelStorei(Y.UNPACK_SKIP_PIXELS,Jt),Ut.pixelStorei(Y.UNPACK_SKIP_ROWS,St),Ut.pixelStorei(Y.UNPACK_SKIP_IMAGES,Tt),Pt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(at),Ut.unbindTexture()},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?re.setTextureCube(C,0):C.isData3DTexture?re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?re.setTexture2DArray(C,0):re.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){L=0,R=0,B=null,Ut.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var vf={type:"change"},nh={type:"start"},yf={type:"end"},yl=new yi,xf=new mn,sv=Math.cos(70*$n.DEG2RAD),je=new H,yn=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6,Ml=class extends ta{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bn.ROTATE,MIDDLE:Bn.DOLLY,RIGHT:Bn.PAN},this.touches={ONE:Zn.ROTATE,TWO:Zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Tn,this._lastTargetPosition=new H,this._quat=new Tn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ks,this._sphericalDelta=new Ks,this._scale=1,this._panOffset=new H,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new H,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=av.bind(this),this._onPointerDown=rv.bind(this),this._onPointerUp=ov.bind(this),this._onContextMenu=pv.bind(this),this._onMouseWheel=hv.bind(this),this._onKeyDown=uv.bind(this),this._onTouchStart=fv.bind(this),this._onTouchMove=dv.bind(this),this._onMouseDown=lv.bind(this),this._onMouseMove=cv.bind(this),this._interceptControlDown=mv.bind(this),this._interceptControlUp=gv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vf),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yl.origin.copy(this.object.position),yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yl.direction))<sv?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),yl.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function rv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function av(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ov(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case Bn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case Bn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(nh)}function cv(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function hv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(nh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yf))}function uv(i){this.enabled!==!1&&this._handleKeyDown(i)}function fv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Zn.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case Zn.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case Zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case Zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(nh)}function dv(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function pv(i){this.enabled!==!1&&i.preventDefault()}function mv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ih=new mn,Sl=new cs,sr=new bt,sh=new H,bl=class extends Ml{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Bn.PAN,MIDDLE:Bn.DOLLY,RIGHT:Bn.ROTATE},this.touches={ONE:Zn.PAN,TWO:Zn.DOLLY_ROTATE},this._panWorldStart=new H}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;ih.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();sr.x=(t.clientX-n.left)/n.width*2-1,sr.y=-((t.clientY-n.top)/n.height)*2+1,Sl.setFromCamera(sr,this.object),Sl.ray.intersectPlane(ih,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();sr.x=(t.clientX-n.left)/n.width*2-1,sr.y=-((t.clientY-n.top)/n.height)*2+1,Sl.setFromCamera(sr,this.object),Sl.ray.intersectPlane(ih,sh)&&(sh.sub(this._panWorldStart),this._panOffset.copy(sh).negate(),this.update())}};var El=class extends os{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new nn;t.deleteAttribute("uv");let e=new Gi({side:ln}),n=new Gi,s=new $r(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Me(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Je(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Me(t,rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Me(t,rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Me(t,rr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let g=new Me(t,rr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Me(t,rr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new Me(t,rr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rr(i){return new Yr({color:0,emissive:16777215,emissiveIntensity:i})}function Zi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let g=i[h],m=0,d=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in g.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(g.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in g.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(g.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=g.index.count;else if(g.attributes.position!==void 0)p=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,g=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let p=0;p<d.count;++p)g.push(d.getX(p)+h);h+=i[m].attributes.position.count}l.setIndex(g)}for(let h in r){let g=Mf(r[h]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,g)}for(let h in a){let g=a[h][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<g;++m){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][m]);let p=Mf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Mf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new wn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let g=l/e;for(let m=0,d=h.count;m<d;m++)for(let p=0;p<e;p++){let _=h.getComponent(m,p);o.setComponent(m+g,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function bf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],g=["getX","getY","getZ","getW"],m=t*.5,d=Math.log10(1/t),p=Math.pow(10,d),_=m*p;for(let f=0;f<r;f++){let x=n?n.getX(f):f,y="";for(let M=0,E=o.length;M<E;M++){let w=o[M],v=i.getAttribute(w),b=v.itemSize;for(let U=0;U<b;U++)y+=`${Math.trunc(v[g[U]](x)*p+_)},`}y in e?h.push(e[y]):(l.push(x),e[y]=a,h.push(a),a++)}let u=i.clone();for(let f in i.attributes)u.setAttribute(f,Sf(i.attributes[f],l,c));for(let f in i.morphAttributes)u.morphAttributes[f]=i.morphAttributes[f].map(x=>Sf(x,l,c));return u.setIndex(h),u}function Sf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var oh={aniso:8,scene:null};function kn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function de(i,t,e,n,s,r){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new Nr(a);return o.colorSpace=on,o.anisotropy=oh.aniso,o.wrapS=o.wrapT=r?Un:Bs,o.repeat.set(n||1,s||1),o}function ie(i,t){var e=new Gi(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function ah(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function wf(i,t,e){var n=ah(t,i),s=ah(e,i),r=[n[1]*s[2]-n[2]*s[1],n[2]*s[0]-n[0]*s[2],n[0]*s[1]-n[1]*s[0]],a=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/a,r[1]/a,r[2]/a]}var wl=new jt;function Fe(){this.p=[],this.n=[],this.c=[]}Fe.prototype={tri:function(i,t,e,n){var s=wf(i,t,e);wl.set(n);for(var r of[i,t,e])this.p.push(r[0],r[1],r[2]),this.n.push(s[0],s[1],s[2]),this.c.push(wl.r,wl.g,wl.b);return this},quad:function(i,t,e,n,s){return this.tri(i,t,e,s),this.tri(i,e,n,s)},box:function(i,t,e,n,s,r,a,o){var l=[i,e,s],c=[t,e,s],h=[t,e,r],g=[i,e,r],m=[i,n,s],d=[t,n,s],p=[t,n,r],_=[i,n,r];return this.quad(g,h,p,_,a),this.quad(c,l,m,d,a),this.quad(h,c,d,p,a),this.quad(l,g,_,m,a),this.quad(_,p,d,m,o||a),this.quad(l,c,h,g,a)},slab:function(i,t,e,n,s,r,a){var o=function(c){return[c[0],c[1]-s,c[2]]},l=a||r;return this.quad(i,t,e,n,r),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},poly:function(i,t,e,n,s){for(var r=i.length,a=0;a<r;a++){var o=i[a],l=i[(a+1)%r];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<r-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],s||n);return this},cyl:function(i,t,e,n,s,r,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),s,t+e*Math.sin(c)],[i+e*Math.cos(h),s,t+e*Math.sin(h)],[i+n*Math.cos(h),r,t+n*Math.sin(h)],[i+n*Math.cos(c),r,t+n*Math.sin(c)],a),this.tri([i,r,t],[i+n*Math.cos(c),r,t+n*Math.sin(c)],[i+n*Math.cos(h),r,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var s=ah(t,i),r=Math.hypot(s[0],s[1],s[2])||1,a=[s[0]/r,s[1]/r,s[2]/r],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],g=function(m,d,p){return[m[0]+l[0]*d+h[0]*p,m[1]+l[1]*d+h[1]*p,m[2]+l[2]*d+h[2]*p]};return this.quad(g(i,-1,-1),g(i,1,-1),g(t,1,-1),g(t,-1,-1),n),this.quad(g(i,1,-1),g(i,1,1),g(t,1,1),g(t,1,-1),n),this.quad(g(i,1,1),g(i,-1,1),g(t,-1,1),g(t,1,1),n),this.quad(g(i,-1,1),g(i,-1,-1),g(t,-1,-1),g(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new ze;t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("color",new ce(this.c,3));var e=new Me(t,ie("#ffffff",Object.assign({vertexColors:!0,side:ge,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function De(){this.p=[],this.n=[],this.u=[]}De.prototype={tri:function(i,t,e,n,s,r){var a=wf(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],s[0],s[1],r[0],r[1]),this},quad:function(i,t,e,n,s,r,a,o){return this.tri(i,t,e,s,r,a),this.tri(i,e,n,s,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new ze;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("normal",new ce(this.n,3)),e.setAttribute("uv",new ce(this.u,2));var n=new Me(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var rh=null,Ef={};function pa(i){return rh=rh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,7),t.fillRect(0,n-8,e,5);for(var s=4;s<e;s+=16)t.fillRect(s,0,5,n)},1,1),Ef[i]=Ef[i]||ie(i,{map:rh,transparent:!0,depthWrite:!1,side:ge,roughness:.6})}function sn(i,t,e,n){var s=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[s,0],[s,1],[0,1])}var ct=13,Qe="#f1efea";var ar="#403c39",Pn="#d9822b",qi="#c4232a";function Mn(i,t,e,n,s,r){var a=i.createLinearGradient(0,e,0,e+s);r===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):r===2?(a.addColorStop(0,"#8b8174"),a.addColorStop(.45,"#5d5449"),a.addColorStop(1,"#423a32")):r?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,s),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+s*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+s),i.fill()}function Ai(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Ai.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,s){this.g.fillStyle=s,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var s=this.S,r=this.g,a=n.frame,o,l,c,h=this;function g(v,b,U,T){Mn(r,h.x(v),h.y(T),(b-v)*s,(T-U)*s,n.dark)}function m(v,b,U,T,P){h.rect(v,b,U,T,P)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var d=o*.4;g(t-o/2,t-o/2+d-.2,l+2.6,l+8),g(t-o/2,t-o/2+d-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+d-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),g(t-o/2+d+.1,t+o/2,l+.1,l+8),g(t-o/2+d+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var p=o*.38,_=n.flip?t+o/2-p:t-o/2,u=n.flip?t-o/2:t-o/2+p+.45;g(_,_+p,l+2.7,l+7.7),g(_,_+p,l+8.15,l+c),g(_,_+p,l+.2,l+2.3),g(u,u+o-p-.45,l+.2,l+2.3),g(u,u+o-p-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var f=0;f<3;f++){var x=t-o/2+f*o/3+(f?.22:0),y=t-o/2+(f+1)*o/3-(f<2?.22:0);g(x,y,l+.2,l+2.3),g(x,y,l+2.7,l+c)}}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),g(t-o/2,t-.2,e+4,e+10.2),g(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var M=0;M<3;M++){var E=t-o/2+M*o/3+.18,w=E+o/3-.36;g(E,w,e+1,e+3.6),g(E,w,e+3.95,e+9),g(E,w,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),g(t-o/2,t-.15,e+1.8,e+8),g(t+.15,t+o/2,e+1.8,e+8),g(t-o/2,t-.15,e+8.35,e+10.8),g(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,s=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+s+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+s,e.col||"#2b2e31");var r=this.S;Mn(this.g,this.x(i-n/2+.6),this.y(t+s*.78),(n/2-.9)*r,s*.6*r,!0),Mn(this.g,this.x(i+.3),this.y(t+s*.78),(n/2-.9)*r,s*.6*r,!0),Mn(this.g,this.x(i-n/2+.6),this.y(t+s-.4),(n-1.2)*r,s*.15*r,!0),this.rect(i-.25,i+.25,t,t+s*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+s*.36,t+s*.5,"#e6e6e4")},stripes:function(i,t,e,n,s,r,a){this.rect(i,t,e,n,s);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),r)},ivy:function(i,t,e,n,s){var r=kn(s||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+r()*(t-i)),this.y(e+r()*(n-e)),(.35+r()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return de(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};function Ji(i,t,e,n){var s=i.lite?5:7.4,r=e.len,a=e.wid,o=n.floors*ct,l=new Fe,c={},h=new Oe,g=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:s,L:r,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(d){return d?(d.userData=Object.assign({id:i.obj||t,part:t},d.userData),h.add(d),g.push(d),i.register(i.obj||t,d),d):null},m.rail=function(d){return c[d]=c[d]||new De},m.sideU=function(d,p){return(d>0?p-.5:.5-p)*r},m.side=function(d,p,_,u){var f=new Ai(r,o,u||0,s);_(f);var x=null,y=new De,M=o+(u||0),E={P:f,T:y,uv:function(w,v){return[w/r,v/M]},q:function(w,v,b,U,T){var P=function(F){return d>0?F-r/2:r/2-F},N=p+(d>0?T||0:-(T||0));y.quad([P(w),b,N],[P(v),b,N],[P(v),U,N],[P(w),U,N],E.uv(w,b),E.uv(v,b),E.uv(v,U),E.uv(w,U))},t:function(w,v,b,U){var T=function(N){return d>0?N-r/2:r/2-N},P=p+(d>0?U:-U);y.tri([T(w[0]),w[1],P],[T(v[0]),v[1],P],[T(b[0]),b[1],P],E.uv(w[0],w[1]),E.uv(v[0],v[1]),E.uv(b[0],b[1]))},done:function(w){m.add(y.mesh(ie("#ffffff",Object.assign({map:f.tex(),side:ge,roughness:.7},w||{}))))}};return E},m.balcony=function(d,p,_,u,f,x,y,M){M=M||{};var E=d>0?p-r/2:r/2-p,w=d*a/2,v=d*(a/2+f),b=m.rail(y||n.rail||"#2f3133");l.box(E-u/2,E+u/2,_-1.3,_,Math.min(w,v),Math.max(w,v),x),sn(b,[E-u/2,_,v-d*.2],[E+u/2,_,v-d*.2],4.7),M.open||(sn(b,[E-u/2,_,w],[E-u/2,_,v],4.7),sn(b,[E+u/2,_,w],[E+u/2,_,v],4.7))},m.fin=function(d,p,_,u,f,x,y){var M=d>0?p-r/2:r/2-p,E=d*a/2,w=d*(a/2+f);y=y||.9,l.box(M-y/2,M+y/2,_,u,Math.min(E,w),Math.max(E,w),x)},m.entrance=function(d,p,_,u){u=u||{};var f=d>0?p-r/2:r/2-p,x=d*a/2,y=u.d||7,M=u.w||12,E=function(v){return x+d*v},w=function(v,b,U,T,P,N,F,S){l.box(v,b,U,T,Math.min(E(P),E(N)),Math.max(E(P),E(N)),F,S)};w(f-M/2,f+M/2,_+11.2,_+12.1,0,y,u.canopy||"#2f3235"),u.posts&&(w(f-M/2,f-M/2+.7,_,_+11.2,y-.8,y,u.posts),w(f+M/2-.7,f+M/2,_,_+11.2,y-.8,y,u.posts)),w(f-M/2-1,f+M/2+1,_,_+1.1,0,y+.6,"#c9c5bc","#d9d5cc"),w(f-M/2-1,f+M/2+1,_,_+.55,y+.6,y+2.2,"#bdb9b0","#cfcbc2"),u.side&&(w(f-M/2-.2,f-M/2+.8,_,_+12,0,1.6,u.side),w(f+M/2-.8,f+M/2+.2,_,_+12,0,1.6,u.side))},m.roof=function(d){var p=d.x0===void 0?-r/2:d.x0,_=d.x1===void 0?r/2:d.x1,u=d.ov===void 0?3:d.ov,f=d.E||o,x=d.rh,y=1.1,M=new De,E=a/2,w=x/E,v=f-u*w+.9,b=f+x+.9,U=p-(d.end0||0),T=_+(d.end1||0);function P(N,F,S,I){var L=Math.hypot(F[0]-N[0],F[1]-N[1],F[2]-N[2]),R=Math.hypot(I[0]-N[0],I[1]-N[1],I[2]-N[2]);M.quad(N,F,S,I,[0,0],[L/10,0],[L/10,R/10],[0,R/10]);var B=function(z){return[z[0],z[1]-.08,z[2]]};l.slab(B(N),B(F),B(S),B(I),y,d.edge||d.color,d.edge||"#5b5550")}[1,-1].forEach(function(N){var F=(d.gables||[]).filter(function(S){return S.sd===N}).sort(function(S,I){return S.x-I.x});P([U,v,N*(E+u)],[T,v,N*(E+u)],[T,b,0],[U,b,0]),F.forEach(function(S){var I=S.h,L=N*(E+u+.8),R=N*Math.max(0,E-I/w-1),B=f+I+1.5,z=I/S.hw,G=3.2;[-1,1].forEach(function(q){P([S.x+q*(S.hw+G),B-z*(S.hw+G),L],[S.x,B,L],[S.x,B,R],[S.x+q*(S.hw+G),B-z*(S.hw+G),R])})})}),m.add(M.mesh(ie(d.color,{map:i.roofTex(d.tex||"tile"),side:ge,roughness:d.rough||.85,metalness:d.metal||0})))},m.end=function(d,p){var _=d*r/2*1,u=p.E||o,f=p.rh||0,x=-e.z,y=[_,x,a/2],M=[_,x,-a/2],E=[_,u,-a/2],w=[_,u+f,0],v=[_,u,a/2];if(l.quad(y,M,E,v,p.col),f&&l.tri(E,w,v,p.col),p.plinth){var b=_+d*.15;l.quad([b,x,a/2],[b,x,-a/2],[b,p.ph||8,-a/2],[b,p.ph||8,a/2],p.plinth)}if(p.num){var U=new Me(new vn(13,9.75),ie("#ffffff",{map:i.numTex(p.num),transparent:!0,side:ge}));U.position.set(_+d*.5,u-6,p.nz===void 0?a/2-13:p.nz),U.rotation.y=d*Math.PI/2,U.castShadow=!1,U.userData.keep=1,m.add(U)}if(p.par&&[-1,1].forEach(function(N){var F=f/(a/2);l.slab([_-d*2.4,u+2.4-F*2,N*(a/2+2)],[_+d*.4,u+2.4-F*2,N*(a/2+2)],[_+d*.4,u+f+2.4,0],[_-d*2.4,u+f+2.4,0],3,p.par)}),p.ladder){var T=p.ladder;[-1.2,1.2].forEach(function(N){l.box(_+d*1.2-.15,_+d*1.2+.15,ct*.9,u+f*.6+5,T+N-.15,T+N+.15,"#4a4d50")});for(var P=ct;P<u+6;P+=2)l.box(_+d*1.2-.12,_+d*1.2+.12,P,P+.25,T-1.2,T+1.2,"#4a4d50")}},m.chimney=function(d,p,_,u,f,x,y){var M=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(p)*M;if(l.box(d-_/2,d+_/2,E-6,E+f,p-u/2,p+u/2,x),l.box(d-_/2-.5,d+_/2+.5,E+f,E+f+.9,p-u/2-.5,p+u/2+.5,y||"#3a3634"),i.brick&&x==="#8a5a48")for(var w=-_/2+.8;w<_/2;w+=1.6)l.box(d+w-.2,d+w+.2,E-5,E+f,p-u/2-.12,p+u/2+.12,"#5d3b30")},m.terraces=function(d,p,_,u){u=u||{};var f=u.y||0,x=d*a/2,y=function(M,E,w,v,b,U,T,P){var N=x+d*b,F=x+d*U;l.box(Math.min(M,E),Math.max(M,E),w,v,Math.min(N,F),Math.max(N,F),T,P)};p.forEach(function(M){var E=m.sideU(d,M[0]),w=m.sideU(d,M[1]),v=Math.max(1,Math.round(Math.abs(w-E)/(u.step||16)));y(E,w,f,f+.9,0,u.deck||5,"#b9b2a6",u.deckC||"#cdbfa8"),u.grass&&y(E,w,f,f+.85,u.deck||5,_,"#6d9a4a","#79a854");for(var b=0;b<=v;b++){var U=E+(w-E)*b/v;y(U-.35,U+.35,f,f+(u.ph||5),0,u.pd||_,u.part||"#e9e7e2")}u.hedge&&y(E,w,f,f+u.hedge,_-2.8,_,"#47702f","#5a8a3a"),u.front&&sn(m.rail(u.front),[E,f+.8,x+d*_],[w,f+.8,x+d*_],u.fh||4.6)})},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(d){var p=c[d].mesh(pa(d),!1);p.receiveShadow=!1,p.userData.keep=1,m.add(p)}),{group:h,meshes:g,top:o+(n.rh||14)}},m}function or(i,t,e,n,s,r,a,o,l){var c=i.g;c.save(),c.beginPath(),c.moveTo(i.x(t-e),i.y(s)),c.lineTo(i.x(t),i.y(s+n)),c.lineTo(i.x(t+e),i.y(s)),c.closePath(),c.fillStyle=r,c.fill(),c.clip(),[[-5.2,6.4,0],[5.2,6.4,0],[-e*.52,7.2,1],[e*.52,7.2,1]].forEach(function(h){var g=h[1],m=Math.max(4,n*(1-(Math.abs(h[0])+g*.5)/e)-1.4),d=Math.max(4,n*(1-(Math.abs(h[0])-g*.5)/e)-1.4),p=t+h[0]-g/2,_=t+h[0]+g/2,u=h[0]<0?m:d,f=h[0]<0?d:m,x=s+(h[2]?.6:.2);function y(M){c.beginPath(),c.moveTo(i.x(p+M),i.y(x+M)),c.lineTo(i.x(_-M),i.y(x+M)),c.lineTo(i.x(_-M),i.y(s+f-M)),c.lineTo(i.x(p+M),i.y(s+u-M)),c.closePath()}y(0),c.fillStyle=o,c.fill(),c.save(),y(.45),c.clip(),Mn(c,i.x(p),i.y(s+n),g*i.S,n*i.S,l),c.restore(),i.rect(t+h[0]-.2,t+h[0]+.2,x,s+n*.95,o),i.rect(p,_,s+Math.min(u,f)*.62,s+Math.min(u,f)*.62+.4,o)}),a&&i.rect(t-1.1,t+1.1,s-.5,s+n,a),c.restore()}function lr(i,t,e,n,s,r){i.t([t-e,s],[t+e,s],[t,s+n],r)}function _v(i,t,e){var n=Ji(i,t,e,{rail:"#57514c",floors:5,rh:15}),s=n.L,r=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(m){m.rect(0,s,0,r,ar);var d=a.map(function(p,_){return[_?(a[_-1]+p)/2:0,_<13?(p+a[_+1])/2:1]});a.forEach(function(p,_){o[_]||m.rect(d[_][0]*s,d[_][1]*s,ct,ct*4,Qe),(_===6||_===7)&&m.rect(d[_][0]*s,d[_][1]*s,ct*2,ct*3,Pn)}),a.forEach(function(p,_){for(var u=0;u<5;u++)(u||_>2)&&m.opening("d",p*s,u*ct,{frame:"#f4f4f2",dark:2})})});l.q(0,s,0,r,0),l.done(),a.forEach(function(m,d){for(var p=1;p<5;p++)p===1&&d<3||n.balcony(1,m*s,p*ct+.6,12.6,o[d]?4:5.4,o[d]?"#4b4744":d===3||d===10?Pn:"#ece9e4")}),[1,5,8,12].forEach(function(m){[-1,1].forEach(function(d){n.fin(1,a[m]*s+d*6.8,m===1?ct:0,r,2.6,"#38342f",1.4)})}),lh(n,i,-s/2-4,Tl(s),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9}),sn(n.rail("#2f3133"),[-s/2-3.6,12.6,n.zs+8.6],[Tl(s),12.6,n.zs+8.6],4.7),sn(n.rail("#2f3133"),[Tl(s),12.6,n.zs],[Tl(s),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],g=n.side(-1,n.zy,function(m){m.rect(0,s,0,r,ar),m.rect(0,s,ct,ct*4,Qe),c.forEach(function(d,p){for(var _=p===3||p===10,u=0;u<5;u++)_?u&&m.opening("s",d*s,u*ct,{frame:"#f4f4f2",dark:2}):m.opening("d",d*s,u*ct,{frame:"#f4f4f2",dark:2});_&&m.door(d*s,0,{portal:"#ffffff"})}),h.forEach(function(d){or(m,d*s,33,17,r,ar,Pn,"#f4f4f2",2)})},18);return g.q(0,s,0,r,0),h.forEach(function(m){lr(g,m*s,33,17,r,.2),n.balcony(-1,m*s,r+.4,23,6,Pn),n.fin(-1,m*s,r,r+11,5.8,Pn,1.4)}),g.done(),c.forEach(function(m,d){if(d===3||d===10){n.entrance(-1,m*s,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var p=1;p<5;p++)n.balcony(-1,m*s,p*ct+.6,12.6,5.4,d===2||d===4?Pn:d>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:15,ov:4,color:"#cfa987",edge:"#4a4644",end0:.5,end1:.5,gables:h.map(function(m){return{sd:-1,x:n.sideU(-1,m),hw:33,h:17}})}),[-1,1].forEach(function(m){n.end(m,{col:"#e9e8e6",rh:15,plinth:"#4a4644",ph:m<0?.1:9,num:"43",par:"#55504c"})}),[-.44,-.32,-.2,-.12,0,.06,.18,.3,.42].forEach(function(m,d){n.chimney(m*s,6+d%2*3,3.4,d%3===1?6:12,7,"#8a5a48"),d%2&&n.chimney(m*s+5,-9,3.4,8,7,"#8a5a48")}),n.done()}function Tl(i){return-i/2+.212*i}function lh(i,t,e,n,s,r,a,o,l){var c=n-e,h=r-s,g=i.S,m=o>a?1:-1,d=function(f){return de(Math.max(64,Math.round(f*g)),Math.round(h*g),function(x,y,M){x.fillStyle=l.fascia,x.fillRect(0,0,y,M);var E=l.fh*g;Mn(x,0,E,y,M-E-.7*g,!0),x.fillStyle=l.frame||"#26282b";for(var w=0;w<=f;w+=l.mull)x.fillRect(w*g-g*.25,E,g*.5,M);x.fillRect(0,E+(M-E)*.24,y,g*.35),x.fillRect(0,M-.8*g,y,g),l.draw&&f>40&&l.draw(x,g,f,h)},1,1,!0)},p=new De;p.quad([e,s,o],[n,s,o],[n,r,o],[e,r,o],[0,0],[1,0],[1,1],[0,1]),i.add(p.mesh(ie("#ffffff",{map:d(c),roughness:.35,metalness:.15,side:ge})));var _=new De,u=Math.abs(o-a);[e,n].forEach(function(f){_.quad([f,s,a],[f,s,o],[f,r,o],[f,r,a],[0,0],[1,0],[1,1],[0,1])}),i.add(_.mesh(ie("#ffffff",{map:d(u),roughness:.35,metalness:.15,side:ge}))),i.sol.quad([e,r,a],[n,r,a],[n,r,o],[e,r,o],l.roof||"#5a5450")}function vv(i,t,e){var n=Ji(i,t,e,{rail:"#57514c",floors:5,rh:15}),s=n.L,r=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(u){u.rect(0,s,0,r,ar),u.rect(0,s,ct,ct*4,Qe),a.forEach(function(f,x){for(var y=0;y<5;y++)o[x]?y&&u.opening("s",f*s,y*ct,{frame:"#f4f4f2",dark:2,w:5}):u.opening("d",f*s,y*ct,{frame:"#f4f4f2",dark:2,w:7});o[x]&&u.door(f*s,0,{portal:"#ffffff"})}),c.forEach(function(f){or(u,f*s,33,17,r,ar,"#9a5a2c","#f4f4f2",2)})},18);h.q(0,s,0,r,0),c.forEach(function(u){lr(h,u*s,33,17,r,.2),n.balcony(1,u*s,r+.4,23,6,Pn),n.fin(1,u*s,r,r+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(u,f){if(o[f]){n.entrance(1,u*s,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var x=1;x<5;x++)n.balcony(1,u*s,x*ct+.6,12.4,5.4,l[f]?Pn:x===4&&f<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var g="t d p d t d p d t d p d t".split(" "),m=[];g.forEach(function(u){for(var f=u==="t"?3:u==="p"?2:1,x=0;x<f;x++)m.push([u,x])});var d=m.length,p=s/d,_=n.side(-1,n.zy,function(u){u.rect(0,s,0,r,ar),m.forEach(function(f,x){f[0]!=="d"&&u.rect(x*p,(x+1)*p,ct,ct*4,Qe),f[0]==="p"&&u.rect(x*p,(x+1)*p,ct*2,ct*3,Pn)}),m.forEach(function(f,x){for(var y=0;y<5;y++)u.opening("d",(x+.5)*p,y*ct,{frame:"#f4f4f2",dark:2,w:7})})});return _.q(0,s,0,r,0),_.done(),m.forEach(function(u,f){for(var x=1;x<5;x++)n.balcony(-1,(f+.5)*p,x*ct+.6,11.8,u[0]==="d"?4:5.4,u[0]==="d"?"#4b4744":u[0]==="t"&&u[1]===1?Pn:"#ece9e4");u[0]==="d"&&[0,1].forEach(function(y){n.fin(-1,(f+y)*p,0,r,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:p,deck:6,grass:1,ph:5}),n.roof({rh:15,ov:4,color:"#cfa987",edge:"#4a4644",end0:.5,end1:.5,gables:c.map(function(u){return{sd:1,x:n.sideU(1,u),hw:33,h:17}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:15,plinth:"#6d6660",ph:ct,num:"45",par:"#55504c"})}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(u,f){n.chimney(u*s,-7,3.4,f%3?11:6,7,"#8a5a48"),f%2&&n.chimney(u*s+5,6,3.4,6,7,"#8a5a48")}),n.done()}function xv(i,t,e){var n=80,s=-(e.wid/2-n/2),r=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*s,e.c[1]+r*s]}),l=19,c=Ji(i,t,o,{floors:4,rh:15}),h=c.L;c.group.position.y+=0;var g=c.H,m="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var d="#e6e3de",p="#77716b",_="#b9652a",u=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function f(R,B,z){var G=B[1];R.opening(G==="v"?"v":"a",B[0]*h,z*ct,{frame:d,dark:2,flip:G==="b"})}var x=c.side(1,c.zs,function(R){R.rect(0,h,0,g,Qe),R.rect(.7144*h,.779*h,ct,ct*3,_),u.forEach(function(B){for(var z=0;z<4;z++)f(R,B,z)})});x.q(0,h,0,g,0),x.done();function y(R,B,z){for(var G=0;G<4;G++){for(var q=G*ct+.6,et=0;et+1<B.length;et++)c.balcony(R,(B[et]+B[et+1])/2*h,q,(B[et+1]-B[et])*h,5.4,G&&z[et]?Pn:"#f1efea",p,{open:1});[B[0],B[B.length-1]].forEach(function(Z,mt){var ot=Z*h+(mt?-.15:.15),Ot=R>0?ot-h/2:h/2-ot;sn(c.rail(p),[Ot,q,R*n/2],[Ot,q,R*(n/2+5.4)],4.7)})}for(var gt=1;gt+1<B.length;gt++)c.fin(R,B[gt]*h,0,g,5.2,"#f1efea",.9)}y(1,[.002,.0704,.1448,.21],[]),y(1,[.2158,.28],[1]),y(1,[.2885,.352,.4254,.4946],[1,1,1]),y(1,[.5014,.569,.644,.707],[1,1,1]),y(1,[.7144,.779],[1]),y(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,ct,ct*3+.6,5.6,_,1.3),c.fin(1,.7144*h,ct,ct*3,5.2,_,.8),c.fin(1,.779*h,ct,ct*3,5.2,_,.8);var M=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],E=[.292,.72],w=c.side(-1,c.zy,function(R){R.rect(0,h,0,g,Qe),[[.2423,.295],[.7207,.772]].forEach(function(B){R.rect(B[0]*h,B[1]*h,0,g,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(B){R.stripes(B[0]*h,B[1]*h,0,g,m,"#443829",1.4)}),M.forEach(function(B){for(var z=0;z<4;z++)if(B[1]==="s"){var G=B[0]*h,q=z*ct+1.6;R.rect(G-2.9,G+2.9,q,q+7.6,d),Mn(R.g,R.x(G-2.5),R.y(q+7.2),2.3*R.S,6.8*R.S,2),Mn(R.g,R.x(G+.2),R.y(q+7.2),2.3*R.S,6.8*R.S,2)}else f(R,B,z)}),E.forEach(function(B){or(R,B*h,33,17,g,Qe,Pn,d,2)})},18);w.q(0,h,0,g,0),E.forEach(function(R){lr(w,R*h,33,17,g,.2),c.balcony(-1,R*h,g+.4,31,6.4,"#f1efea",p),c.fin(-1,R*h,g,g+12,6,Pn,1.4)}),w.done(),y(-1,[.002,.069,.154,.2355],[0,1,0]),y(-1,[.295,.3655,.4364,.507],[]),y(-1,[.511,.579,.651,.7207],[]),y(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,ct*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15,ov:4.5,color:"#cfa987",edge:"#6f665d",end0:.5,end1:.5,gables:E.map(function(R){return{sd:-1,x:c.sideU(-1,R),hw:33,h:17}})}),[-1,1].forEach(function(R){c.end(R,{col:"#eceae6",rh:15,plinth:"#7d746c",ph:-l+4,num:"41",par:"#8b8278"})}),[-.44,-.32,-.19,.07,.2,.32,.44].forEach(function(R,B){c.chimney(R*h,7,3,9,7,"#9a9590","#54504c"),c.chimney(R*h+4.4,-7,3,6,7,"#9a9590","#54504c")});var v=de(Math.round(h*c.S),Math.round(l*c.S),function(R,B,z){var G={S:c.S,H:l,top:0,g:R,x:Ai.prototype.x,y:Ai.prototype.y,rect:Ai.prototype.rect,door:Ai.prototype.door};G.rect(0,h,0,l,"#7d746c");function q(et,gt){G.rect(et*h-gt/2-.4,et*h+gt/2+.4,5.6,13.4,d),Mn(R,G.x(et*h-gt/2),G.y(13),gt*c.S,7*c.S,2),G.rect(et*h-.2,et*h+.2,5.6,13.4,d)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(et){G.rect(et[0]*h,et[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(et){G.rect(et[0]*h,et[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(et){q(et,6)}),G.rect(.155*h,.22*h,0,15,"#6b523c"),G.rect(.715*h,.775*h,0,16,"#e6a22e"),G.door(.19*h,0,{portal:"#d9d6d1",h:11}),G.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),b=new De;b.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(b.mesh(ie("#ffffff",{map:v,side:ge}))),[[.19,"#ffffff"],[.745,"#ffffff"]].forEach(function(R){c.entrance(-1,R[0]*h,-l,{canopy:"#ffffff",w:21,d:10,posts:R[0]<.5?"#6b523c":"#e6a22e"})});var U=c.zs+e.wid-n,T=-l,P=24,N=de(2048,Math.round(P*2048/h),function(R,B,z){var G=B/h,q=function(Z){return z-Z*G};R.fillStyle="#62564b",R.fillRect(0,0,B,z),R.fillStyle="#4b423a";for(var et=0;et<B;et+=15*G)R.fillRect(et,0,2,z);R.fillRect(0,q(18.6),B,2),Mn(R,0,q(13.4),B,12.6*G,3),R.fillStyle="#3f3833";for(var gt=0;gt<=26;gt++)R.fillRect(gt*B/26-2,q(13.4),gt%4?4:16,13.4*G);R.fillRect(0,q(13.6),B,5),R.fillRect(0,q(10.6),B,3),[[.29,.365],[.47,.495]].forEach(function(Z){R.fillStyle="#8a6440",R.fillRect(Z[0]*B,q(13.4),(Z[1]-Z[0])*B,13.4*G),R.fillStyle="rgba(50,30,15,.35)";for(var mt=0;mt<13;mt+=1)R.fillRect(Z[0]*B,q(mt),(Z[1]-Z[0])*B,2)}),[[.44,0],[.8,1],[.93,1]].forEach(function(Z){R.fillStyle="#d7dadb",R.strokeStyle="#cfd3d4",R.lineWidth=3,R.strokeRect(Z[0]*B,q(10),8*G,10*G),R.fillRect(Z[0]*B+4*G,q(10),2,10*G)}),R.fillStyle="#f4f4f2",R.font="700 "+4.6*G+"px Arial, sans-serif",R.textAlign="right",R.textBaseline="middle",R.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",B*.985,q(18.8))},1,1,!0),F=new De,S=de(1024,192,function(R,B,z){var G=z/P;R.fillStyle="#62564b",R.fillRect(0,0,B,z),Mn(R,0,z-13.4*G,B,12.6*G,3),R.fillStyle="#3f3833";for(var q=0;q<=8;q++)R.fillRect(q*B/8-4,z-13.4*G,8,z);R.fillRect(0,z-13.6*G,B,5)},1,1,!0);F.quad([-h/2,T,U],[h/2,T,U],[h/2,T+P,U],[-h/2,T+P,U],[0,0],[1,0],[1,1],[0,1]),c.add(F.mesh(ie("#ffffff",{map:N,roughness:.4,metalness:.1,side:ge})));var I=new De;[-1,1].forEach(function(R){I.quad([R*h/2,T,c.zs-1],[R*h/2,T,U],[R*h/2,T+P,U],[R*h/2,T+P,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(I.mesh(ie("#ffffff",{map:S,roughness:.4,metalness:.1,side:ge}))),c.sol.quad([-h/2,T+P-4,c.zs],[h/2,T+P-4,c.zs],[h/2,T+P-4,U],[-h/2,T+P-4,U],"#5d534b"),c.sol.box(-h/2,h/2,T+P-4,T+P,U-1.4,U-.1,"#6b5f54"),[-1,1].forEach(function(R){c.sol.box(R*h/2-.7,R*h/2+.7,T+P-4,T+P,c.zs,U-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,T+P-1,T+P+8,U-14,U-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(R){c.sol.box(R[0],R[0]+14,T+P-4,T+P+1.5,c.zs+R[1],c.zs+R[1]+8,"#a7abad")});var L=new Me(new vn(33,12.4),ie("#ffffff",{map:de(512,192,function(R,B,z){R.clearRect(0,0,B,z),R.fillStyle="#e3231a",R.font="italic 900 190px Arial, sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText("\u0410\u0422\u0411",B/2,z*.54)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return L.position.set(h/2-20,T+P+4.6,U+.5),L.userData.keep=1,c.add(L),[-.075,.32].forEach(function(R){c.sol.box(R*h-8,R*h+8,T,T+.7,U,U+5,"#cbc6bc","#d8d3c9")}),c.done()}function yv(i,t,e){var n=Ji(i,t,e,{floors:4,rh:13}),s=n.L,r=n.H,a=n.W,o="#ffffff",l="#474c53",c=16,h=33,g=[["d",.155],["d",.21],["r",.272],["d",.33],["c",.39],["k",.45],["k",.527],["c",.59],["d",.654],["r",.724],["d",.8],["k",.873],["c",.955]],m=n.side(1,n.zs,function(F){F.rect(0,s,0,r,Qe),g.forEach(function(I){var L=I[1]*s;I[0]==="r"&&F.rect(L-6.4,L+6.4,ct,r,qi),I[0]==="k"&&(F.rect(L-8,L+8,ct*3,r,l),F.rect(L-8,L+8,0,ct,l))}),F.rect(.125*s,.235*s,ct*3,r,l),F.rect(.125*s,.185*s,0,ct,l),F.rect(.768*s,.776*s,ct*2,r,"#e8c420"),g.forEach(function(I){for(var L=0;L<4;L++)F.opening(I[0]==="c"?"c":"d",I[1]*s,L*ct,{frame:o})});for(var S=0;S<5;S++)S===4&&F.rect(c,h,r,r+9,Qe),S<4&&F.opening("c",.108*s,S*ct,{frame:o})},9);m.q(c,s,0,r,0),m.q(c,h,r,r+9,1.8),m.q(c,h,0,r,1.8),g.forEach(function(F){var S=F[1]*s;if(F[0]==="c")m.q(S-6.6,S+6.6,0,r-1.2,2.4),n.sol.box(S-s/2-6.6,S-s/2+6.6,0,r-1.25,n.zs,n.zs+2.35,Qe);else for(var I=1;I<4;I++)n.balcony(1,S,I*ct+.5,F[0]==="k"?15.4:13,5,"#f4f3f0")}),m.done(),[.241,.303].forEach(function(F){n.fin(1,F*s,ct,r-1.6,4.6,qi,.7)}),lh(n,i,-s/2+2,-s/2+.37*s,-13,0,n.zs-1,n.zs+7,{fascia:"#26292c",fh:2.6,mull:7,draw:function(F,S,I){[[.18,7],[.55,7],[.8,7]].forEach(function(L){["#3aa0dc","#e8463c","#f2b52c","#7a5bb0"].forEach(function(R,B){F.fillStyle=R,F.fillRect((L[0]*I+B*3)*S,.9*S,3*S,.8*S)})}),F.fillStyle="#d8202a",F.fillRect(4*S,.3*S,13*S,2*S),F.fillStyle="#ffffff",F.font="700 "+1.6*S+"px Arial",F.textBaseline="middle",F.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",5*S,1.35*S),F.fillStyle="#e9ecee",F.fillRect(30*S,4*S,.3*S,9*S),F.fillRect(34*S,4*S,.3*S,9*S)}}),sn(n.rail("#2f3133"),[-s/2+2,0,n.zs+6.6],[-s/2+.37*s,0,n.zs+6.6],4.7),lh(n,i,-s/2+.37*s,-s/2+.555*s,-13,3.4,n.zs-1,n.zs+11,{fascia:"#d9c08f",fh:6,mull:6.6,roof:"#c9b283",draw:function(F,S,I){F.fillStyle="#1f2225",F.fillRect(7*S,1.6*S,17*S,2.6*S),F.fillRect(29*S,1.8*S,9*S,2*S),F.fillStyle="#fff",F.font="700 "+1.9*S+"px Arial",F.textBaseline="middle",F.fillText("\u0424\u0406\u041B\u0406\u0416\u0410\u041D\u041A\u0410",9.4*S,3*S),F.fillStyle="#e9c33a",F.fillRect((I-7)*S,7*S,6*S,9*S)}}),n.sol.slab([-s/2+.24*s,-3,n.zs+7],[-s/2+.37*s,-3,n.zs+7],[-s/2+.37*s,-4.6,n.zs+16],[-s/2+.24*s,-4.6,n.zs+16],.6,"#eadfc8"),[[.245,15.5],[.365,15.5]].forEach(function(F){n.sol.box(-s/2+F[0]*s-.3,-s/2+F[0]*s+.3,-13,-4.6,n.zs+F[1],n.zs+F[1]+.6,"#8a7a5e")}),n.terraces(1,[[.575,.985]],15,{part:"#e4e1db",step:15,deck:7,grass:1,ph:4.6,front:"#2f3133"});var d=[["c",.03],["d",.085],["d",.158],["t",.232],["d",.307],["c",.388],["k",.459],["k",.537],["c",.603],["d",.665],["t",.735],["d",.804],["d",.861]],p=[.232,.735],_=n.side(-1,n.zy,function(F){F.rect(0,s,0,r,Qe),p.forEach(function(I){F.rect(I*s-30,I*s+30,ct*3,r,l),F.rect(I*s-6.5,I*s+6.5,0,ct*.95,Qe),F.rect(I*s-6.5,I*s+6.5,ct*.95,r,qi),or(F,I*s,31,17,r,l,null,o)}),d.forEach(function(I){var L=I[1]*s;if(I[0]==="k"&&(F.rect(L-8,L+8,ct*3,r,l),F.rect(L-8,L+8,0,ct,l)),I[0]==="t"){for(var R=1;R<4;R++)F.opening("s",L,R*ct-(R===1?-1:0),{frame:o});F.door(L,0,{portal:"#ffffff",w:6.4})}else for(var B=0;B<4;B++)F.opening(I[0]==="c"?"c":"d",L,B*ct,{frame:o})}),F.rect(s-h,s-c,r,r+9,Qe);for(var S=0;S<4;S++)F.opening("c",(1-.108)*s,S*ct,{frame:o})},18);_.q(0,s-c,0,r,0),_.q(s-h,s-c,0,r+9,1.8),p.forEach(function(F){lr(_,F*s,31,17,r,.2),n.balcony(-1,F*s,r+.4,22,6,"#f4f3f0")}),d.forEach(function(F){var S=F[1]*s,I=s/2-S;if(F[0]==="c")_.q(S-6.6,S+6.6,0,r-1.2,2.4),n.sol.box(I-6.6,I+6.6,0,r-1.25,n.zy-2.35,n.zy,Qe);else if(F[0]!=="t")for(var L=1;L<4;L++)n.balcony(-1,S,L*ct+.5,14,5,"#f4f3f0");else n.entrance(-1,S,0,{canopy:"#2f3235",w:12,side:"#ffffff"})}),_.done(),n.terraces(-1,[[.004,.19],[.274,.693],[.777,.88]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var u=-s/2,f=21,x=de(Math.round(a*n.S),Math.round((r+9+13)*n.S),function(F,S,I){var L={S:n.S,H:r+9,top:0,g:F,x:Ai.prototype.x,rect:Ai.prototype.rect,opening:Ai.prototype.opening,y:function(B){return(r+9-B)*this.S}};L.rect(0,a,-13,r+9,Qe),L.rect(0,a,-13,0,"#34373b");var R=a/2;L.rect(R-2.6,R+2.6,ct*.9,r+9,"#c23a2a"),[R-12,R+12].forEach(function(B){for(var z=0;z<4;z++)L.opening("c",B,z*ct,{frame:z===3?"#3b3f45":o,w:12});L.rect(B-7.4,B+7.4,r,r+9,"#3b3f45");for(var G=0;G<8;G+=1.5)L.rect(B-6.4,B+6.4,r+.8+G,r+1.3+G,"#aeb6bb");L.rect(B-7.4,B-6.4,ct*3,r+9,"#3b3f45"),L.rect(B+6.4,B+7.4,ct*3,r+9,"#3b3f45")}),L.rect(R-30,R-14,-13,-2.6,"#1b1d20"),L.rect(R-30,R-14,-4.4,-2.6,"#4a4e53")},1,1,!0),y=new De,M=r+22,E=function(F){return(F+13)/M},w=function(F){return(F+a/2)/a};y.quad([u,0,-f],[u,0,f],[u,r+9,f],[u,r+9,-f],[w(-f),E(0)],[w(f),E(0)],[w(f),1],[w(-f),1]),y.quad([u+.6,-13,-a/2],[u+.6,-13,a/2],[u+.6,0,a/2],[u+.6,0,-a/2],[0,0],[1,0],[1,E(0)],[0,E(0)]),n.add(y.mesh(ie("#ffffff",{map:x,side:ge}))),n.sol.box(u+.2,u+c,0,r+9,-f,f,Qe,"#8d9092"),n.sol.box(u+c,u+h,0,r+9,n.zy-1.6,n.zs+1.6,Qe,"#8d9092"),[[-1,1],[1,1]].forEach(function(F){for(var S=0;S<=4;S++){var I=F[0]*f,L=F[0]*a/2;n.sol.box(u,u+c,S*ct-1.2,S*ct+(S===4?2.4:0),Math.min(I,L),Math.max(I,L),"#f4f3f0"),S<4&&(sn(n.rail("#2f3133"),[u+.3,S*ct,I],[u+.3,S*ct,L],4.7),sn(n.rail("#2f3133"),[u+.3,S*ct,L],[u+c,S*ct,L],4.7))}}),n.sol.box(u+1,s/2,-e.z,0,n.zy+.3,n.zs-.3,"#3a3e42"),n.roof({x0:u+h,rh:13,ov:3.2,color:"#4a4240",edge:"#2f2b2a",end1:.5,tex:"tile",gables:p.map(function(F){return{sd:-1,x:n.sideU(-1,F),hw:31,h:17}})}),n.end(1,{col:"#eeece8",rh:13,num:"31",par:"#f1efea",ladder:-16,nz:14});var v=new Me(new vn(9,6.75),ie("#ffffff",{map:i.numTex("31"),transparent:!0,side:ge}));v.position.set(u-.3,r+.6,f+9),v.rotation.y=-Math.PI/2,v.userData.keep=1,n.add(v);for(var b=0;b<9;b++){var U=u+h+12+b*20.5,T=13/(a/2),P=10,N=26;n.sol.slab([U,r+13-N*T+1.9,N],[U+15,r+13-N*T+1.9,N],[U+15,r+13-P*T+1.9,P],[U,r+13-P*T+1.9,P],.5,"#26344d","#c9ced2"),b<7&&b!==3&&n.sol.slab([U,r+13-P*T+1.9,-P],[U+12,r+13-P*T+1.9,-P],[U+12,r+13-N*T+1.9,-N],[U,r+13-N*T+1.9,-N],.5,"#26344d","#c9ced2")}return[-.26,-.1,.02,.14,.27,.41].forEach(function(F,S){n.chimney(F*s,3,3.2,12,6,"#3f3533","#2b2624"),S%2&&n.chimney(F*s+5,-5,3,7,6,"#3f3533","#2b2624")}),n.done()}function Mv(i,t,e){var n=Ji(i,t,e,{floors:3,rh:14}),s=n.L,r=n.H,a="#ffffff",o="#44484e",l="#efece2",c=[["a",.043],["d",.095],["d",.152],["r",.22],["d",.283],["d",.345],["k",.413],["k",.499],["d",.57],["d",.638],["r",.716],["d",.789],["d",.868],["a",.945]],h=n.side(1,n.zs,function(p){p.rect(0,s,0,r,l),c.forEach(function(_){var u=_[1]*s;_[0]==="r"&&p.rect(u-5.8,u+5.8,ct,r,qi),_[0]==="k"&&(p.rect(u-7.6,u+7.6,ct*2,r,o),p.rect(u-7.6,u+7.6,0,ct,o)),_[0]==="a"&&p.rect(u-6.6,u+6.6,ct*2,r,o)}),p.rect(.452*s,.46*s,0,r,qi),c.forEach(function(_){for(var u=0;u<3;u++)p.opening("d",_[1]*s,u*ct,{frame:a})})});h.q(0,s,0,r,0),h.done(),c.forEach(function(p,_){for(var u=1;u<3;u++)n.balcony(1,p[1]*s,u*ct+.5,14,5,"#f4f3f0");_&&n.fin(1,(c[_-1][1]+p[1])/2*s,0,r-1.6,4.6,_===3||_===4||_===10||_===11?qi:"#f4f3f0",.8)}),n.terraces(1,[[.01,.99]],26,{part:"#e4e1db",step:15,deck:7,grass:1,pd:8,ph:4.8});var g=[["d",.035],["t",.12],["d",.205],["d",.27],["d",.36],["k",.455],["k",.56],["d",.655],["d",.735],["d",.795],["t",.88],["d",.965]],m=[.12,.88],d=n.side(-1,n.zy,function(p){p.rect(0,s,0,r,l),m.forEach(function(_){p.rect(_*s-25,_*s+25,ct*2,r,o),or(p,_*s,27,17,r,o,null,a),p.rect(_*s-9.4,_*s+9.4,0,r,qi),p.rect(_*s-3.4,_*s+3.4,ct+2,ct*2,l)}),g.forEach(function(_){var u=_[1]*s;if(_[0]==="k"&&(p.rect(u-9,u+9,ct*2,r,o),p.rect(u-9,u+9,0,ct,o)),_[0]==="t")p.opening("s",u,ct*2-1,{frame:a,w:5}),p.opening("w",u,ct-1,{frame:a,w:5}),p.door(u,0,{portal:"#2b2e31",w:7});else for(var f=0;f<3;f++)p.opening("d",u,f*ct,{frame:a})}),p.rect(.503*s,.511*s,0,r,qi)},18);return d.q(0,s,0,r,0),m.forEach(function(p){lr(d,p*s,27,17,r,.2),n.balcony(-1,p*s,r+.4,22,6,"#f4f3f0")}),g.forEach(function(p){if(p[0]==="t")n.entrance(-1,p[1]*s,0,{canopy:"#2f3235",w:14,d:7});else for(var _=1;_<3;_++)n.balcony(-1,p[1]*s,_*ct+.5,14.5,5.2,"#f4f3f0")}),d.done(),n.terraces(-1,[[.004,.07],[.17,.83],[.93,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:14,ov:3.4,color:"#4b4b4e",edge:"#3a2c29",end0:.5,end1:.5,gables:m.map(function(p){return{sd:-1,x:n.sideU(-1,p),hw:27,h:17}})}),[-1,1].forEach(function(p){n.end(p,{col:"#ece9df",rh:14,num:"33",par:"#4a4b4e",ladder:p*14,nz:10})}),[-.38,-.26,-.14,-.02,.1,.22,.35].forEach(function(p,_){n.chimney(p*s,4,3,12,6,"#3d3c3f","#29282a"),_%2&&n.chimney(p*s+5,-6,3,7,6,"#3d3c3f","#29282a")}),n.done()}function Sv(i,t,e){var n=Ji(i,t,e,{floors:3,rh:14}),s=n.L,r=n.H,a="#ffffff",o="#8b8783",l="#b5484d",c="#4b3a33",h=[["d",.031],["d",.085],["d",.137],["g",.2],["d",.259],["d",.322],["m",.392],["m",.475],["d",.547],["d",.62],["g",.7],["d",.78],["d",.867],["d",.947]],g=n.side(1,n.zs,function(_){_.rect(0,s,0,r,Qe),h.forEach(function(u){var f=u[1]*s;u[0]==="g"&&(_.rect(f-6.5,f+6.5,0,r,o),_.rect(f-6.5,f+6.5,ct*2,r,l)),u[0]==="m"&&(_.rect(f-8.4,f+8.4,0,r,o),_.rect(f-8.4,f+8.4,ct,ct*2,l))}),[.111,.29,.584,.825].forEach(function(u,f){_.rect(u*s-2.6,u*s+2.6,ct*(f%2,1),ct*2,l)}),_.rect(.965*s,s,ct*2,r,c),h.forEach(function(u){for(var f=0;f<3;f++)_.opening("d",u[1]*s,f*ct,{frame:a})})});g.q(0,s,0,r,0),g.done(),h.forEach(function(_){for(var u=1;u<3;u++)n.balcony(1,_[1]*s,u*ct+.4,9.4,2.6,"#3c4044")}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,grass:1,pd:8,ph:4.8});var m=[["b",.03],["d",.1],["d",.19],["t",.272],["d",.335],["d",.41],["b",.48],["b",.565],["d",.635],["d",.705],["t",.77],["d",.835],["d",.91],["b",.97]],d=[.27,.768],p=n.side(-1,n.zy,function(_){_.rect(0,s,0,r,Qe),d.forEach(function(u){_.rect(u*s-23,u*s+23,0,r,o),_.rect(u*s-23,u*s-9,ct,ct*2,l),_.rect(u*s+9,u*s+23,ct,ct*2,l),or(_,u*s,25,17,r,o,null,a)}),m.forEach(function(u){var f=u[1]*s;if(u[0]==="b"&&_.stripes(f-7,f+7,ct,r,c,"#3a2c27",1),u[0]==="t")[1,2].forEach(function(y){_.opening("w",f,y*ct-3,{frame:a,w:5})}),_.door(f,0,{portal:"#5b5855",w:6.4});else for(var x=0;x<3;x++)_.opening("d",f,x*ct,{frame:a})})},18);return p.q(0,s,0,r,0),d.forEach(function(_){lr(p,_*s,25,17,r,.2),[-5.2,5.2].forEach(function(u){n.balcony(-1,_*s+u,r+.4,8,2.6,"#3c4044")})}),m.forEach(function(_){if(_[0]==="t")n.entrance(-1,_[1]*s,0,{canopy:"#3a3532",w:11});else for(var u=1;u<3;u++)n.balcony(-1,_[1]*s,u*ct+.4,9.4,2.6,"#3c4044")}),p.done(),n.terraces(-1,[[.004,.235],[.309,.733],[.807,.996]],10,{part:"#5b4a40",step:15,deck:10,ph:4.4,front:"#4b3a33",deckC:"#cfc8bb"}),n.roof({rh:14,ov:3.2,color:"#47484b",edge:"#3a2c29",end0:.5,end1:.5,gables:d.map(function(_){return{sd:-1,x:n.sideU(-1,_),hw:25,h:17}})}),[-1,1].forEach(function(_){n.end(_,{col:"#ebe9e4",rh:14,num:"35",par:"#48494c",ladder:_*14,nz:10})}),[-.36,-.25,-.12,.02,.15,.28,.42].forEach(function(_,u){n.chimney(_*s,4,3.2,13,7,"#4a3f3d","#2e2726"),u%2&&n.chimney(_*s+5,-6,3,7,6,"#4a3f3d","#2e2726")}),n.done()}function bv(i,t,e){var n=Ji(i,t,e,{floors:3,rh:13}),s=n.L,r=n.H,a=[["S",1.15],["I",.95],["P",1.1],["I",.95],["S",1.1],["J",1.65],["S",1.1],["I",.95],["P",1.1],["I",.95],["S",1.15]],o=a.reduce(function(f,x){return f+x[1]},0),l=0,c=a.map(function(f){var x=l,y=l+f[1]/o*s;return l=y,[f[0],x,y]}),h="#e6dfd0",g="#5a382a",m="#9a5a30";function d(f,x){f.rect(0,s,0,r+4,h);for(var y=0;y<r;y+=3.2)f.rect(0,s,y,y+.14,"#cfc6b4");c.forEach(function(M,E){var w=M[1],v=M[2],b=(w+v)/2,U=v-w;if(M[0]==="S"){f.rect(b-5.4,b+5.4,.4,r-2.2,g);for(var T=0;T<3;T++){for(var P=0;P<3;P++)Mn(f.g,f.x(b-4.9+P*3.35),f.y(T*ct+11),3*f.S,9.6*f.S,!0);T&&f.rect(b-4.9,b+4.9,T*ct+1.2,T*ct+5,"rgba(200,225,230,.45)")}}else if(M[0]==="P"){f.rect(w,v,0,r+3,"#f6f5f2"),f.rect(b-5,b+5,0,r-2.6,"#3a3633"),Mn(f.g,f.x(b-4.6),f.y(r-3),9.2*f.S,(r-16)*f.S,!0);var N=f.g;N.strokeStyle="#b9b4ab",N.lineWidth=f.S*.32;var F=kn(11+E);N.save(),N.beginPath(),N.rect(f.x(b-4.6),f.y(r-3),9.2*f.S,(r-16)*f.S),N.clip();for(var S=0;S<26;S++){N.beginPath();var I=b-4.6+F()*9.2,L=13+F()*(r-16),R=F()*3.14;N.moveTo(f.x(I-Math.cos(R)*7),f.y(L-Math.sin(R)*7)),N.lineTo(f.x(I+Math.cos(R)*7),f.y(L+Math.sin(R)*7)),N.stroke()}N.restore(),f.door(b,0,{portal:"#5a382a",col:"#4a2d20",w:6.6,h:10.6})}else{var B=M[0]==="J"?[b-U*.27,b+U*.27]:[b];f.ivy(w,v,r-5.6,r-1.6,x+E),f.ivy(w,w+2.2,ct,r-2,x+E+3),f.ivy(w,v,ct*2-1.6,ct*2+.6,x+E+9),f.ivy(w,v,ct-1.8,ct+.6,x+E+5),M[0]==="J"&&f.ivy(b-1.8,b+1.8,ct*1.9,r-2,31),f.rect(w+2,v-1,ct+.8,ct*2-1.8,m),M[0]!=="J"&&f.ivy(v-2,v,ct,ct*2,12+E),B.forEach(function(z){for(var G=0;G<3;G++)f.opening("d",z,G*ct,{frame:g,dark:1,w:6.8})})}})}[1,-1].forEach(function(f){var x=n.side(f,f>0?n.zs:n.zy,function(E){d(E,f>0?3:40)},4);x.q(0,s,0,r,0),c.forEach(function(E){var w=f>0?E[1]-s/2:s/2-E[2],v=w+E[2]-E[1],b=f*n.W/2,U=E[0]==="P"?3.4:E[0]==="S"?2:0,T=E[0]==="P"?r+3:E[0]==="S"?r+1.4:0;U?(x.q(E[1],E[2],0,T,U),n.sol.box(w+.05,v-.05,0,T-.05,Math.min(b-f*4,b+f*(U-.1)),Math.max(b-f*4,b+f*(U-.1)),E[0]==="P"?"#f6f5f2":h)):(n.sol.box(w,v,r-1.6,r+1.2,Math.min(b,b+f*2.8),Math.max(b,b+f*2.8),"#33353a"),(E[0]==="J"?[.23,.77]:[.5]).forEach(function(P){for(var N=1;N<3;N++)n.balcony(f,E[1]+(E[2]-E[1])*P,N*ct+.4,7.6,1.6,"#3b3230","#3b3230")}))}),x.done();var y=c.filter(function(E){return E[0]==="P"});y.forEach(function(E){n.entrance(f,(E[1]+E[2])/2,0,{canopy:"#f6f5f2",w:11,d:8})});var M=[[0,y[0][1]],[y[0][2],y[1][1]],[y[1][2],s]];n.terraces(f,M.map(function(E){return[E[0]/s+.004,E[1]/s-.004]}),11,{part:"#f4f2ee",step:14,deck:11,ph:5,front:"#4b3a33",deckC:"#cdbfa8",fh:4.2})});for(var p=[-s/2,c[4][2]-s/2+2,s/2],_="#5c6b7a",u=0;u<2;u++)n.roof({x0:p[u],x1:p[u+1],rh:13+(u?0:1.2),ov:2.8,color:_,edge:"#3a4450",tex:"seam",metal:.25,rough:.5});return[p[0]+.6,p[1],p[2]-.6].forEach(function(f){[-1,1].forEach(function(x){n.sol.slab([f-1.3,r+2.2,x*(n.W/2+2.8)],[f+1.3,r+2.2,x*(n.W/2+2.8)],[f+1.3,r+17.2,0],[f-1.3,r+17.2,0],3.4,"#f6f5f2")})}),[-1,1].forEach(function(f){n.end(f,{col:h,rh:14,num:"37",nz:6})}),[-.4,-.24,-.1,.07,.2,.32,.43].forEach(function(f){n.chimney(f*s,5,3.4,3.4,6,"#f4f2ee","#8f959b")}),n.done()}function Ev(i,t,e){var n=Ji(i,t,e,{floors:2,rh:9}),s=n.L,r=n.H,a=7,o=s/a,l="#ffffff",c="#7a5642",h="#a07a5c",g="#f0ebe0",m=n.side(1,n.zs,function(T){T.rect(0,s,0,r,g);for(var P=0;P<a;P++){var N=(P+.5)*o;[N-6.2,N+6.2].forEach(function(S){T.opening("c",S,-.6,{frame:l,w:9.6})}),T.rect(N-11.6,N+11.6,ct+.4,r,c),T.opening("c",N-5.4,ct-.4,{frame:l,w:7.6}),T.opening("c",N+5.4,ct-.4,{frame:l,w:7.6}),T.rect(P*o-.4,P*o+.4,0,r,"#d9d2c4");var F=T.g;F.fillStyle="#e8dfcf",F.fillRect(T.x(P*o),T.y(r+10),T.x(o)+1,10*T.S)}},10);m.q(0,s,0,r,0);var d=n.side(-1,n.zy,function(T){T.rect(0,s,0,r,g);for(var P=0;P<a;P++){var N=P*o,F=P===2||P===3;T.stripes(N+1,N+7,0,r,F?"#9a4a3c":c,F?"#6d3a30":h,2.1),T.rect(N+8,N+18.6,0,10.6,"#ffffff");for(var S=1;S<10;S+=1.3)T.rect(N+8.4,N+18.2,S,S+.16,"#cfd2d3");T.stripes(N+19.4,N+21.6,0,ct,c,h,2.1),T.rect(N+22.2,N+27.6,0,9.6,"#4a3428"),Mn(T.g,T.x(N+23.6),T.y(8.4),2.6*T.S,5*T.S,!0),T.rect(N+22.2-.5,N+22.2,0,10.2,l),T.rect(N+27.6,N+28.1,0,10.2,l),T.rect(N+21.7,N+28.1,9.6,10.2,l),T.rect(N+7.6,N+20,ct,r-.6,g),T.opening("c",N+13.8,ct+.2,{frame:l,w:8.6}),T.opening("w",N+25,ct,{frame:l,w:5}),(P===2||P===5)&&T.rect(N+20.4,N+29,ct+.6,ct+4.2,"#d8574a"),T.rect(N,N+o+.1,r,r+10,"#e8dfcf")}},10);d.q(0,s,0,r,0);for(var p=0;p<a;p++){var _=-s/2+(p+.5)*o,u=p*o;m.t([p*o,r],[(p+1)*o,r],[(p+.5)*o,r+9.2],.05),n.balcony(1,(p+.5)*o,ct+.5,23,6,g,"#5a3a2a"),[-11.6,11.6].forEach(function(T){n.sol.box(_+T-.6,_+T+.6,ct,r+.6,n.zs+4.8,n.zs+6,"#5a3a2a")}),n.sol.box(_-12.4,_+12.4,r-.2,r+1,n.zs,n.zs+6.2,"#5a3a2a");var f=s/2-(u+13.8);d.q(u+7.6,u+20,ct-.6,r-.6,3.4),n.sol.box(f-6.2,f+6.2,ct-1,ct-.6,n.zy-3.4,n.zy,"#3b2a22"),n.sol.box(f-6.4,f-5.7,ct-1,r,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(f+5.7,f+6.4,ct-1,r,n.zy-3.8,n.zy,"#3b2a22"),n.sol.box(f-13.6,f+6.8,r-.6,r+.4,n.zy-5,n.zy,"#3b2a22"),d.t([u,r],[u+o,r],[u+o/2,r+9.2],.05);var x=s/2-(u+24.9);n.sol.box(x-4,x+4,0,.9,n.zy-5,n.zy,"#cfcbc2"),n.chimney(_+o*.36,-2,4,7,5,"#e6e0d4","#4a4642")}m.done(),d.done();for(var y=new De,M=n.W/2+4,E=0;E<a;E++){var w=-s/2+(E+.5)*o;[-1,1].forEach(function(T){var P=[w+T*o/2,r-.2,M],N=[w,r+9.6,M],F=[w,r+9.6,-M],S=[w+T*o/2,r-.2,-M];y.quad(P,N,F,S,[0,0],[1.7,0],[1.7,M/5],[0,M/5]),n.sol.slab([P[0],P[1]-.1,P[2]],[N[0],N[1]-.1,N[2]],[F[0],F[1]-.1,F[2]],[S[0],S[1]-.1,S[2]],1,"#efece6","#efece6")})}n.add(y.mesh(ie("#4d4a49",{map:i.roofTex("tile"),side:ge}))),[-1,1].forEach(function(T){n.end(T,{col:"#f1eee7",rh:0})});for(var v=n.zs+31,b=[n.zs,v],U=0;U<=a;U++)sn(n.rail("#ffffff"),[-s/2+U*o,0,b[0]],[-s/2+U*o,0,b[1]],4.4);return sn(n.rail("#ffffff"),[-s/2,0,v],[s/2,0,v],4.4),n.sol.box(-s/2,s/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8"),n.done()}function Tf(i,t){var e={b31:yv,b33:Mv,b35:Sv,b37:bv,b21:Ev,b41:xv,b43:_v,b45:vv};Object.keys(e).forEach(function(n){i.obj=n;var s=e[n](i,n,Object.assign({},t[n])),r=s.group;i.anchor(n,r.position.x,r.position.y+s.top+6,r.position.z)}),i.obj=null}function Af(i){var t=i.v,e={},n=40;return i.t.forEach(function(s){for(var r=t[s[0]],a=t[s[1]],o=t[s[2]],l=Math.floor(Math.min(r[0],a[0],o[0])/n),c=Math.floor(Math.max(r[0],a[0],o[0])/n),h=Math.floor(Math.min(r[1],a[1],o[1])/n),g=Math.floor(Math.max(r[1],a[1],o[1])/n),m=l;m<=c;m++)for(var d=h;d<=g;d++)(e[m+","+d]=e[m+","+d]||[]).push(s)}),function(s,r){var a=e[Math.floor(s/n)+","+Math.floor(r/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],g=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(g){var m=((c[1]-h[1])*(s-h[0])+(h[0]-c[0])*(r-h[1]))/g,d=((h[1]-l[1])*(s-h[0])+(l[0]-h[0])*(r-h[1]))/g;if(m>=-1e-6&&d>=-1e-6&&m+d<=1.000001)return m*l[2]+d*c[2]+(1-m-d)*h[2]}}return 0}}function Rf(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var s=[],r=[],a=e[n.m][1];if(n.p.forEach(function(g){var m=new On;g.o.forEach(function(E,w){w?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),g.h.forEach(function(E){var w=new bi;E.forEach(function(v,b){b?w.lineTo(v[0],v[1]):w.moveTo(v[0],v[1])}),m.holes.push(w)});var d=null;g.z&&(d={},g.o.forEach(function(E,w){d[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=g.z[w]}),(g.zh||[]).forEach(function(E,w){E.forEach(function(v,b){d[Math.round(g.h[w][b][0]*10)+","+Math.round(g.h[w][b][1]*10)]=v})}));for(var p=new ki(m),_=p.attributes.position,u=p.index.array,f=0;f<u.length;f++){var x=f-f%3+2-f%3,y=_.getX(u[x]),M=_.getY(u[x]);s.push(i.vx(y),(d&&d[Math.round(y*10)+","+Math.round(M*10)]||0)+n.dy,i.vz(M)),e[n.m][0]==="meadow"?r.push((y-i.cx)*a,-(M-i.cy)*a):r.push(y*a,M*a)}}),!!s.length){for(var o=new Float32Array(s.length),l=1;l<o.length;l+=3)o[l]=1;var c=new ze;c.setAttribute("position",new ce(s,3)),c.setAttribute("normal",new ce(o,3)),c.setAttribute("uv",new ce(r,2));var h=new Me(c,ie("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new jt("#ffffff")},i.register(n.id,h))}})}function Cf(i,t){function e(n,s,r,a){var o=[],l=[];n.forEach(function(g){var m=g[2]-g[0],d=g[3]-g[1],p=Math.hypot(m,d)||1,_=-d/p*s/2,u=m/p*s/2,f=i.gy(g[0],g[1])+r,x=i.gy(g[2],g[3])+r,y=[i.vx(g[0]+_),f,i.vz(g[1]+u)],M=[i.vx(g[2]+_),x,i.vz(g[3]+u)],E=[i.vx(g[2]-_),x,i.vz(g[3]-u)],w=[i.vx(g[0]-_),f,i.vz(g[1]-u)];[y,M,E,y,E,w].forEach(function(v){o.push(v[0],v[1],v[2]),l.push(0,1,0)})});var c=new ze;c.setAttribute("position",new ce(o,3)),c.setAttribute("normal",new ce(l,3));var h=new Me(c,ie(a));h.receiveShadow=!0,i.scene.add(h)}e(t.lines.dash,.9,.55,"#f1f1ec"),e(t.lines.stall,.55,.62,"#f2f2ee"),e(t.lines.cross,2.4,.56,"#f4f4f0")}function If(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],s=e.b[1]-e.a[1],r=Math.hypot(n,s),a=n/r,o=s/r,l=14;function c(h,g,m,d,p){for(var _=[],u=[],f=[],x=[],y=0;y<l;y++){var M=[[y,h],[y,g],[y+1,g],[y,h],[y+1,g],[y+1,h]].map(function(v){var b=v[0]/l,U=e.a[0]+a*r*b-o*v[1],T=e.a[1]+o*r*b+a*v[1];return[i.vx(U),i.gy(U,T)+p,i.vz(T),1-b*b*(3-2*b),U*d,T*d]});M.forEach(function(v){_.push(v[0],v[1],v[2]),u.push(1,1,1,v[3]),f.push(v[4],v[5]),x.push(0,1,0)})}var E=new ze;E.setAttribute("position",new ce(_,3)),E.setAttribute("normal",new ce(x,3)),E.setAttribute("color",new ce(u,4)),E.setAttribute("uv",new ce(f,2));var w=new Me(E,ie("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:ge}));w.receiveShadow=!0,i.scene.add(w)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Pf(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"]},n=new Fe,s={},r=de(64,64,function(o){o.fillStyle="#7da65f",o.fillRect(0,0,64,64),o.fillStyle="#4d7536";for(var l=0;l<64;l+=10)o.fillRect(0,l,64,3);o.fillRect(0,0,4,64)},1,1),a=new De;t.fences.forEach(function(o){for(var l=e[o[4]],c=Math.hypot(o[2]-o[0],o[3]-o[1]),h=Math.max(1,Math.ceil(c/16)),g=[],m=0;m<=h;m++){var d=o[0]+(o[2]-o[0])*m/h,p=o[1]+(o[3]-o[1])*m/h;g.push([i.vx(d),i.gy(d,p),i.vz(p)])}for(var _=0;_<h;_++){var u=g[_],f=g[_+1];o[4]==="slat"?a.quad(u,f,[f[0],f[1]+l[0],f[2]],[u[0],u[1]+l[0],u[2]],[0,0],[1,0],[1,1],[0,1]):sn(s[l[1]]=s[l[1]]||new De,u,f,l[0]),n.box(u[0]-.35,u[0]+.35,u[1],u[1]+l[0]+.5,u[2]-.35,u[2]+.35,l[1])}}),i.put(a.mesh(ie("#ffffff",{map:r,side:ge}))),Object.keys(s).forEach(function(o){var l=s[o].mesh(pa(o),!1);l.receiveShadow=!1,i.put(l)}),i.put(n.mesh())}function Lf(i,t){var e=new Fe,n=kn(9),s=de(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),r=new De;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,g=a[4]/2,m=0;m<l;m++){var d=m*o/l,p=(m+1)*o/l,_=a[5]*(.94+n()*.12),u=function(b,U){var T=a[0]+c*b-h*U,P=a[1]+h*b+c*U;return[i.vx(T),i.gy(a[0]+c*b,a[1]+h*b),i.vz(P)]},f=u(d,-g),x=u(p,-g),y=u(p,g),M=u(d,g),E=function(b){return[b[0],b[1]+_,b[2]]},w=(p-d)/7,v=_/7;r.quad(M,y,E(y),E(M),[0,0],[w,0],[w,v],[0,v]),r.quad(x,f,E(f),E(x),[0,0],[w,0],[w,v],[0,v]),r.quad(E(M),E(y),E(x),E(f),[0,0],[w,0],[w,g/3.5],[0,g/3.5]),r.quad(f,M,E(M),E(f),[0,0],[.6,0],[.6,v],[0,v]),r.quad(y,x,E(x),E(y),[0,0],[.6,0],[.6,v],[0,v])}}),i.put(r.mesh(ie("#ffffff",{map:s,side:ge})))}function Df(i,t){var e=new Fe,n=new De;t.stairs.forEach(function(s){var r=[s[0],s[1]],a=[s[2],s[3]],o=s[4]/2,l=s[5],c=s[6],h=Math.hypot(a[0]-r[0],a[1]-r[1]),g=Math.max(6,Math.round((l-c)/.8)),m=(a[0]-r[0])/h,d=(a[1]-r[1])/h;function p(M,E,w){return[i.vx(r[0]+m*M-d*E),w,i.vz(r[1]+d*M+m*E)]}for(var _=0;_<g;_++){var u=h*_/g,f=h*(_+1)/g,x=l-(l-c)*_/g+.7,y=l-(l-c)*(_+1)/g+.7;e.quad(p(u,-o,x),p(f,-o,x),p(f,o,x),p(u,o,x),"#dfdad0"),e.quad(p(f,-o,x),p(f,-o,y),p(f,o,y),p(f,o,x),"#a9a49a")}[-1,1].forEach(function(M){var E=M*o,w=M*(o+1.3),v=p(0,E,l+2.6),b=p(h,E,c+2.6),U=p(h,w,c+2.6),T=p(0,w,l+2.6);e.quad(v,b,U,T,"#f4f2ee"),[[v,b],[T,U]].forEach(function(I){e.quad([I[0][0],I[0][1]-5,I[0][2]],[I[1][0],I[1][1]-5,I[1][2]],I[1],I[0],"#f1efea")}),e.quad([b[0],b[1]-5,b[2]],[U[0],U[1]-5,U[2]],U,b,"#f1efea");var P=p(0,M*(o+.65),l+2.6),N=p(h,M*(o+.65),c+2.6);e.bar([P[0],P[1]+4,P[2]],[N[0],N[1]+4,N[2]],.45,"#3a3d40");for(var F=0;F<=4;F++){var S=[P[0]+(N[0]-P[0])*F/4,P[1]+(N[1]-P[1])*F/4,P[2]+(N[2]-P[2])*F/4];e.box(S[0]-.22,S[0]+.22,S[1],S[1]+4,S[2]-.22,S[2]+.22,"#3a3d40")}})}),t.walls.forEach(function(s){var r=Math.hypot(s[2]-s[0],s[3]-s[1]),a=-(s[3]-s[1])/r*.8,o=(s[2]-s[0])/r*.8;e.poly([[i.vx(s[0]+a),i.vz(s[1]+o)],[i.vx(s[2]+a),i.vz(s[3]+o)],[i.vx(s[2]-a),i.vz(s[3]-o)],[i.vx(s[0]-a),i.vz(s[1]-o)]],s[4],s[5],"#9d9890","#cfcac1")}),t.barriers.forEach(function(s){var r=i.gy(s[0],s[1]),a=i.vx(s[0]),o=i.vz(s[1]),l=Math.cos(s[2]),c=Math.sin(s[2]);e.box(a-1.3,a+1.3,r,r+5,o-1.3,o+1.3,"#d8dadb");for(var h=Math.round(s[3]/4),g=s[3]/h,m=0;m<h;m++)e.bar([a+l*m*g,r+4.4,o+c*m*g],[a+l*(m+1)*g,r+4.4,o+c*(m+1)*g],.7,m%2?"#d0312d":"#ffffff");e.box(a+l*s[3]-.7,a+l*s[3]+.7,i.gy(s[0]+l*s[3],s[1]+c*s[3]),r+4.2,o+c*s[3]-.7,o+c*s[3]+.7,"#d8dadb")}),i.put(e.mesh())}function Nf(i,t){var e=new Oe,n=Zi([new Si(.35,.5,30,6).translate(0,15,0),new nn(6,.5,.6).translate(0,30,2.4).rotateY(0),new nn(1.6,.5,3.4).translate(0,29.8,4.2)]),s=new Je(n,ie("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),s.setMatrixAt(l,e.matrix)}),s.castShadow=!0,i.scene.add(s),e.scale.setScalar(1);var r=Zi([new nn(8,.5,2.2).translate(0,2.1,0),new nn(8,2,.4).translate(0,3.4,-1.1),new nn(.6,2,2).translate(-3,1,0),new nn(.6,2,2).translate(3,1,0)]),a=new Je(r,ie("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function Gn(i,t,e){var n=new Oe;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function Ln(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Uf(i,t){var e=new Fe,n=new De,s=de(256,128,function(L){L.fillStyle="#efe2c9",L.fillRect(0,0,256,128),[[26,1],[154,0]].forEach(function(R){L.fillStyle="#fff",L.fillRect(R[0]-5,24,74,R[1]?104:74),L.fillStyle="#4c606d",L.fillRect(R[0],30,30,R[1]?98:62),L.fillRect(R[0]+34,30,30,R[1]?98:62)}),L.fillStyle="#7c5a3e",L.fillRect(0,122,256,6)},1,1),r=new De;function a(L,R,B,z,G){var q=Math.cos(L.ang),et=Math.sin(L.ang),gt=L.len/2+G,Z=L.wid/2+G,mt=Math.min(Z,gt*.6),ot=function(Et,yt,At){return[i.vx(L.c[0]+q*Et-et*At),R+yt,i.vz(L.c[1]+et*Et+q*At)]},Ot=ot(-gt,B,-Z),dt=ot(gt,B,-Z),Xt=ot(gt,B,Z),Te=ot(-gt,B,Z),Vt=ot(-gt+mt,B+z,0),ne=ot(gt-mt,B+z,0),Ft=L.len/10,it=Math.hypot(Z,z)/10;n.quad(Te,Xt,ne,Vt,[0,0],[Ft,0],[Ft-mt/10,it],[mt/10,it]),n.quad(dt,Ot,Vt,ne,[0,0],[Ft,0],[Ft-mt/10,it],[mt/10,it]),n.tri(Ot,Te,Vt,[0,0],[Z/5,0],[Z/10,it]),n.tri(Xt,dt,ne,[0,0],[Z/5,0],[Z/10,it]),e.quad(Ot,dt,Xt,Te,"#efe9dd")}function o(L,R,B,z){for(var G=0;G<L.length;G++){var q=L[G],et=L[(G+1)%L.length],gt=Math.max(1,Math.round(Math.hypot(et[0]-q[0],et[1]-q[1])/22)),Z=[i.vx(q[0]),R-6,i.vz(q[1])],mt=[i.vx(et[0]),R-6,i.vz(et[1])];e.quad(Z,mt,[mt[0],R,mt[2]],[Z[0],R,Z[2]],"#8d8478"),r.quad([Z[0],R,Z[2]],[mt[0],R,mt[2]],[mt[0],R+B,mt[2]],[Z[0],R+B,Z[2]],[0,0],[gt,0],[gt,z],[0,z])}}t.cottages.forEach(function(L,R){o(L.poly,L.z,26,2),a(L.r,L.z,26,12,3.4);var B=L.r.c;e.box(i.vx(B[0])+6,i.vx(B[0])+9,L.z+28,L.z+43,i.vz(B[1])-1.5,i.vz(B[1])+1.5,"#8a5a48");var z=L.poly.reduce(function(et,gt){return gt[1]>et[1]?gt:et}),G=i.vx(B[0]),q=i.vz(Math.max.apply(0,L.poly.map(function(et){return et[1]})));e.box(G-3.4,G+3.4,L.z,L.z+9.6,q-3,q+.4,"#5b4032"),e.box(G-5,G+5,L.z+10,L.z+10.8,q-2,q+5,"#5b4a41")}),l("cottages");function l(L){[e.mesh(),r.mesh(ie("#ffffff",{map:s,side:ge})),n.mesh(ie("#5b4a41",{map:i.roofTex("tile"),side:ge}))].forEach(function(R){R&&(R.userData={id:L,part:L},i.scene.add(R),i.register(L,R))}),e=new Fe,r=new De,n=new De}var c=t.priv,h=Math.cos(c.ang),g=Math.sin(c.ang),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(L){var R=L[0]*c.len/2,B=L[1]*c.wid/2;return[c.c[0]+h*R-g*B,c.c[1]+g*R+h*B]});o(m,c.z,13,1),a(c,c.z,13,10,3),l("pool-eco");var d=t.locker,p=Gn(i,{c:[d[0],d[1]],ang:d[3]},d[2]),_=de(256,160,function(L,R,B){L.fillStyle="#e2001a",L.fillRect(0,0,R,B),L.fillStyle="#ffffff";for(var z=0;z<8;z++)for(var G=0;G<4;G++)z===3&&G<2||(L.fillStyle="#f7f7f5",L.fillRect(z*32+2,34+G*31,28,28));L.fillStyle="#26282b",L.fillRect(99,36,26,56),L.fillStyle="#ffffff",L.font="700 21px Arial",L.textAlign="center",L.fillText("\u041D\u041E\u0412\u0410 \u041F\u041E\u0428\u0422\u0410",R/2,24)},1,1,!0),u=new Fe;u.box(-7.5,7.5,.5,10,-2,2,"#e2001a"),u.box(-8.4,8.4,10.6,11.2,-3.6,3.4,"#c9ccce"),u.box(-8,8,.5,1.1,-4,3,"#b9b5ac"),Ln(i,p,u.mesh(),"np-locker");var f=new De;[[-1,-2.1],[1,2.1]].forEach(function(L){f.quad([-L[0]*-7.4*-1,1,L[1]],[L[0]*7.4,1,L[1]],[L[0]*7.4,10,L[1]],[-L[0]*7.4,10,L[1]],[0,0],[1,0],[1,1],[0,1])}),Ln(i,p,f.mesh(ie("#ffffff",{map:_,side:ge})),"np-locker");var x=t.tramp,y=Gn(i,{c:x,ang:0},x[2]),M=new Fe,E=9;M.cyl(0,0,E-1.8,E-1.8,3.2,3.5,"#1c1e21",24);for(var w=0;w<24;w++){var v=w/24*6.2832,b=(w+1)/24*6.2832;M.quad([E*Math.cos(v),3.6,E*Math.sin(v)],[E*Math.cos(b),3.6,E*Math.sin(b)],[(E-1.9)*Math.cos(b),3.8,(E-1.9)*Math.sin(b)],[(E-1.9)*Math.cos(v),3.8,(E-1.9)*Math.sin(v)],w%4<2?"#1f6fd0":"#2f86e6"),M.quad([E*Math.cos(v),2.8,E*Math.sin(v)],[E*Math.cos(b),2.8,E*Math.sin(b)],[E*Math.cos(b),3.7,E*Math.sin(b)],[E*Math.cos(v),3.7,E*Math.sin(v)],"#174f9a")}for(var U=0;U<8;U++){var T=U/8*6.2832;M.cyl(E*Math.cos(T),E*Math.sin(T),.35,.35,0,13,"#f0b429",6)}for(var P=new De,N=0;N<24;N++){var F=N/24*6.2832,S=(N+1)/24*6.2832;sn(P,[(E-.4)*Math.cos(F),3.8,(E-.4)*Math.sin(F)],[(E-.4)*Math.cos(S),3.8,(E-.4)*Math.sin(S)],8.6)}M.box(E,E+5,0,.4,-1.6,1.6,"#8d9398"),M.bar([E+4.6,0,0],[E-.2,3.4,0],.8,"#8d9398"),Ln(i,y,M.mesh(),"trampoline");var I=P.mesh(i.net("#23272b",.5),!1);I.receiveShadow=!1,y.add(I),Ff(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function Ff(i,t,e,n,s){var r=Gn(i,t,e+.8),a=new Fe,o=t.len,l=t.wid,c=s==="eco",h="#d8352a",g="#f2c230",m="#2f6fd0",d="#3f9a4a",p="#8a5a3a",_="#7d4fb0";function u(S,I,L,R,B){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(z){a.box(S+z[0]-.4,S+z[0]+.4,0,14.5,I+z[1]-.4,I+z[1]+.4,L)}),a.box(S-3.8,S+3.8,6,6.6,I-3.8,I+3.8,"#b98b5a"),[-1,1].forEach(function(z){a.box(S-3.8,S+3.8,7,9,I+z*3.7-.2,I+z*3.7+.2,R)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(z,G,q){var et=q[(G+1)%4];a.tri([S+z[0],14,I+z[1]],[S+et[0],14,I+et[1]],[S,14+B,I],c?"#d4733a":R)})}function f(S,I,L,R,B){a.slab([S-1.5*(R?1:0),6.8,I-1.5*(L?1:0)],[S+1.5*(R?1:0),6.8,I+1.5*(L?1:0)],[S+L+1.5*(R?1:0),1.2,I+R+1.5*(L?1:0)],[S+L-1.5*(R?1:0),1.2,I+R-1.5*(L?1:0)],.8,B)}function x(S,I,L,R){[-1,1].forEach(function(B){[-1,1].forEach(function(z){a.bar([S+B*L/2,0,I+z*3.2],[S+B*L/2,11.4,I],.8,R)})}),a.bar([S-L/2,11.4,I],[S+L/2,11.4,I],.8,g),[-.24,.24].forEach(function(B){[-1.2,1.2].forEach(function(z){a.bar([S+B*L+z,11.2,I],[S+B*L+z,3,I],.18,"#3a3f44")}),a.box(S+B*L-1.7,S+B*L+1.7,2.6,3.1,I-.9,I+.9,B>0?m:h)})}function y(S,I,L){a.box(S-4,S+4,1.8,2.4,I-1.1,I+1.1,p),a.box(S-4,S+4,2.6,4.6,I+.9*L,I+1.3*L,p),a.box(S-3.2,S-2.6,0,1.8,I-1,I+1,"#33373b"),a.box(S+2.6,S+3.2,0,1.8,I-1,I+1,"#33373b")}if(c){u(-o*.26,-2,"#7a5233",g,5),u(-o*.26+12,-2,"#7a5233",g,6.5),a.box(-o*.26+3.6,-o*.26+8.4,6,6.5,-4,0,"#b98b5a"),f(-o*.26+12,2,0,11,h),f(-o*.26-4,-2,-9,0,h),x(o*.2,-l*.16,18,h);var M=o*.3,E=l*.26;[[-6,-4],[6,-4],[-6,4],[6,4]].forEach(function(S){a.box(M+S[0]-.35,M+S[0]+.35,0,8,E+S[1]-.35,E+S[1]+.35,"#e9e3cf")});for(var w=-6;w<=6;w+=2)a.bar([M+w,5.6,E-4],[M+w,5.6,E+4],.25,h),a.bar([M+w,0,E-4],[M+w,8,E-4],.25,h);for(var v=-4;v<=4;v+=2)a.bar([M-6,5.6,E+v],[M+6,5.6,E+v],.25,h);y(0,l*.36,1),y(-o*.38,l*.36,1),y(o*.4,-l*.36,-1)}else{var b=0;u(-o*.42,b-1,_,h,5),u(-o*.42+10,b-1,_,g,6),a.box(-o*.42+3.6,-o*.42+6.4,6,6.5,-3,1,"#b98b5a"),f(-o*.42+10,3,0,8,g),f(-o*.42-1,3,0,8,h),a.cyl(-o*.42+4,7,1.6,1.6,0,6.5,_,10);var U=-o*.16;a.box(U-5,U+1,1.2,4.4,-2,2,d),a.box(U+1,U+5,1.2,8,-2.2,2.2,"#2f7f3b"),a.box(U+.6,U+5.4,8,8.7,-2.6,2.6,g),a.cyl(U-3.4,0,.8,1,4.4,7,"#26282b"),[-4,-1,3].forEach(function(S){a.cyl(U+S,-2.2,1.1,1.1,.2,2.2,h),a.cyl(U+S,2.2,1.1,1.1,.2,2.2,h)}),a.box(U+6,U+12,1.2,3.4,-2,2,"#4fb05b");for(var T=0;T<8;T++){var P=T/8*6.2832,N=(T+1)/8*6.2832;a.tri([o*.06,1.8,0],[o*.06+5.4*Math.cos(P),1.5,5.4*Math.sin(P)],[o*.06+5.4*Math.cos(N),1.5,5.4*Math.sin(N)],[h,"#ffffff",m,"#ffffff",g,"#ffffff",d,"#ffffff"][T])}a.cyl(o*.06,0,.4,.4,0,5,"#8d9398"),a.bar([o*.06-3.4,4.6,0],[o*.06+3.4,4.6,0],.4,h),a.poly([[o*.2-7,-4],[o*.2+6,-4.6],[o*.2+7,-2],[o*.2-5,-1.4]],0,9,"#2f86d6","#66b3ea");for(var F=0;F<12;F++)a.box(o*.2-5+F%4*3.2,o*.2-4.2+F%4*3.2,1.4+Math.floor(F/4)*2.6,2.2+Math.floor(F/4)*2.6,-2.2,-.9,[h,g,d][F%3]);x(o*.37,-1,15,m),y(-o*.02,l*.33,1),y(o*.24,l*.33,1)}Ln(i,r,a.mesh(),n)}function Of(i,t){var e=t.s43,n,s;s=Gn(i,e.pool,0),n=new Fe;var r=e.pool.len/2,a=e.pool.wid/2;[[-r-1.6,r+1.6,-a-1.6,-a],[-r-1.6,r+1.6,a,a+1.6],[-r-1.6,-r,-a,a],[r,r+1.6,-a,a]].forEach(function(S){n.box(S[0],S[1],0,1.5,S[2],S[3],"#eeeae1","#f6f4ee")});var o=r-r*.6;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,r,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-r*.5,a],[r*.3,-a]].forEach(function(S){[-1,1].forEach(function(I){n.bar([S[0]+I,1.4,S[1]+1.2],[S[0]+I,4.2,S[1]+.6],.3,"#c5cace"),n.bar([S[0]+I,4.2,S[1]+.6],[S[0]+I,1,S[1]-1],.3,"#c5cace")})});function l(S,I,L){var R=Math.cos(L),B=Math.sin(L),z=function(G,q,et){return[S+R*G-B*et,q,I+B*G+R*et]};n.slab(z(-3.6,2,-1.5),z(1.6,2,-1.5),z(1.6,2,1.5),z(-3.6,2,1.5),.5,"#ffffff"),n.slab(z(1.6,2,-1.5),z(4.4,4,-1.5),z(4.4,4,1.5),z(1.6,2,1.5),.5,"#ffffff"),n.slab(z(-3.2,2.3,-1.2),z(1.4,2.3,-1.2),z(1.4,2.3,1.2),z(-3.2,2.3,1.2),.3,"#7fb6d6"),[-3,1.2].forEach(function(G){[-1.1,1.1].forEach(function(q){var et=z(G,0,q);n.box(et[0]-.2,et[0]+.2,.6,1.8,et[2]-.2,et[2]+.2,"#9aa0a5")})})}function c(S,I){n.box(S-.2,S+.2,.6,11,I-.2,I+.2,"#8d9398"),[[-4.6,-4.6],[4.6,-4.6],[4.6,4.6],[-4.6,4.6]].forEach(function(L,R,B){var z=B[(R+1)%4];n.tri([S+L[0],10,I+L[1]],[S+z[0],10,I+z[1]],[S,12.4,I],R%2?"#f7f5ef":"#ffffff")})}function h(S,I,L){var R=Math.abs(Math.cos(L))>.5,B=R?4.4:3.6,z=R?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(G){n.box(S+G[0]*B-.3,S+G[0]*B+.3,.6,9.4,I+G[1]*z-.3,I+G[1]*z+.3,"#f2f0ea")}),n.box(S-B-.5,S+B+.5,9.4,10,I-z-.5,I+z+.5,"#fbfaf6"),n.box(S-B+.6,S+B-.6,1,2.6,I-z+.8,I+z-.8,"#e9e5da","#ffffff"),n.box(S-B+.4,S+B-.4,2.6,4.6,I-z+.4,I-z+1,"#d9d4c7")}for(var g=0;g<6;g++)l(-r+5+g*10,-a-7.6,-Math.PI/2),g!==2&&g!==3&&l(-r+5+g*10,a+7,Math.PI/2);for(var m=0;m<3;m++)l(-r-9,-a+5+m*10,Math.PI),l(r+8,-a+4+m*8,0);[-r+10,-r+30,r-10].forEach(function(S){c(S,-a-8)}),[-r+10,r-5].forEach(function(S){c(S,a+8)}),Ln(i,s,n.mesh(),"pool"),Ff(i,e.kids2,0,"kids2","pool"),wv(i,e.cafe),s=Gn(i,e.terrace,0),n=new Fe;for(var d=e.terrace.len/2,p=e.terrace.wid/2,_=p,u=0;u<6;u++){var f=-d+6+u*(2*d-12)/5;[[-3.6,-3.4],[3.6,-3.4],[3.6,3.4],[-3.6,3.4]].forEach(function(S){n.box(f+S[0]-.3,f+S[0]+.3,.8,10,_-5+S[1]-.3,_-5+S[1]+.3,"#f4f2ec")}),n.box(f-4.2,f+4.2,10,10.7,_-9,_-1,"#ffffff"),n.box(f-2.8,f+2.8,.8,2.6,_-3.4,_-1.6,"#8a6a4c","#e9e2d2"),n.box(f-1.4,f+1.4,2.9,3.4,_-7,_-4.6,"#7a5a3f"),n.box(f-.3,f+.3,.8,2.9,_-6.1,_-5.5,"#54483d")}for(var x=0;x<8;x++){var y=-d+6+x%4*(2*d-12)/3,M=-p+6+Math.floor(x/4)*11;n.cyl(y,M,.3,.3,.8,3.3,"#54483d",6),n.cyl(y,M,2,2,3.3,3.8,"#efeadf",10),[0,1,2].forEach(function(S){var I=S*2.09+x;n.box(y+3.2*Math.cos(I)-.8,y+3.2*Math.cos(I)+.8,.8,2.4,M+3.2*Math.sin(I)-.8,M+3.2*Math.sin(I)+.8,"#6b7278")})}Ln(i,s,n.mesh(),"cafe"),Tv(i,e.field),n=new Fe;var E=e.bbq[0].map(function(S){return[i.vx(S[0]),i.vz(S[1])]}),w=function(S,I){var L=E[0][0]*(1-S)+E[1][0]*S,R=E[0][1]*(1-S)+E[1][1]*S,B=E[3][0]*(1-S)+E[2][0]*S,z=E[3][1]*(1-S)+E[2][1]*S;return[L*(1-I)+B*I,R*(1-I)+z*I]};[.18,.4,.62,.84].forEach(function(S,I){var L=w(S,.62);n.box(L[0]-5,L[0]+5,2.9,3.5,L[1]-1.7,L[1]+1.7,"#ffffff"),n.box(L[0]-4,L[0]-3.4,.8,2.9,L[1]-1,L[1]+1,"#c9c5bc"),n.box(L[0]+3.4,L[0]+4,.8,2.9,L[1]-1,L[1]+1,"#c9c5bc"),[-1,1].forEach(function(R){n.box(L[0]-4.6,L[0]+4.6,1.8,2.2,L[1]+R*3.3-.7,L[1]+R*3.3+.7,"#a0714a")}),I%2&&v(L[0],L[1])});function v(S,I){n.box(S-.2,S+.2,3,11,I-.2,I+.2,"#8d9398"),n.box(S-5,S+5,11,11.5,I-4,I+4,"#ffffff")}[.3,.52,.74].forEach(function(S){var I=w(S,.16);n.box(I[0]-3,I[0]+3,.8,4.2,I[1]-1.4,I[1]+1.4,"#7f7a72","#33363a"),n.box(I[0]+1.4,I[0]+2.8,4.2,10,I[1]-1.1,I[1]+.5,"#8e877d"),n.box(I[0]-2.4,I[0]+1,4.2,4.6,I[1]-1,I[1]+1,"#c2512a")});var b=n.mesh();b.userData={id:"bbq"},i.scene.add(b),i.register("bbq",b),s=Gn(i,{c:e.plaza,ang:0},0),n=new Fe,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var U=0;U<20;U++)if(U%5!==0){var T=U/20*6.2832,P=(U+1)/20*6.2832;n.slab([7.4*Math.cos(T),2.8,7.4*Math.sin(T)],[7.4*Math.cos(P),2.8,7.4*Math.sin(P)],[5.6*Math.cos(P),2.8,5.6*Math.sin(P)],[5.6*Math.cos(T),2.8,5.6*Math.sin(T)],1.8,"#9a6a44")}[[27,-20,.5],[31,-4,1.1]].forEach(function(S){var I=Math.cos(S[2])*5,L=Math.sin(S[2])*5;[-1,1].forEach(function(gt){n.bar([S[0]+gt*I,.8,S[1]+gt*L],[S[0]+gt*I*1.2,8,S[1]+gt*L*1.2],.5,"#6b4a33")});for(var R=0;R<6;R++){var B=function(gt){return[S[0]+I*(gt/3-1),3+3.2*Math.pow(gt/3-1,2),S[1]+L*(gt/3-1)]},z=B(R),G=B(R+1),q=-L/5*1.6,et=I/5*1.6;n.quad([z[0]+q,z[1],z[2]+et],[G[0]+q,G[1],G[2]+et],[G[0]-q,G[1],G[2]-et],[z[0]-q,z[1],z[2]-et],["#d97a36","#3f8f9a","#e2c24c"][Math.floor(S[2]*3)%3])}}),Ln(i,s,n.mesh()),e.cano.forEach(function(S,I){var L=Gn(i,S,0),R=new Fe,B=S.len/2+1.5,z=S.wid/2+2,G=12.4,q=Math.round(S.len/23);R.slab([-B,G+1.8,-z],[B,G+1.8,-z],[B,G+.4,z],[-B,G+.4,z],1,I?"#6b4f3c":"#5a4636","#2f3235");for(var et=0;et<=q;et++){var gt=-B+1+et*(2*B-2)/q;R.box(gt-.5,gt+.5,0,G+.6,-z+1,-z+2,"#2f3235"),R.box(gt-.5,gt+.5,0,G-.4,z-5,z-4,"#2f3235"),R.box(gt-.35,gt+.35,G-.9,G-.2,-z+1,z-.5,"#2f3235")}for(var Z=0;Z<2*B;Z+=5)R.quad([-B+Z,G+1.95,-z],[-B+Z+.4,G+1.95,-z],[-B+Z+.4,G+.55,z],[-B+Z,G+.55,z],"#4e392b");if(I){var mt=new Me(new vn(22,4.4),ie("#ffffff",{map:de(512,104,function(ot,Ot,dt){ot.fillStyle="#3a2c22",ot.fillRect(0,0,Ot,dt),ot.fillStyle="#fff",ot.font="700 74px Arial",ot.textAlign="center",ot.textBaseline="middle",ot.fillText("PARKING",Ot/2,dt*.54)},1,1,!0),side:ge}));mt.position.set(B+.6,G+2.6,0),mt.rotation.y=Math.PI/2,L.add(mt)}L.add(R.mesh())}),s=Gn(i,e.wash,0),n=new Fe,r=e.wash.len/2,a=e.wash.wid/2;var N="#4a3a30";n.box(-r,r,13,14.4,-a-1,a+2.4,N,"#6a6560"),n.box(-r-.6,r+.6,14.4,18,-a-1.6,a+3,"#3b2f28","#6f6a65"),[-r,0,r].forEach(function(S){n.box(S-.7,S+.7,0,13,-a,a,"#8d9398")}),n.box(-r,r,0,13,-a,-a+.8,"#a9b2b8"),[-r/2,r/2].forEach(function(S){n.box(S-6,S+6,11.4,12.4,-2,-1,"#e2b430"),n.box(S+5.6,S+7.2,0,6.4,a-5,a-3.4,"#1f6fd0"),n.quad([S-7,.75,-a+1],[S+7,.75,-a+1],[S+7,.75,a],[S-7,.75,a],"#9aa3a8")}),Ln(i,s,n.mesh(),"wash");var F=new Me(new vn(2*r,3.2),ie("#ffffff",{map:de(1024,96,function(S,I,L){S.fillStyle="#3b2f28",S.fillRect(0,0,I,L),S.fillStyle="#fff",S.font="700 54px Arial",S.textAlign="center",S.textBaseline="middle",S.fillText("SELF-SERVICE CAR WASH",I/2,L*.54)},1,1,!0)}));F.position.set(0,16.2,a+3.2),Ln(i,s,F,"wash"),Av(i,e.dogs)}function wv(i,t){var e=Gn(i,t,0),n=t.len/2,s=t.wid/2,r=10,a=27,o=new Fe,l=new De,c=(a-r)/s,h=-1,g=Math.sin(t.ang);h=g>=0?1:-1,[-1,1].forEach(function(_){o.quad([-n,0,_*s],[n,0,_*s],[n,r,_*s],[-n,r,_*s],"#f4f3ef");for(var u=0;u<4;u++){var f=-n+6+u*(2*n-12)/3;o.box(f-4,f+4,1,8.6,_*s-.1,_*s+.25*_,"#2b3a44")}}),o.quad([-h*n,0,-s],[-h*n,0,s],[-h*n,r,s],[-h*n,r,-s],"#f4f3ef"),o.tri([-h*n,r,-s],[-h*n,r,s],[-h*n,a,0],"#f4f3ef");var m=de(256,384,function(_,u,f){var x=_.createLinearGradient(0,0,0,f);x.addColorStop(0,"#5a7384"),x.addColorStop(1,"#22303a"),_.fillStyle=x,_.fillRect(0,0,u,f),_.fillStyle="#1d2023";for(var y=0;y<=u;y+=32)_.fillRect(y-2,0,5,f);_.fillRect(0,f*.62,u,6),_.fillStyle="#ffffff",_.font="700 34px Arial",_.textAlign="center",_.fillText("CAFE 43",u/2,f*.57),_.fillRect(u*.36,f*.7,u*.28,5),_.fillRect(u*.36,f*.7,5,f),_.fillRect(u*.64,f*.7,5,f)},1,1,!0),d=h*(n-1.2);l.quad([d,0,h*s],[d,0,-h*s],[d,r,-h*s],[d,r,h*s],[0,0],[1,0],[1,r/a],[0,r/a]),l.tri([d,r,h*s],[d,r,-h*s],[d,a,0],[0,r/a],[1,r/a],[.5,1]);var p=n+1.4;[-1,1].forEach(function(_){o.slab([-p,r-c*1.4,_*(s+1.4)],[p,r-c*1.4,_*(s+1.4)],[p,a+1,0],[-p,a+1,0],1.2,(_>0,"#565c62"),"#fbfbf8"),[-1,1].forEach(function(E){o.slab([E*p-.9,r-c*1.4+.3,_*(s+1.6)],[E*p+.9,r-c*1.4+.3,_*(s+1.6)],[E*p+.9,a+1.4,0],[E*p-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(E*p-.9,E*p+.9,0,r,_*(s+.6)-.8,_*(s+.6)+.8,"#fbfbf8")});for(var u=-n+2;u<n-5;u+=7.2)for(var f=0;f<2;f++){var x=.16+f*.4,y=x+.34,M=function(E,w){return[E,r-c*1.4+(a+1-r+c*1.4)*w+.5,_*(s+1.4)*(1-w)]};o.slab(M(u,x),M(u+6.4,x),M(u+6.4,y),M(u,y),.4,"#1f2d47","#c9ced2")}}),Ln(i,e,o.mesh(),"cafe"),Ln(i,e,l.mesh(ie("#ffffff",{map:m,roughness:.12,metalness:.4,side:ge})),"cafe")}function Tv(i,t){var e=Gn(i,t,0),n=t.len/2,s=t.wid/2,r=new De,a=new Fe,o=function(p,_,u,f){a.quad([p,1.1,u],[_,1.1,u],[_,1.1,f],[p,1.1,f],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-s+1.5,-s+1.5+l),o(-n+1.5,n-1.5,s-1.5-l,s-1.5),o(-n+1.5,-n+1.5+l,-s+1.5,s-1.5),o(n-1.5-l,n-1.5,-s+1.5,s-1.5),o(-l/2,l/2,-s+1.5,s-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,g=(c+1)/24*6.2832,m=function(p,_){return[p*Math.cos(_),1.1,p*Math.sin(_)]};a.quad(m(5,h),m(5,g),m(4.6,g),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(p){o(p*(n-9)-l/2,p*(n-9)+l/2,-6,6),[-6,6].forEach(function(_){o(Math.min(p*(n-9),p*(n-1.5)),Math.max(p*(n-9),p*(n-1.5)),_-l/2,_+l/2)}),[-4,4].forEach(function(_){a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,.8,9,_-.3,_+.3,"#ffffff")}),a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(p*(n-.6)-.15,p*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-s,n,-s],[n,-s,n,s],[n,s,-n,s],[-n,s,-n,-s]].forEach(function(p){var _=Math.hypot(p[2]-p[0],p[3]-p[1]),u=Math.round(_/12);Bf(r,[p[0],.8,p[1]],[p[2],.8,p[3]],17);for(var f=0;f<u;f++){var x=p[0]+(p[2]-p[0])*f/u,y=p[1]+(p[3]-p[1])*f/u;a.box(x-.35,x+.35,0,18.4,y-.35,y+.35,"#1f5a32")}a.box(Math.min(p[0],p[2])-.2,Math.max(p[0],p[2])+.2,17.6,18,Math.min(p[1],p[3])-.2,Math.max(p[1],p[3])+.2,"#1f5a32"),a.cyl(p[0],p[1],.5,.4,0,34,"#c5cace",6),a.box(p[0]-2,p[0]+2,33,35,p[1]-.6,p[1]+.6,"#eef1f2")}),Ln(i,e,a.mesh(),"sport");var d=r.mesh(i.net("#2c7a45",.55),!1);d.receiveShadow=!1,e.add(d)}function Bf(i,t,e,n){var s=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[s,0],[s,n/3],[0,n/3])}function Av(i,t){var e=Gn(i,t,0),n=t.len/2,s=t.wid/2,r=new Fe,a=new De,o="#2f3235";r.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,s-1],[-n+1,.95,s-1],"#c69b62"),r.quad([n*.42,.95,-s+1],[n-1,.95,-s+1],[n-1,.95,s*.1],[n*.42,.95,s*.1],"#d9b980");function l(f,x,y,M){sn(a,[f,.8,x],[y,.8,M],7),r.box(f-.35,f+.35,0,8.4,x-.35,x+.35,o),r.box(y-.35,y+.35,0,8.4,M-.35,M+.35,o)}l(-n,-s,n,-s),l(n,-s,n,s),l(-n,-s,-n,s),l(-n,s,-n*.1-3,s),l(-n*.1+3,s,n,s),l(-n*.1-3,s,-n*.1-3,s+5),l(-n*.1+3,s,-n*.1+3,s+5),l(n*.38,-s,n*.38,s*.14),l(n*.38+5,s*.14,n,s*.14),[[-n*.1,s],[-n*.1,s+5]].forEach(function(f){r.box(f[0]-3,f[0]+3,8.2,8.8,f[1]-.4,f[1]+.4,"#d9822b"),sn(a,[f[0]-2.4,.8,f[1]],[f[0]+2.4,.8,f[1]],6)}),r.box(-n+2,-n+11,10,10.7,-s+1.4,-s+6.6,"#b5432f"),[[-n+2.4,-s+1.8],[-n+10.6,-s+1.8],[-n+2.4,-s+6.2],[-n+10.6,-s+6.2]].forEach(function(f){r.box(f[0]-.3,f[0]+.3,.8,10,f[1]-.3,f[1]+.3,"#7a5233")}),r.box(-n+3,-n+10,2.4,2.9,-s+2,-s+3.6,"#a0714a");var c=-n*.62,h=s*.5;r.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),r.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),r.box(-n*.28,n*.02,3,3.5,s*.3,s*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(f){r.box(f-.3,f+.3,.8,3,s*.3+.2,s*.3+1,"#7a5233")}),[0,1,2].forEach(function(f){var x=-n*.25+f*4.4;r.box(x-.2,x+.2,.8,5,s*.62,s*.62+.4,"#ffffff"),r.box(x-.2,x+.2,.8,5,s*.62+4,s*.62+4.4,"#ffffff"),r.box(x-.15,x+.15,3,3.5,s*.62,s*.62+4.4,"#d8352a")});for(var g=0;g<6;g++)r.box(n*.14+g*1.8,n*.14+g*1.8+.35,.8,4.6,s*.5,s*.5+.35,g%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var d=m/8*3.1416,p=(m+1)/8*3.1416,_=function(f,x){return[f,.9+2*Math.sin(x),-s*.3+2*Math.cos(x)]};r.quad(_(-n*.3,d),_(n*.06,d),_(n*.06,p),_(-n*.3,p),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(f){r.cyl(f,-s*.5,1.4,1.4,.8,2,"#8a5a3a",8)}),r.box(n*.06,n*.06+5,3,6.4,s+.6,s+1,"#ffffff"),r.box(n*.06+.3,n*.06+4.7,5.4,6.1,s+1,s+1.1,"#2f9a4a"),[.2,4.5].forEach(function(f){r.box(n*.06+f,n*.06+f+.3,0,3.4,s+.7,s+1,o)}),r.box(-n*.34,-n*.34+1.4,.8,3.6,s-2.4,s-1,"#3c8f45"),[[-n,-s],[n,-s],[n,s],[-n,s]].forEach(function(f){r.cyl(f[0],f[1],.3,.3,0,15,o,6),r.box(f[0]-.8,f[0]+.8,15,16.4,f[1]-.8,f[1]+.8,"#fff3cf")}),Ln(i,e,r.mesh(),"dogs");var u=a.mesh(pa(o),!1);u.receiveShadow=!1,e.add(u)}function zf(i,t){for(var e=t.m33.poly,n=38,s=new Fe,r=new De,a=de(512,256,function(x,y,M){x.fillStyle="#eff0ee",x.fillRect(0,0,y,M),x.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<y;E+=42)x.fillRect(E,0,2,M);x.fillStyle="#2e9b4a",x.fillRect(0,0,y,M*.2),x.fillRect(0,M*.62,y,M*.035),x.fillStyle="#9a9d9f",x.fillRect(0,M*.92,y,M*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;r.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}s.poly(e.map(function(x){return[i.vx(x[0]),i.vz(x[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var g=i.vx(1300),m=i.vz(330),d=0;d<10;d++)s.box(g+30+d*34,g+44+d*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(x){s.box(g+x[0],g+x[0]+16,n-2,n+6,m+x[1],m+x[1]+11,"#a7abad")});var p=i.vz(521.5),_=i.vx(1480);s.box(_-40,_+40,0,27,p-2,p+7,"#2e9b4a"),s.box(_-33,_+33,0,19,p+6.6,p+7.4,"#3f5a68");for(var u=0;u<=6;u++)s.box(_-33+u*11-.4,_-33+u*11+.4,0,19,p+7.2,p+7.8,"#e9eceb");s.box(_-46,_+46,0,.8,p,p+16,"#cfcbc2","#d9d5cb");var f=de(1024,200,function(x,y,M){x.fillStyle="#2e9b4a",x.fillRect(0,0,y,M),x.fillStyle="#ffffff",x.textAlign="center",x.textBaseline="middle",x.font="800 140px Arial",x.fillText("33 \u043C\xB2",y*.25,M*.54),x.font="700 58px Arial",x.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",y*.68,M*.32),x.fillText("\u043C\u0435\u0442\u0440\u0438",y*.68,M*.7)},1,1,!0);[[_,33,p+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(x){var y=new Me(new vn(x[4],x[4]*.195),ie("#ffffff",{map:f,side:ge}));y.position.set(x[0],x[1],x[2]),y.rotation.y=x[3],y.userData={id:"m33"},i.scene.add(y),i.register("m33",y)}),[r.mesh(ie("#ffffff",{map:a,side:ge})),s.mesh()].forEach(function(x){x.userData={id:"m33",part:"m33"},i.scene.add(x),i.register("m33",x)})}function kf(i,t){var e=13,n=new Fe,s={},r={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(m,d,p){return de(128,64,function(_){if(_.fillStyle=m,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",p){_.fillRect(0,16,128,30),_.fillStyle=d,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var u=0;u<128;u+=21)_.fillRect(u,16,3,30)}else[10,74].forEach(function(f){_.fillStyle="#ffffff",_.fillRect(f,13,44,36),_.fillStyle=d,_.fillRect(f+3,16,18,30),_.fillRect(f+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return de(128,128,function(m){m.fillStyle="#e4e3dd",m.fillRect(0,0,128,128),m.fillStyle="#54707f",m.fillRect(0,16,128,34),m.fillStyle="#eef0ee";for(var d=0;d<128;d+=21)m.fillRect(d,14,5,38);m.fillStyle="#3d78b4",m.fillRect(0,100,128,7),m.fillStyle="#c9c7bf",m.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(m){for(var d=m.fl*e,p=m.poly,_=s[m.st]=s[m.st]||new De,u=p.map(function(Ft){return[i.vx(Ft[0]),i.vz(Ft[1])]}),f=m.st==="hall",x=0;x<u.length;x++){var y=u[x],M=u[(x+1)%u.length],E=Math.max(.4,Math.hypot(M[0]-y[0],M[1]-y[1])/(f?40:30)),w=f?1:m.fl;_.quad([y[0],0,y[1]],[M[0],0,M[1]],[M[0],d,M[1]],[y[0],d,y[1]],[0,0],[E,0],[E,w],[0,w])}if(m.st==="yellow"||f){var v=u[0],b=null,U=[0,1].map(function(Ft){return Math.hypot(u[(Ft+1)%4][0]-u[Ft][0],u[(Ft+1)%4][1]-u[Ft][1])});f&&(u=[u[0],u[1],u[5],u[6]]),m.id==="west"&&(u=u.slice(0,4)),m.id==="ne"&&(u=[u[0],u[1],u[2],u[3]]);var T=[0,1,2,3].map(function(Ft){return Math.hypot(u[(Ft+1)%4][0]-u[Ft][0],u[(Ft+1)%4][1]-u[Ft][1])}),P=T[0]+T[2]>T[1]+T[3]?0:1,N=function(Ft){return u[(Ft+P)%4]},F=[(N(0)[0]+N(3)[0])/2,(N(0)[1]+N(3)[1])/2],S=[(N(1)[0]+N(2)[0])/2,(N(1)[1]+N(2)[1])/2],I=f?7:6,L=function(Ft,it){return[Ft[0]+(Ft[0]-it[0])*.035,d+.2,Ft[1]+(Ft[1]-it[1])*.035]},R=[(F[0]+S[0])/2,(F[1]+S[1])/2];n.slab(L(N(0),R),L(N(1),R),[S[0],d+I,S[1]],[F[0],d+I,F[1]],.8,l[m.st]),n.slab(L(N(3),R),L(N(2),R),[S[0],d+I,S[1]],[F[0],d+I,F[1]],.8,l[m.st]),n.tri([N(0)[0],d,N(0)[1]],[N(3)[0],d,N(3)[1]],[F[0],d+I,F[1]],"#e8e0c8"),n.tri([N(1)[0],d,N(1)[1]],[N(2)[0],d,N(2)[1]],[S[0],d+I,S[1]],"#e8e0c8");for(var B=1;B<(f?14:9);B++){var z=B/(f?14:9),G=function(Ft,it){return[Ft[0]+(it[0]-Ft[0])*z,Ft[1]+(it[1]-Ft[1])*z]},q=G(N(0),N(1)),et=G(F,S),gt=G(N(3),N(2));n.bar([q[0],d+.5,q[1]],[et[0],d+I+.3,et[1]],.5,f?"#545b61":"#c9a24f"),n.bar([gt[0],d+.5,gt[1]],[et[0],d+I+.3,et[1]],.5,f?"#545b61":"#c9a24f")}}else if(n.poly(u,d-.1,d+2.2,"#d5d4ce",l[m.st]),m.st==="strip")for(var Z=1;Z<8;Z++){var mt=Z/8,ot=function(Ft,it){return[Ft[0]+(it[0]-Ft[0])*mt,Ft[1]+(it[1]-Ft[1])*mt]},Ot=ot(u[0],u[1]),dt=ot(u[3],u[2]);n.bar([Ot[0],d+3,Ot[1]],[dt[0],d+3,dt[1]],2.4,Z%2?"#c5cacd":"#737b82")}if(m.st!=="grey"||m.fl>1.5){var Xt=u[0],Te=u[1],Vt=(Xt[0]+Te[0])/2,ne=(Xt[1]+Te[1])/2;n.box(Vt-4.5,Vt+4.5,9.6,10.4,ne-5,ne+5,"#4a5158"),n.box(Vt-3,Vt+3,0,9,ne-1.2,ne+1.2,"#33414a")}}),Object.keys(s).forEach(function(m){var d=s[m].mesh(ie("#ffffff",{map:r[m],side:ge}));d.userData={id:c,part:"all"},i.scene.add(d),i.register(c,d)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function g(m,d,p,_){var u=Gn(i,m,0),f=new Fe,x=m.len/2,y=m.wid/2,M=function(I,L,R,B){f.quad([I,.95,R],[L,.95,R],[L,.95,B],[I,.95,B],"#f4f4f0")},E=_?.7:.45;f.quad([-x,.6,-y],[x,.6,-y],[x,.6,y],[-x,.6,y],d),p&&f.quad([-x+8,.75,-y+6],[x-8,.75,-y+6],[x-8,.75,y-6],[-x+8,.75,y-6],p);var w=x-(_?5:11),v=y-(_?5:9);if(M(-w,w,-v,-v+E),M(-w,w,v-E,v),M(-w,-w+E,-v,v),M(w-E,w,-v,v),_){M(-E/2,E/2,-v,v);for(var b=0;b<28;b++){var U=b/28*6.2832,T=(b+1)/28*6.2832,P=function(I,L){return[I*Math.cos(L),.95,I*Math.sin(L)]};f.quad(P(15,U),P(15,T),P(14.3,T),P(14.3,U),"#f4f4f0")}[-1,1].forEach(function(I){[-10,10].forEach(function(L){f.box(I*w-.4,I*w+.4,0,9,L-.4,L+.4,"#fff")}),f.box(I*w-.4,I*w+.4,8.4,9.2,-10.4,10.4,"#fff")})}else{M(-w,w,-v*.76,-v*.76+E),M(-w,w,v*.76-E,v*.76),[-w*.5,w*.5].forEach(function(I){M(I,I+E,-v*.76,v*.76)}),M(-w*.5,w*.5,-E/2,E/2),f.box(-.2,.2,.8,5,-v-2,v+2,"#33383c");var N=new De;[[-x,-y,x,-y],[x,-y,x,y],[x,y,-x,y],[-x,y,-x,-y]].forEach(function(I){Bf(N,[I[0],0,I[1]],[I[2],0,I[3]],14)});var F=N.mesh(i.net("#6d8f7a",.5),!1);u.add(F)}var S=f.mesh();u.add(S),S.userData={id:c,part:"all"},i.register(c,S)}g(t.port.tennis,"#a8543c","#b9603f",!1),g(t.port.foot[0],"#9aa57a",null,!0),g(t.port.foot[1],"#5f9a4e",null,!0)}function Gf(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],s=n.map(function(a,o){return de(512,256,function(l,c,h){var g=kn(31+o*7),m=c/4,d=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var p=0;p<4;p++)for(var _=0;_<4;_++){var u=p*m,f=_*d;if(p===1){l.fillStyle=a[2],l.fillRect(u+6,f,m-12,d),l.fillStyle=a[1],l.fillRect(u+10,f+d*.58,m-20,d*.36);var x=g()<.72;if(l.fillStyle=x?"#7f98a5":"#5a4a41",l.fillRect(u+12,f+6,m-24,d*.5),x){l.fillStyle="#f2f2ee";for(var y=0;y<=4;y++)l.fillRect(u+11+y*(m-24)/4,f+5,3,d*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(u+14,f+7,m*.2,d*.42)}}else{var M=p===3?62:48,E=u+(m-M)/2;l.fillStyle="#ffffff",l.fillRect(E-4,f+13,M+8,d-28);var w=l.createLinearGradient(0,f+15,0,f+d-17);w.addColorStop(0,"#a3b8c3"),w.addColorStop(1,"#465965"),l.fillStyle=w,l.fillRect(E,f+17,M,d-36),l.fillStyle="#ffffff",l.fillRect(E+M/2-1.5,f+14,3,d-30),g()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+M+6,f+d*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(u,f+d-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new Fe;o[a.pal]=new De;for(var c=n[a.pal],h=a.f*e+6,g=a.poly.map(function(_t){return[i.vx(_t[0]),i.vz(_t[1])]}),m=g.length,d=o[a.pal],p=0,_=0;_<m;_++){var u=g[_],f=g[(_+1)%m];p+=u[0]*f[1]-f[0]*u[1]}for(var x=0;x<m;x++){var y=g[x],M=g[(x+1)%m],E=Math.hypot(M[0]-y[0],M[1]-y[1]),w=Math.max(1,Math.round(E/15))/4;E<11?l.quad([y[0],0,y[1]],[M[0],0,M[1]],[M[0],h,M[1]],[y[0],h,y[1]],c[0]):d.quad([y[0],6,y[1]],[M[0],6,M[1]],[M[0],h,M[1]],[y[0],h,y[1]],[0,0],[w,0],[w,a.f/4],[0,a.f/4]),l.quad([y[0],0,y[1]],[M[0],0,M[1]],[M[0],6,M[1]],[y[0],6,y[1]],"#a79b8c");var v=(M[1]-y[1])/E*(p>0?1:-1),b=-(M[0]-y[0])/E*(p>0?1:-1);l.slab([y[0]+v*2,h+3.4,y[1]+b*2],[M[0]+v*2,h+3.4,M[1]+b*2],[M[0]-v*1.2,h+3.4,M[1]-b*1.2],[y[0]-v*1.2,h+3.4,y[1]-b*1.2],3.6,c[2]);var U=Math.max(1,Math.round(E/15));if(E>40)for(var T=1;T<U;T+=4){var P=(T+.1)/U,N=(T+.9)/U,F=function(_t,Gt){return[y[0]+(M[0]-y[0])*_t+v*Gt,y[1]+(M[1]-y[1])*_t+b*Gt]},S=F(P,0),I=F(P,3),L=F(N,3),R=F(N,0),B=(T+.1)/4,z=(T+.9)/4;d.quad([I[0],6,I[1]],[L[0],6,L[1]],[L[0],h-1,L[1]],[I[0],h-1,I[1]],[B,0],[z,0],[z,a.f/4],[B,a.f/4]),l.quad([S[0],6,S[1]],[I[0],6,I[1]],[I[0],h-1,I[1]],[S[0],h-1,S[1]],c[1]),l.quad([L[0],6,L[1]],[R[0],6,R[1]],[R[0],h-1,R[1]],[L[0],h-1,L[1]],c[1]),l.quad([S[0],h-1,S[1]],[I[0],h-1,I[1]],[L[0],h-1,L[1]],[R[0],h-1,R[1]],"#8d8f8f")}}var G=new On;g.forEach(function(_t,Gt){Gt?G.lineTo(_t[0],_t[1]):G.moveTo(_t[0],_t[1])});for(var q=new ki(G),et=q.attributes.position,gt=q.index.array,Z=0;Z<gt.length;Z+=3)l.tri([et.getX(gt[Z]),h,et.getY(gt[Z])],[et.getX(gt[Z+1]),h,et.getY(gt[Z+1])],[et.getX(gt[Z+2]),h,et.getY(gt[Z+2])],"#a6a6a2");for(var mt=0;mt<m;mt++){var ot=g[mt],Ot=g[(mt+1)%m],dt=Math.hypot(Ot[0]-ot[0],Ot[1]-ot[1]);if(!(dt<90))for(var Xt=-(Ot[1]-ot[1])/dt*(p>0?1:-1),Te=(Ot[0]-ot[0])/dt*(p>0?1:-1),Vt=0;Vt<Math.round(dt/95);Vt++){var ne=(Vt+.5)/Math.round(dt/95),Ft=ot[0]+(Ot[0]-ot[0])*ne+Xt*24,it=ot[1]+(Ot[1]-ot[1])*ne+Te*24;ch(g,Ft,it)&&ch(g,Ft+10,it+8)&&ch(g,Ft-10,it-8)&&l.box(Ft-8,Ft+8,h,h+9,it-6,it+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(_t){if(_t[3]===a.id){var Gt=i.vx(_t[0]),Ht=i.vz(_t[1]),pe=Math.cos(_t[2]),_e=Math.sin(_t[2]),oe=function(Y,Ie){return[Gt+pe*Y-_e*Ie,Ht+_e*Y+pe*Ie]};l.poly([oe(3,-5),oe(9,-5),oe(9,5),oe(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([oe(3,-3.2),oe(3.4,-3.2),oe(3.4,3.2),oe(3,3.2)],0,8.4,"#5a4336"),l.poly([oe(.5,-5),oe(9,-5),oe(9,5),oe(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var Et=[i.put(o[a.pal].mesh(ie("#ffffff",{map:s[a.pal],side:ge,roughness:.85}))),i.put(l.mesh())],yt=g.map(function(_t){return _t[0]}),At=g.map(function(_t){return _t[1]});i.cityB.push({m:Et,o:1,min:[Math.min.apply(0,yt)-6,0,Math.min.apply(0,At)-6],max:[Math.max.apply(0,yt)+6,h+8,Math.max.apply(0,At)+6]})});var r=new Fe;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);r.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){r.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),r.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),r.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){r.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),r.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),r.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(r.mesh())}function ch(i,t,e){for(var n=!1,s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(D,k){return(k||document).querySelector(D)},e=function(D,k){return Array.prototype.slice.call((k||document).querySelectorAll(D))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=t("[data-gp-viewport]",i),r=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),g=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),d={},p=null,_=null,u="all",f=function(){},x=function(){};c.forEach(function(D){d[D.getAttribute("data-gp-obj")]=D.getAttribute("data-status")||""});var y;try{y=new _l({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{y=null}if(!y||!y.getContext()){i.classList.add("is-nogl"),nt(null);return}var M=g.matches||(navigator.hardwareConcurrency||8)<=4;y.setPixelRatio(Math.min(window.devicePixelRatio||1,M?1.6:2)),y.outputColorSpace=on,y.toneMapping=ea,y.toneMappingExposure=1,y.shadowMap.enabled=!0,y.shadowMap.type=hs,y.setClearColor(0,0),y.domElement.className="gp__gl",y.domElement.setAttribute("aria-hidden","true"),s.insertBefore(y.domElement,s.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:y.info,get scene(){return w},get camera(){return b},get controls(){return P},view:function(D,k,W,J,K){var Q=new H(D,0,k);P.target.copy(Q),b.position.set(D+W*Math.sin(K)*Math.sin(J),W*Math.cos(K),k+W*Math.sin(K)*Math.cos(J)),P.update(),q=!0},tile:function(D,k,W,J,K,Q){y.setPixelRatio(1),y.setSize(K,Q,!1),b.aspect=D/k,b.setViewOffset(D,k,W,J,K,Q),b.updateProjectionMatrix(),y.render(w,b);var xt=y.domElement.toDataURL("image/png");return b.clearViewOffset(),b.updateProjectionMatrix(),xt},quality:function(){U.shadow.mapSize.set(8192,8192),U.shadow.map&&U.shadow.map.dispose(),U.shadow.map=null,y.shadowMap.needsUpdate=!0},project:function(D,k){b.aspect=D/k,b.clearViewOffset(),b.updateProjectionMatrix(),w.updateMatrixWorld(!0);var W={parts:{},pins:{},tags:{},dirs:{}},J=new H;function K(Q){return Q.project(b),[+((Q.x*.5+.5)*D).toFixed(1),+((-Q.y*.5+.5)*k).toFixed(1)]}return Object.keys(R).forEach(function(Q){R[Q].forEach(function(xt){if(!(xt.isInstancedMesh||!xt.geometry||!xt.geometry.attributes.position))for(var at=Q+"|"+(xt.userData.part||Q),st=xt.geometry.attributes.position,pt=W.parts[at]=W.parts[at]||[],Jt=Math.max(1,Math.floor(st.count/400)),St=0;St<st.count;St+=Jt)J.fromBufferAttribute(st,St).applyMatrix4(xt.matrixWorld),pt.push(K(J))})}),Object.keys(B).forEach(function(Q){W.pins[Q]=K(B[Q].clone())}),Object.keys(z).forEach(function(Q){W.tags[Q]=K(z[Q].clone())}),Object.keys(N.extdir||{}).forEach(function(Q){var xt=N.extdir[Q],at=B.b41.clone(),st=B.b41.clone();st.x+=xt[0]*400,st.z+=xt[1]*400;var pt=K(at),Jt=K(st);W.dirs[Q]=+Math.atan2(Jt[1]-pt[1],Jt[0]-pt[0]).toFixed(3)}),W}});var E=new jt("#e4ebef"),w=new os;w.fog=new Cr(E,4200,10500);var v=new nr(y);w.environment=v.fromScene(new El,.04).texture,w.environmentIntensity=.5;var b=new fn(30,1,10,16e3);w.add(new qr(14543350,6251088,.75));var U=new Qr(16772300,2.9);U.position.set(-1250,1150,900),U.castShadow=!0,U.shadow.mapSize.set(M?2048:4096,M?2048:4096);var T=U.shadow.camera;T.left=-2700,T.right=2700,T.top=1500,T.bottom=-1500,T.near=100,T.far=5200,U.shadow.bias=-3e-4,U.shadow.normalBias=2.2,w.add(U),w.add(U.target);var P=new bl(b,y.domElement);P.enableDamping=!0,P.dampingFactor=.09,P.minDistance=160,P.maxDistance=5200,P.minPolarAngle=.12,P.maxPolarAngle=1.25,P.zoomToCursor=!0,P.zoomSpeed=1.2,y.domElement.style.touchAction="pan-y";var N,F,S,I=1600,L=[],R={},B={},z={},G=e(".gp-tag",i),q=!0;function et(D,k,W,J,K,Q){return function(xt,at,st){var pt=kn(K||3);xt.fillStyle=D,xt.fillRect(0,0,at,st);for(var Jt=0;Jt<W;Jt++){var St=(pt()-.5)*k;xt.fillStyle="rgba("+(St>0?"255,255,255,":"0,0,0,")+Math.abs(St).toFixed(3)+")",xt.fillRect(pt()*at,pt()*st,J*(.5+pt()),J*(.5+pt()))}Q&&Q(xt,at,st,pt)}}function gt(D,k,W,J){return et(D,.12,900,2,9,function(K,Q,xt){K.strokeStyle=k,K.lineWidth=1.5;for(var at=0;at<=xt;at+=J)K.beginPath(),K.moveTo(0,at),K.lineTo(Q,at),K.stroke();for(var st=0;st*J<xt;st++)for(var pt=st%2*W/2;pt<=Q;pt+=W)K.beginPath(),K.moveTo(pt,st*J),K.lineTo(pt,st*J+J),K.stroke()})}var Z={};function mt(){Z.grass=de(256,256,et("#80a458",.2,5e3,2.2,5),1/70,1/70),Z.meadow=de(1024,1024,et("#84a259",.15,26e3,2.4,6,function(D,k,W,J){for(var K=0;K<46;K++){var Q=J()*k,xt=J()*W,at=60+J()*190,st=J(),pt=D.createRadialGradient(Q,xt,0,Q,xt,at),Jt=st<.35?"166,170,98":st<.7?"110,146,72":"132,160,84";pt.addColorStop(0,"rgba("+Jt+",.5)"),pt.addColorStop(1,"rgba("+Jt+",0)");for(var St=-k;St<=k;St+=k)for(var Tt=-W;Tt<=W;Tt+=W)D.save(),D.translate(St,Tt),D.fillStyle=pt,D.fillRect(Q-at,xt-at,at*2,at*2),D.restore()}}),1,1),Z.asphalt=de(256,256,et("#5f6368",.14,6e3,1.6,8),1/60,1/60),Z.road=de(256,256,et("#5f6368",.14,6e3,1.6,8),1/60,1/60),Z.paving=de(256,256,gt("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),Z.deck=de(256,256,gt("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),Z.sand=de(256,256,et("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),Z.court=de(256,256,et("#3fae4a",.07,1500,2,11,function(D,k,W){D.fillStyle="rgba(255,255,255,.09)";for(var J=0;J<k;J+=64)D.fillRect(J,0,32,W)}),1/36,1/36),Z.lawn=de(256,256,et("#7ba453",.2,5e3,2,15),1,1),Z.wood=de(256,256,et("#b08a62",.12,2500,2,16,function(D,k,W){D.fillStyle="rgba(70,45,25,.35)";for(var J=0;J<W;J+=21)D.fillRect(0,J,k,2)}),1,1),Z.stone=de(256,256,gt("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),Z.curb=de(32,32,et("#d3cfc6",.06,60,2,21),1,1),Z.dirt=de(256,256,et("#bfa980",.18,6e3,2.4,17),1,1),Z.dogs=de(256,256,et("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(D){Z[D].repeat.set(1,1)}),Z.gravel=de(256,256,et("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function ot(D){return D-F}function Ot(D){return-(D-S)}function dt(D){return D-S}function Xt(D){var k=new On;return D.forEach(function(W,J){J?k.lineTo(ot(W[0]),Ot(W[1])):k.moveTo(ot(W[0]),Ot(W[1]))}),k}function Te(D,k){var W=Xt(D);return(k||[]).forEach(function(J){var K=new bi;J.forEach(function(Q,xt){xt?K.lineTo(ot(Q[0]),Ot(Q[1])):K.moveTo(ot(Q[0]),Ot(Q[1]))}),W.holes.push(K)}),W}function Vt(D,k,W){if(!D.length)return null;var J=new ki(D);J.rotateX(-Math.PI/2);var K=new Me(J,k);return K.position.y=W,K.receiveShadow=!0,w.add(K),K}function ne(D,k,W,J){var K=[];D.forEach(function(at){var st=ot(at[0]),pt=dt(at[1]),Jt=ot(at[2]),St=dt(at[3]),Tt=Jt-st,fe=St-pt,xe=Math.hypot(Tt,fe)||1,qt=-fe/xe*k/2,he=Tt/xe*k/2;K.push(st+qt,W,pt+he,Jt+qt,W,St+he,Jt-qt,W,St-he,st+qt,W,pt+he,Jt-qt,W,St-he,st-qt,W,pt-he)});var Q=new ze;Q.setAttribute("position",new ce(K,3)),Q.computeVertexNormals();var xt=new Me(Q,J);return xt.receiveShadow=!0,w.add(xt),xt}var Ft={},it={},Et=null,yt=function(){return 0},At={TX:Z,vx:ot,vz:dt,lite:M,brick:!M,get scene(){return w},get cx(){return F},get cy(){return S},gy:function(D,k){return yt(D,k)},put:function(D){return D&&w.add(D),D},register:function(D,k){A(D,k)},anchor:function(D,k,W,J){B[D]=new H(k,W,J)},net:function(D,k){return Et=Et||de(64,64,function(W){W.clearRect(0,0,64,64),W.strokeStyle="#fff",W.lineWidth=5;for(var J=0;J<=64;J+=32)W.beginPath(),W.moveTo(J,0),W.lineTo(J,64),W.stroke(),W.beginPath(),W.moveTo(0,J),W.lineTo(64,J),W.stroke()},1,1),ie(D,{map:Et,transparent:!0,opacity:k,depthWrite:!1,side:ge})},roofTex:function(D){return Ft[D]=Ft[D]||(D==="seam"?de(128,128,function(k,W,J){k.fillStyle="#ffffff",k.fillRect(0,0,W,J);for(var K=0;K<W;K+=32)k.fillStyle="rgba(0,0,0,.35)",k.fillRect(K,0,3,J),k.fillStyle="rgba(255,255,255,.6)",k.fillRect(K+3,0,2,J)},1,1):de(256,256,function(k,W,J){var K=kn(4);k.fillStyle="#f4f2ee",k.fillRect(0,0,W,J);for(var Q=0;Q<16;Q++)for(var xt=0;xt<12;xt++)k.fillStyle="rgba(0,0,0,"+(K()*.13).toFixed(3)+")",k.fillRect(xt*21.3+Q%2*10,Q*16,20,15);k.fillStyle="rgba(0,0,0,.16)";for(var at=0;at<J;at+=16)k.fillRect(0,at,W,2)},1,1))},numTex:function(D){return it[D]=it[D]||de(256,192,function(k,W,J){k.clearRect(0,0,W,J),k.fillStyle="#c4161c",k.font="900 170px Arial, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(D,W/2,J*.54)},1,1,!0)}};function _t(D){N=D,F=D.center[0],S=D.center[1],oh.aniso=Math.min(8,y.capabilities.getMaxAnisotropy()),yt=Af(D.tin),U.target.position.set(ot(1e3),0,150),U.position.copy(U.target.position).add(new H(-1050,1450,1e3)),mt(),ve(D),Ut(D),ke(D),Rf(At,D),If(At,D),Cf(At,D),D.water.forEach(function(J){var K=Vt([Xt(J.q)],ie("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),J.z+1.15);K.userData={id:J.id,flat:!0,base:new jt("#2fa6cc")},A(J.id,K)});var k=D.water[0],W=new Fe;k.q.forEach(function(J,K){var Q=k.q[(K+1)%4];W.bar([ot(J[0]),k.z+1.1,dt(J[1])],[ot(Q[0]),k.z+1.1,dt(Q[1])],1.6,"#f4f1ea")}),w.add(W.mesh()),Tf(At,D.houses),Uf(At,D),Of(At,D),zf(At,D),kf(At,D),Gf(At,D),Df(At,D),Pf(At,D),Lf(At,D),Nf(At,D),te(D),re(D),Object.keys(D.anchors).forEach(function(J){var K=D.anchors[J];B[J]=new H(ot(K[0]),K[2],dt(K[1]))}),Object.keys(D.tags).forEach(function(J){var K=D.tags[J];z[J]=new H(ot(K[0]),K[2],dt(K[1]))})}var Gt=null;function Ht(D){var k=Gt.wl;if(D<=k[0][1])return k[0][0];for(var W=1;W<k.length;W++)if(D<=k[W][1]){var J=(D-k[W-1][1])/(k[W][1]-k[W-1][1]);return k[W-1][0]+J*(k[W][0]-k[W-1][0])}return k[k.length-1][0]}function pe(D){var k=Gt.H,W=Gt.B,J=Gt.C;if(D<=0)return-k-4-Math.min(-D,300)*.06;if(D<=W)return-k-4+6*D/W;if(D<=W+J){var K=(D-W)/J;return K=K*K*(3-2*K),-k+2+(k-2)*K}return 0}var _e=-7e3,oe=8200,Y=-4600,Ie=5600;function ve(D){Gt=D.coast;for(var k=Gt.B+Gt.C,W=[],J=Y;J<=Ie;J+=30)W.push(J);var K=new On;W.forEach(function(cn,ts){var es=ot(Ht(cn)+k),Ve=-dt(cn);ts?K.lineTo(es,Ve):K.moveTo(es,Ve)}),K.lineTo(ot(oe),-dt(Ie)),K.lineTo(ot(oe),-dt(Y));var Q=Z.meadow.clone();Q.repeat.set(1/900,1/900),Q.needsUpdate=!0,Vt([K],ie("#ffffff",{map:Q}),-.6);var xt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],at=[],st=[],pt=[],Jt=[],St=new jt,Tt=kn(77),fe=new jt("#e8d6a6"),xe=new jt("#c9b78c"),qt=new jt("#5f8c8a"),he=new jt("#c4a273"),Ge=new jt("#7f8d52"),Ae=new jt("#8aa35b");W.forEach(function(cn){var ts=Ht(cn),es=Math.sin(cn/37)*.5+Math.sin(cn/13.7+1.3)*.5;xt.forEach(function(Ve){var ur=pe(Ve);if(Ve>Gt.B&&Ve<k&&(ur+=es*2.2*Math.sin(Math.PI*(Ve-Gt.B)/Gt.C)),at.push(ot(ts+Ve),ur,dt(cn)),pt.push((ts+Ve)/60,cn/60),Ve<-60)St.copy(qt).lerp(xe,Math.max(0,(Ve+900)/840)*.6);else if(Ve<Gt.B*.62)St.copy(xe).lerp(fe,Math.max(0,(Ve+60)/(60+Gt.B*.62)));else if(Ve<Gt.B+4)St.copy(fe);else if(Ve<k-4){var Vf=(Ve-Gt.B)/Gt.C,Hf=Math.sin(Ve*.9+cn*.004)*.5+.5;St.copy(he).lerp(Ge,Vf>.78?.75:.12+.2*Hf+(Tt()-.5)*.15)}else St.copy(Ae);st.push(St.r,St.g,St.b)})});for(var Pe=xt.length,Xe=0;Xe<W.length-1;Xe++)for(var an=0;an<Pe-1;an++){var hi=Xe*Pe+an,jn=hi+1,$t=hi+Pe,be=$t+1;Jt.push(hi,$t,jn,jn,$t,be)}var Yt=new ze;if(Yt.setAttribute("position",new ce(at,3)),Yt.setAttribute("color",new ce(st,3)),Yt.setAttribute("uv",new ce(pt,2)),Yt.setIndex(Jt),Yt.computeVertexNormals(),Yt.attributes.normal.getY(0)<0){for(var Ee=0;Ee<Jt.length;Ee+=3){var pn=Jt[Ee+1];Jt[Ee+1]=Jt[Ee+2],Jt[Ee+2]=pn}Yt.setIndex(Jt),Yt.computeVertexNormals()}Z.terr=Z.terr||de(256,256,et("#ffffff",.12,6e3,1.8,41),1,1);var Ze=new Me(Yt,ie("#ffffff",{vertexColors:!0,map:Z.terr}));Ze.receiveShadow=!0,w.add(Ze);var Dn=de(256,256,function(cn,ts,es){cn.fillStyle="#ffffff",cn.fillRect(0,0,ts,es);for(var Ve=kn(5),ur=0;ur<140;ur++)cn.fillStyle="rgba(255,255,255,"+(.25+Ve()*.3)+")",cn.globalAlpha=1,cn.fillStyle=Ve()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",cn.fillRect(Ve()*ts,Ve()*es,10+Ve()*40,1.5+Ve()*2)},1/140,1/140),Qn=new vn(14e3,Ie-Y);Qn.rotateX(-Math.PI/2);for(var Qi=Qn.attributes.uv,ui=0;ui<Qi.count;ui++)Qi.setXY(ui,Qi.getX(ui)*14e3,Qi.getY(ui)*(Ie-Y));var xs=new Me(Qn,ie("#2a7fb0",{map:Dn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));xs.position.set(ot(Ht(400)-7e3+20),-Gt.H-.5,dt((Y+Ie)/2)),xs.renderOrder=2,w.add(xs);for(var ys=[],hh=Gt.B*.58,Vn=Y;Vn<Ie;Vn+=30){var Al=Ht(Vn)+hh,Rl=Ht(Vn+30)+hh,Cl=2.2+Math.sin(Vn/50)*1.2,Ms=-Gt.H-.25;ys.push(ot(Al-Cl),Ms,dt(Vn),ot(Rl-Cl),Ms,dt(Vn+30),ot(Rl+1),Ms,dt(Vn+30),ot(Al-Cl),Ms,dt(Vn),ot(Rl+1),Ms,dt(Vn+30),ot(Al+1),Ms,dt(Vn))}var Il=new ze;Il.setAttribute("position",new ce(ys,3)),Il.computeVertexNormals();var uh=new Me(Il,ie("#ffffff",{transparent:!0,opacity:.7,side:ge,depthWrite:!1}));uh.renderOrder=3,w.add(uh)}function Ne(D){var k={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"]}[D];return de(256,256,et(k[0],.12,4e3,1.6,D.length*7,function(W,J,K,Q){for(var xt=0;xt<K;xt+=8)W.fillStyle=k[1],W.fillRect(0,xt,J,3),W.fillStyle=k[2],W.fillRect(0,xt+4,J,2);if(D==="yellow"||D==="flower")for(var at=0;at<900;at++)W.fillStyle=D==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",W.fillRect(Q()*J,Math.floor(Q()*K/8)*8+1,2,2);if(D==="steppe")for(var st=0;st<400;st++)W.fillStyle=Q()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",W.fillRect(Q()*J,Q()*K,3,3)}),1/150,1/150)}function Ut(D){var k={};D.fields.forEach(function(W){(k[W.k]=k[W.k]||[]).push(Xt(W.o))}),Object.keys(k).forEach(function(W){Vt(k[W],ie("#ffffff",{map:Ne(W)}),-.3)})}function ke(D){var k=D.descent;if(k){var W=Ht(k.y),J=k.x0-W,K=k.x1-W,Q=30,xt=(J-K)/Q,at=new nn(xt+.6,2.2,k.w);at.translate(0,-1.1,0);var st=new Je(at,ie("#e9e5dc",{roughness:.8}),Q),pt=new nn(xt+.6,4.5,1.4);pt.translate(0,.6,0);for(var Jt=new Je(pt,ie("#cfcac0"),Q*2),St=new Oe,Tt=0;Tt<Q;Tt++){var fe=J-(Tt+.5)*xt,xe=pe(fe)+.9;St.position.set(ot(W+fe),xe,dt(k.y)),St.rotation.set(0,0,0),St.updateMatrix(),st.setMatrixAt(Tt,St.matrix),[-1,1].forEach(function(qt,he){St.position.set(ot(W+fe),xe,dt(k.y+qt*(k.w/2+.7))),St.updateMatrix(),Jt.setMatrixAt(Tt*2+he,St.matrix)})}st.castShadow=st.receiveShadow=Jt.castShadow=!0,w.add(st),w.add(Jt),A("sea-descent",st),st.userData={id:"sea-descent"}}}function te(D){var k=kn(21);function W($t){for(var be=[],Yt=0;Yt<$t;Yt++){var Ee=.5+k()*.32,pn=new Xr(Ee,1);pn.deleteAttribute("normal"),pn.deleteAttribute("uv"),pn=bf(pn),pn.translate((k()-.5)*.75,(k()-.35)*.6,(k()-.5)*.75),be.push(pn)}for(var Ze=Zi(be),Dn=Ze.attributes.position,Qn=0;Qn<Dn.count;Qn++){var Qi=Dn.getX(Qn),ui=Dn.getY(Qn),xs=Dn.getZ(Qn),ys=1+.09*Math.sin(Qi*9.1+ui*4.3)*Math.cos(xs*7.7-ui*3.1);Dn.setXYZ(Qn,Qi*ys,ui*ys,xs*ys)}return Ze.computeVertexNormals(),Ze}function J(){return Zi([new zi(.45,.42,8).translate(0,.5,0),new zi(.38,.36,8).translate(0,.68,0),new zi(.28,.3,8).translate(0,.84,0),new zi(.15,.22,7).translate(0,.98,0)])}var K=D.trees,Q=K.filter(function($t){return!$t[3]}),xt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],at=K.filter(function($t){return $t[3]===1}),st=K.filter(function($t){return $t[3]===2||$t[3]===4}),pt=K.filter(function($t){return $t[3]===3}),Jt=at.filter(function($t,be){return be%10>-1}),St=at.filter(function($t,be){return be%10<0}),Tt=new Oe,fe=new jt,xe=new Si(.5,.75,1,6);xe.translate(0,.5,0);var qt=new Je(xe,ie("#5a4431"),K.length-st.length),he=new Je(W(5),ie("#ffffff",{roughness:.95}),Q.length),Ge=new Je(W(2),ie("#ffffff",{roughness:.95}),St.length),Ae=new Je(J(),ie("#ffffff",{roughness:.95,flatShading:!0}),Jt.length),Pe=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Xe=0;Q.forEach(function($t,be){var Yt=$t[2]*1.25,Ee=6+Yt*.7;Tt.position.set(ot($t[0]),yt($t[0],$t[1]),dt($t[1])),Tt.rotation.set(0,be*1.7,0),Tt.scale.set(Yt*.12,Ee,Yt*.12),Tt.updateMatrix(),qt.setMatrixAt(Xe++,Tt.matrix),Tt.position.y+=Ee+Yt*.7,Tt.scale.set(Yt,Yt*1.05,Yt),Tt.updateMatrix(),he.setMatrixAt(be,Tt.matrix),he.setColorAt(be,fe.set(xt[be*7%xt.length]))}),St.forEach(function($t,be){var Yt=19+$t[2]*2.3,Ee=6.4+$t[2]*.6;Tt.position.set(ot($t[0]),yt($t[0],$t[1]),dt($t[1])),Tt.rotation.set(0,be*2.3,0),Tt.scale.set(Ee*.09,Yt*.86,Ee*.09),Tt.updateMatrix(),qt.setMatrixAt(Xe++,Tt.matrix),Tt.position.y+=Yt-Ee*.5,Tt.scale.set(Ee,Ee*.8,Ee),Tt.updateMatrix(),Ge.setMatrixAt(be,Tt.matrix),Ge.setColorAt(be,fe.set(Pe[be*3%Pe.length]))}),Jt.forEach(function($t,be){var Yt=22+$t[2]*3,Ee=$t[2]*1.6;Tt.position.set(ot($t[0]),yt($t[0],$t[1]),dt($t[1])),Tt.rotation.set(0,be*2.1,0),Tt.scale.set(Ee*.07,Yt*.5,Ee*.07),Tt.updateMatrix(),qt.setMatrixAt(Xe++,Tt.matrix),Tt.position.y+=-Yt*.12,Tt.scale.set(Ee,Yt,Ee),Tt.updateMatrix(),Ae.setMatrixAt(be,Tt.matrix),Ae.setColorAt(be,fe.set(Pe[be*5%Pe.length]))});var an=new Je(W(3),ie("#ffffff",{roughness:1}),st.length),hi=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];st.forEach(function($t,be){var Yt=$t[2]*1.25;Tt.position.set(ot($t[0]),($t[4]===void 0?yt($t[0],$t[1]):$t[4])+Yt*.42,dt($t[1])),Tt.rotation.set(0,be*1.3,0),Tt.scale.set(Yt,Yt*.72,Yt),Tt.updateMatrix(),an.setMatrixAt(be,Tt.matrix),an.setColorAt(be,fe.set($t[3]===4?xt[be%xt.length]:hi[be*3%hi.length]))});var jn=new Je(W(4),ie("#ffffff",{roughness:.95}),pt.length);pt.forEach(function($t,be){var Yt=$t[2]*1.1,Ee=8;Tt.position.set(ot($t[0]),yt($t[0],$t[1]),dt($t[1])),Tt.rotation.set(0,be*2.7,0),Tt.scale.set(Yt*.1,Ee,Yt*.1),Tt.updateMatrix(),qt.setMatrixAt(Xe++,Tt.matrix),Tt.position.y+=Ee+Yt*1.9,Tt.scale.set(Yt*.62,Yt*2.5,Yt*.62),Tt.updateMatrix(),jn.setMatrixAt(be,Tt.matrix),jn.setColorAt(be,fe.set(xt[be*5%xt.length]))}),[qt,he,Ge,Ae,an,jn].forEach(function($t){$t.castShadow=!0,$t.receiveShadow=!0,w.add($t)})}function re(D){if(!D.cars.length)return;function k(St,Tt,fe){var xe=new On;St.forEach(function(he,Ge){Ge?xe.lineTo(he[0],he[1]):xe.moveTo(he[0],he[1])});var qt=new Wr(xe,{depth:Tt,bevelEnabled:!!fe,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return qt.translate(0,0,-Tt/2),qt}var W=Zi([k([[-13.4,1.4],[-13.6,4.2],[-12.2,5.4],[-5.4,5.9],[8.6,5.9],[12.8,5.2],[13.6,3.8],[13.4,1.4]],9.6,!0),k([[-3.2,8.6],[5.2,8.6],[5.2,9.3],[-3.2,9.3]],9.4,!1)].map(function(St){return St.toNonIndexed&&St.index?St.toNonIndexed():St})),J=k([[-6.2,5.9],[-3.4,8.7],[5.4,8.7],[8.8,5.9]],9.8,!1),K=Zi([[-8.4,-4.4],[8.4,-4.4],[-8.4,4.4],[8.4,4.4]].map(function(St){return new Si(2.1,2.1,1.8,12).rotateX(Math.PI/2).translate(St[0],2.1,St[1]).toNonIndexed()})),Q=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],xt=new Je(W,ie("#ffffff",{roughness:.3,metalness:.5}),D.cars.length),at=new Je(J,ie("#26323b",{roughness:.08,metalness:.7,envMapIntensity:1.6}),D.cars.length),st=new Je(K,ie("#1b1d20"),D.cars.length),pt=new Oe,Jt=new jt;D.cars.forEach(function(St,Tt){pt.position.set(ot(St[0]),yt(St[0],St[1])+.4,dt(St[1])),pt.rotation.set(0,-St[2],0),pt.scale.set(.74,.8,.76);var fe=Math.cos(St[2]),xe=Math.sin(St[2]);pt.rotation.z=Math.atan2(yt(St[0]+fe*8,St[1]+xe*8)-yt(St[0]-fe*8,St[1]-xe*8),16),pt.rotation.order="YXZ",pt.updateMatrix(),xt.setMatrixAt(Tt,pt.matrix),at.setMatrixAt(Tt,pt.matrix),st.setMatrixAt(Tt,pt.matrix),xt.setColorAt(Tt,Jt.set(Q[St[3]]))}),[xt,at,st].forEach(function(St){St.castShadow=!0,w.add(St)})}function O(D,k){for(var W=0,J=0,K=0,Q=0,xt=D.length;Q<xt;Q++){var at=D[Q],st=D[(Q+1)%xt],pt=at[0]*st[1]-st[0]*at[1];W+=pt,J+=(at[0]+st[0])*pt,K+=(at[1]+st[1])*pt}return Math.abs(W)<1e-6?(J=D[0][0],K=D[0][1]):(J/=3*W,K/=3*W),new H(ot(J),k,dt(K))}function A(D,k){(R[D]=R[D]||[]).push(k),L.push(k)}var $=0,vt=0;function ft(){return{w:s.clientWidth,h:s.clientHeight}}function Rt(){var D=ft();y.setSize(D.w,D.h,!1),b.aspect=D.w/D.h,Lt(),q=!0}function Lt(){var D=ft();$>.5?b.setViewOffset(D.w+$,D.h,$,0,D.w,D.h):b.clearViewOffset(),b.updateProjectionMatrix()}var lt=.3,ht=.9,Ct=new H(Math.sin(ht)*Math.sin(lt),Math.cos(ht),Math.sin(ht)*Math.cos(lt)),V=-1060,ut=3230;function rt(){var D=ft(),k=D.w/D.h,W=Math.tan($n.degToRad(b.fov/2)),J=(ut-V)/2,K=(J+40)/(W*k),Q=620/W;return{target:new H(ot((V+ut)/2),0,-40),dist:Math.min(P.maxDistance,Math.max(K,Q))}}var Dt=new H(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function wt(){return m.matches?{target:new H(ot(260),0,600-S),dist:g.matches?2900:2500,dir:Dt}:rt()}function It(){var D=wt();Mt(D.target,D.dist,D.dir||Ct)}function Kt(D){P.target.copy(D.target),b.position.copy(D.target).addScaledVector(D.dir||Ct,D.dist),b.lookAt(D.target),P.update(),q=!0}var ee=null;function Mt(D,k,W){var J=W||b.position.clone().sub(P.target).normalize(),K={t:P.target.clone(),p:b.position.clone()},Q={t:D.clone(),p:D.clone().addScaledVector(J,k)};if(n){P.target.copy(Q.t),b.position.copy(Q.p),P.update(),q=!0;return}ee={from:K,to:Q,t0:performance.now(),dur:950}}function Qt(D){return D<.5?4*D*D*D:1-Math.pow(-2*D+2,3)/2}function me(){var D=P.target,k=$n.clamp(D.x,ot(-1500),ot(4300)),W=$n.clamp(D.z,-900,1500);if(k!==D.x||W!==D.z||D.y!==0){var J=new H(k-D.x,-D.y,W-D.z);D.add(J),b.position.add(J)}}function zt(D){var k=new Rn;return(R[D]||[]).forEach(function(W){k.expandByObject(W)}),k}var Re={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function Ye(D){var k=zt(D);if(k.isEmpty()){if(B[D])var W=Re[D];Mt(new H(B[D].x,0,B[D].z),W?340:520,W&&new H(Math.sin(W[1])*Math.sin(W[0]),Math.cos(W[1]),Math.sin(W[1])*Math.cos(W[0])));return}var J=k.getCenter(new H);J.y=0;var K=k.getSize(new H),Q=Re[D],xt=$n.clamp(Math.max(K.x,K.z)*2.4+(Q?220:260),Q?300:380,1500);Mt(J,xt,Q&&new H(Math.sin(Q[1])*Math.sin(Q[0]),Math.cos(Q[1]),Math.sin(Q[1])*Math.cos(Q[0])))}function Sn(D){var k=b.position.distanceTo(P.target)*D;Mt(P.target.clone(),$n.clamp(k,P.minDistance,P.maxDistance))}var ma=1300,rn=new H,ga=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],_s=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],_a=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40]];function oi(D,k){var W=k.getBoundingClientRect(),J=[],K=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(st){var pt=st.getBoundingClientRect();pt.width&&J.push([pt.left-W.left,pt.top-W.top,pt.right-W.left,pt.bottom-W.top])});for(var Q=J.length,xt=D.filter(function(st){return/gp-pin--(built|building|soon)/.test(st.el.className)&&!st.el.classList.contains("is-active")}),at=0;at<3;at++)xt.forEach(function(st,pt){for(var Jt=pt+1;Jt<xt.length;Jt++){var St=xt[Jt],Tt=St.x-st.x,fe=St.y-st.y,xe=Math.hypot(Tt,fe)||1,qt=Math.min(st.el.offsetHeight,St.el.offsetHeight)+1-xe;qt<=0||(Tt*=qt/xe/2,fe*=qt/xe/2,st.x-=Tt,st.y-=fe,St.x+=Tt,St.y+=fe,st.mv=St.mv=1)}});return xt.forEach(function(st){st.mv&&(st.el.style.transform="translate3d("+st.x.toFixed(1)+"px,"+st.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),D.forEach(function(st){if(st.el.classList.contains("gp-pin--ext")){K.push(st);return}if(getComputedStyle(st.el).visibility==="visible"){var pt=st.el.offsetWidth,Jt=st.el.offsetHeight;J.push([st.x-pt/2,st.y-Jt/2,st.x+pt/2,st.y+Jt/2])}}),K.sort(function(st,pt){return ga.indexOf(st.el.getAttribute("data-gp-open"))-ga.indexOf(pt.el.getAttribute("data-gp-open"))}),K.forEach(function(st){var pt=st.el;pt.classList.contains("is-collapsed")||(pt._w=pt.offsetWidth,pt._h=pt.offsetHeight);for(var Jt=pt._w||120,St=pt._h||36,Tt=0,fe=0,xe=!0,qt=0;qt<_s.length&&xe;qt++){Tt=_s[qt][0]*Jt,fe=_s[qt][1];var he=[st.x+Tt-Jt/2-3,st.y+fe-St/2-3,st.x+Tt+Jt/2+3,st.y+fe+St/2+3];xe=he[0]<0||he[1]<0||he[2]>W.width||he[3]>W.height||J.some(function(Yt){return he[0]<Yt[2]&&he[2]>Yt[0]&&he[1]<Yt[3]&&he[3]>Yt[1]})}var Ge=!1,Ae=pt.querySelector(".gp-pin__dir")?33:20;if(xe&&st.alts){var Pe=function(Yt,Ee,pn){return!(Yt[0]-Ee<0||Yt[1]-pn<0||Yt[0]+Ee>W.width||Yt[1]+pn>W.height||J.some(function(Ze){return Yt[0]-Ee<Ze[2]&&Yt[0]+Ee>Ze[0]&&Yt[1]-pn<Ze[3]&&Yt[1]+pn>Ze[1]}))},Xe=st.alts().sort(function(Yt,Ee){return Math.hypot(Yt[0]-st.x,Yt[1]-st.y)-Math.hypot(Ee[0]-st.x,Ee[1]-st.y)}),an=Xe.filter(function(Yt){return Pe(Yt,Jt/2+3,St/2+3)})[0];xe=!an,an=an||Xe.filter(function(Yt){return Pe(Yt,22,20)})[0],an?(Tt=an[0]-st.x,fe=an[1]-st.y):Ge=!0}else if(xe){Tt=fe=0;var hi=function(Yt,Ee,pn){var Ze=[st.x+Yt-Ae,st.y+Ee-18,st.x+Yt+Ae,st.y+Ee+18];return Ze[0]<0||Ze[1]<0||Ze[2]>W.width||Ze[3]>W.height||J.slice(0,pn).some(function(Dn){return Ze[0]<Dn[2]&&Ze[2]>Dn[0]&&Ze[1]<Dn[3]&&Ze[3]>Dn[1]})},jn=_a.filter(function(Yt){return!hi(Yt[0],Yt[1],J.length)})[0];jn?(Tt=jn[0],fe=jn[1]):Ge=hi(0,0,Q)}if(pt.classList.toggle("is-off",Ge),!Ge){pt.classList.contains("is-collapsed")!==xe&&pt.classList.toggle("is-collapsed",xe),(Tt||fe)&&(pt.style.transform="translate3d("+(st.x+Tt).toFixed(1)+"px,"+(st.y+fe).toFixed(1)+"px,0) translate(-50%,-50%)");var $t=xe?Ae*2-2:Jt,be=xe?34:St;J.push([st.x+Tt-$t/2,st.y+fe-be/2,st.x+Tt+$t/2,st.y+fe+be/2])}}),J}var Ki=new H,li=new H;function va(){var D=ft(),k=b.position.distanceTo(P.target),W=null,J=[];B.b41&&(Ki.copy(B.b41).project(b),W={x:(Ki.x*.5+.5)*D.w,y:(-Ki.y*.5+.5)*D.h}),i.classList.toggle("is-detail",k<ma),l.forEach(function(Q){var xt=B[Q.getAttribute("data-gp-open")];if(xt){rn.copy(xt).project(b);var at=(rn.x*.5+.5)*D.w,st=(-rn.y*.5+.5)*D.h,pt=rn.z>1||at<-40||at>D.w+40||st<-40||st>D.h+40,Jt=Q.getAttribute("data-gp-open")==="sea"&&N.seaAlt;Jt&&(pt=rn.z>1),Q.classList.toggle("is-off",pt),pt||(Q.style.transform="translate3d("+at.toFixed(1)+"px,"+st.toFixed(1)+"px,0) translate(-50%,-50%)",Q.classList.contains("is-dim")||J.push({el:Q,x:at,y:st,alts:Jt?function(){return N.seaAlt.map(function(Tt){return rn.set(ot(Tt[0]),Tt[2],dt(Tt[1])).project(b),[(rn.x*.5+.5)*D.w,(-rn.y*.5+.5)*D.h,rn.z]}).filter(function(Tt){return Tt[2]<1})}:null}));var St=W&&!pt&&N.extdir&&N.extdir[Q.getAttribute("data-gp-open")];St&&(li.copy(B.b41),li.x+=St[0]*400,li.z+=St[1]*400,li.project(b),Q.style.setProperty("--rot",Math.atan2(-li.y*.5*D.h-W.y+.5*D.h,(li.x*.5+.5)*D.w-W.x).toFixed(3)+"rad"))}});var K=oi(J,s)||[];G.forEach(function(Q){var xt=z[Q.getAttribute("data-tag")];if(xt){rn.copy(xt).project(b);var at=(rn.x*.5+.5)*D.w,st=(-rn.y*.5+.5)*D.h,pt=(Q._w=Q.offsetWidth||Q._w||120)/2+8,Jt=rn.z>1||at<pt||at>D.w-pt||st<14||st>D.h-14||K.some(function(St){return at-pt<St[2]&&at+pt>St[0]&&st-9<St[3]&&st+9>St[1]});Q.classList.toggle("is-off",Jt),Jt||(Q.style.transform="translate3d("+at.toFixed(1)+"px,"+st.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var $i=new jt("#25b1ce");function Ri(D){return u==="all"||(d[D]||"").split(" ").indexOf(u)>-1}function vs(){Object.keys(R).forEach(function(D){var k=Ri(D),W=D===_?.42:D===p?.26:0;R[D].forEach(function(J){(Array.isArray(J.material)?J.material:[J.material]).forEach(function(K){if(J.userData.flat?K.color.copy(J.userData.base).lerp($i,W?W+.25:0):K.emissive.copy($i).multiplyScalar(W*.1),J.userData.keep||K.userData.tr){J.visible=k;return}K.transparent!==!k&&(K.transparent=!k,K.needsUpdate=!0),K.opacity=k?1:.16,K.depthWrite=k}),J.castShadow=k&&!J.userData.flat&&!J.userData.keep})}),l.forEach(function(D){D.classList.toggle("is-dim",!Ri(D.getAttribute("data-gp-open")))}),q=!0}var Ci=new cs,xa=new bt,ci=null,Ii=null;function ya(D){var k=y.domElement.getBoundingClientRect();xa.set((D.clientX-k.left)/k.width*2-1,-((D.clientY-k.top)/k.height)*2+1),Ci.setFromCamera(xa,b);for(var W=Ci.intersectObjects(L,!1),J=0;J<W.length;J++){var K=W[J].object.userData.id;if(K&&Ri(K))return K}return null}y.domElement.addEventListener("pointerdown",function(D){ci={x:D.clientX,y:D.clientY},ee=null}),y.domElement.addEventListener("pointermove",function(D){D.pointerType!=="mouse"||D.buttons||(Ii=D)}),y.domElement.addEventListener("pointerleave",function(){Ii=null,cr(null)}),y.domElement.addEventListener("pointerup",function(D){if(!ci||Math.hypot(D.clientX-ci.x,D.clientY-ci.y)>6){ci=null;return}ci=null;var k=ya(D);k?f(k):g.matches||x()});function cr(D){D!==p&&(p&&ji(p,"is-hover",!1),p=D,D&&ji(D,"is-hover",!0),y.domElement.style.cursor=D?"pointer":"",vs())}function ji(D,k,W){c.concat(l).forEach(function(J){var K=J.getAttribute("data-gp-obj")||J.getAttribute("data-gp-open");K===D&&J.classList.toggle(k,W)})}var hr;function C(){o.classList.add("is-visible"),clearTimeout(hr),hr=setTimeout(function(){o.classList.remove("is-visible")},2200)}s.addEventListener("wheel",function(D){P.enableZoom=!!(D.ctrlKey||D.metaKey),P.enableZoom?ee=null:C()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(D){(D.ctrlKey||D.metaKey)&&(D.preventDefault(),!(D.target===y.domElement||!D.isTrusted)&&(P.enableZoom=!0,ee=null,y.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:D.deltaX,deltaY:D.deltaY,deltaMode:D.deltaMode,clientX:D.clientX,clientY:D.clientY,ctrlKey:D.ctrlKey,metaKey:D.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1}),s.addEventListener("touchstart",function(D){P.enableZoom=!0,D.touches.length===1&&C()},{passive:!0,capture:!0}),s.addEventListener("keydown",function(D){var k=D.key,W=b.position.distanceTo(P.target)*.12,J=new H().subVectors(P.target,b.position).setY(0).normalize(),K=new H(-J.z,0,J.x),Q=null;if(k==="ArrowUp")Q=J.multiplyScalar(W);else if(k==="ArrowDown")Q=J.multiplyScalar(-W);else if(k==="ArrowLeft")Q=K.multiplyScalar(-W);else if(k==="ArrowRight")Q=K.multiplyScalar(W);else if(k==="+"||k==="="){Sn(.7),D.preventDefault();return}else if(k==="-"||k==="_"){Sn(1.4),D.preventDefault();return}else if(k==="0"){It(),D.preventDefault();return}Q&&(D.preventDefault(),Mt(P.target.clone().add(Q),b.position.distanceTo(P.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){Sn(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){Sn(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",It);var X=t("[data-gp-fullscreen]",i);X&&document.fullscreenEnabled&&i.requestFullscreen&&(X.hidden=!1,X.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){X.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function nt(D){function k(K,Q){var xt=c.filter(function(st){return st.getAttribute("data-gp-obj")===K})[0];if(xt){_&&ji(_,"is-active",!1),_=K,ji(K,"is-active",!0);var at=t("[data-gp-info]",xt).cloneNode(!0);at.hidden=!1,at.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(at),r.hidden=!1,r.scrollTop=0,D&&(vt=g.matches?0:r.offsetWidth+32,D.paint(),Q&&Q.fly&&D.flyTo(K)),Q&&Q.focus&&t("[data-gp-close]",r).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+K)}}function W(){if(!_)return null;ji(_,"is-active",!1);var K=_;return _=null,r.hidden=!0,vt=0,D&&D.paint(),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),K}f=k,x=W,t("[data-gp-close]",r).addEventListener("click",function(){var K=W(),Q=K&&t('.gp-obj[data-gp-obj="'+K+'"] .gp-obj__btn');Q&&g.matches&&Q.focus({preventScroll:!0})}),document.addEventListener("keydown",function(K){K.key==="Escape"&&_&&!document.querySelector("dialog[open]")&&W()}),l.forEach(function(K){var Q=K.getAttribute("data-gp-open");K.addEventListener("click",function(){k(Q)}),K.addEventListener("mouseenter",function(){D&&D.hover(Q)}),K.addEventListener("mouseleave",function(){D&&D.hover(null)})}),c.forEach(function(K){var Q=K.getAttribute("data-gp-obj");t(".gp-obj__btn",K).addEventListener("click",function(){k(Q,{fly:!0,focus:g.matches});var xt=i.getBoundingClientRect().top;(xt<0||xt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),K.addEventListener("mouseenter",function(){D&&D.hover(Q)}),K.addEventListener("mouseleave",function(){D&&D.hover(null)})}),h.forEach(function(K){K.addEventListener("click",function(){u=K.getAttribute("data-gp-filter"),h.forEach(function(Q){var xt=Q===K;Q.classList.toggle("is-active",xt),Q.setAttribute("aria-pressed",String(xt))}),c.forEach(function(Q){Q.classList.toggle("is-dim",!Ri(Q.getAttribute("data-gp-obj")))}),_&&!Ri(_)&&W(),D&&D.paint(),i.classList.toggle("is-infra",u==="infra"),D&&u==="infra"&&D.overview()})});var J=decodeURIComponent(location.hash.slice(1));J&&d.hasOwnProperty(J)&&setTimeout(function(){k(J,{fly:!0})},400)}var j=!0;new IntersectionObserver(function(D){j=D[0].isIntersecting,j&&(q=!0)}).observe(i),new ResizeObserver(Rt).observe(s),P.addEventListener("change",function(){q=!0});var tt=new yi,Pt=new Rn,Wt=new H,Nt=new H,Bt=new H;function Zt(){var D=P.target,k=b.position.distanceTo(D),W=k*Math.tan($n.degToRad(b.fov/2))*b.aspect;Nt.set(1,0,0).applyQuaternion(b.quaternion),(At.cityB||[]).forEach(function(J){var K=!1;if(k<1700&&D.z<J.max[2]-60){Pt.min.fromArray(J.min),Pt.max.fromArray(J.max);for(var Q=-4;Q<=4&&!K;Q++)if(Bt.copy(D).addScaledVector(Nt,Q*W*.2),Bt.y=12,!Pt.containsPoint(Bt)){tt.origin.copy(b.position),tt.direction.subVectors(Bt,b.position);var xt=tt.direction.length();tt.direction.normalize(),K=Pt.containsPoint(b.position)||!!tt.intersectBox(Pt,Wt)&&Wt.distanceTo(b.position)<xt}}var at=K?.03:1;Math.abs(J.o-at)<.01&&J.o===at||(J.o=Math.abs(J.o-at)<.02||n?at:J.o+(at-J.o)*.2,J.m.forEach(function(st){var pt=J.o<1;st.material.transparent!==pt&&(st.material.transparent=pt,st.material.needsUpdate=!0),st.material.opacity=J.o,st.material.depthWrite=!pt}),q=!0)})}function le(D){if(requestAnimationFrame(le),!!j){if(ee){var k=Math.min(1,(D-ee.t0)/ee.dur),W=Qt(k);P.target.lerpVectors(ee.from.t,ee.to.t,W),b.position.lerpVectors(ee.from.p,ee.to.p,W),k>=1&&(ee=null),q=!0}Math.abs($-vt)>.5?($+=(vt-$)*(n?1:.18),Lt(),q=!0):$!==vt&&($=vt,Lt(),q=!0),P.update()&&(q=!0),me(),Ii&&(cr(ya(Ii)),Ii=null),q&&(q=!1,Zt(),y.render(w,b),va())}}fetch(i.getAttribute("data-gp-src")).then(function(D){return D.json()}).then(function(D){_t(D),Rt(),Kt(wt()),vs(),i.classList.add("is-ready"),nt({paint:vs,flyTo:Ye,hover:function(k){cr(k)},flyToPoint:function(k,W,J){Mt(new H(k,0,W),J)},overview:function(){var k=rt();Mt(k.target,k.dist,Ct)}}),requestAnimationFrame(le)}).catch(function(){i.classList.add("is-nogl"),nt(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
