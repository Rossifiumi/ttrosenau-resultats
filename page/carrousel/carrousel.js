(()=>{var Nu=0,Qc=1,Uu=2;var Fs=1,Fu=2,Rr=3,vs=0,In=1,Kt=2,ji=0,ys=1,Pn=2,eh=3,th=4,Ra=5;var Os=100,Ou=101,Bu=102,zu=103,Gu=104,Ia=200,hl=201,ku=202,Vu=203,nh=204,Bs=205,Hu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,Ro=0,Io=1,Po=2,fr=3,Lo=4,Do=5,No=6,Uo=7,ul=0,ju=1,Qu=2,Oi=0,ih=1,sh=2,rh=3,ah=4,oh=5,lh=6,Pa=7;var ch=300,Qi=301,Ms=302,La=303,Da=304,$i=1e3,Pi=1001,Fo=1002,tn=1003,dl=1004;var hh=1005;var Hn=1006,ed=1007;var zs=1008;var $n=1009,uh=1010,dh=1011,Ir=1012,fl=1013,wi=1014,qn=1015,Un=1016,pl=1017,ml=1018,Gs=1020,fh=35902,ph=35899,mh=1021,gh=1022,Ai=1023,Di=1026,Bi=1027,gl=1028,xl=1029,Ss=1030,_l=1031;var vl=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,Tl=36196,wl=37492,Al=37496,El=37488,Cl=37489,Ba=37490,Rl=37491,Il=37808,Pl=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,Gl=37818,kl=37819,Vl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,za=36285,Jl=36286;var ta=2300,Oo=2301,Eo=2302,kc=2303,Vc=2400,Hc=2401,Wc=2402;var td=3200;var Ga=0,nd=1,es="",An="srgb",na="srgb-linear",ia="linear",Lt="srgb";var Co=7680;var id=519,sd=512,rd=513,ad=514,xh=515,od=516,ld=517,_h=518,vh=519,yh=35044;var Mh="300 es",di=2e3,pr=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var mf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mf.Float16Array=Float16Array);function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=sa("canvas");return i.style.display="block",i}var Kh={},mr=null;function ra(...i){let e="THREE."+i.shift();mr?mr("log",e,...i):console.log(e,...i)}function hd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=hd(i);let e="THREE."+i.shift();if(mr)mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=hd(i);let e="THREE."+i.shift();if(mr)mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fi(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,ct(...i))}function ud(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dd={[Ro]:Ro,[Po]:No,[Lo]:Lo,[fr]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:fr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,aa=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function xf(i,e){return(i%e+e)%e}function pc(i,e,t){return(1-t)*i+t*e}function $l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Eh=class Eh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var ue=Eh,si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],x=r[a+2],_=r[a+3];if(d!==_||l!==f||c!==u||h!==x){let p=l*f+c*u+h*x+d*_;p<0&&(f=-f,u=-u,x=-x,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+f*o,c=c*m+u*o,h=h*m+x*o,d=d*m+_*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+x*o,d=d*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],x=r[a+3];return e[t]=o*x+h*d+l*u-c*f,e[t+1]=l*x+h*f+c*d-o*u,e[t+2]=c*x+h*u+o*f-l*d,e[t+3]=h*x-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"YXZ":this._x=f*h*d+c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"ZXY":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d-f*u*x;break;case"ZYX":this._x=f*h*d-c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d+f*u*x;break;case"YZX":this._x=f*h*d+c*u*x,this._y=c*u*d+f*h*x,this._z=c*h*x-f*u*d,this._w=c*h*d-f*u*x;break;case"XZY":this._x=f*h*d-c*u*x,this._y=c*u*d-f*h*x,this._z=c*h*x+f*u*d,this._w=c*h*d+f*u*x;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var B=Ch,mc=new B,jh=new si,Rh=class Rh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],x=n[8],_=s[0],p=s[3],m=s[6],v=s[1],S=s[4],M=s[7],T=s[2],y=s[5],g=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*S+l*y,r[6]=a*m+o*M+l*g,r[1]=c*_+h*v+d*T,r[4]=c*p+h*S+d*y,r[7]=c*m+h*M+d*g,r[2]=f*_+u*v+x*T,r[5]=f*p+u*S+x*y,r[8]=f*m+u*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,x=t*d+n*f+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var mt=Rh,gc=new mt,Qh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var wt=_f();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=sa("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vf=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var yf=0,_c=new B,Wn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=Hn,a=zs,o=Ai,l=$n,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=bs(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=ch;Wn.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],x=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(u+1)/2,T=(m+1)/2,y=(h+f)/4,g=(d+_)/4,b=(x+p)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var Dt=Ih,zo=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends Wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cl=class cl{constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,x,_,p)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,x,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,x=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+x*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=x+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,x=c*h,_=c*d;t[0]=f+_*o,t[4]=x*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-x,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,x=c*h,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=x+u*o,t[1]=u+x*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*d,x=o*h,_=o*d;t[0]=l*h,t[4]=x*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=_-f*d,t[8]=x*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+x,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*l,u=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-x,t[2]=x*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,Sf)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),os.crossVectors(n,ti),os.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),os.crossVectors(n,ti)),os.normalize(),Ja.crossVectors(ti,os),s[0]=os.x,s[4]=Ja.x,s[8]=ti.x,s[1]=os.y,s[5]=Ja.y,s[9]=ti.y,s[2]=os.z,s[6]=Ja.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],x=n[2],_=n[6],p=n[10],m=n[14],v=n[3],S=n[7],M=n[11],T=n[15],y=s[0],g=s[4],b=s[8],R=s[12],E=s[1],I=s[5],U=s[9],P=s[13],z=s[2],H=s[6],J=s[10],L=s[14],G=s[3],X=s[7],$=s[11],te=s[15];return r[0]=a*y+o*E+l*z+c*G,r[4]=a*g+o*I+l*H+c*X,r[8]=a*b+o*U+l*J+c*$,r[12]=a*R+o*P+l*L+c*te,r[1]=h*y+d*E+f*z+u*G,r[5]=h*g+d*I+f*H+u*X,r[9]=h*b+d*U+f*J+u*$,r[13]=h*R+d*P+f*L+u*te,r[2]=x*y+_*E+p*z+m*G,r[6]=x*g+_*I+p*H+m*X,r[10]=x*b+_*U+p*J+m*$,r[14]=x*R+_*P+p*L+m*te,r[3]=v*y+S*E+M*z+T*G,r[7]=v*g+S*I+M*H+T*X,r[11]=v*b+S*U+M*J+T*$,r[15]=v*R+S*P+M*L+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],x=e[3],_=e[7],p=e[11],m=e[15],v=l*u-c*f,S=o*u-c*d,M=o*f-l*d,T=a*u-c*h,y=a*f-l*h,g=a*d-o*h;return t*(_*v-p*S+m*M)-n*(x*v-p*T+m*y)+s*(x*S-_*T+m*g)-r*(x*M-_*y+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],x=e[12],_=e[13],p=e[14],m=e[15],v=t*o-n*a,S=t*l-s*a,M=t*c-r*a,T=n*l-s*o,y=n*c-r*o,g=s*c-r*l,b=h*_-d*x,R=h*p-f*x,E=h*m-u*x,I=d*p-f*_,U=d*m-u*_,P=f*m-u*p,z=v*P-S*U+M*I+T*E-y*R+g*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return e[0]=(o*P-l*U+c*I)*H,e[1]=(s*U-n*P-r*I)*H,e[2]=(_*g-p*y+m*T)*H,e[3]=(f*y-d*g-u*T)*H,e[4]=(l*E-a*P-c*R)*H,e[5]=(t*P-s*E+r*R)*H,e[6]=(p*M-x*g-m*S)*H,e[7]=(h*g-f*M+u*S)*H,e[8]=(a*U-o*E+c*b)*H,e[9]=(n*E-t*U-r*b)*H,e[10]=(x*y-_*M+m*v)*H,e[11]=(d*M-h*y-u*v)*H,e[12]=(o*R-a*I-l*b)*H,e[13]=(t*I-n*R+s*b)*H,e[14]=(_*S-x*T-p*v)*H,e[15]=(h*T-d*S+f*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,x=r*d,_=a*h,p=a*d,m=o*d,v=l*c,S=l*h,M=l*d,T=n.x,y=n.y,g=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+M)*T,s[2]=(x-S)*T,s[3]=0,s[4]=(u-M)*y,s[5]=(1-(f+m))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(x+S)*g,s[9]=(p-v)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===di)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===di)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===pr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};cl.prototype.isMatrix4=!0;var Et=cl,Js=new B,vi=new Et,Mf=new B(0,0,0),Sf=new B(1,1,1),os=new B,Ja=new B,ti=new B,tu=new Et,nu=new si,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bf=0,iu=new B,$s=new si,Wi=new Et,$a=new B,Hr=new B,Tf=new B,wf=new si,su=new B(1,0,0),ru=new B(0,1,0),au=new B(0,0,1),ou={type:"added"},Af={type:"removed"},Ks={type:"childadded",child:null},vc={type:"childremoved",child:null},yc=!0,Mc=!0,Vt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new pi,n=new si,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new mt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Hr,$a,this.up):Wi.lookAt($a,Hr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Wi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=e}};Vt.DEFAULT_UP=new B(0,1,0);var tt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&f>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=xf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sc(a,r,e+1/3),this.g=Sc(a,r,e),this.b=Sc(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return wt.workingToColorSpace(Dn.copy(this),e),Math.round(St(Dn.r*255,0,255))*65536+Math.round(St(Dn.g*255,0,255))*256+Math.round(St(Dn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=An){wt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Es),yi.s===0&&(yi.h=Es.h),Es.s===0&&(Es.h=yi.h);let n=pc(yi.h,Es.h,t),s=pc(yi.s,Es.s,t),r=pc(yi.l,Es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Be;Be.NAMES=md;var Ui=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new B,Xi=new B,bc=new B,qi=new B,js=new B,Qs=new B,lu=new B,Tc=new B,wc=new B,Ac=new B,Ec=new Dt,Cc=new Dt,Rc=new Dt,_r=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Xi.subVectors(n,t),bc.subVectors(e,t);let a=Mi.dot(Mi),o=Mi.dot(Xi),l=Mi.dot(bc),c=Xi.dot(Xi),h=Xi.dot(bc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-u-x,x,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),Tc.subVectors(e,n);let l=js.dot(Tc),c=Qs.dot(Tc);if(l<=0&&c<=0)return t.copy(n);wc.subVectors(e,s);let h=js.dot(wc),d=Qs.dot(wc);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(js,a);Ac.subVectors(e,r);let u=js.dot(Ac),x=Qs.dot(Ac);if(x>=0&&u<=x)return t.copy(r);let _=u*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Qs,o);let p=h*x-u*d;if(p<=0&&d-h>=0&&u-x>=0)return lu.subVectors(r,s),o=(d-h)/(d-h+(u-x)),t.copy(s).addScaledVector(lu,o);let m=1/(p+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(r,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wr),ja.subVectors(this.max,Wr),er.subVectors(e.a,Wr),tr.subVectors(e.b,Wr),nr.subVectors(e.c,Wr),!Ic(Cf,er,tr,nr,ja)))return!1;ls.subVectors(tr,er),cs.subVectors(nr,tr),Cs.subVectors(er,nr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return Ic(t,er,tr,nr,ja)?(Qa.crossVectors(ls,cs),t=[Qa.x,Qa.y,Qa.z],Ic(t,er,tr,nr,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new B,new B,new B,new B,new B,new B,new B,new B],Si=new B,Ka=new mi,er=new B,tr=new B,nr=new B,ls=new B,cs=new B,Cs=new B,Wr=new B,ja=new B,Qa=new B,Rs=new B,Cf=[1,0,0,0,1,0,0,0,1];function Ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pn=new B,eo=new ue,Rf=0,ln=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pd(e,this.array)}};var vr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},If=new mi,Xr=new B,Pc=new B,us=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):If.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Pc)),this.expandByPoint(Xr.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pf=0,ui=new Et,Lc=new Vt,ir=new B,ni=new mi,qr=new mi,Ri=new B,to=new B,no=new B,Ut=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,ni.min),no.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(ni.min,qr.min),no.addVectors(ni.max,qr.max),ni.expandByPoint(to),ni.expandByPoint(no)):(ni.expandByPoint(qr.min),ni.expandByPoint(qr.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(e,c),Ri.add(ir)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new B,l[R]=new B;let h=new B,d=new B,f=new B,u=new ue,x=new ue,_=new ue,p=new B,m=new B;function v(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),f.fromBufferAttribute(n,I),u.fromBufferAttribute(r,R),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),d.sub(h),f.sub(h),x.sub(u),_.sub(u);let U=1/(x.x*_.y-_.x*x.y);isFinite(U)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(U),m.copy(f).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(U),o[R].add(p),o[E].add(p),o[I].add(p),l[R].add(m),l[E].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],U=I.start,P=I.count;for(let z=U,H=Math.min(e.count,U+P);z<H;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new B,T=new B,y=new B,g=new B;function b(R){y.fromBufferAttribute(s,R),g.copy(y);let E=o[R];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,E);let U=T.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,u=e.count;f<u;f+=3){let x=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,x=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)f[x++]=c[u++]}return new ln(f,h,d)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new B,Mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pd(e,this.data.array)}},Dc=new B,Lf=new B,Df=new mt,ii=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dc.subVectors(n,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Df.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nf=0,Fi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ys,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=Bs,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sr=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,Yr=new B,rr=new B,ar=new B,or=new ue,Zr=new ue,gd=new Et,io=new B,Jr=new B,so=new B,hu=new ue,Nc=new ue,uu=new ue,ha=class extends Vt{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Mr(n,3,0,!1)),sr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ro(io.set(-.5,-.5,0),ar,a,rr,s,r),ro(Jr.set(.5,-.5,0),ar,a,rr,s,r),ro(so.set(.5,.5,0),ar,a,rr,s,r),hu.set(0,0),Nc.set(1,0),uu.set(1,1);let o=e.ray.intersectTriangle(io,Jr,so,!1,Yr);if(o===null&&(ro(Jr.set(-.5,.5,0),ar,a,rr,s,r),Nc.set(0,1),o=e.ray.intersectTriangle(io,so,Jr,!1,Yr),o===null))return;let l=e.ray.origin.distanceTo(Yr);l<e.near||l>e.far||t.push({distance:l,point:Yr.clone(),uv:_r.getInterpolation(Yr,io,Jr,so,hu,Nc,uu,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ro(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zr.x=r*or.x-s*or.y,Zr.y=s*or.x+r*or.y):Zr.copy(or),i.copy(e),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(gd)}var Zi=new B,Uc=new B,ao=new B,oo=new B,ko=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uc.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(Uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),d,f,u,x;if(h>0)if(d=a*l-o,f=a*o-l,x=r*h,d>=0)if(f>=-x)if(f<=x){let _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uc).addScaledVector(ao,f),u}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,x=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),y=Math.abs(h),g,b,R,E,I,U,P,z,H,J,L,G;if(M>=T&&M>=y?(R=l,U=d,H=x,G=m,l>=0?(g=c,b=h,E=f,I=u,P=_,z=p,J=v,L=S):(g=h,b=c,E=u,I=f,P=p,z=_,J=S,L=v)):T>=y?(R=c,U=f,H=_,G=v,c>=0?(g=h,b=l,E=u,I=d,P=p,z=x,J=S,L=m):(g=l,b=h,E=d,I=u,P=x,z=p,J=m,L=S)):(R=h,U=u,H=p,G=S,h>=0?(g=l,b=c,E=d,I=f,P=x,z=_,J=m,L=v):(g=c,b=l,E=f,I=d,P=_,z=x,J=v,L=m)),R===0)return null;let X=g/R,$=b/R,te=1/R,ce=E-X*U,ee=I-$*U,O=P-X*H,se=z-$*H,xe=J-X*G,Te=L-$*G,le=xe*se-Te*O,Fe=ce*Te-ee*xe,nt=O*ee-se*ce;if(s){if(le<0||Fe<0||nt<0)return null}else if((le<0||Fe<0||nt<0)&&(le>0||Fe>0||nt>0))return null;let He=le+Fe+nt;if(He===0)return null;let ut=te*(le*U+Fe*H+nt*G);return(He>0?ut<0:ut>0)?null:this.at(ut/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new Et,Is=new ko,lo=new us,fu=new B,co=new B,ho=new B,uo=new B,pu=new B,mu=new B,gu=new B,fo=new ue,po=new ue,mo=new ue,Fc=new Dt,go=new Dt,xu=new B,xo=new B,me=class extends Vt{constructor(e=new Ut,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Fc.fromBufferAttribute(a[c],t),o?go.addScaledVector(Fc,d):go.addScaledVector(Fc.sub(n),d))}n.add(go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(lo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(lo,fu)===null||Is.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(du.copy(r).invert(),Is.copy(e.ray).applyMatrix4(du),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let p=f[x],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=v,T=S;M<T;M+=3){let y=o.getX(M),g=o.getX(M+1),b=o.getX(M+2);s=_o(this,m,e,n,c,h,d,y,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=x,m=_;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);s=_o(this,a,e,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let p=f[x],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=v,T=S;M<T;M+=3){let y=M,g=M+1,b=M+2;s=_o(this,m,e,n,c,h,d,y,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=x,m=_;p<m;p+=3){let v=p,S=p+1,M=p+2;s=_o(this,a,e,n,c,h,d,v,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Uf(i,e,t,n,s,r,a,o){let l;if(e.side===In?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vs,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function _o(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=Uf(i,e,t,n,co,ho,uo,xu);if(h){let d=new B;_r.getBarycoord(xu,co,ho,uo,d),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new ue().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new ue().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),a&&(i.getVertexAttribute("normal",o,pu),i.getVertexAttribute("normal",l,mu),i.getVertexAttribute("normal",c,gu),h.normal=new B().addScaledVector(pu,d.x).addScaledVector(mu,d.y).addScaledVector(gu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};_r.getNormal(co,ho,uo,f.normal),h.face=f,h.barycoord=d}return h}var ua=class extends Wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,h=tn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Et,_u=new Et,vo=[],vu=new mi,Ff=new Et,$r=new me,Kr=new us,an=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ff)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),vu.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Kr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),_u.multiplyMatrices(n,lr),$r.matrixWorld=_u,$r.raycast(e,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,t.push(l)}vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,gl,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new us,Of=new ue(.5,.5),yo=new B,ds=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],x=r[8],_=r[9],p=r[10],m=r[11],v=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-x,T-v).normalize(),s[1].setComponents(c+a,u+h,m+x,T+v).normalize(),s[2].setComponents(c+o,u+d,m+_,T+S).normalize(),s[3].setComponents(c-o,u-d,m-_,T-S).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,u-f,m-p,T-M).normalize();else if(s[4].setComponents(c-l,u-f,m-p,T-M).normalize(),t===di)s[5].setComponents(c+l,u+f,m+p,T+M).normalize();else if(t===pr)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=Of.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new Et,Vo=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var da=class extends Wn{constructor(e=[],t=Qi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bi=class extends Wn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Wn{constructor(e,t,n=wi,s,r,a,o=tn,l=tn,c,h=Di,d=1){if(h!==Di&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Ki{constructor(e,t=wi,n=Qi,s,r,a=tn,o=tn,l,c=Di){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function x(_,p,m,v,S,M,T,y,g,b,R){let E=M/g,I=T/b,U=M/2,P=T/2,z=y/2,H=g+1,J=b+1,L=0,G=0,X=new B;for(let $=0;$<J;$++){let te=$*I-P;for(let ce=0;ce<H;ce++){let ee=ce*E-U;X[_]=ee*v,X[p]=te*S,X[m]=z,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=y>0?1:-1,h.push(X.x,X.y,X.z),d.push(ce/g),d.push(1-$/b),L+=1}}for(let $=0;$<b;$++)for(let te=0;te<g;te++){let ce=f+te+H*$,ee=f+te+H*($+1),O=f+(te+1)+H*($+1),se=f+(te+1)+H*$;l.push(ce,ee,se),l.push(ee,O,se),G+=6}o.addGroup(u,G,R),u+=G,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},fs=class i extends Ut{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,f=t,u=2*d+f,x=n*2+r,_=s+1,p=new B,m=new B;for(let v=0;v<=x;v++){let S=0,M=0,T=0,y=0;if(v<=n){let R=v/n,E=R*Math.PI/2;M=-h-e*Math.cos(E),T=e*Math.sin(E),y=-e*Math.cos(E),S=R*d}else if(v<=n+r){let R=(v-n)/r;M=-h+R*t,T=e,y=0,S=d+R*f}else{let R=(v-n-r)/n,E=R*Math.PI/2;M=h+e*Math.sin(E),T=e*Math.cos(E),y=e*Math.sin(E),S=d+f+R*d}let g=Math.max(0,Math.min(1,S/u)),b=0;v===0?b=-.5/s:v===x&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,U=Math.sin(I),P=Math.cos(I);m.x=-T*P,m.y=M,m.z=T*U,o.push(m.x,m.y,m.z),p.set(-T*P,y,T*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+b,g)}if(v>0){let R=(v-1)*_;for(let E=0;E<s;E++){let I=R+E,U=R+E+1,P=v*_+E,z=v*_+E+1;a.push(I,U,P),a.push(U,z,P)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ti=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],x=0,_=[],p=n/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(u,2));function v(){let M=new B,T=new B,y=0,g=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,I=E*(t-e)+e;for(let U=0;U<=s;U++){let P=U/s,z=P*l+o,H=Math.sin(z),J=Math.cos(z);T.x=I*H,T.y=-E*n+p,T.z=I*J,d.push(T.x,T.y,T.z),M.set(H,g,J).normalize(),f.push(M.x,M.y,M.z),u.push(P,1-E),R.push(x++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=_[R][b],I=_[R+1][b],U=_[R+1][b+1],P=_[R][b+1];(e>0||R!==0)&&(h.push(E,I,P),y+=3),(t>0||R!==r-1)&&(h.push(I,U,P),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){let T=x,y=new ue,g=new B,b=0,R=M===!0?e:t,E=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*E,0),f.push(0,E,0),u.push(.5,.5),x++;let I=x;for(let U=0;U<=s;U++){let z=U/s*l+o,H=Math.cos(z),J=Math.sin(z);g.x=R*J,g.y=p*E,g.z=R*H,d.push(g.x,g.y,g.z),f.push(0,E,0),y.x=H*.5+.5,y.y=J*.5*E+.5,u.push(y.x,y.y),x++}for(let U=0;U<s;U++){let P=T+U,z=I+U;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jn=class i extends Nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new B,M=new B,T=new B;for(let y=0;y<t.length;y+=3)u(t[y+0],S),u(t[y+1],M),u(t[y+2],T),l(S,M,T,v)}function l(v,S,M,T){let y=T+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let R=v.clone().lerp(M,b/y),E=S.clone().lerp(M,b/y),I=y-b;for(let U=0;U<=I;U++)U===0&&b===y?g[b][U]=R:g[b][U]=R.clone().lerp(E,U/I)}for(let b=0;b<y;b++)for(let R=0;R<2*(y-b)-1;R++){let E=Math.floor(R/2);R%2===0?(f(g[b][E+1]),f(g[b+1][E]),f(g[b][E])):(f(g[b][E+1]),f(g[b+1][E+1]),f(g[b+1][E]))}}function c(v){let S=new B;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new B;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(M,1-T)}x(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],T=a[v+4],y=Math.max(S,M,T),g=Math.min(S,M,T);y>.9&&g<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function x(){let v=new B,S=new B,M=new B,T=new B,y=new ue,g=new ue,b=new ue;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),y.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(v).add(S).add(M).divideScalar(3);let I=p(T);_(y,E+0,v,I),_(g,E+2,S,I),_(b,E+4,M,I)}}function _(v,S,M,T){T<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Et;for(let u=0;u<=e;u++){let x=u/e;s[u]=this.getTangentAt(x,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(St(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(St(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends Tr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mu=new B,Su=new B,Oc=new Sh,Bc=new Sh,zc=new Sh,Ls=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),c=Su);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),Oc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,x,_,p),Bc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,x,_,p),zc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Bc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),zc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Bf(i,e){let t=1-i;return t*t*e}function zf(i,e){return 2*(1-i)*i*e}function Gf(i,e){return i*i*e}function Qr(i,e,t,n){return Bf(i,e)+zf(i,t)+Gf(i,n)}function kf(i,e){let t=1-i;return t*t*t*e}function Vf(i,e){let t=1-i;return 3*t*t*i*e}function Hf(i,e){return 3*(1-i)*i*i*e}function Wf(i,e){return i*i*i*e}function ea(i,e,t,n,s){return kf(i,e)+Vf(i,t)+Hf(i,n)+Wf(i,s)}var ma=class extends ri{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends ri{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends ri{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends ri{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends ri{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends ri{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(bu(o,l.x,c.x,h.x,d.x),bu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Ls,CubicBezierCurve:ma,CubicBezierCurve3:Xo,EllipseCurve:Tr,LineCurve:ga,LineCurve3:qo,QuadraticBezierCurve:xa,QuadraticBezierCurve3:Yo,SplineCurve:_a}),Zo=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xa(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ma(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Tr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xn=class extends Ds{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ds().fromJSON(s))}return this}};function Xf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=xd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$f(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<s;f+=t){let u=i[f],x=i[f+1];u<o&&(o=u),x<l&&(l=x),u>h&&(h=u),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return va(r,a,t,o,l,c,0),a}function xd(i,e,t,n,s){let r;if(s===op(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Tu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Tu(a/n|0,i[a],i[a+1],r);return r&&wr(r,r.next)&&(Ma(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||en(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(i,e,t,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yf(i,n,s,r):qf(i)){e.push(l.i,i.i,c.i),Ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zf(Ns(i),e),va(i,e,t,n,s,r,2)):a===2&&Jf(i,e,t,n,s,r):va(Ns(i),e,t,n,s,r,1);break}}}function qf(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=d&&x.y<=u&&jr(s,o,r,l,a,c,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Yf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),x=Math.min(h,d,f),_=Math.max(o,l,c),p=Math.max(h,d,f),m=qc(u,x,e,t,n),v=qc(_,p,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&jr(o,h,l,d,c,f,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&jr(o,h,l,d,c,f,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&jr(o,h,l,d,c,f,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=u&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&jr(o,h,l,d,c,f,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wr(n,s)&&vd(n,t,t.next,s)&&ya(n,s)&&ya(s,n)&&(e.push(n.i,t.i,s.i),Ma(t),Ma(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function Jf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=yd(a,o);a=Ns(a,a.next),l=Ns(l,l.next),va(a,e,t,n,s,r,0),va(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $f(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=xd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ip(c))}s.sort(Kf);for(let r=0;r<s.length;r++)t=jf(s[r],t);return t}function Kf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jf(i,e){let t=Qf(i,e);if(!t)return e;let n=yd(t,i);return Ns(n,n.next),Ns(t,t.next)}function Qf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(wr(i,t))return t;do{if(wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&_d(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ya(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&ep(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function ep(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function tp(i,e,t,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _d(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_d(i,e,t,n,s,r,a,o)}function sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rp(i,e)&&(ya(i,e)&&ya(e,i)&&ap(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||wr(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=So(en(i,e,t)),r=So(en(i,e,n)),a=So(en(t,n,i)),o=So(en(t,n,e));return!!(s!==r&&a!==o||s===0&&Mo(i,t,e)||r===0&&Mo(i,n,e)||a===0&&Mo(t,i,n)||o===0&&Mo(t,e,n))}function Mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ya(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=Yc(i.i,i.x,i.y),n=Yc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tu(i,e,t,n){let s=Yc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zc=class{static triangulate(e,t,n=2){return Xf(e,t,n)}},Li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wu(e),Au(n,e);let a=e.length;t.forEach(wu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Au(n,t[l]);let o=Zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gi=class i extends Ut{constructor(e=new Xn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:lp,S,M=!1,T,y,g,b;if(m){S=m.getSpacedPoints(h),M=!0,f=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,oe),y=new B,g=new B,b=new B}f||(p=0,u=0,x=0,_=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!Li.isClockWise(E)&&(E=E.reverse());for(let oe=0,be=I.length;oe<be;oe++){let ve=I[oe];Li.isClockWise(ve)&&(I[oe]=ve.reverse())}function P(oe){let ve=10000000000000001e-36,Xe=oe[0];for(let Ne=1;Ne<=oe.length;Ne++){let it=Ne%oe.length,Je=oe[it],dt=Je.x-Xe.x,ft=Je.y-Xe.y,vt=dt*dt+ft*ft,k=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Xe.x),Math.abs(Xe.y)),Wt=ve*k*k;if(vt<=Wt){oe.splice(it,1),Ne--;continue}Xe=Je}}P(E),I.forEach(P);let z=I.length,H=E;for(let oe=0;oe<z;oe++){let be=I[oe];E=E.concat(be)}function J(oe,be,ve){return be||rt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(be,ve)}let L=E.length;function G(oe,be,ve){let Xe,Ne,it,Je=oe.x-be.x,dt=oe.y-be.y,ft=ve.x-oe.x,vt=ve.y-oe.y,k=Je*Je+dt*dt,Wt=Je*vt-dt*ft;if(Math.abs(Wt)>Number.EPSILON){let yt=Math.sqrt(k),Rt=Math.sqrt(ft*ft+vt*vt),Me=be.x-dt/yt,Xt=be.y+Je/yt,Qe=ve.x-vt/Rt,at=ve.y+ft/Rt,C=((Qe-Me)*vt-(at-Xt)*ft)/(Je*vt-dt*ft);Xe=Me+Je*C-oe.x,Ne=Xt+dt*C-oe.y;let w=Xe*Xe+Ne*Ne;if(w<=2)return new ue(Xe,Ne);it=Math.sqrt(w/2)}else{let yt=!1;Je>Number.EPSILON?ft>Number.EPSILON&&(yt=!0):Je<-Number.EPSILON?ft<-Number.EPSILON&&(yt=!0):Math.sign(dt)===Math.sign(vt)&&(yt=!0),yt?(Xe=-dt,Ne=Je,it=Math.sqrt(k)):(Xe=Je,Ne=dt,it=Math.sqrt(k/2))}return new ue(Xe/it,Ne/it)}let X=[];for(let oe=0,be=H.length,ve=be-1,Xe=oe+1;oe<be;oe++,ve++,Xe++)ve===be&&(ve=0),Xe===be&&(Xe=0),X[oe]=G(H[oe],H[ve],H[Xe]);let $=[],te,ce=X.concat();for(let oe=0,be=z;oe<be;oe++){let ve=I[oe];te=[];for(let Xe=0,Ne=ve.length,it=Ne-1,Je=Xe+1;Xe<Ne;Xe++,it++,Je++)it===Ne&&(it=0),Je===Ne&&(Je=0),te[Xe]=G(ve[Xe],ve[it],ve[Je]);$.push(te),ce=ce.concat(te)}let ee;if(p===0)ee=Li.triangulateShape(H,I);else{let oe=[],be=[];for(let ve=0;ve<p;ve++){let Xe=ve/p,Ne=u*Math.cos(Xe*Math.PI/2),it=x*Math.sin(Xe*Math.PI/2)+_;for(let Je=0,dt=H.length;Je<dt;Je++){let ft=J(H[Je],X[Je],it);Fe(ft.x,ft.y,-Ne),Xe===0&&oe.push(ft)}for(let Je=0,dt=z;Je<dt;Je++){let ft=I[Je];te=$[Je];let vt=[];for(let k=0,Wt=ft.length;k<Wt;k++){let yt=J(ft[k],te[k],it);Fe(yt.x,yt.y,-Ne),Xe===0&&vt.push(yt)}Xe===0&&be.push(vt)}}ee=Li.triangulateShape(oe,be)}let O=ee.length,se=x+_;for(let oe=0;oe<L;oe++){let be=f?J(E[oe],ce[oe],se):E[oe];M?(g.copy(T.normals[0]).multiplyScalar(be.x),y.copy(T.binormals[0]).multiplyScalar(be.y),b.copy(S[0]).add(g).add(y),Fe(b.x,b.y,b.z)):Fe(be.x,be.y,0)}for(let oe=1;oe<=h;oe++)for(let be=0;be<L;be++){let ve=f?J(E[be],ce[be],se):E[be];M?(g.copy(T.normals[oe]).multiplyScalar(ve.x),y.copy(T.binormals[oe]).multiplyScalar(ve.y),b.copy(S[oe]).add(g).add(y),Fe(b.x,b.y,b.z)):Fe(ve.x,ve.y,d/h*oe)}for(let oe=p-1;oe>=0;oe--){let be=oe/p,ve=u*Math.cos(be*Math.PI/2),Xe=x*Math.sin(be*Math.PI/2)+_;for(let Ne=0,it=H.length;Ne<it;Ne++){let Je=J(H[Ne],X[Ne],Xe);Fe(Je.x,Je.y,d+ve)}for(let Ne=0,it=I.length;Ne<it;Ne++){let Je=I[Ne];te=$[Ne];for(let dt=0,ft=Je.length;dt<ft;dt++){let vt=J(Je[dt],te[dt],Xe);M?Fe(vt.x,vt.y+S[h-1].y,S[h-1].x+ve):Fe(vt.x,vt.y,d+ve)}}}xe(),Te();function xe(){let oe=s.length/3;if(f){let be=0,ve=L*be;for(let Xe=0;Xe<O;Xe++){let Ne=ee[Xe];nt(Ne[2]+ve,Ne[1]+ve,Ne[0]+ve)}be=h+p*2,ve=L*be;for(let Xe=0;Xe<O;Xe++){let Ne=ee[Xe];nt(Ne[0]+ve,Ne[1]+ve,Ne[2]+ve)}}else{for(let be=0;be<O;be++){let ve=ee[be];nt(ve[2],ve[1],ve[0])}for(let be=0;be<O;be++){let ve=ee[be];nt(ve[0]+L*h,ve[1]+L*h,ve[2]+L*h)}}n.addGroup(oe,s.length/3-oe,0)}function Te(){let oe=s.length/3,be=0;le(H,be),be+=H.length;for(let ve=0,Xe=I.length;ve<Xe;ve++){let Ne=I[ve];le(Ne,be),be+=Ne.length}n.addGroup(oe,s.length/3-oe,1)}function le(oe,be){let ve=oe.length;for(;--ve>=0;){let Xe=ve,Ne=ve-1;Ne<0&&(Ne=oe.length-1);for(let it=0,Je=h+p*2;it<Je;it++){let dt=L*it,ft=L*(it+1),vt=be+Xe+dt,k=be+Ne+dt,Wt=be+Ne+ft,yt=be+Xe+ft;He(vt,k,Wt,yt)}}}function Fe(oe,be,ve){l.push(oe),l.push(be),l.push(ve)}function nt(oe,be,ve){ut(oe),ut(be),ut(ve);let Xe=s.length/3,Ne=v.generateTopUV(n,s,Xe-3,Xe-2,Xe-1);ht(Ne[0]),ht(Ne[1]),ht(Ne[2])}function He(oe,be,ve,Xe){ut(oe),ut(be),ut(Xe),ut(be),ut(ve),ut(Xe);let Ne=s.length/3,it=v.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);ht(it[0]),ht(it[1]),ht(it[3]),ht(it[1]),ht(it[2]),ht(it[3])}function ut(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function ht(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,e.options)}},lp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],x=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-d),new ue(f,1-x),new ue(_,1-m)]:[new ue(o,1-l),new ue(h,1-d),new ue(u,1-x),new ue(p,1-m)]}};function cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ps=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Us=class i extends Ut{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new B,f=new ue,u=new B,x=new B,_=new B,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,x.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(x)}for(let v=0;v<=t;v++){let S=n+v*h*s,M=Math.sin(S),T=Math.cos(S);for(let y=0;y<=e.length-1;y++){d.x=e[y].x*M,d.y=e[y].y,d.z=e[y].x*T,a.push(d.x,d.y,d.z),f.x=v/t,f.y=y/(e.length-1),o.push(f.x,f.y);let g=l[3*y+0]*M,b=l[3*y+1],R=l[3*y+0]*T;c.push(g,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let M=S+v*e.length,T=M,y=M+e.length,g=M+e.length+1,b=M+1;r.push(T,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],x=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let S=0;S<c;S++){let M=S*d-r;x.push(M,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),y=v+1+c*m;u.push(S,M,y),u.push(M,T,y)}this.setIndex(u),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/s,u=new B,x=new ue;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/t+1)/2,x.y=(u.y/t+1)/2,h.push(x.x,x.y)}d+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let v=m+p,S=v,M=v+n+1,T=v+n+2,y=v+1;o.push(S,M,y),o.push(M,T,y)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ba=class i extends Ut{constructor(e=new Xn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function c(h){let d=s.length/3,f=h.extractPoints(t),u=f.shape,x=f.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=x.length;p<m;p++){let v=x[p];Li.isClockWise(v)===!0&&(x[p]=v.reverse())}let _=Li.triangulateShape(u,x);for(let p=0,m=x.length;p<m;p++){let v=x[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],S=v[0]+d,M=v[1]+d,T=v[2]+d;n.push(S,M,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Jt=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,f=new B,u=[],x=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,M=a+S*o,T=e*Math.cos(M),y=Math.sqrt(e*e-T*T),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let R=b/t,E=s+R*r;d.x=-y*Math.cos(E),d.y=T,d.z=y*Math.sin(E),x.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(R+g,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],M=h[m][v],T=h[m+1][v],y=h[m+1][v+1];(m!==0||a>0)&&u.push(S,M,y),(m!==n-1||l<Math.PI)&&u.push(M,T,y)}this.setIndex(u),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new B,u=new B,x=new B;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),x.subVectors(u,f).normalize(),h.push(x.x,x.y,x.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var jl={clone:ks,merge:Fn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jo=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends Rn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xi=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,o=2*t-n;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=e,l=2*n-t;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,x=(n-t)/(s-t),_=x*x,p=_*x,m=-f*p+2*f*_-f*x,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*x+1,S=(-1-u)*p+(1.5+u)*_+.5*x,M=u*p-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+S*a[l+T]+M*a[d+T];return r}},Qo=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},el=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),_=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*x;return r}let f=o*2,u=e-1;for(let x=0;x!==o;++x){let _=a[c+x],p=a[l+x],m=u*f+x*2,v=d[m],S=d[m+1],M=e*f+x*2,T=h[M],y=h[M+1],g=mp(n,t,v,T,s);r[x]=Md(g,_,S,y,p)}return r}};function Md(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Md(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bo(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Oo:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bo(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bo(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let x=0;x!==n;++x){let _=t[d+x];if(_!==t[f+x]||_!==t[u+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Oo;var gs=class extends oi{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ta;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends oi{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ta;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],x=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new al,ol=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wa=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gc=new Et,Iu=new B,Pu=new B,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},To=new B,wo=new si,Ii=new B,Ea=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,wo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,wo,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(To,wo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,wo,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new B,Lu=new ue,Du=new ue,En=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jc=class extends Aa{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=aa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ca=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$c=class extends Aa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},_s=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Er=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var hr=-90,ur=1,Cr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new En(hr,ur,e,t);r.layers=this.layers,this.add(r);let a=new En(hr,ur,e,t);a.layers=this.layers,this.add(a);let o=new En(hr,ur,e,t);o.layers=this.layers,this.add(o);let l=new En(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new En(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ll=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",gp=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",xp="[^"+Th.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",wh),vp=/(WCOD+)?/.source.replace("WCOD",xp),yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Sp=new RegExp("^"+_p+vp+yp+Mp+"$"),bp=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],Kc=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gp,"")}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(t.objectIndex)||Ao.includes(s)||Ao.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Kc;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Ph=class Ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ph.prototype.isMatrix2=!0;var jc=Ph;function Ah(i,e,t,n){let s=Tp(n);switch(t){case mh:return i*e;case gl:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case Ss:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case Ai:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case wl:case El:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Ba:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(i){switch(i){case $n:case uh:return{byteLength:1,components:1};case Ir:case dh:case Un:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case wi:case fl:case qn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let x=1;x<f.length;x++){let _=f[u],p=f[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,f[u]=p)}f.length=u+1;for(let x=0,_=f.length;x<_;x++){let p=f[x];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Sm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,K0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Pp,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Gp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Hp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:$p,color_pars_fragment:Kp,color_pars_vertex:jp,color_vertex:Qp,common:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:bm,lights_toon_pars_fragment:Tm,lights_phong_fragment:wm,lights_phong_pars_fragment:Am,lights_physical_fragment:Em,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Im,lights_fragment_end:Pm,lightprobes_pars_fragment:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Gm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Hm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:$m,normal_pars_vertex:Km,normal_vertex:jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:f0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:_0,skinnormal_vertex:v0,specularmap_fragment:y0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:b0,transmission_fragment:T0,transmission_pars_fragment:w0,uv_pars_fragment:A0,uv_pars_vertex:E0,uv_vertex:C0,worldpos_vertex:R0,background_vert:I0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:D0,cube_vert:N0,cube_frag:U0,depth_vert:F0,depth_frag:O0,distance_vert:B0,distance_frag:z0,equirect_vert:G0,equirect_frag:k0,linedashed_vert:V0,linedashed_frag:H0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:Z0,meshmatcap_frag:J0,meshnormal_vert:$0,meshnormal_frag:K0,meshphong_vert:j0,meshphong_frag:Q0,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},Ha=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ji});r.uniforms.tEquirect.value=t;let a=new me(s,r),o=t.minFilter;return t.minFilter===zs&&(t.minFilter=Hn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new me(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new Ha(i,{minFilter:zs,generateMipmaps:e,type:Un,colorSpace:na,depthBuffer:t})}function Dr(i,e,t){return new Cn({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:In,blending:ji,depthTest:!1,depthWrite:!1})}function bd(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hg=256,wd=256,ug=512,Nh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($l(6/r),16),hg),o=Math.min(2*a,wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nc(a,!1,!1),n.texture.minFilter=Hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($l(s),wd),ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dg(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ze={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Gi={basic:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Fn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Fn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Be(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Fn([ze.points,ze.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Fn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Fn([ze.common,ze.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Fn([ze.sprite,ze.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Fn([ze.common,ze.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Fn([ze.lights,ze.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Gi.physical={uniforms:Fn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Ql={r:0,b:0,g:0},fg=new Et,Xd=new mt;Xd.set(-1,0,0,0,1,0,0,0,1);function pg(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,x=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Qi||g===Ms||g===La||g===Da)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(T):y=e.get(y)}return y}function p(T){let y=T.background,g=u.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Nh(i)),g.renderTarget=x.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(T){let y=!1,g=_(T);g===null?S(a,o):g&&g.isColor&&(S(g,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){let g=_(y);g&&g.isCubeTexture?(c===void 0&&(c=new me(new yn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ks(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=wt.getTransfer(g.colorSpace)!==Lt,(h!==g||d!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new me(new Bt(2,2),new Cn({name:"BackgroundMaterial",uniforms:ks(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=wt.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(Ql,bh(i)),t.buffers.color.setClear(Ql.r,Ql.g,Ql.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:v,dispose:M}}function mg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,U,P,z,H){let J=!1,L=d(I,z,P,U);r!==L&&(r=L,c(r.object)),J=u(I,z,P,H),J&&x(I,z,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(I,U,P,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,U,P,z){let H=z.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let L=I.isInstancedMesh===!0?I.id:0,G=J[L];G===void 0&&(G={},J[L]=G);let X=G[P.id];X===void 0&&(X={},G[P.id]=X);let $=X[H];return $===void 0&&($=f(l()),X[H]=$),$}function f(I){let U=[],P=[],z=[];for(let H=0;H<t;H++)U[H]=0,P[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:z,object:I,attributes:{},index:null}}function u(I,U,P,z){let H=r.attributes,J=U.attributes,L=0,G=P.getAttributes();for(let X in G)if(G[X].location>=0){let te=H[X],ce=J[X];if(ce===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),te===void 0||te.attribute!==ce||ce&&te.data!==ce.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function x(I,U,P,z){let H={},J=U.attributes,L=0,G=P.getAttributes();for(let X in G)if(G[X].location>=0){let te=J[X];te===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let ce={};ce.attribute=te,te&&te.data&&(ce.data=te.data),H[X]=ce,L++}r.attributes=H,r.attributesNum=L,r.index=z}function _(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function p(I){m(I,0)}function m(I,U){let P=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),H[I]!==U&&(i.vertexAttribDivisor(I,U),H[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let P=0,z=U.length;P<z;P++)U[P]!==I[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function S(I,U,P,z,H,J,L){L===!0?i.vertexAttribIPointer(I,U,P,H,J):i.vertexAttribPointer(I,U,P,z,H,J)}function M(I,U,P,z){_();let H=z.attributes,J=P.getAttributes(),L=U.defaultAttributeValues;for(let G in J){let X=J[G];if(X.location>=0){let $=H[G];if($===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let te=$.normalized,ce=$.itemSize,ee=e.get($);if(ee===void 0)continue;let O=ee.buffer,se=ee.type,xe=ee.bytesPerElement,Te=se===i.INT||se===i.UNSIGNED_INT||$.gpuType===fl;if($.isInterleavedBufferAttribute){let le=$.data,Fe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=$.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let He=0;He<X.locationSize;He++)m(X.location+He,le.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let He=0;He<X.locationSize;He++)p(X.location+He);i.bindBuffer(i.ARRAY_BUFFER,O);for(let He=0;He<X.locationSize;He++)S(X.location+He,ce/X.locationSize,se,te,Fe*xe,(nt+ce/X.locationSize*He)*xe,Te)}else{if($.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)m(X.location+le,$.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let le=0;le<X.locationSize;le++)p(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,O);for(let le=0;le<X.locationSize;le++)S(X.location+le,ce/X.locationSize,se,te,ce*xe,ce/X.locationSize*le*xe,Te)}}else if(L!==void 0){let te=L[G];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}v()}function T(){R();for(let I in n){let U=n[I];for(let P in U){let z=U[P];for(let H in z){let J=z[H];for(let L in J)h(J[L].object),delete J[L];delete z[H]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let P in U){let z=U[P];for(let H in z){let J=z[H];for(let L in J)h(J[L].object),delete J[L];delete z[H]}}delete n[I.id]}function g(I){for(let U in n){let P=n[U];for(let z in P){let H=P[z];if(H[I.id]===void 0)continue;let J=H[I.id];for(let L in J)h(J[L].object),delete J[L];delete H[I.id]}}}function b(I){for(let U in n){let P=n[U],z=I.isInstancedMesh===!0?I.id:0,H=P[z];if(H!==void 0){for(let J in H){let L=H[J];for(let G in L)h(L[G].object),delete L[G];delete H[J]}delete P[z],Object.keys(P).length===0&&delete n[U]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function gg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ai&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==$n&&g!==qn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:y}}function _g(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;l.value=M,M=h(x,f,S,u);for(let T=0;T!==S;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let m=u+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=u;S!==_;++S,M+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Ad=256,vg=3,yg=20,qd=256,Yd=16,Mg=3,Sg=new B,bg=new Be,Lr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(bg));let p=new Cr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ad,$l(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===Ms?this._setSize(e.image.length===0?Ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-vg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=wg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Mg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ag());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Tg(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function wg(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function Ag(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yg}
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
	`)}function Eg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===La||u===Da)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let _=new Ha(x.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,x=u===La||u===Da,_=u===Qi||u===Ms;if(x||_){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Lr(i)),p=x?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Lr(i)),p=x?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===La?f.mapping=Qi:u===Da&&(f.mapping=Ms),f}function l(f){let u=0,x=6;for(let _=0;_<x;_++)f[_]!==void 0&&u++;return u===x}function c(f){let u=f.target;u.removeEventListener("dispose",c);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function d(x){let _=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,S=p.count>=65535?yr:vr,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let g=_.array;m=_.version;for(let b=0,R=0;b<v;b+=3){let E=g[b+0],I=g[b+1],U=g[b+2];T[R++]=E,T[R++]=I,T[R++]=I,T[R++]=U,T[R++]=U,T[R++]=E}}else{m=p.version;for(let g=0,b=0;g<v;g+=3){let R=g+0,E=g+1,I=g+2;T[b++]=R,T[b++]=E,T[b++]=E,T[b++]=I,T[b++]=I,T[b++]=R}}M.version=m;let y=r.get(x);y&&e.remove(y),r.set(x,M)}function f(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&d(x)}else d(x);return r.get(x)}function u(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Ig(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let _=0;for(let p=0;p<u;p++)_+=f[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lg(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*T*4*d),g=new oa(y,M,T,d);g.type=qn,g.needsUpdate=!0;let b=S*4;for(let E=0;E<d;E++){let I=p[E],U=m[E],P=v[E],z=M*T*4*E;for(let H=0;H<I.count;H++){let J=H*b;u===!0&&(s.fromBufferAttribute(I,H),y[z+J+0]=s.x,y[z+J+1]=s.y,y[z+J+2]=s.z,y[z+J+3]=0),x===!0&&(s.fromBufferAttribute(U,H),y[z+J+4]=s.x,y[z+J+5]=s.y,y[z+J+6]=s.z,y[z+J+7]=0),_===!0&&(s.fromBufferAttribute(P,H),y[z+J+8]=s.x,y[z+J+9]=s.y,y[z+J+10]=s.z,y[z+J+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new ue(M,T)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Dg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ng={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[Pa]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function Ug(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ut;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(h,d),u=new Er(-1,1,1,-1,0,1),x=null,_=null,p=!1,m,v=null,S=[],M=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let g=a.width,b=a.height;S.length>0&&o===null&&(o=new cn(g,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new cn(g,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ki(g,b),r===!0&&(c.format=Bi,c.type=Gs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(g,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,g){if(p||y.toneMapping===Oi&&S.length===0)return!1;if(v=g,g!==null){let b=g.width,R=g.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Oi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,p=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let R=a,E=o;for(let I=0;I<S.length;I++){let U=S[I];U.enabled!==!1&&(U.render(y,E,R,b),U.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(x!==y.outputColorSpace||_!==y.toneMapping){x=y.outputColorSpace,_=y.toneMapping,d.defines={},wt.getTransfer(x)===Lt&&(d.defines.SRGB_TRANSFER="");let I=Ng[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(f,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Zd=new Wn,Jd=new Ki(1,1),$d=new fa(1),Kd=new oa,jd=new Go,Qd=new da,Ed=[],Cd=[],Rd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),gn(t,n)}}function kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),gn(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),gn(t,n)}}function Hg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function rc(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(Jd):r=Zd,t.setTexture2D(e||r,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jd,s)}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc($d):r=Qd,t.setTextureCube(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kd,s)}function tx(i){switch(i){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return Gg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(i,e){i.uniform1fv(this.addr,e)}function ix(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function sx(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function rx(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function ax(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ox(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cx(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function ux(i,e){i.uniform3iv(this.addr,e)}function dx(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function px(i,e){i.uniform2uiv(this.addr,e)}function mx(i,e){i.uniform3uiv(this.addr,e)}function gx(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(Jd):a=Zd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _x(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc($d):a=Qd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ld(t,c===void 0?new Uh(o,i,e):new Fh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Oh(o),Ld(t,d)),t=d}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Sx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bx=37297,Tx=0;function wx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nd=new mt;function Ax(i){wt._getMatrix(Nd,wt.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wx(i.getShaderSource(e),o)}else return r}function Ex(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[lh]:"AgX",[Pa]:"Neutral",[oh]:"Custom"};function Rx(i,e){let t=Cx[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new B;function Ix(){wt.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Va(i){return i!==""}function Fd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(Nx,Ux)}function Ux(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(Fx,Ox)}function Ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Bx={[Fs]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Ms]:"ENVMAP_MODE_REFRACTION"};function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[ul]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kx(t),d=Hx(t),f=Px(t),u=Lx(r),x=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Va).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(_=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=Bh(a),a=Fd(a,t),a=Od(a,t),o=Bh(o),o=Fd(o,t),o=Od(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,S=m+p+o,M=Dd(s,s.VERTEX_SHADER,v),T=Dd(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function y(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",z=I.trim(),H=U.trim(),J=P.trim(),L=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,T);else{let X=Ud(s,M,"vertex"),$=Ud(s,T,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+X+`
`+$)}else z!==""?ct("WebGLProgram: Program Info Log:",z):(H===""||J==="")&&(G=!1);G&&(E.diagnostics={runnable:L,programLog:z,vertexShader:{log:H,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(T),g=new Pr(s,x),b=Dx(s,x)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,bx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var Xx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(i){return i===Ss||i===Ba||i===za}function Yx(i,e,t,n,s,r){let a=new la,o=new zh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,R,E,I,U){let P=E.fog,z=I.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=e.get(g.envMap||H,J),G=f[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&ct("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=$!==void 0?$.length:0,ce=0;z.morphAttributes.position!==void 0&&(ce=1),z.morphAttributes.normal!==void 0&&(ce=2),z.morphAttributes.color!==void 0&&(ce=3);let ee,O,se,xe;if(G){let Re=Gi[G];ee=Re.vertexShader,O=Re.fragmentShader}else{ee=g.vertexShader,O=g.fragmentShader;let Re=o.getVertexShaderStage(g),Mt=o.getFragmentShaderStage(g);o.update(g,Re,Mt),se=Re.id,xe=Mt.id}let Te=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,He=!!g.map,ut=!!g.matcap,ht=!!L,oe=ht&&L.isPMREMTexture===!0,be=!!g.aoMap,ve=!!g.lightMap,Xe=!!g.bumpMap&&g.wireframe===!1,Ne=!!g.normalMap,it=!!g.displacementMap,Je=!!g.emissiveMap,dt=!!g.metalnessMap,ft=!!g.roughnessMap,vt=g.anisotropy>0,k=g.clearcoat>0,Wt=g.diffuseRoughness>0,yt=g.dispersion>0,Rt=g.retroreflectivity>0,Me=g.iridescence>0,Xt=g.sheen>0,Qe=g.transmission>0,at=vt&&!!g.anisotropyMap,C=k&&!!g.clearcoatMap,w=k&&!!g.clearcoatNormalMap,q=k&&!!g.clearcoatRoughnessMap,fe=Wt&&!!g.diffuseRoughnessMap,re=Me&&!!g.iridescenceMap,we=Me&&!!g.iridescenceThicknessMap,Pe=Xt&&!!g.sheenColorMap,ie=Xt&&!!g.sheenRoughnessMap,Q=!!g.specularMap,Ee=!!g.specularColorMap,qe=!!g.specularIntensityMap,D=Qe&&!!g.transmissionMap,ne=Qe&&!!g.thicknessMap,de=!!g.gradientMap,Se=!!g.alphaMap,Le=g.alphaTest>0,Oe=!!g.alphaHash,st=!!g.extensions,ge=Oi;g.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ge=i.toneMapping);let pt=oe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,_e={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:O,defines:g.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:ut,envMap:ht,envMapMode:ht&&L.mapping,envMapPMREM:oe,envMapMaxLod:oe?pt.length-1:null,envMapSize:oe?pt[0].width:null,aoMap:be,lightMap:ve,bumpMap:Xe,normalMap:Ne,displacementMap:it,emissiveMap:Je,normalMapObjectSpace:Ne&&g.normalMapType===nd,normalMapTangentSpace:Ne&&g.normalMapType===Ga,packedNormalMap:Ne&&g.normalMapType===Ga&&qx(g.normalMap.format),metalnessMap:dt,roughnessMap:ft,anisotropy:vt,anisotropyMap:at,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Wt,diffuseRoughnessMap:fe,dispersion:yt,retroreflection:Rt,iridescence:Me,iridescenceMap:re,iridescenceThicknessMap:we,sheen:Xt,sheenColorMap:Pe,sheenRoughnessMap:ie,specularMap:Q,specularColorMap:Ee,specularIntensityMap:qe,transmission:Qe,transmissionMap:D,thicknessMap:ne,gradientMap:de,opaque:g.transparent===!1&&g.blending===ys&&g.alphaToCoverage===!1,alphaMap:Se,alphaTest:Le,alphaHash:Oe,combine:g.combine,mapUv:He&&u(g.map.channel),aoMapUv:be&&u(g.aoMap.channel),lightMapUv:ve&&u(g.lightMap.channel),bumpMapUv:Xe&&u(g.bumpMap.channel),normalMapUv:Ne&&u(g.normalMap.channel),displacementMapUv:it&&u(g.displacementMap.channel),emissiveMapUv:Je&&u(g.emissiveMap.channel),metalnessMapUv:dt&&u(g.metalnessMap.channel),roughnessMapUv:ft&&u(g.roughnessMap.channel),anisotropyMapUv:at&&u(g.anisotropyMap.channel),clearcoatMapUv:C&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:we&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&u(g.sheenRoughnessMap.channel),specularMapUv:Q&&u(g.specularMap.channel),specularColorMapUv:Ee&&u(g.specularColorMap.channel),specularIntensityMapUv:qe&&u(g.specularIntensityMap.channel),transmissionMapUv:D&&u(g.transmissionMap.channel),thicknessMapUv:ne&&u(g.thicknessMap.channel),alphaMapUv:Se&&u(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ne||vt),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(He||Se),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&Ne===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&wt.getTransfer(g.map.colorSpace)===Lt,decodeVideoTextureEmissive:Je&&g.emissiveMap.isVideoTexture===!0&&wt.getTransfer(g.emissiveMap.colorSpace)===Lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Kt,flipSided:g.side===In,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:st&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&g.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)b.push(R),b.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let b=f[g.type],R;if(b){let E=Gi[b];R=jl.clone(E.uniforms)}else R=g.uniforms;return R}function S(g,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Wx(i,b,g,s),c.push(R),h.set(b,R)),R}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function Zx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,x,_,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:x,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=x,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,u,x,_,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(f,u,x,_,p,m);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function c(f,u,x,_,p,m){let v=o(f,u,x,_,p,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||Jx),n.length>1&&n.sort(u||Gd),s.length>1&&s.sort(u||Gd)}function d(){for(let f=e,u=i.length;f<u;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Be};break;case"SpotLight":t={position:new B,direction:new B,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function e_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t_(i){let e=new Kx,t=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Et,a=new Et;function o(c){let h=0,d=0,f=0,u=0,x=0,_=0,p=0,m=0,v=0,S=0,M=0,T=0,y=0,g=0,b=0,R=0;c.sort(e_);for(let I=0,U=c.length;I<U;I++){let P=c[I],z=P.color,H=P.intensity,J=P.distance,L=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?L=P.shadow.map.texture:L=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*H,d+=z.g*H,f+=z.b*H;else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=L;let te=X.getViewportCount();for(let ce=0;ce<te;ce++)n.sunShadowMatrix[_+ce]=X.getMatrix(ce),n.sunShadowCascade[_+ce]=X._cascadeData[ce];_+=te,x++}n.sun[u]=G,u++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(z).multiplyScalar(H),G.distance=J,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let X=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=L,g++}v++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(z).multiplyScalar(H),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=G,S++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let X=P.shadow,$=t.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=G,m++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(H),G.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[M]=G,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==x||E.numDirectionalShadows!==T||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=u,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=x,E.numDirectionalShadows=T,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=b,n.version=Qx++)}function l(c,h){let d=0,f=0,u=0,x=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Vd(i){let e=new t_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function n_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vd(i),e.set(s,[o])):r>=a.length?(o=new Vd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],a_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Hd=new Et,ka=new B,Dh=new B;function o_(i,e,t){let n=new ds,s=new ue,r=new ue,a=new Dt,o=new $o,l=new Ko,c={},h=t.maxTextureSize,d={[vs]:In,[In]:vs,[Kt]:Kt},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let m=this.type;this.render=function(y,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Fu&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ji),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=m!==this.type;P&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=y.length;z<H;z++){let J=y[z],L=J.shadow;if(L===void 0){ct("WebGLShadowMap:",J,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let G=L.getFrameExtents();s.multiply(G),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,L.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=X,L.map===null||P===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Rr){if(J.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new cn(s.x,s.y,{format:Ss,type:Un,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),L.map.texture.name=J.name+".shadowMap",L.map.depthTexture=new Ki(s.x,s.y,qn),L.map.depthTexture.name=J.name+".shadowMapDepth",L.map.depthTexture.format=Di,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=tn,L.map.depthTexture.magFilter=tn}else J.isPointLight?(L.map=new Ha(s.x),L.map.depthTexture=new fa(s.x,wi)):(L.map=new cn(s.x,s.y),L.map.depthTexture=new Ki(s.x,s.y,wi)),L.map.depthTexture.name=J.name+".shadowMap",L.map.depthTexture.format=Di,this.type===Fs?(L.map.depthTexture.compareFunction=X?_h:xh,L.map.depthTexture.minFilter=Hn,L.map.depthTexture.magFilter=Hn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=tn,L.map.depthTexture.magFilter=tn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let $=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();J.isPointLight!==!0&&L.updateMatrices(J,b);let te=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let ce=0;ce<$;ce++){let ee=L.getCamera(ce);if(J.isPointLight){let O=L.camera,se=L.matrix,xe=J.distance||O.far;xe!==O.far&&(O.far=xe,O.updateProjectionMatrix()),ka.setFromMatrixPosition(J.matrixWorld),O.position.copy(ka),Dh.copy(O.position),Dh.add(r_[ce]),O.up.copy(a_[ce]),O.lookAt(Dh),O.updateMatrixWorld(),se.makeTranslation(-ka.x,-ka.y,-ka.z),Hd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Hd,O.coordinateSystem,O.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(L.map),i.clear());let O=L.getViewport(ce);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),U.viewport(a)}n=L.getFrustum(ce),M(g,b,ee,J,te,this.type)}L.isPointLightShadow!==!0&&this.type===Rr&&v(L,b),L.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,I)};function v(y,g){let b=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new cn(s.x,s.y,{format:Ss,type:Un}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,_,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,b,u,_,null)}function S(y,g,b,R){let E=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=E.uuid,P=g.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let H=z[P];H===void 0&&(H=E.clone(),z[P]=H,g.addEventListener("dispose",T)),E=H}if(E.visible=g.visible,E.wireframe=g.wireframe,R===Rr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=b}return E}function M(y,g,b,R,E,I){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Rr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let z=e.update(y),H=y.material;if(Array.isArray(H)){let J=z.groups;for(let L=0,G=J.length;L<G;L++){let X=J[L],$=H[X.materialIndex];if($&&$.visible){let te=S(y,$,R,I);y.onBeforeShadow(i,y,g,b,z,te,X),i.renderBufferDirect(b,null,z,te,y,X),y.onAfterShadow(i,y,g,b,z,te,X)}}}else if(H.visible){let J=S(y,H,R,I);y.onBeforeShadow(i,y,g,b,z,J,null),i.renderBufferDirect(b,null,z,J,y,null),y.onAfterShadow(i,y,g,b,z,J,null)}}let P=y.children;for(let z=0,H=P.length;z<H;z++)M(P[z],g,b,R,E,I)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],E=y.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function l_(i,e){function t(){let D=!1,ne=new Dt,de=null,Se=new Dt(0,0,0,0);return{setMask:function(Le){de!==Le&&!D&&(i.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){D=Le},setClear:function(Le,Oe,st,ge,pt){pt===!0&&(Le*=ge,Oe*=ge,st*=ge),ne.set(Le,Oe,st,ge),Se.equals(ne)===!1&&(i.clearColor(Le,Oe,st,ge),Se.copy(ne))},reset:function(){D=!1,de=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,de=null,Se=null,Le=null;return{setReversed:function(Oe){if(ne!==Oe){let st=e.get("EXT_clip_control");Oe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ne=Oe;let ge=Le;Le=null,this.setClear(ge)}},getReversed:function(){return ne},setTest:function(Oe){Oe?le(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!D&&(i.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(ne&&(Oe=dd[Oe]),Se!==Oe){switch(Oe){case Ro:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Oe}},setLocked:function(Oe){D=Oe},setClear:function(Oe){Le!==Oe&&(Le=Oe,ne&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){D=!1,de=null,Se=null,Le=null,ne=!1}}}function s(){let D=!1,ne=null,de=null,Se=null,Le=null,Oe=null,st=null,ge=null,pt=null;return{setTest:function(_e){D||(_e?le(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(_e){ne!==_e&&!D&&(i.stencilMask(_e),ne=_e)},setFunc:function(_e,Re,Mt){(de!==_e||Se!==Re||Le!==Mt)&&(i.stencilFunc(_e,Re,Mt),de=_e,Se=Re,Le=Mt)},setOp:function(_e,Re,Mt){(Oe!==_e||st!==Re||ge!==Mt)&&(i.stencilOp(_e,Re,Mt),Oe=_e,st=Re,ge=Mt)},setLocked:function(_e){D=_e},setClear:function(_e){pt!==_e&&(i.clearStencil(_e),pt=_e)},reset:function(){D=!1,ne=null,de=null,Se=null,Le=null,Oe=null,st=null,ge=null,pt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,x=[],_=null,p=!1,m=null,v=null,S=null,M=null,T=null,y=null,g=null,b=new Be(0,0,0),R=0,E=!1,I=null,U=null,P=null,z=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),L=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),L=G>=2);let $=null,te={},ce=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),O=new Dt().fromArray(ce),se=new Dt().fromArray(ee);function xe(D,ne,de,Se){let Le=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(D,Oe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<de;st++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ne+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Oe}let Te={};Te[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(fr),Ne(!1),it(Qc),le(i.CULL_FACE),ve(ji);function le(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Fe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function nt(D,ne){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ne&&f[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),f[i.DRAW_FRAMEBUFFER]=ne,f[i.READ_FRAMEBUFFER]=ne,!0):f[D]===ne?!1:(i.bindFramebuffer(D,ne),f[D]=ne,!0)}function He(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ut(D,ne){let de=x,Se=!1;if(D){de=u.get(ne),de===void 0&&(de=[],u.set(ne,de));let Le=D.textures;if(de.length!==Le.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,st=Le.length;Oe<st;Oe++)de[Oe]=i.COLOR_ATTACHMENT0+Oe;de.length=Le.length,Se=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Se=!0);Se&&i.drawBuffers(de)}function ht(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let oe={[Os]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};oe[zu]=i.MIN,oe[Gu]=i.MAX;let be={[Ia]:i.ZERO,[hl]:i.ONE,[ku]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Bs]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(D,ne,de,Se,Le,Oe,st,ge,pt,_e){if(D===ji){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),D!==Ra){if(D!==m||_e!==E){if((v!==Os||T!==Os)&&(i.blendEquation(i.FUNC_ADD),v=Os,T=Os),_e)switch(D){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",D);break}else switch(D){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",D);break}S=null,M=null,y=null,g=null,b.set(0,0,0),R=0,m=D,E=_e}return}Le=Le||ne,Oe=Oe||de,st=st||Se,(ne!==v||Le!==T)&&(i.blendEquationSeparate(oe[ne],oe[Le]),v=ne,T=Le),(de!==S||Se!==M||Oe!==y||st!==g)&&(i.blendFuncSeparate(be[de],be[Se],be[Oe],be[st]),S=de,M=Se,y=Oe,g=st),(ge.equals(b)===!1||pt!==R)&&(i.blendColor(ge.r,ge.g,ge.b,pt),b.copy(ge),R=pt),m=D,E=!1}function Xe(D,ne){D.side===Kt?Fe(i.CULL_FACE):le(i.CULL_FACE);let de=D.side===In;ne&&(de=!de),Ne(de),D.blending===ys&&D.transparent===!1?ve(ji):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;o.setTest(Se),Se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function it(D){D!==Nu?(le(i.CULL_FACE),D!==U&&(D===Qc?i.cullFace(i.BACK):D===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),U=D}function Je(D){D!==P&&(L&&i.lineWidth(D),P=D)}function dt(D,ne,de){D?(le(i.POLYGON_OFFSET_FILL),(z!==ne||H!==de)&&(z=ne,H=de,a.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):Fe(i.POLYGON_OFFSET_FILL)}function ft(D){D?le(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function vt(D){D===void 0&&(D=i.TEXTURE0+J-1),$!==D&&(i.activeTexture(D),$=D)}function k(D,ne,de){de===void 0&&($===null?de=i.TEXTURE0+J-1:de=$);let Se=te[de];Se===void 0&&(Se={type:void 0,texture:void 0},te[de]=Se),(Se.type!==D||Se.texture!==ne)&&($!==de&&(i.activeTexture(de),$=de),i.bindTexture(D,ne||Te[D]),Se.type=D,Se.texture=ne)}function Wt(){let D=te[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Me(){try{i.texSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function fe(){try{i.texImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function we(D,ne){d[D]!==ne&&(i.pixelStorei(D,ne),d[D]=ne)}function Pe(D){O.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),O.copy(D))}function ie(D){se.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function Q(D,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let Se=de.get(D);Se===void 0&&(Se=i.getUniformBlockIndex(ne,D.name),i.uniformBlockBinding(ne,Se,Se),de.set(D,Se))}function Ee(D,ne,de){let Le=c.get(ne).get(D);l[Le]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,de),l[Le]=de)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,te={},f={},l={},u=new WeakMap,x=[],_=null,p=!1,m=null,v=null,S=null,M=null,T=null,y=null,g=null,b=new Be(0,0,0),R=0,E=!1,I=null,U=null,P=null,z=null,H=null,O.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Fe,bindFramebuffer:nt,getBoundFramebuffer:He,drawBuffers:ut,useProgram:ht,setBlending:ve,setMaterial:Xe,setFlipSided:Ne,setCullFace:it,setLineWidth:Je,setPolygonOffset:dt,setScissorTest:ft,activeTexture:vt,bindTexture:k,unbindTexture:Wt,compressedTexImage2D:yt,compressedTexImage3D:Rt,texImage2D:q,texImage3D:fe,pixelStorei:we,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:Ee,texStorage2D:C,texStorage3D:w,texSubImage2D:Me,texSubImage3D:Xt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:at,scissor:Pe,viewport:ie,reset:qe}}function c_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,f,u=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):sa("canvas")}function v(C,w,q){let fe=1,re=at(C);if((re.width>q||re.height>q)&&(fe=q/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(fe*re.width),Pe=Math.floor(fe*re.height);f===void 0&&(f=m(we,Pe));let ie=w?m(we,Pe):f;return ie.width=we,ie.height=Pe,ie.getContext("2d").drawImage(C,0,0,we,Pe),ct("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+we+"x"+Pe+")."),ie}else return"data"in C&&ct("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function S(C){return C.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,w,q,fe,re,we=!1){if(C!==null){if(i[C]!==void 0)return i[C];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Pe;fe&&(Pe=e.get("EXT_texture_norm16"),Pe||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8),q===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.R16_EXT),q===i.SHORT&&Pe&&(ie=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),w===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8),q===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RG16_EXT),q===i.SHORT&&Pe&&(ie=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGB16_EXT),q===i.SHORT&&Pe&&(ie=Pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let Q=we?ia:wt.getTransfer(re);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=Q===Lt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGBA16_EXT),q===i.SHORT&&Pe&&(ie=Pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(C,w){let q;return C?w===null||w===wi||w===Gs?q=i.DEPTH24_STENCIL8:w===qn?q=i.DEPTH32F_STENCIL8:w===Ir&&(q=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wi||w===Gs?q=i.DEPTH_COMPONENT24:w===qn?q=i.DEPTH_COMPONENT32F:w===Ir&&(q=i.DEPTH_COMPONENT16),q}function b(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==Hn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,x.add(w),_.register(C,w,w)}function E(C){let w=n.get(C).__ref;w!==void 0&&(x.delete(w),_.unregister(w))}function I(C){P(C.target)}function U(C){z(C.target)}function P(C){C.removeEventListener("dispose",I),E(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",U),E(C),G(C)}function H(){for(let C of x){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):P(w))}x.clear(),d.clear()}function J(C){let w=n.get(C);if(w.__webglInit===void 0)return;let q=C.source,fe=u.get(q);if(fe){let re=fe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&L(C),Object.keys(fe).length===0&&u.delete(q)}n.remove(C)}function L(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let q=C.source,fe=u.get(q);delete fe[w.__cacheKey],a.memory.textures--}function G(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&P(q),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let we=0;we<w.__webglFramebuffer[re].length;we++)i.deleteFramebuffer(w.__webglFramebuffer[re][we]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let fe=C.textures;for(let re=0,we=fe.length;re<we;re++){let Pe=n.get(fe[re]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(fe[re])}n.remove(C)}let X=0;function $(){X=0}function te(){return X}function ce(C){X=C}function ee(){let C=X;return C>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function O(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function se(C,w){let q=n.get(C);if(C.isVideoTexture&&Xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let fe=C.image;if(fe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function xe(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ve(q,C,w);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function Te(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ve(q,C,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function le(C,w){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Xe(q,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Fe={[$i]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},nt={[tn]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[hh]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[ed]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},He={[sd]:i.NEVER,[vh]:i.ALWAYS,[rd]:i.LESS,[xh]:i.LEQUAL,[ad]:i.EQUAL,[_h]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function ut(C,w){let q=w.magFilter,fe=w.minFilter;if(w.type===qn&&w.format!==Di&&w.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((q!==tn||fe!==tn&&fe!==dl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=tn,fe=fe!==tn&&fe!==Hn&&w.mipmaps.length>0?dl:tn),i.texParameteri(C,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[fe]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,He[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==hh&&w.minFilter!==zs||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),R(w));let fe=w.source,re=u.get(fe);re===void 0&&(re={},u.set(fe,re));let we=O(w);if(we!==C.__cacheKey){re[we]===void 0&&(re[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[we].usedTimes++;let Pe=re[C.__cacheKey];Pe!==void 0&&(re[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&L(w)),C.__cacheKey=we,C.__webglTexture=re[we].texture}return q}function oe(C,w,q){return Math.floor(Math.floor(C/q)/w)}function be(C,w,q,fe){let we=C.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,fe,w.data);else{we.sort((qe,D)=>qe.start-D.start);let Pe=0;for(let qe=1;qe<we.length;qe++){let D=we[Pe],ne=we[qe],de=D.start+D.count,Se=oe(ne.start,w.width,4),Le=oe(D.start,w.width,4);ne.start<=de+1&&Se===Le&&oe(ne.start+ne.count-1,w.width,4)===Se?D.count=Math.max(D.count,ne.start+ne.count-D.start):(++Pe,we[Pe]=ne)}we.length=Pe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let qe=0,D=we.length;qe<D;qe++){let ne=we[qe],de=Math.floor(ne.start/4),Se=Math.ceil(ne.count/4),Le=de%w.width,Oe=Math.floor(de/w.width),st=Se,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Le,Oe,st,ge,q,fe,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ve(C,w,q){let fe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=i.TEXTURE_3D);let re=ht(C,w),we=w.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+q);let Pe=n.get(we);if(we.version!==Pe.__version||re===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ge=wt.getPrimaries(wt.workingColorSpace),pt=w.colorSpace===es?null:wt.getPrimaries(w.colorSpace),_e=w.colorSpace===es||ge===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=v(w.image,!1,s.maxTextureSize);Q=Qe(w,Q);let Ee=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),D=y(w.internalFormat,Ee,qe,w.normalized,w.colorSpace,w.isVideoTexture);ut(fe,w);let ne,de=w.mipmaps,Se=w.isVideoTexture!==!0,Le=Pe.__version===void 0||re===!0,Oe=we.dataReady,st=b(w,Q);if(w.isDepthTexture)D=g(w.format===Bi,w.type),Le&&(Se?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,Ee,qe,null));else if(w.isDataTexture)if(de.length>0){Se&&Le&&t.texStorage2D(i.TEXTURE_2D,st,D,de[0].width,de[0].height);for(let ge=0,pt=de.length;ge<pt;ge++)ne=de[ge],Se?Oe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Ee,qe,ne.data):t.texImage2D(i.TEXTURE_2D,ge,D,ne.width,ne.height,0,Ee,qe,ne.data);w.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(i.TEXTURE_2D,st,D,Q.width,Q.height),Oe&&be(w,Q,Ee,qe)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,Ee,qe,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,D,de[0].width,de[0].height,Q.depth);for(let ge=0,pt=de.length;ge<pt;ge++)if(ne=de[ge],w.format!==Ai)if(Ee!==null)if(Se){if(Oe)if(w.layerUpdates.size>0){let _e=Ah(ne.width,ne.height,w.format,w.type);for(let Re of w.layerUpdates){let Mt=ne.data.subarray(Re*_e/ne.data.BYTES_PER_ELEMENT,(Re+1)*_e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Re,ne.width,ne.height,1,Ee,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,Q.depth,Ee,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,D,ne.width,ne.height,Q.depth,0,ne.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,Q.depth,Ee,qe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,D,ne.width,ne.height,Q.depth,0,Ee,qe,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Se&&Le&&t.texStorage2D(i.TEXTURE_2D,st,D,de[0].width,de[0].height);for(let ge=0,pt=de.length;ge<pt;ge++)ne=de[ge],w.format!==Ai?Ee!==null?Se?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,D,ne.width,ne.height,0,ne.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Oe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Ee,qe,ne.data):t.texImage2D(i.TEXTURE_2D,ge,D,ne.width,ne.height,0,Ee,qe,ne.data)}else if(w.isDataArrayTexture)if(Se){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,D,Q.width,Q.height,Q.depth),Oe)if(w.layerUpdates.size>0){let ge=Ah(Q.width,Q.height,w.format,w.type);for(let pt of w.layerUpdates){let _e=Q.data.subarray(pt*ge/Q.data.BYTES_PER_ELEMENT,(pt+1)*ge/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,Q.width,Q.height,1,Ee,qe,_e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Ee,qe,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,Ee,qe,Q.data);else if(w.isData3DTexture)Se?(Le&&t.texStorage3D(i.TEXTURE_3D,st,D,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Ee,qe,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,Ee,qe,Q.data);else if(w.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(i.TEXTURE_2D,st,D,Q.width,Q.height);else{let ge=Q.width,pt=Q.height;for(let _e=0;_e<st;_e++)t.texImage2D(i.TEXTURE_2D,_e,D,ge,pt,0,Ee,qe,null),ge>>=1,pt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ge){ge.appendChild(Q),d.add(w),ge.onpaint=Mt=>{let zt=Mt.changedElements;for(let sn of d)zt.includes(sn.image)&&(sn.needsUpdate=!0)},ge.requestPaint();return}let pt;try{pt=ge.getElementImageDefaultSize(Q)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;ge.requestPaint();return}let _e=Math.ceil(pt.width),Re=Math.ceil(pt.height);if(_e===0||Re===0)return;(Le||C.__width!==_e||C.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_e,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=_e,C.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:_e,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(Se&&Le){let ge=at(de[0]);t.texStorage2D(i.TEXTURE_2D,st,D,ge.width,ge.height)}for(let ge=0,pt=de.length;ge<pt;ge++)ne=de[ge],Se?Oe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ee,qe,ne):t.texImage2D(i.TEXTURE_2D,ge,D,Ee,qe,ne);w.generateMipmaps=!1}else if(Se){if(Le){let ge=at(Q);t.texStorage2D(i.TEXTURE_2D,st,D,ge.width,ge.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,qe,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,Ee,qe,Q);S(w)&&w.mipmapsAutoUpdate===!0&&M(fe),Pe.__version=we.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Xe(C,w,q){if(w.image.length!==6)return;let fe=ht(C,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let we=n.get(re);if(re.version!==we.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let Pe=wt.getPrimaries(wt.workingColorSpace),ie=w.colorSpace===es?null:wt.getPrimaries(w.colorSpace),Q=w.colorSpace===es||Pe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,qe=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Re=0;Re<6;Re++)!Ee&&!qe?D[Re]=v(w.image[Re],!0,s.maxCubemapSize):D[Re]=qe?w.image[Re].image:w.image[Re],D[Re]=Qe(w,D[Re]);let ne=D[0],de=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),Le=y(w.internalFormat,de,Se,w.normalized,w.colorSpace),Oe=w.isVideoTexture!==!0,st=we.__version===void 0||fe===!0,ge=re.dataReady,pt=b(w,ne);ut(i.TEXTURE_CUBE_MAP,w);let _e;if(w.isDepthTexture){if(Le=g(w.format===Bi,w.type),st)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ne.width,ne.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Le,ne.width,ne.height,0,de,Se,null)}else if(Ee){Oe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Le,ne.width,ne.height);for(let Re=0;Re<6;Re++){_e=D[Re].mipmaps;for(let Mt=0;Mt<_e.length;Mt++){let zt=_e[Mt];w.format!==Ai?de!==null?Oe?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,0,0,zt.width,zt.height,de,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,Le,zt.width,zt.height,0,zt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,0,0,zt.width,zt.height,de,Se,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt,Le,zt.width,zt.height,0,de,Se,zt.data)}}}else{if(_e=w.mipmaps,Oe&&st){_e.length>0&&pt++;let Re=at(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Le,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(qe){Oe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,D[Re].width,D[Re].height,de,Se,D[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Le,D[Re].width,D[Re].height,0,de,Se,D[Re].data);for(let Mt=0;Mt<_e.length;Mt++){let sn=_e[Mt].image[Re].image;Oe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,0,0,sn.width,sn.height,de,Se,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,Le,sn.width,sn.height,0,de,Se,sn.data)}}else{Oe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,de,Se,D[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Le,de,Se,D[Re]);for(let Mt=0;Mt<_e.length;Mt++){let zt=_e[Mt];Oe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,0,0,de,Se,zt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Mt+1,Le,de,Se,zt.image[Re])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),we.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ne(C,w,q,fe,re,we){let Pe=r.convert(q.format,q.colorSpace),ie=r.convert(q.type),Q=y(q.internalFormat,Pe,ie,q.normalized,q.colorSpace),Ee=n.get(w),qe=n.get(q);if(qe.__renderTarget=w,!Ee.__hasExternalTextures){let D=Math.max(1,w.width>>we),ne=Math.max(1,w.height>>we);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,we,Q,D,ne,w.depth,0,Pe,ie,null):t.texImage2D(re,we,Q,D,ne,0,Pe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,qe.__webglTexture,0,Rt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,qe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let fe=w.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,we=g(w.stencilBuffer,re),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),we,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{let fe=w.textures;for(let re=0;re<fe.length;re++){let we=fe[re],Pe=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),Q=y(we.internalFormat,Pe,ie,we.normalized,we.colorSpace);Me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),Q,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(C,w,q){let fe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let we=fe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),fe?le(w.depthTexture,0):se(w.depthTexture,0);let Pe=re.__webglTexture,ie=Rt(w),Q=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ee=w.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,Q,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,Q,Pe,0);else if(w.depthTexture.format===Bi)Me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,Q,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,Q,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(C){let w=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=fe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let fe=0;fe<6;fe++)Je(w.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?Je(w.__webglFramebuffer[0],C,0):Je(w.__webglFramebuffer,C,0);else if(q){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=i.createRenderbuffer(),it(w.__webglDepthbuffer[fe],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,w,q){let fe=n.get(C);w!==void 0&&Ne(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&dt(C)}function vt(C){let w=C.texture,q=n.get(C),fe=n.get(w);C.addEventListener("dispose",U),R(C);let re=C.textures,we=C.isWebGLCubeRenderTarget===!0,Pe=re.length>1;if(Pe||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=w.version,a.memory.textures++),we){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let Q=0;Q<w.mipmaps.length;Q++)q.__webglFramebuffer[ie][Q]=i.createFramebuffer()}else q.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)q.__webglFramebuffer[ie]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ie=0,Q=re.length;ie<Q;ie++){let Ee=n.get(re[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Me(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let Q=re[ie];q.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let Ee=r.convert(Q.format,Q.colorSpace),qe=r.convert(Q.type),D=y(Q.internalFormat,Ee,qe,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),ne=Rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),it(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Ne(q.__webglFramebuffer[ie][Q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Q);else Ne(q.__webglFramebuffer[ie],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ie=0,Q=re.length;ie<Q;ie++){let Ee=re[ie],qe=n.get(Ee),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,qe.__webglTexture),ut(D,Ee),Ne(q.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+ie,D,0),S(Ee)&&M(D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),ut(ie,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Ne(q.__webglFramebuffer[Q],C,w,i.COLOR_ATTACHMENT0,ie,Q);else Ne(q.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ie,0);S(w)?M(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&dt(C)}function k(C){let w=C.textures;for(let q=0,fe=w.length;q<fe;q++){let re=w[q];if(S(re)&&re.mipmapsAutoUpdate===!0){let we=T(C),Pe=n.get(re).__webglTexture;t.bindTexture(we,Pe),M(we),t.unbindTexture()}}}let Wt=[];function yt(C){if(C.samples>0){if(Me(C)===!1){let w=C.textures,q=C.width,fe=C.height,re=i.COLOR_BUFFER_BIT,we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(C),ie=w.length>1;if(ie)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let qe=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,q,fe,0,0,q,fe,re,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Wt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let qe=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Qe(C,w){let q=C.colorSpace,fe=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==na&&q!==es&&(wt.getTransfer(q)===Lt?(fe!==Ai||re!==$n)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),w}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=ce,this.setTexture2D=se,this.setTexture2DArray=xe,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=ft,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Me,this.dispose=H}function h_(i,e){function t(n,s=es){let r,a=wt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Ai)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Oa)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===wl||n===Al||n===El||n===Cl||n===Ba||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===wl)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===za||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,x=null,_=typeof XRWebGLBinding<"u",p=new kh,m={},v=t.getContextAttributes(),S=null,M=null,T=[],y=[],g=new ue,b=null,R=null,E=new En;E.viewport=new Dt;let I=new En;I.viewport=new Dt;let U=[E,I],P=new ll,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let se=T[O];return se===void 0&&(se=new xr,T[O]=se),se.getTargetRaySpace()},this.getControllerGrip=function(O){let se=T[O];return se===void 0&&(se=new xr,T[O]=se),se.getGripSpace()},this.getHand=function(O){let se=T[O];return se===void 0&&(se=new xr,T[O]=se),se.getHandSpace()};function J(O){let se=y.indexOf(O.inputSource);if(se===-1)return;let xe=T[se];xe!==void 0&&(xe.update(O.inputSource,O.frame,c||a),xe.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let O=0;O<T.length;O++){let se=y[O];se!==null&&(y[O]=null,T[O].disconnect(se))}z=null,H=null,p.reset();for(let O in m)delete m[O];if(e.setRenderTarget(S),u=null,f=null,d=null,s=null,M=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),R!==null){let O=R.camera;O.fov=R.fov,O.zoom=R.zoom,O.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Te=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Bi:Di,Te=v.stencil?Gs:wi);let Fe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new cn(f.textureWidth,f.textureHeight,{format:Ai,type:$n,depthTexture:new Ki(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new cn(u.framebufferWidth,u.framebufferHeight,{format:Ai,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(O){for(let se=0;se<O.removed.length;se++){let xe=O.removed[se],Te=y.indexOf(xe);Te>=0&&(y[Te]=null,T[Te].disconnect(xe))}for(let se=0;se<O.added.length;se++){let xe=O.added[se],Te=y.indexOf(xe);if(Te===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=y.length){y.push(xe),Te=Fe;break}else if(y[Fe]===null){y[Fe]=xe,Te=Fe;break}if(Te===-1)break}let le=T[Te];le&&le.connect(xe)}}function X(O,se){se===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(se.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let se=O.near,xe=O.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),P.near=I.near=E.near=se,P.far=I.far=E.far=xe,(z!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,H=P.far),P.layers.mask=O.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Te=O.parent,le=P.cameras;X(P,Te);for(let Fe=0;Fe<le.length;Fe++)X(le[Fe],Te);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&O.isPerspectiveCamera&&(R={camera:O,fov:O.fov,zoom:O.zoom}),$(O,P,Te)};function $(O,se,xe){xe===null?O.matrix.copy(se.matrixWorld):(O.matrix.copy(xe.matrixWorld),O.matrix.invert(),O.matrix.multiply(se.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(se.projectionMatrix),O.projectionMatrixInverse.copy(se.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=aa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(O){return m[O]};let te=null;function ce(O,se){if(h=se.getViewerPose(c||a),x=se,h!==null){let xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Te=!1;xe.length!==P.cameras.length&&(P.cameras.length=0,Te=!0);for(let He=0;He<xe.length;He++){let ut=xe[He],ht=null;if(u!==null)ht=u.getViewport(ut);else{let be=d.getViewSubImage(f,ut);ht=be.viewport,He===0&&(e.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(M))}let oe=U[He];oe===void 0&&(oe=new En,oe.layers.enable(He),oe.viewport=new Dt,U[He]=oe),oe.matrix.fromArray(ut.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ut.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ht.x,ht.y,ht.width,ht.height),He===0&&(P.matrix.copy(oe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Te===!0&&P.cameras.push(oe)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let He=d.getDepthInformation(xe[0]);He&&He.isValid&&He.texture&&p.init(He,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<xe.length;He++){let ut=xe[He].camera;if(ut){let ht=m[ut];ht||(ht=new pa,m[ut]=ht);let oe=d.getCameraImage(ut);ht.sourceTexture=oe}}}}for(let xe=0;xe<T.length;xe++){let Te=y[xe],le=T[xe];Te!==null&&le!==void 0&&le.update(Te,se,c||a)}te&&te(O,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}let ee=new Wd;ee.setAnimationLoop(ce),this.setAnimationLoop=function(O){te=O},this.dispose=function(){}}},f_=new Et,ef=new mt;ef.set(-1,0,0,0,1,0,0,0,1);function p_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===In&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===In&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ef),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m_(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,g=M.length;y<g;y++){let b=M[y];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],y,R,T);else h(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,T){if(f(v,S,M,T)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let R=0;R<g.length;R++){let E=g[R],I=_(E,!0);d(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function d(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,T){let y=v.value,g=S+"_"+M;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let b=T[g],R=!1;for(let E=0;E<y.length;E++)u(y[E],b,E)===!0&&(R=!0);return R}return u(y,T,g)}function u(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function x(v){let S=v.uniforms,M=0,T=16;for(let g=0,b=S.length;g<b;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let E=0,I=R.length;E<I;E++){let U=R[E],P=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(S[g])||Array.isArray(U.value),H=M;for(let L=0,G=P.length;L<G;L++){let X=P[L],$=_(X,z),te=M%T,ce=te%$.boundary,ee=te+ce;M+=ce,ee!==0&&T-ee<$.storage&&(M+=T-ee),L===0&&(H=M),M+=$.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let y=M%T;return y>0&&(M+=T-y),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function x_(){return zi===null&&(zi=new ua(g_,16,16,Ss,Un),zi.name="DFG_LUT",zi.minFilter=Hn,zi.magFilter=Hn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var ic=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=$n}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=u,p=new Set([vl,_l,xl]),m=new Set([$n,wi,Ir,Gs,pl,ml]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,P=null,z=null,H=null;this._outputColorSpace=An;let J=0,L=0,G=null,X=-1,$=null,te=new Dt,ce=new Dt,ee=null,O=new Be(0),se=0,xe=t.width,Te=t.height,le=1,Fe=null,nt=null,He=new Dt(0,0,xe,Te),ut=new Dt(0,0,xe,Te),ht=!1,oe=new ds,be=new Vo,ve=!1,Xe=!1,Ne=new Et,it=new B,Je=new Dt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function vt(){return G===null?le:1}let k=n;function Wt(A,V){return t.getContext(A,V)}let yt,Rt,Me,Xt,Qe,at,C,w,q,fe,re,we,Pe,ie,Q,Ee,qe,D,ne,de,Se,Le,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Re,!1),k===null){let V="webgl2";if(k=Wt(V,A),k===null)throw Wt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),rt("WebGLRenderer: "+A.message),A}function st(){yt=new Cg(k),yt.init(),Se=new h_(k,yt),Rt=new xg(k,yt,e,Se),Me=new l_(k,yt),Rt.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),P=k.createFramebuffer(),z=k.createFramebuffer(),H=k.createFramebuffer(),Xt=new Pg(k),Qe=new Zx,at=new c_(k,yt,Me,Qe,Rt,Se,Xt),C=new Eg(E),w=new Ip(k),Le=new mg(k,w),q=new Rg(k,w,Xt,Le),fe=new Dg(k,q,w,Le,Xt),D=new Lg(k,Rt,at),Q=new _g(Qe),re=new Yx(E,C,yt,Rt,Le,Q),we=new p_(E,Qe),Pe=new $x,ie=new n_(yt),qe=new pg(E,C,Me,fe,x,l),Ee=new o_(E,fe,Rt),Oe=new m_(k,Xt,Rt,Me),ne=new gg(k,yt,Xt),de=new Ig(k,yt,Xt),Xt.programs=re.programs,E.capabilities=Rt,E.extensions=yt,E.properties=Qe,E.renderLists=Pe,E.shadowMap=Ee,E.state=Me,E.info=Xt}_!==$n&&(R=new Ug(_,t.width,t.height,o,s,r));let ge=new Vh(E,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(xe,Te,!1))},this.getSize=function(A){return A.set(xe,Te)},this.setSize=function(A,V,j=!0){if(ge.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Te=V,t.width=Math.floor(A*le),t.height=Math.floor(V*le),j===!0&&(t.style.width=A+"px",t.style.height=V+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(xe*le,Te*le).floor()},this.setDrawingBufferSize=function(A,V,j){xe=A,Te=V,le=j,t.width=Math.floor(A*j),t.height=Math.floor(V*j),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_===$n){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,V,j,Y){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,V,j,Y),Me.viewport(te.copy(He).multiplyScalar(vt()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,V,j,Y){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,V,j,Y),Me.scissor(ce.copy(ut).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){Me.setScissorTest(ht=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,j=!0){let Y=0;if(A){let Z=!1;if(G!==null){let Ae=G.texture.format;Z=p.has(Ae)}if(Z){let Ae=G.texture.type,ke=m.has(Ae),Ie=qe.getClearColor(),Ue=qe.getClearAlpha(),et=Ie.r,ot=Ie.g,Tt=Ie.b;ke?(v[0]=et,v[1]=ot,v[2]=Tt,v[3]=Ue,k.clearBufferuiv(k.COLOR,0,v)):(S[0]=et,S[1]=ot,S[2]=Tt,S[3]=Ue,k.clearBufferiv(k.COLOR,0,S))}else Y|=k.COLOR_BUFFER_BIT}V&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),R!==null&&R.dispose(),qe.dispose(),Pe.dispose(),ie.dispose(),at.dispose(),Qe.dispose(),C.dispose(),fe.dispose(),q.dispose(),Le.dispose(),Oe.dispose(),re.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ts),ge.removeEventListener("sessionend",Kn),jn.stop()};function pt(A){A.preventDefault(),ra("WebGLRenderer: Context Lost."),I=!0}function _e(){ra("WebGLRenderer: Context Restored."),I=!1;let A=Xt.autoReset,V=Ee.enabled,j=Ee.autoUpdate,Y=Ee.needsUpdate,Z=Ee.type;st(),Xt.autoReset=A,Ee.enabled=V,Ee.autoUpdate=j,Ee.needsUpdate=Y,Ee.type=Z}function Re(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let V=A.target;V.removeEventListener("dispose",Mt),zt(V)}function zt(A){sn(A),Qe.remove(A)}function sn(A){let V=Qe.get(A).programs;V!==void 0&&(V.forEach(function(j){re.releaseProgram(j)}),(A.isShaderMaterial||A.isNodeMaterial)&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,Y,Z,Ae){V===null&&(V=dt);let ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ie=uc(A,V,j,Y,Z);Me.setMaterial(Y,ke);let Ue=j.index,et=1;if(Y.wireframe===!0){if(Ue=q.getWireframeAttribute(j),Ue===void 0)return;et=2}let ot=j.drawRange,Tt=j.attributes.position,Ce=ot.start*et,_t=(ot.start+ot.count)*et;Ae!==null&&(Ce=Math.max(Ce,Ae.start*et),_t=Math.min(_t,(Ae.start+Ae.count)*et)),Ue!==null?(Ce=Math.max(Ce,0),_t=Math.min(_t,Ue.count)):Tt!=null&&(Ce=Math.max(Ce,0),_t=Math.min(_t,Tt.count));let Gt=_t-Ce;if(Gt<0||Gt===1/0)return;Le.setup(Z,Y,Ie,j,Ue);let Ot,It=ne;if(Ue!==null&&(Ot=w.get(Ue),It=de,It.setIndex(Ot)),Z.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*vt()),It.setMode(k.LINES)):It.setMode(k.TRIANGLES);else if(Z.isLine){let rn=Y.linewidth;rn===void 0&&(rn=1),Me.setLineWidth(rn*vt()),Z.isLineSegments?It.setMode(k.LINES):Z.isLineLoop?It.setMode(k.LINE_LOOP):It.setMode(k.LINE_STRIP)}else Z.isPoints?It.setMode(k.POINTS):Z.isSprite&&It.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let rn=Z._multiDrawStarts,Ye=Z._multiDrawCounts,vn=Z._multiDrawCount,Ct=Ue?w.get(Ue).bytesPerElement:1,bn=Qe.get(Y).currentProgram.getUniforms();for(let Qt=0;Qt<vn;Qt++)bn.setValue(k,"_gl_DrawID",Qt),It.render(rn[Qt]/Ct,Ye[Qt])}else if(Z.isInstancedMesh)It.renderInstances(Ce,Gt,Z.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ye=Math.min(j.instanceCount,rn);It.renderInstances(Ce,Gt,Ye)}else It.render(Ce,Gt)};function _n(A,V,j,Y){U!==null&&A.isNodeMaterial&&U.setObject(Y,A),ve===!0&&Q.setState(A,j,!1),A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=In,A.needsUpdate=!0,rs(A,V,Y),A.side=vs,A.needsUpdate=!0,rs(A,V,Y),A.side=Kt):rs(A,V,Y)}this.compile=function(A,V,j=null){j===null&&(j=A),U!==null&&U.renderStart(A,V,j),y=ie.get(j),y.init(V),b.push(y),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),A!==j&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),Xe=this.localClippingEnabled,ve=Q.init(this.clippingPlanes,Xe),ve===!0&&Q.setGlobalState(this.clippingPlanes,V),U!==null&&Ee.render(y.state.shadowsArray,j,V);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let Ie=Ae[ke];_n(Ie,j,V,Z),Y.add(Ie)}else _n(Ae,j,V,Z),Y.add(Ae)}),y=b.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(A,V,j=null){let Y=this.compile(A,V,j);return new Promise(Z=>{function Ae(){if(Y.forEach(function(ke){let Ue=Qe.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(ke)}),Y.size===0){Z(A);return}setTimeout(Ae,10)}yt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ye=null;function kr(A){ye&&ye(A)}function Ts(){jn.stop()}function Kn(){jn.start()}let jn=new Wd;jn.setAnimationLoop(kr),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(A){ye=A,ge.setAnimationLoop(A),A===null?jn.stop():jn.start()},ge.addEventListener("sessionstart",Ts),ge.addEventListener("sessionend",Kn),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,V);let j=ge.enabled===!0&&ge.isPresenting===!0,Y=R!==null&&(G===null||j)&&R.begin(E,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,V,G),y=ie.get(A,b.length),y.init(V),y.state.textureUnits=at.getTextureUnits(),b.push(y),Ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?be.setFromArrayCamera(V):oe.setFromProjectionMatrix(Ne,di,V.reversedDepth),Xe=this.localClippingEnabled,ve=Q.init(this.clippingPlanes,Xe),T=Pe.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&ci(ke,V,-1/0,E.sortObjects)}ci(A,V,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(y.state.lightsArray),E.sortObjects===!0&&T.sort(Fe,nt),ft=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ft&&qe.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Q.beginShadows();let Z=y.state.shadowsArray;if(Ee.render(Z,A,V),ve===!0&&Q.endShadows(),(Y&&R.hasRenderPass())===!1){let ke=T.opaque,Ie=T.transmissive;if(y.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(Ie.length>0)for(let et=0,ot=Ue.length;et<ot;et++){let Tt=Ue[et];Sn(ke,Ie,A,Tt)}ft&&qe.render(A);for(let et=0,ot=Ue.length;et<ot;et++){let Tt=Ue[et];Ei(T,A,Tt,Tt.viewport)}}else Ie.length>0&&Sn(ke,Ie,A,V),ft&&qe.render(A),Ei(T,A,V)}G!==null&&L===0&&(at.updateMultisampleRenderTarget(G),at.updateRenderTargetMipmap(G)),Y&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,V),Le.resetDefaultState(),X=-1,$=null,b.pop(),b.length>0?(y=b[b.length-1],at.setTextureUnits(y.state.textureUnits),ve===!0&&Q.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,U!==null&&U.renderEnd()};function ci(A,V,j,Y){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let ke=V.isArrayCamera?be:oe;if(!A.frustumCulled||A.intersectsFrustum(ke)){Y&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ne);let Ie=fe.update(A),Ue=A.material;Ue.visible&&T.push(A,Ie,Ue,j,Je.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let ke=V.isArrayCamera?be:oe;if(!A.frustumCulled||A.intersectsFrustum(ke)){let Ie=fe.update(A),Ue=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Je.copy(Ie.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ue)){let et=Ie.groups;for(let ot=0,Tt=et.length;ot<Tt;ot++){let Ce=et[ot],_t=Ue[Ce.materialIndex];_t&&_t.visible&&T.push(A,Ie,_t,j,Je.z,Ce,V)}}else Ue.visible&&T.push(A,Ie,Ue,j,Je.z,null,V)}}}let Ae=A.children;for(let ke=0,Ie=Ae.length;ke<Ie;ke++)ci(Ae[ke],V,j,Y)}function Ei(A,V,j,Y){let{opaque:Z,transmissive:Ae,transparent:ke}=A;y.setupLightsView(j),ve===!0&&Q.setGlobalState(E.clippingPlanes,j),Y&&Me.viewport(te.copy(Y)),Z.length>0&&Pt(Z,V,j),Ae.length>0&&Pt(Ae,V,j),ke.length>0&&Pt(ke,V,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Sn(A,V,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Ce=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:Ce?Un:$n,minFilter:zs,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ae=y.state.transmissionRenderTarget[Y.id],ke=Y.viewport||te;Ae.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let Ie=E.getRenderTarget(),Ue=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(Ae),E.getClearColor(O),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),ft&&qe.render(j);let ot=E.toneMapping;E.toneMapping=Oi;let Tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),ve===!0&&Q.setGlobalState(E.clippingPlanes,Y),Pt(A,j,Y),at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let _t=0,Gt=V.length;_t<Gt;_t++){let Ot=V[_t],{object:It,geometry:rn,material:Ye,group:vn}=Ot;if(Ye.side===Kt&&It.layers.test(Y.layers)){let Ct=Ye.side;Ye.side=In,Ye.needsUpdate=!0,Qn(It,j,Y,rn,Ye,vn),Ye.side=Ct,Ye.needsUpdate=!0,Ce=!0}}Ce===!0&&(at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae))}E.setRenderTarget(Ie,Ue,et),E.setClearColor(O,se),Tt!==void 0&&(Y.viewport=Tt),E.toneMapping=ot}function Pt(A,V,j){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Ae=A.length;Z<Ae;Z++){let ke=A[Z],{object:Ie,geometry:Ue,group:et}=ke,ot=ke.material;ot.allowOverride===!0&&Y!==null&&(ot=Y),Ie.layers.test(j.layers)&&Qn(Ie,V,j,Ue,ot,et)}}function Qn(A,V,j,Y,Z,Ae){U!==null&&Z.isNodeMaterial&&U.setObject(A,Z),A.onBeforeRender(E,V,j,Y,Z,Ae),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,V,j,Y,A,Ae),Z.transparent===!0&&Z.side===Kt&&Z.forceSinglePass===!1?(Z.side=In,Z.needsUpdate=!0,E.renderBufferDirect(j,V,Y,Z,A,Ae),Z.side=vs,Z.needsUpdate=!0,E.renderBufferDirect(j,V,Y,Z,A,Ae),Z.side=Kt):E.renderBufferDirect(j,V,Y,Z,A,Ae),A.onAfterRender(E,V,j,Y,Z,Ae)}function Vr(A){let V=0;for(let j of A)j.texture!==null&&V++;return V}function rs(A,V,j){V.isScene!==!0&&(V=dt);let Y=Qe.get(A),Z=y.state.lights,Ae=y.state.shadowsArray,ke=Z.state.version,Ie=re.getParameters(A,Z.state,Ae,V,j,y.state.lightProbeGridArray),Ue=re.getProgramCacheKey(Ie),et=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,ot),Y.envMapRotation=Y.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",Mt),et=new Map,Y.programs=et,Y.programVariants=new Map);let Tt=et.get(Ue);if(Tt!==void 0){if(Y.currentProgram===Tt&&Y.lightsStateVersion===ke)return ei(A,Ie),Tt}else Ie.uniforms=re.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,j,Ie),A.onBeforeCompile(Ie,E),Tt=re.acquireProgram(Ie,Ue),et.set(Ue,Tt),Y.uniforms=Ie.uniforms;let Ce=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),ei(A,Ie),Y.needsLights=Zh(A),Y.lightsStateVersion=ke,Y.needsLights&&(Ce.ambientLightColor.value=Z.state.ambient,Ce.sunLights.value=Z.state.sun,Ce.sunLightShadows.value=Z.state.sunShadow,Ce.directionalLights.value=Z.state.directional,Ce.directionalLightShadows.value=Z.state.directionalShadow,Ce.spotLights.value=Z.state.spot,Ce.spotLightShadows.value=Z.state.spotShadow,Ce.rectAreaLights.value=Z.state.rectArea,Ce.ltc_1.value=Z.state.rectAreaLTC1,Ce.ltc_2.value=Z.state.rectAreaLTC2,Ce.pointLights.value=Z.state.point,Ce.pointLightShadows.value=Z.state.pointShadow,Ce.hemisphereLights.value=Z.state.hemi,Ce.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ce.sunShadowCascade.value=Z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=Z.state.spotLightMatrix,Ce.spotLightMap.value=Z.state.spotLightMap,Ce.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Vr(y.state.lightProbeGridArray),Y.currentProgram=Tt,Y.uniformsList=null,Tt}function hc(A,V,j,Y,Z){let Ae=Qe.get(A),ke=Ae.currentProgram.id+","+Y+","+Z,Ie=Ae.programVariants.get(ke);return Ie===void 0?(Ie=rs(A,V,j),Ae.programVariants.set(ke,Ie)):(Ae.currentProgram=Ie,Ae.uniformsList=null,Ae.outputColorSpace=Y,Ae.toneMapping=Z),Ie}function Ya(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Pr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function ei(A,V){let j=Qe.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function uc(A,V,j,Y,Z){V.isScene!==!0&&(V=dt),at.resetTextureUnits();let Ae=V.fog,ke=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Ie=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:wt.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,et=C.get(Y.envMap||ke,Ue),ot=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Tt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ce=!!j.morphAttributes.position,_t=!!j.morphAttributes.normal,Gt=!!j.morphAttributes.color,Ot=Oi;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let It=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=It!==void 0?It.length:0,Ye=Qe.get(Y),vn=y.state.lights;if(ve===!0&&(Xe===!0||A!==$)){let kt=A===$&&Y.id===X;Q.setState(Y,A,kt)}let Ct=!1,bn=!1;Y.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==vn.state.version||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==et||Y.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Q.numPlanes||Ye.numIntersection!==Q.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==Tt||Ye.morphTargets!==Ce||Ye.morphNormals!==_t||Ye.morphColors!==Gt||Ye.morphTargetsCount!==rn||Ye.numLightProbeGrids!==Vr(y.state.lightProbeGridArray)?Ct=!0:(Ye.outputColorSpace!==Ie||Ye.toneMapping!==Ot)&&(bn=!0):(Ct=!0,Ye.__version=Y.version);let Qt=Ye.currentProgram;(Ct===!0||bn===!0)&&(Qt=bn===!0?hc(Y,V,Z,Ie,Ot):rs(Y,V,Z),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,Qt,Ye));let Xs=!1,Ci=!1,Hi=!1,At=Qt.getUniforms(),un=Ye.uniforms;if(Me.useProgram(Qt.program)&&(Xs=!0,Ci=!0,Hi=!0),Y.id!==X&&(X=Y.id,Ci=!0),Xs||$!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(k,"projectionMatrix",A.projectionMatrix),At.setValue(k,"viewMatrix",A.matrixWorldInverse);let F=At.map.cameraPosition;F!==void 0&&F.setValue(k,it.setFromMatrixPosition(A.matrixWorld)),Rt.logarithmicDepthBuffer&&At.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Ci=!0,Hi=!0)}if(Ye.needsLights&&(vn.state.sunShadowMap.length>0&&At.setValue(k,"sunShadowMap",vn.state.sunShadowMap,at),vn.state.directionalShadowMap.length>0&&At.setValue(k,"directionalShadowMap",vn.state.directionalShadowMap,at),vn.state.spotShadowMap.length>0&&At.setValue(k,"spotShadowMap",vn.state.spotShadowMap,at),vn.state.pointShadowMap.length>0&&At.setValue(k,"pointShadowMap",vn.state.pointShadowMap,at)),Z.isSkinnedMesh){At.setOptional(k,Z,"bindMatrix"),At.setOptional(k,Z,"bindMatrixInverse");let kt=Z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),At.setValue(k,"boneTexture",kt.boneTexture,at))}Z.isBatchedMesh&&(At.setOptional(k,Z,"batchingTexture"),At.setValue(k,"batchingTexture",Z._matricesTexture,at),At.setOptional(k,Z,"batchingIdTexture"),At.setValue(k,"batchingIdTexture",Z._indirectTexture,at),At.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&At.setValue(k,"batchingColorTexture",Z._colorsTexture,at));let Yn=j.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&D.update(Z,j,Qt),(Ci||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,At.setValue(k,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(un.envMapIntensity.value=V.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=x_()),Ci){if(At.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&ws(un,Hi),Ae&&Y.fog===!0&&we.refreshFogUniforms(un,Ae),we.refreshMaterialUniforms(un,Y,le,Te,y.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let kt=M,F=0;for(let W of y.state.lightProbeGridArray)W.texture!==null&&(kt.textures[F]=W.texture,kt.min[F]=W.boundingBox.min,kt.max[F]=W.boundingBox.max,kt.resolution[F]=W.resolution,kt.intensity[F]=W.intensity,F++);for(let W in kt)kt[W].length=F;un.probesSH.value=kt.textures,un.probesMin.value=kt.min,un.probesMax.value=kt.max,un.probesResolution.value=kt.resolution,un.probesIntensity.value=kt.intensity}Pr.upload(k,Ya(Ye),un,at)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(k,Ya(Ye),un,at),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(k,"center",Z.center),At.setValue(k,"modelViewMatrix",Z.modelViewMatrix),At.setValue(k,"normalMatrix",Z.normalMatrix),At.setValue(k,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let kt=Y.uniformsGroups;for(let F=0,W=kt.length;F<W;F++){let K=kt[F];Oe.update(K,Qt),Oe.bind(K,Qt)}}return Qt}function ws(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Zh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,V,j){let Y=Qe.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=V,Qe.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let j=Qe.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){G=A,J=V,L=j;let Y=null,Z=!1,Ae=!1;if(A){let Ie=Qe.get(A);if(Ie.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(k.FRAMEBUFFER,Ie.__webglFramebuffer),te.copy(A.viewport),ce.copy(A.scissor),ee=A.scissorTest,Me.viewport(te),Me.scissor(ce),Me.setScissorTest(ee),X=-1;return}else if(Ie.__webglFramebuffer===void 0)at.setupRenderTarget(A);else if(Ie.__hasExternalTextures)at.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Ie.__boundDepthTexture!==ot){if(ot!==null&&Qe.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let et=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[V])?Y=et[V][j]:Y=et[V],Z=!0):A.samples>0&&at.useMultisampledRTT(A)===!1?Y=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[j]:Y=et,te.copy(A.viewport),ce.copy(A.scissor),ee=A.scissorTest}else te.copy(He).multiplyScalar(le).round(),ce.copy(ut).multiplyScalar(le).round(),ee=ht;if(j!==0&&(Y=P),Me.bindFramebuffer(k.FRAMEBUFFER,Y)&&Me.drawBuffers(A,Y),Me.viewport(te),Me.scissor(ce),Me.setScissorTest(ee),Z){let Ie=Qe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ie.__webglTexture,j)}else if(Ae){let Ie=V;for(let Ue=0;Ue<A.textures.length;Ue++){let et=Qe.get(A.textures[Ue]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ue,et.__webglTexture,j,Ie)}}else if(A!==null&&j!==0){let Ie=Qe.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ie.__webglTexture,j)}X=-1};function Za(A){let V=Qe.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Rt.textureFormatReadable(A.format),V.__typeReadable=Rt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,j,Y,Z,Ae,ke,Ie=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let et=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ue);try{let ot=A.textures[Ie],Tt=ot.format,Ce=ot.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ie);let _t=Za(ot);if(_t.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Y&&j>=0&&j<=A.height-Z&&k.readPixels(V,j,Y,Z,Se.convert(Tt),Se.convert(Ce),Ae)}finally{Me.bindFramebuffer(k.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,Y,Z,Ae,ke,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(V>=0&&V<=A.width-Y&&j>=0&&j<=A.height-Z){let et=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ue);let ot=A.textures[Ie],Tt=ot.format,Ce=ot.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ie);let _t=Za(ot);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),k.readPixels(V,j,Y,Z,Se.convert(Tt),Se.convert(Ce),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(k.READ_FRAMEBUFFER,et);let Ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ud(k,Ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Gt),k.deleteSync(Ot),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(A.image.width*Y),Ae=Math.floor(A.image.height*Y),ke=V!==null?V.x:0,Ie=V!==null?V.y:0;at.setTexture2D(A,0),Me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,ke,Ie,Z,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,Y=null,Z=0,Ae=0){let ke,Ie,Ue,et,ot,Tt,Ce,_t,Gt,Ot=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(j!==null)ke=j.max.x-j.min.x,Ie=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,et=j.min.x,ot=j.min.y,Tt=j.isBox3?j.min.z:0;else{let At=Math.pow(2,-Z);ke=Math.floor(A.width*At),Ie=Math.floor(A.height*At),A.isDataArrayTexture?Ue=Ot.depth:A.isData3DTexture?Ue=Math.floor(Ot.depth*At):Ue=1,et=0,ot=0,Tt=0}Y!==null?(Ce=Y.x,_t=Y.y,Gt=Y.z):(Ce=0,_t=0,Gt=0);let It=Se.convert(V.format),rn=Se.convert(V.type),Ye;V.isData3DTexture?(at.setTexture3D(V,0),Ye=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(at.setTexture2DArray(V,0),Ye=k.TEXTURE_2D_ARRAY):(at.setTexture2D(V,0),Ye=k.TEXTURE_2D),Me.activeTexture(k.TEXTURE0),Me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),Me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Me.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let vn=Me.getParameter(k.UNPACK_ROW_LENGTH),Ct=Me.getParameter(k.UNPACK_IMAGE_HEIGHT),bn=Me.getParameter(k.UNPACK_SKIP_PIXELS),Qt=Me.getParameter(k.UNPACK_SKIP_ROWS),Xs=Me.getParameter(k.UNPACK_SKIP_IMAGES);Me.pixelStorei(k.UNPACK_ROW_LENGTH,Ot.width),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ot.height),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,et),Me.pixelStorei(k.UNPACK_SKIP_ROWS,ot),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,Tt);let Ci=A.isDataArrayTexture||A.isData3DTexture,Hi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let At=Qe.get(A),un=Qe.get(V),Yn=Qe.get(At.__renderTarget),kt=Qe.get(un.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let F=0;F<Ue;F++)Ci&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,Z,Tt+F),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.get(V).__webglTexture,Ae,Gt+F)),k.blitFramebuffer(et,ot,et+ke,ot+Ie,Ce,_t,Ce+ke,_t+Ie,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Qe.has(A)){let At=Qe.get(A),un=Qe.get(V);Me.bindFramebuffer(k.READ_FRAMEBUFFER,z),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Yn=0;Yn<Ue;Yn++)Ci?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.__webglTexture,Z,Tt+Yn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,At.__webglTexture,Z),Hi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,Ae,Gt+Yn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,Ae),Z!==0?k.blitFramebuffer(et,ot,et+ke,ot+Ie,Ce,_t,Ce+ke,_t+Ie,k.COLOR_BUFFER_BIT,k.NEAREST):Hi?k.copyTexSubImage3D(Ye,Ae,Ce,_t,Gt+Yn,et,ot,ke,Ie):k.copyTexSubImage2D(Ye,Ae,Ce,_t,et,ot,ke,Ie);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Hi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ye,Ae,Ce,_t,Gt,ke,Ie,Ue,It,rn,Ot.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Ye,Ae,Ce,_t,Gt,Ot.width,Ot.height,Ue,It,Ot.data):k.texSubImage3D(Ye,Ae,Ce,_t,Gt,ke,Ie,Ue,It,rn,Ot):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ae,Ce,_t,ke,Ie,It,rn,Ot.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,Ce,_t,Ot.width,Ot.height,It,Ot.data):k.texSubImage2D(k.TEXTURE_2D,Ae,Ce,_t,ke,Ie,It,rn,Ot);Me.pixelStorei(k.UNPACK_ROW_LENGTH,vn),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,bn),Me.pixelStorei(k.UNPACK_SKIP_ROWS,Qt),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,Xs),Ae===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(Ye),Me.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&at.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?at.setTextureCube(A,0):A.isData3DTexture?at.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?at.setTexture2DArray(A,0):at.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){J=0,L=0,G=null,Me.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Wa=new B;function _i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(e),Wa[n]=0,Wa.normalize();let c=.5*a/(a+o),h=1-Wa.angleTo(i)/l;return Math.sign(Wa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var On=class i extends yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,x=d.length/6,_=new B,p=.5/a;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*r,d[m+1]=h.y*Math.sign(l.y)+c.y*r,d[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:_.set(1,0,0),u[v+0]=_i(_,c,"z","y",r,n),u[v+1]=1-_i(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-_i(_,c,"z","y",r,n),u[v+1]=1-_i(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-_i(_,c,"x","z",r,e),u[v+1]=_i(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-_i(_,c,"x","z",r,e),u[v+1]=1-_i(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-_i(_,c,"x","y",r,e),u[v+1]=1-_i(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=_i(_,c,"x","y",r,e),u[v+1]=1-_i(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Xa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let x=0;x<u.count;++x)d.push(u.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=tf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][f]);let x=tf(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function tf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?qn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ln(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let f=0,u=h.count;f<u;f++)for(let x=0;x<t;x++){let _=h.getComponent(f,x);o.setComponent(f+d,x,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var __=new Float64Array(1),$1=new Int32Array(__.buffer);var Bn=Math.PI,Vs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),v_=i=>1+2*Math.pow(i-1,3)+1*Math.pow(i-1,2),xn=(i,e,t)=>i+(e-i)*t,nf=7,hn=()=>(nf=nf*16807%2147483647)/2147483647;function ts(i,e){let t=[],n=new Be(i);return{G:t,add(s,r,a=0,o=0,l=0,c=0,h=0,d=0){s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let f=new Et().compose(new B(a,o,l),new si().setFromEuler(new pi(h,d,c)),new B(1,1,1));s.applyMatrix4(f);let u=new Be(r).lerp(n,e),x=s.attributes.position.count,_=new Float32Array(x*3);for(let p=0;p<x;p++)_.set([u.r,u.g,u.b],p*3);s.setAttribute("color",new ln(_,3)),t.push(s)},fin(s){return new me(Xa(t),s)}}}var Nt=(i,e,t)=>new yn(i,e,t);function y_(i,e,t,n){let s=ts(n.teinte,n.k),r=ts("#000",0),a=2.4,o=i*.72,l="#5a3319",c=a/2,h=new Xn;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(i/2,e),h.lineTo(0,e+o),h.lineTo(-i/2,e),h.closePath(),s.add(new gi(h,{depth:a,bevelEnabled:!1}),t,0,0,-a/2);let d=Math.atan2(o,i/2),f=Math.hypot(i/2,o)+.34;[-1,1].forEach(T=>{let y=T*(i/4+.04),g=e+o/2-.02;s.add(Nt(f,.13,a+.42),n.toit||"#8f3a24",y,g+.05,0,-T*d),n.neige&&s.add(Nt(f*.97,.13,a+.46),"#ffffff",y+T*.075,g+.15,0,-T*d)});let u=(T,y,g,b,R=0)=>s.add(Nt(T,y,.07),l,g,b,c+.02,R),x=Math.max(1,Math.round(e/1.35)),_=e/x;for(let T=0;T<=x;T++)u(i,.1,0,Math.max(.06,T*_));let p=Math.round(i/.72);for(let T=0;T<=p;T++)u(.09,e,-i/2+.045+T*(i-.09)/p,e/2);u(.09,o*.96,0,e+o*.47),u(i*.52,.09,0,e+o*.46),[-1,1].forEach(T=>{u(.08,o*.78,T*i*.13,e+o*.26,T*.75);for(let y=x>1?1:0;y<x;y++)u(.08,_*1.08,T*(i/2-(i-.09)/p/2),_*(y+.5),T*.55)});let m=(T,y,g,b)=>{if(s.add(Nt(g+.1,b+.1,.05),"#fff6e6",T,y,c+.05),r.add(Nt(g,b,.05),n.vitre[hn()<n.allume?0:1],T,y,c+.07),s.add(Nt(.035,b,.02),"#fff6e6",T,y,c+.1),s.add(Nt(g,.035,.02),"#fff6e6",T,y,c+.1),[-1,1].forEach(R=>s.add(Nt(g*.42,b+.08,.05),n.volet,T+R*(g*.76+.03),y,c+.06)),n.fleurs)for(let R=0;R<5;R++)s.add(new ps(.065,0),["#ff4d5e","#ffffff","#ffc533"][R%3],T-g*.45+R*g*.23,y-b/2-.07,c+.13);n.neige&&s.add(Nt(g+.16,.07,.14),"#ffffff",T,y-b/2-.07,c+.1)},v=i>2.6?3:2;for(let T=0;T<x;T++)for(let y=0;y<v;y++){let g=(y-(v-1)/2)*(i/v);!T&&y===v>>1?(s.add(Nt(.52,.95,.06),"#6e2a1a",g,.48,c+.06),r.add(Nt(.3,.3,.04),n.vitre[0],g,.72,c+.1)):m(g,_*(T+.52),.36,.48)}if(m(0,e+o*.27,.28,.34),s.add(Nt(.3,.8,.3),"#9a5a44",i*.24,e+o*.78,-.3),n.neige&&s.add(Nt(.36,.1,.36),"#fff",i*.24,e+o*.78+.43,-.3),n.cigogne){let T=i*.24,y=e+o*.78+.42;s.add(new Nn(.34,.24,.16,12),"#7a5432",T,y+.06,-.3);let g=(b,R,E,I,U=0)=>s.add(new Jt(b,14,10),R,T+E,y+I,-.3+U);[-.05,.05].forEach(b=>s.add(Nt(.03,.34,.03),"#ff6a2a",T+b,y+.28,-.3)),g(.2,"#fff",0,.55),g(.13,"#1a1a1a",.17,.5),s.add(new Nn(.05,.07,.36,8),"#fff",T-.15,y+.8,-.3,.25),g(.095,"#fff",-.2,1),s.add(new Jn(.035,.36,8),"#ff6a2a",T-.45,y+.97,-.3,Bn/2+.12)}let S=new tt,M=s.fin(n.mat);return S.add(M),S.add(r.fin(n.lum)),S}function M_(i){let e=ts(i.teinte,i.k),t=ts("#000",0);e.add(Nt(1.5,5.2,1.5),"#f3e4c8",0,2.6),[.08,2.2,3.7,5.15].forEach(s=>e.add(Nt(1.62,.12,1.62),"#c9785a",0,s)),[-1,1].forEach(s=>e.add(Nt(.16,5.2,.1),"#c9785a",s*.7,2.6,.75)),e.add(new Jn(1.22,2.9,4),i.toit||"#7c3a2a",0,6.65,0,0,0,Bn/4),i.neige&&e.add(new Jn(.72,1.72,4),"#fff",0,7.32,.02,0,0,Bn/4),t.add(new Ti(.42,28),i.vitre[0],0,4.45,.78),e.add(Nt(.05,.3,.02),"#222",0,4.57,.8),e.add(Nt(.22,.05,.02),"#222",.1,4.45,.8),[-.3,.3].forEach(s=>t.add(Nt(.24,.7,.05),i.vitre[0],s,2.95,.77)),e.add(new Jt(.09,10,8),"#ffc533",0,8.15);let n=new tt;return n.add(e.fin(i.mat),t.fin(i.lum)),n}function S_(i,e=1.9){let t=ts(i.teinte,i.k);if(t.add(new Nn(.1,.14,.5,8),"#5a3319",0,.25),i.neige)for(let s=0;s<3;s++)t.add(new Jn(.8-s*.2,e*.5,12),"#1c6b3e",0,.55+e*.2+s*e*.27),t.add(new Jn(.5-s*.13,e*.29,12),"#ffffff",0,.62+e*.31+s*e*.27);else t.add(new ps(.72,2),"#3fae5a",0,1.25),t.add(new ps(.5,2),"#52c06c",.35,1.65,.1),t.add(new ps(.46,2),"#37994e",-.4,1.55,.1);let n=new tt;return n.add(t.fin(i.mat)),n}function b_(i){let e=new tt,t=[],n=["#2f6fd0","#ffc533","#2e9e5b","#ff7a1a","#e0409a","#c91817","#7a4fd0"],s=(o,l,c,h=20)=>new Nn(o,l,c,h);n.forEach((o,l)=>{let c=ts("#fff",0);c.add(s(.5,.5,.12,30),"#e0ad6d",0,1.32,0,0,Bn/2),c.add(s(.46,.46,.06,30),o,0,1.32,.08,0,Bn/2),c.add(Nt(.2,.5,.13),"#e0ad6d",0,.62,0),[-1,1].forEach(d=>{c.add(new Jt(.105,12,8),"#fff",d*.16,1.4,.1),c.add(new Jt(.055,10,8),"#111",d*.15,1.39,.185),c.add(Nt(.16,.1,.28),"#fff",d*.14,.06,.05),c.add(Nt(.07,.32,.07),"#fff",d*.12,.25,0)}),c.add(new Mn(.13,.028,6,16,Bn),"#3a0506",0,1.24,.12,Bn),c.add(new Jn(.25,.55,18),n[(l+3)%7],0,2.02,0,-.08),c.add(new Jt(.075,10,8),"#fff",.03,2.32,0),l%2?(c.add(s(.018,.018,1.5,6),"#fff",.55,1.5,.1),c.add(Nt(.5,.34,.02),["#c91817","#2f5fa7","#ffc533"][l%3],.8,2.08,.1)):(c.add(s(.2,.2,.24,18),"#fff",0,.8,.28,0,Bn/2),c.add(s(.205,.205,.06,18),"#c91817",0,.8,.4,0,Bn/2));let h=c.fin(i);h.userData={i:l,x:l*1.5+(l>3?3.6:0)},e.add(h),t.push(h)});let r=ts("#fff",0);r.add(Nt(2.6,.5,1.1),"#c91817",0,.62,0),r.add(Nt(2.7,.1,1.2),"#ffc533",0,.9,0);for(let o=0;o<9;o++)r.add(new Jt(.13,10,8),["#fff","#2f6fd0","#2e9e5b"][o%3],-1.2+o*.3,.4,.58);[-.85,.85].forEach(o=>{r.add(s(.3,.3,.14,20),"#222",o,.22,.6,0,Bn/2),r.add(s(.12,.12,.16,14),"#ffc533",o,.22,.61,0,Bn/2)}),r.add(new Jt(.85,28,20),"#fffaf0",0,1.78,0),r.add(new Mn(.855,.05,8,40),"#c91817",0,1.78,0,0,Bn/2.4),[-1.1,1.1].forEach(o=>{r.add(s(.03,.03,1.7,6),"#fff",o,1.7,0),r.add(Nt(.5,.32,.02),"#2f5fa7",o+.25,2.36,0)});let a=r.fin(i);return a.userData={i:9,x:7.6,char:1},e.add(a),t.push(a),{g:e,maj(o){t.forEach(l=>{let c=l.userData,h=9.5-((o*1.15+17-c.x)%26+26)%26,d=Math.abs(Math.sin(o*4.2+c.i*1.1));l.position.set(h,c.char?Math.abs(Math.sin(o*8))*.03:d*.24,0),l.rotation.set(0,c.char?0:-.45,c.char?0:Math.sin(o*4.2+c.i*1.1)*.13),l.scale.setScalar(c.char?1:.95)})}}}function T_(){let i=ts("#fff",0),e="#0a2c1d",t=(r,a,o,l=1,c=1)=>{let h=new Jt(r,12,8);h.scale(l,c,.6),i.add(h,e,a,o)},n=(r,a,o,l,c=.035)=>i.add(Nt(Math.hypot(o-r,l-a),c,c),e,(r+o)/2,(a+l)/2,0,Math.atan2(l-a,o-r));return t(.34,0,.42,1.5,.7),n(-.55,.1,.6,.1,.05),n(.6,.1,.74,.28,.05),n(-.3,.1,-.3,.4),n(.3,.1,.3,.4),n(-.5,.5,-.62,.95,.09),t(.27,-.05,.98),n(-.05,.55,-.05,.8,.12),i.add(new Jn(.17,.36,10),e,-.12,1.32,0,.35),t(.22,-.42,.72),[1.35,2.15,2.95].forEach((r,a)=>{let o=.42+a*.07;t(.2,r,o,1.55,.8),n(r+.24,o+.05,r+.4,o+.36,.09),t(.1,r+.46,o+.4,1.4,.9),n(r-.22,o-.05,r-.42,o-.34),n(r-.16,o-.08,r-.2,o-.4),n(r+.2,o-.05,r+.44,o-.26),n(r+.14,o-.08,r+.3,o-.38),n(r+.4,o+.46,r+.3,o+.72,.028),n(r+.34,o+.6,r+.46,o+.74,.025),n(r+.34,o+.6,r+.2,o+.68,.025)}),n(.6,.45,2.9,.56,.018),i.add(new Jt(.06,10,8),"#ff4a3a",3.55,.97,.1),i.fin(new Ht({vertexColors:!0,toneMapped:!1}))}function sf(i,e,t,n=1){let s=n>1?84:46,r=e*s,a=new an(new Bt(1,1),new Ht({map:i,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),r),o=new Vt,l=new Be,c=Array.from({length:e},(d,f)=>({t:-f*1.15-.8,p:null}));a.frustumCulled=!1;let h=Array.from({length:s},(d,f)=>{let u=1-2*(f+.5)/s,x=f*2.39996,_=Math.sqrt(1-u*u);return[Math.cos(x)*_,u,Math.sin(x)*_]});for(let d=0;d<r;d++)a.setColorAt(d,l.set("#000"));return{m:a,maj(d,f){c.forEach((u,x)=>{u.t+=d*(f?1.5:1),(u.t>2.6||!u.p&&u.t>0)&&(u.t=0,u.p=t(),u.c=new Be(["#ffd27a","#ff6a5a","#9dffb0","#8fc8ff","#ffb0ec"][Math.random()*5|0]),u.r=(1.3+Math.random()*.8)*n);let _=u.p&&u.t>=0,p=u.t-.65;if(!((!_||p>1.8)&&u.z)){u.z=!_||p>1.8;for(let m=0;m<s;m++){let v=x*s+m,S=h[m];if(!_||p>1.8)o.scale.setScalar(0);else if(p<0){let M=Vs(u.t/.65-m*.011);o.position.set(u.p[0],u.p[1]-4.5*(1-M)*(1-M),u.p[2]),o.scale.setScalar(m<14?.2*(1-m/14):0)}else{let M=1-Math.pow(1-Vs(p/1.5),3);o.position.set(u.p[0]+S[0]*M*u.r,u.p[1]+S[1]*M*u.r-p*p*.42,u.p[2]+S[2]*M*u.r),o.scale.setScalar((n>1?.36:.44)*(1-Vs(p/1.8))*(.7+.5*Math.sin(p*22+m)))}o.updateMatrix(),a.setMatrixAt(v,o.matrix),a.setColorAt(v,p<.12&&p>=0?l.set("#fff"):u.c||l.set("#000"))}}}),a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}}}var li=typeof innerWidth<"u"&&innerWidth<768;function rf(i,e,t,n=()=>!0){let s=()=>r.push({g:new tt,E:[]}),r=[],a=()=>new xi({vertexColors:!0}),o=()=>new Ht({vertexColors:!0,toneMapped:!1});function l(d,f){d.mat=a(),d.mat.color.setScalar(d.clair||1),d.lum=o();let u=new tt,x=[];i.add(u);let _=document.createElement("canvas");_.width=4,_.height=128;let p=_.getContext("2d"),m=p.createLinearGradient(0,0,0,128);m.addColorStop(0,"rgba(255,255,255,0)"),m.addColorStop(.18,"rgba(255,255,255,1)"),m.addColorStop(.5,"rgba(255,255,255,.75)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.fillRect(0,0,4,128);let v=new me(new Bt(60,8.6),new Ht({color:d.sol,map:new bi(_),transparent:!0,depthWrite:!1}));v.rotation.x=-Bn/2,v.position.set(0,-.5,-8.9),v.renderOrder=-1,u.add(v);let S=(y,g,b,R,E=1)=>{y.position.set(g,-.5,b),y.userData={d:R,s:E,x:g},u.add(y),x.push(y)},M=()=>{let y=new tt;return[0,1].forEach(g=>{let b=[];x.forEach(R=>{let E=R.children[g];if(!E)return;let I=E.geometry.clone();I.applyMatrix4(new Et().compose(R.position,new si,new B().setScalar(R.userData.s))),b.push(I)}),y.add(new me(Xa(b),g?d.lum:d.mat))}),y.visible=!1,u.add(y),y};return[[-11.4,-9.4,2.5,2.7],[-8.6,-10.2,2.9,1.9],[-5.9,-9.3,2.3,2.8],[-3.3,-10,2.7,2],[3.3,-9.6,2.5,2.75],[6,-9.2,2.9,1.8],[8.8,-10,2.4,2.7]].forEach((y,g)=>S(y_(y[2],y[3],f[g%f.length],{...d,volet:d.volets[g%d.volets.length],cigogne:g===4&&d.cig}),y[0],y[1],.12+Math.abs(y[0])*.05)),S(M_(d),-1.9,-11.6,.05,.74),[[-7.3,-7.9],[-1.6,-8.6],[4.7,-7.7],[7.6,-7.8],[1.9,-8.8],[-10,-7.7]].forEach((y,g)=>S(S_(d,1.6+g%3*.25),y[0],y[1],.45+g*.06)),{g:u,E:x,F:M()}}function c(d,f,u,x){let _=f.length,p=new an(new Bt(1,1),new Ht({map:e,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),_),m=new Vt,v=new Be;f.forEach((M,T)=>{m.position.set(...M),m.scale.setScalar(x*(M[3]||1)),m.updateMatrix(),p.setMatrixAt(T,m.matrix),p.setColorAt(T,v.set(u[T%u.length]))}),p.frustumCulled=!1,d.add(p);let S=f.map((M,T)=>new Be(u[T%u.length]));return M=>{for(let T=0;T<_;T++)p.setColorAt(T,v.copy(S[T]).multiplyScalar(.45+.55*Math.abs(Math.sin(M*1.7+T*1.9))));p.instanceColor.needsUpdate=!0}}let h=(d,f,u,x,_,p)=>Array.from({length:p},(m,v)=>{let S=v/(p-1);return[xn(d,f,S),u-x*4*S*(1-S),_]});if(!n(0))s();else{let d=l({teinte:"#0f5a3a",k:.34,sol:"#8fcfb0",clair:1.4,neige:1,vitre:["#ffc861","#20493a"],allume:.55,volets:["#2e7d57","#b23a2e","#2f5fa7"]},["#f3e6cf","#e8cfa2","#d9e4dc","#eac7ae"]),f=new me(new Ti(.85,48),new Ht({color:"#fff6d8",toneMapped:!1}));f.position.set(li?3.1:4.6,li?4.75:5.5,-14);let u=new me(new Bt(6.5,6.5),new Ht({map:e,transparent:!0,opacity:.34,depthWrite:!1,blending:Pn,color:"#ffefb8"}));u.position.set(li?3.1:4.6,li?4.75:5.5,-14.1),d.g.add(u,f);let x=c(d.g,Array.from({length:34},()=>[xn(-15,14,hn()),xn(4.5,9.4,hn()),-15,.5+hn()]),["#fff","#d7ffe9"],.2),_=T_();d.g.add(_),r.push({...d,maj:(p,m,v,S)=>{x(p);let M=(S-1.8)%11/5.2;_.visible=S>1.8&&M<1,_.position.set(xn(-6,11,M),(li?3.3:4.05)+Math.sin(M*Bn)*.85+Math.sin(p*3)*.08,-13.2),_.rotation.z=xn(.22,-.2,M),_.scale.setScalar(.62)}})}if(!n(1))s();else{let d=l({teinte:"#7a0f10",k:.36,sol:"#e9a99c",clair:1.45,neige:1,vitre:["#ffd27a","#ffb84a"],allume:.8,volets:["#1c8a4a","#8d1412","#f3e6cf"]},["#f6dfc0","#efc9a0","#f3e6cf","#e2b08c"]),f=[...h(-12,-5.2,5.2,1.1,-7.4,20),...h(-5.2,1.2,5.2,1.2,-7.4,20),...h(1.2,8.5,5.2,1.3,-7.4,22)],u=c(d.g,f,["#ffd98a","#ff8a5a","#fff3cf","#8dffb0"],.44),x=c(d.g,Array.from({length:22},()=>[xn(-13,10,hn()),xn(.6,7.5,hn()),xn(-6.6,-6,hn()),.6+hn()]),["#a8502c","#a8803c"],.85),_=sf(e,4,()=>[xn(-4,8,Math.random()),xn(4.5,5.5,Math.random()),-14]);d.g.add(_.m),r.push({...d,maj:(p,m,v)=>{u(p),x(p*.5),_.maj(m,v>.5)}})}if(!n(2))s();else{let d=l({teinte:"#8fc4ff",k:.06,clair:1.6,sol:"#8fd07a",neige:0,fleurs:1,cig:1,vitre:["#dff1ff","#a9d2ff"],allume:.5,toit:"#c4583a",volets:["#2e9e5b","#c91817","#2f5fa7","#ffffff"]},["#ffd35c","#ff9fae","#fff1d6","#8fd6c0","#ffb074","#bcd4ff"]),f=ts("#ffffff",0);[[-7.5,5.6,.8],[1.2,6.1,.6],[6.4,5.3,.85]].forEach(_=>[[0,0,.62],[.62,-.08,.46],[-.6,-.1,.44],[.2,.26,.44]].forEach(p=>f.add(new Jt(p[2]*_[2],18,12),"#ffffff",_[0]+p[0]*_[2],_[1]+p[1]*_[2],0)));let u=f.fin(new Ht({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1}));u.position.z=-14,d.g.add(u);let x=b_(a());x.g.children.forEach(_=>_.material.color.setScalar(1.7)),x.g.position.set(0,-.35,-6.6),d.g.add(x.g),r.push({...d,maj:_=>{u.position.x=Math.sin(_*.12)*1.2,x.maj(_)}})}if(!n(3))s();else{let d=new tt;i.add(d);let f=6,u=38,x=f*u,_=new an(new fs(.27,.42,4,10),new xi,x),p=new an(new Jt(.215,14,10),new xi,x),m=new an(new fs(.075,.36,3,6),new xi,x*2),v=new Be,S=new Vt,M=[];for(let I=0;I<f;I++)for(let U=0;U<u;U++){let P=I*u+U;M.push({x:(U-(u-1)/2)*.86+I%2*.43+(hn()-.5)*.18,y:.05+I*.74,z:-7.6-I*1.05,p:hn()*6,s:.9+hn()*.2});let z=1-I*.1;_.setColorAt(P,v.set(["#c91817","#ffffff","#2f5fa7","#3a3a3a","#ffc533","#c91817","#7c1412"][hn()*7|0]).lerp(new Be("#2a0505"),.42+.09*I)),p.setColorAt(P,v.set(["#f0c09a","#d99b73","#8d5a3c","#f7d3b5"][hn()*4|0]).lerp(new Be("#2a0505"),.3+.1*I)),m.setColorAt(P*2,v),m.setColorAt(P*2+1,v)}[_,p,m].forEach(I=>{I.frustumCulled=!1,d.add(I)});let T=new xi({color:"#240606"});for(let I=0;I<f;I++){let U=new me(Nt(46,.74,1.05),T);U.position.set(0,-.68+I*.74,-7.6-I*1.05),d.add(U)}let y=t("TT ROSENAU   ★   OPEN DU HAUT-RHIN   ★   20 ET 21 MARS   ★   ");y.wrapS=$i,y.repeat.set(2.27,1);let g=new me(new Bt(44,.86),new Ht({map:y,toneMapped:!1}));g.position.set(0,.42,-6.2);let b=new me(Nt(44.2,1,.1),new xi({color:"#111"}));b.position.set(0,.42,-6.27),d.add(g,b);let R=new an(new Bt(1,1),new Ht({map:e,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),7),E=Array.from({length:7},()=>({t:hn()*3,q:0}));R.frustumCulled=!1,d.add(R),r.push({g:d,E:[],maj(I,U,P){for(let z=0;z<x;z++){let H=M[z],J=Math.max(0,Math.sin(I*1.5-H.x*.32+Math.floor(z/u)*.15)),L=Math.pow(J,10),G=L*.38+Math.abs(Math.sin(I*5.5+H.p))*(.045+P*.3),X=H.y+G;S.rotation.set(0,0,Math.sin(I*2+H.p)*.05),S.scale.setScalar(H.s),S.position.set(H.x,X,H.z),S.updateMatrix(),_.setMatrixAt(z,S.matrix),S.position.y=X+.68*H.s,S.updateMatrix(),p.setMatrixAt(z,S.matrix);let $=Math.max(L,P*.9*(.6+.4*Math.sin(I*9+H.p)));for(let te=0;te<2;te++){let ce=te?1:-1;S.position.set(H.x+ce*(.3+.06*$),X+xn(.02,.72,$),H.z+.12),S.rotation.set(0,0,-ce*xn(.25,-.3,$)),S.scale.setScalar(H.s),S.updateMatrix(),m.setMatrixAt(z*2+te,S.matrix)}}_.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0,y.offset.x=I*.035,E.forEach((z,H)=>{z.t-=U*(1+P*2.5),z.t<0&&(z.t=.5+Math.random()*2.6,z.q=1,z.p=M[Math.random()*x|0]),z.q*=Math.pow(9e-4,U),S.rotation.set(0,0,0),S.position.set(z.p?z.p.x:0,z.p?z.p.y+.9:-50,z.p?z.p.z+.5:0),S.scale.setScalar(z.q>.03?.4+z.q*2.1:0),S.updateMatrix(),R.setMatrixAt(H,S.matrix)}),R.instanceMatrix.needsUpdate=!0}})}if(!n(4))s();else{let d=l({teinte:"#1a2a8a",k:.42,clair:1.25,sol:"#8ea2e8",neige:1,vitre:["#ffd27a","#ffb84a"],allume:.9,volets:["#c91817","#2f5fa7","#1c8a4a"]},["#f3e6cf","#e8cfa2","#d9def0","#eac7ae"]),f=c(d.g,Array.from({length:40},()=>[xn(-15,14,hn()),xn(4,9,hn()),-16,.5+hn()]),["#fff","#cfdcff"],.2),u=sf(e,innerWidth<768?5:8,()=>[xn(li?-4:-9,li?4.5:9,Math.random()),xn(4.1,li?5.2:5.9,Math.random()),-13.5],li?1.25:1.7);d.g.add(u.m),r.push({...d,maj:(x,_)=>{f(x),u.maj(_,!0)}})}if(!n(5))s();else{let d=new tt;i.add(d);let f=document.createElement("canvas");f.width=2048,f.height=1024;let u=f.getContext("2d");u.fillStyle="#fff8ea",u.fillRect(0,0,2048,1024),u.fillStyle="#c91817",u.textAlign="center",[512,1536].forEach(v=>{u.font='400 70px Titre,"Arial Black",Arial',u.fillText("★ ★ ★",v,330),u.font='400 92px Titre,"Arial Black",Arial',u.fillText("40+",v,760)}),u.fillStyle="rgba(120,90,40,.22)",u.fillRect(0,509,2048,5);let x=new bi(f);x.colorSpace=An,x.anisotropy=8;let _=new me(new Jt(li?3.5:3.75,64,48),new Rn({map:x,color:"#4d473d",roughness:.8,emissive:"#fff3dc",emissiveMap:x,emissiveIntensity:.72}));_.position.set(li?0:.1,li?2.5:2.35,-9),_.rotation.set(.12,-Bn/2,-.2),d.add(_);let p=new me(new Bt(17,17),new Ht({map:e,transparent:!0,opacity:.32,depthWrite:!1,blending:Pn,color:"#ff5a3c"}));p.position.set(0,2.4,-13),d.add(p);let m=c(d,Array.from({length:40},()=>[xn(-14,10,hn()),xn(-.2,7.5,hn()),xn(-8,-11.5,hn()),.5+hn()]),["#ff5a3c","#ffd9a0","#c91817"],.7);r.push({g:d,E:[],maj:v=>{m(v*.6),_.rotation.y=-Bn/2+Math.sin(v*.25)*.35,_.position.y=(li?2.5:2.35)+Math.sin(v*.7)*.06}})}return r.forEach(d=>d.g.visible=!1),{M:r,maj(d,f,u,x,_,p){r.forEach((m,v)=>{let S=v===d,M=v===u.n;if(m.g.visible=S&&f>=0||M&&u.q<.7,!m.g.visible)return;let T=M&&!S?1-Vs(u.q/.55):1;if(m.E.length){m.g.position.y=S?-(1-Vs(f/.5))*2.2:-(1-T)*4;let y=S&&f>1.7;m.F.visible=y,m.E.forEach(g=>{if(g.visible=!y,y)return;let b=g.userData,R=S?Vs((f-b.d)/.75):T,E=S?Math.max(.001,v_(R)):Math.max(.001,R);g.scale.set(b.s*(.6+.4*Math.min(1,E)),b.s*E,b.s),g.rotation.x=S?-(1-R)*.9:0})}else m.g.position.y=S?-(1-Math.pow(Vs(f/.9),.5))*5:-(1-T)*6;m.maj&&m.maj(x,_,p,f)})}}}var qa=class i extends me{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ii,d=new B,f=new B,u=new B,x=new Et,_=new B(0,0,-1),p=new Dt,m=new B,v=new B,S=new Dt,M=new Et,T=new cn(r,a,{samples:c,type:Un}),y=new Cn({name:l.name!==void 0?l.name:"unspecified",uniforms:jl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=T.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(g,b,R){let E=this.getReflectionCamera(R);if(f.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(R.matrixWorld),x.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(x),m.subVectors(f,u),m.dot(d)>0===!0&&this.forceUpdate===!1)return;m.reflect(d).negate(),m.add(f),x.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(x),_.add(u),v.subVectors(f,_),v.reflect(d).negate(),v.add(f),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(x),E.up.reflect(d),E.lookAt(v),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(p.x)+U.elements[8])/U.elements[0],S.y=(Math.sign(p.y)+U.elements[9])/U.elements[5],S.z=-R.far,S.w=1):(S.x=(Math.sign(p.x)+U.elements[8])/U.elements[0],S.y=(Math.sign(p.y)+U.elements[9])/U.elements[5],S.z=-1,S.w=(1+U.elements[10])/U.elements[14]),p.multiplyScalar(2/p.dot(S)),U.elements[2]=p.x,U.elements[6]=p.y,E.isOrthographicCamera?(U.elements[10]=p.z-o,U.elements[14]=p.w-1):(U.elements[10]=p.z+1-o,U.elements[14]=p.w),n.visible=!1;let P=g.getRenderTarget(),z=g.xr.enabled,H=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(T),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(b,E),g.xr.enabled=z,g.shadowMap.autoUpdate=H,g.setRenderTarget(P);let J=R.viewport;J!==void 0&&g.state.viewport(J),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let b=this._reflectionCameras.get(g);return b===void 0&&(b=g.clone(),this._reflectionCameras.set(g,b)),b}}};qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function af(i,e,t){let n={type:Un,depthBuffer:!0},s={type:Un,depthBuffer:!1},r=new cn(4,4,n),a=new cn(4,4,s),o=new cn(4,4,s),l=new cn(4,4,s),c=new cn(4,4,s),h=new Ui,d=new Er(-1,1,1,-1,0,1),f=new me(new Bt(2,2));f.frustumCulled=!1,h.add(f);let u="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",x=(P,z,H={})=>new Cn({uniforms:P,vertexShader:u,fragmentShader:"varying vec2 v;"+z,depthTest:!1,depthWrite:!1,blending:ji,...H}),_=x({t:{value:null},d:{value:new ue}},"uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,v)*.1474;float w[6];w[0]=.1370;w[1]=.1101;w[2]=.0764;w[3]=.0458;w[4]=.0237;w[5]=.0106;for(int i=0;i<6;i++){vec2 o=d*float(i+1);s+=(texture2D(t,v+o)+texture2D(t,v-o))*w[i];}gl_FragColor=s/.9546;}"),p=x({t:{value:null}},"uniform sampler2D t;void main(){vec4 c=texture2D(t,v);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*smoothstep(.72,1.25,l),0.);}"),m=x({t:{value:null},h:{value:null},k:{value:.8}},`uniform sampler2D t,h;uniform float k;void main(){vec4 c=texture2D(t,v);vec3 b=texture2D(h,v).rgb*k;float a=clamp(c.a,0.,1.);vec3 r=c.rgb/max(a,.001);gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a+b*.55,a);}`,{blending:Ra,blendSrc:hl,blendDst:Bs,transparent:!0}),v=(P,z)=>{f.material=P,i.setRenderTarget(z),i.render(h,d)},S=4,M=4,T=new qa(new Bt(7,8.5),{textureWidth:448,textureHeight:224,clipBias:.002,multisample:0,shader:{name:"reflet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 p;void main(){u=textureMatrix*vec4(position,1.);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 u;varying vec3 p;void main(){vec2 q=u.xy/u.w;vec4 c=vec4(0.);for(int i=-4;i<=4;i++)c+=texture2D(tDiffuse,q+vec2(mod(float(i),2.)*.0036-.0018,float(i)*.0044));c/=9.;gl_FragColor=vec4(c.rgb/max(c.a,.001),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=c.a*.3;}`}});T.material.transparent=!0,T.material.depthWrite=!1,T.rotation.x=-Math.PI/2,T.position.set(0,.006,-1.25),T.renderOrder=1,e.add(T);let y=T.onBeforeRender,g=0,b=null,R=!0;T.onBeforeRender=(...P)=>{R&&y.apply(T,P)};let E=new Cn({vertexShader:"attribute vec3 g;varying vec3 u;void main(){u=g;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec3 u;void main(){gl_FragColor=vec4(0.,0.,0.,u.z<0.?1.-smoothstep(0.,1.,u.x):clamp(length(u.xy-vec2(u.z))-u.z+.5,0.,1.));}",depthTest:!1,depthWrite:!1,transparent:!0,blending:Ra,blendSrc:Ia,blendDst:Bs,blendSrcAlpha:Ia,blendDstAlpha:Bs}),I=new Ui,U=new me(new Ut,E);return U.frustumCulled=!1,I.add(U),{A:r,mir:T,async prets(){let P=[];for(let[z,H]of[[_,a],[p,l],[m,null]])f.material=z,i.setRenderTarget(H),P.push(i.compileAsync(h,d));P.push(i.compileAsync(I,d)),i.setRenderTarget(null),T.visible&&P.push(i.compileAsync(T,t,e)),await Promise.all(P)},async amorce(P){e.updateMatrixWorld();let z=T.visible,H=[],J=e.children.filter(G=>!G.isLight&&G!==T);e.traverse(G=>{G.isLight||G===e||G===T||(H.push([G,G.visible,G.frustumCulled]),G.visible=!0,G.frustumCulled=!1)}),J.forEach(G=>G.visible=!1),T.visible=!1;let L=T.getRenderTarget();for(let G of J){let X=0;G.traverse($=>{($.isMesh||$.isSprite)&&(X|=$.layers.mask)}),X&&(G.visible=!0,X&2?(i.shadowMap.autoUpdate=!1,t.layers.set(1),i.setRenderTarget(r),i.render(e,t)):(i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),i.render(e,t),z&&(i.shadowMap.autoUpdate=!1,t.layers.set(0),i.setRenderTarget(L),i.render(e,t))),G.visible=!1,await P())}H.forEach(([G,X,$])=>{G.visible=X,G.frustumCulled=$});for(let[G,X]of[[_,a],[p,l],[m,null]])G.uniforms.t.value=r.texture,v(G,X);i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),T.visible=z,z&&(i.render(e,t),await P())},reflet:!0,coins:null,x0:0,x1:0,taille(P,z,H,J,L=0){this.W=P,this.H=z,this.DB=L,this.pr=H;let G=H*(J?.5:.46);this.nb=z*G,b=null,S=Math.max(4,P*G|0),M=Math.max(4,(z+L)*G|0),r.setSize(S,M),a.setSize(S,M),o.setSize(S,M),l.setSize(S>>2,M>>2),c.setSize(S>>2,M>>2),T.visible=!J&&this.reflet,this.x0=J||P<1e3?0:.2*P,this.x1=.36*P,this.forme()},forme(){let P=[],z=[],H=[],J=this.H+this.DB,L=(G,X,$,te,ce)=>{let ee=P.length/3;[[0,0],[1,0],[0,1],[1,1]].forEach(O=>{P.push((G+O[0]*$)/this.W*2-1,(X+O[1]*te)/J*2-1,0),z.push(...ce(...O))}),H.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)};this.x0&&L(this.x0,0,this.x1-this.x0,J,(G,X)=>[G,X,-1]),(this.coins||[]).forEach((G,X)=>{if(!G)return;let $=X===0||X===3,te=X<2,ce=G*this.pr;L($?0:this.W-G,te?this.H-G:0,G,G,(ee,O)=>[($?ee:1-ee)*ce,(te?1-O:O)*ce,ce])}),this.gomme=P.length>0,U.geometry.dispose(),U.geometry=new Ut,this.gomme&&(U.geometry.setAttribute("position",new lt(P,3)),U.geometry.setAttribute("g",new lt(z,3)),U.geometry.setIndex(H))},rendre(P,z,H,J){e.updateMatrixWorld();let L=T.visible,G=J||!b,X=(++g&1)===1,$=this.x0,te=$/this.W;i.setScissorTest(!1),i.autoClear=!0,R=G||!X,T.visible=!1,i.shadowMap.autoUpdate=!1,t.layers.set(1);for(let O of[r,a,o])O.scissor.set(te*S|0,0,S,M),O.scissorTest=te>0;i.setRenderTarget(r),i.render(e,t),b=r.texture;let ce=Math.max(.3,P*this.nb/430);if(ce&&(_.uniforms.t.value=b,_.uniforms.d.value.set(ce/S,0),v(_,a),_.uniforms.t.value=a.texture,_.uniforms.d.value.set(0,ce/M),v(_,o),b=o.texture),G||X){p.uniforms.t.value=r.texture,v(p,l);for(let O=0;O<2;O++)_.uniforms.t.value=l.texture,_.uniforms.d.value.set((1+O*1.3)/(S>>2),0),v(_,c),_.uniforms.t.value=c.texture,_.uniforms.d.value.set(0,(1+O*1.3)/(M>>2)),v(_,l)}m.uniforms.t.value=b,m.uniforms.h.value=l.texture,m.uniforms.k.value=z,i.setRenderTarget(null),i.clear(),i.autoClear=!1;let ee=Math.floor(this.H*this.pr)/this.pr;i.setScissor($,0,this.W-$,ee),i.setScissorTest(!0),v(m,null),i.setScissor($,0,this.W-$,H?ee:this.H+this.DB),i.clearDepth(),T.visible=L,i.shadowMap.autoUpdate=G||X,t.layers.set(0),t.layers.enable(3),i.render(e,t),this.gomme&&(i.setScissorTest(!1),i.shadowMap.autoUpdate=!1,i.render(I,d)),i.setScissorTest(!1),i.autoClear=!0,i.shadowMap.autoUpdate=!0}}}var of={0:{x:[0,.71],e:[[[.71,.655],[.71,.345],[.7097,.336],[.7082,.3116],[.7059,.2937],[.7013,.2696],[.6968,.2522],[.6891,.2289],[.6825,.2123],[.672,.19],[.6635,.1746],[.6502,.1536],[.64,.1395],[.6241,.1202],[.6124,.1076],[.5942,.0903],[.5812,.0792],[.561,.0642],[.5468,.0549],[.5249,.0422],[.5099,.0347],[.4865,.0247],[.4709,.0191],[.4464,.0118],[.4304,.008],[.4051,.0036],[.3888,.0017],[.3632,2e-4],[.3468,2e-4],[.3212,.0017],[.3049,.0036],[.2796,.008],[.2636,.0118],[.2391,.0191],[.2235,.0247],[.2001,.0347],[.1851,.0422],[.1632,.0549],[.149,.0642],[.1288,.0792],[.1158,.0903],[.0976,.1076],[.0859,.1202],[.07,.1395],[.0598,.1536],[.0465,.1746],[.038,.19],[.0275,.2123],[.0209,.2289],[.0132,.2522],[.0087,.2696],[.0041,.2937],[.0018,.3116],[3e-4,.336],[0,.345],[0,.655],[3e-4,.664],[.0018,.6884],[.0041,.7063],[.0087,.7304],[.0132,.7478],[.0209,.7711],[.0275,.7877],[.038,.81],[.0465,.8254],[.0598,.8464],[.07,.8605],[.0859,.8798],[.0976,.8924],[.1158,.9097],[.1288,.9208],[.149,.9358],[.1632,.9451],[.1851,.9578],[.2001,.9653],[.2235,.9753],[.2391,.9809],[.2636,.9882],[.2796,.992],[.3049,.9964],[.3212,.9983],[.3468,.9998],[.3632,.9998],[.3888,.9983],[.4051,.9964],[.4304,.992],[.4464,.9882],[.4709,.9809],[.4865,.9753],[.5099,.9653],[.5249,.9578],[.5468,.9451],[.561,.9358],[.5812,.9208],[.5942,.9097],[.6124,.8924],[.6241,.8798],[.64,.8605],[.6502,.8464],[.6635,.8254],[.672,.81],[.6825,.7877],[.6891,.7711],[.6968,.7478],[.7013,.7304],[.7059,.7063],[.7082,.6884],[.7097,.664]],[[.425,.6505],[.4243,.6614],[.4231,.6677],[.421,.674],[.4181,.6802],[.4142,.6863],[.4095,.6921],[.4038,.6975],[.3972,.7024],[.3899,.7066],[.3818,.7101],[.3732,.7127],[.3642,.7142],[.355,.7148],[.3458,.7142],[.3368,.7127],[.3282,.7101],[.3201,.7066],[.3128,.7024],[.3062,.6975],[.3005,.6921],[.2958,.6863],[.2919,.6802],[.289,.674],[.2869,.6677],[.2857,.6614],[.285,.6505],[.285,.3495],[.2857,.3386],[.2869,.3323],[.289,.326],[.2919,.3198],[.2958,.3137],[.3005,.3079],[.3062,.3025],[.3128,.2976],[.3201,.2934],[.3282,.2899],[.3368,.2873],[.3458,.2858],[.355,.2852],[.3642,.2858],[.3732,.2873],[.3818,.2899],[.3899,.2934],[.3972,.2976],[.4038,.3025],[.4095,.3079],[.4142,.3137],[.4181,.3198],[.421,.326],[.4231,.3323],[.4243,.3386],[.425,.3495]]],i:[[[.6725,.655],[.6725,.345],[.6723,.3383],[.6707,.3139],[.6691,.3008],[.6644,.2767],[.6611,.2639],[.6535,.2406],[.6486,.2284],[.6381,.2061],[.6318,.1946],[.6185,.1737],[.611,.1633],[.5952,.144],[.5865,.1347],[.5683,.1174],[.5587,.1093],[.5385,.0942],[.5281,.0874],[.5062,.0747],[.4951,.0692],[.4717,.0592],[.4602,.055],[.4357,.0477],[.4239,.0449],[.3987,.0405],[.3867,.0392],[.361,.0377],[.349,.0377],[.3233,.0392],[.3113,.0405],[.2861,.0449],[.2743,.0477],[.2498,.055],[.2383,.0592],[.2149,.0692],[.2038,.0747],[.1819,.0874],[.1715,.0942],[.1513,.1093],[.1417,.1174],[.1235,.1347],[.1148,.144],[.099,.1633],[.0915,.1737],[.0782,.1946],[.0719,.2061],[.0614,.2284],[.0565,.2406],[.0489,.2639],[.0456,.2767],[.0409,.3008],[.0393,.3139],[.0377,.3383],[.0375,.345],[.0375,.655],[.0377,.6617],[.0393,.6861],[.0409,.6992],[.0456,.7233],[.0489,.7361],[.0565,.7594],[.0614,.7716],[.0719,.7939],[.0782,.8054],[.0915,.8263],[.099,.8367],[.1148,.856],[.1235,.8653],[.1417,.8826],[.1513,.8907],[.1715,.9058],[.1819,.9126],[.2038,.9253],[.2149,.9308],[.2383,.9408],[.2498,.945],[.2743,.9523],[.2861,.9551],[.3113,.9595],[.3233,.9608],[.349,.9623],[.361,.9623],[.3867,.9608],[.3987,.9595],[.4239,.9551],[.4357,.9523],[.4602,.945],[.4717,.9408],[.4951,.9308],[.5062,.9253],[.5281,.9126],[.5385,.9058],[.5587,.8907],[.5683,.8826],[.5865,.8653],[.5952,.856],[.611,.8367],[.6185,.8263],[.6318,.8054],[.6381,.7939],[.6486,.7716],[.6535,.7594],[.6611,.7361],[.6644,.7233],[.6691,.6992],[.6707,.6861],[.6723,.6617]],[[.4625,.6517],[.4616,.6661],[.4595,.6771],[.4559,.6879],[.451,.6984],[.4447,.7083],[.437,.7177],[.428,.7262],[.4179,.7338],[.4067,.7402],[.3946,.7454],[.3818,.7492],[.3685,.7515],[.355,.7523],[.3415,.7515],[.3282,.7492],[.3154,.7454],[.3033,.7402],[.2921,.7338],[.282,.7262],[.273,.7177],[.2653,.7083],[.259,.6984],[.2541,.6879],[.2505,.6771],[.2484,.6661],[.2475,.6517],[.2475,.3483],[.2484,.3339],[.2505,.3229],[.2541,.3121],[.259,.3016],[.2653,.2917],[.273,.2823],[.282,.2738],[.2921,.2662],[.3033,.2598],[.3154,.2546],[.3282,.2508],[.3415,.2485],[.355,.2477],[.3685,.2485],[.3818,.2508],[.3946,.2546],[.4067,.2598],[.4179,.2662],[.428,.2738],[.437,.2823],[.4447,.2917],[.451,.3016],[.4559,.3121],[.4595,.3229],[.4616,.3339],[.4625,.3483]]],b:[[.5675,.655],[.544,.7473],[.4804,.8182],[.3921,.854],[.2969,.8495],[.2125,.8051],[.1568,.7278],[.1425,.6335],[.1425,.5373],[.1425,.4412],[.1425,.345],[.166,.2527],[.2296,.1818],[.3179,.146],[.4131,.1505],[.4975,.1949],[.5532,.2722],[.5675,.3665],[.5675,.4627],[.5675,.5588]]},2:{x:[.0045,.7225],e:[[[.017,.7615],[.0233,.7791],[.0338,.8036],[.0424,.8202],[.056,.8431],[.0666,.8585],[.0832,.8794],[.0958,.8933],[.1149,.9118],[.1292,.9239],[.1506,.9398],[.1663,.9499],[.1896,.9628],[.2065,.9708],[.2313,.9805],[.2492,.9862],[.275,.9926],[.2935,.9959],[.3199,.9989],[.3386,.9998],[.3652,.9992],[.3839,.9976],[.4102,.9936],[.4285,.9895],[.4541,.9821],[.4717,.9757],[.4961,.965],[.5127,.9563],[.5354,.9425],[.5508,.9317],[.5715,.915],[.5853,.9023],[.6036,.883],[.6156,.8687],[.6313,.8471],[.6413,.8313],[.6541,.8079],[.6619,.7909],[.6714,.7661],[.677,.7482],[.6832,.7223],[.6863,.7038],[.6891,.6773],[.6898,.6586],[.689,.632],[.6873,.6133],[.6831,.587],[.6789,.5688],[.6712,.5433],[.6647,.5257],[.6537,.5014],[.6367,.473],[.5829,.4031],[.5772,.3962],[.4843,.29],[.58,.29],[.6023,.2882],[.624,.283],[.6447,.2745],[.6638,.2628],[.6808,.2483],[.6953,.2313],[.707,.2122],[.7155,.1915],[.7207,.1698],[.7225,.1475],[.7207,.1252],[.7155,.1035],[.707,.0828],[.6953,.0637],[.6808,.0467],[.6638,.0322],[.6447,.0205],[.624,.012],[.6023,.0068],[.58,.005],[.1475,.005],[.1252,.0068],[.1035,.012],[.0828,.0205],[.0637,.0322],[.0467,.0467],[.0322,.0637],[.0205,.0828],[.012,.1035],[.0068,.1252],[.005,.1475],[.0068,.1698],[.012,.1915],[.0205,.2122],[.0322,.2313],[.0467,.2483],[.2259,.4274],[.3598,.5805],[.4007,.6336],[.4009,.6341],[.4032,.6417],[.4044,.6494],[.4046,.6572],[.4038,.665],[.402,.6727],[.3992,.68],[.3955,.6869],[.3908,.6932],[.3854,.6989],[.3793,.7039],[.3726,.7079],[.3654,.7111],[.3579,.7133],[.3501,.7145],[.3423,.7146],[.3345,.7138],[.3269,.7119],[.3196,.709],[.3127,.7052],[.3064,.7005],[.3007,.6951],[.2959,.6889],[.2919,.6822],[.2887,.675],[.2841,.6584],[.2763,.6374],[.2654,.6179],[.2515,.6003],[.2351,.5852],[.2165,.5727],[.1962,.5634],[.1747,.5573],[.1525,.5547],[.1301,.5556],[.1082,.56],[.0872,.5677],[.0677,.5786],[.0502,.5925],[.035,.6089],[.0226,.6275],[.0132,.6478],[.0072,.6693],[.0045,.6916],[.0054,.7139],[.0098,.7358]]],i:[[[.0531,.7513],[.0577,.7643],[.0683,.7887],[.0745,.801],[.0882,.8239],[.096,.8352],[.1126,.8561],[.1218,.8663],[.141,.8849],[.1515,.8938],[.1729,.9096],[.1845,.9171],[.2078,.93],[.2203,.9359],[.245,.9456],[.2582,.9498],[.284,.9562],[.2976,.9587],[.3241,.9616],[.3379,.9623],[.3645,.9617],[.3782,.9605],[.4046,.9565],[.418,.9535],[.4436,.9461],[.4566,.9414],[.4809,.9307],[.4932,.9243],[.5159,.9104],[.5272,.9025],[.548,.8858],[.5581,.8765],[.5765,.8572],[.5853,.8466],[.601,.8251],[.6084,.8134],[.6211,.79],[.6269,.7775],[.6364,.7526],[.6405,.7394],[.6467,.7135],[.649,.6999],[.6518,.6734],[.6523,.6597],[.6516,.633],[.6503,.6193],[.646,.593],[.6429,.5796],[.6353,.5541],[.6305,.5411],[.6195,.5168],[.607,.4959],[.5532,.426],[.549,.4209],[.409,.2609],[.4042,.2558],[.401,.2525],[.58,.2525],[.5964,.2512],[.6124,.2474],[.6277,.2411],[.6417,.2324],[.6542,.2217],[.6649,.2092],[.6736,.1952],[.6799,.1799],[.6837,.1639],[.685,.1475],[.6837,.1311],[.6799,.1151],[.6736,.0998],[.6649,.0858],[.6542,.0733],[.6417,.0626],[.6277,.0539],[.6124,.0476],[.5964,.0438],[.58,.0425],[.1475,.0425],[.1311,.0438],[.1151,.0476],[.0998,.0539],[.0858,.0626],[.0733,.0733],[.0626,.0858],[.0539,.0998],[.0476,.1151],[.0438,.1311],[.0425,.1475],[.0438,.1639],[.0476,.1799],[.0539,.1952],[.0626,.2092],[.0733,.2217],[.2533,.4018],[.3888,.5566],[.4331,.6142],[.4361,.621],[.4398,.6332],[.4418,.6459],[.4422,.6587],[.4409,.6714],[.4379,.6838],[.4333,.6958],[.4272,.707],[.4197,.7173],[.4109,.7266],[.4009,.7346],[.39,.7413],[.3783,.7464],[.366,.75],[.3533,.7519],[.3406,.7522],[.3279,.7507],[.3154,.7477],[.3035,.743],[.2924,.7368],[.2821,.7292],[.2729,.7203],[.2649,.7103],[.2584,.6993],[.2533,.6875],[.248,.6686],[.2423,.6531],[.2342,.6387],[.224,.6258],[.2119,.6146],[.1982,.6055],[.1832,.5986],[.1674,.5941],[.151,.5922],[.1345,.5928],[.1184,.5961],[.1029,.6018],[.0886,.6098],[.0756,.62],[.0644,.6321],[.0553,.6458],[.0484,.6608],[.0439,.6767],[.042,.693],[.0427,.7095],[.0459,.7256]]],b:[[.1469,.6971],[.1941,.7899],[.2811,.847],[.3849,.8533],[.4782,.8072],[.5361,.7209],[.5436,.6172],[.4967,.5248],[.4296,.4438],[.3603,.3646],[.2881,.2881],[.2137,.2137],[.1591,.1475],[.2643,.1475],[.3695,.1475],[.4748,.1475],[.58,.1475]]},7:{x:[0,.7175],e:[[[.354,.715],[.1425,.715],[.1202,.7168],[.0985,.722],[.0778,.7305],[.0587,.7422],[.0417,.7567],[.0272,.7737],[.0155,.7928],[.007,.8135],[.0018,.8352],[0,.8575],[.0018,.8798],[.007,.9015],[.0155,.9222],[.0272,.9413],[.0417,.9583],[.0587,.9728],[.0778,.9845],[.0985,.993],[.1202,.9982],[.1425,1],[.575,1],[.597,.9983],[.6184,.9932],[.6388,.9849],[.6577,.9735],[.6746,.9594],[.6891,.9428],[.7009,.9242],[.7097,.904],[.7153,.8827],[.7175,.8607],[.7163,.8387],[.7117,.8172],[.7038,.7966],[.6405,.6625],[.5539,.4509],[.494,.2666],[.4707,.1202],[.4655,.0984],[.4569,.0778],[.4453,.0587],[.4307,.0417],[.4137,.0272],[.3947,.0155],[.374,.007],[.3522,.0017],[.33,0],[.3077,.0018],[.2859,.007],[.2653,.0156],[.2462,.0272],[.2292,.0418],[.2147,.0588],[.203,.0778],[.1945,.0985],[.1892,.1203],[.1875,.1425],[.1893,.1648],[.2143,.3223],[.2195,.344],[.2845,.544],[.2881,.554]]],i:[[[.4098,.7525],[.1425,.7525],[.1261,.7538],[.1101,.7576],[.0948,.7639],[.0808,.7726],[.0683,.7833],[.0576,.7958],[.0489,.8098],[.0426,.8251],[.0388,.8411],[.0375,.8575],[.0388,.8739],[.0426,.8899],[.0489,.9052],[.0576,.9192],[.0683,.9317],[.0808,.9424],[.0948,.9511],[.1101,.9574],[.1261,.9612],[.1425,.9625],[.575,.9625],[.5912,.9612],[.607,.9575],[.622,.9514],[.6359,.943],[.6484,.9326],[.6591,.9204],[.6678,.9067],[.6743,.8918],[.6783,.8761],[.68,.8599],[.6791,.8437],[.6757,.8278],[.6699,.8126],[.6061,.6777],[.5187,.4638],[.4574,.2754],[.4337,.126],[.4298,.11],[.4235,.0948],[.4149,.0808],[.4042,.0682],[.3917,.0575],[.3776,.0489],[.3624,.0426],[.3464,.0388],[.33,.0375],[.3135,.0388],[.2975,.0427],[.2823,.049],[.2683,.0576],[.2557,.0683],[.245,.0808],[.2364,.0949],[.2301,.1101],[.2263,.1261],[.225,.1425],[.2263,.159],[.2513,.3165],[.2551,.3325],[.3201,.5325],[.3228,.5398]]],b:[[.1425,.8575],[.2509,.8575],[.3592,.8575],[.4676,.8575],[.5746,.8566],[.5283,.7586],[.4852,.6593],[.4441,.559],[.4062,.4575],[.3727,.3545],[.347,.2495],[.33,.1425]]}};var ac=class extends Ui{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yn;e.deleteAttribute("uv");let t=new Rn({side:In}),n=new Rn,s=new _s(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new an(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(e,Ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(e,Ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new me(e,Ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new me(e,Ur(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new me(e,Ur(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new me(e,Ur(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(i){return new xi({color:0,emissive:16777215,emissiveIntensity:i})}var Ve=(i,e,t)=>new B(i,e,t),Ze=Math.PI,Ft=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),jt=(i,e,t)=>i+(e-i)*t,ki=i=>1-Math.pow(1-i,3);var lf=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),w_=i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375,je=(i,e=.5,{sheen:t=0,...n}={})=>new ai({color:i,roughness:e,...n,sheen:n.sheenColor?t:0}),Wh={},A_=(i,e)=>{let t=i+"|"+e;if(Wh[t])return Wh[t];let n=new ai({vertexColors:!0,roughness:1,metalness:1,side:e});return i&&(n.clearcoat=1),n.onBeforeCompile=s=>{s.vertexShader=`attribute vec4 pbr;varying vec4 vP;
`+s.vertexShader.replace("void main() {","void main() {vP=pbr;"),s.fragmentShader=`varying vec4 vP;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vP.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vP.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(i?"material.clearcoat=vP.z;material.clearcoatRoughness=min(max(vP.w,.0525)+geometryRoughness,1.);":""))},n.customProgramCacheKey=()=>"uni"+t,Wh[t]=n},E_=i=>(i.isMeshPhysicalMaterial||i.isMeshStandardMaterial)&&!i.map&&!i.bumpMap&&!i.transparent&&!(i.sheen>0)&&!(i.emissive.getHex()&&i.emissiveIntensity)&&i.envMapIntensity===1,C_=[];function $t(i,e){e=(e||i.children).filter(n=>n.isMesh&&!n.isInstancedMesh&&!Array.isArray(n.material));let t=new Map;return e.forEach(n=>{let s=n.material,r=E_(s)?"u"+s.side:s;t.has(r)?t.get(r).push(n):t.set(r,[n])}),t.forEach((n,s)=>{if(n.length<2)return;let r=typeof s=="string",a=r&&n.some(h=>h.material.clearcoat>0),o=!r&&(n[0].material.map||n[0].material.bumpMap),l=n.map(h=>{h.updateMatrix();let d=h.matrix.clone();for(let _=h.parent;_&&_!==i;_=_.parent)_.updateMatrix(),d.premultiply(_.matrix);let f=h.geometry,u=new Ut,x=f.attributes.position.count;if(u.setAttribute("position",f.attributes.position.clone()),u.setAttribute("normal",f.attributes.normal.clone()),o&&u.setAttribute("uv",f.attributes.uv.clone()),u.setIndex(f.index?[...f.index.array]:[...Array(x).keys()]),u.applyMatrix4(d),r){let _=h.material,p=new Float32Array(x*3),m=new Float32Array(x*4);for(let v=0;v<x;v++)p[v*3]=_.color.r,p[v*3+1]=_.color.g,p[v*3+2]=_.color.b,m[v*4]=_.roughness,m[v*4+1]=_.metalness,m[v*4+2]=_.clearcoat||0,m[v*4+3]=_.clearcoatRoughness||0;u.setAttribute("color",new ln(p,3)),u.setAttribute("pbr",new ln(m,4))}return C_.push([h,h.matrix.clone(),i,h.material,JSON.stringify([h.material.color,h.material.roughness,h.material.emissiveIntensity])]),u}),c=new me(Xa(l),r?A_(a,n[0].material.side):s);c.castShadow=n.some(h=>h.castShadow),c.receiveShadow=n.some(h=>h.receiveShadow),c.layers.mask=n[0].layers.mask,n.forEach(h=>{h.parent.remove(h),h.geometry.dispose()}),i.add(c)}),i}var oc=(...i)=>i.forEach(e=>e.traverse(t=>{t.castShadow=!1,t.layers.set(3)})),Vi=()=>je("#ffc23d",.2,{metalness:1,envMapIntensity:3.2,emissive:"#7a4300",emissiveIntensity:.4}),R_=()=>je("#ffffff",.42,{sheen:.4}),Hs=["#c91817","#ffc533","#2e9e5b","#2f6fd0","#ff7900","#ffffff"],Yh=["400","Titre"],is=i=>Yh[0]+" "+i+"px "+Yh[1]+',"Arial Black",Arial',ns=[{table:"#0a4f2a",rim:"#8dffb8",key:"#fff4e0",part:"neige",beam:0},{table:"#6d0a0a",rim:"#ffb199",key:"#fff0dc",part:"neige",beam:.05},{table:"#1450a8",rim:"#ffa23d",key:"#ffffff",part:"conf",beam:.16},{table:"#121212",rim:"#ff3a2e",key:"#fff1cf",part:"or",beam:.24},{table:"#10246b",rim:"#ffcf5a",key:"#fff1d6",part:"or",beam:.1},{table:"#a81210",rim:"#ff6a55",key:"#fff4e6",part:"or",beam:.16}];function lc(i,e,t,n){let s=[new ue(0,-e/2)];for(let a=0;a<=6;a++){let o=-Ze/2+a/6*Ze/2;s.push(new ue(i-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*Ze/2;s.push(new ue(i-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}s.push(new ue(0,e/2));let r=new Us(s,72);return r.rotateX(Ze/2),gt(new me(r,n))}function gt(i){return i.castShadow=!0,i.receiveShadow=!0,i}function nn(i,e,t=0,n=0,s=0,r=1,a=1,o=1){let l=gt(new me(new Jt(i,...i<.13?[14,10]:i<.3?[24,16]:[32,22]),e));return l.position.set(t,n,s),l.scale.set(r,a,o),l}function zr(i,e,t,n=40){let s=new Ls(i),r=s.computeFrenetFrames(n),a=[],o=[],l=[],c=24;for(let d=0;d<=n;d++){let f=s.getPointAt(d/n),u=e(d/n);for(let x=0;x<=c;x++){let _=x/c*2*Ze,p=r.normals[d].clone().multiplyScalar(Math.cos(_)).addScaledVector(r.binormals[d],Math.sin(_));a.push(f.x+p.x*u,f.y+p.y*u,f.z+p.z*u),o.push(p.x,p.y,p.z)}}for(let d=0;d<n;d++)for(let f=0;f<c;f++){let u=d*(c+1)+f,x=u+c+1;l.push(u,u+1,x,x,u+1,x+1)}let h=new Ut;return h.setAttribute("position",new lt(a,3)),h.setAttribute("normal",new lt(o,3)),h.setIndex(l),t.side=Kt,gt(new me(h,t))}var I_=()=>new ai({color:"#ffffff",roughness:.95,sheen:1,sheenRoughness:.6,sheenColor:new Be("#ffffff"),emissive:"#8a94a8",emissiveIntensity:.16});function P_(i,e,t){let n=typeof t=="function"?t:()=>t,s=gt(new an(new Jt(1,8,5),I_(),i)),r=new Vt,a=o=>{let l=Math.sin(o*127.1)*43758.5;return l-Math.floor(l)};for(let o=0;o<i;o++){r.position.copy(e(o,a));let l=n(o)*(.72+a(o+.7)*.6);r.scale.set(l,l*(.8+a(o+.3)*.5),l),r.rotation.set(a(o)*6,a(o+.5)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s}function L_(i,e,t,n,s,r,a=0,o=Ze){let l=new me(new Mn(i,e,10,28,o),t);return l.position.set(n,s,r),l.rotation.z=a,l}function D_(){let i=new tt,e=je("#d81e1c",.8,{sheen:1,sheenColor:new Be("#ff8a80")});return i.add(zr([Ve(0,-.02,0),Ve(.02,.45,0),Ve(.22,.86,0),Ve(.66,.93,.04),Ve(1.02,.62,.08)],t=>jt(.72,.09,Math.pow(t,.8)),e)),i.children[0].scale.z=.68,i.add(P_(550,(t,n)=>{if(t<420){let o=t*2.39996,l=n(t)*2*Ze,c=.12*Math.sqrt(.35+.65*n(t+.9)),h=1+Math.cos(l)*c/.7;return Ve(Math.cos(o)*.74*h,.02+Math.sin(l)*c*1.15,Math.sin(o)*.56*h)}t-=420;let s=1-2*(t+.5)/130,r=t*2.39996,a=Math.sqrt(1-s*s);return Ve(1.06+Math.cos(r)*a*.165,.55+s*.165,.08+Math.sin(r)*a*.165)},t=>t<420?.062:.055)),i}function N_(){let i=new tt,e=Vi();[["#c91817",[-.42,.1,0],[-.95,.72,0],[-1.42,.62,.05],[-1.6,.18,.1]],["#ffc533",[0,.12,0],[.02,.82,.02],[.2,1.35,.05],[.62,1.45,.1]],["#2f6fd0",[.42,.1,0],[.95,.72,0],[1.42,.62,.05],[1.6,.18,.1]]].forEach(n=>{let s=n.slice(1).map(a=>Ve(...a));i.add(zr([Ve(s[0].x*.5,-.05,0),...s],a=>jt(.5,.07,Math.pow(a,.75)),je(n[0],.55,{sheen:1}))),i.children[i.children.length-1].scale.z=.85;let r=s[s.length-1];i.add(nn(.14,e,r.x,r.y-.06,r.z))});for(let n=0;n<14;n++){let s=n/14*2*Ze;i.add(nn(.11,e,Math.cos(s)*.8,0,Math.sin(s)*.5))}return $t(i)}function cc(i,e,t,n,s){let r=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[d,f]=i(h/e,c/t);r.push(d,f,s),o.push(h/e,c/t)}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let d=c*(e+1)+h,f=d+e+1;a.push(d,f,d+1,f,f+1,d+1)}let l=new Ut;return l.setAttribute("position",new lt(r,3)),l.setAttribute("uv",new lt(o,2)),l.setIndex(a),l.computeVertexNormals(),n.side=Kt,new me(l,n)}function ss(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new bi(s);return r.anisotropy=8,n&&(r.wrapS=r.wrapT=$i,r.repeat.set(...n)),r}var Gr=i=>(i.colorSpace=An,i),Xh=null;function uf(){if(Xh)return Xh;let i=Gr(ss(1024,1024,(r,a)=>{let o=r.createRadialGradient(400,350,60,512,512,560);o.addColorStop(0,"#ee302b"),o.addColorStop(.55,"#d51c1a"),o.addColorStop(1,"#a30e0e"),r.fillStyle=o,r.fillRect(0,0,a,a),r.fillStyle="rgba(255,255,255,.92)",r.textAlign="center",r.font=is(54),r.fillText("TT ROSENAU",512,936),r.fillRect(330,880,364,5)})),e=ss(1024,1024,(r,a)=>{r.fillStyle="#808080",r.fillRect(0,0,a,a);for(let o=0,l=0;o<a;o+=15,l++)for(let c=l%2*8;c<a;c+=16)r.fillStyle="#979797",r.beginPath(),r.arc(c,o,4.4,0,7),r.fill()}),t=Gr(ss(256,256,(r,a)=>{r.fillStyle="#dcaa6b",r.fillRect(0,0,a,a);for(let o=0;o<70;o++){let l=Math.random()*a;r.strokeStyle=`rgba(${Math.random()<.5?"120,70,25":"255,225,170"},${.1+Math.random()*.2})`,r.lineWidth=1+Math.random()*3,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+9,80,l-9,170,l+3,a),r.stroke()}},[1.6,1.6])),n=ss(64,64,r=>{let a=r.createRadialGradient(32,32,4,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}),s=ss(64,64,r=>{r.fillStyle="#555",r.fillRect(0,0,64,64),r.strokeStyle="#ddd",r.lineWidth=9,r.lineCap="round";for(let a=0;a<4;a++)r.beginPath(),r.moveTo(a*16+2,18),r.lineTo(a*16+8,46),r.lineTo(a*16+14,18),r.stroke()},[26,4]);return Xh={gomme:i,picots:e,bois:t,joue:n,maille:s}}var Ws=(i,e,t,n,s,r=0,a=0,o=0)=>{let l=gt(new me(new fs(e,i,6,14),t));return l.position.set(n,s,r),l.rotation.set(o,0,a),l};function U_(i){let n=new Ut,s=new Float32Array(663),r=new Float32Array(s.length),a=[];for(let u=0;u<16;u++)for(let x=0;x<12;x++){let _=u*13+x,p=_+12+1;a.push(_,_+1,p,p,_+1,p+1)}n.setAttribute("position",new ln(s,3)),n.setAttribute("normal",new ln(r,3)),n.setIndex(a),i.side=Kt;let o=gt(new me(n,i));o.frustumCulled=!1;let l=Ve(0,0,0),c=Ve(0,0,0),h=Ve(0,0,0),d=Ve(0,0,0),f=Ve(0,0,1);return o.userData.maj=(u,x,_)=>{for(let p=0;p<=16;p++){let m=p/16,v=1-m;l.set(0,0,0).addScaledVector(u,v*v).addScaledVector(x,2*v*m).addScaledVector(_,m*m),c.set(0,0,0).addScaledVector(u,-2*v).addScaledVector(x,2*(v-m)).addScaledVector(_,2*m).normalize(),h.crossVectors(c,f).normalize(),d.crossVectors(c,h);let S=jt(.1,.078,m);for(let M=0;M<=12;M++){let T=M/12*2*Ze,y=Math.cos(T),g=Math.sin(T),b=(p*13+M)*3;for(let R=0;R<3;R++){let E=h.getComponent(R)*y+d.getComponent(R)*g;r[b+R]=E,s[b+R]=l.getComponent(R)+E*S}}}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0},o}function F_(i,e){let t=new tt,n=je("#ffffff",.55,{sheen:.6}),s=new tt;t.add(s),s.scale.setScalar(1.22),s.add(nn(.17,n,0,.03,0,1.02,1.05,.72)),e==="ouverte"?([-1,0,1].forEach(o=>s.add(Ws(.13,.062,n,o*.115,.23-Math.abs(o)*.03,0,-o*.24))),s.add(Ws(.1,.06,n,-i*.19,.05,.03,i*.95))):([-1.5,-.5,.5,1.5].forEach(o=>s.add(nn(.07,n,e==="pouce"?-i*.02:o*.078,e==="pouce"?.03+o*.075:.13,.1,e==="pouce"?1.7:1,1,1))),s.add(e==="pouce"?Ws(.15,.066,n,0,.26,.03,i*.1):Ws(.1,.055,n,-i*.05,.03,.15,i*1.25)));let r=gt(new me(new Mn(.115,.055,12,28),n));r.rotation.x=Ze/2,r.position.y=-.15,s.add(r);let a=new me(new Mn(.12,.026,10,28),je("#c91817",.5));return a.rotation.x=Ze/2,a.position.y=-.225,s.add(a),$t(s),t}function O_(i){let e=new tt,t=je("#d11917",.32,{clearcoat:1,clearcoatRoughness:.15}),n=je("#ffffff",.5);e.add(nn(.24,t,0,.19,.07,.9,.74,1.3),nn(.19,n,0,.14,.29,.98,.62,.78));let s=gt(new me(new On(.45,.1,.72,5,.05),n));s.position.set(0,.05,.1),e.add(s);let r=new me(new yn(.455,.022,.725),je("#c91817",.5));r.position.set(0,.06,.1),e.add(r),[0,1,2].forEach(o=>e.add(Ws(.13,.018,n,0,.355-o*.035,.05+o*.075,Ze/2+(o%2?.2:-.2))));let a=gt(new me(new Mn(.125,.05,12,28),n));return a.rotation.x=Ze/2,a.position.set(0,.34,-.05),e.add(a),$t(e),e.position.x=i,e}function df(i,e,t,n){let s=new Xn;for(let r=0;r<10;r++){let a=r/10*2*Ze+Ze/2,o=r%2?e:i;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return gt(new me(new gi(s,{depth:t,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),n))}function Fr(i){let e=uf(),t=new tt,n=new tt;t.add(n);let s=.172,r=new ai({map:e.bois,roughness:.5,clearcoat:.4,clearcoatRoughness:.3}),a=je("#161616",.4),o=je("#b51413",.5),l=je("#8d5b2a",.6),c=new tt;c.position.y=2.12,c.scale.y=1.05,n.add(c),c.add(lc(1,.15,.05,je("#dcaa6b",.5))),[-.03,.03].forEach(ee=>{let O=new me(new Mn(1,.011,8,90),l);O.position.z=ee,c.add(O)});let h=lc(.975,.1,.04,o);h.position.z=.11,c.add(h);let d=lc(.975,.1,.04,a);d.position.z=-.11,c.add(d);let f=new me(new Ti(.95,72),new ai({map:e.gomme,bumpMap:e.picots,bumpScale:.7,roughness:.42,clearcoat:.35,clearcoatRoughness:.45}));f.position.z=.1615,f.receiveShadow=!0,c.add(f);let u=new Xn;u.moveTo(-.19,0),u.lineTo(.19,0),u.quadraticCurveTo(.24,.3,.62,.5),u.lineTo(-.62,.5),u.quadraticCurveTo(-.24,.3,-.19,0);let x=gt(new me(new gi(u,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3}),r));x.position.set(0,.98,-.06),n.add(x);let _=new Xn;_.moveTo(-.19,0),_.lineTo(.19,0),_.quadraticCurveTo(.13,.35,.15,.66),_.lineTo(-.15,.66),_.quadraticCurveTo(-.13,.35,-.19,0);let p=gt(new me(new gi(_,{depth:.22,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:6,curveSegments:16}),r));p.position.set(0,.55,-.11),n.add(p),[["#141414",-.095],["#c91817",0],["#141414",.095]].forEach(ee=>{let O=new me(new On(.06,.6,.02,2,.008),je(ee[0],.5));O.position.set(ee[1],.87,.183),n.add(O)}),$t(n,[...c.children.filter(ee=>ee!==f),...n.children]);let m=je("#ffffff",.8),v=[-1,1].map(ee=>{let O=new tt;O.add(Ws(.26,.085,m,0,.43,0));let se=new me(new Nn(.088,.088,.045,20),je("#c91817",.7));return se.position.y=.5,O.add(se),$t(O),O.position.x=ee*.17,t.add(O),O}),S=[-1,1].map(ee=>{let O=O_(ee*.22);return O.rotation.y=ee*.22,t.add(O),O}),M=je("#c41716",.45,{clearcoat:.4}),T={dodo:["ouverte","ouverte"],noel:["ouverte","ouverte"],bouffon:["ouverte","ouverte"],champion:["pouce","poing"],an:["ouverte","poing"],arbitre:["pouce","ouverte"]}[i],y=[0,1].map(()=>{let ee=U_(M);return t.add(ee),ee}),g=[-1,1].map((ee,O)=>{let se=F_(ee,T[O]);return se.position.set(ee*1.3,1.6,.35),t.add(se),se}),b=[],R=new ai({color:"#0b0707",roughness:.08,clearcoat:1}),E=je("#6b3413",.25,{clearcoat:1}),I=je("#ffffff",.22,{clearcoat:.6}),U=new Ht({color:"#fff",toneMapped:!1}),P=je("#cf1d1b",.45,{clearcoat:.3}),z=je("#4a0d0a",.6);[-1,1].forEach(ee=>{let O=new tt;O.position.set(ee*.315,2.24,s-.01),n.add(O),O.add(nn(.265,I,0,0,0,.88,1.12,.32));let se=new tt;O.add(se),se.add(nn(.168,E,0,0,.05,.95,1.12,.27),nn(.128,R,0,0,.068,.95,1.15,.3),nn(.05,U,.055,.075,.106,1,1,.35),nn(.024,U,-.05,-.07,.108,1,1,.35));let xe=new tt;xe.scale.set(.88,1.12,.47),O.add(xe),P.side=Kt;let Te=new me(new Jt(.272,32,16,0,2*Ze,0,Ze/2),P);xe.add(Te);let le=new tt;{let nt=L_(.19,.03,z,0,.03,.03,Ze);nt.scale.set(1,.72,1),le.add(nt),[-.62,0,.62].forEach(He=>le.add(Ws(.055,.018,z,Math.sin(He)*.215,.03-Math.cos(He)*.165,.03,He)))}O.add(le),O.userData.scl=O.children[0],$t(se),$t(le),oc(se,le,xe);let Fe=zr([Ve(-.17,-.02,0),Ve(0,.055,.02),Ve(.17,-.02,0)],nt=>.034*Math.sqrt(Math.max(.05,Math.sin(nt*Ze)))+.008,z,18);Fe.position.set(ee*.315,2.63,s+.03),oc(Fe),n.add(Fe),b.push({e:O,pu:se,li:Te,c:le,so:Fe,x:ee})});let H=new tt;H.position.set(0,1.9,0),n.add(H);let J=(ee,O)=>new Rn({color:O,roughness:ee}),L=ee=>.045*ee*ee-.012,G=.33;H.add(cc((ee,O)=>{let se=ee*2-1;return[se*G,jt(L(se),L(se)-.35*Math.pow(1-Math.pow(Math.abs(se),2.5),.75),O)]},34,12,J(.6,"#4a0608"),s)),H.add(cc((ee,O)=>{let se=(ee*2-1)*.86;return[se*G,jt(L(se),L(se)-.075*Math.pow(1-Math.pow(Math.abs(se)/.87,6),.6),O)]},30,4,J(.3,"#ffffff"),s+.007)),H.add(cc((ee,O)=>[Math.cos(ee*2*Ze)*.15*O,-.268+Math.sin(ee*2*Ze)*(Math.sin(ee*2*Ze)<0?.07:.075)*O],28,5,J(.45,"#ff7d7a"),s+.007));let X=cc((ee,O)=>[Math.cos(ee*2*Ze)*.085*O,-.12+Math.sin(ee*2*Ze)*.105*O],28,4,J(.6,"#4a0608"),s),$=new tt;$.position.copy(H.position),$.add(X),n.add($),$.visible=!1,oc(H,$),[-1,1].forEach(ee=>{let O=new me(new Ti(.19,28),new Ht({color:"#ff9d93",map:e.joue,transparent:!0,opacity:.75,depthWrite:!1}));O.scale.y=.8,O.position.set(ee*.62,1.9,s-.003),oc(O),n.add(O)});let te={corps:n,mains:g,arms:y,pieds:S,jam:v,yeux:b,bouche:H,ob:$,k:i,coup:0,joie:0,reveil:0,bl:2,ouv:1,g:[0,0],gi:[0,0],gt:0,extra:[],m:[Ve(-1.2,1.5,.4),Ve(1.2,1.5,.4)]},ce=ee=>je(ee,.9,{bumpMap:e.maille,bumpScale:3,sheen:1});if(i==="dodo"||i==="noel"){let ee=D_();ee.position.set(.02,2.98,0),ee.rotation.z=-.1,n.add(ee),te.chapeau=ee;let O=i==="noel"?"#1c8a4a":"#2f6fd0",se=gt(new me(new Mn(.33,.125,16,48),ce(O)));se.rotation.x=Ze/2,se.scale.set(1.12,.9,1),se.position.set(0,1.1,.02),n.add(se);let xe=new tt,Te=ce(O);[0,1].forEach(le=>{let Fe=gt(new me(new On(.2,.52,.09,4,.04),Te));Fe.position.set(le*.13-.02,-.27,le*.03),Fe.rotation.z=le?.28:-.05,xe.add(Fe);let nt=new me(new yn(.205,.06,.1),je("#fff",.9));nt.position.set(Fe.position.x+(le?.05:-.01),-.43,le*.03),nt.rotation.z=Fe.rotation.z,xe.add(nt)}),$t(xe),xe.position.set(.2,1.06,.33),n.add(xe),te.bout=xe}if(i==="dodo"){let ee=nn(.3,je("#ff8a1f",.35,{clearcoat:.6}),0,1.12,.6);n.add(ee),te.doudou=ee;let O=new me(new Jt(.2,24,18),new ai({color:"#dff4ff",transparent:!0,opacity:.42,roughness:.05,clearcoat:1,depthWrite:!1}));n.add(O),te.bulle=O}if(i==="bouffon"){let ee=N_();ee.position.set(0,2.98,0),n.add(ee),te.chapeau=ee;let O=new tt,se=Vi();n.add(O);for(let xe=0;xe<16;xe++){let Te=xe/16*2*Ze,le=gt(new me(new Jn(.17,.42,4),je(Hs[xe%5],.55)));le.position.set(Math.cos(Te)*.42,1.06,Math.sin(Te)*.34),le.lookAt(Math.cos(Te)*4,.45,Math.sin(Te)*4),le.rotateX(Ze/2),O.add(le),O.add(nn(.045,se,Math.cos(Te)*.62,.93,Math.sin(Te)*.53))}$t(O),te.jongle=["#ffc533","#2e9e5b","#ff7900"].map(xe=>{let Te=nn(.155,je(xe,.3,{clearcoat:.8}));return t.add(Te),Te})}if(i==="champion"){let ee=(le,Fe,nt,He,ut)=>{let ht=new Xn,oe=Math.asin(le/nt),be=Math.asin(Fe/nt);ht.absarc(0,0,nt,oe,be,!1),ht.absarc(0,0,nt,Ze-be,Ze-oe,!1);let ve=gt(new me(new gi(ht,{depth:He,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16}),ut));ve.position.set(0,2.12,-He/2),ve.scale.y=1.05,n.add(ve)};ee(.6,.84,1.02,.4,je("#fff",.85)),ee(.68,.76,1.03,.43,je("#c91817",.8));let O=new tt;O.position.set(.82,2.84,-.12),[["#fff",0],["#c91817",-.45]].forEach(le=>O.add(zr([Ve(0,0,0),Ve(.25,-.02+le[1]*.2,-.04),Ve(.55,-.2+le[1]*.5,-.02)],Fe=>jt(.05,.075,Fe),je(le[0],.85),16))),O.children.forEach(le=>le.scale.z=.45),$t(O),n.add(O),te.noeud=O;let se=Vi();[[-1,"#141414"],[1,"#c91817"]].forEach(le=>{let Fe=gt(new me(new On(.09,.5,.025,2,.01),je(le[1],.7)));Fe.position.set(le[0]*.13,1.03,.27),Fe.rotation.z=le[0]*-.42,Fe.rotation.x=-.12,n.add(Fe)});let xe=new tt;xe.add(lc(.2,.06,.02,se));let Te=df(.12,.05,.02,je("#fff3c4",.25,{metalness:.8}));Te.position.z=.03,xe.add(Te),xe.position.set(0,.76,.31),n.add(xe),te.medaille=xe}if(i==="an"){let ee=W_();ee.position.set(.03,2.92,0),n.add(ee),te.chapeau=ee;let O=new tt,se=Vi();[-1,1].forEach(Te=>{let le=nn(.19,se,Te*.2,0,0,1.15,.82,.5);le.rotation.z=Te*.18,O.add(le)}),O.add(nn(.085,je("#c91817",.35,{clearcoat:.8}),0,0,.07)),$t(O),O.position.set(0,1.06,.27),n.add(O);let xe=X_(e);g[1].add(xe),te.cierge=xe}if(i==="arbitre"){let ee=V_();ee.position.set(0,2.8,.02),ee.rotation.z=-.05,n.add(ee),te.chapeau=ee;let O=Vi();[[-1,"#141414"],[1,"#c91817"]].forEach(Fe=>{let nt=gt(new me(new On(.05,.52,.022,2,.01),je(Fe[1],.7)));nt.position.set(Fe[0]*.13,1.04,.27),nt.rotation.z=Fe[0]*-.42,nt.rotation.x=-.12,n.add(nt)});let se=new tt,xe=gt(new me(new Nn(.115,.115,.12,28),O));xe.rotation.x=Ze/2,se.add(xe);let Te=gt(new me(new On(.2,.075,.12,3,.02),O));Te.position.set(.15,.075,0),se.add(Te);let le=new me(new Ti(.045,20),je("#3a2200",.6));le.position.z=.062,se.add(le),$t(se),se.position.set(-.02,.72,.33),n.add(se),te.sifflet=se}return t.userData=te,t}function qh(i,e,t,n){let s=new tt;s.add(gt(new me(new On(i,e,i,3,.03),je(t,.45,{clearcoat:.4}))));let r=je(n,.35,{sheen:1});return[[i*.18,e*1.02,i*1.02],[i*1.02,e*1.02,i*.18]].forEach(a=>s.add(gt(new me(new yn(...a),r)))),[-1,1].forEach(a=>{let o=gt(new me(new Mn(i*.17,i*.06,10,24),r));o.position.set(a*i*.17,e*.5+i*.13,0),o.rotation.z=a*.5,o.scale.set(1.25,.8,1.3),s.add(o)}),s.children.forEach(a=>a.position.y+=e/2),$t(s),s.userData.tape="cadeau",s}function B_(){let i=new tt;return[[4.75,1.5,0],[4.2,1.15,.5]].forEach(e=>{let t=n=>e[0]-e[1]*(1-(n/4.6)**2)*.75;i.add(zr([-4.6,-2.3,0,2.3,4.6].map(n=>Ve(n,t(n),e[2])),()=>.018,je("#fff",.7),30));for(let n=0;n<15;n++){let s=-4.2+n*.6,r=new Xn;r.moveTo(-.22,0),r.lineTo(.22,0),r.lineTo(0,-.46);let a=gt(new me(new ba(r),je(Hs[(n+(e[2]?2:0))%5],.7,{side:Kt})));a.position.set(s,t(s),e[2]),a.rotation.z=s*.05,i.add(a)}}),$t(i)}function cf(i){let e=new tt;return i.forEach((t,n)=>{let s=(n-1)*.42,r=2.7+n%2*.45,a=nn(.36,je(t,.18,{clearcoat:1}),s,r,n%2*.2,1,1.18,1);a.userData.gonfle=1,e.add(a);let o=gt(new me(new Jn(.06,.09,12),je(t,.4)));o.position.set(s,r-.45,n%2*.2),e.add(o),e.add(zr([Ve(s,r-.48,n%2*.2),Ve(s*.7+.05,1.4,.1),Ve(0,.05,0)],()=>.011,je("#fff",.7),16))}),e.add(nn(.13,Vi(),0,.1,0)),$t(e,e.children.filter(t=>!t.userData.gonfle))}function z_(){let i=new tt,e=gt(new me(new On(2.05,.42,1.5,4,.05),je("#c91817",.4,{clearcoat:.7})));e.position.y=.21,i.add(e);let t=gt(new me(new On(2.12,.07,1.57,3,.03),je("#fff",.4)));t.position.y=.42,i.add(t);let n=new me(new Bt(.36,.36),new Rn({map:Gr(ss(128,128,s=>{s.font=is(120),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText("1",64,70)})),transparent:!0,roughness:.5}));return n.position.set(0,.2,.756),i.add(n),$t(i)}function G_(){let i=new tt,e=je("#ffffff",.95,{sheen:1});return[[-.85,.36,-.35],[.8,.44,-.4],[1.35,.27,-.15],[-1.4,.24,-.2],[0,.4,-.75],[-.45,.3,-.7]].forEach(t=>i.add(nn(t[1],e,t[0],-.03,t[2],1.3,.72,1))),$t(i)}function k_(){let i=new tt,e=Vi(),t=[[0,0],[.5,0],[.5,.1],[.3,.17],[.12,.3],[.09,.52],[.14,.6],[.42,.74],[.62,1.05],[.7,1.5],[.74,1.56],[.68,1.58],[.6,1.1],[.38,.82],[0,.76]].map(a=>new ue(...a)),n=new Ls(t.map(a=>Ve(a.x,a.y,0)),!1,"catmullrom",.2).getPoints(90).map(a=>new ue(Math.max(0,a.x),a.y)),s=gt(new me(new Us(n,64),e));s.material.side=Kt,i.add(s),[-1,1].forEach(a=>{let o=gt(new me(new Mn(.33,.06,12,40,Ze*1.15),e));o.position.set(a*.72,1.17,0),o.rotation.z=a>0?-Ze*.56:Ze*.41,i.add(o)});let r=gt(new me(new On(1.15,.3,1.15,4,.05),je("#1a1a1a",.25,{clearcoat:1})));return r.position.y=-.14,i.add(r),i.add(nn(.36,R_(),0,1.72,0)),$t(i)}function V_(){let i=new tt,e=je("#161616",.62,{sheen:.8,sheenColor:new Be("#777")}),t=je("#d11917",.4,{clearcoat:.5}),n=gt(new me(new Jt(.79,40,20,0,2*Ze,0,Ze/2),e));n.scale.set(1.02,.76,.8),i.add(n);let s=gt(new me(new Mn(.79,.035,10,60),t));s.rotation.x=Ze/2,s.scale.set(1.02,.8,1),i.add(s),i.add(nn(.66,t,0,.02,.46,1.08,.085,.86),nn(.075,t,0,.61,0,1,.6,1)),[-.7,0,.7].forEach(a=>{let o=new me(new Mn(.795,.008,6,40,Ze),je("#3a3a3a",.8));o.scale.set(1.02,.76,1),o.rotation.y=Ze/2+a;let l=new tt;l.add(o),l.scale.z=.8,i.add(l)});let r=new me(new Ti(.2,40),new Rn({map:Gr(ss(256,256,a=>{a.fillStyle="#fff",a.fillRect(0,0,256,256),a.fillStyle="#c91817",a.font=is(108),a.textAlign="center",a.textBaseline="middle",a.fillText("TTR",128,136)})),roughness:.5}));return r.position.set(0,.33,.585),r.rotation.x=-.5,i.add(r),$t(i,[...i.children,...i.children.filter(a=>a.isGroup).flatMap(a=>a.children)])}function H_(i){let e=new tt,t=je("#141414",.35,{clearcoat:.7}),n=je("#e9e9e9",.25,{metalness:.9}),s=.98,r=1.3,a=1.62,o=gt(new me(new On(2.34,.14,.95,4,.05),t));o.position.y=.07,e.add(o);let l=new me(new yn(2.345,.03,.955),je("#c91817",.4));l.position.y=.1,e.add(l);let c=gt(new me(new On(2.24,1.66,.07,4,.03),t));c.position.set(0,.9,-.06),e.add(c);let h=(p,m,v)=>Gr(ss(392,520,(S,M,T)=>{S.fillStyle=m,S.fillRect(0,0,M,T),S.fillStyle="rgba(0,0,0,.16)",[.24,.76].forEach(g=>{S.beginPath(),S.arc(M*g,30,15,0,7),S.fill()}),S.fillStyle=v,S.textAlign="center",S.textBaseline="middle";let y=Array.isArray(p)?p:[p];if(y.length>1){let g=150;for(S.font=is(g);S.measureText(y[0]).width>M-44;)g-=4,S.font=is(g);S.fillText(y[0],M/2,200),S.font=is(148),S.fillStyle="#c91817",S.fillText(y[1],M/2,368)}else{let g=380;for(S.font=is(g);S.measureText(y[0]).width>M-46;)g-=6,S.font=is(g);S.fillText(y[0],M/2,T/2+34)}})),d=i?+i.j:11,f=[];for(let p=6;p>=0;p--)f.push(h(String(((d-p-1)%31+31)%31+1),"#d11917","#ffffff"));let u=[8,9,10,11].map(p=>h(String(p),"#ffffff","#141414"));u.push(h(i?[i.m,i.h]:"9","#ffffff","#141414"));let x=[[-1,f,0],[1,u,.25]].map(([p,m,v])=>{let S=new Bt(s,r).translate(0,-r/2-.05,0),M=()=>new Rn({map:m[0],roughness:.45,side:Kt}),T=gt(new me(S,M())),y=gt(new me(S,M()));return[T,y].forEach((g,b)=>{g.position.set(p*.54,a,.02+b*.02),e.add(g)}),[-.26,.26].forEach(g=>{let b=gt(new me(new Mn(.085,.017,10,24),n));b.rotation.y=Ze/2,b.position.set(p*.54+g,a,-.01),e.add(b)}),{tx:m,fixe:T,mob:y,dl:v}}),_=x.flatMap(p=>[p.fixe,p.mob]);return $t(e,e.children.filter(p=>!_.includes(p))),e.userData={tape:"marqueur",ag:0,maj(p){let m=e.userData;m.ag+=p,x.forEach(v=>{let S=v.tx.length-1,M=Math.max(0,(m.ag-v.dl)/.19),T=Math.min(S,M|0),y=T<S?M-T:0;v.fixe.material.map=v.tx[Math.min(S,T+1)],v.mob.visible=T<S,v.mob.material.map=v.tx[T],v.mob.rotation.x=-Ze*.97*y*y*(3-2*y),v.fixe.rotation.x=T>=S?-Math.exp(-(M-S)*.75)*Math.abs(Math.sin((M-S)*1.5))*.22:0})}},e}function W_(){let i=new tt,e=new ai({color:"#0b1244",roughness:.38,sheen:.25,sheenColor:new Be("#6f86ff"),clearcoat:.6,side:Kt}),t=(s,r)=>{let a=gt(new me(new Us(s.map(o=>new ue(o[0],o[1])),56),r));return a.scale.z=.8,i.add(a),a};t([[0,-.02],[.98,.06],[1.04,.12],[1.02,.17],[.94,.12],[.6,.02],[.575,.1],[.56,.45],[.6,.92],[.66,1.12],[.65,1.18],[.58,1.2],[0,1.2]],e),t([[.585,.04],[.6,.05],[.585,.3],[.57,.31]],Vi());let n=df(.2,.09,.05,Vi());return n.position.set(0,.21,.49),i.add(n),$t(i)}function X_(i){let e=new tt,t=gt(new me(new Nn(.014,.014,.8,8),je("#d8d8d8",.3,{metalness:.8})));t.position.y=.48,e.add(t);let n=gt(new me(new Nn(.026,.026,.4,8),je("#5b5b5b",.9)));n.position.y=.66,e.add(n),$t(e);let s=h=>new Ht({map:i.joue,color:h,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),r=[["#ffb13d",1.5],["#fff3c4",.55]].map(h=>{let d=new me(new Bt(h[1],h[1]),s(h[0]));return d.position.set(0,.88,.02),e.add(d),d}),a=34,o=new an(new Bt(.022,1).translate(0,.5,0),s("#ffe9a6"),a),l=new Vt;o.frustumCulled=!1,o.position.set(0,.88,.03),e.add(o);let c=0;return e.userData.maj=h=>{c-=h;let d=.85+Math.random()*.3;if(r.forEach(f=>f.scale.setScalar(d)),!(c>0)){c=.045;for(let f=0;f<a;f++){l.rotation.set((Math.random()-.5)*1.2,0,Math.random()*2*Ze);let u=.12+Math.random()*Math.random()*.62;l.position.set(-Math.sin(l.rotation.z)*u*.25,Math.cos(l.rotation.z)*u*.25,0),l.scale.set(1,u,1),l.updateMatrix(),o.setMatrixAt(f,l.matrix)}o.instanceMatrix.needsUpdate=!0}},e}var hf=null;function q_(i,e){let t=new tt,n=of[i],s=2,r=(n.x[0]+n.x[1])/2,a=g=>g.map(b=>new ue((b[0]-r)*s,b[1]*s)),o=(g,b)=>{let R=new Xn(a(g));return b.forEach(E=>R.holes.push(new Ds(a(E)))),R},[l,c]=hf||(hf=[je("#ffcf52",.2,{metalness:.9,envMapIntensity:3.6,clearcoat:1,emissive:"#8a4a00",emissiveIntensity:.38}),je("#c2100f",.16,{clearcoat:1,clearcoatRoughness:.06,emissive:"#4a0000",emissiveIntensity:.5})]),h=(g,b,R,E,I)=>{let U=gt(new me(new gi(g,{depth:b,bevelEnabled:!0,bevelSize:R,bevelThickness:R,bevelSegments:2}),E));U.position.z=I,t.add(U)},[d,...f]=n.e,[u,...x]=n.i;h(o(d,f),.3,.02,l,-.2),h(o(u,x),.02,.006,c,.115),h(o(d,[u]),.1,.018,l,.13),f.forEach((g,b)=>h(o(x[b],[g]),.1,.018,l,.13)),$t(t);let _=n.b.length,p=new an(new Jt(.062,14,10),new Ht({toneMapped:!1}),_),m=new an(new Bt(.42,.42),new Ht({map:uf().joue,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),_),v=new Vt,S=new Be,M=new Be("#ffa531"),T=new Be("#fff6d6"),y=new Be("#ff8a1e");return p.frustumCulled=m.frustumCulled=!1,n.b.forEach((g,b)=>{v.position.set((g[0]-r)*s,g[1]*s,.19),v.updateMatrix(),p.setMatrixAt(b,v.matrix),v.position.z=.235,v.updateMatrix(),m.setMatrixAt(b,v.matrix),p.setColorAt(b,M),m.setColorAt(b,y)}),t.add(p,m),t.userData={tape:"chiffre",ampoules(g,b){for(let R=0;R<_;R++){let E=Ft(b*(_+4)-R),I=E*(.42+.58*Math.pow(.5+.5*Math.sin(g*4.2-R*.55-e*2.1),2));p.setColorAt(R,S.copy(M).lerp(T,I).multiplyScalar(.28+.95*I)),m.setColorAt(R,S.copy(y).multiplyScalar(.95*I))}p.instanceColor.needsUpdate=m.instanceColor.needsUpdate=!0}},t}function Y_(i,e,t,n){let s=new an(new Bt(1,1),new Ht({map:n,transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}),t),r=Array.from({length:t},()=>({l:0,p:e(0,-50,0),v:e(0,0,0),c:new Be,d:1,s:1,g:3,f:1})),a=new Vt,o=new Be,l=new Be("#fff"),c=0;s.frustumCulled=!1,i.add(s);for(let h=0;h<t;h++)s.setColorAt(h,l);return{m:s,jet(h,d,f,u,x,_,p){let m=r[c];c=(c+1)%t,m.p.copy(h),m.v.copy(d),m.c.set(f),m.l=m.d=u,m.s=x,m.g=_,m.f=p},maj(h){let d=!1;for(let f=0;f<t;f++){let u=r[f];if(u.l<=0){if(u.z)continue;u.z=1,a.position.set(0,-50,0),a.scale.setScalar(0)}else{u.z=0,d=!0,u.l-=h;let x=Math.max(0,u.l/u.d);u.v.multiplyScalar(Math.pow(u.f,h)),u.v.y-=u.g*h,u.p.addScaledVector(u.v,h),u.p.y<.02&&u.v.y<0&&Math.abs(u.p.x)<3.6&&(u.p.y=.02,u.v.y*=-.35,u.v.x*=.6);let _=Math.hypot(u.v.x,u.v.y);a.position.copy(u.p),a.rotation.set(0,0,Math.atan2(u.v.y,u.v.x));let p=u.s*(.35+.65*x);a.scale.set(p+_*.085,p,1),o.copy(u.c).lerp(l,Ft(x*2.4-1.75)).multiplyScalar(Math.min(1,x*2.2)*(x<.45?.65+.35*Math.sin(u.l*60+f):1)),s.setColorAt(f,o)}a.updateMatrix(),s.setMatrixAt(f,a.matrix)}(s.visible=d)&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}}}function Z_(){let e=gt(new an(new Jt(.185,...innerWidth<768?[12,8]:[15,10]),new ai({roughness:.32,clearcoat:.5}),170)),t=[],n=3.05;for(let o=0;o<170;o++){let l=Math.pow(o/170,.62),c=jt(1.22,.06,l),h=o*2.39996;t.push({c:Ve(Math.cos(h)*c,.2+l*n,Math.sin(h)*c),p:Ve(0,0,0),v:Ve(0,0,0),d:l*.65+Math.random()*.12,a:h});let d=o%7;e.setColorAt(o,new Be(d===2?"#ffffff":d===4?"#d81e1c":d===6?"#ffc533":"#15803f"))}let s=new tt;s.add(e);let r=new Xn;for(let o=0;o<10;o++){let l=o/10*2*Ze+Ze/2,c=o%2?.17:.4;r[o?"lineTo":"moveTo"](Math.cos(l)*c,Math.sin(l)*c)}let a=gt(new me(new gi(r,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.05,bevelSegments:3}),Vi()));return a.material.emissive=new Be("#ff9d00"),a.material.emissiveIntensity=.55,s.add(a),s.userData={m:e,pts:t,e:a,H:n,N:170},s}var Or=!1,Br=()=>window.scheduler&&scheduler.yield?scheduler.yield():new Promise(i=>setTimeout(i,1));async function ff(i,e){e.police&&(Yh=e.police);let t=new ic({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Pa,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Fs;let n=new Ui;n.matrixWorldAutoUpdate=!1;let s=new Lr(t);n.environment=s.fromScene(new ac,.04).texture,n.environmentIntensity=.3,await Br();let r=new En(30,1,.1,80),a=1,o=1,l=1,c=0,h=!1,d=9,f=je(ns[0].table,.62,{clearcoat:.25,clearcoatRoughness:.55}),u=new tt;n.add(u);let x=3.6,_=-5.6,p=3.1,m=p-_,v=(_+p)/2,S=gt(new me(new On(x*2,.16,m,4,.05),f));S.position.set(0,-.08,v),u.add(S);let M=new Rn({color:"#fff",roughness:.5});[[x*2-.02,.1,0,p-.06],[x*2-.02,.1,0,_+.06],[.1,m-.02,-x+.06,v],[.1,m-.02,x-.06,v],[.045,m-.02,0,v]].forEach(F=>{let W=new me(new Bt(F[0],F[1]),M);W.rotation.x=-Ze/2,W.position.set(F[2],.004,F[3]),W.receiveShadow=!0,u.add(W)}),$t(u,u.children.filter(F=>F!==S));let T=document.createElement("canvas");T.width=T.height=32;let y=T.getContext("2d");y.strokeStyle="rgba(255,255,255,.75)",y.lineWidth=3,y.strokeRect(0,0,32,32);let g=new bi(T);g.wrapS=g.wrapT=$i,g.repeat.set(90,8),g.anisotropy=8;let b=v-.4,R=new me(new Bt(x*2+.5,.62),new Rn({map:g,transparent:!0,side:Kt,depthWrite:!1}));R.position.set(0,.33,b),u.add(R);let E=gt(new me(new yn(x*2+.5,.07,.03),M));E.position.set(0,.66,b),u.add(E),[-1,1].forEach(F=>{let W=gt(new me(new Nn(.05,.05,.8,12),je("#222",.4)));W.position.set(F*(x+.25),.3,b),u.add(W)});{let F=u.children[1];$t(u,u.children.filter(W=>W!==S&&W!==F&&W!==R))}let I=new Ca("#fff",235,30,.6,.8,2);I.position.set(-3.4,8.4,6.2),I.target.position.set(0,1.2,0),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),I.shadow.radius=5,I.shadow.bias=-6e-4,I.shadow.normalBias=.05,n.add(I,I.target);let U=new _s("#fff",46,16,2);U.position.set(3.2,3.6,-3),n.add(U);let P=U.clone();P.position.set(-3.6,2.4,-2.6),n.add(P),n.add(new wa("#fff","#331111",.28));let z="varying float h;varying vec3 n;varying vec3 w;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);w=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",H="uniform vec3 c;uniform float o;varying float h;varying vec3 n;varying vec3 w;void main(){float e=pow(abs(dot(n,w)),1.6);gl_FragColor=vec4(c,o*e*h*h);}",J=[-1,1,-1,1].map((F,W)=>{let K=new me(new Nn(.08,1.5,9,40,1,!0),new Cn({uniforms:{c:{value:new Be("#fff")},o:{value:0}},vertexShader:z,fragmentShader:H,transparent:!0,depthWrite:!1,blending:Pn,side:Kt}));return K.geometry.translate(0,-4.5,0),K.position.set(F*(W<2?2.6:4.6),7.2,-3.4),K.layers.set(1),n.add(K),K}),L=[],G=e.scenes||[0,1,2,3,4,5],X=F=>G.includes(F),$=()=>{let F=new tt;return F.userData={},F},te=async(F,W)=>X(F)?(await Br(),W()):$(),ce=await te(1,Z_),ee=await te(3,k_),O=await te(0,()=>Fr("dodo")),se=await te(1,()=>Fr("noel")),xe=await te(2,()=>Fr("bouffon")),Te=await te(3,()=>Fr("champion")),le=await te(3,z_),Fe=await te(4,()=>Fr("an")),nt=await te(5,()=>Fr("arbitre")),He=await te(5,()=>H_(e.marque)),ut=await Promise.all([..."2027"].map((F,W)=>te(4,()=>q_(F,W)))),ht=(F,W,K,N,he=1,We=0,De=0,pe=0)=>(F.userData.dec={x:W,y:K,z:N,s:he,ry:We,r:De,fl:pe},F);L.push([O,ht(await te(0,()=>G_()),0,0,0)],[ce,se,ht(await te(1,()=>qh(.62,.5,"#2f6fd0","#ffffff")),.08,0,1.5,1,.35,.9),ht(await te(1,()=>qh(.5,.62,"#ffc533","#c91817")),-1.45,0,1.3,1,-.3,1.05),ht(await te(1,()=>qh(.42,.34,"#ffffff","#2e9e5b")),.62,0,1.6,1,.8,1.2)],[xe,ht(await te(2,()=>B_()),0,-.62,-2.4),ht(await te(2,()=>cf(["#ffc533","#c91817","#2e9e5b"])),2.15,0,-.9,1,0,.3,1),ht(await te(2,()=>cf(["#ff7900","#2f6fd0","#ffffff"])),-2.05,0,-1.5,.95,0,.4,1)],[Te,ee,ht(le,0,0,0)],[Fe,...ut.map((F,W)=>ht(F,0,.02,-.35,1,[.2,.1,-.1,-.2][W],.05+W*.2))],[nt,He]),L.flat().forEach(F=>{F.visible=!1,n.add(F)});let oe=()=>{let F=h?.88:1;ce.userData.x=h?-.42:-.55,se.userData.x=h?1.05:1.25,le.userData.dec.x=h?-.62:-.75,L[2][3].userData.dec.x=h?-1.75:-2.05,L[2][2].userData.dec.x=h?1.75:2.15,ut.forEach((W,K)=>{W.userData.dec.x=(h?[-2.62,-1.5,1.5,2.56]:[-2.86,-1.6,1.6,2.8])[K],W.userData.dec.s=h?.72:.88})},be=document.createElement("canvas");be.width=be.height=128;let ve=be.getContext("2d");ve.font="900 118px Arial Black,Arial",ve.fillStyle="#fff",ve.textAlign="center",ve.textBaseline="middle",ve.fillText("z",64,58);let Xe=new bi(be),Ne=[0,1,2].map(()=>{let F=new ha(new Sr({map:Xe,transparent:!0,depthWrite:!1}));return n.add(F),F}),it=nn(.2,je("#fffaf0",.3,{clearcoat:.5}));it.visible=!1,n.add(it);let Je=new an(new Jt(.19,14,10),new Ht({color:"#fff",transparent:!0,opacity:.16,depthWrite:!1,blending:Pn}),16);Je.frustumCulled=!1,n.add(Je);let dt=[],ft=new me(new Sa(.9,1,72),new Ht({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,side:Kt,blending:Pn}));n.add(ft);let vt=ft.clone();vt.material=ft.material.clone(),vt.rotation.x=-Ze/2,vt.position.y=.02,n.add(vt);let k=9,Wt=9,yt=L.map(F=>F.filter(W=>W.userData.corps||W===ee||W===ce||W===He).map(W=>{let K=new me(new Bt(1,1),new Ht({color:"#000",transparent:!0,opacity:0,depthWrite:!1}));return K.rotation.x=-Ze/2,n.add(K),{o:W,m:K}})).flat(),Rt=pt()?130:230,Me=new an(new Bt(.15,.09),new Rn({side:Kt,roughness:.5,emissive:"#fff",emissiveIntensity:.08}),Rt),Xt=[];for(let F=0;F<Rt;F++)Xt.push({p:Ve(0,-50,0),v:Ve(0,0,0),r:Ve(0,0,0),w:Ve(0,0,0),l:0}),Me.setColorAt(F,new Be("#fff"));Me.frustumCulled=!1,n.add(Me);let Qe=0,at=pt()?150:300,C=new an(new Bt(1,1),new Ht({side:Kt,transparent:!0,opacity:.95,toneMapped:!1}),at),w=[];for(let F=0;F<at;F++)w.push({p:Ve((Math.random()-.5)*15,Math.random()*9,jt(-5,4.4,Math.random())),v:.5+Math.random()*.9,s:.6+Math.random(),a:Math.random()*6,b:Math.random()*6});C.frustumCulled=!1,n.add(C);let q=document.createElement("canvas");q.width=q.height=64;let fe=q.getContext("2d"),re=fe.createRadialGradient(32,32,0,32,32,32);re.addColorStop(0,"#fff"),re.addColorStop(.45,"rgba(255,255,255,.9)"),re.addColorStop(1,"rgba(255,255,255,0)"),fe.fillStyle=re,fe.fillRect(0,0,64,64);let we=new bi(q);yt.forEach(F=>{F.m.material.map=we});let Pe=F=>Gr(ss(2048,64,(W,K,N)=>{W.fillStyle="#160202",W.fillRect(0,0,K,N),W.font=is(44),W.textBaseline="middle",W.fillStyle="#ffb52e";let he=W.measureText(F).width;W.save(),W.scale(K/he,1),W.fillText(F,0,35),W.restore(),W.fillStyle="rgba(0,0,0,.32)";for(let We=0;We<N;We+=4)W.fillRect(0,We,K,1.4)}));await Br();let ie=rf(n,we,Pe,X);ie.M.forEach(F=>F.g.traverse(W=>W.layers.set(1))),n.traverse(F=>F.isLight&&F.layers.enable(1));let Q=af(t,n,r),Ee=0,qe=0,D=X(4)?Y_(n,Ve,pt()?560:1e3,we):null,ne=X(4)?new _s("#ffd27a",0,14,1.6):null;ne&&n.add(ne);let de=[],Se=1.3,Le=0,Oe=[["#ffb02e","#ff7a12"],["#ff3b2e","#ffb347"],["#2f8dff","#bfe0ff"],["#2fe27a","#ffe27a"],["#ff4fc3","#ffd0f0"],["#ffc94a","#fff0c0"]];function st(F,W){let K=pt()?90:170,N=Ve(0,0,0);for(let he=0;he<K;he++){let We=1-2*(he+.5)/K,De=he*2.39996,pe=Math.sqrt(1-We*We),$e=(he%3?5.6:3.1)*(.88+Math.random()*.24);N.set(Math.cos(De)*pe*$e,We*$e+.5,Math.sin(De)*pe*$e*.55),D.jet(F,N,W[he%3?0:1],1.3+Math.random()*.85,.085,2.2,.14)}ne.color.set(W[0]),ne.position.copy(F),ne.intensity=95}function ge(F){if(!D)return;if(_e===4&&(!ye||ye.pose)&&Ce>0){if(Se-=F,Se<0){Se=Ce<4?.6:.85+Math.random()*.8;let N=de.dernier=-(de.dernier||1),he=N*jt(1.9,h?2.7:3.3,Math.random());de.push({p:Ve(he*.8,.1,-.9),x:he,y:jt(h?4:3.5,h?5.2:4.05,Math.random()),t:0,z:jt(.4,1.3,Math.random()),c:Oe[Math.random()*Oe.length|0]})}if(Ce>1.2&&(Ce<4.6||(Ce-4.4)%5.2<1.9))for(Le+=F*(pt()?95:170);Le>1;){Le--;let N=Math.random()<.5?-1:1;D.jet(Ve(N*(h?2.3:2.35),.05,-.95),Ve((Math.random()-.5)*1.1,6.3+Math.random()*2.4,(Math.random()-.5)*.8),Math.random()<.6?"#ffc65a":"#fff0c4",.75+Math.random()*.5,.055,8.5,.6)}}for(let K=de.length-1;K>=0;K--){let N=de[K];N.t+=F/.62;let he=Ft(N.t),We=1-(1-he)*(1-he),De=jt(N.p.x,N.x,We),pe=jt(.1,N.y,We);for(let $e=0;$e<2;$e++)D.jet(Ve(De,pe,jt(-.9,N.z,We)),Ve((Math.random()-.5)*.5,-.9-Math.random(),0),"#ffcf7a",.3+Math.random()*.2,.075,1,.3);N.t>=1&&(st(Ve(N.x,N.y,N.z),N.c),de.splice(K,1))}ne.intensity*=Math.pow(.004,F),D.maj(F)}function pt(){return innerWidth<768}let _e=0,Re=null,Mt=1;function zt(F){Re=ns[F].part,C.material.map=Re==="conf"?null:we,C.material.blending=Re==="or"?Pn:ys,C.material.depthWrite=Re==="conf",C.material.needsUpdate=!0;let W=new Be;w.forEach((K,N)=>{W.set(Re==="neige"?"#ffffff":Re==="or"?"#ffb52e":Hs[N%6]),C.setColorAt(N,W)}),C.instanceColor.needsUpdate=!0}function sn(F,W,K,N=1){if(Or)return;let he=new Be;for(let We=0;We<W;We++){let De=Xt[Qe],pe=Math.random()*2*Ze,$e=Math.random()*2-1,xt=(2+Math.random()*6.5)*N;De.p.copy(F),De.v.set(Math.cos(pe)*Math.sqrt(1-$e*$e)*xt,Math.abs($e)*xt+1.8,Math.sin(pe)*Math.sqrt(1-$e*$e)*xt*.8+1),De.r.set(pe,$e*3,0),De.w.set(Math.random()*12-6,Math.random()*12-6,Math.random()*8),De.l=1.9+Math.random()*1.3,Me.setColorAt(Qe,he.set(K[We%K.length])),Qe=(Qe+1)%Rt}Me.instanceColor.needsUpdate=!0}let _n=0,ye=null,kr=1,Ts={x:0,y:0},Kn=0,jn=0,ci=0,Ei={t:new Be(ns[0].table),r:new Be(ns[0].rim),b:0},Sn=null,Pt=new Vt,Qn=new Map;function Vr(F,W){let K=Ft(W/.42),N=W-.42,he=(1-K*K)*7.5,We=1;return N>0&&(We=1-Math.exp(-N*5.2)*Math.cos(N*17)*.36,he=Math.max(0,Math.exp(-N*4)*Math.sin(N*11)*.35)),{y:he,sq:We}}function rs(F,W){L[F].forEach((K,N)=>{let he=K.userData;if(K.visible=W>=0,K===ce)return;let We=he.dec;if(We){let qt=Vr(K,W-We.r),dn=We.s;K.position.set(We.x,We.y+qt.y,We.z),K.scale.set(dn/Math.sqrt(qt.sq),dn*qt.sq,dn/Math.sqrt(qt.sq)),K.rotation.set(0,We.ry,We.fl?Math.sin(_n*1.1+We.x)*.05:0);return}let De=Vr(K,W-(N?.22:0)-(F===1?.55:0)),pe=K===nt?h?.88:.98:K===He?h?.84:.98:K===Fe?h?.82:.88:K===se?.62:K===Te?h?.88:.96:K===xe?.9:K===ee?h?.8:.9:1,$e=0,xt=0;F===1&&($e=he.x),K===Te&&($e=h?-.62:-.75),K===nt&&($e=h?-.98:-1.2),K===He&&($e=h?.95:1.12,xt=.3),K===ee&&($e=h?1.2:1.3,xt=.25),K.position.set($e,De.y+(K===ee?.29:K===Te?.45:0),xt),K.scale.set(pe/Math.sqrt(De.sq),pe*De.sq,pe/Math.sqrt(De.sq)),K.rotation.set(0,K===He?-.14:K===ee?W*.7:F===1?-.3:K===Te||K===nt?.12:0,0),he.corps&&Ya(K,he,W-(F===1?.55:0),pe,$e,K===Te?.45:0)})}let hc={dodo:1.7,noel:1.15,bouffon:.85,champion:.95,an:.95,arbitre:.95};function Ya(F,W,K,N,he,We){let De=hc[W.k],pe=Ft(K/De),$e=W.k,xt=K-De;F.visible=K>=0;let qt=he,dn=We,Tn=0,wn=0,Zn=1;if($e==="dodo"?(dn+=(1-pe)*(1-pe)*5.2,wn=Math.sin(K*3.6)*.42*(1-pe),qt+=Math.sin(K*3.6)*.8*(1-pe)):$e==="noel"?(qt+=(1-ki(pe))*6,dn+=Math.abs(Math.sin(K*8.2))*.55*(1-pe),wn=.22*(1-pe),F.rotation.y=jt(-1.1,-.3,ki(pe))):$e==="bouffon"?(dn+=(1-pe*pe)*6,wn=-(1-pe)*2*Ze*1.5):(dn+=4*pe*(1-pe)*2.3+(1-pe)*-.2,Tn=(1-pe)*-4.4,qt+=(1-pe)*2.4,F.rotation.y=.12+(1-ki(pe))*Ze*4),wn){let zn=1.8*N;qt+=Math.sin(wn)*zn,dn+=zn*(1-Math.cos(wn))}xt>0&&(Zn=1-Math.exp(-xt*5)*Math.cos(xt*16)*($e==="dodo"?.12:.32)),W.arrive=xt,xt>0&&!W.touche_&&(W.touche_=1,xt<.2&&(sn(Ve(he,We+.1,.35),$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?46:16,$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?["#ffc533","#fff","#ff8a00"]:["#ffffff"],$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?.8:.32),ci=Math.max(ci,$e==="dodo"?.08:.35))),F.position.set(qt,dn,Tn),F.rotation.z=wn,F.scale.set(N/Math.sqrt(Zn),N*Zn,N/Math.sqrt(Zn))}let ei=Ve(0,2.05,.32);function uc(){let F=ye.de;if(ye.smash){ci=.5,L[F].forEach(W=>W.visible=!1),dt.length=0,sn(Ve(0,2.6,2),Rt*.5|0,ye.vers===3?["#ffc533","#fff","#ff8a00"]:["#fff","#bfe9ff","#ffc533"],1.1),e.impact&&e.impact(ye.vers,{x:o*(h?.5:.74),y:l*.4},!0);return}ci=1,k=0,L[F].forEach(W=>{let K=W.userData;K.corps&&Y(K)}),ft.position.copy(ei),sn(ei,Rt*.62|0,ye.vers===2?Hs:ye.vers===3?["#ffc533","#fff","#ff8a00"]:ye.vers===1?["#fff","#ffc533","#2e9e5b","#ff5a50"]:["#fff","#bfe9ff","#ffc533"]),L[F].forEach((W,K)=>{W===ce?(W.userData.pts.forEach(N=>{let he=N.p.clone().sub(Ve(0,1.3,1.2)),We=Math.max(.5,he.length());he.normalize().multiplyScalar(9.5/We+2+Math.random()*3),N.v.set(he.x*1.25,Math.abs(he.y)+2.5+Math.random()*3.5,he.z*1.1+(Math.random()-.6)*2)}),W.userData.boum=!0):F===0&&K===1?(W.visible=!1,sn(Ve(0,.3,0),40,["#ffffff"],.7)):Qn.set(W,{v:Ve((ye.sens>0?1:-1)*(2.4+K),5.6+K,-7.5),w:Ve(-7-K*2,3+K*3,ye.sens>0?-6:6)})}),e.impact&&e.impact(ye.vers,ws(ei))}function ws(F){let W=F.clone().project(r);return{x:(W.x+1)/2*o,y:(1-W.y)/2*(l+c)-c}}let Zh=F=>L[F];function Za(F,W=1){return ye||F===_e?!1:(ye={de:_e,vers:F,sens:W,t:0,hit:!1,pose:!1,smash:_e>=2,dt:_e>=2?.36:0},V(_e),Sn=null,!0)}function A(){ye||Sn||(Sn={t:0,hit:!1},V(_e))}function V(F){ei.set(F===5?nt.position.x:F===3?Te.position.x:F===1?ce.position.x:0,F===3?2.25:2.05,.32)}function j(F,W){let K=W>0?-1:1,N=Ve(K*3.4,2.7,d*.62),he=Ve(K*.95,.2,1.75),We=ei;if(F<.42){let pe=F/.42;return Ve(jt(N.x,he.x,pe),jt(N.y,he.y,pe*pe),jt(N.z,he.z,pe))}if(F<.7){let pe=(F-.42)/.28;return Ve(jt(he.x,We.x,pe),jt(he.y,We.y,1-(1-pe)*(1-pe)),jt(he.z,We.z,pe))}let De=F-.7;return Ve(We.x+K*3.4*De,We.y+5.2*De-4.5*De*De,We.z+7.5*De)}function Y(F){F.bouche.visible=!1,F.ob.visible=!0,F.ob.scale.setScalar(1.35),F.yeux.forEach(W=>{W.li.rotation.x=-1.5,W.c.visible=!1,W.e.userData.scl.visible=W.li.visible=!0,W.pu.visible=!0,W.so.position.y=2.74})}let Z=Ve(0,0,0),Ae=Ve(0,0,0),ke=Ve(0,0,0),Ie=[Ve(0,0,0),Ve(0,0,0)],Ue=null;function et(F,W,K){let N=F.userData;if(!N.corps)return;let he=N.k,We=N.corps,De=1-Math.pow(8e-4,K),pe=Math.sin,$e=ye?ye.smash&&!ye.pose?ye.t:-1:Sn?Sn.t:-1;N.coup*=Math.pow(.03,K),N.joie=Math.max(0,N.joie-K),N.reveil=Math.max(0,N.reveil-K),N.attente&&(N.attente-=K,N.attente<=0&&(N.attente=0,N.joie=1.3));let xt=he==="dodo"&&!N.reveil,qt=!!Ue&&($e<0?!(ye&&ye.hit):$e<.72),dn=0,Tn=0,wn=0,Zn=1+pe(W*2.4)*.012,[zn,Gn]=Ie;if(he==="dodo"){Tn=pe(W*1.05)*.06+.05,wn=.09+pe(W*1.05)*.025,Zn=1+pe(W*1.05)*.022;let Ge=pe(W*1.05)*.03;zn.set(-.35,1+Ge,.86),Gn.set(.35,1+Ge,.86),N.reveil&&(Tn=0,wn=-.06,zn.set(-1.15,2.3,.5),Gn.set(1.15,2.3,.5))}else if(he==="noel")Tn=pe(W*2.6)*.055,zn.set(-.92,1.28+pe(W*2.6)*.03,.42),Gn.set(1.42+pe(W*7)*.2,2.62+Math.cos(W*7)*.05,.4);else if(he==="bouffon")dn=Math.abs(pe(W*3.4))*.1,Tn=pe(W*3.4)*.07,zn.set(-.95+pe(W*6.8)*.08,1.42+pe(W*6.8)*.13,.8),Gn.set(.95+pe(W*6.8)*.08,1.42-pe(W*6.8)*.13,.8);else if(he==="an")Tn=pe(W*2.2)*.06,dn=Math.abs(pe(W*2.2))*.05,zn.set(-1.3+pe(W*7)*.16,2.55+Math.cos(W*7)*.05,.5),Gn.set(1.28+pe(W*1.9)*.2,2.5+pe(W*2.7)*.12,.6);else if(he==="arbitre"){Tn=pe(W*1.9)*.04-.02;let Ge=Ce<2.4?Math.abs(pe(W*15))*.24:pe(W*2.1)*.05;zn.set(-1.25,1.95+pe(W*1.9)*.06,.55),Gn.set(1.22,2.3+Ge,.75),N.sifflet.rotation.z=pe(W*1.9)*.12}else{Tn=pe(W*1.8)*.035;let Ge=Math.abs(pe(W*3.2))*.2;zn.set(-1.28,1.95+pe(W*1.8)*.05,.55),Gn.set(1.16,2.85+Ge,.4),N.noeud.rotation.z=pe(W*3)*.16,N.medaille.rotation.y=pe(W*1.6)*.35}N.arrive<0&&he!=="dodo"&&(zn.set(-1.35,2.75,.35),Gn.set(1.35,2.75,.35));let kn=(Ce-4.4)%5.2;if(!Ue&&!N.joie&&!ye&&Ce>4.4&&!N.reveil)if(he==="dodo")kn<1.5?wn+=.34*ki(kn/1.5):kn<1.75&&(wn-=.16,N.ouv=.55);else if(he==="noel")kn<.05&&(N.joie=1.3);else if(he==="an")kn<.05&&(N.joie=1.3,sn(Ve(0,3.1,.4),44,["#ffc533","#fff","#ff5a4d","#7fa4ff"],.85),Or||ut.forEach((Ge,Yt)=>Ge.userData.bond=-Yt*.13));else if(he==="bouffon"){if(kn<.8){let Ge=kn/.8;F.rotation.y+=2*Ze*(Ge<.5?2*Ge*Ge:1-2*(1-Ge)*(1-Ge)),dn+=pe(Ge*Ze)*.55}}else if(kn<2.4){let Ge=kn/2.4,Yt=Math.abs(pe(Ge*Ze*3));zn.set(-1.2-.1*Yt,2.3+.35*Yt,.35),Gn.set(1.2+.1*Yt,2.3+.35*Yt,.35),Tn=pe(Ge*Ze*3)*.12,Zn+=.04*Yt,kn<.05&&!N.eclat_&&(N.eclat_=1,sn(Ve(F.position.x,2.8,.5),30,["#ffc533","#fff"],.6))}else N.eclat_=0;if($e>=0&&he!=="dodo"){if($e>.28&&$e<.7){let Ge=Ft(($e-.28)/.3);wn-=.36*Ge,Tn+=.22*Ge,Gn.set(1.5,2.75,-.35),Zn-=.06*Ge}else if($e>=.7&&$e<1.2){let Ge=1-Ft(($e-.7)/.5);wn+=.55*Ge,Tn-=.3*Ge,Gn.set(.15,2,1.15),Zn+=.08*Ge}}if(N.joie){let Ge=Math.abs(pe((1.3-N.joie)*Ze/.65));dn+=Ge*.45*Math.min(1,N.joie*3),Zn+=(Ge-.5)*.07,zn.set(-1.2,3+Ge*.15,.45),Gn.set(1.2,3+Ge*.15,.45)}if(We.rotation.z+=(Tn-We.rotation.z)*Math.min(1,De*2.2),We.rotation.x+=(wn-We.rotation.x)*Math.min(1,De*3),We.scale.set(1,Zn,1),We.position.y=0,F.position.y+=dn,N.chapeau){let Ge=(We.rotation.z+F.rotation.z-(N.pz||0))/Math.max(K,.004);N.pz=We.rotation.z+F.rotation.z;let Yt=(F.position.y-(N.py||0))/Math.max(K,.004);N.py=F.position.y;let on=Math.min(K,.033);N.sv=(N.sv||0)+(-(N.sp||0)*130-(N.sv||0)*8-Ft(Ge,-6,6)*9)*on,N.sp=Ft((N.sp||0)+N.sv*on,-.45,.45),N.sw=(N.sw||0)+(-(N.se||0)*160-(N.sw||0)*9-Ft(Yt,-9,9)*3.2)*on,N.se=Ft((N.se||0)+N.sw*on,-.22,.28),N.chapeau.rotation.z=(he==="bouffon"?0:-.1)+N.sp,N.chapeau.scale.y=1+N.se}N.bout&&(N.bout.rotation.z=pe(W*2.2)*.09-We.rotation.z*.8),N.pieds.forEach((Ge,Yt)=>{let on=Yt?1:-1;Ge.rotation.x=N.joie?.35:he==="bouffon"?Math.max(0,on*pe(W*3.4))*.35:he==="noel"&&Yt?Math.max(0,pe(W*5.2))*.22:0}),N.gt-=K,N.gt<0&&(N.gt=1.2+Math.random()*2,N.gi=Math.random()<.55?[0,0]:[(Math.random()-.5)*1.5,Math.random()-.4]);let ae=Kn?Kn*1.2:N.gi[0],Ke=Kn?jn:N.gi[1];he==="bouffon"&&!Kn&&(ae=pe(W*2.3)*.7,Ke=.7),Ue&&(ae=Ft((Ue.x-F.position.x)/1.6,-1),Ke=Ft((Ue.y-2.1)/1.4,-1)),N.g[0]+=(ae-N.g[0])*De*1.6,N.g[1]+=(Ke-N.g[1])*De*1.6,N.bl-=K,N.bl<-.16&&(N.bl=1.6+Math.random()*3);let fn=xt?0:1;!xt&&N.bl<0&&(fn=Math.abs(N.bl+.08)/.08),N.ouv+=(fn-N.ouv)*(N.bl<0?1:Math.min(1,De*3));let qs=he==="champion"&&!N.joie&&!qt?-1.02:-1.38,hi=N.joie>0;N.yeux.forEach(Ge=>{Ge.pu.position.set(Ft(N.g[0],-1)*.062,Ft(N.g[1],-1)*.07,0),Ge.li.rotation.x=jt(Ze/2,qs,N.ouv),Ge.li.parent.scale.z=jt(.34,.47,Ft(N.ouv*3)),Ge.pu.visible=N.ouv>.2;let Yt=N.ouv<.12;Ge.c.visible=Yt,Ge.e.userData.scl.visible=Ge.li.visible=!Yt;let on=qt||N.reveil?.1:hi?.06:he==="champion"?-.01:pe(W*.9)*.012;Ge.so.position.y+=(2.63+on-(xt?.05:0)-Ge.so.position.y)*Math.min(1,De*2.5),Ge.so.rotation.z=he==="champion"&&!hi&&!qt?Ge.x*.2:-Ge.x*(qt||N.reveil?.16:.07)});let as=xt||qt||N.reveil>0;if(N.ob.visible=as,N.bouche.visible=!as,N.ob.scale.setScalar(xt?.62+pe(W*2.1)*.16:1),N.bouche.scale.set(1+(hi?.08:0),(hi?1.15:1)+pe(W*3.1)*.035,1),N.bulle){let Ge=W*.334%1,Yt=xt&&Ge<.9;N.bulle.visible=Yt;let on=.25+Ge*1.35;N.bulle.scale.setScalar(on),N.bulle.position.set(.13+on*.16,1.74+on*.05,.3+on*.12)}N.doudou&&(N.doudou.visible=!N.reveil),N.cierge&&N.cierge.userData.maj(K),N.jongle&&N.jongle.forEach((Ge,Yt)=>{let on=(W*.62+Yt/3)%1*2,As=on<1,Ys=As?on:on-1,dc=As?-1:1;Ge.visible=!N.joie,Ge.position.set(dc*jt(.95,-.95,Ys),1.62+4*Ys*(1-Ys)*(As?2.55:2.25),.85+pe(Ys*Ze)*(As?.35:.1)),Ge.rotation.x=W*5}),We.updateMatrix(),N.mains.forEach((Ge,Yt)=>{let on=Yt?1:-1;N.m[Yt].lerp(Ie[Yt],he==="bouffon"&&!N.joie?1:Math.min(1,De*2)),Ge.position.copy(N.m[Yt]),Ae.set(on*.87,1.62,0).applyMatrix4(We.matrix);let As=Math.max(.05,1.5-Ae.distanceTo(Ge.position));ke.copy(Ae).add(Ge.position).multiplyScalar(.5),ke.x+=on*(.12+As*(he==="dodo"&&xt?.1:.34)),ke.y-=.1+As*.42,ke.z+=.12;let Ys=Ge.position.x-ke.x,dc=Ge.position.y-ke.y;Ge.rotation.z=he==="champion"&&!Yt&&!N.joie?.12:Math.atan2(dc,Ys)-Ze/2,he==="dodo"&&xt&&(Ge.rotation.z=on*.62),ke.sub(Ae).add(Ae);let $h=Ge.rotation.z+Ze/2;N.arms[Yt].userData.maj(Ae,ke,Ve(Ge.position.x-Math.cos($h)*.24,Ge.position.y-Math.sin($h)*.24,Ge.position.z))}),Kn&&(F.rotation.y+=Kn*.3),Ue&&(F.rotation.y+=Ft((Ue.x-F.position.x)/6,-.25,.25))}function ot(F,W,K){let N=ce.userData,he=h?.92:1;if(!ce.visible)return;let We=0;if(N.pts.forEach((De,pe)=>{if(N.boum)De.v.y-=15*W,De.p.addScaledVector(De.v,W),De.p.y<.185&&De.v.y<0&&Math.abs(De.p.x+ce.position.x)<x&&De.p.z>_&&De.p.z<p&&(De.p.y=.185,De.v.y*=-.72,De.v.x*=.92,De.v.z*=.92);else{let $e=Ft((F-De.d)/.6),xt=De.a+K*.22,qt=Math.hypot(De.c.x,De.c.z);De.p.set(Math.cos(xt)*qt,De.c.y+(1-w_($e))*7,Math.sin(xt)*qt)}Pt.position.copy(De.p),Pt.scale.setScalar(!N.boum&&F<De.d?0:pe%7===6||pe%7===2?1+.14*Math.sin(K*4+pe):1),Pt.rotation.set(0,0,0),Pt.updateMatrix(),N.m.setMatrixAt(pe,Pt.matrix)}),N.m.frustumCulled=!1,N.m.instanceMatrix.needsUpdate=!0,ce.position.x=N.x,ce.scale.setScalar(he),N.boum)N.e.position.y+=W*6,N.e.rotation.z+=W*14,N.e.scale.multiplyScalar(.93);else{let De=Ft((F-.95)/.5);N.e.position.set(0,.2+N.H+.5+(1-ki(De))*4,-.06),N.e.scale.setScalar(De?Math.max(.01,lf(De))*1.05:.001),N.e.rotation.set(0,Math.sin(K*1.3)*.6,0)}}function Tt(F,W,K=0){o=F,l=W,c=K,h=F<700,t.setPixelRatio(Math.min(devicePixelRatio||1,h?1.8:1.3)*a),t.setSize(F,W+K,!1),r.aspect=F/W,d=h?17.9:F<1e3?11.2:9.25,h?r.setViewOffset(F,W,0,W*.3-K,F,W+K):r.setViewOffset(F,W,-F*(F<1e3?.215:.235),W*.075-K,F,W+K),r.updateProjectionMatrix(),Q.taille(F,W,t.getPixelRatio(),h,K),Gt=3,oe()}let Ce=9,_t=0,Gt=3,Ot=F=>F.userData.arrive<-.1,It=0;function rn(F,W){F=Math.min(F,.05);let K=ye&&(ye.smash?ye.t>.7&&ye.t<.76:ye.hit&&ye.t<.86)?.2:1;kr+=(K-kr)*Math.min(1,F*(K<1?40:7));let N=F*kr;_n+=N,Or||(Ce+=N,It+=N),Kn+=(Ts.x-Kn)*Math.min(1,F*5),jn+=(Ts.y-jn)*Math.min(1,F*5);let he=null,We=0;if(ye){ye.t+=N;let ae=We=ye.t;if(he=j(ae,ye.sens),ye.smash&&ae>=.7){ye.co||(ye.co=1,ci=.6,k=0,ft.position.copy(ei),sn(ei,34,Hs,.8));let Ke=Ft((ae-.7)/.36);r.getWorldDirection(Pt.position),he=ei.clone().lerp(Pt.position.multiplyScalar(1.05).add(r.position),Math.pow(Ke,1.7))}!ye.sol&&ae>.42&&(ye.sol=1,Wt=0,vt.position.set(he.x,.02,he.z)),!ye.hit&&ae>=.7+ye.dt&&(ye.hit=!0,uc()),!ye.pose&&ae>=(ye.smash,1.12)&&(ye.pose=!0,_e=ye.vers,Ce=0,L[_e].forEach(Ke=>Ke.userData.touche_=0),ce.userData.boum&&_e===1&&(ce.userData.boum=!1),_e===1&&(ce.userData.boum=!1),zt(_e)),ae>2.5+ye.dt&&(L[ye.de].forEach(Ke=>{Ke.visible=!1,Qn.delete(Ke)}),ye.de===1&&(ce.userData.boum=!1),ye=null,e.fini&&e.fini(_e))}if(Sn&&(Sn.t+=N,We=Sn.t,he=j(Sn.t,1),!Sn.hit&&Sn.t>=.7&&(Sn.hit=!0,k=0,ft.position.copy(ei),ci=.45,L[_e].forEach(ae=>{let Ke=ae.userData;Ke.corps&&(Ke.k==="dodo"?Ke.reveil=2.4:Ke.attente=.32)}),e.rally&&e.rally(),sn(ei,40,Hs,.7),_e===1&&ce.userData.pts.forEach(()=>{})),Sn.t>1.7&&(Sn=null)),Ue=he&&We<1.05?he:null,ye&&ye.smash&&ye.hit&&(he=null),it.visible=!!he,he){it.position.copy(he);let ae=We,Ke=ae>.4&&ae<.5?.7:1;it.scale.set(1/Math.sqrt(Ke),Ke,1/Math.sqrt(Ke)),ye&&ye.smash&&ae>.7&&it.scale.setScalar(1+3.2*Math.pow(Ft((ae-.7)/.36),3)),dt.unshift(he.clone())}else dt.length&&dt.pop();dt.length=Math.min(dt.length,16);for(let ae=0;ae<16;ae++){let Ke=dt[ae];Pt.position.copy(Ke||Ve(0,-90,0)),Pt.scale.setScalar(Ke?1-ae/16:.001),Pt.rotation.set(0,0,0),Pt.updateMatrix(),Je.setMatrixAt(ae,Pt.matrix)}(Je.visible=dt.length>0)&&(Je.instanceMatrix.needsUpdate=!0),(!ye||ye.pose)&&rs(_e,Ce),ye&&!ye.hit&&rs(ye.de,9),ot(_e===1&&(!ye||ye.pose||!ye.hit)?ye&&!ye.pose?9:Ce:9,N,_n),Qn.forEach((ae,Ke)=>{ae.v.y-=9*N,Ke.position.addScaledVector(ae.v,N),Ke.rotation.x+=ae.w.x*N,Ke.rotation.y+=ae.w.y*N,Ke.rotation.z+=ae.w.z*N}),L.flat().forEach(ae=>{ae.visible&&!Qn.has(ae)&&et(ae,_n,N||.001)}),ee.visible&&!Qn.has(ee)&&(ee.position.y+=Math.sin(_n*2)*.03),Ne.forEach((ae,Ke)=>{let fn=(_n*.34+Ke/3)%1,qs=_e===0&&!Qn.has(O)&&!O.userData.reveil&&Ce>1.1;ae.visible=qs,ae.position.set(1.05+fn*.75+Math.sin(fn*6+Ke)*.12,2.7+fn*1.35,.5),ae.scale.setScalar(.2+fn*.38),ae.material.opacity=Math.sin(fn*Ze)*.95}),He.visible&&He.userData.maj&&(_e===5&&Ce<.55&&(He.userData.ag=0),He.userData.maj(N)),Or||ge(N),X(4)&&ut.forEach((ae,Ke)=>ae.visible&&ae.userData.ampoules(_n,_e===4&&Ce<9?Ft((Ce-.75-Ke*.2)/.7):1)),_e===4&&ut.forEach(ae=>{let Ke=ae.userData;Ke.bond===void 0||Qn.has(ae)||(Ke.bond+=N*1.5,Ke.bond>=1?Ke.bond=void 0:Ke.bond>0&&(ae.position.y+=Math.sin(Ke.bond*Ze)*.55))}),L[_e].forEach(ae=>{let Ke=ae.userData;if(Ke.saut&&!Qn.has(ae)){Ke.saut=Math.max(0,Ke.saut-N*1.25);let fn=1-Ke.saut;ae!==ce&&(ae.position.y+=Math.sin(fn*Ze)*1.1),ae.rotation.y+=ki(fn)*Ze*2*(ae===ee?2:1)}Ke.dec&&Ke.dec.fl&&ae.children.forEach((fn,qs)=>{if(!fn.userData.gonfle)return;let hi=fn.userData;hi.eclate>0&&(hi.eclate-=N);let as=hi.eclate>.6?0:hi.eclate>0?lf(1-hi.eclate/.6):1,Ge=Math.max(.001,as);fn.scale.set(Ge,1.18*Ge,Ge)})});let De=ns[ye&&ye.hit?ye.vers:_e],pe=Math.min(1,N*4.5);f.color.lerp(Ei.t.set(De.table),pe),U.color.lerp(Ei.r.set(De.rim),pe),P.color.copy(U.color),I.color.lerp(Ei.r.set(De.key),pe),Ei.b+=(De.beam-Ei.b)*pe,J.forEach((ae,Ke)=>{ae.visible=Ei.b>.004,ae.material.uniforms.o.value=Ei.b*(Ke<2?1:.7),ae.material.uniforms.c.value.copy(Ke%2?U.color:I.color),ae.rotation.z=(Ke%2?-1:1)*(.2+Math.sin(_n*.9+Ke*1.7)*.26),ae.rotation.x=-.12+Math.cos(_n*.7+Ke)*.12});let $e=_e===4?.75:L[_e].some(ae=>ae.userData.joie>0)?1:Ce<2.4?.8:0;_t+=($e-_t)*Math.min(1,N*4),ie.maj(ye&&ye.hit&&!ye.pose&&!ye.smash?-1:_e,ye&&ye.smash&&ye.hit&&!ye.pose?-1:Ce,ye&&ye.hit&&!ye.smash?{n:ye.de,q:ye.t-.7}:{n:-1,q:9},_n,N,_t),yt.forEach(({o:ae,m:Ke})=>{let fn=ae.visible&&!Qn.has(ae)&&!(ae===ce&&ce.userData.boum);if(Ke.visible=fn,!fn)return;let qs=ae===Te?.455:.012,hi=Math.max(0,ae.position.y-(ae===Te?.45:ae===ee?.29:0)),as=1/(1+hi*1.6),Ge=ae===He?2.7:ae===ce?3.6:ae===ee?1.9:ae===se?1.25:1.95;Ke.position.set(ae.position.x,qs,ae.position.z+.06),Ke.scale.set(Ge*(.7+.3*as),Ge*.62*(.7+.3*as),1),Ke.material.opacity=.5*as*(ae===Te&&Ot(ae)?0:1)}),k+=F,Wt+=F,ft.visible=k<.7,vt.visible=Wt<.5,ft.scale.setScalar(.3+ki(Ft(k/.7))*6),ft.material.opacity=(1-Ft(k/.7))*.5,ft.quaternion.copy(r.quaternion),vt.scale.setScalar(.15+ki(Ft(Wt/.5))*1.1),vt.material.opacity=(1-Ft(Wt/.5))*.8;let xt=!1;Xt.forEach((ae,Ke)=>{ae.l<=0&&ae.z||(xt=!0,ae.z=ae.l<=0,ae.l>0&&(ae.l-=N,ae.v.y-=6.5*N,ae.v.multiplyScalar(1-1.1*N),ae.p.addScaledVector(ae.v,N),ae.r.addScaledVector(ae.w,N),ae.p.y<.03&&Math.abs(ae.p.x)<x&&ae.p.z<p&&(ae.p.y=.03,ae.v.set(0,0,0),ae.w.set(0,0,0),ae.r.x=-Ze/2,ae.r.y=0)),Pt.position.copy(ae.p),Pt.rotation.set(ae.r.x,ae.r.y,ae.r.z),Pt.scale.setScalar(ae.l>0?Math.min(1.25,ae.l*2.5):0),Pt.updateMatrix(),Me.setMatrixAt(Ke,Pt.matrix))}),(Me.visible=xt)&&(Me.instanceMatrix.needsUpdate=!0);let qt=Re==="neige",dn=Re==="or";w.forEach((ae,Ke)=>{ae.p.y+=(dn?.28:-(qt?.62:1.15))*ae.v*N,ae.p.x+=Math.sin(_n*.8+ae.a)*.18*N,ae.p.y<-1.2&&(ae.p.y=8.5),ae.p.y>8.6&&(ae.p.y=-1),Pt.position.copy(ae.p),Z.copy(ae.p).project(r);let fn=(1-Z.y)/2*(l+c)<c+4;qt||dn?(Pt.quaternion.copy(r.quaternion),Pt.scale.setScalar((qt?.075:.05)*ae.s*(dn?.5+.7*Math.abs(Math.sin(_n*2+ae.b)):1))):(Pt.rotation.set(_n*2.2*ae.v+ae.a,_n*1.6+ae.b,ae.a),Pt.scale.set(.15*ae.s,.09*ae.s,1)),fn&&Pt.scale.setScalar(0),Pt.updateMatrix(),C.setMatrixAt(Ke,Pt.matrix)}),C.instanceMatrix.needsUpdate=!0,ci*=Math.pow(.02,F*1.6);let Tn=ci*.13,wn=ye?Math.sin(Ft(ye.t/1.6)*Ze)*.9:0,Zn=h?1.95:1.86,zn=1-ki(Ft(Ce/1.9)),Gn=[-1,1,-1,1,1,1][_e],kn=ye&&!ye.pose?0:zn;r.position.set(Kn*1.15+Gn*kn*3.1+Math.sin(It*.28)*.35+(Math.random()-.5)*Tn,Zn+1.05+jn*.45+kn*(_e===3?-1.1:.9)+Math.sin(It*.21)*.12+(Math.random()-.5)*Tn,d-wn-kn*1.3-Math.min(Ce,9)*.045),r.position.y+=qe*1.9,r.lookAt(0,Zn-qe*.7,0),r.rotateZ(Gn*kn*.09);let Jh=ye&&!ye.pose?0:ki(Ft((Ce-1.25)/1.5));Ee+=((_e===5?.7:_e===3?1.15:_e===2?.95:1.2)*Jh-Ee)*Math.min(1,F*6),W||Q.rendre(Ee,_e===2?.35:.95,!!ye&&ye.smash&&ye.t>.62&&ye.t<1.5,Gt-- >0)}zt(0);function Ye(F,W){let K=!1;return L[_e].forEach(N=>{if(K||N.userData.corps||!N.visible||Qn.has(N))return;let he=N.userData;if(he.dec&&he.dec.fl){N.children.forEach(xt=>{if(K||!xt.userData.gonfle||xt.scale.x<.5)return;let qt=ws(xt.getWorldPosition(Ve(0,0,0)));Math.hypot(qt.x-F,qt.y-W)<l*.085&&(K=!0,xt.userData.eclate=2.6,sn(xt.getWorldPosition(Ve(0,0,0)),46,["#"+xt.material.color.getHexString(),"#ffffff"],.8))});return}let We=he.tape==="cadeau",De=he.tape==="chiffre"||he.tape==="marqueur",pe=N===ee?Ve(0,1.1,0):We?Ve(0,.3,0):De?Ve(0,.85,0):N===ce?Ve(0,1.5,0):null;if(!pe)return;let $e=ws(pe.add(N.position));Math.hypot($e.x-F,$e.y-W)<l*(N===ce?.2:N===ee?.16:De?.14:.075)&&(K=!0,he.tape==="marqueur"?he.ag=0:he.saut=1,sn(N.position.clone().add(Ve(0,N===ce?3.2:We?.6:1.7,.3)),We?40:60,N===ee||De?["#ffc533","#fff","#ff8a00"]:Hs,.85))}),K}let vn=F=>{L.flat().forEach(W=>W.visible=!1),_e=F,Ce=9,zt(F),f.color.set(ns[F].table),U.color.set(ns[F].rim)};function Ct(F){vn(F),V(F),_n=It=20,Ce=8.6,Kn=jn=0,L[F].forEach(W=>{let K=W.userData;K.corps&&(K.gt=K.bl=99,K.g=[0,0],K.gi=[0,0])});for(let W=0;W<40;W++)rn(1/60,!0);He.userData.maj&&(He.userData.ag=F===5&&!e.marque?9:0),Gt=3}let bn=5,Qt=.7;function Xs(F){return F=(F%(2*bn)+2*bn)%(2*bn),F>bn&&(F=2*bn-F),F<Qt?F*F/(2*Qt):F>bn-Qt?bn-Qt-(bn-F)*(bn-F)/(2*Qt):F-Qt/2}function Ci(F,W){Ct(F),Ce=12.1,Or=!0;let K=Xs(W);for(;K>1e-6;){let N=Math.min(.03333333333333333,K);rn(N,!0),K-=N}Or=!1,Gt=3,L[F].forEach(N=>{let he=N.userData;he.corps&&(he.gt=.6,he.bl=1.4)})}function Hi(){let F=L[_e].find(he=>he.userData.corps),W=new mi().setFromObject(F),K=[1e9,1e9,-1e9,-1e9],N=new B;for(let he=0;he<8;he++){N.set(he&1?W.max.x:W.min.x,he&2?W.max.y:W.min.y,he&4?W.max.z:W.min.z);let We=ws(N);K[0]=Math.min(K[0],We.x),K[1]=Math.min(K[1],We.y),K[2]=Math.max(K[2],We.x),K[3]=Math.max(K[3],We.y)}return K}async function At(){let F=[],W=[],K=[];n.children.forEach(De=>{if(De.isLight||De===Q.mir)return;let pe=0;De.traverse($e=>{($e.isMesh||$e.isSprite)&&(pe|=$e.layers.mask)}),(pe&2?W:F).push(De)});let N=async(De,pe,$e)=>{for(let xt of De)r.layers.set($e),t.setRenderTarget(pe),K.push(t.compileAsync(xt,r,n)),t.setRenderTarget(null),await Br()};await N(W,Q.A,1),await N(F,null,0),Q.mir.visible&&await N(F,Q.mir.getRenderTarget(),0),r.layers.set(0),await Promise.race([Promise.all(K),new Promise(De=>setTimeout(De,6e3))]);let he=new Set;n.traverse(De=>{[].concat(De.material||[]).forEach(pe=>{for(let $e in pe){let xt=pe[$e];xt&&xt.isTexture&&!xt.isRenderTargetTexture&&xt.image&&he.add(xt)}})}),K.length=0,await Promise.race([Q.prets(),new Promise(De=>setTimeout(De,3e3))]);let We=0;for(let De of he)t.initTexture(De),++We%2===0&&await Br()}function un(){let F=t.getContext(),W=new Uint8Array(4),K=performance.now();return rn(1/60),F.readPixels(0,0,1,1,F.RGBA,F.UNSIGNED_BYTE,W),performance.now()-K}let Yn=0;function kt(){return Yn>=5?!1:(Yn++===2&&!h?Q.reflet=!1:a*=.86,Tt(o,l,c),!0)}return{info:()=>({...t.info.render,programmes:t.info.programs.length}),coins:F=>{Q.coins=F,Q.forme()},image:F=>{let W=Q.gomme,K=Q.x0;return Q.gomme=!1,Q.x0=0,rn(.001),Q.gomme=W,Q.x0=K,i.toDataURL("image/webp",F)},toucher:Ye,qualite:kt,affiche:Ct,attente:Ci,boite:Hi,chauffer:At,mesure:un,async amorce(){await Q.amorce(Br);let F=_e,W=[...new Set(G.map(K=>K))];if(W.length>1){for(let K of W){zt(K),C.visible=!0;let N=n.children.filter(he=>!he.isLight&&he!==C&&he.visible);N.forEach(he=>he.visible=!1),r.layers.set(0),t.render(n,r),Q.mir.visible&&(t.setRenderTarget(Q.mir.getRenderTarget()),t.render(n,r),t.setRenderTarget(null)),N.forEach(he=>he.visible=!0)}zt(F),r.layers.enable(3)}},defile:F=>qe=F,pas:rn,taille:Tt,aller:Za,servir:A,pointe:(F,W)=>{Ts.x=F,Ts.y=W},occupe:()=>!!ye,heros:()=>ws(Ve(_e===5?nt.position.x:_e===3?Te.position.x:_e===1?se.position.x:0,_e===1?1.3:_e===3?2.2:1.9,0)),debut:F=>{L.flat().forEach(W=>{W.visible=!1,W.userData.touche_=0}),_e=F,Ce=-.15,zt(F),f.color.set(ns[F].table),U.color.set(ns[F].rim),V(F)},fixer:vn,cur:()=>_e}}window.TTR3D=function(i,e,t={}){let n=l=>i.querySelector(l),s=n("canvas"),r=getComputedStyle(n(".c3-t")),a=[r.fontWeight,r.fontFamily],o=async()=>{let l,c=0,h=0,d=!0,f=!1,u=null,x=0,_=0,p=0,m=L=>new Promise(G=>setTimeout(G,L)),v=t.rot||e.length,S=7,M=[...n(".c3-fo").children],T="cubic-bezier(.16,1,.3,1)",y=(L,G,X,$)=>{let te=e.indexOf(L),ce=M[c],ee=M[te];if(c=te,h=0,t.texte(te),$)return;let O=Math.hypot(Math.max(G.x,i.clientWidth-G.x),Math.max(G.y,i.clientHeight-G.y))+20;X?n(".c3-ecl").animate([{opacity:1,clipPath:`circle(${O}px at ${G.x}px ${G.y}px)`},{opacity:1,clipPath:`circle(0px at ${G.x}px ${G.y}px)`}],{duration:620,easing:"cubic-bezier(.5,0,.2,1)"}):(ce.style.visibility="visible",ee.animate([{clipPath:`circle(0px at ${G.x}px ${G.y}px)`},{clipPath:`circle(${O}px at ${G.x}px ${G.y}px)`}],{duration:900,easing:T}).onfinish=()=>{M[c]!==ce&&(ce.style.visibility="hidden")}),[...n(".c3-tx").children].forEach((se,xe)=>se.animate([{opacity:0,transform:"translateY(26px)"},{opacity:1,transform:"none"}],{duration:700,delay:120+xe*80,easing:T,fill:"backwards"}))};try{l=await ff(s,{scenes:e,police:a,impact:y,marque:t.marque,fini(){}})}catch{i.classList.add("sans");return}let g=(L,G=1)=>{if(L=(L+e.length)%e.length,!(L===c||l.occupe())){if(f){l.fixer(e[L]),y(e[L],null,0,!0);for(let X=0;X<40;X++)l.pas(.03,X<39);return}l.aller(e[L],G)}},b=()=>{let L=i.clientWidth,G=i.clientHeight,X=s.offsetHeight-G,$=getComputedStyle(i),te=xe=>parseFloat($["border"+xe+"Radius"])||0,ce=te("TopLeft"),ee=te("TopRight"),O=te("BottomRight"),se=te("BottomLeft");l.coins([ce,ee,O,se]),l.taille(L,G,X)};b();try{if(await l.chauffer(),await m(30),l.affiche(e[0]),await m(30),await l.amorce(),l.pas(1/60),await m(30),l.pas(1/60),!t.test){for(let G=0;G<4;G++)l.mesure(),await m(16);for(let G=0;G<4;G++){p=99;for(let X=0;X<4;X++)p=Math.min(p,l.mesure()),await m(16);if(p<7.5)break;l.qualite(),l.mesure(),await m(16)}l.affiche(e[0])}let L=t.test?null:i.c3an;if(L&&L.currentTime!==null){let G=L.currentTime;l.attente(e[0],G/1e3);let X=(L.currentTime-G)/1e3+.05;for(;X>0;)l.pas(Math.min(X,.033),!0),X-=.033}l.pas(1/60)}catch{i.classList.add("sans");return}addEventListener("resize",b),i.classList.add("pret"),new IntersectionObserver(L=>d=L[0].isIntersecting).observe(i),i.addEventListener("c3aller",L=>g(L.detail,L.detail>c?1:-1));let R=n(".c3-pz");R.hidden=!1,R.onclick=()=>{f=!f,i.classList.toggle("arret",f),R.setAttribute("aria-label",f?"Relancer l’animation":"Mettre l’animation en pause")};let E=L=>{let G=i.getBoundingClientRect();return{x:L.clientX-G.left,y:L.clientY-G.top,w:G.width,h:G.height}};if(i.addEventListener("pointermove",L=>{let G=E(L);l.pointe(G.x/G.w*2-1,1-G.y/G.h*2)}),i.addEventListener("pointerleave",()=>l.pointe(0,0)),i.addEventListener("pointerdown",L=>{L.target.closest("a,button")||(u=L.clientX,x=L.clientY)}),addEventListener("pointerup",L=>{if(u===null)return;let G=L.clientX-u,X=Math.hypot(G,L.clientY-x);if(u=null,v>1&&Math.abs(G)>40){g((c+(G<0?1:-1)+v)%v,G<0?1:-1);return}if(X>9||f)return;let $=E(L),te=l.heros();Math.hypot($.x-te.x,$.y-te.y)<Math.min($.w,$.h)*.3?l.servir():l.toucher($.x,$.y)}),addEventListener("pointercancel",()=>u=null),addEventListener("scroll",()=>{let L=i.getBoundingClientRect();l.defile(Math.min(1,Math.max(0,-L.top/L.height)))},{passive:!0}),t.test){window.__z={E:l,aller:g,pas:(L,G=1/60)=>{for(let X=0;X<L;X++)l.pas(G,X<L-1)}};return}setTimeout(()=>{!f&&d&&!l.occupe()&&l.servir()},1300);let I=1/60,U=1/60,P=0,z=0,H=0,J=0;(function L(G){if(!i.isConnected)return;requestAnimationFrame(L);let X=_?(G-_)/1e3:1/60;if(!(X<.0095&&_)){if(_=G,!d||document.hidden||f){P=z=0;return}J+=X,J>1.5&&X<.12&&(P++,X>U*1.45&&z++,P===45&&(H=z>=4?H+1:Math.max(0,H-.5),P=z=0,H>=2&&(H=0,J=.9,l.qualite()))),I=Math.abs(X-I)<I*.3?I+(X-I)*.18:X,v>1&&!i.querySelector(":focus-visible")&&X<.2&&(h+=X)>S&&(h=0,g((c+1)%v)),l.pas(Math.min(Math.max(I,0),.05))}})(0)};Promise.race([document.fonts.load(a[0]+" 40px "+a[1],"TT ROSENAU 1"),new Promise(l=>setTimeout(l,900))]).then(o,o)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
