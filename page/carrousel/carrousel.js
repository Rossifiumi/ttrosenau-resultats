(()=>{var Ou=0,nh=1,Bu=2;var Gs=1,zu=2,Dr=3,Ss=0,Ln=1,jt=2,es=0,bs=1,Dn=2,ih=3,sh=4,La=5;var ks=100,Gu=101,ku=102,Vu=103,Hu=104,Da=200,fl=201,Wu=202,Xu=203,rh=204,Vs=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,ju=212,Qu=213,ed=214,Lo=0,Do=1,No=2,xr=3,Uo=4,Fo=5,Oo=6,Bo=7,pl=0,td=1,nd=2,zi=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,Na=7;var dh=300,ts=301,Ts=302,Ua=303,Fa=304,ji=1e3,Di=1001,zo=1002,sn=1003,ml=1004;var fh=1005;var Xn=1006,id=1007;var ns=1008;var Kn=1009,ph=1010,mh=1011,Nr=1012,gl=1013,Ei=1014,Zn=1015,Sn=1016,xl=1017,_l=1018,Hs=1020,gh=35902,xh=35899,_h=1021,vh=1022,Ci=1023,Ui=1026,Gi=1027,vl=1028,yl=1029,ws=1030,Ml=1031;var Sl=1033,Oa=33776,Ba=33777,za=33778,Ga=33779,bl=35840,Tl=35841,wl=35842,Al=35843,El=36196,Cl=37492,Rl=37496,Il=37488,Pl=37489,ka=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,Gl=37815,kl=37816,Vl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,Va=36285,jl=36286;var ra=2300,Go=2301,Io=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var sd=3200;var Ha=0,rd=1,is="",Cn="srgb",Us="srgb-linear",aa="linear",Dt="srgb";var Po=7680;var ad=519,od=512,ld=513,cd=514,yh=515,hd=516,ud=517,Mh=518,Sh=519,bh=35044;var Th="300 es",pi=2e3,_r=2001;function _f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vf.Float16Array=Float16Array);function yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=oa("canvas");return i.style.display="block",i}var eu={},vr=null;function la(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=fd(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=fd(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in eu||(eu[e]=!0,ct(...i))}function pd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var md={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[xr]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:xr},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,ca=180/Math.PI;function As(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Mf(i,e){return(i%e+e)%e}function xc(i,e,t){return(1-t)*i+t*e}function Ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ih=class Ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var ue=Ih,ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*_;p<0&&(d=-d,u=-u,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var F=Ph,_c=new F,tu=new ai,Lh=class Lh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],S=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*S+l*M,r[6]=a*m+o*y+l*x,r[1]=c*_+h*v+f*T,r[4]=c*p+h*S+f*M,r[7]=c*m+h*y+f*x,r[2]=d*_+u*v+g*T,r[5]=d*p+u*S+g*M,r[8]=d*m+u*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lh.prototype.isMatrix3=!0;var mt=Lh,vc=new mt,nu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var wt=Sf();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=oa("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bf=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Tf=0,Mc=new F,qn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=Xn,a=ns,o=Ci,l=Kn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=As(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=dh;qn.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,T=(m+1)/2,M=(h+d)/4,x=(f+_)/4,b=(g+p)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var Nt=Dh,Vo=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dl=class dl{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,_=c*f;t[0]=d+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Af)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),hs.crossVectors(n,ii),hs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),hs.crossVectors(n,ii)),hs.normalize(),ja.crossVectors(ii,hs),s[0]=hs.x,s[4]=ja.x,s[8]=ii.x,s[1]=hs.y,s[5]=ja.y,s[9]=ii.y,s[2]=hs.z,s[6]=ja.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],S=n[7],y=n[11],T=n[15],M=s[0],x=s[4],b=s[8],R=s[12],E=s[1],I=s[5],N=s[9],P=s[13],O=s[2],H=s[6],K=s[10],V=s[14],q=s[3],B=s[7],X=s[11],$=s[15];return r[0]=a*M+o*E+l*O+c*q,r[4]=a*x+o*I+l*H+c*B,r[8]=a*b+o*N+l*K+c*X,r[12]=a*R+o*P+l*V+c*$,r[1]=h*M+f*E+d*O+u*q,r[5]=h*x+f*I+d*H+u*B,r[9]=h*b+f*N+d*K+u*X,r[13]=h*R+f*P+d*V+u*$,r[2]=g*M+_*E+p*O+m*q,r[6]=g*x+_*I+p*H+m*B,r[10]=g*b+_*N+p*K+m*X,r[14]=g*R+_*P+p*V+m*$,r[3]=v*M+S*E+y*O+T*q,r[7]=v*x+S*I+y*H+T*B,r[11]=v*b+S*N+y*K+T*X,r[15]=v*R+S*P+y*V+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=l*u-c*d,S=o*u-c*f,y=o*d-l*f,T=a*u-c*h,M=a*d-l*h,x=a*f-o*h;return t*(_*v-p*S+m*y)-n*(g*v-p*T+m*M)+s*(g*S-_*T+m*x)-r*(g*y-_*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*_-f*g,R=h*p-d*g,E=h*m-u*g,I=f*p-d*_,N=f*m-u*_,P=d*m-u*p,O=v*P-S*N+y*I+T*E-M*R+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(o*P-l*N+c*I)*H,e[1]=(s*N-n*P-r*I)*H,e[2]=(_*x-p*M+m*T)*H,e[3]=(d*M-f*x-u*T)*H,e[4]=(l*E-a*P-c*R)*H,e[5]=(t*P-s*E+r*R)*H,e[6]=(p*y-g*x-m*S)*H,e[7]=(h*x-d*y+u*S)*H,e[8]=(a*N-o*E+c*b)*H,e[9]=(n*E-t*N-r*b)*H,e[10]=(g*M-_*y+m*v)*H,e[11]=(f*y-h*M-u*v)*H,e[12]=(o*R-a*I-l*b)*H,e[13]=(t*I-n*R+s*b)*H,e[14]=(_*S-g*T-p*v)*H,e[15]=(h*T-f*S+d*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,_=a*h,p=a*f,m=o*f,v=l*c,S=l*h,y=l*f,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+S)*x,s[9]=(p-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),l=Qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,f=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_r)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===pi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===_r)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dl.prototype.isMatrix4=!0;var Et=dl,Qs=new F,Mi=new Et,wf=new F(0,0,0),Af=new F(1,1,1),hs=new F,ja=new F,ii=new F,su=new Et,ru=new ai,gi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,au=new F,er=new ai,qi=new Et,Qa=new F,Yr=new F,Cf=new F,Rf=new ai,ou=new F(1,0,0),lu=new F(0,1,0),cu=new F(0,0,1),hu={type:"added"},If={type:"removed"},tr={type:"childadded",child:null},Sc={type:"childremoved",child:null},bc=!0,Tc=!0,Ht=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new gi,n=new ai,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new mt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Yr,Qa,this.up):qi.lookAt(Qa,Yr,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(qi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),tr.child=e,this.dispatchEvent(tr),tr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(If),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=e}};Ht.DEFAULT_UP=new F(0,1,0);var tt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pf={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Is={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Mf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return wt.workingToColorSpace(Un.copy(this),e),Math.round(St(Un.r*255,0,255))*65536+Math.round(St(Un.g*255,0,255))*256+Math.round(St(Un.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Cn){wt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Is),Si.s===0&&(Si.h=Is.h),Is.s===0&&(Is.h=Si.h);let n=xc(Si.h,Is.h,t),s=xc(Si.s,Is.s,t),r=xc(Si.l,Is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Be;Be.NAMES=_d;var Oi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new F,Yi=new F,Ac=new F,Zi=new F,nr=new F,ir=new F,uu=new F,Ec=new F,Cc=new F,Rc=new F,Ic=new Nt,Pc=new Nt,Lc=new Nt,Sr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),Yi.subVectors(n,t),Ac.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(Yi),l=bi.dot(Ac),c=Yi.dot(Yi),h=Yi.dot(Ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),Yi.subVectors(e,t),bi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),bi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Ec.subVectors(e,n);let l=nr.dot(Ec),c=ir.dot(Ec);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,s);let h=nr.dot(Cc),f=ir.dot(Cc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(nr,a);Rc.subVectors(e,r);let u=nr.dot(Rc),g=ir.dot(Rc);if(g>=0&&u<=g)return t.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ir,o);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return uu.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(uu,o);let m=1/(p+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),to.subVectors(this.max,Zr),sr.subVectors(e.a,Zr),rr.subVectors(e.b,Zr),ar.subVectors(e.c,Zr),!Dc(Lf,sr,rr,ar,to)))return!1;us.subVectors(rr,sr),ds.subVectors(ar,rr),Ps.subVectors(sr,ar);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Ps.z,Ps.y,us.z,0,-us.x,ds.z,0,-ds.x,Ps.z,0,-Ps.x,-us.y,us.x,0,-ds.y,ds.x,0,-Ps.y,Ps.x,0];return Dc(t,sr,rr,ar,to)?(no.crossVectors(us,ds),t=[no.x,no.y,no.z],Dc(t,sr,rr,ar,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new F,new F,new F,new F,new F,new F,new F,new F],Ti=new F,eo=new xi,sr=new F,rr=new F,ar=new F,us=new F,ds=new F,Ps=new F,Zr=new F,to=new F,no=new F,Ls=new F,Lf=[1,0,0,0,1,0,0,0,1];function Dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new F,io=new ue,Df=0,hn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}};var br=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nf=new xi,Jr=new F,Nc=new F,ps=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Nc)),this.expandByPoint(Jr.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uf=0,fi=new Et,Uc=new Ht,or=new F,si=new xi,$r=new xi,Pi=new F,so=new F,ro=new F,Ot=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_f(e)?Tr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,si.min),ro.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(si.min,$r.min),ro.addVectors(si.max,$r.max),si.expandByPoint(so),si.expandByPoint(ro)):(si.expandByPoint($r.min),si.expandByPoint($r.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),Pi.add(or)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,f=new F,d=new F,u=new ue,g=new ue,_=new ue,p=new F,m=new F;function v(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(h),d.sub(h),g.sub(u),_.sub(u);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(N),o[R].add(p),o[E].add(p),o[I].add(p),l[R].add(m),l[E].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],N=I.start,P=I.count;for(let O=N,H=Math.min(e.count,N+P);O<H;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new F,T=new F,M=new F,x=new F;function b(R){M.fromBufferAttribute(s,R),x.copy(M);let E=o[R];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,E);let N=T.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new hn(d,h,f)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=du(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=du(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function du(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=As()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new F,wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.data.array)}},Fc=new F,Ff=new F,Of=new mt,ri=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Of.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bf=0,Bi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=As(),this.name="",this.type="Material",this.blending=bs,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=Vs,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ar=class extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,Kr=new F,cr=new F,hr=new F,ur=new ue,jr=new ue,vd=new Et,ao=new F,Qr=new F,oo=new F,fu=new ue,Oc=new ue,pu=new ue,fa=class extends Ht{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new da(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new wr(n,3,0,!1)),lr.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lo(ao.set(-.5,-.5,0),hr,a,cr,s,r),lo(Qr.set(.5,-.5,0),hr,a,cr,s,r),lo(oo.set(.5,.5,0),hr,a,cr,s,r),fu.set(0,0),Oc.set(1,0),pu.set(1,1);let o=e.ray.intersectTriangle(ao,Qr,oo,!1,Kr);if(o===null&&(lo(Qr.set(-.5,.5,0),hr,a,cr,s,r),Oc.set(0,1),o=e.ray.intersectTriangle(ao,oo,Qr,!1,Kr),o===null))return;let l=e.ray.origin.distanceTo(Kr);l<e.near||l>e.far||t.push({distance:l,point:Kr.clone(),uv:Sr.getInterpolation(Kr,ao,Qr,oo,fu,Oc,pu,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function lo(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jr.x=r*ur.x-s*ur.y,jr.y=s*ur.x+r*ur.y):jr.copy(ur),i.copy(e),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(vd)}var $i=new F,Bc=new F,co=new F,ho=new F,Wo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),ho.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(co),o=ho.dot(this.direction),l=-ho.dot(co),c=ho.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(co,d),u}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,R,E,I,N,P,O,H,K,V,q;if(y>=T&&y>=M?(R=l,N=f,H=g,q=m,l>=0?(x=c,b=h,E=d,I=u,P=_,O=p,K=v,V=S):(x=h,b=c,E=u,I=d,P=p,O=_,K=S,V=v)):T>=M?(R=c,N=d,H=_,q=v,c>=0?(x=h,b=l,E=u,I=f,P=p,O=g,K=S,V=m):(x=l,b=h,E=f,I=u,P=g,O=p,K=m,V=S)):(R=h,N=u,H=p,q=S,h>=0?(x=l,b=c,E=f,I=d,P=g,O=_,K=m,V=v):(x=c,b=l,E=d,I=f,P=_,O=g,K=v,V=m)),R===0)return null;let B=x/R,X=b/R,$=1/R,oe=E-B*N,j=I-X*N,U=P-B*H,se=O-X*H,ge=K-B*q,Me=V-X*q,le=ge*se-Me*U,Fe=oe*Me-j*ge,nt=U*j-se*oe;if(s){if(le<0||Fe<0||nt<0)return null}else if((le<0||Fe<0||nt<0)&&(le>0||Fe>0||nt>0))return null;let We=le+Fe+nt;if(We===0)return null;let ut=$*(le*N+Fe*H+nt*q);return(We>0?ut<0:ut>0)?null:this.at(ut/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new Et,Ds=new Wo,uo=new ps,gu=new F,fo=new F,po=new F,mo=new F,xu=new F,_u=new F,vu=new F,go=new ue,xo=new ue,_o=new ue,zc=new Nt,vo=new Nt,yu=new F,yo=new F,me=class extends Ht{constructor(e=new Ot,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){vo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(zc.fromBufferAttribute(a[c],t),o?vo.addScaledVector(zc,f):vo.addScaledVector(zc.sub(n),f))}n.add(vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(uo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(uo,gu)===null||Ds.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Mo(this,m,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=Mo(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=y,x=y+1,b=y+2;s=Mo(this,m,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let v=p,S=p+1,y=p+2;s=Mo(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function zf(i,e,t,n,s,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ss,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function Mo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fo),i.getVertexAttribute("position",l,po),i.getVertexAttribute("position",c,mo);let h=zf(i,e,t,n,fo,po,mo,yu);if(h){let f=new F;Sr.getBarycoord(yu,fo,po,mo,f),s&&(i.getVertexAttribute("uv",o,go),i.getVertexAttribute("uv",l,xo),i.getVertexAttribute("uv",c,_o),h.uv=new ue().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(_o,f.z)),r&&(i.getVertexAttribute("uv1",o,go),i.getVertexAttribute("uv1",l,xo),i.getVertexAttribute("uv1",c,_o),h.uv1=new ue().addScaledVector(go,f.x).addScaledVector(xo,f.y).addScaledVector(_o,f.z)),a&&(i.getVertexAttribute("normal",o,xu),i.getVertexAttribute("normal",l,_u),i.getVertexAttribute("normal",c,vu),h.normal=new F().addScaledVector(xu,f.x).addScaledVector(_u,f.y).addScaledVector(vu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Sr.getNormal(fo,po,mo,d.normal),h.face=d,h.barycoord=f}return h}var pa=class extends qn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Et,Mu=new Et,So=[],Su=new xi,Gf=new Et,ea=new me,ta=new ps,on=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Su.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),ta.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Mu.multiplyMatrices(n,dr),ea.matrixWorld=Mu,ea.raycast(e,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,vl,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new ps,kf=new ue(.5,.5),bo=new F,ms=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-g,T-v).normalize(),s[1].setComponents(c+a,u+h,m+g,T+v).normalize(),s[2].setComponents(c+o,u+f,m+_,T+S).normalize(),s[3].setComponents(c-o,u-f,m-_,T-S).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,u-d,m-p,T-y).normalize();else if(s[4].setComponents(c-l,u-d,m-p,T-y).normalize(),t===pi)s[5].setComponents(c+l,u+d,m+p,T+y).normalize();else if(t===_r)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=kf.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Et,Xo=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends qn{constructor(e=[],t=ts,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends qn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends qn{constructor(e,t,n=Ei,s,r,a,o=sn,l=sn,c,h=Ui,f=1){if(h!==Ui&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends Qi{constructor(e,t=Ei,n=ts,s,r,a=sn,o=sn,l,c=Ui){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function g(_,p,m,v,S,y,T,M,x,b,R){let E=y/x,I=T/b,N=y/2,P=T/2,O=M/2,H=x+1,K=b+1,V=0,q=0,B=new F;for(let X=0;X<K;X++){let $=X*I-P;for(let oe=0;oe<H;oe++){let j=oe*E-N;B[_]=j*v,B[p]=$*S,B[m]=O,c.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[m]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(oe/x),f.push(1-X/b),V+=1}}for(let X=0;X<b;X++)for(let $=0;$<x;$++){let oe=d+$+H*X,j=d+$+H*(X+1),U=d+($+1)+H*(X+1),se=d+($+1)+H*X;l.push(oe,j,se),l.push(j,U,se),q+=6}o.addGroup(u,q,R),u+=q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gs=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,d=t,u=2*f+d,g=n*2+r,_=s+1,p=new F,m=new F;for(let v=0;v<=g;v++){let S=0,y=0,T=0,M=0;if(v<=n){let R=v/n,E=R*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),M=-e*Math.cos(E),S=R*f}else if(v<=n+r){let R=(v-n)/r;y=-h+R*t,T=e,M=0,S=f+R*d}else{let R=(v-n-r)/n,E=R*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),M=e*Math.sin(E),S=f+d+R*f}let x=Math.max(0,Math.min(1,S/u)),b=0;v===0?b=-.5/s:v===g&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,N=Math.sin(I),P=Math.cos(I);m.x=-T*P,m.y=y,m.z=T*N,o.push(m.x,m.y,m.z),p.set(-T*P,M,T*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+b,x)}if(v>0){let R=(v-1)*_;for(let E=0;E<s;E++){let I=R+E,N=R+E+1,P=v*_+E,O=v*_+E+1;a.push(I,N,P),a.push(N,O,P)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ai=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(u,2));function v(){let y=new F,T=new F,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,O=P*l+o,H=Math.sin(O),K=Math.cos(O);T.x=I*H,T.y=-E*n+p,T.z=I*K,f.push(T.x,T.y,T.z),y.set(H,x,K).normalize(),d.push(y.x,y.y,y.z),u.push(P,1-E),R.push(g++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=_[R][b],I=_[R+1][b],N=_[R+1][b+1],P=_[R][b+1];(e>0||R!==0)&&(h.push(E,I,P),M+=3),(t>0||R!==r-1)&&(h.push(I,N,P),M+=3)}c.addGroup(m,M,0),m+=M}function S(y){let T=g,M=new ue,x=new F,b=0,R=y===!0?e:t,E=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let O=N/s*l+o,H=Math.cos(O),K=Math.sin(O);x.x=R*K,x.y=p*E,x.z=R*H,f.push(x.x,x.y,x.z),d.push(0,E,0),M.x=H*.5+.5,M.y=K*.5*E+.5,u.push(M.x,M.y),g++}for(let N=0;N<s;N++){let P=T+N,O=I+N;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends Fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qo=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new F,y=new F,T=new F;for(let M=0;M<t.length;M+=3)u(t[M+0],S),u(t[M+1],y),u(t[M+2],T),l(S,y,T,v)}function l(v,S,y,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let R=v.clone().lerp(y,b/M),E=S.clone().lerp(y,b/M),I=M-b;for(let N=0;N<=I;N++)N===0&&b===M?x[b][N]=R:x[b][N]=R.clone().lerp(E,N/I)}for(let b=0;b<M;b++)for(let R=0;R<2*(M-b)-1;R++){let E=Math.floor(R/2);R%2===0?(d(x[b][E+1]),d(x[b+1][E]),d(x[b][E])):(d(x[b][E+1]),d(x[b+1][E+1]),d(x[b+1][E]))}}function c(v){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],T=a[v+4],M=Math.max(S,y,T),x=Math.min(S,y,T);M>.9&&x<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let v=new F,S=new F,y=new F,T=new F,M=new ue,x=new ue,b=new ue;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(v).add(S).add(y).divideScalar(3);let I=p(T);_(M,E+0,v,I),_(x,E+2,S,I),_(b,E+4,y,I)}}function _(v,S,y,T){T<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Et;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(St(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(St(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends Cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Tu=new F,wu=new F,Gc=new wh,kc=new wh,Vc=new wh,Fs=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Gc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,p),kc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,p),Vc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Vc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Gc.calc(l),kc.calc(l),Vc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Vf(i,e){let t=1-i;return t*t*e}function Hf(i,e){return 2*(1-i)*i*e}function Wf(i,e){return i*i*e}function ia(i,e,t,n){return Vf(i,e)+Hf(i,t)+Wf(i,n)}function Xf(i,e){let t=1-i;return t*t*t*e}function qf(i,e){let t=1-i;return 3*t*t*i*e}function Yf(i,e){return 3*(1-i)*i*i*e}function Zf(i,e){return i*i*i*e}function sa(i,e,t,n,s){return Xf(i,e)+qf(i,t)+Yf(i,n)+Zf(i,s)}var _a=class extends oi{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends oi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y),sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends oi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends oi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends oi{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends oi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y),ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Au(o,l.x,c.x,h.x,f.x),Au(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Fs,CubicBezierCurve:_a,CubicBezierCurve3:Zo,EllipseCurve:Cr,LineCurve:va,LineCurve3:Jo,QuadraticBezierCurve:ya,QuadraticBezierCurve3:$o,SplineCurve:Ma}),Ko=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Os=class extends Ko{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new _a(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends Os{constructor(e){super(e),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Os().fromJSON(s))}return this}};function Jf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ep(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Sa(r,a,t,o,l,c,0),a}function yd(i,e,t,n,s){let r;if(s===up(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(Ta(r),r=r.next),r}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||nn(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&rp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kf(i,n,s,r):$f(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jf(Bs(i),e),Sa(i,e,t,n,s,r,2)):a===2&&Qf(i,e,t,n,s,r):Sa(Bs(i),e,t,n,s,r,1);break}}}function $f(i){let e=i.prev,t=i,n=i.next;if(nn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&na(s,o,r,l,a,c,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),_=Math.max(o,l,c),p=Math.max(h,f,d),m=Jc(u,g,e,t,n),v=Jc(_,p,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&na(o,h,l,f,c,d,S.x,S.y)&&nn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&na(o,h,l,f,c,d,y.x,y.y)&&nn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&na(o,h,l,f,c,d,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&na(o,h,l,f,c,d,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&Sd(n,t,t.next,s)&&ba(n,s)&&ba(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return Bs(t)}function Qf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lp(a,o)){let l=bd(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ep(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=yd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(op(c))}s.sort(tp);for(let r=0;r<s.length;r++)t=np(s[r],t);return t}function tp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function np(i,e){let t=ip(i,e);if(!t)return e;let n=bd(t,i);return Bs(n,n.next),Bs(t,t.next)}function ip(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Md(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ba(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&sp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function sp(i,e){return nn(i.prev,i,e.prev)<0&&nn(e.next,i,i.next)<0}function rp(i,e,t,n){let s=i;do s.z===0&&(s.z=Jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ap(s)}function ap(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function op(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Md(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Md(i,e,t,n,s,r,a,o)}function lp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cp(i,e)&&(ba(i,e)&&ba(e,i)&&hp(i,e)&&(nn(i.prev,i,e.prev)||nn(i,e.prev,e))||Rr(i,e)&&nn(i.prev,i,i.next)>0&&nn(e.prev,e,e.next)>0)}function nn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function Sd(i,e,t,n){let s=wo(nn(i,e,t)),r=wo(nn(i,e,n)),a=wo(nn(t,n,i)),o=wo(nn(t,n,e));return!!(s!==r&&a!==o||s===0&&To(i,t,e)||r===0&&To(i,n,e)||a===0&&To(t,i,n)||o===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wo(i){return i>0?1:i<0?-1:0}function cp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return nn(i.prev,i,i.next)<0?nn(i,e,i.next)>=0&&nn(i,i.prev,e)>=0:nn(i,e,i.prev)<0||nn(i,i.next,e)<0}function hp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bd(i,e){let t=$c(i.i,i.x,i.y),n=$c(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=$c(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function up(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kc=class{static triangulate(e,t,n=2){return Jf(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Ru(n,e);let a=e.length;t.forEach(Cu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ru(n,t[l]);let o=Kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _i=class i extends Ot{constructor(e=new Yn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:dp,S,y=!1,T,M,x,b;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,ce),M=new F,x=new F,b=new F}d||(p=0,u=0,g=0,_=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!Ni.isClockWise(E)&&(E=E.reverse());for(let ce=0,Te=I.length;ce<Te;ce++){let ve=I[ce];Ni.isClockWise(ve)&&(I[ce]=ve.reverse())}function P(ce){let ve=10000000000000001e-36,Xe=ce[0];for(let Ne=1;Ne<=ce.length;Ne++){let it=Ne%ce.length,Je=ce[it],dt=Je.x-Xe.x,ft=Je.y-Xe.y,vt=dt*dt+ft*ft,z=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Xe.x),Math.abs(Xe.y)),Xt=ve*z*z;if(vt<=Xt){ce.splice(it,1),Ne--;continue}Xe=Je}}P(E),I.forEach(P);let O=I.length,H=E;for(let ce=0;ce<O;ce++){let Te=I[ce];E=E.concat(Te)}function K(ce,Te,ve){return Te||rt("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Te,ve)}let V=E.length;function q(ce,Te,ve){let Xe,Ne,it,Je=ce.x-Te.x,dt=ce.y-Te.y,ft=ve.x-ce.x,vt=ve.y-ce.y,z=Je*Je+dt*dt,Xt=Je*vt-dt*ft;if(Math.abs(Xt)>Number.EPSILON){let yt=Math.sqrt(z),Rt=Math.sqrt(ft*ft+vt*vt),Se=Te.x-dt/yt,qt=Te.y+Je/yt,Qe=ve.x-vt/Rt,at=ve.y+ft/Rt,C=((Qe-Se)*vt-(at-qt)*ft)/(Je*vt-dt*ft);Xe=Se+Je*C-ce.x,Ne=qt+dt*C-ce.y;let w=Xe*Xe+Ne*Ne;if(w<=2)return new ue(Xe,Ne);it=Math.sqrt(w/2)}else{let yt=!1;Je>Number.EPSILON?ft>Number.EPSILON&&(yt=!0):Je<-Number.EPSILON?ft<-Number.EPSILON&&(yt=!0):Math.sign(dt)===Math.sign(vt)&&(yt=!0),yt?(Xe=-dt,Ne=Je,it=Math.sqrt(z)):(Xe=Je,Ne=dt,it=Math.sqrt(z/2))}return new ue(Xe/it,Ne/it)}let B=[];for(let ce=0,Te=H.length,ve=Te-1,Xe=ce+1;ce<Te;ce++,ve++,Xe++)ve===Te&&(ve=0),Xe===Te&&(Xe=0),B[ce]=q(H[ce],H[ve],H[Xe]);let X=[],$,oe=B.concat();for(let ce=0,Te=O;ce<Te;ce++){let ve=I[ce];$=[];for(let Xe=0,Ne=ve.length,it=Ne-1,Je=Xe+1;Xe<Ne;Xe++,it++,Je++)it===Ne&&(it=0),Je===Ne&&(Je=0),$[Xe]=q(ve[Xe],ve[it],ve[Je]);X.push($),oe=oe.concat($)}let j;if(p===0)j=Ni.triangulateShape(H,I);else{let ce=[],Te=[];for(let ve=0;ve<p;ve++){let Xe=ve/p,Ne=u*Math.cos(Xe*Math.PI/2),it=g*Math.sin(Xe*Math.PI/2)+_;for(let Je=0,dt=H.length;Je<dt;Je++){let ft=K(H[Je],B[Je],it);Fe(ft.x,ft.y,-Ne),Xe===0&&ce.push(ft)}for(let Je=0,dt=O;Je<dt;Je++){let ft=I[Je];$=X[Je];let vt=[];for(let z=0,Xt=ft.length;z<Xt;z++){let yt=K(ft[z],$[z],it);Fe(yt.x,yt.y,-Ne),Xe===0&&vt.push(yt)}Xe===0&&Te.push(vt)}}j=Ni.triangulateShape(ce,Te)}let U=j.length,se=g+_;for(let ce=0;ce<V;ce++){let Te=d?K(E[ce],oe[ce],se):E[ce];y?(x.copy(T.normals[0]).multiplyScalar(Te.x),M.copy(T.binormals[0]).multiplyScalar(Te.y),b.copy(S[0]).add(x).add(M),Fe(b.x,b.y,b.z)):Fe(Te.x,Te.y,0)}for(let ce=1;ce<=h;ce++)for(let Te=0;Te<V;Te++){let ve=d?K(E[Te],oe[Te],se):E[Te];y?(x.copy(T.normals[ce]).multiplyScalar(ve.x),M.copy(T.binormals[ce]).multiplyScalar(ve.y),b.copy(S[ce]).add(x).add(M),Fe(b.x,b.y,b.z)):Fe(ve.x,ve.y,f/h*ce)}for(let ce=p-1;ce>=0;ce--){let Te=ce/p,ve=u*Math.cos(Te*Math.PI/2),Xe=g*Math.sin(Te*Math.PI/2)+_;for(let Ne=0,it=H.length;Ne<it;Ne++){let Je=K(H[Ne],B[Ne],Xe);Fe(Je.x,Je.y,f+ve)}for(let Ne=0,it=I.length;Ne<it;Ne++){let Je=I[Ne];$=X[Ne];for(let dt=0,ft=Je.length;dt<ft;dt++){let vt=K(Je[dt],$[dt],Xe);y?Fe(vt.x,vt.y+S[h-1].y,S[h-1].x+ve):Fe(vt.x,vt.y,f+ve)}}}ge(),Me();function ge(){let ce=s.length/3;if(d){let Te=0,ve=V*Te;for(let Xe=0;Xe<U;Xe++){let Ne=j[Xe];nt(Ne[2]+ve,Ne[1]+ve,Ne[0]+ve)}Te=h+p*2,ve=V*Te;for(let Xe=0;Xe<U;Xe++){let Ne=j[Xe];nt(Ne[0]+ve,Ne[1]+ve,Ne[2]+ve)}}else{for(let Te=0;Te<U;Te++){let ve=j[Te];nt(ve[2],ve[1],ve[0])}for(let Te=0;Te<U;Te++){let ve=j[Te];nt(ve[0]+V*h,ve[1]+V*h,ve[2]+V*h)}}n.addGroup(ce,s.length/3-ce,0)}function Me(){let ce=s.length/3,Te=0;le(H,Te),Te+=H.length;for(let ve=0,Xe=I.length;ve<Xe;ve++){let Ne=I[ve];le(Ne,Te),Te+=Ne.length}n.addGroup(ce,s.length/3-ce,1)}function le(ce,Te){let ve=ce.length;for(;--ve>=0;){let Xe=ve,Ne=ve-1;Ne<0&&(Ne=ce.length-1);for(let it=0,Je=h+p*2;it<Je;it++){let dt=V*it,ft=V*(it+1),vt=Te+Xe+dt,z=Te+Ne+dt,Xt=Te+Ne+ft,yt=Te+Xe+ft;We(vt,z,Xt,yt)}}}function Fe(ce,Te,ve){l.push(ce),l.push(Te),l.push(ve)}function nt(ce,Te,ve){ut(ce),ut(Te),ut(ve);let Xe=s.length/3,Ne=v.generateTopUV(n,s,Xe-3,Xe-2,Xe-1);ht(Ne[0]),ht(Ne[1]),ht(Ne[2])}function We(ce,Te,ve,Xe){ut(ce),ut(Te),ut(Xe),ut(Te),ut(ve),ut(Xe);let Ne=s.length/3,it=v.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);ht(it[0]),ht(it[1]),ht(it[3]),ht(it[1]),ht(it[2]),ht(it[3])}function ut(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function ht(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,e.options)}},dp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-f),new ue(d,1-g),new ue(_,1-m)]:[new ue(o,1-l),new ue(h,1-f),new ue(u,1-g),new ue(p,1-m)]}};function fp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xs=class i extends qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zs=class i extends Ot{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new F,d=new ue,u=new F,g=new F,_=new F,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=t;v++){let S=n+v*h*s,y=Math.sin(S),T=Math.cos(S);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*T,a.push(f.x,f.y,f.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let x=l[3*M+0]*y,b=l[3*M+1],R=l[3*M+0]*T;c.push(x,b,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,T=y,M=y+e.length,x=y+e.length+1,b=y+1;r.push(T,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;u.push(S,y,M),u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wa=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new F,g=new ue;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let v=m+p,S=v,y=v+n+1,T=v+n+2,M=v+1;o.push(S,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Aa=class i extends Ot{constructor(e=new Yn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;Ni.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Ni.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=Ni.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],S=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function pp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var $t=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,E=s+R*r;f.x=-M*Math.cos(E),f.y=T,f.z=M*Math.sin(E),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],y=h[m][v],T=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&u.push(S,y,M),(m!==n-1||l<Math.PI)&&u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new F,u=new F,g=new F;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Iu(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var tc={clone:Ws,merge:On},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},li=class extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vi=class extends Bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qo=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=e,o=2*t-n;break;case Yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,l=2*n-t;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-u)*p+(1.5+u)*_+.5*g,y=u*p-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+S*a[l+T]+y*a[f+T];return r}},nl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},il=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends _s{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=u*d+g*2,v=f[m],S=f[m+1],y=e*d+g*2,T=h[y],M=h[y+1],x=vp(n,t,v,T,s);r[g]=Td(x,_,S,M,p)}return r}};function Td(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _p(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Td(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_p(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Go;var vs=class extends ci{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ra;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var al=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ci{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ra;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hc=new Et,Du=new F,Nu=new F,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new F,Co=new ai,Li=new F,Ia=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Co,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Co,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,Co,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Co,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new F,Uu=new ue,Fu=new ue,Rn=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Ra{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ca*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qc=class extends Ra{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pr=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var pr=-90,mr=1,Lr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Rn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ul=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",yp=new RegExp("["+Eh+"]","g"),Ch="[^"+Eh+"]",Mp="[^"+Eh.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",Ch),bp=/(WCOD+)?/.source.replace("WCOD",Mp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Ap=new RegExp("^"+Sp+bp+Tp+wp+"$"),Ep=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],eh=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(e){let t=Ap.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ep.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(t.objectIndex)||Ro.includes(s)||Ro.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=eh;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var Nh=class Nh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var th=Nh;function Rh(i,e,t,n){let s=Cp(n);switch(t){case _h:return i*e;case vl:return i*e/s.components*s.byteLength;case yl:return i*e/s.components*s.byteLength;case ws:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case Ci:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(i,16)*Math.max(e,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Cl:case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rl:case ka:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cp(i){switch(i){case Kn:case ph:return{byteLength:1,components:1};case Nr:case mh:case Sn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Ei:case gl:case Zn:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Np(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let _=d[u],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,d[u]=p)}d.length=u+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Am=`#ifdef USE_ANISOTROPY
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Lm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:zp,alphatest_pars_fragment:Gp,aomap_fragment:kp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Am,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Tm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Cm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Im,lights_physical_fragment:Pm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Gm,map_fragment:km,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:$m,morphtarget_vertex:Km,normal_fragment_begin:jm,normal_fragment_maps:Qm,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:x0,shadowmap_vertex:_0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:T0,specularmap_pars_fragment:w0,tonemapping_fragment:A0,tonemapping_pars_fragment:E0,transmission_fragment:C0,transmission_pars_fragment:R0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:G0,depth_frag:k0,distance_vert:V0,distance_frag:H0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:$0,meshlambert_frag:K0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},Xs=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:es});r.uniforms.tEquirect.value=t;let a=new me(s,r),o=t.minFilter;return t.minFilter===ns&&(t.minFilter=Xn),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new me(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,e,t){return new Xs(i,{minFilter:ns,generateMipmaps:e,type:Sn,colorSpace:Us,depthBuffer:t})}function Or(i,e,t){return new In({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Ln,blending:es,depthTest:!1,depthWrite:!1})}function Ad(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,Cd=256,mg=512,Oh=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ql(6/r),16),pg),o=Math.min(2*a,Cd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=Xn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===Ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ql(s),Cd),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gg(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Vi={basic:{uniforms:On([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:On([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:On([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:On([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:On([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Be(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:On([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:On([Ge.points,Ge.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:On([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:On([Ge.common,Ge.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:On([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:On([Ge.sprite,Ge.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:On([Ge.common,Ge.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:On([Ge.lights,Ge.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Vi.physical={uniforms:On([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var nc={r:0,b:0,g:0},xg=new Et,Zd=new mt;Zd.set(-1,0,0,0,1,0,0,0,1);function _g(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,g=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ts||x===Ts||x===Ua||x===Fa)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(T):M=e.get(M)}return M}function p(T){let M=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Oh(i)),x.renderTarget=g.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new me(new yn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ws(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=wt.getTransfer(x.colorSpace)!==Dt,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new Gt(2,2),new In({name:"BackgroundMaterial",uniforms:Ws(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=wt.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(nc,Ah(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:v,dispose:y}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,P,O,H){let K=!1,V=f(I,O,P,N);r!==V&&(r=V,c(r.object)),K=u(I,O,P,H),K&&g(I,O,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(I,N,P,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,N,P,O){let H=O.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let V=I.isInstancedMesh===!0?I.id:0,q=K[V];q===void 0&&(q={},K[V]=q);let B=q[P.id];B===void 0&&(B={},q[P.id]=B);let X=B[H];return X===void 0&&(X=d(l()),B[H]=X),X}function d(I){let N=[],P=[],O=[];for(let H=0;H<t;H++)N[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:O,object:I,attributes:{},index:null}}function u(I,N,P,O){let H=r.attributes,K=N.attributes,V=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let $=H[B],oe=K[B];if(oe===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(I,N,P,O){let H={},K=N.attributes,V=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let $=K[B];$===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),H[B]=oe,V++}r.attributes=H,r.attributesNum=V,r.index=O}function _(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function p(I){m(I,0)}function m(I,N){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,O=N.length;P<O;P++)N[P]!==I[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function S(I,N,P,O,H,K,V){V===!0?i.vertexAttribIPointer(I,N,P,H,K):i.vertexAttribPointer(I,N,P,O,H,K)}function y(I,N,P,O){_();let H=O.attributes,K=P.getAttributes(),V=N.defaultAttributeValues;for(let q in K){let B=K[q];if(B.location>=0){let X=H[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let $=X.normalized,oe=X.itemSize,j=e.get(X);if(j===void 0)continue;let U=j.buffer,se=j.type,ge=j.bytesPerElement,Me=se===i.INT||se===i.UNSIGNED_INT||X.gpuType===gl;if(X.isInterleavedBufferAttribute){let le=X.data,Fe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=X.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let We=0;We<B.locationSize;We++)m(B.location+We,le.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<B.locationSize;We++)p(B.location+We);i.bindBuffer(i.ARRAY_BUFFER,U);for(let We=0;We<B.locationSize;We++)S(B.location+We,oe/B.locationSize,se,$,Fe*ge,(nt+oe/B.locationSize*We)*ge,Me)}else{if(X.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)m(B.location+le,X.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let le=0;le<B.locationSize;le++)p(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,U);for(let le=0;le<B.locationSize;le++)S(B.location+le,oe/B.locationSize,se,$,oe*ge,oe/B.locationSize*le*ge,Me)}}else if(V!==void 0){let $=V[q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(B.location,$);break;case 3:i.vertexAttrib3fv(B.location,$);break;case 4:i.vertexAttrib4fv(B.location,$);break;default:i.vertexAttrib1fv(B.location,$)}}}}v()}function T(){R();for(let I in n){let N=n[I];for(let P in N){let O=N[P];for(let H in O){let K=O[H];for(let V in K)h(K[V].object),delete K[V];delete O[H]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let O=N[P];for(let H in O){let K=O[H];for(let V in K)h(K[V].object),delete K[V];delete O[H]}}delete n[I.id]}function x(I){for(let N in n){let P=n[N];for(let O in P){let H=P[O];if(H[I.id]===void 0)continue;let K=H[I.id];for(let V in K)h(K[V].object),delete K[V];delete H[I.id]}}}function b(I){for(let N in n){let P=n[N],O=I.isInstancedMesh===!0?I.id:0,H=P[O];if(H!==void 0){for(let K in H){let V=H[K];for(let q in V)h(V[q].object),delete V[q];delete H[K]}delete P[O],Object.keys(P).length===0&&delete n[N]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function yg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kn&&x!==Zn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=h(g,d,S,u);for(let T=0;T!==S;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=u+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=u;S!==_;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Rd=256,bg=3,Tg=20,Jd=256,$d=16,wg=3,Ag=new F,Eg=new Be,Fr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Eg));let p=new Lr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rd,Ql(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Ts?this._setSize(e.image.length===0?Rd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cg(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Cg(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Rg(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function Ig(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ua||u===Fa)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Xs(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Ua||u===Fa,_=u===ts||u===Ts;if(g||_){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Fr(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Fr(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Ua?d.mapping=ts:u===Fa&&(d.mapping=Ts),d}function l(d){let u=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,S=p.count>=65535?Tr:br,y=new S(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,R=0;b<v;b+=3){let E=x[b+0],I=x[b+1],N=x[b+2];T[R++]=E,T[R++]=I,T[R++]=I,T[R++]=N,T[R++]=N,T[R++]=E}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,E=x+1,I=x+2;T[b++]=R,T[b++]=E,T[b++]=E,T[b++]=I,T[b++]=I,T[b++]=R}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Ng(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*f),x=new ha(M,y,T,f);x.type=Zn,x.needsUpdate=!0;let b=S*4;for(let E=0;E<f;E++){let I=p[E],N=m[E],P=v[E],O=y*T*4*E;for(let H=0;H<I.count;H++){let K=H*b;u===!0&&(s.fromBufferAttribute(I,H),M[O+K+0]=s.x,M[O+K+1]=s.y,M[O+K+2]=s.z,M[O+K+3]=0),g===!0&&(s.fromBufferAttribute(N,H),M[O+K+4]=s.x,M[O+K+5]=s.y,M[O+K+6]=s.z,M[O+K+7]=0),_===!0&&(s.fromBufferAttribute(P,H),M[O+K+8]=s.x,M[O+K+9]=s.y,M[O+K+10]=s.z,M[O+K+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ue(y,T)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Og(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bg={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function zg(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,f),u=new Pr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,S=[],y=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new un(x,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Qi(x,b),r===!0&&(c.format=Gi,c.type=Hs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(x,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===zi&&S.length===0)return!1;if(v=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=zi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let R=a,E=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(M,E,R,b),N.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,f.defines={},wt.getTransfer(g)===Dt&&(f.defines.SRGB_TRANSFER="");let I=Bg[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(d,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Kd=new qn,jd=new Qi(1,1),Qd=new ga(1),ef=new ha,tf=new Ho,nf=new ma,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),xn(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),xn(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),xn(t,n)}}function Yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function lc(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(jd):r=Kd,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tf,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Qd):r=nf,t.setTextureCube(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ef,s)}function rx(i){switch(i){case 5126:return Gg;case 35664:return kg;case 35665:return Vg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function _x(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(jd):a=Kd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tf,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Qd):a=nf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Tx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ef,r[a])}function wx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Tx}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(t,c===void 0?new Bh(o,i,e):new zh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Gh(o),Ud(t,f)),t=f}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ax(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ex=37297,Cx=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Od=new mt;function Ix(i){wt._getMatrix(Od,wt.workingColorSpace,i);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(e),o)}else return r}function Px(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[Na]:"Neutral",[hh]:"Custom"};function Dx(i,e){let t=Lx[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new F;function Nx(){wt.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xa(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Bx,zx)}function zx(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(Gx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[Gs]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Hx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[Ts]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[pl]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(t),f=Yx(t),d=Ux(t),u=Fx(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Xa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Xa).join(`
`),p.length>0&&(p+=`
`)):(_=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),p=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?bt.tonemapping_pars_fragment:"",t.toneMapping!==zi?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xa).join(`
`)),a=kh(a),a=zd(a,t),a=Gd(a,t),o=kh(o),o=zd(o,t),o=Gd(o,t),a=kd(a),o=kd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,S=m+p+o,y=Fd(s,s.VERTEX_SHADER,v),T=Fd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",O=I.trim(),H=N.trim(),K=P.trim(),V=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let B=Bd(s,y,"vertex"),X=Bd(s,T,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+B+`
`+X)}else O!==""?ct("WebGLProgram: Program Info Log:",O):(H===""||K==="")&&(q=!1);q&&(E.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:_},fragmentShader:{log:K,prefix:p}})}s.deleteShader(y),s.deleteShader(T),x=new Ur(s,g),b=Ox(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Ex)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var Jx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function $x(i){return i===ws||i===ka||i===Va}function Kx(i,e,t,n,s,r){let a=new ua,o=new Vh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,E,I,N){let P=E.fog,O=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,K),q=d[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&ct("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=X!==void 0?X.length:0,oe=0;O.morphAttributes.position!==void 0&&(oe=1),O.morphAttributes.normal!==void 0&&(oe=2),O.morphAttributes.color!==void 0&&(oe=3);let j,U,se,ge;if(q){let Ie=Vi[q];j=Ie.vertexShader,U=Ie.fragmentShader}else{j=x.vertexShader,U=x.fragmentShader;let Ie=o.getVertexShaderStage(x),Mt=o.getFragmentShaderStage(x);o.update(x,Ie,Mt),se=Ie.id,ge=Mt.id}let Me=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,We=!!x.map,ut=!!x.matcap,ht=!!V,ce=ht&&V.isPMREMTexture===!0,Te=!!x.aoMap,ve=!!x.lightMap,Xe=!!x.bumpMap&&x.wireframe===!1,Ne=!!x.normalMap,it=!!x.displacementMap,Je=!!x.emissiveMap,dt=!!x.metalnessMap,ft=!!x.roughnessMap,vt=x.anisotropy>0,z=x.clearcoat>0,Xt=x.diffuseRoughness>0,yt=x.dispersion>0,Rt=x.retroreflectivity>0,Se=x.iridescence>0,qt=x.sheen>0,Qe=x.transmission>0,at=vt&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,fe=Xt&&!!x.diffuseRoughnessMap,re=Se&&!!x.iridescenceMap,we=Se&&!!x.iridescenceThicknessMap,Le=qt&&!!x.sheenColorMap,ie=qt&&!!x.sheenRoughnessMap,te=!!x.specularMap,Ee=!!x.specularColorMap,qe=!!x.specularIntensityMap,L=Qe&&!!x.transmissionMap,ne=Qe&&!!x.thicknessMap,de=!!x.gradientMap,be=!!x.alphaMap,De=x.alphaTest>0,Oe=!!x.alphaHash,st=!!x.extensions,xe=zi;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(xe=i.toneMapping);let pt=ce?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,_e={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:U,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:ut,envMap:ht,envMapMode:ht&&V.mapping,envMapPMREM:ce,envMapMaxLod:ce?pt.length-1:null,envMapSize:ce?pt[0].width:null,aoMap:Te,lightMap:ve,bumpMap:Xe,normalMap:Ne,displacementMap:it,emissiveMap:Je,normalMapObjectSpace:Ne&&x.normalMapType===rd,normalMapTangentSpace:Ne&&x.normalMapType===Ha,packedNormalMap:Ne&&x.normalMapType===Ha&&$x(x.normalMap.format),metalnessMap:dt,roughnessMap:ft,anisotropy:vt,anisotropyMap:at,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Xt,diffuseRoughnessMap:fe,dispersion:yt,retroreflection:Rt,iridescence:Se,iridescenceMap:re,iridescenceThicknessMap:we,sheen:qt,sheenColorMap:Le,sheenRoughnessMap:ie,specularMap:te,specularColorMap:Ee,specularIntensityMap:qe,transmission:Qe,transmissionMap:L,thicknessMap:ne,gradientMap:de,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:De,alphaHash:Oe,combine:x.combine,mapUv:We&&u(x.map.channel),aoMapUv:Te&&u(x.aoMap.channel),lightMapUv:ve&&u(x.lightMap.channel),bumpMapUv:Xe&&u(x.bumpMap.channel),normalMapUv:Ne&&u(x.normalMap.channel),displacementMapUv:it&&u(x.displacementMap.channel),emissiveMapUv:Je&&u(x.emissiveMap.channel),metalnessMapUv:dt&&u(x.metalnessMap.channel),roughnessMapUv:ft&&u(x.roughnessMap.channel),anisotropyMapUv:at&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&u(x.sheenRoughnessMap.channel),specularMapUv:te&&u(x.specularMap.channel),specularColorMapUv:Ee&&u(x.specularColorMap.channel),specularIntensityMapUv:qe&&u(x.specularIntensityMap.channel),transmissionMapUv:L&&u(x.transmissionMap.channel),thicknessMapUv:ne&&u(x.thicknessMap.channel),alphaMapUv:be&&u(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ne||vt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(We||be),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],R;if(b){let E=Vi[b];R=tc.clone(E.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Zx(i,b,x,s),c.push(R),h.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,_,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,u,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(d,u,g,_,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(d,u,g,_,p,m){let v=o(d,u,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,u){t.length>1&&t.sort(d||Qx),n.length>1&&n.sort(u||Hd),s.length>1&&s.sort(u||Hd)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wd,i.set(n,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Be};break;case"SpotLight":t={position:new F,direction:new F,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Et,a=new Et;function o(c){let h=0,f=0,d=0,u=0,g=0,_=0,p=0,m=0,v=0,S=0,y=0,T=0,M=0,x=0,b=0,R=0;c.sort(s_);for(let I=0,N=c.length;I<N;I++){let P=c[I],O=P.color,H=P.intensity,K=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ws?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*H,f+=O.g*H,d+=O.b*H;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=V;let $=B.getViewportCount();for(let oe=0;oe<$;oe++)n.sunShadowMatrix[_+oe]=B.getMatrix(oe),n.sunShadowCascade[_+oe]=B._cascadeData[oe];_+=$,g++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(H),q.distance=K,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let B=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=B.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(O).multiplyScalar(H),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(H),q.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[y]=q,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=u,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=b,n.version=i_++)}function l(c,h){let f=0,d=0,u=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Xd(i){let e=new r_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xd(i),e.set(s,[o])):r>=a.length?(o=new Xd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],h_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],qd=new Et,Wa=new F,Fh=new F;function u_(i,e,t){let n=new ms,s=new ue,r=new ue,a=new Nt,o=new Qo,l=new el,c={},h=t.maxTextureSize,f={[Ss]:Ln,[Ln]:Ss,[jt]:jt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new me(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(M,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===zu&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(es),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=M.length;O<H;O++){let K=M[O],V=K.shadow;if(V===void 0){ct("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();s.multiply(q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,V.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=B,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Dr){if(K.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:ws,type:Sn,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Qi(s.x,s.y,Zn),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn}else K.isPointLight?(V.map=new Xs(s.x),V.map.depthTexture=new ga(s.x,Ei)):(V.map=new un(s.x,s.y),V.map.depthTexture=new Qi(s.x,s.y,Ei)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===Gs?(V.map.depthTexture.compareFunction=B?Mh:yh,V.map.depthTexture.minFilter=Xn,V.map.depthTexture.magFilter=Xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=sn,V.map.depthTexture.magFilter=sn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,b);let $=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let oe=0;oe<X;oe++){let j=V.getCamera(oe);if(K.isPointLight){let U=V.camera,se=V.matrix,ge=K.distance||U.far;ge!==U.far&&(U.far=ge,U.updateProjectionMatrix()),Wa.setFromMatrixPosition(K.matrixWorld),U.position.copy(Wa),Fh.copy(U.position),Fh.add(c_[oe]),U.up.copy(h_[oe]),U.lookAt(Fh),U.updateMatrixWorld(),se.makeTranslation(-Wa.x,-Wa.y,-Wa.z),qd.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(qd,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(V.map),i.clear());let U=V.getViewport(oe);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}n=V.getFrustum(oe),y(x,b,j,K,$,this.type)}V.isPointLightShadow!==!0&&this.type===Dr&&v(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,I)};function v(M,x){let b=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new un(s.x,s.y,{format:ws,type:Sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,u,_,null)}function S(M,x,b,R){let E=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,P=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let H=O[P];H===void 0&&(H=E.clone(),O[P]=H,x.addEventListener("dispose",T)),E=H}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Dr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function y(M,x,b,R,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=e.update(M),H=M.material;if(Array.isArray(H)){let K=O.groups;for(let V=0,q=K.length;V<q;V++){let B=K[V],X=H[B.materialIndex];if(X&&X.visible){let $=S(M,X,R,I);M.onBeforeShadow(i,M,x,b,O,$,B),i.renderBufferDirect(b,null,O,$,M,B),M.onAfterShadow(i,M,x,b,O,$,B)}}}else if(H.visible){let K=S(M,H,R,I);M.onBeforeShadow(i,M,x,b,O,K,null),i.renderBufferDirect(b,null,O,K,M,null),M.onAfterShadow(i,M,x,b,O,K,null)}}let P=M.children;for(let O=0,H=P.length;O<H;O++)y(P[O],x,b,R,E,I)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let R=c[b],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function d_(i,e){function t(){let L=!1,ne=new Nt,de=null,be=new Nt(0,0,0,0);return{setMask:function(De){de!==De&&!L&&(i.colorMask(De,De,De,De),de=De)},setLocked:function(De){L=De},setClear:function(De,Oe,st,xe,pt){pt===!0&&(De*=xe,Oe*=xe,st*=xe),ne.set(De,Oe,st,xe),be.equals(ne)===!1&&(i.clearColor(De,Oe,st,xe),be.copy(ne))},reset:function(){L=!1,de=null,be.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,de=null,be=null,De=null;return{setReversed:function(Oe){if(ne!==Oe){let st=e.get("EXT_clip_control");Oe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ne=Oe;let xe=De;De=null,this.setClear(xe)}},getReversed:function(){return ne},setTest:function(Oe){Oe?le(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!L&&(i.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(ne&&(Oe=md[Oe]),be!==Oe){switch(Oe){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Oe}},setLocked:function(Oe){L=Oe},setClear:function(Oe){De!==Oe&&(De=Oe,ne&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){L=!1,de=null,be=null,De=null,ne=!1}}}function s(){let L=!1,ne=null,de=null,be=null,De=null,Oe=null,st=null,xe=null,pt=null;return{setTest:function(_e){L||(_e?le(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(_e){ne!==_e&&!L&&(i.stencilMask(_e),ne=_e)},setFunc:function(_e,Ie,Mt){(de!==_e||be!==Ie||De!==Mt)&&(i.stencilFunc(_e,Ie,Mt),de=_e,be=Ie,De=Mt)},setOp:function(_e,Ie,Mt){(Oe!==_e||st!==Ie||xe!==Mt)&&(i.stencilOp(_e,Ie,Mt),Oe=_e,st=Ie,xe=Mt)},setLocked:function(_e){L=_e},setClear:function(_e){pt!==_e&&(i.clearStencil(_e),pt=_e)},reset:function(){L=!1,ne=null,de=null,be=null,De=null,Oe=null,st=null,xe=null,pt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new Be(0,0,0),R=0,E=!1,I=null,N=null,P=null,O=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=q>=2);let X=null,$={},oe=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),U=new Nt().fromArray(oe),se=new Nt().fromArray(j);function ge(L,ne,de,be){let De=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(L,Oe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<de;st++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ne+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Oe}let Me={};Me[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(xr),Ne(!1),it(nh),le(i.CULL_FACE),ve(es);function le(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Fe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function nt(L,ne){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(i.bindFramebuffer(L,ne),d[L]=ne,!0)}function We(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function ut(L,ne){let de=g,be=!1;if(L){de=u.get(ne),de===void 0&&(de=[],u.set(ne,de));let De=L.textures;if(de.length!==De.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,st=De.length;Oe<st;Oe++)de[Oe]=i.COLOR_ATTACHMENT0+Oe;de.length=De.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function ht(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let ce={[ks]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};ce[Vu]=i.MIN,ce[Hu]=i.MAX;let Te={[Da]:i.ZERO,[fl]:i.ONE,[Wu]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(L,ne,de,be,De,Oe,st,xe,pt,_e){if(L===es){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),L!==La){if(L!==m||_e!==E){if((v!==ks||T!==ks)&&(i.blendEquation(i.FUNC_ADD),v=ks,T=ks),_e)switch(L){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",L);break}else switch(L){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",L);break}S=null,y=null,M=null,x=null,b.set(0,0,0),R=0,m=L,E=_e}return}De=De||ne,Oe=Oe||de,st=st||be,(ne!==v||De!==T)&&(i.blendEquationSeparate(ce[ne],ce[De]),v=ne,T=De),(de!==S||be!==y||Oe!==M||st!==x)&&(i.blendFuncSeparate(Te[de],Te[be],Te[Oe],Te[st]),S=de,y=be,M=Oe,x=st),(xe.equals(b)===!1||pt!==R)&&(i.blendColor(xe.r,xe.g,xe.b,pt),b.copy(xe),R=pt),m=L,E=!1}function Xe(L,ne){L.side===jt?Fe(i.CULL_FACE):le(i.CULL_FACE);let de=L.side===Ln;ne&&(de=!de),Ne(de),L.blending===bs&&L.transparent===!1?ve(es):ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;o.setTest(be),be&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function it(L){L!==Ou?(le(i.CULL_FACE),L!==N&&(L===nh?i.cullFace(i.BACK):L===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),N=L}function Je(L){L!==P&&(V&&i.lineWidth(L),P=L)}function dt(L,ne,de){L?(le(i.POLYGON_OFFSET_FILL),(O!==ne||H!==de)&&(O=ne,H=de,a.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):Fe(i.POLYGON_OFFSET_FILL)}function ft(L){L?le(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+K-1),X!==L&&(i.activeTexture(L),X=L)}function z(L,ne,de){de===void 0&&(X===null?de=i.TEXTURE0+K-1:de=X);let be=$[de];be===void 0&&(be={type:void 0,texture:void 0},$[de]=be),(be.type!==L||be.texture!==ne)&&(X!==de&&(i.activeTexture(de),X=de),i.bindTexture(L,ne||Me[L]),be.type=L,be.texture=ne)}function Xt(){let L=$[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function Se(){try{i.texSubImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function qt(){try{i.texSubImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function fe(){try{i.texImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function re(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function we(L,ne){f[L]!==ne&&(i.pixelStorei(L,ne),f[L]=ne)}function Le(L){U.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),U.copy(L))}function ie(L){se.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function te(L,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let be=de.get(L);be===void 0&&(be=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,be,be),de.set(L,be))}function Ee(L,ne,de){let De=c.get(ne).get(L);l[De]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,de),l[De]=de)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,$={},d={},l={},u=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new Be(0,0,0),R=0,E=!1,I=null,N=null,P=null,O=null,H=null,U.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Fe,bindFramebuffer:nt,getBoundFramebuffer:We,drawBuffers:ut,useProgram:ht,setBlending:ve,setMaterial:Xe,setFlipSided:Ne,setCullFace:it,setLineWidth:Je,setPolygonOffset:dt,setScissorTest:ft,activeTexture:vt,bindTexture:z,unbindTexture:Xt,compressedTexImage2D:yt,compressedTexImage3D:Rt,texImage2D:Y,texImage3D:fe,pixelStorei:we,getParameter:re,updateUBOMapping:te,uniformBlockBinding:Ee,texStorage2D:C,texStorage3D:w,texSubImage2D:Se,texSubImage3D:qt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:at,scissor:Le,viewport:ie,reset:qe}}function f_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return p?new OffscreenCanvas(C,w):oa("canvas")}function v(C,w,Y){let fe=1,re=at(C);if((re.width>Y||re.height>Y)&&(fe=Y/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let we=Math.floor(fe*re.width),Le=Math.floor(fe*re.height);d===void 0&&(d=m(we,Le));let ie=w?m(we,Le):d;return ie.width=we,ie.height=Le,ie.getContext("2d").drawImage(C,0,0,we,Le),ct("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+we+"x"+Le+")."),ie}else return"data"in C&&ct("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function S(C){return C.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,Y,fe,re,we=!1){if(C!==null){if(i[C]!==void 0)return i[C];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;fe&&(Le=e.get("EXT_texture_norm16"),Le||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.R16_EXT),Y===i.SHORT&&Le&&(ie=Le.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RG16_EXT),Y===i.SHORT&&Le&&(ie=Le.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RGB16_EXT),Y===i.SHORT&&Le&&(ie=Le.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let te=we?aa:wt.getTransfer(re);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=te===Dt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RGBA16_EXT),Y===i.SHORT&&Le&&(ie=Le.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(C,w){let Y;return C?w===null||w===Ei||w===Hs?Y=i.DEPTH24_STENCIL8:w===Zn?Y=i.DEPTH32F_STENCIL8:w===Nr&&(Y=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Hs?Y=i.DEPTH_COMPONENT24:w===Zn?Y=i.DEPTH_COMPONENT32F:w===Nr&&(Y=i.DEPTH_COMPONENT16),Y}function b(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==sn&&C.minFilter!==Xn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,g.add(w),_.register(C,w,w)}function E(C){let w=n.get(C).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function I(C){P(C.target)}function N(C){O(C.target)}function P(C){C.removeEventListener("dispose",I),E(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",N),E(C),q(C)}function H(){for(let C of g){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):P(w))}g.clear(),f.clear()}function K(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Y=C.source,fe=u.get(Y);if(fe){let re=fe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&V(C),Object.keys(fe).length===0&&u.delete(Y)}n.remove(C)}function V(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Y=C.source,fe=u.get(Y);delete fe[w.__cacheKey],a.memory.textures--}function q(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&P(Y),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let we=0;we<w.__webglFramebuffer[re].length;we++)i.deleteFramebuffer(w.__webglFramebuffer[re][we]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let fe=C.textures;for(let re=0,we=fe.length;re<we;re++){let Le=n.get(fe[re]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(fe[re])}n.remove(C)}let B=0;function X(){B=0}function $(){return B}function oe(C){B=C}function j(){let C=B;return C>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function U(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function se(C,w){let Y=n.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let fe=C.image;if(fe===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,C,w);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function ge(C,w){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ve(Y,C,w);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function Me(C,w){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ve(Y,C,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function le(C,w){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){Xe(Y,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let Fe={[ji]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},nt={[sn]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[id]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},We={[od]:i.NEVER,[Sh]:i.ALWAYS,[ld]:i.LESS,[yh]:i.LEQUAL,[cd]:i.EQUAL,[Mh]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function ut(C,w){let Y=w.magFilter,fe=w.minFilter;if(w.type===Zn&&w.format!==Ui&&w.format!==Gi&&e.has("OES_texture_float_linear")===!1&&((Y!==sn||fe!==sn&&fe!==ml)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=sn,fe=fe!==sn&&fe!==Xn&&w.mipmaps.length>0?ml:sn),i.texParameteri(C,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[fe]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,We[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==fh&&w.minFilter!==ns||w.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(C,w){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),R(w));let fe=w.source,re=u.get(fe);re===void 0&&(re={},u.set(fe,re));let we=U(w);if(we!==C.__cacheKey){re[we]===void 0&&(re[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),re[we].usedTimes++;let Le=re[C.__cacheKey];Le!==void 0&&(re[C.__cacheKey].usedTimes--,Le.usedTimes===0&&V(w)),C.__cacheKey=we,C.__webglTexture=re[we].texture}return Y}function ce(C,w,Y){return Math.floor(Math.floor(C/Y)/w)}function Te(C,w,Y,fe){let we=C.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,fe,w.data);else{we.sort((qe,L)=>qe.start-L.start);let Le=0;for(let qe=1;qe<we.length;qe++){let L=we[Le],ne=we[qe],de=L.start+L.count,be=ce(ne.start,w.width,4),De=ce(L.start,w.width,4);ne.start<=de+1&&be===De&&ce(ne.start+ne.count-1,w.width,4)===be?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++Le,we[Le]=ne)}we.length=Le+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let qe=0,L=we.length;qe<L;qe++){let ne=we[qe],de=Math.floor(ne.start/4),be=Math.ceil(ne.count/4),De=de%w.width,Oe=Math.floor(de/w.width),st=be,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,De,Oe,st,xe,Y,fe,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ve(C,w,Y){let fe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(fe=i.TEXTURE_3D);let re=ht(C,w),we=w.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+Y);let Le=n.get(we);if(we.version!==Le.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xe=wt.getPrimaries(wt.workingColorSpace),pt=w.colorSpace===is?null:wt.getPrimaries(w.colorSpace),_e=w.colorSpace===is||xe===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,s.maxTextureSize);te=Qe(w,te);let Ee=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),L=M(w.internalFormat,Ee,qe,w.normalized,w.colorSpace,w.isVideoTexture);ut(fe,w);let ne,de=w.mipmaps,be=w.isVideoTexture!==!0,De=Le.__version===void 0||re===!0,Oe=we.dataReady,st=b(w,te);if(w.isDepthTexture)L=x(w.format===Gi,w.type),De&&(be?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ee,qe,null));else if(w.isDataTexture)if(de.length>0){be&&De&&t.texStorage2D(i.TEXTURE_2D,st,L,de[0].width,de[0].height);for(let xe=0,pt=de.length;xe<pt;xe++)ne=de[xe],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ee,qe,ne.data):t.texImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,Ee,qe,ne.data);w.generateMipmaps=!1}else be?(De&&t.texStorage2D(i.TEXTURE_2D,st,L,te.width,te.height),Oe&&Te(w,te,Ee,qe)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ee,qe,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,de[0].width,de[0].height,te.depth);for(let xe=0,pt=de.length;xe<pt;xe++)if(ne=de[xe],w.format!==Ci)if(Ee!==null)if(be){if(Oe)if(w.layerUpdates.size>0){let _e=Rh(ne.width,ne.height,w.format,w.type);for(let Ie of w.layerUpdates){let Mt=ne.data.subarray(Ie*_e/ne.data.BYTES_PER_ELEMENT,(Ie+1)*_e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ie,ne.width,ne.height,1,Ee,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,te.depth,Ee,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,L,ne.width,ne.height,te.depth,0,ne.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,te.depth,Ee,qe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,L,ne.width,ne.height,te.depth,0,Ee,qe,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&De&&t.texStorage2D(i.TEXTURE_2D,st,L,de[0].width,de[0].height);for(let xe=0,pt=de.length;xe<pt;xe++)ne=de[xe],w.format!==Ci?Ee!==null?be?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ee,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,ne.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ee,qe,ne.data):t.texImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,Ee,qe,ne.data)}else if(w.isDataArrayTexture)if(be){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,te.width,te.height,te.depth),Oe)if(w.layerUpdates.size>0){let xe=Rh(te.width,te.height,w.format,w.type);for(let pt of w.layerUpdates){let _e=te.data.subarray(pt*xe/te.data.BYTES_PER_ELEMENT,(pt+1)*xe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,te.width,te.height,1,Ee,qe,_e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ee,qe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,Ee,qe,te.data);else if(w.isData3DTexture)be?(De&&t.texStorage3D(i.TEXTURE_3D,st,L,te.width,te.height,te.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ee,qe,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,Ee,qe,te.data);else if(w.isFramebufferTexture){if(De)if(be)t.texStorage2D(i.TEXTURE_2D,st,L,te.width,te.height);else{let xe=te.width,pt=te.height;for(let _e=0;_e<st;_e++)t.texImage2D(i.TEXTURE_2D,_e,L,xe,pt,0,Ee,qe,null),xe>>=1,pt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==xe){xe.appendChild(te),f.add(w),xe.onpaint=Mt=>{let kt=Mt.changedElements;for(let an of f)kt.includes(an.image)&&(an.needsUpdate=!0)},xe.requestPaint();return}let pt;try{pt=xe.getElementImageDefaultSize(te)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;xe.requestPaint();return}let _e=Math.ceil(pt.width),Ie=Math.ceil(pt.height);if(_e===0||Ie===0)return;(De||C.__width!==_e||C.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_e,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=_e,C.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:_e,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&De){let xe=at(de[0]);t.texStorage2D(i.TEXTURE_2D,st,L,xe.width,xe.height)}for(let xe=0,pt=de.length;xe<pt;xe++)ne=de[xe],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ee,qe,ne):t.texImage2D(i.TEXTURE_2D,xe,L,Ee,qe,ne);w.generateMipmaps=!1}else if(be){if(De){let xe=at(te);t.texStorage2D(i.TEXTURE_2D,st,L,xe.width,xe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,qe,te)}else t.texImage2D(i.TEXTURE_2D,0,L,Ee,qe,te);S(w)&&w.mipmapsAutoUpdate===!0&&y(fe),Le.__version=we.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Xe(C,w,Y){if(w.image.length!==6)return;let fe=ht(C,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let we=n.get(re);if(re.version!==we.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);let Le=wt.getPrimaries(wt.workingColorSpace),ie=w.colorSpace===is?null:wt.getPrimaries(w.colorSpace),te=w.colorSpace===is||Le===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,qe=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Ie=0;Ie<6;Ie++)!Ee&&!qe?L[Ie]=v(w.image[Ie],!0,s.maxCubemapSize):L[Ie]=qe?w.image[Ie].image:w.image[Ie],L[Ie]=Qe(w,L[Ie]);let ne=L[0],de=r.convert(w.format,w.colorSpace),be=r.convert(w.type),De=M(w.internalFormat,de,be,w.normalized,w.colorSpace),Oe=w.isVideoTexture!==!0,st=we.__version===void 0||fe===!0,xe=re.dataReady,pt=b(w,ne);ut(i.TEXTURE_CUBE_MAP,w);let _e;if(w.isDepthTexture){if(De=x(w.format===Gi,w.type),st)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,ne.width,ne.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ne.width,ne.height,0,de,be,null)}else if(Ee){Oe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,De,ne.width,ne.height);for(let Ie=0;Ie<6;Ie++){_e=L[Ie].mipmaps;for(let Mt=0;Mt<_e.length;Mt++){let kt=_e[Mt];w.format!==Ci?de!==null?Oe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,De,kt.width,kt.height,0,kt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,kt.width,kt.height,de,be,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,De,kt.width,kt.height,0,de,be,kt.data)}}}else{if(_e=w.mipmaps,Oe&&st){_e.length>0&&pt++;let Ie=at(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,De,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(qe){Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,L[Ie].width,L[Ie].height,de,be,L[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,L[Ie].width,L[Ie].height,0,de,be,L[Ie].data);for(let Mt=0;Mt<_e.length;Mt++){let an=_e[Mt].image[Ie].image;Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,an.width,an.height,de,be,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,De,an.width,an.height,0,de,be,an.data)}}else{Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,de,be,L[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,de,be,L[Ie]);for(let Mt=0;Mt<_e.length;Mt++){let kt=_e[Mt];Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,de,be,kt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,De,de,be,kt.image[Ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ne(C,w,Y,fe,re,we){let Le=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),te=M(Y.internalFormat,Le,ie,Y.normalized,Y.colorSpace),Ee=n.get(w),qe=n.get(Y);if(qe.__renderTarget=w,!Ee.__hasExternalTextures){let L=Math.max(1,w.width>>we),ne=Math.max(1,w.height>>we);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,we,te,L,ne,w.depth,0,Le,ie,null):t.texImage2D(re,we,te,L,ne,0,Le,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,qe.__webglTexture,0,Rt(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,qe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let fe=w.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,we=x(w.stencilBuffer,re),Le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),we,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let fe=w.textures;for(let re=0;re<fe.length;re++){let we=fe[re],Le=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),te=M(we.internalFormat,Le,ie,we.normalized,we.colorSpace);Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),te,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(C,w,Y){let fe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let we=fe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),fe?le(w.depthTexture,0):se(w.depthTexture,0);let Le=re.__webglTexture,ie=Rt(w),te=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ee=w.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ui)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,te,Le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,te,Le,0);else if(w.depthTexture.format===Gi)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,te,Le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,te,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(C){let w=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),fe){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=fe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)Je(w.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?Je(w.__webglFramebuffer[0],C,0):Je(w.__webglFramebuffer,C,0);else if(Y){w.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[fe]),w.__webglDepthbuffer[fe]===void 0)w.__webglDepthbuffer[fe]=i.createRenderbuffer(),it(w.__webglDepthbuffer[fe],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,we)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,w,Y){let fe=n.get(C);w!==void 0&&Ne(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&dt(C)}function vt(C){let w=C.texture,Y=n.get(C),fe=n.get(w);C.addEventListener("dispose",N),R(C);let re=C.textures,we=C.isWebGLCubeRenderTarget===!0,Le=re.length>1;if(Le||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=w.version,a.memory.textures++),we){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let te=0;te<w.mipmaps.length;te++)Y.__webglFramebuffer[ie][te]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ie=0,te=re.length;ie<te;ie++){let Ee=n.get(re[ie]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Se(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let te=re[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ee=r.convert(te.format,te.colorSpace),qe=r.convert(te.type),L=M(te.internalFormat,Ee,qe,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),ne=Rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ne(Y.__webglFramebuffer[ie][te],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,te);else Ne(Y.__webglFramebuffer[ie],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ie=0,te=re.length;ie<te;ie++){let Ee=re[ie],qe=n.get(Ee),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,qe.__webglTexture),ut(L,Ee),Ne(Y.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+ie,L,0),S(Ee)&&y(L)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),ut(ie,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ne(Y.__webglFramebuffer[te],C,w,i.COLOR_ATTACHMENT0,ie,te);else Ne(Y.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ie,0);S(w)?y(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&dt(C)}function z(C){let w=C.textures;for(let Y=0,fe=w.length;Y<fe;Y++){let re=w[Y];if(S(re)&&re.mipmapsAutoUpdate===!0){let we=T(C),Le=n.get(re).__webglTexture;t.bindTexture(we,Le),y(we),t.unbindTexture()}}}let Xt=[];function yt(C){if(C.samples>0){if(Se(C)===!1){let w=C.textures,Y=C.width,fe=C.height,re=i.COLOR_BUFFER_BIT,we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),ie=w.length>1;if(ie)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);let qe=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,re,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);let qe=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(C){return Math.min(s.maxSamples,C.samples)}function Se(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Qe(C,w){let Y=C.colorSpace,fe=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Us&&Y!==is&&(wt.getTransfer(Y)===Dt?(fe!==Ci||re!==Kn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),w}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=oe,this.setTexture2D=se,this.setTexture2DArray=ge,this.setTexture3D=Me,this.setTextureCube=le,this.rebindTextures=ft,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Se,this.dispose=H}function p_(i,e){function t(n,s=is){let r,a=wt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===vh)return i.RGB;if(n===Ci)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===Ga)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Tl||n===wl||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Cl||n===Rl||n===Il||n===Pl||n===ka||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Cl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Kl||n===Va||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,_=typeof XRWebGLBinding<"u",p=new Wh,m={},v=t.getContextAttributes(),S=null,y=null,T=[],M=[],x=new ue,b=null,R=null,E=new Rn;E.viewport=new Nt;let I=new Rn;I.viewport=new Nt;let N=[E,I],P=new ul,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getTargetRaySpace()},this.getControllerGrip=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getGripSpace()},this.getHand=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getHandSpace()};function K(U){let se=M.indexOf(U.inputSource);if(se===-1)return;let ge=T[se];ge!==void 0&&(ge.update(U.inputSource,U.frame,c||a),ge.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let U=0;U<T.length;U++){let se=M[U];se!==null&&(M[U]=null,T[U].disconnect(se))}O=null,H=null,p.reset();for(let U in m)delete m[U];if(e.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let U=R.camera;U.fov=R.fov,U.zoom=R.zoom,U.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Me=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=v.stencil?Gi:Ui,Me=v.stencil?Hs:Ei);let Fe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new un(d.textureWidth,d.textureHeight,{format:Ci,type:Kn,depthTexture:new Qi(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new un(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(U){for(let se=0;se<U.removed.length;se++){let ge=U.removed[se],Me=M.indexOf(ge);Me>=0&&(M[Me]=null,T[Me].disconnect(ge))}for(let se=0;se<U.added.length;se++){let ge=U.added[se],Me=M.indexOf(ge);if(Me===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=M.length){M.push(ge),Me=Fe;break}else if(M[Fe]===null){M[Fe]=ge,Me=Fe;break}if(Me===-1)break}let le=T[Me];le&&le.connect(ge)}}function B(U,se){se===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(se.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let se=U.near,ge=U.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),P.near=I.near=E.near=se,P.far=I.far=E.far=ge,(O!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,H=P.far),P.layers.mask=U.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Me=U.parent,le=P.cameras;B(P,Me);for(let Fe=0;Fe<le.length;Fe++)B(le[Fe],Me);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&U.isPerspectiveCamera&&(R={camera:U,fov:U.fov,zoom:U.zoom}),X(U,P,Me)};function X(U,se,ge){ge===null?U.matrix.copy(se.matrixWorld):(U.matrix.copy(ge.matrixWorld),U.matrix.invert(),U.matrix.multiply(se.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(se.projectionMatrix),U.projectionMatrixInverse.copy(se.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ca*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(U){return m[U]};let $=null;function oe(U,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Me=!1;ge.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let We=0;We<ge.length;We++){let ut=ge[We],ht=null;if(u!==null)ht=u.getViewport(ut);else{let Te=f.getViewSubImage(d,ut);ht=Te.viewport,We===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let ce=N[We];ce===void 0&&(ce=new Rn,ce.layers.enable(We),ce.viewport=new Nt,N[We]=ce),ce.matrix.fromArray(ut.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ut.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ht.x,ht.y,ht.width,ht.height),We===0&&(P.matrix.copy(ce.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(ce)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let We=f.getDepthInformation(ge[0]);We&&We.isValid&&We.texture&&p.init(We,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<ge.length;We++){let ut=ge[We].camera;if(ut){let ht=m[ut];ht||(ht=new xa,m[ut]=ht);let ce=f.getCameraImage(ut);ht.sourceTexture=ce}}}}for(let ge=0;ge<T.length;ge++){let Me=M[ge],le=T[ge];Me!==null&&le!==void 0&&le.update(Me,se,c||a)}$&&$(U,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let j=new Yd;j.setAnimationLoop(oe),this.setAnimationLoop=function(U){$=U},this.dispose=function(){}}},x_=new Et,sf=new mt;sf.set(-1,0,0,0,1,0,0,0,1);function __(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ah(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,e,t,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],M,R,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,T){if(d(v,S,y,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let E=x[R],I=_(E,!0);f(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,T){let M=v.value,x=S+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],R=!1;for(let E=0;E<M.length;E++)u(M[E],b,E)===!0&&(R=!0);return R}return u(M,T,x)}function u(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let T=S[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,y=0,T=16;for(let x=0,b=S.length;x<b;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,I=R.length;E<I;E++){let N=R[E],P=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(S[x])||Array.isArray(N.value),H=y;for(let V=0,q=P.length;V<q;V++){let B=P[V],X=_(B,O),$=y%T,oe=$%X.boundary,j=$+oe;y+=oe,j!==0&&T-j<X.storage&&(y+=T-j),V===0&&(H=y),y+=X.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((y-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function M_(){return ki===null&&(ki=new pa(y_,16,16,ws,Sn),ki.name="DFG_LUT",ki.minFilter=Xn,ki.magFilter=Xn,ki.wrapS=Di,ki.wrapT=Di,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var ac=class{constructor(e={}){let{canvas:t=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=u,p=new Set([Sl,Ml,yl]),m=new Set([Kn,Ei,Nr,Hs,xl,_l]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,P=null,O=null,H=null;this._outputColorSpace=Cn;let K=0,V=0,q=null,B=-1,X=null,$=new Nt,oe=new Nt,j=null,U=new Be(0),se=0,ge=t.width,Me=t.height,le=1,Fe=null,nt=null,We=new Nt(0,0,ge,Me),ut=new Nt(0,0,ge,Me),ht=!1,ce=new ms,Te=new Xo,ve=!1,Xe=!1,Ne=new Et,it=new F,Je=new Nt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function vt(){return q===null?le:1}let z=n;function Xt(A,G){return t.getContext(A,G)}let yt,Rt,Se,qt,Qe,at,C,w,Y,fe,re,we,Le,ie,te,Ee,qe,L,ne,de,be,De,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),z===null){let G="webgl2";if(z=Xt(G,A),z===null)throw Xt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),rt("WebGLRenderer: "+A.message),A}function st(){yt=new Lg(z),yt.init(),be=new p_(z,yt),Rt=new Mg(z,yt,e,be),Se=new d_(z,yt),Rt.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),P=z.createFramebuffer(),O=z.createFramebuffer(),H=z.createFramebuffer(),qt=new Ug(z),Qe=new jx,at=new f_(z,yt,Se,Qe,Rt,be,qt),C=new Pg(E),w=new Np(z),De=new vg(z,w),Y=new Dg(z,w,qt,De),fe=new Og(z,Y,w,De,qt),L=new Fg(z,Rt,at),te=new Sg(Qe),re=new Kx(E,C,yt,Rt,De,te),we=new __(E,Qe),Le=new e_,ie=new a_(yt),qe=new _g(E,C,Se,fe,g,l),Ee=new u_(E,fe,Rt),Oe=new v_(z,qt,Rt,Se),ne=new yg(z,yt,qt),de=new Ng(z,yt,qt),qt.programs=re.programs,E.capabilities=Rt,E.extensions=yt,E.properties=Qe,E.renderLists=Le,E.shadowMap=Ee,E.state=Se,E.info=qt}_!==Kn&&(R=new zg(_,t.width,t.height,o,s,r));let xe=new Xh(E,z);this.xr=xe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(ge,Me,!1))},this.getSize=function(A){return A.set(ge,Me)},this.setSize=function(A,G,ee=!0){if(xe.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Me=G,t.width=Math.floor(A*le),t.height=Math.floor(G*le),ee===!0&&(t.style.width=A+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(ge*le,Me*le).floor()},this.setDrawingBufferSize=function(A,G,ee){ge=A,Me=G,le=ee,t.width=Math.floor(A*ee),t.height=Math.floor(G*ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(_===Kn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,G,ee,Z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,G,ee,Z),Se.viewport($.copy(We).multiplyScalar(vt()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,G,ee,Z){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,G,ee,Z),Se.scissor(oe.copy(ut).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){Se.setScissorTest(ht=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ee=!0){let Z=0;if(A){let J=!1;if(q!==null){let Ae=q.texture.format;J=p.has(Ae)}if(J){let Ae=q.texture.type,Ve=m.has(Ae),Pe=qe.getClearColor(),Ue=qe.getClearAlpha(),et=Pe.r,ot=Pe.g,Tt=Pe.b;Ve?(v[0]=et,v[1]=ot,v[2]=Tt,v[3]=Ue,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=et,S[1]=ot,S[2]=Tt,S[3]=Ue,z.clearBufferiv(z.COLOR,0,S))}else Z|=z.COLOR_BUFFER_BIT}G&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),R!==null&&R.dispose(),qe.dispose(),Le.dispose(),ie.dispose(),at.dispose(),Qe.dispose(),C.dispose(),fe.dispose(),Y.dispose(),De.dispose(),Oe.dispose(),re.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Es),xe.removeEventListener("sessionend",jn),Qn.stop()};function pt(A){A.preventDefault(),la("WebGLRenderer: Context Lost."),I=!0}function _e(){la("WebGLRenderer: Context Restored."),I=!1;let A=qt.autoReset,G=Ee.enabled,ee=Ee.autoUpdate,Z=Ee.needsUpdate,J=Ee.type;st(),qt.autoReset=A,Ee.enabled=G,Ee.autoUpdate=ee,Ee.needsUpdate=Z,Ee.type=J}function Ie(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let G=A.target;G.removeEventListener("dispose",Mt),kt(G)}function kt(A){an(A),Qe.remove(A)}function an(A){let G=Qe.get(A).programs;G!==void 0&&(G.forEach(function(ee){re.releaseProgram(ee)}),(A.isShaderMaterial||A.isNodeMaterial)&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ee,Z,J,Ae){G===null&&(G=dt);let Ve=J.isMesh&&J.matrixWorld.determinantAffine()<0,Pe=pc(A,G,ee,Z,J);Se.setMaterial(Z,Ve);let Ue=ee.index,et=1;if(Z.wireframe===!0){if(Ue=Y.getWireframeAttribute(ee),Ue===void 0)return;et=2}let ot=ee.drawRange,Tt=ee.attributes.position,Re=ot.start*et,_t=(ot.start+ot.count)*et;Ae!==null&&(Re=Math.max(Re,Ae.start*et),_t=Math.min(_t,(Ae.start+Ae.count)*et)),Ue!==null?(Re=Math.max(Re,0),_t=Math.min(_t,Ue.count)):Tt!=null&&(Re=Math.max(Re,0),_t=Math.min(_t,Tt.count));let Vt=_t-Re;if(Vt<0||Vt===1/0)return;De.setup(J,Z,Pe,ee,Ue);let zt,It=ne;if(Ue!==null&&(zt=w.get(Ue),It=de,It.setIndex(zt)),J.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*vt()),It.setMode(z.LINES)):It.setMode(z.TRIANGLES);else if(J.isLine){let en=Z.linewidth;en===void 0&&(en=1),Se.setLineWidth(en*vt()),J.isLineSegments?It.setMode(z.LINES):J.isLineLoop?It.setMode(z.LINE_LOOP):It.setMode(z.LINE_STRIP)}else J.isPoints?It.setMode(z.POINTS):J.isSprite&&It.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))It.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let en=J._multiDrawStarts,Ye=J._multiDrawCounts,vn=J._multiDrawCount,Ct=Ue?w.get(Ue).bytesPerElement:1,wn=Qe.get(Z).currentProgram.getUniforms();for(let tn=0;tn<vn;tn++)wn.setValue(z,"_gl_DrawID",tn),It.render(en[tn]/Ct,Ye[tn])}else if(J.isInstancedMesh)It.renderInstances(Re,Vt,J.count);else if(ee.isInstancedBufferGeometry){let en=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ye=Math.min(ee.instanceCount,en);It.renderInstances(Re,Vt,Ye)}else It.render(Re,Vt)};function bn(A,G,ee,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),ve===!0&&te.setState(A,ee,!1),A.transparent===!0&&A.side===jt&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,ls(A,G,Z),A.side=Ss,A.needsUpdate=!0,ls(A,G,Z),A.side=jt):ls(A,G,Z)}this.compile=function(A,G,ee=null){ee===null&&(ee=A),N!==null&&N.renderStart(A,G,ee),M=ie.get(ee),M.init(G),b.push(M),ee.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),A!==ee&&A.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Xe=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Xe),ve===!0&&te.setGlobalState(this.clippingPlanes,G),N!==null&&Ee.render(M.state.shadowsArray,ee,G);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Ve=0;Ve<Ae.length;Ve++){let Pe=Ae[Ve];bn(Pe,ee,G,J),Z.add(Pe)}else bn(Ae,ee,G,J),Z.add(Ae)}),M=b.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,G,ee=null){let Z=this.compile(A,G,ee);return new Promise(J=>{function Ae(){if(Z.forEach(function(Ve){let Ue=Qe.get(Ve).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(Ve)}),Z.size===0){J(A);return}setTimeout(Ae,10)}yt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ye=null;function Xr(A){ye&&ye(A)}function Es(){Qn.stop()}function jn(){Qn.start()}let Qn=new Yd;Qn.setAnimationLoop(Xr),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){ye=A,xe.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},xe.addEventListener("sessionstart",Es),xe.addEventListener("sessionend",jn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,G);let ee=xe.enabled===!0&&xe.isPresenting===!0,Z=R!==null&&(q===null||ee)&&R.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,q),M=ie.get(A,b.length),M.init(G),M.state.textureUnits=at.getTextureUnits(),b.push(M),Ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Te.setFromArrayCamera(G):ce.setFromProjectionMatrix(Ne,pi,G.reversedDepth),Xe=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Xe),T=Le.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ve=E.xr.getDepthSensingMesh();Ve!==null&&ui(Ve,G,-1/0,E.sortObjects)}ui(A,G,0,E.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),E.sortObjects===!0&&T.sort(Fe,nt),ft=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ft&&qe.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&te.beginShadows();let J=M.state.shadowsArray;if(Ee.render(J,A,G),ve===!0&&te.endShadows(),(Z&&R.hasRenderPass())===!1){let Ve=T.opaque,Pe=T.transmissive;if(M.setupLights(),G.isArrayCamera){let Ue=G.cameras;if(Pe.length>0)for(let et=0,ot=Ue.length;et<ot;et++){let Tt=Ue[et];Tn(Ve,Pe,A,Tt)}ft&&qe.render(A);for(let et=0,ot=Ue.length;et<ot;et++){let Tt=Ue[et];Ri(T,A,Tt,Tt.viewport)}}else Pe.length>0&&Tn(Ve,Pe,A,G),ft&&qe.render(A),Ri(T,A,G)}q!==null&&V===0&&(at.updateMultisampleRenderTarget(q),at.updateRenderTargetMipmap(q)),Z&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),De.resetDefaultState(),B=-1,X=null,b.pop(),b.length>0?(M=b[b.length-1],at.setTextureUnits(M.state.textureUnits),ve===!0&&te.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function ui(A,G,ee,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ve=G.isArrayCamera?Te:ce;if(!A.frustumCulled||A.intersectsFrustum(Ve)){Z&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ne);let Pe=fe.update(A),Ue=A.material;Ue.visible&&T.push(A,Pe,Ue,ee,Je.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=G.isArrayCamera?Te:ce;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let Pe=fe.update(A),Ue=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Je.copy(Pe.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ue)){let et=Pe.groups;for(let ot=0,Tt=et.length;ot<Tt;ot++){let Re=et[ot],_t=Ue[Re.materialIndex];_t&&_t.visible&&T.push(A,Pe,_t,ee,Je.z,Re,G)}}else Ue.visible&&T.push(A,Pe,Ue,ee,Je.z,null,G)}}}let Ae=A.children;for(let Ve=0,Pe=Ae.length;Ve<Pe;Ve++)ui(Ae[Ve],G,ee,Z)}function Ri(A,G,ee,Z){let{opaque:J,transmissive:Ae,transparent:Ve}=A;M.setupLightsView(ee),ve===!0&&te.setGlobalState(E.clippingPlanes,ee),Z&&Se.viewport($.copy(Z)),J.length>0&&Lt(J,G,ee),Ae.length>0&&Lt(Ae,G,ee),Ve.length>0&&Lt(Ve,G,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Tn(A,G,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Re=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:Re?Sn:Kn,minFilter:ns,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ae=M.state.transmissionRenderTarget[Z.id],Ve=Z.viewport||$;Ae.setSize(Ve.z*E.transmissionResolutionScale,Ve.w*E.transmissionResolutionScale);let Pe=E.getRenderTarget(),Ue=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(Ae),E.getClearColor(U),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),ft&&qe.render(ee);let ot=E.toneMapping;E.toneMapping=zi;let Tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ve===!0&&te.setGlobalState(E.clippingPlanes,Z),Lt(A,ee,Z),at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let _t=0,Vt=G.length;_t<Vt;_t++){let zt=G[_t],{object:It,geometry:en,material:Ye,group:vn}=zt;if(Ye.side===jt&&It.layers.test(Z.layers)){let Ct=Ye.side;Ye.side=Ln,Ye.needsUpdate=!0,ei(It,ee,Z,en,Ye,vn),Ye.side=Ct,Ye.needsUpdate=!0,Re=!0}}Re===!0&&(at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae))}E.setRenderTarget(Pe,Ue,et),E.setClearColor(U,se),Tt!==void 0&&(Z.viewport=Tt),E.toneMapping=ot}function Lt(A,G,ee){let Z=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Ae=A.length;J<Ae;J++){let Ve=A[J],{object:Pe,geometry:Ue,group:et}=Ve,ot=Ve.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Pe.layers.test(ee.layers)&&ei(Pe,G,ee,Ue,ot,et)}}function ei(A,G,ee,Z,J,Ae){N!==null&&J.isNodeMaterial&&N.setObject(A,J),A.onBeforeRender(E,G,ee,Z,J,Ae),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,G,ee,Z,A,Ae),J.transparent===!0&&J.side===jt&&J.forceSinglePass===!1?(J.side=Ln,J.needsUpdate=!0,E.renderBufferDirect(ee,G,Z,J,A,Ae),J.side=Ss,J.needsUpdate=!0,E.renderBufferDirect(ee,G,Z,J,A,Ae),J.side=jt):E.renderBufferDirect(ee,G,Z,J,A,Ae),A.onAfterRender(E,G,ee,Z,J,Ae)}function qr(A){let G=0;for(let ee of A)ee.texture!==null&&G++;return G}function ls(A,G,ee){G.isScene!==!0&&(G=dt);let Z=Qe.get(A),J=M.state.lights,Ae=M.state.shadowsArray,Ve=J.state.version,Pe=re.getParameters(A,J.state,Ae,G,ee,M.state.lightProbeGridArray),Ue=re.getProgramCacheKey(Pe),et=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=C.get(A.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",Mt),et=new Map,Z.programs=et,Z.programVariants=new Map);let Tt=et.get(Ue);if(Tt!==void 0){if(Z.currentProgram===Tt&&Z.lightsStateVersion===Ve)return ti(A,Pe),Tt}else Pe.uniforms=re.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ee,Pe),A.onBeforeCompile(Pe,E),Tt=re.acquireProgram(Pe,Ue),et.set(Ue,Tt),Z.uniforms=Pe.uniforms;let Re=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=te.uniform),ti(A,Pe),Z.needsLights=Kh(A),Z.lightsStateVersion=Ve,Z.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.sunLights.value=J.state.sun,Re.sunLightShadows.value=J.state.sunShadow,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.sunShadowMatrix.value=J.state.sunShadowMatrix,Re.sunShadowCascade.value=J.state.sunShadowCascade,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=qr(M.state.lightProbeGridArray),Z.currentProgram=Tt,Z.uniformsList=null,Tt}function fc(A,G,ee,Z,J){let Ae=Qe.get(A),Ve=Ae.currentProgram.id+","+Z+","+J,Pe=Ae.programVariants.get(Ve);return Pe===void 0?(Pe=ls(A,G,ee),Ae.programVariants.set(Ve,Pe)):(Ae.currentProgram=Pe,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),Pe}function Ja(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ti(A,G){let ee=Qe.get(A);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function pc(A,G,ee,Z,J){G.isScene!==!0&&(G=dt),at.resetTextureUnits();let Ae=G.fog,Ve=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Pe=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:wt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,et=C.get(Z.envMap||Ve,Ue),ot=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Tt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Re=!!ee.morphAttributes.position,_t=!!ee.morphAttributes.normal,Vt=!!ee.morphAttributes.color,zt=zi;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(zt=E.toneMapping);let It=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,en=It!==void 0?It.length:0,Ye=Qe.get(Z),vn=M.state.lights;if(ve===!0&&(Xe===!0||A!==X)){let Ft=A===X&&Z.id===B;te.setState(Z,A,Ft)}let Ct=!1,wn=!1;Z.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==vn.state.version||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==et||Z.fog===!0&&Ye.fog!==Ae||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==te.numPlanes||Ye.numIntersection!==te.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==Tt||Ye.morphTargets!==Re||Ye.morphNormals!==_t||Ye.morphColors!==Vt||Ye.morphTargetsCount!==en||Ye.numLightProbeGrids!==qr(M.state.lightProbeGridArray)?Ct=!0:(Ye.outputColorSpace!==Pe||Ye.toneMapping!==zt)&&(wn=!0):(Ct=!0,Ye.__version=Z.version);let tn=Ye.currentProgram;(Ct===!0||wn===!0)&&(tn=wn===!0?fc(Z,G,J,Pe,zt):ls(Z,G,J),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,tn,Ye));let Js=!1,Ii=!1,Xi=!1,At=tn.getUniforms(),Pt=Ye.uniforms;if(Se.useProgram(tn.program)&&(Js=!0,Ii=!0,Xi=!0),Z.id!==B&&(B=Z.id,Ii=!0),Js||X!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(z,"projectionMatrix",A.projectionMatrix),At.setValue(z,"viewMatrix",A.matrixWorldInverse);let ln=At.map.cameraPosition;ln!==void 0&&ln.setValue(z,it.setFromMatrixPosition(A.matrixWorld)),Rt.logarithmicDepthBuffer&&At.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Ii=!0,Xi=!0)}if(Ye.needsLights&&(vn.state.sunShadowMap.length>0&&At.setValue(z,"sunShadowMap",vn.state.sunShadowMap,at),vn.state.directionalShadowMap.length>0&&At.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,at),vn.state.spotShadowMap.length>0&&At.setValue(z,"spotShadowMap",vn.state.spotShadowMap,at),vn.state.pointShadowMap.length>0&&At.setValue(z,"pointShadowMap",vn.state.pointShadowMap,at)),J.isSkinnedMesh){At.setOptional(z,J,"bindMatrix"),At.setOptional(z,J,"bindMatrixInverse");let Ft=J.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),At.setValue(z,"boneTexture",Ft.boneTexture,at))}J.isBatchedMesh&&(At.setOptional(z,J,"batchingTexture"),At.setValue(z,"batchingTexture",J._matricesTexture,at),At.setOptional(z,J,"batchingIdTexture"),At.setValue(z,"batchingIdTexture",J._indirectTexture,at),At.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&At.setValue(z,"batchingColorTexture",J._colorsTexture,at));let Gn=ee.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&L.update(J,ee,tn),(Ii||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,At.setValue(z,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Pt.envMapIntensity.value=G.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=M_()),Ii){if(At.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ye.needsLights&&Cs(Pt,Xi),Ae&&Z.fog===!0&&we.refreshFogUniforms(Pt,Ae),we.refreshMaterialUniforms(Pt,Z,le,Me,M.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Ft=y,ln=0;for(let ni of M.state.lightProbeGridArray)ni.texture!==null&&(Ft.textures[ln]=ni.texture,Ft.min[ln]=ni.boundingBox.min,Ft.max[ln]=ni.boundingBox.max,Ft.resolution[ln]=ni.resolution,Ft.intensity[ln]=ni.intensity,ln++);for(let ni in Ft)Ft[ni].length=ln;Pt.probesSH.value=Ft.textures,Pt.probesMin.value=Ft.min,Pt.probesMax.value=Ft.max,Pt.probesResolution.value=Ft.resolution,Pt.probesIntensity.value=Ft.intensity}Ur.upload(z,Ja(Ye),Pt,at)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ur.upload(z,Ja(Ye),Pt,at),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(z,"center",J.center),At.setValue(z,"modelViewMatrix",J.modelViewMatrix),At.setValue(z,"normalMatrix",J.normalMatrix),At.setValue(z,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ft=Z.uniformsGroups;for(let ln=0,ni=Ft.length;ln<ni;ln++){let Ka=Ft[ln];Oe.update(Ka,tn),Oe.bind(Ka,tn)}}return tn}function Cs(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Kh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,G,ee){let Z=Qe.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=G,Qe.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ee=Qe.get(A);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ee=0){q=A,K=G,V=ee;let Z=null,J=!1,Ae=!1;if(A){let Pe=Qe.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),$.copy(A.viewport),oe.copy(A.scissor),j=A.scissorTest,Se.viewport($),Se.scissor(oe),Se.setScissorTest(j),B=-1;return}else if(Pe.__webglFramebuffer===void 0)at.setupRenderTarget(A);else if(Pe.__hasExternalTextures)at.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&Qe.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let et=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[G])?Z=et[G][ee]:Z=et[G],J=!0):A.samples>0&&at.useMultisampledRTT(A)===!1?Z=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?Z=et[ee]:Z=et,$.copy(A.viewport),oe.copy(A.scissor),j=A.scissorTest}else $.copy(We).multiplyScalar(le).round(),oe.copy(ut).multiplyScalar(le).round(),j=ht;if(ee!==0&&(Z=P),Se.bindFramebuffer(z.FRAMEBUFFER,Z)&&Se.drawBuffers(A,Z),Se.viewport($),Se.scissor(oe),Se.setScissorTest(j),J){let Pe=Qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,ee)}else if(Ae){let Pe=G;for(let Ue=0;Ue<A.textures.length;Ue++){let et=Qe.get(A.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,et.__webglTexture,ee,Pe)}}else if(A!==null&&ee!==0){let Pe=Qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,ee)}B=-1};function $a(A){let G=Qe.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Rt.textureFormatReadable(A.format),G.__typeReadable=Rt.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ee,Z,J,Ae,Ve,Pe=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let et=Se.getBoundFramebuffer(z.READ_FRAMEBUFFER);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);try{let ot=A.textures[Pe],Tt=ot.format,Re=ot.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let _t=$a(ot);if(_t.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&ee>=0&&ee<=A.height-J&&z.readPixels(G,ee,Z,J,be.convert(Tt),be.convert(Re),Ae)}finally{Se.bindFramebuffer(z.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,G,ee,Z,J,Ae,Ve,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(G>=0&&G<=A.width-Z&&ee>=0&&ee<=A.height-J){let et=Se.getBoundFramebuffer(z.READ_FRAMEBUFFER);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let ot=A.textures[Pe],Tt=ot.format,Re=ot.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let _t=$a(ot);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,Ae.byteLength,z.STREAM_READ),z.readPixels(G,ee,Z,J,be.convert(Tt),be.convert(Re),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(z.READ_FRAMEBUFFER,et);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pd(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ae),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Vt),z.deleteSync(zt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ee=0){let Z=Math.pow(2,-ee),J=Math.floor(A.image.width*Z),Ae=Math.floor(A.image.height*Z),Ve=G!==null?G.x:0,Pe=G!==null?G.y:0;at.setTexture2D(A,0),Se.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Ve,Pe,J,Ae),Se.unbindTexture()},this.copyTextureToTexture=function(A,G,ee=null,Z=null,J=0,Ae=0){let Ve,Pe,Ue,et,ot,Tt,Re,_t,Vt,zt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ee!==null)Ve=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,Ue=ee.isBox3?ee.max.z-ee.min.z:1,et=ee.min.x,ot=ee.min.y,Tt=ee.isBox3?ee.min.z:0;else{let At=Math.pow(2,-J);Ve=Math.floor(A.width*At),Pe=Math.floor(A.height*At),A.isDataArrayTexture?Ue=zt.depth:A.isData3DTexture?Ue=Math.floor(zt.depth*At):Ue=1,et=0,ot=0,Tt=0}Z!==null?(Re=Z.x,_t=Z.y,Vt=Z.z):(Re=0,_t=0,Vt=0);let It=be.convert(G.format),en=be.convert(G.type),Ye;G.isData3DTexture?(at.setTexture3D(G,0),Ye=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(at.setTexture2DArray(G,0),Ye=z.TEXTURE_2D_ARRAY):(at.setTexture2D(G,0),Ye=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=Se.getParameter(z.UNPACK_ROW_LENGTH),Ct=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),wn=Se.getParameter(z.UNPACK_SKIP_PIXELS),tn=Se.getParameter(z.UNPACK_SKIP_ROWS),Js=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,zt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,et),Se.pixelStorei(z.UNPACK_SKIP_ROWS,ot),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Tt);let Ii=A.isDataArrayTexture||A.isData3DTexture,Xi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let At=Qe.get(A),Pt=Qe.get(G),Gn=Qe.get(At.__renderTarget),Ft=Qe.get(Pt.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let ln=0;ln<Ue;ln++)Ii&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,J,Tt+ln),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(G).__webglTexture,Ae,Vt+ln)),z.blitFramebuffer(et,ot,et+Ve,ot+Pe,Re,_t,Re+Ve,_t+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Qe.has(A)){let At=Qe.get(A),Pt=Qe.get(G);Se.bindFramebuffer(z.READ_FRAMEBUFFER,O),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Gn=0;Gn<Ue;Gn++)Ii?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,J,Tt+Gn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,J),Xi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.__webglTexture,Ae,Vt+Gn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pt.__webglTexture,Ae),J!==0?z.blitFramebuffer(et,ot,et+Ve,ot+Pe,Re,_t,Re+Ve,_t+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):Xi?z.copyTexSubImage3D(Ye,Ae,Re,_t,Vt+Gn,et,ot,Ve,Pe):z.copyTexSubImage2D(Ye,Ae,Re,_t,et,ot,Ve,Pe);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xi?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ye,Ae,Re,_t,Vt,Ve,Pe,Ue,It,en,zt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ye,Ae,Re,_t,Vt,zt.width,zt.height,Ue,It,zt.data):z.texSubImage3D(Ye,Ae,Re,_t,Vt,Ve,Pe,Ue,It,en,zt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ae,Re,_t,Ve,Pe,It,en,zt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ae,Re,_t,zt.width,zt.height,It,zt.data):z.texSubImage2D(z.TEXTURE_2D,Ae,Re,_t,Ve,Pe,It,en,zt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,vn),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,wn),Se.pixelStorei(z.UNPACK_SKIP_ROWS,tn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Js),Ae===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Ye),Se.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&at.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?at.setTextureCube(A,0):A.isData3DTexture?at.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?at.setTexture2DArray(A,0):at.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){K=0,V=0,q=null,Se.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var qa=new F;function yi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(e),qa[n]=0,qa.normalize();let c=.5*a/(a+o),h=1-qa.angleTo(i)/l;return Math.sign(qa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Bn=class i extends yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,_=new F,p=.5/a;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),u[v+0]=yi(_,c,"z","y",r,n),u[v+1]=1-yi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-yi(_,c,"z","y",r,n),u[v+1]=1-yi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-yi(_,c,"x","z",r,e),u[v+1]=yi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-yi(_,c,"x","z",r,e),u[v+1]=1-yi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-yi(_,c,"x","y",r,e),u[v+1]=1-yi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=yi(_,c,"x","y",r,e),u[v+1]=1-yi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ya(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=rf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);let g=rf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function rf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Zn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new hn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);o.setComponent(d+f,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var S_=new Float64Array(1),nM=new Int32Array(S_.buffer);var zn=Math.PI,qs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),b_=i=>1+2*Math.pow(i-1,3)+1*Math.pow(i-1,2),_n=(i,e,t)=>i+(e-i)*t,af=7,dn=()=>(af=af*16807%2147483647)/2147483647;function ss(i,e){let t=[],n=new Be(i);return{G:t,add(s,r,a=0,o=0,l=0,c=0,h=0,f=0){s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let d=new Et().compose(new F(a,o,l),new ai().setFromEuler(new gi(h,f,c)),new F(1,1,1));s.applyMatrix4(d);let u=new Be(r).lerp(n,e),g=s.attributes.position.count,_=new Float32Array(g*3);for(let p=0;p<g;p++)_.set([u.r,u.g,u.b],p*3);s.setAttribute("color",new hn(_,3)),t.push(s)},fin(s){return new me(Ya(t),s)}}}var Ut=(i,e,t)=>new yn(i,e,t);function T_(i,e,t,n){let s=ss(n.teinte,n.k),r=ss("#000",0),a=2.4,o=i*.72,l="#5a3319",c=a/2,h=new Yn;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(i/2,e),h.lineTo(0,e+o),h.lineTo(-i/2,e),h.closePath(),s.add(new _i(h,{depth:a,bevelEnabled:!1}),t,0,0,-a/2);let f=Math.atan2(o,i/2),d=Math.hypot(i/2,o)+.34;[-1,1].forEach(T=>{let M=T*(i/4+.04),x=e+o/2-.02;s.add(Ut(d,.13,a+.42),n.toit||"#8f3a24",M,x+.05,0,-T*f),n.neige&&s.add(Ut(d*.97,.13,a+.46),"#ffffff",M+T*.075,x+.15,0,-T*f)});let u=(T,M,x,b,R=0)=>s.add(Ut(T,M,.07),l,x,b,c+.02,R),g=Math.max(1,Math.round(e/1.35)),_=e/g;for(let T=0;T<=g;T++)u(i,.1,0,Math.max(.06,T*_));let p=Math.round(i/.72);for(let T=0;T<=p;T++)u(.09,e,-i/2+.045+T*(i-.09)/p,e/2);u(.09,o*.96,0,e+o*.47),u(i*.52,.09,0,e+o*.46),[-1,1].forEach(T=>{u(.08,o*.78,T*i*.13,e+o*.26,T*.75);for(let M=g>1?1:0;M<g;M++)u(.08,_*1.08,T*(i/2-(i-.09)/p/2),_*(M+.5),T*.55)});let m=(T,M,x,b)=>{if(s.add(Ut(x+.1,b+.1,.05),"#fff6e6",T,M,c+.05),r.add(Ut(x,b,.05),n.vitre[dn()<n.allume?0:1],T,M,c+.07),s.add(Ut(.035,b,.02),"#fff6e6",T,M,c+.1),s.add(Ut(x,.035,.02),"#fff6e6",T,M,c+.1),[-1,1].forEach(R=>s.add(Ut(x*.42,b+.08,.05),n.volet,T+R*(x*.76+.03),M,c+.06)),n.fleurs)for(let R=0;R<5;R++)s.add(new xs(.065,0),["#ff4d5e","#ffffff","#ffc533"][R%3],T-x*.45+R*x*.23,M-b/2-.07,c+.13);n.neige&&s.add(Ut(x+.16,.07,.14),"#ffffff",T,M-b/2-.07,c+.1)},v=i>2.6?3:2;for(let T=0;T<g;T++)for(let M=0;M<v;M++){let x=(M-(v-1)/2)*(i/v);!T&&M===v>>1?(s.add(Ut(.52,.95,.06),"#6e2a1a",x,.48,c+.06),r.add(Ut(.3,.3,.04),n.vitre[0],x,.72,c+.1)):m(x,_*(T+.52),.36,.48)}if(m(0,e+o*.27,.28,.34),s.add(Ut(.3,.8,.3),"#9a5a44",i*.24,e+o*.78,-.3),n.neige&&s.add(Ut(.36,.1,.36),"#fff",i*.24,e+o*.78+.43,-.3),n.cigogne){let T=i*.24,M=e+o*.78+.42;s.add(new Fn(.34,.24,.16,12),"#7a5432",T,M+.06,-.3);let x=(b,R,E,I,N=0)=>s.add(new $t(b,14,10),R,T+E,M+I,-.3+N);[-.05,.05].forEach(b=>s.add(Ut(.03,.34,.03),"#ff6a2a",T+b,M+.28,-.3)),x(.2,"#fff",0,.55),x(.13,"#1a1a1a",.17,.5),s.add(new Fn(.05,.07,.36,8),"#fff",T-.15,M+.8,-.3,.25),x(.095,"#fff",-.2,1),s.add(new $n(.035,.36,8),"#ff6a2a",T-.45,M+.97,-.3,zn/2+.12)}let S=new tt,y=s.fin(n.mat);return S.add(y),S.add(r.fin(n.lum)),S}function w_(i){let e=ss(i.teinte,i.k),t=ss("#000",0);e.add(Ut(1.5,5.2,1.5),"#f3e4c8",0,2.6),[.08,2.2,3.7,5.15].forEach(s=>e.add(Ut(1.62,.12,1.62),"#c9785a",0,s)),[-1,1].forEach(s=>e.add(Ut(.16,5.2,.1),"#c9785a",s*.7,2.6,.75)),e.add(new $n(1.22,2.9,4),i.toit||"#7c3a2a",0,6.65,0,0,0,zn/4),i.neige&&e.add(new $n(.72,1.72,4),"#fff",0,7.32,.02,0,0,zn/4),t.add(new Ai(.42,28),i.vitre[0],0,4.45,.78),e.add(Ut(.05,.3,.02),"#222",0,4.57,.8),e.add(Ut(.22,.05,.02),"#222",.1,4.45,.8),[-.3,.3].forEach(s=>t.add(Ut(.24,.7,.05),i.vitre[0],s,2.95,.77)),e.add(new $t(.09,10,8),"#ffc533",0,8.15);let n=new tt;return n.add(e.fin(i.mat),t.fin(i.lum)),n}function A_(i,e=1.9){let t=ss(i.teinte,i.k);if(t.add(new Fn(.1,.14,.5,8),"#5a3319",0,.25),i.neige)for(let s=0;s<3;s++)t.add(new $n(.8-s*.2,e*.5,12),"#1c6b3e",0,.55+e*.2+s*e*.27),t.add(new $n(.5-s*.13,e*.29,12),"#ffffff",0,.62+e*.31+s*e*.27);else t.add(new xs(.72,2),"#3fae5a",0,1.25),t.add(new xs(.5,2),"#52c06c",.35,1.65,.1),t.add(new xs(.46,2),"#37994e",-.4,1.55,.1);let n=new tt;return n.add(t.fin(i.mat)),n}function E_(i){let e=new tt,t=[],n=["#2f6fd0","#ffc533","#2e9e5b","#ff7a1a","#e0409a","#c91817","#7a4fd0"],s=(o,l,c,h=20)=>new Fn(o,l,c,h);n.forEach((o,l)=>{let c=ss("#fff",0);c.add(s(.5,.5,.12,30),"#e0ad6d",0,1.32,0,0,zn/2),c.add(s(.46,.46,.06,30),o,0,1.32,.08,0,zn/2),c.add(Ut(.2,.5,.13),"#e0ad6d",0,.62,0),[-1,1].forEach(f=>{c.add(new $t(.105,12,8),"#fff",f*.16,1.4,.1),c.add(new $t(.055,10,8),"#111",f*.15,1.39,.185),c.add(Ut(.16,.1,.28),"#fff",f*.14,.06,.05),c.add(Ut(.07,.32,.07),"#fff",f*.12,.25,0)}),c.add(new Mn(.13,.028,6,16,zn),"#3a0506",0,1.24,.12,zn),c.add(new $n(.25,.55,18),n[(l+3)%7],0,2.02,0,-.08),c.add(new $t(.075,10,8),"#fff",.03,2.32,0),l%2?(c.add(s(.018,.018,1.5,6),"#fff",.55,1.5,.1),c.add(Ut(.5,.34,.02),["#c91817","#2f5fa7","#ffc533"][l%3],.8,2.08,.1)):(c.add(s(.2,.2,.24,18),"#fff",0,.8,.28,0,zn/2),c.add(s(.205,.205,.06,18),"#c91817",0,.8,.4,0,zn/2));let h=c.fin(i);h.userData={i:l,x:l*1.5+(l>3?3.6:0)},e.add(h),t.push(h)});let r=ss("#fff",0);r.add(Ut(2.6,.5,1.1),"#c91817",0,.62,0),r.add(Ut(2.7,.1,1.2),"#ffc533",0,.9,0);for(let o=0;o<9;o++)r.add(new $t(.13,10,8),["#fff","#2f6fd0","#2e9e5b"][o%3],-1.2+o*.3,.4,.58);[-.85,.85].forEach(o=>{r.add(s(.3,.3,.14,20),"#222",o,.22,.6,0,zn/2),r.add(s(.12,.12,.16,14),"#ffc533",o,.22,.61,0,zn/2)}),r.add(new $t(.85,28,20),"#fffaf0",0,1.78,0),r.add(new Mn(.855,.05,8,40),"#c91817",0,1.78,0,0,zn/2.4),[-1.1,1.1].forEach(o=>{r.add(s(.03,.03,1.7,6),"#fff",o,1.7,0),r.add(Ut(.5,.32,.02),"#2f5fa7",o+.25,2.36,0)});let a=r.fin(i);return a.userData={i:9,x:7.6,char:1},e.add(a),t.push(a),{g:e,maj(o){t.forEach(l=>{let c=l.userData,h=9.5-((o*1.15+17-c.x)%26+26)%26,f=Math.abs(Math.sin(o*4.2+c.i*1.1));l.position.set(h,c.char?Math.abs(Math.sin(o*8))*.03:f*.24,0),l.rotation.set(0,c.char?0:-.45,c.char?0:Math.sin(o*4.2+c.i*1.1)*.13),l.scale.setScalar(c.char?1:.95)})}}}function C_(){let i=ss("#fff",0),e="#0a2c1d",t=(r,a,o,l=1,c=1)=>{let h=new $t(r,12,8);h.scale(l,c,.6),i.add(h,e,a,o)},n=(r,a,o,l,c=.035)=>i.add(Ut(Math.hypot(o-r,l-a),c,c),e,(r+o)/2,(a+l)/2,0,Math.atan2(l-a,o-r));return t(.34,0,.42,1.5,.7),n(-.55,.1,.6,.1,.05),n(.6,.1,.74,.28,.05),n(-.3,.1,-.3,.4),n(.3,.1,.3,.4),n(-.5,.5,-.62,.95,.09),t(.27,-.05,.98),n(-.05,.55,-.05,.8,.12),i.add(new $n(.17,.36,10),e,-.12,1.32,0,.35),t(.22,-.42,.72),[1.35,2.15,2.95].forEach((r,a)=>{let o=.42+a*.07;t(.2,r,o,1.55,.8),n(r+.24,o+.05,r+.4,o+.36,.09),t(.1,r+.46,o+.4,1.4,.9),n(r-.22,o-.05,r-.42,o-.34),n(r-.16,o-.08,r-.2,o-.4),n(r+.2,o-.05,r+.44,o-.26),n(r+.14,o-.08,r+.3,o-.38),n(r+.4,o+.46,r+.3,o+.72,.028),n(r+.34,o+.6,r+.46,o+.74,.025),n(r+.34,o+.6,r+.2,o+.68,.025)}),n(.6,.45,2.9,.56,.018),i.add(new $t(.06,10,8),"#ff4a3a",3.55,.97,.1),i.fin(new Wt({vertexColors:!0,toneMapped:!1}))}function of(i,e,t,n=1){let s=n>1?84:46,r=e*s,a=new on(new Gt(1,1),new Wt({map:i,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),r),o=new Ht,l=new Be,c=Array.from({length:e},(f,d)=>({t:-d*1.15-.8,p:null}));a.frustumCulled=!1;let h=Array.from({length:s},(f,d)=>{let u=1-2*(d+.5)/s,g=d*2.39996,_=Math.sqrt(1-u*u);return[Math.cos(g)*_,u,Math.sin(g)*_]});for(let f=0;f<r;f++)a.setColorAt(f,l.set("#000"));return{m:a,maj(f,d){c.forEach((u,g)=>{u.t+=f*(d?1.5:1),(u.t>2.6||!u.p&&u.t>0)&&(u.t=0,u.p=t(),u.c=new Be(["#ffd27a","#ff6a5a","#9dffb0","#8fc8ff","#ffb0ec"][Math.random()*5|0]),u.r=(1.3+Math.random()*.8)*n);let _=u.p&&u.t>=0,p=u.t-.65;if(!((!_||p>1.8)&&u.z)){u.z=!_||p>1.8;for(let m=0;m<s;m++){let v=g*s+m,S=h[m];if(!_||p>1.8)o.scale.setScalar(0);else if(p<0){let y=qs(u.t/.65-m*.011);o.position.set(u.p[0],u.p[1]-4.5*(1-y)*(1-y),u.p[2]),o.scale.setScalar(m<14?.2*(1-m/14):0)}else{let y=1-Math.pow(1-qs(p/1.5),3);o.position.set(u.p[0]+S[0]*y*u.r,u.p[1]+S[1]*y*u.r-p*p*.42,u.p[2]+S[2]*y*u.r),o.scale.setScalar((n>1?.36:.44)*(1-qs(p/1.8))*(.7+.5*Math.sin(p*22+m)))}o.updateMatrix(),a.setMatrixAt(v,o.matrix),a.setColorAt(v,p<.12&&p>=0?l.set("#fff"):u.c||l.set("#000"))}}}),a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}}}var hi=typeof innerWidth<"u"&&innerWidth<768;function lf(i,e,t,n=()=>!0){let s=()=>r.push({g:new tt,E:[]}),r=[],a=()=>new vi({vertexColors:!0}),o=()=>new Wt({vertexColors:!0,toneMapped:!1});function l(f,d){f.mat=a(),f.mat.color.setScalar(f.clair||1),f.lum=o();let u=new tt,g=[];i.add(u);let _=document.createElement("canvas");_.width=4,_.height=128;let p=_.getContext("2d"),m=p.createLinearGradient(0,0,0,128);m.addColorStop(0,"rgba(255,255,255,0)"),m.addColorStop(.18,"rgba(255,255,255,1)"),m.addColorStop(.5,"rgba(255,255,255,.75)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.fillRect(0,0,4,128);let v=new me(new Gt(60,8.6),new Wt({color:f.sol,map:new wi(_),transparent:!0,depthWrite:!1}));v.rotation.x=-zn/2,v.position.set(0,-.5,-8.9),v.renderOrder=-1,u.add(v);let S=(M,x,b,R,E=1)=>{M.position.set(x,-.5,b),M.userData={d:R,s:E,x},u.add(M),g.push(M)},y=()=>{let M=new tt;return[0,1].forEach(x=>{let b=[];g.forEach(R=>{let E=R.children[x];if(!E)return;let I=E.geometry.clone();I.applyMatrix4(new Et().compose(R.position,new ai,new F().setScalar(R.userData.s))),b.push(I)}),M.add(new me(Ya(b),x?f.lum:f.mat))}),M.visible=!1,u.add(M),M};return[[-11.4,-9.4,2.5,2.7],[-8.6,-10.2,2.9,1.9],[-5.9,-9.3,2.3,2.8],[-3.3,-10,2.7,2],[3.3,-9.6,2.5,2.75],[6,-9.2,2.9,1.8],[8.8,-10,2.4,2.7]].forEach((M,x)=>S(T_(M[2],M[3],d[x%d.length],{...f,volet:f.volets[x%f.volets.length],cigogne:x===4&&f.cig}),M[0],M[1],.12+Math.abs(M[0])*.05)),S(w_(f),-1.9,-11.6,.05,.74),[[-7.3,-7.9],[-1.6,-8.6],[4.7,-7.7],[7.6,-7.8],[1.9,-8.8],[-10,-7.7]].forEach((M,x)=>S(A_(f,1.6+x%3*.25),M[0],M[1],.45+x*.06)),{g:u,E:g,F:y()}}function c(f,d,u,g){let _=d.length,p=new on(new Gt(1,1),new Wt({map:e,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),_),m=new Ht,v=new Be;d.forEach((y,T)=>{m.position.set(...y),m.scale.setScalar(g*(y[3]||1)),m.updateMatrix(),p.setMatrixAt(T,m.matrix),p.setColorAt(T,v.set(u[T%u.length]))}),p.frustumCulled=!1,f.add(p);let S=d.map((y,T)=>new Be(u[T%u.length]));return y=>{for(let T=0;T<_;T++)p.setColorAt(T,v.copy(S[T]).multiplyScalar(.45+.55*Math.abs(Math.sin(y*1.7+T*1.9))));p.instanceColor.needsUpdate=!0}}let h=(f,d,u,g,_,p)=>Array.from({length:p},(m,v)=>{let S=v/(p-1);return[_n(f,d,S),u-g*4*S*(1-S),_]});if(!n(0))s();else{let f=l({teinte:"#0f5a3a",k:.34,sol:"#8fcfb0",clair:1.4,neige:1,vitre:["#ffc861","#20493a"],allume:.55,volets:["#2e7d57","#b23a2e","#2f5fa7"]},["#f3e6cf","#e8cfa2","#d9e4dc","#eac7ae"]),d=new me(new Ai(.85,48),new Wt({color:"#fff6d8",toneMapped:!1}));d.position.set(hi?3.1:4.6,hi?4.75:5.5,-14);let u=new me(new Gt(6.5,6.5),new Wt({map:e,transparent:!0,opacity:.34,depthWrite:!1,blending:Dn,color:"#ffefb8"}));u.position.set(hi?3.1:4.6,hi?4.75:5.5,-14.1),f.g.add(u,d);let g=c(f.g,Array.from({length:34},()=>[_n(-15,14,dn()),_n(4.5,9.4,dn()),-15,.5+dn()]),["#fff","#d7ffe9"],.2),_=C_();f.g.add(_),r.push({...f,maj:(p,m,v,S)=>{g(p);let y=(S-1.8)%11/5.2;_.visible=S>1.8&&y<1,_.position.set(_n(-6,11,y),(hi?3.3:4.05)+Math.sin(y*zn)*.85+Math.sin(p*3)*.08,-13.2),_.rotation.z=_n(.22,-.2,y),_.scale.setScalar(.62)}})}if(!n(1))s();else{let f=l({teinte:"#7a0f10",k:.36,sol:"#e9a99c",clair:1.45,neige:1,vitre:["#ffd27a","#ffb84a"],allume:.8,volets:["#1c8a4a","#8d1412","#f3e6cf"]},["#f6dfc0","#efc9a0","#f3e6cf","#e2b08c"]),d=[...h(-12,-5.2,5.2,1.1,-7.4,20),...h(-5.2,1.2,5.2,1.2,-7.4,20),...h(1.2,8.5,5.2,1.3,-7.4,22)],u=c(f.g,d,["#ffd98a","#ff8a5a","#fff3cf","#8dffb0"],.44),g=c(f.g,Array.from({length:22},()=>[_n(-13,10,dn()),_n(.6,7.5,dn()),_n(-6.6,-6,dn()),.6+dn()]),["#a8502c","#a8803c"],.85),_=of(e,4,()=>[_n(-4,8,Math.random()),_n(4.5,5.5,Math.random()),-14]);f.g.add(_.m),r.push({...f,maj:(p,m,v)=>{u(p),g(p*.5),_.maj(m,v>.5)}})}if(!n(2))s();else{let f=l({teinte:"#8fc4ff",k:.06,clair:1.6,sol:"#8fd07a",neige:0,fleurs:1,cig:1,vitre:["#dff1ff","#a9d2ff"],allume:.5,toit:"#c4583a",volets:["#2e9e5b","#c91817","#2f5fa7","#ffffff"]},["#ffd35c","#ff9fae","#fff1d6","#8fd6c0","#ffb074","#bcd4ff"]),d=ss("#ffffff",0);[[-7.5,5.6,.8],[1.2,6.1,.6],[6.4,5.3,.85]].forEach(_=>[[0,0,.62],[.62,-.08,.46],[-.6,-.1,.44],[.2,.26,.44]].forEach(p=>d.add(new $t(p[2]*_[2],18,12),"#ffffff",_[0]+p[0]*_[2],_[1]+p[1]*_[2],0)));let u=d.fin(new Wt({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1}));u.position.z=-14,f.g.add(u);let g=E_(a());g.g.children.forEach(_=>_.material.color.setScalar(1.7)),g.g.position.set(0,-.35,-6.6),f.g.add(g.g),r.push({...f,maj:_=>{u.position.x=Math.sin(_*.12)*1.2,g.maj(_)}})}if(!n(3))s();else{let f=new tt;i.add(f);let d=6,u=38,g=d*u,_=new on(new gs(.27,.42,4,10),new vi,g),p=new on(new $t(.215,14,10),new vi,g),m=new on(new gs(.075,.36,3,6),new vi,g*2),v=new Be,S=new Ht,y=[];for(let I=0;I<d;I++)for(let N=0;N<u;N++){let P=I*u+N;y.push({x:(N-(u-1)/2)*.86+I%2*.43+(dn()-.5)*.18,y:.05+I*.74,z:-7.6-I*1.05,p:dn()*6,s:.9+dn()*.2});let O=1-I*.1;_.setColorAt(P,v.set(["#c91817","#ffffff","#2f5fa7","#3a3a3a","#ffc533","#c91817","#7c1412"][dn()*7|0]).lerp(new Be("#2a0505"),.42+.09*I)),p.setColorAt(P,v.set(["#f0c09a","#d99b73","#8d5a3c","#f7d3b5"][dn()*4|0]).lerp(new Be("#2a0505"),.3+.1*I)),m.setColorAt(P*2,v),m.setColorAt(P*2+1,v)}[_,p,m].forEach(I=>{I.frustumCulled=!1,f.add(I)});let T=new vi({color:"#240606"});for(let I=0;I<d;I++){let N=new me(Ut(46,.74,1.05),T);N.position.set(0,-.68+I*.74,-7.6-I*1.05),f.add(N)}let M=t("TT ROSENAU   ★   OPEN DU HAUT-RHIN   ★   20 ET 21 MARS   ★   ");M.wrapS=ji,M.repeat.set(2.27,1);let x=new me(new Gt(44,.86),new Wt({map:M,toneMapped:!1}));x.position.set(0,.42,-6.2);let b=new me(Ut(44.2,1,.1),new vi({color:"#111"}));b.position.set(0,.42,-6.27),f.add(x,b);let R=new on(new Gt(1,1),new Wt({map:e,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),7),E=Array.from({length:7},()=>({t:dn()*3,q:0}));R.frustumCulled=!1,f.add(R),r.push({g:f,E:[],maj(I,N,P){for(let O=0;O<g;O++){let H=y[O],K=Math.max(0,Math.sin(I*1.5-H.x*.32+Math.floor(O/u)*.15)),V=Math.pow(K,10),q=V*.38+Math.abs(Math.sin(I*5.5+H.p))*(.045+P*.3),B=H.y+q;S.rotation.set(0,0,Math.sin(I*2+H.p)*.05),S.scale.setScalar(H.s),S.position.set(H.x,B,H.z),S.updateMatrix(),_.setMatrixAt(O,S.matrix),S.position.y=B+.68*H.s,S.updateMatrix(),p.setMatrixAt(O,S.matrix);let X=Math.max(V,P*.9*(.6+.4*Math.sin(I*9+H.p)));for(let $=0;$<2;$++){let oe=$?1:-1;S.position.set(H.x+oe*(.3+.06*X),B+_n(.02,.72,X),H.z+.12),S.rotation.set(0,0,-oe*_n(.25,-.3,X)),S.scale.setScalar(H.s),S.updateMatrix(),m.setMatrixAt(O*2+$,S.matrix)}}_.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0,M.offset.x=I*.035,E.forEach((O,H)=>{O.t-=N*(1+P*2.5),O.t<0&&(O.t=.5+Math.random()*2.6,O.q=1,O.p=y[Math.random()*g|0]),O.q*=Math.pow(9e-4,N),S.rotation.set(0,0,0),S.position.set(O.p?O.p.x:0,O.p?O.p.y+.9:-50,O.p?O.p.z+.5:0),S.scale.setScalar(O.q>.03?.4+O.q*2.1:0),S.updateMatrix(),R.setMatrixAt(H,S.matrix)}),R.instanceMatrix.needsUpdate=!0}})}if(!n(4))s();else{let f=l({teinte:"#1a2a8a",k:.42,clair:1.25,sol:"#8ea2e8",neige:1,vitre:["#ffd27a","#ffb84a"],allume:.9,volets:["#c91817","#2f5fa7","#1c8a4a"]},["#f3e6cf","#e8cfa2","#d9def0","#eac7ae"]),d=c(f.g,Array.from({length:40},()=>[_n(-15,14,dn()),_n(4,9,dn()),-16,.5+dn()]),["#fff","#cfdcff"],.2),u=of(e,innerWidth<768?5:8,()=>[_n(hi?-4:-9,hi?4.5:9,Math.random()),_n(4.1,hi?5.2:5.9,Math.random()),-13.5],hi?1.25:1.7);f.g.add(u.m),r.push({...f,maj:(g,_)=>{d(g),u.maj(_,!0)}})}if(!n(5))s();else{let f=new tt;i.add(f);let d=document.createElement("canvas");d.width=2048,d.height=1024;let u=d.getContext("2d");u.fillStyle="#fff8ea",u.fillRect(0,0,2048,1024),u.fillStyle="#c91817",u.textAlign="center",[512,1536].forEach(v=>{u.font='400 70px Titre,"Arial Black",Arial',u.fillText("★ ★ ★",v,330),u.font='400 92px Titre,"Arial Black",Arial',u.fillText("40+",v,760)}),u.fillStyle="rgba(120,90,40,.22)",u.fillRect(0,509,2048,5);let g=new wi(d);g.colorSpace=Cn,g.anisotropy=8;let _=new me(new $t(hi?3.5:3.75,64,48),new Pn({map:g,color:"#4d473d",roughness:.8,emissive:"#fff3dc",emissiveMap:g,emissiveIntensity:.72}));_.position.set(hi?0:.1,hi?2.5:2.35,-9),_.rotation.set(.12,-zn/2,-.2),f.add(_);let p=new me(new Gt(17,17),new Wt({map:e,transparent:!0,opacity:.32,depthWrite:!1,blending:Dn,color:"#ff5a3c"}));p.position.set(0,2.4,-13),f.add(p);let m=c(f,Array.from({length:40},()=>[_n(-14,10,dn()),_n(-.2,7.5,dn()),_n(-8,-11.5,dn()),.5+dn()]),["#ff5a3c","#ffd9a0","#c91817"],.7);r.push({g:f,E:[],maj:v=>{m(v*.6),_.rotation.y=-zn/2+Math.sin(v*.25)*.35,_.position.y=(hi?2.5:2.35)+Math.sin(v*.7)*.06}})}return r.forEach(f=>f.g.visible=!1),{M:r,maj(f,d,u,g,_,p){r.forEach((m,v)=>{let S=v===f,y=v===u.n;if(m.g.visible=S&&d>=0||y&&u.q<.7,!m.g.visible)return;let T=y&&!S?1-qs(u.q/.55):1;if(m.E.length){m.g.position.y=S?-(1-qs(d/.5))*2.2:-(1-T)*4;let M=S&&d>1.7;m.F.visible=M,m.E.forEach(x=>{if(x.visible=!M,M)return;let b=x.userData,R=S?qs((d-b.d)/.75):T,E=S?Math.max(.001,b_(R)):Math.max(.001,R);x.scale.set(b.s*(.6+.4*Math.min(1,E)),b.s*E,b.s),x.rotation.x=S?-(1-R)*.9:0})}else m.g.position.y=S?-(1-Math.pow(qs(d/.9),.5))*5:-(1-T)*6;m.maj&&m.maj(g,_,p,d)})}}}var Za=class i extends me{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Be(t.color):new Be(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ri,f=new F,d=new F,u=new F,g=new Et,_=new F(0,0,-1),p=new Nt,m=new F,v=new F,S=new Nt,y=new Et,T=new un(r,a,{samples:c,type:Sn}),M=new In({name:l.name!==void 0?l.name:"unspecified",uniforms:tc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(x,b,R){let E=this.getReflectionCamera(R);if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(R.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),g.extractRotation(R.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(u),v.subVectors(d,_),v.reflect(f).negate(),v.add(d),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(f),E.lookAt(v),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-R.far,S.w=1):(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-1,S.w=(1+N.elements[10])/N.elements[14]),p.multiplyScalar(2/p.dot(S)),N.elements[2]=p.x,N.elements[6]=p.y,E.isOrthographicCamera?(N.elements[10]=p.z-o,N.elements[14]=p.w-1):(N.elements[10]=p.z+1-o,N.elements[14]=p.w),n.visible=!1;let P=x.getRenderTarget(),O=x.xr.enabled,H=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=O,x.shadowMap.autoUpdate=H,x.setRenderTarget(P);let K=R.viewport;K!==void 0&&x.state.viewport(K),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};Za.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function cf(i,e,t){let n={type:Sn,depthBuffer:!0},s={type:Sn,depthBuffer:!1},r=new un(4,4,n),a=new un(4,4,s),o=new un(4,4,s),l=new un(4,4,s),c=new un(4,4,s),h=new Oi,f=new Pr(-1,1,1,-1,0,1),d=new me(new Gt(2,2));d.frustumCulled=!1,h.add(d);let u="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",g=(P,O,H={})=>new In({uniforms:P,vertexShader:u,fragmentShader:"varying vec2 v;"+O,depthTest:!1,depthWrite:!1,blending:es,...H}),_=g({t:{value:null},d:{value:new ue}},"uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,v)*.1474;float w[6];w[0]=.1370;w[1]=.1101;w[2]=.0764;w[3]=.0458;w[4]=.0237;w[5]=.0106;for(int i=0;i<6;i++){vec2 o=d*float(i+1);s+=(texture2D(t,v+o)+texture2D(t,v-o))*w[i];}gl_FragColor=s/.9546;}"),p=g({t:{value:null}},"uniform sampler2D t;void main(){vec4 c=texture2D(t,v);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*smoothstep(.72,1.25,l),0.);}"),m=g({t:{value:null},h:{value:null},k:{value:.8}},`uniform sampler2D t,h;uniform float k;void main(){vec4 c=texture2D(t,v);vec3 b=texture2D(h,v).rgb*k;float a=clamp(c.a,0.,1.);vec3 r=c.rgb/max(a,.001);gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a+b*.55,a);}`,{blending:La,blendSrc:fl,blendDst:Vs,transparent:!0}),v=(P,O)=>{d.material=P,i.setRenderTarget(O),i.render(h,f)},S=4,y=4,T=new Za(new Gt(7,8.5),{textureWidth:448,textureHeight:224,clipBias:.002,multisample:0,shader:{name:"reflet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 p;void main(){u=textureMatrix*vec4(position,1.);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 u;varying vec3 p;void main(){vec2 q=u.xy/u.w;vec4 c=vec4(0.);for(int i=-4;i<=4;i++)c+=texture2D(tDiffuse,q+vec2(mod(float(i),2.)*.0036-.0018,float(i)*.0044));c/=9.;gl_FragColor=vec4(c.rgb/max(c.a,.001),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=c.a*.3;}`}});T.material.transparent=!0,T.material.depthWrite=!1,T.rotation.x=-Math.PI/2,T.position.set(0,.006,-1.25),T.renderOrder=1,e.add(T);let M=T.onBeforeRender,x=0,b=null,R=!0;T.onBeforeRender=(...P)=>{R&&M.apply(T,P)};let E=new In({vertexShader:"attribute vec3 g;varying vec3 u;void main(){u=g;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec3 u;void main(){gl_FragColor=vec4(0.,0.,0.,u.z<0.?1.-smoothstep(0.,1.,u.x):clamp(length(u.xy-vec2(u.z))-u.z+.5,0.,1.));}",depthTest:!1,depthWrite:!1,transparent:!0,blending:La,blendSrc:Da,blendDst:Vs,blendSrcAlpha:Da,blendDstAlpha:Vs}),I=new Oi,N=new me(new Ot,E);return N.frustumCulled=!1,I.add(N),{A:r,mir:T,async prets(){let P=[];for(let[O,H]of[[_,a],[p,l],[m,null]])d.material=O,i.setRenderTarget(H),P.push(i.compileAsync(h,f));P.push(i.compileAsync(I,f)),i.setRenderTarget(null),T.visible&&P.push(i.compileAsync(T,t,e)),await Promise.all(P)},async amorce(P){e.updateMatrixWorld();let O=T.visible,H=[],K=e.children.filter(q=>!q.isLight&&q!==T);e.traverse(q=>{q.isLight||q===e||q===T||(H.push([q,q.visible,q.frustumCulled]),q.visible=!0,q.frustumCulled=!1)}),K.forEach(q=>q.visible=!1),T.visible=!1;let V=T.getRenderTarget();for(let q of K){let B=0;q.traverse(X=>{(X.isMesh||X.isSprite)&&(B|=X.layers.mask)}),B&&(q.visible=!0,B&2?(i.shadowMap.autoUpdate=!1,t.layers.set(1),i.setRenderTarget(r),i.render(e,t)):(i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),i.render(e,t),O&&(i.shadowMap.autoUpdate=!1,t.layers.set(0),i.setRenderTarget(V),i.render(e,t))),q.visible=!1,await P())}H.forEach(([q,B,X])=>{q.visible=B,q.frustumCulled=X});for(let[q,B]of[[_,a],[p,l],[m,null]])q.uniforms.t.value=r.texture,v(q,B);i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),T.visible=O,O&&(i.render(e,t),await P())},reflet:!0,coins:null,x0:0,x1:0,taille(P,O,H,K,V=0){this.W=P,this.H=O,this.DB=V,this.pr=H;let q=H*(K?.5:.46);this.nb=O*q,b=null,S=Math.max(4,P*q|0),y=Math.max(4,(O+V)*q|0),r.setSize(S,y),a.setSize(S,y),o.setSize(S,y),l.setSize(S>>2,y>>2),c.setSize(S>>2,y>>2),T.visible=!K&&this.reflet,this.x0=K||P<1e3?0:.2*P,this.x1=.36*P,this.forme()},forme(){let P=[],O=[],H=[],K=this.H+this.DB,V=(q,B,X,$,oe)=>{let j=P.length/3;[[0,0],[1,0],[0,1],[1,1]].forEach(U=>{P.push((q+U[0]*X)/this.W*2-1,(B+U[1]*$)/K*2-1,0),O.push(...oe(...U))}),H.push(j,j+1,j+2,j+2,j+1,j+3)};this.x0&&V(this.x0,0,this.x1-this.x0,K,(q,B)=>[q,B,-1]),(this.coins||[]).forEach((q,B)=>{if(!q)return;let X=B===0||B===3,$=B<2,oe=q*this.pr;V(X?0:this.W-q,$?this.H-q:0,q,q,(j,U)=>[(X?j:1-j)*oe,($?1-U:U)*oe,oe])}),this.gomme=P.length>0,N.geometry.dispose(),N.geometry=new Ot,this.gomme&&(N.geometry.setAttribute("position",new lt(P,3)),N.geometry.setAttribute("g",new lt(O,3)),N.geometry.setIndex(H))},rendre(P,O,H,K){e.updateMatrixWorld();let V=T.visible,q=K||!b,B=(++x&1)===1,X=this.x0,$=X/this.W;i.setScissorTest(!1),i.autoClear=!0,R=q||!B,T.visible=!1,i.shadowMap.autoUpdate=!1,t.layers.set(1);for(let U of[r,a,o])U.scissor.set($*S|0,0,S,y),U.scissorTest=$>0;i.setRenderTarget(r),i.render(e,t),b=r.texture;let oe=Math.max(.3,P*this.nb/430);if(oe&&(_.uniforms.t.value=b,_.uniforms.d.value.set(oe/S,0),v(_,a),_.uniforms.t.value=a.texture,_.uniforms.d.value.set(0,oe/y),v(_,o),b=o.texture),q||B){p.uniforms.t.value=r.texture,v(p,l);for(let U=0;U<2;U++)_.uniforms.t.value=l.texture,_.uniforms.d.value.set((1+U*1.3)/(S>>2),0),v(_,c),_.uniforms.t.value=c.texture,_.uniforms.d.value.set(0,(1+U*1.3)/(y>>2)),v(_,l)}m.uniforms.t.value=b,m.uniforms.h.value=l.texture,m.uniforms.k.value=O,i.setRenderTarget(null),i.clear(),i.autoClear=!1;let j=Math.floor(this.H*this.pr)/this.pr;i.setScissor(X,0,this.W-X,j),i.setScissorTest(!0),v(m,null),i.setScissor(X,0,this.W-X,H?j:this.H+this.DB),i.clearDepth(),T.visible=V,i.shadowMap.autoUpdate=q||B,t.layers.set(0),t.layers.enable(3),i.render(e,t),this.gomme&&(i.setScissorTest(!1),i.shadowMap.autoUpdate=!1,i.render(I,f)),i.setScissorTest(!1),i.autoClear=!0,i.shadowMap.autoUpdate=!0}}}var hf={0:{x:[0,.71],e:[[[.71,.655],[.71,.345],[.7097,.336],[.7082,.3116],[.7059,.2937],[.7013,.2696],[.6968,.2522],[.6891,.2289],[.6825,.2123],[.672,.19],[.6635,.1746],[.6502,.1536],[.64,.1395],[.6241,.1202],[.6124,.1076],[.5942,.0903],[.5812,.0792],[.561,.0642],[.5468,.0549],[.5249,.0422],[.5099,.0347],[.4865,.0247],[.4709,.0191],[.4464,.0118],[.4304,.008],[.4051,.0036],[.3888,.0017],[.3632,2e-4],[.3468,2e-4],[.3212,.0017],[.3049,.0036],[.2796,.008],[.2636,.0118],[.2391,.0191],[.2235,.0247],[.2001,.0347],[.1851,.0422],[.1632,.0549],[.149,.0642],[.1288,.0792],[.1158,.0903],[.0976,.1076],[.0859,.1202],[.07,.1395],[.0598,.1536],[.0465,.1746],[.038,.19],[.0275,.2123],[.0209,.2289],[.0132,.2522],[.0087,.2696],[.0041,.2937],[.0018,.3116],[3e-4,.336],[0,.345],[0,.655],[3e-4,.664],[.0018,.6884],[.0041,.7063],[.0087,.7304],[.0132,.7478],[.0209,.7711],[.0275,.7877],[.038,.81],[.0465,.8254],[.0598,.8464],[.07,.8605],[.0859,.8798],[.0976,.8924],[.1158,.9097],[.1288,.9208],[.149,.9358],[.1632,.9451],[.1851,.9578],[.2001,.9653],[.2235,.9753],[.2391,.9809],[.2636,.9882],[.2796,.992],[.3049,.9964],[.3212,.9983],[.3468,.9998],[.3632,.9998],[.3888,.9983],[.4051,.9964],[.4304,.992],[.4464,.9882],[.4709,.9809],[.4865,.9753],[.5099,.9653],[.5249,.9578],[.5468,.9451],[.561,.9358],[.5812,.9208],[.5942,.9097],[.6124,.8924],[.6241,.8798],[.64,.8605],[.6502,.8464],[.6635,.8254],[.672,.81],[.6825,.7877],[.6891,.7711],[.6968,.7478],[.7013,.7304],[.7059,.7063],[.7082,.6884],[.7097,.664]],[[.425,.6505],[.4243,.6614],[.4231,.6677],[.421,.674],[.4181,.6802],[.4142,.6863],[.4095,.6921],[.4038,.6975],[.3972,.7024],[.3899,.7066],[.3818,.7101],[.3732,.7127],[.3642,.7142],[.355,.7148],[.3458,.7142],[.3368,.7127],[.3282,.7101],[.3201,.7066],[.3128,.7024],[.3062,.6975],[.3005,.6921],[.2958,.6863],[.2919,.6802],[.289,.674],[.2869,.6677],[.2857,.6614],[.285,.6505],[.285,.3495],[.2857,.3386],[.2869,.3323],[.289,.326],[.2919,.3198],[.2958,.3137],[.3005,.3079],[.3062,.3025],[.3128,.2976],[.3201,.2934],[.3282,.2899],[.3368,.2873],[.3458,.2858],[.355,.2852],[.3642,.2858],[.3732,.2873],[.3818,.2899],[.3899,.2934],[.3972,.2976],[.4038,.3025],[.4095,.3079],[.4142,.3137],[.4181,.3198],[.421,.326],[.4231,.3323],[.4243,.3386],[.425,.3495]]],i:[[[.6725,.655],[.6725,.345],[.6723,.3383],[.6707,.3139],[.6691,.3008],[.6644,.2767],[.6611,.2639],[.6535,.2406],[.6486,.2284],[.6381,.2061],[.6318,.1946],[.6185,.1737],[.611,.1633],[.5952,.144],[.5865,.1347],[.5683,.1174],[.5587,.1093],[.5385,.0942],[.5281,.0874],[.5062,.0747],[.4951,.0692],[.4717,.0592],[.4602,.055],[.4357,.0477],[.4239,.0449],[.3987,.0405],[.3867,.0392],[.361,.0377],[.349,.0377],[.3233,.0392],[.3113,.0405],[.2861,.0449],[.2743,.0477],[.2498,.055],[.2383,.0592],[.2149,.0692],[.2038,.0747],[.1819,.0874],[.1715,.0942],[.1513,.1093],[.1417,.1174],[.1235,.1347],[.1148,.144],[.099,.1633],[.0915,.1737],[.0782,.1946],[.0719,.2061],[.0614,.2284],[.0565,.2406],[.0489,.2639],[.0456,.2767],[.0409,.3008],[.0393,.3139],[.0377,.3383],[.0375,.345],[.0375,.655],[.0377,.6617],[.0393,.6861],[.0409,.6992],[.0456,.7233],[.0489,.7361],[.0565,.7594],[.0614,.7716],[.0719,.7939],[.0782,.8054],[.0915,.8263],[.099,.8367],[.1148,.856],[.1235,.8653],[.1417,.8826],[.1513,.8907],[.1715,.9058],[.1819,.9126],[.2038,.9253],[.2149,.9308],[.2383,.9408],[.2498,.945],[.2743,.9523],[.2861,.9551],[.3113,.9595],[.3233,.9608],[.349,.9623],[.361,.9623],[.3867,.9608],[.3987,.9595],[.4239,.9551],[.4357,.9523],[.4602,.945],[.4717,.9408],[.4951,.9308],[.5062,.9253],[.5281,.9126],[.5385,.9058],[.5587,.8907],[.5683,.8826],[.5865,.8653],[.5952,.856],[.611,.8367],[.6185,.8263],[.6318,.8054],[.6381,.7939],[.6486,.7716],[.6535,.7594],[.6611,.7361],[.6644,.7233],[.6691,.6992],[.6707,.6861],[.6723,.6617]],[[.4625,.6517],[.4616,.6661],[.4595,.6771],[.4559,.6879],[.451,.6984],[.4447,.7083],[.437,.7177],[.428,.7262],[.4179,.7338],[.4067,.7402],[.3946,.7454],[.3818,.7492],[.3685,.7515],[.355,.7523],[.3415,.7515],[.3282,.7492],[.3154,.7454],[.3033,.7402],[.2921,.7338],[.282,.7262],[.273,.7177],[.2653,.7083],[.259,.6984],[.2541,.6879],[.2505,.6771],[.2484,.6661],[.2475,.6517],[.2475,.3483],[.2484,.3339],[.2505,.3229],[.2541,.3121],[.259,.3016],[.2653,.2917],[.273,.2823],[.282,.2738],[.2921,.2662],[.3033,.2598],[.3154,.2546],[.3282,.2508],[.3415,.2485],[.355,.2477],[.3685,.2485],[.3818,.2508],[.3946,.2546],[.4067,.2598],[.4179,.2662],[.428,.2738],[.437,.2823],[.4447,.2917],[.451,.3016],[.4559,.3121],[.4595,.3229],[.4616,.3339],[.4625,.3483]]],b:[[.5675,.655],[.544,.7473],[.4804,.8182],[.3921,.854],[.2969,.8495],[.2125,.8051],[.1568,.7278],[.1425,.6335],[.1425,.5373],[.1425,.4412],[.1425,.345],[.166,.2527],[.2296,.1818],[.3179,.146],[.4131,.1505],[.4975,.1949],[.5532,.2722],[.5675,.3665],[.5675,.4627],[.5675,.5588]]},2:{x:[.0045,.7225],e:[[[.017,.7615],[.0233,.7791],[.0338,.8036],[.0424,.8202],[.056,.8431],[.0666,.8585],[.0832,.8794],[.0958,.8933],[.1149,.9118],[.1292,.9239],[.1506,.9398],[.1663,.9499],[.1896,.9628],[.2065,.9708],[.2313,.9805],[.2492,.9862],[.275,.9926],[.2935,.9959],[.3199,.9989],[.3386,.9998],[.3652,.9992],[.3839,.9976],[.4102,.9936],[.4285,.9895],[.4541,.9821],[.4717,.9757],[.4961,.965],[.5127,.9563],[.5354,.9425],[.5508,.9317],[.5715,.915],[.5853,.9023],[.6036,.883],[.6156,.8687],[.6313,.8471],[.6413,.8313],[.6541,.8079],[.6619,.7909],[.6714,.7661],[.677,.7482],[.6832,.7223],[.6863,.7038],[.6891,.6773],[.6898,.6586],[.689,.632],[.6873,.6133],[.6831,.587],[.6789,.5688],[.6712,.5433],[.6647,.5257],[.6537,.5014],[.6367,.473],[.5829,.4031],[.5772,.3962],[.4843,.29],[.58,.29],[.6023,.2882],[.624,.283],[.6447,.2745],[.6638,.2628],[.6808,.2483],[.6953,.2313],[.707,.2122],[.7155,.1915],[.7207,.1698],[.7225,.1475],[.7207,.1252],[.7155,.1035],[.707,.0828],[.6953,.0637],[.6808,.0467],[.6638,.0322],[.6447,.0205],[.624,.012],[.6023,.0068],[.58,.005],[.1475,.005],[.1252,.0068],[.1035,.012],[.0828,.0205],[.0637,.0322],[.0467,.0467],[.0322,.0637],[.0205,.0828],[.012,.1035],[.0068,.1252],[.005,.1475],[.0068,.1698],[.012,.1915],[.0205,.2122],[.0322,.2313],[.0467,.2483],[.2259,.4274],[.3598,.5805],[.4007,.6336],[.4009,.6341],[.4032,.6417],[.4044,.6494],[.4046,.6572],[.4038,.665],[.402,.6727],[.3992,.68],[.3955,.6869],[.3908,.6932],[.3854,.6989],[.3793,.7039],[.3726,.7079],[.3654,.7111],[.3579,.7133],[.3501,.7145],[.3423,.7146],[.3345,.7138],[.3269,.7119],[.3196,.709],[.3127,.7052],[.3064,.7005],[.3007,.6951],[.2959,.6889],[.2919,.6822],[.2887,.675],[.2841,.6584],[.2763,.6374],[.2654,.6179],[.2515,.6003],[.2351,.5852],[.2165,.5727],[.1962,.5634],[.1747,.5573],[.1525,.5547],[.1301,.5556],[.1082,.56],[.0872,.5677],[.0677,.5786],[.0502,.5925],[.035,.6089],[.0226,.6275],[.0132,.6478],[.0072,.6693],[.0045,.6916],[.0054,.7139],[.0098,.7358]]],i:[[[.0531,.7513],[.0577,.7643],[.0683,.7887],[.0745,.801],[.0882,.8239],[.096,.8352],[.1126,.8561],[.1218,.8663],[.141,.8849],[.1515,.8938],[.1729,.9096],[.1845,.9171],[.2078,.93],[.2203,.9359],[.245,.9456],[.2582,.9498],[.284,.9562],[.2976,.9587],[.3241,.9616],[.3379,.9623],[.3645,.9617],[.3782,.9605],[.4046,.9565],[.418,.9535],[.4436,.9461],[.4566,.9414],[.4809,.9307],[.4932,.9243],[.5159,.9104],[.5272,.9025],[.548,.8858],[.5581,.8765],[.5765,.8572],[.5853,.8466],[.601,.8251],[.6084,.8134],[.6211,.79],[.6269,.7775],[.6364,.7526],[.6405,.7394],[.6467,.7135],[.649,.6999],[.6518,.6734],[.6523,.6597],[.6516,.633],[.6503,.6193],[.646,.593],[.6429,.5796],[.6353,.5541],[.6305,.5411],[.6195,.5168],[.607,.4959],[.5532,.426],[.549,.4209],[.409,.2609],[.4042,.2558],[.401,.2525],[.58,.2525],[.5964,.2512],[.6124,.2474],[.6277,.2411],[.6417,.2324],[.6542,.2217],[.6649,.2092],[.6736,.1952],[.6799,.1799],[.6837,.1639],[.685,.1475],[.6837,.1311],[.6799,.1151],[.6736,.0998],[.6649,.0858],[.6542,.0733],[.6417,.0626],[.6277,.0539],[.6124,.0476],[.5964,.0438],[.58,.0425],[.1475,.0425],[.1311,.0438],[.1151,.0476],[.0998,.0539],[.0858,.0626],[.0733,.0733],[.0626,.0858],[.0539,.0998],[.0476,.1151],[.0438,.1311],[.0425,.1475],[.0438,.1639],[.0476,.1799],[.0539,.1952],[.0626,.2092],[.0733,.2217],[.2533,.4018],[.3888,.5566],[.4331,.6142],[.4361,.621],[.4398,.6332],[.4418,.6459],[.4422,.6587],[.4409,.6714],[.4379,.6838],[.4333,.6958],[.4272,.707],[.4197,.7173],[.4109,.7266],[.4009,.7346],[.39,.7413],[.3783,.7464],[.366,.75],[.3533,.7519],[.3406,.7522],[.3279,.7507],[.3154,.7477],[.3035,.743],[.2924,.7368],[.2821,.7292],[.2729,.7203],[.2649,.7103],[.2584,.6993],[.2533,.6875],[.248,.6686],[.2423,.6531],[.2342,.6387],[.224,.6258],[.2119,.6146],[.1982,.6055],[.1832,.5986],[.1674,.5941],[.151,.5922],[.1345,.5928],[.1184,.5961],[.1029,.6018],[.0886,.6098],[.0756,.62],[.0644,.6321],[.0553,.6458],[.0484,.6608],[.0439,.6767],[.042,.693],[.0427,.7095],[.0459,.7256]]],b:[[.1469,.6971],[.1941,.7899],[.2811,.847],[.3849,.8533],[.4782,.8072],[.5361,.7209],[.5436,.6172],[.4967,.5248],[.4296,.4438],[.3603,.3646],[.2881,.2881],[.2137,.2137],[.1591,.1475],[.2643,.1475],[.3695,.1475],[.4748,.1475],[.58,.1475]]},7:{x:[0,.7175],e:[[[.354,.715],[.1425,.715],[.1202,.7168],[.0985,.722],[.0778,.7305],[.0587,.7422],[.0417,.7567],[.0272,.7737],[.0155,.7928],[.007,.8135],[.0018,.8352],[0,.8575],[.0018,.8798],[.007,.9015],[.0155,.9222],[.0272,.9413],[.0417,.9583],[.0587,.9728],[.0778,.9845],[.0985,.993],[.1202,.9982],[.1425,1],[.575,1],[.597,.9983],[.6184,.9932],[.6388,.9849],[.6577,.9735],[.6746,.9594],[.6891,.9428],[.7009,.9242],[.7097,.904],[.7153,.8827],[.7175,.8607],[.7163,.8387],[.7117,.8172],[.7038,.7966],[.6405,.6625],[.5539,.4509],[.494,.2666],[.4707,.1202],[.4655,.0984],[.4569,.0778],[.4453,.0587],[.4307,.0417],[.4137,.0272],[.3947,.0155],[.374,.007],[.3522,.0017],[.33,0],[.3077,.0018],[.2859,.007],[.2653,.0156],[.2462,.0272],[.2292,.0418],[.2147,.0588],[.203,.0778],[.1945,.0985],[.1892,.1203],[.1875,.1425],[.1893,.1648],[.2143,.3223],[.2195,.344],[.2845,.544],[.2881,.554]]],i:[[[.4098,.7525],[.1425,.7525],[.1261,.7538],[.1101,.7576],[.0948,.7639],[.0808,.7726],[.0683,.7833],[.0576,.7958],[.0489,.8098],[.0426,.8251],[.0388,.8411],[.0375,.8575],[.0388,.8739],[.0426,.8899],[.0489,.9052],[.0576,.9192],[.0683,.9317],[.0808,.9424],[.0948,.9511],[.1101,.9574],[.1261,.9612],[.1425,.9625],[.575,.9625],[.5912,.9612],[.607,.9575],[.622,.9514],[.6359,.943],[.6484,.9326],[.6591,.9204],[.6678,.9067],[.6743,.8918],[.6783,.8761],[.68,.8599],[.6791,.8437],[.6757,.8278],[.6699,.8126],[.6061,.6777],[.5187,.4638],[.4574,.2754],[.4337,.126],[.4298,.11],[.4235,.0948],[.4149,.0808],[.4042,.0682],[.3917,.0575],[.3776,.0489],[.3624,.0426],[.3464,.0388],[.33,.0375],[.3135,.0388],[.2975,.0427],[.2823,.049],[.2683,.0576],[.2557,.0683],[.245,.0808],[.2364,.0949],[.2301,.1101],[.2263,.1261],[.225,.1425],[.2263,.159],[.2513,.3165],[.2551,.3325],[.3201,.5325],[.3228,.5398]]],b:[[.1425,.8575],[.2509,.8575],[.3592,.8575],[.4676,.8575],[.5746,.8566],[.5283,.7586],[.4852,.6593],[.4441,.559],[.4062,.4575],[.3727,.3545],[.347,.2495],[.33,.1425]]}};var uf="data:image/webp;base64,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";var cc=class extends Oi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yn;e.deleteAttribute("uv");let t=new Pn({side:Ln}),n=new Pn,s=new Ms(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new on(e,n,6),o=new Ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(e,zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(e,zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new me(e,zr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new me(e,zr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new me(e,zr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new me(e,zr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zr(i){return new vi({color:0,emissive:16777215,emissiveIntensity:i})}var He=(i,e,t)=>new F(i,e,t),Ze=Math.PI,Bt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qt=(i,e,t)=>i+(e-i)*t,Hi=i=>1-Math.pow(1-i,3);var df=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),I_=i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375,je=(i,e=.5,{sheen:t=0,...n}={})=>new li({color:i,roughness:e,...n,sheen:n.sheenColor?t:0}),Yh={},P_=(i,e)=>{let t=i+"|"+e;if(Yh[t])return Yh[t];let n=new li({vertexColors:!0,roughness:1,metalness:1,side:e});return i&&(n.clearcoat=1),n.onBeforeCompile=s=>{s.vertexShader=`attribute vec4 pbr;varying vec4 vP;
`+s.vertexShader.replace("void main() {","void main() {vP=pbr;"),s.fragmentShader=`varying vec4 vP;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vP.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vP.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(i?"material.clearcoat=vP.z;material.clearcoatRoughness=min(max(vP.w,.0525)+geometryRoughness,1.);":""))},n.customProgramCacheKey=()=>"uni"+t,Yh[t]=n},L_=i=>(i.isMeshPhysicalMaterial||i.isMeshStandardMaterial)&&!i.map&&!i.bumpMap&&!i.transparent&&!(i.sheen>0)&&!(i.emissive.getHex()&&i.emissiveIntensity)&&i.envMapIntensity===1,D_=[];function Kt(i,e){e=(e||i.children).filter(n=>n.isMesh&&!n.isInstancedMesh&&!Array.isArray(n.material));let t=new Map;return e.forEach(n=>{let s=n.material,r=L_(s)?"u"+s.side:s;t.has(r)?t.get(r).push(n):t.set(r,[n])}),t.forEach((n,s)=>{if(n.length<2)return;let r=typeof s=="string",a=r&&n.some(h=>h.material.clearcoat>0),o=!r&&(n[0].material.map||n[0].material.bumpMap),l=n.map(h=>{h.updateMatrix();let f=h.matrix.clone();for(let _=h.parent;_&&_!==i;_=_.parent)_.updateMatrix(),f.premultiply(_.matrix);let d=h.geometry,u=new Ot,g=d.attributes.position.count;if(u.setAttribute("position",d.attributes.position.clone()),u.setAttribute("normal",d.attributes.normal.clone()),o&&u.setAttribute("uv",d.attributes.uv.clone()),u.setIndex(d.index?[...d.index.array]:[...Array(g).keys()]),u.applyMatrix4(f),r){let _=h.material,p=new Float32Array(g*3),m=new Float32Array(g*4);for(let v=0;v<g;v++)p[v*3]=_.color.r,p[v*3+1]=_.color.g,p[v*3+2]=_.color.b,m[v*4]=_.roughness,m[v*4+1]=_.metalness,m[v*4+2]=_.clearcoat||0,m[v*4+3]=_.clearcoatRoughness||0;u.setAttribute("color",new hn(p,3)),u.setAttribute("pbr",new hn(m,4))}return D_.push([h,h.matrix.clone(),i,h.material,JSON.stringify([h.material.color,h.material.roughness,h.material.emissiveIntensity])]),u}),c=new me(Ya(l),r?P_(a,n[0].material.side):s);c.castShadow=n.some(h=>h.castShadow),c.receiveShadow=n.some(h=>h.receiveShadow),c.layers.mask=n[0].layers.mask,n.forEach(h=>{h.parent.remove(h),h.geometry.dispose()}),i.add(c)}),i}var hc=(...i)=>i.forEach(e=>e.traverse(t=>{t.castShadow=!1,t.layers.set(3)})),Wi=()=>je("#ffc23d",.2,{metalness:1,envMapIntensity:3.2,emissive:"#7a4300",emissiveIntensity:.4}),N_=()=>je("#ffffff",.42,{sheen:.4}),Ys=["#c91817","#ffc533","#2e9e5b","#2f6fd0","#ff7900","#ffffff"],$h=["400","Titre"],as=i=>$h[0]+" "+i+"px "+$h[1]+',"Arial Black",Arial',rs=[{table:"#0a4f2a",rim:"#8dffb8",key:"#fff4e0",part:"neige",beam:0},{table:"#6d0a0a",rim:"#ffb199",key:"#fff0dc",part:"neige",beam:.05},{table:"#1450a8",rim:"#ffa23d",key:"#ffffff",part:"conf",beam:.16},{table:"#121212",rim:"#ff3a2e",key:"#fff1cf",part:"or",beam:.24},{table:"#10246b",rim:"#ffcf5a",key:"#fff1d6",part:"or",beam:.1},{table:"#a81210",rim:"#ff6a55",key:"#fff4e6",part:"or",beam:.16}];function uc(i,e,t,n){let s=[new ue(0,-e/2)];for(let a=0;a<=6;a++){let o=-Ze/2+a/6*Ze/2;s.push(new ue(i-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*Ze/2;s.push(new ue(i-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}s.push(new ue(0,e/2));let r=new zs(s,72);return r.rotateX(Ze/2),gt(new me(r,n))}function gt(i){return i.castShadow=!0,i.receiveShadow=!0,i}function rn(i,e,t=0,n=0,s=0,r=1,a=1,o=1){let l=gt(new me(new $t(i,...i<.13?[14,10]:i<.3?[24,16]:[32,22]),e));return l.position.set(t,n,s),l.scale.set(r,a,o),l}function Hr(i,e,t,n=40){let s=new Fs(i),r=s.computeFrenetFrames(n),a=[],o=[],l=[],c=24;for(let f=0;f<=n;f++){let d=s.getPointAt(f/n),u=e(f/n);for(let g=0;g<=c;g++){let _=g/c*2*Ze,p=r.normals[f].clone().multiplyScalar(Math.cos(_)).addScaledVector(r.binormals[f],Math.sin(_));a.push(d.x+p.x*u,d.y+p.y*u,d.z+p.z*u),o.push(p.x,p.y,p.z)}}for(let f=0;f<n;f++)for(let d=0;d<c;d++){let u=f*(c+1)+d,g=u+c+1;l.push(u,u+1,g,g,u+1,g+1)}let h=new Ot;return h.setAttribute("position",new lt(a,3)),h.setAttribute("normal",new lt(o,3)),h.setIndex(l),t.side=jt,gt(new me(h,t))}var U_=()=>new li({color:"#ffffff",roughness:.95,sheen:1,sheenRoughness:.6,sheenColor:new Be("#ffffff"),emissive:"#8a94a8",emissiveIntensity:.16});function F_(i,e,t){let n=typeof t=="function"?t:()=>t,s=gt(new on(new $t(1,8,5),U_(),i)),r=new Ht,a=o=>{let l=Math.sin(o*127.1)*43758.5;return l-Math.floor(l)};for(let o=0;o<i;o++){r.position.copy(e(o,a));let l=n(o)*(.72+a(o+.7)*.6);r.scale.set(l,l*(.8+a(o+.3)*.5),l),r.rotation.set(a(o)*6,a(o+.5)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s}function O_(i,e,t,n,s,r,a=0,o=Ze){let l=new me(new Mn(i,e,10,28,o),t);return l.position.set(n,s,r),l.rotation.z=a,l}function B_(){let i=new tt,e=je("#d81e1c",.8,{sheen:1,sheenColor:new Be("#ff8a80")});return i.add(Hr([He(0,-.02,0),He(.02,.45,0),He(.22,.86,0),He(.66,.93,.04),He(1.02,.62,.08)],t=>Qt(.72,.09,Math.pow(t,.8)),e)),i.children[0].scale.z=.68,i.add(F_(550,(t,n)=>{if(t<420){let o=t*2.39996,l=n(t)*2*Ze,c=.12*Math.sqrt(.35+.65*n(t+.9)),h=1+Math.cos(l)*c/.7;return He(Math.cos(o)*.74*h,.02+Math.sin(l)*c*1.15,Math.sin(o)*.56*h)}t-=420;let s=1-2*(t+.5)/130,r=t*2.39996,a=Math.sqrt(1-s*s);return He(1.06+Math.cos(r)*a*.165,.55+s*.165,.08+Math.sin(r)*a*.165)},t=>t<420?.062:.055)),i}function z_(){let i=new tt,e=Wi();[["#c91817",[-.42,.1,0],[-.95,.72,0],[-1.42,.62,.05],[-1.6,.18,.1]],["#ffc533",[0,.12,0],[.02,.82,.02],[.2,1.35,.05],[.62,1.45,.1]],["#2f6fd0",[.42,.1,0],[.95,.72,0],[1.42,.62,.05],[1.6,.18,.1]]].forEach(n=>{let s=n.slice(1).map(a=>He(...a));i.add(Hr([He(s[0].x*.5,-.05,0),...s],a=>Qt(.5,.07,Math.pow(a,.75)),je(n[0],.55,{sheen:1}))),i.children[i.children.length-1].scale.z=.85;let r=s[s.length-1];i.add(rn(.14,e,r.x,r.y-.06,r.z))});for(let n=0;n<14;n++){let s=n/14*2*Ze;i.add(rn(.11,e,Math.cos(s)*.8,0,Math.sin(s)*.5))}return Kt(i)}function dc(i,e,t,n,s){let r=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[f,d]=i(h/e,c/t);r.push(f,d,s),o.push(h/e,c/t)}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let f=c*(e+1)+h,d=f+e+1;a.push(f,d,f+1,d,d+1,f+1)}let l=new Ot;return l.setAttribute("position",new lt(r,3)),l.setAttribute("uv",new lt(o,2)),l.setIndex(a),l.computeVertexNormals(),n.side=jt,new me(l,n)}function os(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new wi(s);return r.anisotropy=8,n&&(r.wrapS=r.wrapT=ji,r.repeat.set(...n)),r}var Wr=i=>(i.colorSpace=Cn,i),Zh=null;function mf(){if(Zh)return Zh;let i=Wr(os(1024,1024,(r,a)=>{let o=r.createRadialGradient(400,350,60,512,512,560);o.addColorStop(0,"#ee302b"),o.addColorStop(.55,"#d51c1a"),o.addColorStop(1,"#a30e0e"),r.fillStyle=o,r.fillRect(0,0,a,a),r.fillStyle="rgba(255,255,255,.92)",r.textAlign="center",r.font=as(54),r.fillText("TT ROSENAU",512,936),r.fillRect(330,880,364,5)})),e=os(1024,1024,(r,a)=>{r.fillStyle="#808080",r.fillRect(0,0,a,a);for(let o=0,l=0;o<a;o+=15,l++)for(let c=l%2*8;c<a;c+=16)r.fillStyle="#979797",r.beginPath(),r.arc(c,o,4.4,0,7),r.fill()}),t=Wr(os(256,256,(r,a)=>{r.fillStyle="#dcaa6b",r.fillRect(0,0,a,a);for(let o=0;o<70;o++){let l=Math.random()*a;r.strokeStyle=`rgba(${Math.random()<.5?"120,70,25":"255,225,170"},${.1+Math.random()*.2})`,r.lineWidth=1+Math.random()*3,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+9,80,l-9,170,l+3,a),r.stroke()}},[1.6,1.6])),n=os(64,64,r=>{let a=r.createRadialGradient(32,32,4,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}),s=os(64,64,r=>{r.fillStyle="#555",r.fillRect(0,0,64,64),r.strokeStyle="#ddd",r.lineWidth=9,r.lineCap="round";for(let a=0;a<4;a++)r.beginPath(),r.moveTo(a*16+2,18),r.lineTo(a*16+8,46),r.lineTo(a*16+14,18),r.stroke()},[26,4]);return Zh={gomme:i,picots:e,bois:t,joue:n,maille:s}}var Zs=(i,e,t,n,s,r=0,a=0,o=0)=>{let l=gt(new me(new gs(e,i,6,14),t));return l.position.set(n,s,r),l.rotation.set(o,0,a),l};function G_(i){let n=new Ot,s=new Float32Array(663),r=new Float32Array(s.length),a=[];for(let u=0;u<16;u++)for(let g=0;g<12;g++){let _=u*13+g,p=_+12+1;a.push(_,_+1,p,p,_+1,p+1)}n.setAttribute("position",new hn(s,3)),n.setAttribute("normal",new hn(r,3)),n.setIndex(a),i.side=jt;let o=gt(new me(n,i));o.frustumCulled=!1;let l=He(0,0,0),c=He(0,0,0),h=He(0,0,0),f=He(0,0,0),d=He(0,0,1);return o.userData.maj=(u,g,_)=>{for(let p=0;p<=16;p++){let m=p/16,v=1-m;l.set(0,0,0).addScaledVector(u,v*v).addScaledVector(g,2*v*m).addScaledVector(_,m*m),c.set(0,0,0).addScaledVector(u,-2*v).addScaledVector(g,2*(v-m)).addScaledVector(_,2*m).normalize(),h.crossVectors(c,d).normalize(),f.crossVectors(c,h);let S=Qt(.1,.078,m);for(let y=0;y<=12;y++){let T=y/12*2*Ze,M=Math.cos(T),x=Math.sin(T),b=(p*13+y)*3;for(let R=0;R<3;R++){let E=h.getComponent(R)*M+f.getComponent(R)*x;r[b+R]=E,s[b+R]=l.getComponent(R)+E*S}}}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0},o}function k_(i,e){let t=new tt,n=je("#ffffff",.55,{sheen:.6}),s=new tt;t.add(s),s.scale.setScalar(1.22),s.add(rn(.17,n,0,.03,0,1.02,1.05,.72)),e==="ouverte"?([-1,0,1].forEach(o=>s.add(Zs(.13,.062,n,o*.115,.23-Math.abs(o)*.03,0,-o*.24))),s.add(Zs(.1,.06,n,-i*.19,.05,.03,i*.95))):([-1.5,-.5,.5,1.5].forEach(o=>s.add(rn(.07,n,e==="pouce"?-i*.02:o*.078,e==="pouce"?.03+o*.075:.13,.1,e==="pouce"?1.7:1,1,1))),s.add(e==="pouce"?Zs(.15,.066,n,0,.26,.03,i*.1):Zs(.1,.055,n,-i*.05,.03,.15,i*1.25)));let r=gt(new me(new Mn(.115,.055,12,28),n));r.rotation.x=Ze/2,r.position.y=-.15,s.add(r);let a=new me(new Mn(.12,.026,10,28),je("#c91817",.5));return a.rotation.x=Ze/2,a.position.y=-.225,s.add(a),Kt(s),t}function V_(i){let e=new tt,t=je("#d11917",.32,{clearcoat:1,clearcoatRoughness:.15}),n=je("#ffffff",.5);e.add(rn(.24,t,0,.19,.07,.9,.74,1.3),rn(.19,n,0,.14,.29,.98,.62,.78));let s=gt(new me(new Bn(.45,.1,.72,5,.05),n));s.position.set(0,.05,.1),e.add(s);let r=new me(new yn(.455,.022,.725),je("#c91817",.5));r.position.set(0,.06,.1),e.add(r),[0,1,2].forEach(o=>e.add(Zs(.13,.018,n,0,.355-o*.035,.05+o*.075,Ze/2+(o%2?.2:-.2))));let a=gt(new me(new Mn(.125,.05,12,28),n));return a.rotation.x=Ze/2,a.position.set(0,.34,-.05),e.add(a),Kt(e),e.position.x=i,e}function gf(i,e,t,n){let s=new Yn;for(let r=0;r<10;r++){let a=r/10*2*Ze+Ze/2,o=r%2?e:i;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return gt(new me(new _i(s,{depth:t,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),n))}function Gr(i){let e=mf(),t=new tt,n=new tt;t.add(n);let s=.172,r=new li({map:e.bois,roughness:.5,clearcoat:.4,clearcoatRoughness:.3}),a=je("#161616",.4),o=je("#b51413",.5),l=je("#8d5b2a",.6),c=new tt;c.position.y=2.12,c.scale.y=1.05,n.add(c),c.add(uc(1,.15,.05,je("#dcaa6b",.5))),[-.03,.03].forEach(j=>{let U=new me(new Mn(1,.011,8,90),l);U.position.z=j,c.add(U)});let h=uc(.975,.1,.04,o);h.position.z=.11,c.add(h);let f=uc(.975,.1,.04,a);f.position.z=-.11,c.add(f);let d=new me(new Ai(.95,72),new li({map:e.gomme,bumpMap:e.picots,bumpScale:.7,roughness:.42,clearcoat:.35,clearcoatRoughness:.45}));d.position.z=.1615,d.receiveShadow=!0,c.add(d);let u=new Yn;u.moveTo(-.19,0),u.lineTo(.19,0),u.quadraticCurveTo(.24,.3,.62,.5),u.lineTo(-.62,.5),u.quadraticCurveTo(-.24,.3,-.19,0);let g=gt(new me(new _i(u,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3}),r));g.position.set(0,.98,-.06),n.add(g);let _=new Yn;_.moveTo(-.19,0),_.lineTo(.19,0),_.quadraticCurveTo(.13,.35,.15,.66),_.lineTo(-.15,.66),_.quadraticCurveTo(-.13,.35,-.19,0);let p=gt(new me(new _i(_,{depth:.22,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:6,curveSegments:16}),r));p.position.set(0,.55,-.11),n.add(p),[["#141414",-.095],["#c91817",0],["#141414",.095]].forEach(j=>{let U=new me(new Bn(.06,.6,.02,2,.008),je(j[0],.5));U.position.set(j[1],.87,.183),n.add(U)}),Kt(n,[...c.children.filter(j=>j!==d),...n.children]);let m=je("#ffffff",.8),v=[-1,1].map(j=>{let U=new tt;U.add(Zs(.26,.085,m,0,.43,0));let se=new me(new Fn(.088,.088,.045,20),je("#c91817",.7));return se.position.y=.5,U.add(se),Kt(U),U.position.x=j*.17,t.add(U),U}),S=[-1,1].map(j=>{let U=V_(j*.22);return U.rotation.y=j*.22,t.add(U),U}),y=je("#c41716",.45,{clearcoat:.4}),T={dodo:["ouverte","ouverte"],noel:["ouverte","ouverte"],bouffon:["ouverte","ouverte"],champion:["pouce","poing"],an:["ouverte","poing"],arbitre:["pouce","ouverte"]}[i],M=[0,1].map(()=>{let j=G_(y);return t.add(j),j}),x=[-1,1].map((j,U)=>{let se=k_(j,T[U]);return se.position.set(j*1.3,1.6,.35),t.add(se),se}),b=[],R=new li({color:"#0b0707",roughness:.08,clearcoat:1}),E=je("#6b3413",.25,{clearcoat:1}),I=je("#ffffff",.22,{clearcoat:.6}),N=new Wt({color:"#fff",toneMapped:!1}),P=je("#cf1d1b",.45,{clearcoat:.3}),O=je("#4a0d0a",.6);[-1,1].forEach(j=>{let U=new tt;U.position.set(j*.315,2.24,s-.01),n.add(U),U.add(rn(.265,I,0,0,0,.88,1.12,.32));let se=new tt;U.add(se),se.add(rn(.168,E,0,0,.05,.95,1.12,.27),rn(.128,R,0,0,.068,.95,1.15,.3),rn(.05,N,.055,.075,.106,1,1,.35),rn(.024,N,-.05,-.07,.108,1,1,.35));let ge=new tt;ge.scale.set(.88,1.12,.47),U.add(ge),P.side=jt;let Me=new me(new $t(.272,32,16,0,2*Ze,0,Ze/2),P);ge.add(Me);let le=new tt;{let nt=O_(.19,.03,O,0,.03,.03,Ze);nt.scale.set(1,.72,1),le.add(nt),[-.62,0,.62].forEach(We=>le.add(Zs(.055,.018,O,Math.sin(We)*.215,.03-Math.cos(We)*.165,.03,We)))}U.add(le),U.userData.scl=U.children[0],Kt(se),Kt(le),hc(se,le,ge);let Fe=Hr([He(-.17,-.02,0),He(0,.055,.02),He(.17,-.02,0)],nt=>.034*Math.sqrt(Math.max(.05,Math.sin(nt*Ze)))+.008,O,18);Fe.position.set(j*.315,2.63,s+.03),hc(Fe),n.add(Fe),b.push({e:U,pu:se,li:Me,c:le,so:Fe,x:j})});let H=new tt;H.position.set(0,1.9,0),n.add(H);let K=(j,U)=>new Pn({color:U,roughness:j}),V=j=>.045*j*j-.012,q=.33;H.add(dc((j,U)=>{let se=j*2-1;return[se*q,Qt(V(se),V(se)-.35*Math.pow(1-Math.pow(Math.abs(se),2.5),.75),U)]},34,12,K(.6,"#4a0608"),s)),H.add(dc((j,U)=>{let se=(j*2-1)*.86;return[se*q,Qt(V(se),V(se)-.075*Math.pow(1-Math.pow(Math.abs(se)/.87,6),.6),U)]},30,4,K(.3,"#ffffff"),s+.007)),H.add(dc((j,U)=>[Math.cos(j*2*Ze)*.15*U,-.268+Math.sin(j*2*Ze)*(Math.sin(j*2*Ze)<0?.07:.075)*U],28,5,K(.45,"#ff7d7a"),s+.007));let B=dc((j,U)=>[Math.cos(j*2*Ze)*.085*U,-.12+Math.sin(j*2*Ze)*.105*U],28,4,K(.6,"#4a0608"),s),X=new tt;X.position.copy(H.position),X.add(B),n.add(X),X.visible=!1,hc(H,X),[-1,1].forEach(j=>{let U=new me(new Ai(.19,28),new Wt({color:"#ff9d93",map:e.joue,transparent:!0,opacity:.75,depthWrite:!1}));U.scale.y=.8,U.position.set(j*.62,1.9,s-.003),hc(U),n.add(U)});let $={corps:n,mains:x,arms:M,pieds:S,jam:v,yeux:b,bouche:H,ob:X,k:i,coup:0,joie:0,reveil:0,bl:2,ouv:1,g:[0,0],gi:[0,0],gt:0,extra:[],m:[He(-1.2,1.5,.4),He(1.2,1.5,.4)]},oe=j=>je(j,.9,{bumpMap:e.maille,bumpScale:3,sheen:1});if(i==="dodo"||i==="noel"){let j=B_();j.position.set(.02,2.98,0),j.rotation.z=-.1,n.add(j),$.chapeau=j;let U=i==="noel"?"#1c8a4a":"#2f6fd0",se=gt(new me(new Mn(.33,.125,16,48),oe(U)));se.rotation.x=Ze/2,se.scale.set(1.12,.9,1),se.position.set(0,1.1,.02),n.add(se);let ge=new tt,Me=oe(U);[0,1].forEach(le=>{let Fe=gt(new me(new Bn(.2,.52,.09,4,.04),Me));Fe.position.set(le*.13-.02,-.27,le*.03),Fe.rotation.z=le?.28:-.05,ge.add(Fe);let nt=new me(new yn(.205,.06,.1),je("#fff",.9));nt.position.set(Fe.position.x+(le?.05:-.01),-.43,le*.03),nt.rotation.z=Fe.rotation.z,ge.add(nt)}),Kt(ge),ge.position.set(.2,1.06,.33),n.add(ge),$.bout=ge}if(i==="dodo"){let j=rn(.3,je("#ff8a1f",.35,{clearcoat:.6}),0,1.12,.6);n.add(j),$.doudou=j;let U=new me(new $t(.2,24,18),new li({color:"#dff4ff",transparent:!0,opacity:.42,roughness:.05,clearcoat:1,depthWrite:!1}));n.add(U),$.bulle=U}if(i==="bouffon"){let j=z_();j.position.set(0,2.98,0),n.add(j),$.chapeau=j;let U=new tt,se=Wi();n.add(U);for(let ge=0;ge<16;ge++){let Me=ge/16*2*Ze,le=gt(new me(new $n(.17,.42,4),je(Ys[ge%5],.55)));le.position.set(Math.cos(Me)*.42,1.06,Math.sin(Me)*.34),le.lookAt(Math.cos(Me)*4,.45,Math.sin(Me)*4),le.rotateX(Ze/2),U.add(le),U.add(rn(.045,se,Math.cos(Me)*.62,.93,Math.sin(Me)*.53))}Kt(U),$.jongle=["#ffc533","#2e9e5b","#ff7900"].map(ge=>{let Me=rn(.155,je(ge,.3,{clearcoat:.8}));return t.add(Me),Me})}if(i==="champion"){let j=(le,Fe,nt,We,ut)=>{let ht=new Yn,ce=Math.asin(le/nt),Te=Math.asin(Fe/nt);ht.absarc(0,0,nt,ce,Te,!1),ht.absarc(0,0,nt,Ze-Te,Ze-ce,!1);let ve=gt(new me(new _i(ht,{depth:We,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16}),ut));ve.position.set(0,2.12,-We/2),ve.scale.y=1.05,n.add(ve)};j(.6,.84,1.02,.4,je("#fff",.85)),j(.68,.76,1.03,.43,je("#c91817",.8));let U=new tt;U.position.set(.82,2.84,-.12),[["#fff",0],["#c91817",-.45]].forEach(le=>U.add(Hr([He(0,0,0),He(.25,-.02+le[1]*.2,-.04),He(.55,-.2+le[1]*.5,-.02)],Fe=>Qt(.05,.075,Fe),je(le[0],.85),16))),U.children.forEach(le=>le.scale.z=.45),Kt(U),n.add(U),$.noeud=U;let se=Wi();[[-1,"#141414"],[1,"#c91817"]].forEach(le=>{let Fe=gt(new me(new Bn(.09,.5,.025,2,.01),je(le[1],.7)));Fe.position.set(le[0]*.13,1.03,.27),Fe.rotation.z=le[0]*-.42,Fe.rotation.x=-.12,n.add(Fe)});let ge=new tt;ge.add(uc(.2,.06,.02,se));let Me=gf(.12,.05,.02,je("#fff3c4",.25,{metalness:.8}));Me.position.z=.03,ge.add(Me),ge.position.set(0,.76,.31),n.add(ge),$.medaille=ge}if(i==="an"){let j=J_();j.position.set(.03,2.92,0),n.add(j),$.chapeau=j;let U=new tt,se=Wi();[-1,1].forEach(Me=>{let le=rn(.19,se,Me*.2,0,0,1.15,.82,.5);le.rotation.z=Me*.18,U.add(le)}),U.add(rn(.085,je("#c91817",.35,{clearcoat:.8}),0,0,.07)),Kt(U),U.position.set(0,1.06,.27),n.add(U);let ge=$_(e);x[1].add(ge),$.cierge=ge}if(i==="arbitre"){let j=Y_();j.position.set(0,2.8,.02),j.rotation.z=-.05,n.add(j),$.chapeau=j;let U=Wi();[[-1,"#141414"],[1,"#c91817"]].forEach(Fe=>{let nt=gt(new me(new Bn(.05,.52,.022,2,.01),je(Fe[1],.7)));nt.position.set(Fe[0]*.13,1.04,.27),nt.rotation.z=Fe[0]*-.42,nt.rotation.x=-.12,n.add(nt)});let se=new tt,ge=gt(new me(new Fn(.115,.115,.12,28),U));ge.rotation.x=Ze/2,se.add(ge);let Me=gt(new me(new Bn(.2,.075,.12,3,.02),U));Me.position.set(.15,.075,0),se.add(Me);let le=new me(new Ai(.045,20),je("#3a2200",.6));le.position.z=.062,se.add(le),Kt(se),se.position.set(-.02,.72,.33),n.add(se),$.sifflet=se}return t.userData=$,t}function Jh(i,e,t,n){let s=new tt;s.add(gt(new me(new Bn(i,e,i,3,.03),je(t,.45,{clearcoat:.4}))));let r=je(n,.35,{sheen:1});return[[i*.18,e*1.02,i*1.02],[i*1.02,e*1.02,i*.18]].forEach(a=>s.add(gt(new me(new yn(...a),r)))),[-1,1].forEach(a=>{let o=gt(new me(new Mn(i*.17,i*.06,10,24),r));o.position.set(a*i*.17,e*.5+i*.13,0),o.rotation.z=a*.5,o.scale.set(1.25,.8,1.3),s.add(o)}),s.children.forEach(a=>a.position.y+=e/2),Kt(s),s.userData.tape="cadeau",s}function H_(){let i=new tt;return[[4.75,1.5,0],[4.2,1.15,.5]].forEach(e=>{let t=n=>e[0]-e[1]*(1-(n/4.6)**2)*.75;i.add(Hr([-4.6,-2.3,0,2.3,4.6].map(n=>He(n,t(n),e[2])),()=>.018,je("#fff",.7),30));for(let n=0;n<15;n++){let s=-4.2+n*.6,r=new Yn;r.moveTo(-.22,0),r.lineTo(.22,0),r.lineTo(0,-.46);let a=gt(new me(new Aa(r),je(Ys[(n+(e[2]?2:0))%5],.7,{side:jt})));a.position.set(s,t(s),e[2]),a.rotation.z=s*.05,i.add(a)}}),Kt(i)}function ff(i){let e=new tt;return i.forEach((t,n)=>{let s=(n-1)*.42,r=2.7+n%2*.45,a=rn(.36,je(t,.18,{clearcoat:1}),s,r,n%2*.2,1,1.18,1);a.userData.gonfle=1,e.add(a);let o=gt(new me(new $n(.06,.09,12),je(t,.4)));o.position.set(s,r-.45,n%2*.2),e.add(o),e.add(Hr([He(s,r-.48,n%2*.2),He(s*.7+.05,1.4,.1),He(0,.05,0)],()=>.011,je("#fff",.7),16))}),e.add(rn(.13,Wi(),0,.1,0)),Kt(e,e.children.filter(t=>!t.userData.gonfle))}function W_(){let i=new tt,e=gt(new me(new Bn(2.05,.42,1.5,4,.05),je("#c91817",.4,{clearcoat:.7})));e.position.y=.21,i.add(e);let t=gt(new me(new Bn(2.12,.07,1.57,3,.03),je("#fff",.4)));t.position.y=.42,i.add(t);let n=new me(new Gt(.36,.36),new Pn({map:Wr(os(128,128,s=>{s.font=as(120),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText("1",64,70)})),transparent:!0,roughness:.5}));return n.position.set(0,.2,.756),i.add(n),Kt(i)}function X_(){let i=new tt,e=je("#ffffff",.95,{sheen:1});return[[-.85,.36,-.35],[.8,.44,-.4],[1.35,.27,-.15],[-1.4,.24,-.2],[0,.4,-.75],[-.45,.3,-.7]].forEach(t=>i.add(rn(t[1],e,t[0],-.03,t[2],1.3,.72,1))),Kt(i)}function q_(){let i=new tt,e=Wi(),t=[[0,0],[.5,0],[.5,.1],[.3,.17],[.12,.3],[.09,.52],[.14,.6],[.42,.74],[.62,1.05],[.7,1.5],[.74,1.56],[.68,1.58],[.6,1.1],[.38,.82],[0,.76]].map(a=>new ue(...a)),n=new Fs(t.map(a=>He(a.x,a.y,0)),!1,"catmullrom",.2).getPoints(90).map(a=>new ue(Math.max(0,a.x),a.y)),s=gt(new me(new zs(n,64),e));s.material.side=jt,i.add(s),[-1,1].forEach(a=>{let o=gt(new me(new Mn(.33,.06,12,40,Ze*1.15),e));o.position.set(a*.72,1.17,0),o.rotation.z=a>0?-Ze*.56:Ze*.41,i.add(o)});let r=gt(new me(new Bn(1.15,.3,1.15,4,.05),je("#1a1a1a",.25,{clearcoat:1})));return r.position.y=-.14,i.add(r),i.add(rn(.36,N_(),0,1.72,0)),Kt(i)}function Y_(){let i=new tt,e=je("#161616",.62,{sheen:.8,sheenColor:new Be("#777")}),t=je("#d11917",.4,{clearcoat:.5}),n=gt(new me(new $t(.79,40,20,0,2*Ze,0,Ze/2),e));n.scale.set(1.02,.76,.8),i.add(n);let s=gt(new me(new Mn(.79,.035,10,60),t));s.rotation.x=Ze/2,s.scale.set(1.02,.8,1),i.add(s),i.add(rn(.66,t,0,.02,.46,1.08,.085,.86),rn(.075,t,0,.61,0,1,.6,1)),[-.7,0,.7].forEach(a=>{let o=new me(new Mn(.795,.008,6,40,Ze),je("#3a3a3a",.8));o.scale.set(1.02,.76,1),o.rotation.y=Ze/2+a;let l=new tt;l.add(o),l.scale.z=.8,i.add(l)});let r=new me(new Ai(.2,40),new Pn({map:Wr(os(256,256,a=>{a.fillStyle="#fff",a.fillRect(0,0,256,256),a.fillStyle="#c91817",a.font=as(108),a.textAlign="center",a.textBaseline="middle",a.fillText("TTR",128,136)})),roughness:.5}));return r.position.set(0,.33,.585),r.rotation.x=-.5,i.add(r),Kt(i,[...i.children,...i.children.filter(a=>a.isGroup).flatMap(a=>a.children)])}function Z_(i){let e=new tt,t=je("#141414",.35,{clearcoat:.7}),n=je("#e9e9e9",.25,{metalness:.9}),s=.98,r=1.3,a=1.62,o=gt(new me(new Bn(2.34,.14,.95,4,.05),t));o.position.y=.07,e.add(o);let l=new me(new yn(2.345,.03,.955),je("#c91817",.4));l.position.y=.1,e.add(l);let c=gt(new me(new Bn(2.24,1.66,.07,4,.03),t));c.position.set(0,.9,-.06),e.add(c);let h=(p,m,v)=>Wr(os(392,520,(S,y,T)=>{S.fillStyle=m,S.fillRect(0,0,y,T),S.fillStyle="rgba(0,0,0,.16)",[.24,.76].forEach(x=>{S.beginPath(),S.arc(y*x,30,15,0,7),S.fill()}),S.fillStyle=v,S.textAlign="center",S.textBaseline="middle";let M=Array.isArray(p)?p:[p];if(M.length>1){let x=150;for(S.font=as(x);S.measureText(M[0]).width>y-44;)x-=4,S.font=as(x);S.fillText(M[0],y/2,200),S.font=as(148),S.fillStyle="#c91817",S.fillText(M[1],y/2,368)}else{let x=380;for(S.font=as(x);S.measureText(M[0]).width>y-46;)x-=6,S.font=as(x);S.fillText(M[0],y/2,T/2+34)}})),f=i?+i.j:11,d=[];for(let p=6;p>=0;p--)d.push(h(String(((f-p-1)%31+31)%31+1),"#d11917","#ffffff"));let u=[8,9,10,11].map(p=>h(String(p),"#ffffff","#141414"));u.push(h(i?[i.m,i.h]:"9","#ffffff","#141414"));let g=[[-1,d,0],[1,u,.25]].map(([p,m,v])=>{let S=new Gt(s,r).translate(0,-r/2-.05,0),y=()=>new Pn({map:m[0],roughness:.45,side:jt}),T=gt(new me(S,y())),M=gt(new me(S,y()));return[T,M].forEach((x,b)=>{x.position.set(p*.54,a,.02+b*.02),e.add(x)}),[-.26,.26].forEach(x=>{let b=gt(new me(new Mn(.085,.017,10,24),n));b.rotation.y=Ze/2,b.position.set(p*.54+x,a,-.01),e.add(b)}),{tx:m,fixe:T,mob:M,dl:v}}),_=g.flatMap(p=>[p.fixe,p.mob]);return Kt(e,e.children.filter(p=>!_.includes(p))),e.userData={tape:"marqueur",ag:0,maj(p){let m=e.userData;m.ag+=p,g.forEach(v=>{let S=v.tx.length-1,y=Math.max(0,(m.ag-v.dl)/.19),T=Math.min(S,y|0),M=T<S?y-T:0;v.fixe.material.map=v.tx[Math.min(S,T+1)],v.mob.visible=T<S,v.mob.material.map=v.tx[T],v.mob.rotation.x=-Ze*.97*M*M*(3-2*M),v.fixe.rotation.x=T>=S?-Math.exp(-(y-S)*.75)*Math.abs(Math.sin((y-S)*1.5))*.22:0})}},e}function J_(){let i=new tt,e=new li({color:"#0b1244",roughness:.38,sheen:.25,sheenColor:new Be("#6f86ff"),clearcoat:.6,side:jt}),t=(s,r)=>{let a=gt(new me(new zs(s.map(o=>new ue(o[0],o[1])),56),r));return a.scale.z=.8,i.add(a),a};t([[0,-.02],[.98,.06],[1.04,.12],[1.02,.17],[.94,.12],[.6,.02],[.575,.1],[.56,.45],[.6,.92],[.66,1.12],[.65,1.18],[.58,1.2],[0,1.2]],e),t([[.585,.04],[.6,.05],[.585,.3],[.57,.31]],Wi());let n=gf(.2,.09,.05,Wi());return n.position.set(0,.21,.49),i.add(n),Kt(i)}function $_(i){let e=new tt,t=gt(new me(new Fn(.014,.014,.8,8),je("#d8d8d8",.3,{metalness:.8})));t.position.y=.48,e.add(t);let n=gt(new me(new Fn(.026,.026,.4,8),je("#5b5b5b",.9)));n.position.y=.66,e.add(n),Kt(e);let s=h=>new Wt({map:i.joue,color:h,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),r=[["#ffb13d",1.5],["#fff3c4",.55]].map(h=>{let f=new me(new Gt(h[1],h[1]),s(h[0]));return f.position.set(0,.88,.02),e.add(f),f}),a=34,o=new on(new Gt(.022,1).translate(0,.5,0),s("#ffe9a6"),a),l=new Ht;o.frustumCulled=!1,o.position.set(0,.88,.03),e.add(o);let c=0;return e.userData.maj=h=>{c-=h;let f=.85+Math.random()*.3;if(r.forEach(d=>d.scale.setScalar(f)),!(c>0)){c=.045;for(let d=0;d<a;d++){l.rotation.set((Math.random()-.5)*1.2,0,Math.random()*2*Ze);let u=.12+Math.random()*Math.random()*.62;l.position.set(-Math.sin(l.rotation.z)*u*.25,Math.cos(l.rotation.z)*u*.25,0),l.scale.set(1,u,1),l.updateMatrix(),o.setMatrixAt(d,l.matrix)}o.instanceMatrix.needsUpdate=!0}},e}var pf=null;function K_(i,e){let t=new tt,n=hf[i],s=2,r=(n.x[0]+n.x[1])/2,a=x=>x.map(b=>new ue((b[0]-r)*s,b[1]*s)),o=(x,b)=>{let R=new Yn(a(x));return b.forEach(E=>R.holes.push(new Os(a(E)))),R},[l,c]=pf||(pf=[je("#ffcf52",.2,{metalness:.9,envMapIntensity:3.6,clearcoat:1,emissive:"#8a4a00",emissiveIntensity:.38}),je("#c2100f",.16,{clearcoat:1,clearcoatRoughness:.06,emissive:"#4a0000",emissiveIntensity:.5})]),h=(x,b,R,E,I)=>{let N=gt(new me(new _i(x,{depth:b,bevelEnabled:!0,bevelSize:R,bevelThickness:R,bevelSegments:2}),E));N.position.z=I,t.add(N)},[f,...d]=n.e,[u,...g]=n.i;h(o(f,d),.3,.02,l,-.2),h(o(u,g),.02,.006,c,.115),h(o(f,[u]),.1,.018,l,.13),d.forEach((x,b)=>h(o(g[b],[x]),.1,.018,l,.13)),Kt(t);let _=n.b.length,p=new on(new $t(.062,14,10),new Wt({toneMapped:!1}),_),m=new on(new Gt(.42,.42),new Wt({map:mf().joue,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),_),v=new Ht,S=new Be,y=new Be("#ffa531"),T=new Be("#fff6d6"),M=new Be("#ff8a1e");return p.frustumCulled=m.frustumCulled=!1,n.b.forEach((x,b)=>{v.position.set((x[0]-r)*s,x[1]*s,.19),v.updateMatrix(),p.setMatrixAt(b,v.matrix),v.position.z=.235,v.updateMatrix(),m.setMatrixAt(b,v.matrix),p.setColorAt(b,y),m.setColorAt(b,M)}),t.add(p,m),t.userData={tape:"chiffre",ampoules(x,b){for(let R=0;R<_;R++){let E=Bt(b*(_+4)-R),I=E*(.42+.58*Math.pow(.5+.5*Math.sin(x*4.2-R*.55-e*2.1),2));p.setColorAt(R,S.copy(y).lerp(T,I).multiplyScalar(.28+.95*I)),m.setColorAt(R,S.copy(M).multiplyScalar(.95*I))}p.instanceColor.needsUpdate=m.instanceColor.needsUpdate=!0}},t}function j_(i,e,t,n){let s=new on(new Gt(1,1),new Wt({map:n,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),t),r=Array.from({length:t},()=>({l:0,p:e(0,-50,0),v:e(0,0,0),c:new Be,d:1,s:1,g:3,f:1})),a=new Ht,o=new Be,l=new Be("#fff"),c=0;s.frustumCulled=!1,i.add(s);for(let h=0;h<t;h++)s.setColorAt(h,l);return{m:s,jet(h,f,d,u,g,_,p){let m=r[c];c=(c+1)%t,m.p.copy(h),m.v.copy(f),m.c.set(d),m.l=m.d=u,m.s=g,m.g=_,m.f=p},maj(h){let f=!1;for(let d=0;d<t;d++){let u=r[d];if(u.l<=0){if(u.z)continue;u.z=1,a.position.set(0,-50,0),a.scale.setScalar(0)}else{u.z=0,f=!0,u.l-=h;let g=Math.max(0,u.l/u.d);u.v.multiplyScalar(Math.pow(u.f,h)),u.v.y-=u.g*h,u.p.addScaledVector(u.v,h),u.p.y<.02&&u.v.y<0&&Math.abs(u.p.x)<3.6&&(u.p.y=.02,u.v.y*=-.35,u.v.x*=.6);let _=Math.hypot(u.v.x,u.v.y);a.position.copy(u.p),a.rotation.set(0,0,Math.atan2(u.v.y,u.v.x));let p=u.s*(.35+.65*g);a.scale.set(p+_*.085,p,1),o.copy(u.c).lerp(l,Bt(g*2.4-1.75)).multiplyScalar(Math.min(1,g*2.2)*(g<.45?.65+.35*Math.sin(u.l*60+d):1)),s.setColorAt(d,o)}a.updateMatrix(),s.setMatrixAt(d,a.matrix)}(s.visible=f)&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}}}function Q_(){let e=gt(new on(new $t(.185,...innerWidth<768?[12,8]:[15,10]),new li({roughness:.32,clearcoat:.5}),184)),t=[],n=3.05;for(let d=0;d<184;d++){let u=(1.22-Math.sqrt(1.4884-1.4848*(d+.4)/184))/1.16,g=Qt(1.22,.06,u),_=d*2.39996;t.push({c:He(Math.cos(_)*g,.2+u*n,Math.sin(_)*g),p:He(0,0,0),v:He(0,0,0),d:u*.65+Math.random()*.12,a:_})}let s=["#d81e1c","#ffc533","#ffffff"],r=[],a=7,o=()=>(a=a*16807%2147483647)/2147483647,l=t.map((d,u)=>[o(),u]).sort((d,u)=>d[0]-u[0]).map(d=>d[1]);for(let d of l){let u=t[d].c,g=.36+.17*(1-(u.y-.2)/n);if(r.some(m=>t[m].c.distanceTo(u)<g))continue;let _=-1,p=0;s.forEach((m,v)=>{let S=Math.min(9,...r.filter(y=>t[y].k===v).map(y=>t[y].c.distanceTo(u)))+o()*.05;S>_&&(_=S,p=v)}),t[d].k=p,r.push(d)}t.forEach((d,u)=>e.setColorAt(u,new Be(d.k>=0?s[d.k]:u%3?"#15803f":"#0f6b33")));let c=new tt;c.add(e);let h=new Yn;for(let d=0;d<10;d++){let u=d/10*2*Ze+Ze/2,g=d%2?.17:.4;h[d?"lineTo":"moveTo"](Math.cos(u)*g,Math.sin(u)*g)}let f=gt(new me(new _i(h,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.05,bevelSegments:3}),Wi()));return f.material.emissive=new Be("#ff9d00"),f.material.emissiveIntensity=.55,c.add(f),c.userData={m:e,pts:t,e:f,H:n,N:184},c}var kr=!1,Vr=()=>window.scheduler&&scheduler.yield?scheduler.yield():new Promise(i=>setTimeout(i,1));async function ev(i){try{let e=new Image;e.src=uf,await e.decode();let t=document.createElement("canvas"),n=e.width/6,s=Math.log2(n)-2;t.width=e.width,t.height=e.height;let r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let a=new Xs(n,{minFilter:ns,generateMipmaps:!1,type:Sn,colorSpace:Us,depthBuffer:!1});for(let c=0;c<s;c++)a.texture.mipmaps.push({width:n>>c,height:n>>c});a.texture.name="PMREM",a.texture.isPMREMTexture=!0,i.initRenderTarget(a);let o=i.getContext(),l=i.properties.get(a.texture).__webglTexture;if(!l)throw 0;o.bindTexture(o.TEXTURE_CUBE_MAP,l),[[o.UNPACK_FLIP_Y_WEBGL,!1],[o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[o.UNPACK_ALIGNMENT,4]].forEach(c=>o.pixelStorei(c[0],c[1]));for(let c=0,h=0;c<s;h+=n>>c,c++){let f=n>>c;for(let d=0;d<6;d++){let u=r.getImageData(d*f,h,f,f).data,g=new Uint16Array(u.length);for(let _=0;_<u.length;_+=4)g[_]=g[_+1]=g[_+2]=u[_]<<8|u[_+1],g[_+3]=15360;o.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+d,c,0,0,f,f,o.RGBA,o.HALF_FLOAT,g)}}return i.resetState(),a.texture}catch{return new Fr(i).fromScene(new cc,.04).texture}}async function xf(i,e){e.police&&($h=e.police);let t=new ac({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Na,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Gs;let n=new Oi;n.matrixWorldAutoUpdate=!1;let s=ev(t);n.environmentIntensity=.3,await Vr();let r=new Rn(30,1,.1,80),a=1,o=1,l=1,c=0,h=!1,f=9,d=je(rs[0].table,.62,{clearcoat:.25,clearcoatRoughness:.55}),u=new tt;n.add(u);let g=3.6,_=-5.6,p=3.1,m=p-_,v=(_+p)/2,S=gt(new me(new Bn(g*2,.16,m,4,.05),d));S.position.set(0,-.08,v),u.add(S);let y=new Pn({color:"#fff",roughness:.5});[[g*2-.02,.1,0,p-.06],[g*2-.02,.1,0,_+.06],[.1,m-.02,-g+.06,v],[.1,m-.02,g-.06,v],[.045,m-.02,0,v]].forEach(k=>{let W=new me(new Gt(k[0],k[1]),y);W.rotation.x=-Ze/2,W.position.set(k[2],.004,k[3]),W.receiveShadow=!0,u.add(W)}),Kt(u,u.children.filter(k=>k!==S));let T=document.createElement("canvas");T.width=T.height=32;let M=T.getContext("2d");M.strokeStyle="rgba(255,255,255,.75)",M.lineWidth=3,M.strokeRect(0,0,32,32);let x=new wi(T);x.wrapS=x.wrapT=ji,x.repeat.set(90,8),x.anisotropy=8;let b=v-.4,R=new me(new Gt(g*2+.5,.62),new Pn({map:x,transparent:!0,side:jt,depthWrite:!1}));R.position.set(0,.33,b),u.add(R);let E=gt(new me(new yn(g*2+.5,.07,.03),y));E.position.set(0,.66,b),u.add(E),[-1,1].forEach(k=>{let W=gt(new me(new Fn(.05,.05,.8,12),je("#222",.4)));W.position.set(k*(g+.25),.3,b),u.add(W)});{let k=u.children[1];Kt(u,u.children.filter(W=>W!==S&&W!==k&&W!==R))}let I=new Pa("#fff",235,30,.6,.8,2);I.position.set(-3.4,8.4,6.2),I.target.position.set(0,1.2,0),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),I.shadow.radius=5,I.shadow.bias=-6e-4,I.shadow.normalBias=.05,n.add(I,I.target);let N=new Ms("#fff",46,16,2);N.position.set(3.2,3.6,-3),n.add(N);let P=N.clone();P.position.set(-3.6,2.4,-2.6),n.add(P),n.add(new Ca("#fff","#331111",.28));let O="varying float h;varying vec3 n;varying vec3 w;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);w=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",H="uniform vec3 c;uniform float o;varying float h;varying vec3 n;varying vec3 w;void main(){float e=pow(abs(dot(n,w)),1.6);gl_FragColor=vec4(c,o*e*h*h);}",K=[-1,1,-1,1].map((k,W)=>{let Q=new me(new Fn(.08,1.5,9,40,1,!0),new In({uniforms:{c:{value:new Be("#fff")},o:{value:0}},vertexShader:O,fragmentShader:H,transparent:!0,depthWrite:!1,blending:Dn,side:jt}));return Q.geometry.translate(0,-4.5,0),Q.position.set(k*(W<2?2.6:4.6),7.2,-3.4),Q.layers.set(1),n.add(Q),Q}),V=[],q=e.scenes||[0,1,2,3,4,5],B=k=>q.includes(k),X=()=>{let k=new tt;return k.userData={},k},$=async(k,W)=>B(k)?(await Vr(),W()):X(),oe=await $(1,Q_),j=await $(3,q_),U=await $(0,()=>Gr("dodo")),se=await $(1,()=>Gr("noel")),ge=await $(2,()=>Gr("bouffon")),Me=await $(3,()=>Gr("champion")),le=await $(3,W_),Fe=await $(4,()=>Gr("an")),nt=await $(5,()=>Gr("arbitre")),We=await $(5,()=>Z_(e.marque)),ut=await Promise.all([..."2027"].map((k,W)=>$(4,()=>K_(k,W)))),ht=(k,W,Q,D,he=1,ze=0,Ce=0,pe=0)=>(k.userData.dec={x:W,y:Q,z:D,s:he,ry:ze,r:Ce,fl:pe},k);V.push([U,ht(await $(0,()=>X_()),0,0,0)],[oe,se,ht(await $(1,()=>Jh(.62,.5,"#2f6fd0","#ffffff")),.08,0,1.5,1,.35,.9),ht(await $(1,()=>Jh(.5,.62,"#ffc533","#c91817")),-1.45,0,1.3,1,-.3,1.05),ht(await $(1,()=>Jh(.42,.34,"#ffffff","#2e9e5b")),.62,0,1.6,1,.8,1.2)],[ge,ht(await $(2,()=>H_()),0,-.62,-2.4),ht(await $(2,()=>ff(["#ffc533","#c91817","#2e9e5b"])),2.15,0,-.9,1,0,.3,1),ht(await $(2,()=>ff(["#ff7900","#2f6fd0","#ffffff"])),-2.05,0,-1.5,.95,0,.4,1)],[Me,j,ht(le,0,0,0)],[Fe,...ut.map((k,W)=>ht(k,0,.02,-.35,1,[.2,.1,-.1,-.2][W],.05+W*.2))],[nt,We]),V.flat().forEach(k=>{k.visible=!1,n.add(k)});let ce=()=>{let k=h?.88:1;oe.userData.x=h?-.42:-.55,se.userData.x=h?1.05:1.25,le.userData.dec.x=h?-.62:-.75,V[2][3].userData.dec.x=h?-1.75:-2.05,V[2][2].userData.dec.x=h?1.75:2.15,ut.forEach((W,Q)=>{W.userData.dec.x=(h?[-2.62,-1.5,1.5,2.56]:[-2.86,-1.6,1.6,2.8])[Q],W.userData.dec.s=h?.72:.88})},Te=document.createElement("canvas");Te.width=Te.height=128;let ve=Te.getContext("2d");ve.font="900 118px Arial Black,Arial",ve.fillStyle="#fff",ve.textAlign="center",ve.textBaseline="middle",ve.fillText("z",64,58);let Xe=new wi(Te),Ne=[0,1,2].map(()=>{let k=new fa(new Ar({map:Xe,transparent:!0,depthWrite:!1}));return n.add(k),k}),it=rn(.2,je("#fffaf0",.3,{clearcoat:.5}));it.visible=!1,n.add(it);let Je=new on(new $t(.19,14,10),new Wt({color:"#fff",transparent:!0,opacity:.16,depthWrite:!1,blending:Dn}),16);Je.frustumCulled=!1,n.add(Je);let dt=[],ft=new me(new wa(.9,1,72),new Wt({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,side:jt,blending:Dn}));n.add(ft);let vt=ft.clone();vt.material=ft.material.clone(),vt.rotation.x=-Ze/2,vt.position.y=.02,n.add(vt);let z=9,Xt=9,yt=V.map(k=>k.filter(W=>W.userData.corps||W===j||W===oe||W===We).map(W=>{let Q=new me(new Gt(1,1),new Wt({color:"#000",transparent:!0,opacity:0,depthWrite:!1}));return Q.rotation.x=-Ze/2,n.add(Q),{o:W,m:Q}})).flat(),Rt=pt()?130:230,Se=new on(new Gt(.15,.09),new Pn({side:jt,roughness:.5,emissive:"#fff",emissiveIntensity:.08}),Rt),qt=[];for(let k=0;k<Rt;k++)qt.push({p:He(0,-50,0),v:He(0,0,0),r:He(0,0,0),w:He(0,0,0),l:0}),Se.setColorAt(k,new Be("#fff"));Se.frustumCulled=!1,n.add(Se);let Qe=0,at=pt()?150:300,C=new on(new Gt(1,1),new Wt({side:jt,transparent:!0,opacity:.95,toneMapped:!1}),at),w=[];for(let k=0;k<at;k++)w.push({p:He((Math.random()-.5)*15,Math.random()*9,Qt(-5,4.4,Math.random())),v:.5+Math.random()*.9,s:.6+Math.random(),a:Math.random()*6,b:Math.random()*6});C.frustumCulled=!1,n.add(C);let Y=document.createElement("canvas");Y.width=Y.height=64;let fe=Y.getContext("2d"),re=fe.createRadialGradient(32,32,0,32,32,32);re.addColorStop(0,"#fff"),re.addColorStop(.45,"rgba(255,255,255,.9)"),re.addColorStop(1,"rgba(255,255,255,0)"),fe.fillStyle=re,fe.fillRect(0,0,64,64);let we=new wi(Y);yt.forEach(k=>{k.m.material.map=we});let Le=k=>Wr(os(2048,64,(W,Q,D)=>{W.fillStyle="#160202",W.fillRect(0,0,Q,D),W.font=as(44),W.textBaseline="middle",W.fillStyle="#ffb52e";let he=W.measureText(k).width;W.save(),W.scale(Q/he,1),W.fillText(k,0,35),W.restore(),W.fillStyle="rgba(0,0,0,.32)";for(let ze=0;ze<D;ze+=4)W.fillRect(0,ze,Q,1.4)}));await Vr();let ie=lf(n,we,Le,B);ie.M.forEach(k=>k.g.traverse(W=>W.layers.set(1))),n.traverse(k=>k.isLight&&k.layers.enable(1));let te=cf(t,n,r),Ee=0,qe=0,L=B(4)?j_(n,He,pt()?560:1e3,we):null,ne=B(4)?new Ms("#ffd27a",0,14,1.6):null;ne&&n.add(ne);let de=[],be=1.3,De=0,Oe=[["#ffb02e","#ff7a12"],["#ff3b2e","#ffb347"],["#2f8dff","#bfe0ff"],["#2fe27a","#ffe27a"],["#ff4fc3","#ffd0f0"],["#ffc94a","#fff0c0"]];function st(k,W){let Q=pt()?90:170,D=He(0,0,0);for(let he=0;he<Q;he++){let ze=1-2*(he+.5)/Q,Ce=he*2.39996,pe=Math.sqrt(1-ze*ze),$e=(he%3?5.6:3.1)*(.88+Math.random()*.24);D.set(Math.cos(Ce)*pe*$e,ze*$e+.5,Math.sin(Ce)*pe*$e*.55),L.jet(k,D,W[he%3?0:1],1.3+Math.random()*.85,.085,2.2,.14)}ne.color.set(W[0]),ne.position.copy(k),ne.intensity=95}function xe(k){if(!L)return;if(_e===4&&(!ye||ye.pose)&&Re>0){if(be-=k,be<0){be=Re<4?.6:.85+Math.random()*.8;let D=de.dernier=-(de.dernier||1),he=D*Qt(1.9,h?2.7:3.3,Math.random());de.push({p:He(he*.8,.1,-.9),x:he,y:Qt(h?4:3.5,h?5.2:4.05,Math.random()),t:0,z:Qt(.4,1.3,Math.random()),c:Oe[Math.random()*Oe.length|0]})}if(Re>1.2&&(Re<4.6||(Re-4.4)%5.2<1.9))for(De+=k*(pt()?95:170);De>1;){De--;let D=Math.random()<.5?-1:1;L.jet(He(D*(h?2.3:2.35),.05,-.95),He((Math.random()-.5)*1.1,6.3+Math.random()*2.4,(Math.random()-.5)*.8),Math.random()<.6?"#ffc65a":"#fff0c4",.75+Math.random()*.5,.055,8.5,.6)}}for(let Q=de.length-1;Q>=0;Q--){let D=de[Q];D.t+=k/.62;let he=Bt(D.t),ze=1-(1-he)*(1-he),Ce=Qt(D.p.x,D.x,ze),pe=Qt(.1,D.y,ze);for(let $e=0;$e<2;$e++)L.jet(He(Ce,pe,Qt(-.9,D.z,ze)),He((Math.random()-.5)*.5,-.9-Math.random(),0),"#ffcf7a",.3+Math.random()*.2,.075,1,.3);D.t>=1&&(st(He(D.x,D.y,D.z),D.c),de.splice(Q,1))}ne.intensity*=Math.pow(.004,k),L.maj(k)}function pt(){return innerWidth<768}let _e=0,Ie=null,Mt=1;function kt(k){Ie=rs[k].part,C.material.map=Ie==="conf"?null:we,C.material.blending=Ie==="or"?Dn:bs,C.material.depthWrite=Ie==="conf",C.material.needsUpdate=!0;let W=new Be;w.forEach((Q,D)=>{W.set(Ie==="neige"?"#ffffff":Ie==="or"?"#ffb52e":Ys[D%6]),C.setColorAt(D,W)}),C.instanceColor.needsUpdate=!0}function an(k,W,Q,D=1){if(kr)return;let he=new Be;for(let ze=0;ze<W;ze++){let Ce=qt[Qe],pe=Math.random()*2*Ze,$e=Math.random()*2-1,xt=(2+Math.random()*6.5)*D;Ce.p.copy(k),Ce.v.set(Math.cos(pe)*Math.sqrt(1-$e*$e)*xt,Math.abs($e)*xt+1.8,Math.sin(pe)*Math.sqrt(1-$e*$e)*xt*.8+1),Ce.r.set(pe,$e*3,0),Ce.w.set(Math.random()*12-6,Math.random()*12-6,Math.random()*8),Ce.l=1.9+Math.random()*1.3,Se.setColorAt(Qe,he.set(Q[ze%Q.length])),Qe=(Qe+1)%Rt}Se.instanceColor.needsUpdate=!0}let bn=0,ye=null,Xr=1,Es={x:0,y:0},jn=0,Qn=0,ui=0,Ri={t:new Be(rs[0].table),r:new Be(rs[0].rim),b:0},Tn=null,Lt=new Ht,ei=new Map;function qr(k,W){let Q=Bt(W/.42),D=W-.42,he=(1-Q*Q)*7.5,ze=1;return D>0&&(ze=1-Math.exp(-D*5.2)*Math.cos(D*17)*.36,he=Math.max(0,Math.exp(-D*4)*Math.sin(D*11)*.35)),{y:he,sq:ze}}function ls(k,W){V[k].forEach((Q,D)=>{let he=Q.userData;if(Q.visible=W>=0,Q===oe)return;let ze=he.dec;if(ze){let Yt=qr(Q,W-ze.r),fn=ze.s;Q.position.set(ze.x,ze.y+Yt.y,ze.z),Q.scale.set(fn/Math.sqrt(Yt.sq),fn*Yt.sq,fn/Math.sqrt(Yt.sq)),Q.rotation.set(0,ze.ry,ze.fl?Math.sin(bn*1.1+ze.x)*.05:0);return}let Ce=qr(Q,W-(D?.22:0)-(k===1?.55:0)),pe=Q===nt?h?.88:.98:Q===We?h?.84:.98:Q===Fe?h?.82:.88:Q===se?.62:Q===Me?h?.88:.96:Q===ge?.9:Q===j?h?.8:.9:1,$e=0,xt=0;k===1&&($e=he.x),Q===Me&&($e=h?-.62:-.75),Q===nt&&($e=h?-.98:-1.2),Q===We&&($e=h?.95:1.12,xt=.3),Q===j&&($e=h?1.2:1.3,xt=.25),Q.position.set($e,Ce.y+(Q===j?.29:Q===Me?.45:0),xt),Q.scale.set(pe/Math.sqrt(Ce.sq),pe*Ce.sq,pe/Math.sqrt(Ce.sq)),Q.rotation.set(0,Q===We?-.14:Q===j?W*.7:k===1?-.3:Q===Me||Q===nt?.12:0,0),he.corps&&Ja(Q,he,W-(k===1?.55:0),pe,$e,Q===Me?.45:0)})}let fc={dodo:1.7,noel:1.15,bouffon:.85,champion:.95,an:.95,arbitre:.95};function Ja(k,W,Q,D,he,ze){let Ce=fc[W.k],pe=Bt(Q/Ce),$e=W.k,xt=Q-Ce;k.visible=Q>=0;let Yt=he,fn=ze,An=0,En=0,Jn=1;if($e==="dodo"?(fn+=(1-pe)*(1-pe)*5.2,En=Math.sin(Q*3.6)*.42*(1-pe),Yt+=Math.sin(Q*3.6)*.8*(1-pe)):$e==="noel"?(Yt+=(1-Hi(pe))*6,fn+=Math.abs(Math.sin(Q*8.2))*.55*(1-pe),En=.22*(1-pe),k.rotation.y=Qt(-1.1,-.3,Hi(pe))):$e==="bouffon"?(fn+=(1-pe*pe)*6,En=-(1-pe)*2*Ze*1.5):(fn+=4*pe*(1-pe)*2.3+(1-pe)*-.2,An=(1-pe)*-4.4,Yt+=(1-pe)*2.4,k.rotation.y=.12+(1-Hi(pe))*Ze*4),En){let kn=1.8*D;Yt+=Math.sin(En)*kn,fn+=kn*(1-Math.cos(En))}xt>0&&(Jn=1-Math.exp(-xt*5)*Math.cos(xt*16)*($e==="dodo"?.12:.32)),W.arrive=xt,xt>0&&!W.touche_&&(W.touche_=1,xt<.2&&(an(He(he,ze+.1,.35),$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?46:16,$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?["#ffc533","#fff","#ff8a00"]:["#ffffff"],$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?.8:.32),ui=Math.max(ui,$e==="dodo"?.08:.35))),k.position.set(Yt,fn,An),k.rotation.z=En,k.scale.set(D/Math.sqrt(Jn),D*Jn,D/Math.sqrt(Jn))}let ti=He(0,2.05,.32);function pc(){let k=ye.de;if(ye.smash){ui=.5,V[k].forEach(W=>W.visible=!1),dt.length=0,an(He(0,2.6,2),Rt*.5|0,ye.vers===3?["#ffc533","#fff","#ff8a00"]:["#fff","#bfe9ff","#ffc533"],1.1),e.impact&&e.impact(ye.vers,{x:o*(h?.5:.74),y:l*.4},!0);return}ui=1,z=0,V[k].forEach(W=>{let Q=W.userData;Q.corps&&Z(Q)}),ft.position.copy(ti),an(ti,Rt*.62|0,ye.vers===2?Ys:ye.vers===3?["#ffc533","#fff","#ff8a00"]:ye.vers===1?["#fff","#ffc533","#2e9e5b","#ff5a50"]:["#fff","#bfe9ff","#ffc533"]),V[k].forEach((W,Q)=>{W===oe?(W.userData.pts.forEach(D=>{let he=D.p.clone().sub(He(0,1.3,1.2)),ze=Math.max(.5,he.length());he.normalize().multiplyScalar(9.5/ze+2+Math.random()*3),D.v.set(he.x*1.25,Math.abs(he.y)+2.5+Math.random()*3.5,he.z*1.1+(Math.random()-.6)*2)}),W.userData.boum=!0):k===0&&Q===1?(W.visible=!1,an(He(0,.3,0),40,["#ffffff"],.7)):ei.set(W,{v:He((ye.sens>0?1:-1)*(2.4+Q),5.6+Q,-7.5),w:He(-7-Q*2,3+Q*3,ye.sens>0?-6:6)})}),e.impact&&e.impact(ye.vers,Cs(ti))}function Cs(k){let W=k.clone().project(r);return{x:(W.x+1)/2*o,y:(1-W.y)/2*(l+c)-c}}let Kh=k=>V[k];function $a(k,W=1){return ye||k===_e?!1:(ye={de:_e,vers:k,sens:W,t:0,hit:!1,pose:!1,smash:_e>=2,dt:_e>=2?.36:0},G(_e),Tn=null,!0)}function A(){ye||Tn||(Tn={t:0,hit:!1},G(_e))}function G(k){ti.set(k===5?nt.position.x:k===3?Me.position.x:k===1?oe.position.x:0,k===3?2.25:2.05,.32)}function ee(k,W){let Q=W>0?-1:1,D=He(Q*3.4,2.7,f*.62),he=He(Q*.95,.2,1.75),ze=ti;if(k<.42){let pe=k/.42;return He(Qt(D.x,he.x,pe),Qt(D.y,he.y,pe*pe),Qt(D.z,he.z,pe))}if(k<.7){let pe=(k-.42)/.28;return He(Qt(he.x,ze.x,pe),Qt(he.y,ze.y,1-(1-pe)*(1-pe)),Qt(he.z,ze.z,pe))}let Ce=k-.7;return He(ze.x+Q*3.4*Ce,ze.y+5.2*Ce-4.5*Ce*Ce,ze.z+7.5*Ce)}function Z(k){k.bouche.visible=!1,k.ob.visible=!0,k.ob.scale.setScalar(1.35),k.yeux.forEach(W=>{W.li.rotation.x=-1.5,W.c.visible=!1,W.e.userData.scl.visible=W.li.visible=!0,W.pu.visible=!0,W.so.position.y=2.74})}let J=He(0,0,0),Ae=He(0,0,0),Ve=He(0,0,0),Pe=[He(0,0,0),He(0,0,0)],Ue=null;function et(k,W,Q){let D=k.userData;if(!D.corps)return;let he=D.k,ze=D.corps,Ce=1-Math.pow(8e-4,Q),pe=Math.sin,$e=ye?ye.smash&&!ye.pose?ye.t:-1:Tn?Tn.t:-1;D.coup*=Math.pow(.03,Q),D.joie=Math.max(0,D.joie-Q),D.reveil=Math.max(0,D.reveil-Q),D.attente&&(D.attente-=Q,D.attente<=0&&(D.attente=0,D.joie=1.3));let xt=he==="dodo"&&!D.reveil,Yt=!!Ue&&($e<0?!(ye&&ye.hit):$e<.72),fn=0,An=0,En=0,Jn=1+pe(W*2.4)*.012,[kn,Vn]=Pe;if(he==="dodo"){An=pe(W*1.05)*.06+.05,En=.09+pe(W*1.05)*.025,Jn=1+pe(W*1.05)*.022;let ke=pe(W*1.05)*.03;kn.set(-.35,1+ke,.86),Vn.set(.35,1+ke,.86),D.reveil&&(An=0,En=-.06,kn.set(-1.15,2.3,.5),Vn.set(1.15,2.3,.5))}else if(he==="noel")An=pe(W*2.6)*.055,kn.set(-.92,1.28+pe(W*2.6)*.03,.42),Vn.set(1.42+pe(W*7)*.2,2.62+Math.cos(W*7)*.05,.4);else if(he==="bouffon")fn=Math.abs(pe(W*3.4))*.1,An=pe(W*3.4)*.07,kn.set(-.95+pe(W*6.8)*.08,1.42+pe(W*6.8)*.13,.8),Vn.set(.95+pe(W*6.8)*.08,1.42-pe(W*6.8)*.13,.8);else if(he==="an")An=pe(W*2.2)*.06,fn=Math.abs(pe(W*2.2))*.05,kn.set(-1.3+pe(W*7)*.16,2.55+Math.cos(W*7)*.05,.5),Vn.set(1.28+pe(W*1.9)*.2,2.5+pe(W*2.7)*.12,.6);else if(he==="arbitre"){An=pe(W*1.9)*.04-.02;let ke=Re<2.4?Math.abs(pe(W*15))*.24:pe(W*2.1)*.05;kn.set(-1.25,1.95+pe(W*1.9)*.06,.55),Vn.set(1.22,2.3+ke,.75),D.sifflet.rotation.z=pe(W*1.9)*.12}else{An=pe(W*1.8)*.035;let ke=Math.abs(pe(W*3.2))*.2;kn.set(-1.28,1.95+pe(W*1.8)*.05,.55),Vn.set(1.16,2.85+ke,.4),D.noeud.rotation.z=pe(W*3)*.16,D.medaille.rotation.y=pe(W*1.6)*.35}D.arrive<0&&he!=="dodo"&&(kn.set(-1.35,2.75,.35),Vn.set(1.35,2.75,.35));let Hn=(Re-4.4)%5.2;if(!Ue&&!D.joie&&!ye&&Re>4.4&&!D.reveil)if(he==="dodo")Hn<1.5?En+=.34*Hi(Hn/1.5):Hn<1.75&&(En-=.16,D.ouv=.55);else if(he==="noel")Hn<.05&&(D.joie=1.3);else if(he==="an")Hn<.05&&(D.joie=1.3,an(He(0,3.1,.4),44,["#ffc533","#fff","#ff5a4d","#7fa4ff"],.85),kr||ut.forEach((ke,Zt)=>ke.userData.bond=-Zt*.13));else if(he==="bouffon"){if(Hn<.8){let ke=Hn/.8;k.rotation.y+=2*Ze*(ke<.5?2*ke*ke:1-2*(1-ke)*(1-ke)),fn+=pe(ke*Ze)*.55}}else if(Hn<2.4){let ke=Hn/2.4,Zt=Math.abs(pe(ke*Ze*3));kn.set(-1.2-.1*Zt,2.3+.35*Zt,.35),Vn.set(1.2+.1*Zt,2.3+.35*Zt,.35),An=pe(ke*Ze*3)*.12,Jn+=.04*Zt,Hn<.05&&!D.eclat_&&(D.eclat_=1,an(He(k.position.x,2.8,.5),30,["#ffc533","#fff"],.6))}else D.eclat_=0;if($e>=0&&he!=="dodo"){if($e>.28&&$e<.7){let ke=Bt(($e-.28)/.3);En-=.36*ke,An+=.22*ke,Vn.set(1.5,2.75,-.35),Jn-=.06*ke}else if($e>=.7&&$e<1.2){let ke=1-Bt(($e-.7)/.5);En+=.55*ke,An-=.3*ke,Vn.set(.15,2,1.15),Jn+=.08*ke}}if(D.joie){let ke=Math.abs(pe((1.3-D.joie)*Ze/.65));fn+=ke*.45*Math.min(1,D.joie*3),Jn+=(ke-.5)*.07,kn.set(-1.2,3+ke*.15,.45),Vn.set(1.2,3+ke*.15,.45)}if(ze.rotation.z+=(An-ze.rotation.z)*Math.min(1,Ce*2.2),ze.rotation.x+=(En-ze.rotation.x)*Math.min(1,Ce*3),ze.scale.set(1,Jn,1),ze.position.y=0,k.position.y+=fn,D.chapeau){let ke=(ze.rotation.z+k.rotation.z-(D.pz||0))/Math.max(Q,.004);D.pz=ze.rotation.z+k.rotation.z;let Zt=(k.position.y-(D.py||0))/Math.max(Q,.004);D.py=k.position.y;let cn=Math.min(Q,.033);D.sv=(D.sv||0)+(-(D.sp||0)*130-(D.sv||0)*8-Bt(ke,-6,6)*9)*cn,D.sp=Bt((D.sp||0)+D.sv*cn,-.45,.45),D.sw=(D.sw||0)+(-(D.se||0)*160-(D.sw||0)*9-Bt(Zt,-9,9)*3.2)*cn,D.se=Bt((D.se||0)+D.sw*cn,-.22,.28),D.chapeau.rotation.z=(he==="bouffon"?0:-.1)+D.sp,D.chapeau.scale.y=1+D.se}D.bout&&(D.bout.rotation.z=pe(W*2.2)*.09-ze.rotation.z*.8),D.pieds.forEach((ke,Zt)=>{let cn=Zt?1:-1;ke.rotation.x=D.joie?.35:he==="bouffon"?Math.max(0,cn*pe(W*3.4))*.35:he==="noel"&&Zt?Math.max(0,pe(W*5.2))*.22:0}),D.gt-=Q,D.gt<0&&(D.gt=1.2+Math.random()*2,D.gi=Math.random()<.55?[0,0]:[(Math.random()-.5)*1.5,Math.random()-.4]);let ae=jn?jn*1.2:D.gi[0],Ke=jn?Qn:D.gi[1];he==="bouffon"&&!jn&&(ae=pe(W*2.3)*.7,Ke=.7),Ue&&(ae=Bt((Ue.x-k.position.x)/1.6,-1),Ke=Bt((Ue.y-2.1)/1.4,-1)),D.g[0]+=(ae-D.g[0])*Ce*1.6,D.g[1]+=(Ke-D.g[1])*Ce*1.6,D.bl-=Q,D.bl<-.16&&(D.bl=1.6+Math.random()*3);let pn=xt?0:1;!xt&&D.bl<0&&(pn=Math.abs(D.bl+.08)/.08),D.ouv+=(pn-D.ouv)*(D.bl<0?1:Math.min(1,Ce*3));let $s=he==="champion"&&!D.joie&&!Yt?-1.02:-1.38,di=D.joie>0;D.yeux.forEach(ke=>{ke.pu.position.set(Bt(D.g[0],-1)*.062,Bt(D.g[1],-1)*.07,0),ke.li.rotation.x=Qt(Ze/2,$s,D.ouv),ke.li.parent.scale.z=Qt(.34,.47,Bt(D.ouv*3)),ke.pu.visible=D.ouv>.2;let Zt=D.ouv<.12;ke.c.visible=Zt,ke.e.userData.scl.visible=ke.li.visible=!Zt;let cn=Yt||D.reveil?.1:di?.06:he==="champion"?-.01:pe(W*.9)*.012;ke.so.position.y+=(2.63+cn-(xt?.05:0)-ke.so.position.y)*Math.min(1,Ce*2.5),ke.so.rotation.z=he==="champion"&&!di&&!Yt?ke.x*.2:-ke.x*(Yt||D.reveil?.16:.07)});let cs=xt||Yt||D.reveil>0;if(D.ob.visible=cs,D.bouche.visible=!cs,D.ob.scale.setScalar(xt?.62+pe(W*2.1)*.16:1),D.bouche.scale.set(1+(di?.08:0),(di?1.15:1)+pe(W*3.1)*.035,1),D.bulle){let ke=W*.334%1,Zt=xt&&ke<.9;D.bulle.visible=Zt;let cn=.25+ke*1.35;D.bulle.scale.setScalar(cn),D.bulle.position.set(.13+cn*.16,1.74+cn*.05,.3+cn*.12)}D.doudou&&(D.doudou.visible=!D.reveil),D.cierge&&D.cierge.userData.maj(Q),D.jongle&&D.jongle.forEach((ke,Zt)=>{let cn=(W*.62+Zt/3)%1*2,Rs=cn<1,Ks=Rs?cn:cn-1,mc=Rs?-1:1;ke.visible=!D.joie,ke.position.set(mc*Qt(.95,-.95,Ks),1.62+4*Ks*(1-Ks)*(Rs?2.55:2.25),.85+pe(Ks*Ze)*(Rs?.35:.1)),ke.rotation.x=W*5}),ze.updateMatrix(),D.mains.forEach((ke,Zt)=>{let cn=Zt?1:-1;D.m[Zt].lerp(Pe[Zt],he==="bouffon"&&!D.joie?1:Math.min(1,Ce*2)),ke.position.copy(D.m[Zt]),Ae.set(cn*.87,1.62,0).applyMatrix4(ze.matrix);let Rs=Math.max(.05,1.5-Ae.distanceTo(ke.position));Ve.copy(Ae).add(ke.position).multiplyScalar(.5),Ve.x+=cn*(.12+Rs*(he==="dodo"&&xt?.1:.34)),Ve.y-=.1+Rs*.42,Ve.z+=.12;let Ks=ke.position.x-Ve.x,mc=ke.position.y-Ve.y;ke.rotation.z=he==="champion"&&!Zt&&!D.joie?.12:Math.atan2(mc,Ks)-Ze/2,he==="dodo"&&xt&&(ke.rotation.z=cn*.62),Ve.sub(Ae).add(Ae);let Qh=ke.rotation.z+Ze/2;D.arms[Zt].userData.maj(Ae,Ve,He(ke.position.x-Math.cos(Qh)*.24,ke.position.y-Math.sin(Qh)*.24,ke.position.z))}),jn&&(k.rotation.y+=jn*.3),Ue&&(k.rotation.y+=Bt((Ue.x-k.position.x)/6,-.25,.25))}function ot(k,W,Q){let D=oe.userData,he=h?.92:1;if(!oe.visible)return;let ze=0;if(D.pts.forEach((Ce,pe)=>{if(D.boum)Ce.v.y-=15*W,Ce.p.addScaledVector(Ce.v,W),Ce.p.y<.185&&Ce.v.y<0&&Math.abs(Ce.p.x+oe.position.x)<g&&Ce.p.z>_&&Ce.p.z<p&&(Ce.p.y=.185,Ce.v.y*=-.72,Ce.v.x*=.92,Ce.v.z*=.92);else{let $e=Bt((k-Ce.d)/.6),xt=Ce.a+Q*.22,Yt=Math.hypot(Ce.c.x,Ce.c.z);Ce.p.set(Math.cos(xt)*Yt,Ce.c.y+(1-I_($e))*7,Math.sin(xt)*Yt)}Lt.position.copy(Ce.p),Lt.scale.setScalar(!D.boum&&k<Ce.d?0:Ce.k>=0?1.06+.1*Math.sin(Q*3+pe):1),Lt.rotation.set(0,0,0),Lt.updateMatrix(),D.m.setMatrixAt(pe,Lt.matrix)}),D.m.frustumCulled=!1,D.m.instanceMatrix.needsUpdate=!0,oe.position.x=D.x,oe.scale.setScalar(he),D.boum)D.e.position.y+=W*6,D.e.rotation.z+=W*14,D.e.scale.multiplyScalar(.93);else{let Ce=Bt((k-.95)/.5);D.e.position.set(0,.2+D.H+.5+(1-Hi(Ce))*4,-.06),D.e.scale.setScalar(Ce?Math.max(.01,df(Ce))*1.05:.001),D.e.rotation.set(0,Math.sin(Q*1.3)*.6,0)}}function Tt(k,W,Q=0){o=k,l=W,c=Q,h=k<700,t.setPixelRatio(Math.min(devicePixelRatio||1,h?1.8:1.3)*a),t.setSize(k,W+Q,!1),r.aspect=k/W,f=h?17.9:k<1e3?11.2:9.25,h?r.setViewOffset(k,W,0,W*.3-Q,k,W+Q):r.setViewOffset(k,W,-k*(k<1e3?.215:.235),W*.075-Q,k,W+Q),r.updateProjectionMatrix(),te.taille(k,W,t.getPixelRatio(),h,Q),Vt=3,ce()}let Re=9,_t=0,Vt=3,zt=k=>k.userData.arrive<-.1,It=0;function en(k,W){k=Math.min(k,.05);let Q=ye&&(ye.smash?ye.t>.7&&ye.t<.76:ye.hit&&ye.t<.86)?.2:1;Xr+=(Q-Xr)*Math.min(1,k*(Q<1?40:7));let D=k*Xr;bn+=D,kr||(Re+=D,It+=D),jn+=(Es.x-jn)*Math.min(1,k*5),Qn+=(Es.y-Qn)*Math.min(1,k*5);let he=null,ze=0;if(ye){ye.t+=D;let ae=ze=ye.t;if(he=ee(ae,ye.sens),ye.smash&&ae>=.7){ye.co||(ye.co=1,ui=.6,z=0,ft.position.copy(ti),an(ti,34,Ys,.8));let Ke=Bt((ae-.7)/.36);r.getWorldDirection(Lt.position),he=ti.clone().lerp(Lt.position.multiplyScalar(1.05).add(r.position),Math.pow(Ke,1.7))}!ye.sol&&ae>.42&&(ye.sol=1,Xt=0,vt.position.set(he.x,.02,he.z)),!ye.hit&&ae>=.7+ye.dt&&(ye.hit=!0,pc()),!ye.pose&&ae>=(ye.smash,1.12)&&(ye.pose=!0,_e=ye.vers,Re=0,V[_e].forEach(Ke=>Ke.userData.touche_=0),oe.userData.boum&&_e===1&&(oe.userData.boum=!1),_e===1&&(oe.userData.boum=!1),kt(_e)),ae>2.5+ye.dt&&(V[ye.de].forEach(Ke=>{Ke.visible=!1,ei.delete(Ke)}),ye.de===1&&(oe.userData.boum=!1),ye=null,e.fini&&e.fini(_e))}if(Tn&&(Tn.t+=D,ze=Tn.t,he=ee(Tn.t,1),!Tn.hit&&Tn.t>=.7&&(Tn.hit=!0,z=0,ft.position.copy(ti),ui=.45,V[_e].forEach(ae=>{let Ke=ae.userData;Ke.corps&&(Ke.k==="dodo"?Ke.reveil=2.4:Ke.attente=.32)}),e.rally&&e.rally(),an(ti,40,Ys,.7),_e===1&&oe.userData.pts.forEach(()=>{})),Tn.t>1.7&&(Tn=null)),Ue=he&&ze<1.05?he:null,ye&&ye.smash&&ye.hit&&(he=null),it.visible=!!he,he){it.position.copy(he);let ae=ze,Ke=ae>.4&&ae<.5?.7:1;it.scale.set(1/Math.sqrt(Ke),Ke,1/Math.sqrt(Ke)),ye&&ye.smash&&ae>.7&&it.scale.setScalar(1+3.2*Math.pow(Bt((ae-.7)/.36),3)),dt.unshift(he.clone())}else dt.length&&dt.pop();dt.length=Math.min(dt.length,16);for(let ae=0;ae<16;ae++){let Ke=dt[ae];Lt.position.copy(Ke||He(0,-90,0)),Lt.scale.setScalar(Ke?1-ae/16:.001),Lt.rotation.set(0,0,0),Lt.updateMatrix(),Je.setMatrixAt(ae,Lt.matrix)}(Je.visible=dt.length>0)&&(Je.instanceMatrix.needsUpdate=!0),(!ye||ye.pose)&&ls(_e,Re),ye&&!ye.hit&&ls(ye.de,9),ot(_e===1&&(!ye||ye.pose||!ye.hit)?ye&&!ye.pose?9:Re:9,D,It),ei.forEach((ae,Ke)=>{ae.v.y-=9*D,Ke.position.addScaledVector(ae.v,D),Ke.rotation.x+=ae.w.x*D,Ke.rotation.y+=ae.w.y*D,Ke.rotation.z+=ae.w.z*D}),V.flat().forEach(ae=>{ae.visible&&!ei.has(ae)&&et(ae,bn,D||.001)}),j.visible&&!ei.has(j)&&(j.position.y+=Math.sin(bn*2)*.03),Ne.forEach((ae,Ke)=>{let pn=(bn*.34+Ke/3)%1,$s=_e===0&&!ei.has(U)&&!U.userData.reveil&&Re>1.1;ae.visible=$s,ae.position.set(1.05+pn*.75+Math.sin(pn*6+Ke)*.12,2.7+pn*1.35,.5),ae.scale.setScalar(.2+pn*.38),ae.material.opacity=Math.sin(pn*Ze)*.95}),We.visible&&We.userData.maj&&(_e===5&&Re<.55&&(We.userData.ag=0),We.userData.maj(D)),kr||xe(D),B(4)&&ut.forEach((ae,Ke)=>ae.visible&&ae.userData.ampoules(bn,_e===4&&Re<9?Bt((Re-.75-Ke*.2)/.7):1)),_e===4&&ut.forEach(ae=>{let Ke=ae.userData;Ke.bond===void 0||ei.has(ae)||(Ke.bond+=D*1.5,Ke.bond>=1?Ke.bond=void 0:Ke.bond>0&&(ae.position.y+=Math.sin(Ke.bond*Ze)*.55))}),V[_e].forEach(ae=>{let Ke=ae.userData;if(Ke.saut&&!ei.has(ae)){Ke.saut=Math.max(0,Ke.saut-D*1.25);let pn=1-Ke.saut;ae!==oe&&(ae.position.y+=Math.sin(pn*Ze)*1.1),ae.rotation.y+=Hi(pn)*Ze*2*(ae===j?2:1)}Ke.dec&&Ke.dec.fl&&ae.children.forEach((pn,$s)=>{if(!pn.userData.gonfle)return;let di=pn.userData;di.eclate>0&&(di.eclate-=D);let cs=di.eclate>.6?0:di.eclate>0?df(1-di.eclate/.6):1,ke=Math.max(.001,cs);pn.scale.set(ke,1.18*ke,ke)})});let Ce=rs[ye&&ye.hit?ye.vers:_e],pe=Math.min(1,D*4.5);d.color.lerp(Ri.t.set(Ce.table),pe),N.color.lerp(Ri.r.set(Ce.rim),pe),P.color.copy(N.color),I.color.lerp(Ri.r.set(Ce.key),pe),Ri.b+=(Ce.beam-Ri.b)*pe,K.forEach((ae,Ke)=>{ae.visible=Ri.b>.004,ae.material.uniforms.o.value=Ri.b*(Ke<2?1:.7),ae.material.uniforms.c.value.copy(Ke%2?N.color:I.color),ae.rotation.z=(Ke%2?-1:1)*(.2+Math.sin(bn*.9+Ke*1.7)*.26),ae.rotation.x=-.12+Math.cos(bn*.7+Ke)*.12});let $e=_e===4?.75:V[_e].some(ae=>ae.userData.joie>0)?1:Re<2.4?.8:0;_t+=($e-_t)*Math.min(1,D*4),ie.maj(ye&&ye.hit&&!ye.pose&&!ye.smash?-1:_e,ye&&ye.smash&&ye.hit&&!ye.pose?-1:Re,ye&&ye.hit&&!ye.smash?{n:ye.de,q:ye.t-.7}:{n:-1,q:9},bn,D,_t),yt.forEach(({o:ae,m:Ke})=>{let pn=ae.visible&&!ei.has(ae)&&!(ae===oe&&oe.userData.boum);if(Ke.visible=pn,!pn)return;let $s=ae===Me?.455:.012,di=Math.max(0,ae.position.y-(ae===Me?.45:ae===j?.29:0)),cs=1/(1+di*1.6),ke=ae===We?2.7:ae===oe?3.6:ae===j?1.9:ae===se?1.25:1.95;Ke.position.set(ae.position.x,$s,ae.position.z+.06),Ke.scale.set(ke*(.7+.3*cs),ke*.62*(.7+.3*cs),1),Ke.material.opacity=.5*cs*(ae===Me&&zt(ae)?0:1)}),z+=k,Xt+=k,ft.visible=z<.7,vt.visible=Xt<.5,ft.scale.setScalar(.3+Hi(Bt(z/.7))*6),ft.material.opacity=(1-Bt(z/.7))*.5,ft.quaternion.copy(r.quaternion),vt.scale.setScalar(.15+Hi(Bt(Xt/.5))*1.1),vt.material.opacity=(1-Bt(Xt/.5))*.8;let xt=!1;qt.forEach((ae,Ke)=>{ae.l<=0&&ae.z||(xt=!0,ae.z=ae.l<=0,ae.l>0&&(ae.l-=D,ae.v.y-=6.5*D,ae.v.multiplyScalar(1-1.1*D),ae.p.addScaledVector(ae.v,D),ae.r.addScaledVector(ae.w,D),ae.p.y<.03&&Math.abs(ae.p.x)<g&&ae.p.z<p&&(ae.p.y=.03,ae.v.set(0,0,0),ae.w.set(0,0,0),ae.r.x=-Ze/2,ae.r.y=0)),Lt.position.copy(ae.p),Lt.rotation.set(ae.r.x,ae.r.y,ae.r.z),Lt.scale.setScalar(ae.l>0?Math.min(1.25,ae.l*2.5):0),Lt.updateMatrix(),Se.setMatrixAt(Ke,Lt.matrix))}),(Se.visible=xt)&&(Se.instanceMatrix.needsUpdate=!0);let Yt=Ie==="neige",fn=Ie==="or";w.forEach((ae,Ke)=>{ae.p.y+=(fn?.28:-(Yt?.62:1.15))*ae.v*D,ae.p.x+=Math.sin(bn*.8+ae.a)*.18*D,ae.p.y<-1.2&&(ae.p.y=8.5),ae.p.y>8.6&&(ae.p.y=-1),Lt.position.copy(ae.p),J.copy(ae.p).project(r);let pn=(1-J.y)/2*(l+c)<c+4;Yt||fn?(Lt.quaternion.copy(r.quaternion),Lt.scale.setScalar((Yt?.075:.05)*ae.s*(fn?.5+.7*Math.abs(Math.sin(bn*2+ae.b)):1))):(Lt.rotation.set(bn*2.2*ae.v+ae.a,bn*1.6+ae.b,ae.a),Lt.scale.set(.15*ae.s,.09*ae.s,1)),pn&&Lt.scale.setScalar(0),Lt.updateMatrix(),C.setMatrixAt(Ke,Lt.matrix)}),C.instanceMatrix.needsUpdate=!0,ui*=Math.pow(.02,k*1.6);let An=ui*.13,En=ye?Math.sin(Bt(ye.t/1.6)*Ze)*.9:0,Jn=h?1.95:1.86,kn=1-Hi(Bt(Re/1.9)),Vn=[-1,1,-1,1,1,1][_e],Hn=ye&&!ye.pose?0:kn;r.position.set(jn*1.15+Vn*Hn*3.1+Math.sin(It*.28)*.35+(Math.random()-.5)*An,Jn+1.05+Qn*.45+Hn*(_e===3?-1.1:.9)+Math.sin(It*.21)*.12+(Math.random()-.5)*An,f-En-Hn*1.3-Math.min(Re,9)*.045),r.position.y+=qe*1.9,r.lookAt(0,Jn-qe*.7,0),r.rotateZ(Vn*Hn*.09);let jh=ye&&!ye.pose?0:Hi(Bt((Re-1.25)/1.5));Ee+=((_e===5?.7:_e===3?1.15:_e===2?.95:1.2)*jh-Ee)*Math.min(1,k*6),W||te.rendre(Ee,_e===2?.35:.95,!!ye&&ye.smash&&ye.t>.62&&ye.t<1.5,Vt-- >0)}kt(0);function Ye(k,W){let Q=!1;return V[_e].forEach(D=>{if(Q||D.userData.corps||!D.visible||ei.has(D))return;let he=D.userData;if(he.dec&&he.dec.fl){D.children.forEach(xt=>{if(Q||!xt.userData.gonfle||xt.scale.x<.5)return;let Yt=Cs(xt.getWorldPosition(He(0,0,0)));Math.hypot(Yt.x-k,Yt.y-W)<l*.085&&(Q=!0,xt.userData.eclate=2.6,an(xt.getWorldPosition(He(0,0,0)),46,["#"+xt.material.color.getHexString(),"#ffffff"],.8))});return}let ze=he.tape==="cadeau",Ce=he.tape==="chiffre"||he.tape==="marqueur",pe=D===j?He(0,1.1,0):ze?He(0,.3,0):Ce?He(0,.85,0):D===oe?He(0,1.5,0):null;if(!pe)return;let $e=Cs(pe.add(D.position));Math.hypot($e.x-k,$e.y-W)<l*(D===oe?.2:D===j?.16:Ce?.14:.075)&&(Q=!0,he.tape==="marqueur"?he.ag=0:he.saut=1,an(D.position.clone().add(He(0,D===oe?3.2:ze?.6:1.7,.3)),ze?40:60,D===j||Ce?["#ffc533","#fff","#ff8a00"]:Ys,.85))}),Q}let vn=k=>{V.flat().forEach(W=>W.visible=!1),_e=k,Re=9,kt(k),d.color.set(rs[k].table),N.color.set(rs[k].rim)};function Ct(k){vn(k),G(k),bn=It=20,Re=8.6,jn=Qn=0,V[k].forEach(W=>{let Q=W.userData;Q.corps&&(Q.gt=Q.bl=99,Q.g=[0,0],Q.gi=[0,0])});for(let W=0;W<40;W++)en(1/60,!0);We.userData.maj&&(We.userData.ag=k===5&&!e.marque?9:0),Vt=3}let wn=5,tn=.7;function Js(k){return k=(k%(2*wn)+2*wn)%(2*wn),k>wn&&(k=2*wn-k),k<tn?k*k/(2*tn):k>wn-tn?wn-tn-(wn-k)*(wn-k)/(2*tn):k-tn/2}function Ii(k,W){Ct(k),Re=12.1,kr=!0;let Q=Js(W);for(;Q>1e-6;){let D=Math.min(.03333333333333333,Q);en(D,!0),Q-=D}kr=!1,Vt=3,V[k].forEach(D=>{let he=D.userData;he.corps&&(he.gt=.6,he.bl=1.4)})}function Xi(){let k=V[_e].find(he=>he.userData.corps),W=new xi().setFromObject(k),Q=[1e9,1e9,-1e9,-1e9],D=new F;for(let he=0;he<8;he++){D.set(he&1?W.max.x:W.min.x,he&2?W.max.y:W.min.y,he&4?W.max.z:W.min.z);let ze=Cs(D);Q[0]=Math.min(Q[0],ze.x),Q[1]=Math.min(Q[1],ze.y),Q[2]=Math.max(Q[2],ze.x),Q[3]=Math.max(Q[3],ze.y)}return Q}async function At(){n.environment=await s;let k=[],W=[],Q=[];n.children.forEach(Ce=>{if(Ce.isLight||Ce===te.mir)return;let pe=0;Ce.traverse($e=>{($e.isMesh||$e.isSprite)&&(pe|=$e.layers.mask)}),(pe&2?W:k).push(Ce)});let D=async(Ce,pe,$e)=>{for(let xt of Ce)r.layers.set($e),t.setRenderTarget(pe),Q.push(t.compileAsync(xt,r,n)),t.setRenderTarget(null),await Vr()};await D(W,te.A,1),await D(k,null,0),te.mir.visible&&await D(k,te.mir.getRenderTarget(),0),r.layers.set(0),await Promise.race([Promise.all(Q),new Promise(Ce=>setTimeout(Ce,6e3))]);let he=new Set;n.traverse(Ce=>{[].concat(Ce.material||[]).forEach(pe=>{for(let $e in pe){let xt=pe[$e];xt&&xt.isTexture&&!xt.isRenderTargetTexture&&xt.image&&he.add(xt)}})}),Q.length=0,await Promise.race([te.prets(),new Promise(Ce=>setTimeout(Ce,3e3))]);let ze=0;for(let Ce of he)t.initTexture(Ce),++ze%2===0&&await Vr()}let Pt=t.getContext(),Gn=Pt.getExtension("EXT_disjoint_timer_query_webgl2"),Ft=()=>{let k=performance.now();return Pt.readPixels(0,0,1,1,Pt.RGBA,Pt.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-k};function ln(k=1/60){if(!Gn){let he=Math.min(Ft(),Ft()),ze=performance.now();return en(k),Ft(),Promise.resolve(Math.max(0,performance.now()-ze-he))}let W=Pt.createQuery(),Q=performance.now();Pt.beginQuery(Gn.TIME_ELAPSED_EXT,W),en(k),Pt.endQuery(Gn.TIME_ELAPSED_EXT);let D=performance.now()-Q;return new Promise(he=>{let ze=0,Ce=()=>{if(Pt.isContextLost()||++ze>50)return he(99);if(!Pt.getQueryParameter(W,Pt.QUERY_RESULT_AVAILABLE))return setTimeout(Ce,8);let pe=Pt.getQueryParameter(W,Pt.QUERY_RESULT)/1e6;Pt.deleteQuery(W),he(Math.max(pe,D))};setTimeout(Ce,8)})}let ni=0;function Ka(){return ni>=5?!1:(ni++===2&&!h?te.reflet=!1:a*=.86,Tt(o,l,c),!0)}return{info:()=>({...t.info.render,programmes:t.info.programs.length}),coins:k=>{te.coins=k,te.forme()},image:k=>{let W=te.gomme,Q=te.x0;return te.gomme=!1,te.x0=0,en(.001),te.gomme=W,te.x0=Q,i.toDataURL("image/webp",k)},toucher:Ye,qualite:Ka,affiche:Ct,attente:Ii,boite:Xi,chauffer:At,chrono:ln,async amorce(){await te.amorce(Vr);let k=_e,W=[...new Set(q.map(Q=>Q))];if(W.length>1){for(let Q of W){kt(Q),C.visible=!0;let D=n.children.filter(he=>!he.isLight&&he!==C&&he.visible);D.forEach(he=>he.visible=!1),r.layers.set(0),t.render(n,r),te.mir.visible&&(t.setRenderTarget(te.mir.getRenderTarget()),t.render(n,r),t.setRenderTarget(null)),D.forEach(he=>he.visible=!0)}kt(k),r.layers.enable(3)}},defile:k=>qe=k,pas:en,taille:Tt,aller:$a,servir:A,pointe:(k,W)=>{Es.x=k,Es.y=W},occupe:()=>!!ye,heros:()=>Cs(He(_e===5?nt.position.x:_e===3?Me.position.x:_e===1?se.position.x:0,_e===1?1.3:_e===3?2.2:1.9,0)),debut:k=>{V.flat().forEach(W=>{W.visible=!1,W.userData.touche_=0}),_e=k,Re=-.15,kt(k),d.color.set(rs[k].table),N.color.set(rs[k].rim),G(k)},fixer:vn,cur:()=>_e}}window.TTR3D=function(i,e,t={}){let n=l=>i.querySelector(l),s=n("canvas"),r=getComputedStyle(n(".c3-t")),a=[r.fontWeight,r.fontFamily],o=async()=>{let l,c=0,h=0,f=!0,d=!1,u=null,g=0,_=0,p=0,m=B=>new Promise(X=>setTimeout(X,B)),v=t.rot||e.length,S=7,y=[...n(".c3-fo").children],T="cubic-bezier(.16,1,.3,1)",M=(B,X,$,oe)=>{let j=e.indexOf(B),U=y[c],se=y[j];if(c=j,h=0,t.texte(j),oe)return;let ge=Math.hypot(Math.max(X.x,i.clientWidth-X.x),Math.max(X.y,i.clientHeight-X.y))+20;$?n(".c3-ecl").animate([{opacity:1,clipPath:`circle(${ge}px at ${X.x}px ${X.y}px)`},{opacity:1,clipPath:`circle(0px at ${X.x}px ${X.y}px)`}],{duration:620,easing:"cubic-bezier(.5,0,.2,1)"}):(U.style.visibility="visible",se.animate([{clipPath:`circle(0px at ${X.x}px ${X.y}px)`},{clipPath:`circle(${ge}px at ${X.x}px ${X.y}px)`}],{duration:900,easing:T}).onfinish=()=>{y[c]!==U&&(U.style.visibility="hidden")}),[...n(".c3-tx").children].forEach((Me,le)=>Me.animate([{opacity:0,transform:"translateY(26px)"},{opacity:1,transform:"none"}],{duration:700,delay:120+le*80,easing:T,fill:"backwards"}))};try{l=await xf(s,{scenes:e,police:a,impact:M,marque:t.marque,fini(){}})}catch{i.classList.add("sans");return}let x=(B,X=1)=>{if(B=(B+e.length)%e.length,!(B===c||l.occupe())){if(d){l.fixer(e[B]),M(e[B],null,0,!0);for(let $=0;$<40;$++)l.pas(.03,$<39);return}l.aller(e[B],X)}},b=()=>{let B=i.clientWidth,X=i.clientHeight,$=s.offsetHeight-X,oe=getComputedStyle(i),j=le=>parseFloat(oe["border"+le+"Radius"])||0,U=j("TopLeft"),se=j("TopRight"),ge=j("BottomRight"),Me=j("BottomLeft");l.coins([U,se,ge,Me]),l.taille(B,X,$)};b();try{if(await l.chauffer(),await m(30),l.affiche(e[0]),await m(30),await l.amorce(),l.pas(1/60),await m(30),l.pas(1/60),!t.test){for(let X=0;X<4;X++){p=99;for(let $=0;$<3&&p>=9;$++)p=Math.min(p,await l.chrono()),await m(12);if(p<9||p===99)break;l.qualite()}l.affiche(e[0])}let B=t.test?null:i.c3an;if(B&&B.currentTime!==null){let X=B.currentTime;l.attente(e[0],X/1e3);let $=(B.currentTime-X)/1e3+.05;for(;$>0;)l.pas(Math.min($,.033),!0),$-=.033}l.pas(1/60)}catch{i.classList.add("sans");return}addEventListener("resize",b),i.classList.add("pret"),new IntersectionObserver(B=>f=B[0].isIntersecting).observe(i),i.addEventListener("c3aller",B=>x(B.detail,B.detail>c?1:-1));let R=n(".c3-pz");R.hidden=!1,R.onclick=()=>{d=!d,i.classList.toggle("arret",d),R.setAttribute("aria-label",d?"Relancer l’animation":"Mettre l’animation en pause")};let E=B=>{let X=i.getBoundingClientRect();return{x:B.clientX-X.left,y:B.clientY-X.top,w:X.width,h:X.height}};if(i.addEventListener("pointermove",B=>{let X=E(B);l.pointe(X.x/X.w*2-1,1-X.y/X.h*2)}),i.addEventListener("pointerleave",()=>l.pointe(0,0)),i.addEventListener("pointerdown",B=>{B.target.closest("a,button")||(u=B.clientX,g=B.clientY)}),addEventListener("pointerup",B=>{if(u===null)return;let X=B.clientX-u,$=Math.hypot(X,B.clientY-g);if(u=null,v>1&&Math.abs(X)>40){x((c+(X<0?1:-1)+v)%v,X<0?1:-1);return}if($>9||d)return;let oe=E(B),j=l.heros();Math.hypot(oe.x-j.x,oe.y-j.y)<Math.min(oe.w,oe.h)*.3?l.servir():l.toucher(oe.x,oe.y)}),addEventListener("pointercancel",()=>u=null),addEventListener("scroll",()=>{let B=i.getBoundingClientRect();l.defile(Math.min(1,Math.max(0,-B.top/B.height)))},{passive:!0}),t.test){window.__z={E:l,aller:x,pas:(B,X=1/60)=>{for(let $=0;$<B;$++)l.pas(X,$<B-1)}};return}setTimeout(()=>{!d&&f&&!l.occupe()&&l.servir()},1300);let I=1/60,N=1/60,P=0,O=0,H=0,K=0,V=0,q=99;(function B(X){if(!i.isConnected)return;requestAnimationFrame(B);let $=_?(X-_)/1e3:1/60;if($<.0095&&_)return;if(_=X,!f||document.hidden||d){P=O=0;return}K+=$,K>1.5&&$<.12&&!V&&(P++,$>N*1.45&&O++,P===45&&(H=O>=4?H+1:Math.max(0,H-.5),P=O=0,H>=2&&(H=0,V=6,q=99))),I=Math.abs($-I)<I*.3?I+($-I)*.18:$,v>1&&!i.querySelector(":focus-visible")&&$<.2&&(h+=$)>S&&(h=0,x((c+1)%v));let oe=Math.min(Math.max(I,0),.05);V>1?(V--,l.chrono(oe).then(j=>{q=Math.min(q,j),V===1&&(V=0,q>=10&&q<99?(K=.9,l.qualite()):K=-30)})):l.pas(oe)})(0)};Promise.race([document.fonts.load(a[0]+" 40px "+a[1],"TT ROSENAU 1"),new Promise(l=>setTimeout(l,900))]).then(o,o)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
