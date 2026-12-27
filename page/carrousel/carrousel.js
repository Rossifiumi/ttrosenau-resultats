(()=>{var ku=0,sh=1,Vu=2;var ks=1,Hu=2,Dr=3,bs=0,Ln=1,jt=2,is=0,Ts=1,Dn=2,rh=3,ah=4,Da=5;var Vs=100,Wu=101,Xu=102,qu=103,Yu=104,Na=200,ml=201,Zu=202,Qu=203,oh=204,Hs=205,Ju=206,$u=207,Ku=208,ju=209,ed=210,td=211,nd=212,id=213,sd=214,Do=0,No=1,Uo=2,xr=3,Fo=4,Oo=5,Bo=6,zo=7,gl=0,rd=1,ad=2,Gi=0,lh=1,ch=2,hh=3,uh=4,dh=5,fh=6,Ua=7;var ph=300,ss=301,ws=302,Fa=303,Oa=304,es=1e3,Ui=1001,Go=1002,rn=1003,xl=1004;var mh=1005;var qn=1006,od=1007;var rs=1008;var jn=1009,gh=1010,xh=1011,Nr=1012,_l=1013,Ci=1014,Zn=1015,Sn=1016,vl=1017,yl=1018,Ws=1020,_h=35902,vh=35899,yh=1021,Mh=1022,Ri=1023,Fi=1026,ki=1027,Ml=1028,Sl=1029,As=1030,bl=1031;var Tl=1033,Ba=33776,za=33777,Ga=33778,ka=33779,wl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Va=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Gl=37813,kl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,Ql=36492,Jl=36494,$l=36495,Kl=36283,jl=36284,Ha=36285,ec=36286;var ra=2300,ko=2301,Po=2302,qc=2303,Yc=2400,Zc=2401,Qc=2402;var ld=3200;var Wa=0,cd=1,as="",Cn="srgb",Os="srgb-linear",aa="linear",Nt="srgb";var Lo=7680;var hd=519,ud=512,dd=513,fd=514,Sh=515,pd=516,md=517,bh=518,Th=519,wh=35044;var Ah="300 es",mi=2e3,_r=2001;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sf.Float16Array=Float16Array);function bf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=oa("canvas");return i.style.display="block",i}var iu={},vr=null;function la(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=xd(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=xd(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in iu||(iu[e]=!0,lt(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[Do]:Do,[Uo]:Bo,[Fo]:Fo,[xr]:Oo,[No]:No,[Bo]:Uo,[zo]:zo,[Oo]:xr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,ca=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Tf(i,e){return(i%e+e)%e}function vc(i,e,t){return(1-t)*i+t*e}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lh=class Lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var ue=Lh,oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*_;p<0&&(d=-d,u=-u,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*u-c*d,e[t+1]=l*m+h*d+c*f-o*u,e[t+2]=c*m+h*u+o*d-l*f,e[t+3]=h*m-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var F=Dh,yc=new F,su=new oi,Nh=class Nh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],p=s[3],g=s[6],v=s[1],S=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*S+l*M,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+f*T,r[4]=c*p+h*S+f*M,r[7]=c*g+h*y+f*x,r[2]=d*_+u*v+m*T,r[5]=d*p+u*S+m*M,r[8]=d*g+u*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var gt=Nh,Mc=new gt,ru=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wf(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var wt=wf();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ks,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=oa("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Ef=0,bc=new F,Yn=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=qn,a=rs,o=Ri,l=jn,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Es(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ph;Yn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,T=(g+1)/2,M=(h+d)/4,x=(f+_)/4,b=(m+p)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Ut=Uh,Ho=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends Yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pl=class pl{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,m,_,p)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,m=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,m=c*h,_=c*f;t[0]=d+_*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,m=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,m=o*h,_=o*f;t[0]=l*h,t[4]=m*c-u,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=m*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+m,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*l,u=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cf,e,Rf)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),us.crossVectors(n,si),us.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),us.crossVectors(n,si)),us.normalize(),ja.crossVectors(si,us),s[0]=us.x,s[4]=ja.x,s[8]=si.x,s[1]=us.y,s[5]=ja.y,s[9]=si.y,s[2]=us.z,s[6]=ja.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],S=n[7],y=n[11],T=n[15],M=s[0],x=s[4],b=s[8],C=s[12],E=s[1],I=s[5],N=s[9],P=s[13],O=s[2],H=s[6],$=s[10],V=s[14],q=s[3],B=s[7],X=s[11],J=s[15];return r[0]=a*M+o*E+l*O+c*q,r[4]=a*x+o*I+l*H+c*B,r[8]=a*b+o*N+l*$+c*X,r[12]=a*C+o*P+l*V+c*J,r[1]=h*M+f*E+d*O+u*q,r[5]=h*x+f*I+d*H+u*B,r[9]=h*b+f*N+d*$+u*X,r[13]=h*C+f*P+d*V+u*J,r[2]=m*M+_*E+p*O+g*q,r[6]=m*x+_*I+p*H+g*B,r[10]=m*b+_*N+p*$+g*X,r[14]=m*C+_*P+p*V+g*J,r[3]=v*M+S*E+y*O+T*q,r[7]=v*x+S*I+y*H+T*B,r[11]=v*b+S*N+y*$+T*X,r[15]=v*C+S*P+y*V+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*u-c*d,S=o*u-c*f,y=o*d-l*f,T=a*u-c*h,M=a*d-l*h,x=a*f-o*h;return t*(_*v-p*S+g*y)-n*(m*v-p*T+g*M)+s*(m*S-_*T+g*x)-r*(m*y-_*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*_-f*m,C=h*p-d*m,E=h*g-u*m,I=f*p-d*_,N=f*g-u*_,P=d*g-u*p,O=v*P-S*N+y*I+T*E-M*C+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(o*P-l*N+c*I)*H,e[1]=(s*N-n*P-r*I)*H,e[2]=(_*x-p*M+g*T)*H,e[3]=(d*M-f*x-u*T)*H,e[4]=(l*E-a*P-c*C)*H,e[5]=(t*P-s*E+r*C)*H,e[6]=(p*y-m*x-g*S)*H,e[7]=(h*x-d*y+u*S)*H,e[8]=(a*N-o*E+c*b)*H,e[9]=(n*E-t*N-r*b)*H,e[10]=(m*M-_*y+g*v)*H,e[11]=(f*y-h*M-u*v)*H,e[12]=(o*C-a*I-l*b)*H,e[13]=(t*I-n*C+s*b)*H,e[14]=(_*S-m*T-p*v)*H,e[15]=(h*T-f*S+d*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,_=a*h,p=a*f,g=o*f,v=l*c,S=l*h,y=l*f,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(u+y)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+g))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(m+S)*x,s[9]=(p-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,f=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===mi)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pl.prototype.isMatrix4=!0;var Et=pl,js=new F,Mi=new Et,Cf=new F(0,0,0),Rf=new F(1,1,1),us=new F,ja=new F,si=new F,ou=new Et,lu=new oi,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},If=0,cu=new F,er=new oi,Zi=new Et,eo=new F,Yr=new F,Pf=new F,Lf=new oi,hu=new F(1,0,0),uu=new F(0,1,0),du=new F(0,0,1),fu={type:"added"},Df={type:"removed"},tr={type:"childadded",child:null},Tc={type:"childremoved",child:null},wc=!0,Ac=!0,Ht=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new xi,n=new oi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new gt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Yr,eo,this.up):Zi.lookAt(eo,Yr,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Zi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),tr.child=e,this.dispatchEvent(tr),tr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}};Ht.DEFAULT_UP=new F(0,1,0);var je=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Tf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ec(a,r,e+1/3),this.g=Ec(a,r,e),this.b=Ec(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return wt.workingToColorSpace(Fn.copy(this),e),Math.round(St(Fn.r*255,0,255))*65536+Math.round(St(Fn.g*255,0,255))*256+Math.round(St(Fn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Cn){wt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ls),Si.s===0&&(Si.h=Ls.h),Ls.s===0&&(Ls.h=Si.h);let n=vc(Si.h,Ls.h,t),s=vc(Si.s,Ls.s,t),r=vc(Si.l,Ls.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ze;ze.NAMES=Sd;var Bi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new F,Qi=new F,Cc=new F,Ji=new F,nr=new F,ir=new F,pu=new F,Rc=new F,Ic=new F,Pc=new F,Lc=new Ut,Dc=new Ut,Nc=new Ut,Sr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),Qi.subVectors(n,t),Cc.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(Qi),l=bi.dot(Cc),c=Qi.dot(Qi),h=Qi.dot(Cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lc.setScalar(0),Dc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),Qi.subVectors(e,t),bi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),bi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Rc.subVectors(e,n);let l=nr.dot(Rc),c=ir.dot(Rc);if(l<=0&&c<=0)return t.copy(n);Ic.subVectors(e,s);let h=nr.dot(Ic),f=ir.dot(Ic);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(nr,a);Pc.subVectors(e,r);let u=nr.dot(Pc),m=ir.dot(Pc);if(m>=0&&u<=m)return t.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ir,o);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return pu.subVectors(r,s),o=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(pu,o);let g=1/(p+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),no.subVectors(this.max,Zr),sr.subVectors(e.a,Zr),rr.subVectors(e.b,Zr),ar.subVectors(e.c,Zr),!Uc(Uf,sr,rr,ar,no)))return!1;ds.subVectors(rr,sr),fs.subVectors(ar,rr),Ds.subVectors(sr,ar);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Ds.z,Ds.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Ds.z,0,-Ds.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Ds.y,Ds.x,0];return Uc(t,sr,rr,ar,no)?(io.crossVectors(ds,fs),t=[io.x,io.y,io.z],Uc(t,sr,rr,ar,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new F,new F,new F,new F,new F,new F,new F,new F],Ti=new F,to=new _i,sr=new F,rr=new F,ar=new F,ds=new F,fs=new F,Ds=new F,Zr=new F,no=new F,io=new F,Ns=new F,Uf=[1,0,0,0,1,0,0,0,1];function Uc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new F,so=new ue,Ff=0,un=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var br=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Of=new _i,Qr=new F,Fc=new F,ms=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Of.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Fc)),this.expandByPoint(Qr.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bf=0,pi=new Et,Oc=new Ht,or=new F,ri=new _i,Jr=new _i,Di=new F,ro=new F,ao=new F,Bt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Tr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,ri.min),ao.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(ri.min,Jr.min),ao.addVectors(ri.max,Jr.max),ri.expandByPoint(ro),ri.expandByPoint(ao)):(ri.expandByPoint(Jr.min),ri.expandByPoint(Jr.max))}ri.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),Di.add(or)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,f=new F,d=new F,u=new ue,m=new ue,_=new ue,p=new F,g=new F;function v(C,E,I){c[C]=c[E]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(h),d.sub(h),m.sub(u),_.sub(u);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(N),o[C].add(p),o[E].add(p),o[I].add(p),l[C].add(g),l[E].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,E=S.length;C<E;++C){let I=S[C],N=I.start,P=I.count;for(let O=N,H=Math.min(e.count,N+P);O<H;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new F,T=new F,M=new F,x=new F;function b(C){M.fromBufferAttribute(s,C),x.copy(M);let E=o[C];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,E);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,E=n.count;C<E;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new un(d,h,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Es()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Xn=new F,wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.data.array)}},Bc=new F,zf=new F,Gf=new gt,ai=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bc.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gf.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kf=0,zi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ts,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=Hs,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ar=class extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lr,$r=new F,cr=new F,hr=new F,ur=new ue,Kr=new ue,bd=new Et,oo=new F,jr=new F,lo=new F,gu=new ue,zc=new ue,xu=new ue,fa=class extends Ht{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new da(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new wr(n,3,0,!1)),lr.setAttribute("uv",new wr(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;co(oo.set(-.5,-.5,0),hr,a,cr,s,r),co(jr.set(.5,-.5,0),hr,a,cr,s,r),co(lo.set(.5,.5,0),hr,a,cr,s,r),gu.set(0,0),zc.set(1,0),xu.set(1,1);let o=e.ray.intersectTriangle(oo,jr,lo,!1,$r);if(o===null&&(co(jr.set(-.5,.5,0),hr,a,cr,s,r),zc.set(0,1),o=e.ray.intersectTriangle(oo,lo,jr,!1,$r),o===null))return;let l=e.ray.origin.distanceTo($r);l<e.near||l>e.far||t.push({distance:l,point:$r.clone(),uv:Sr.getInterpolation($r,oo,jr,lo,gu,zc,xu,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function co(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*ur.x-s*ur.y,Kr.y=s*ur.x+r*ur.y):Kr.copy(ur),i.copy(e),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(bd)}var Ki=new F,Gc=new F,ho=new F,uo=new F,Xo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gc).addScaledVector(ho,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,C,E,I,N,P,O,H,$,V,q;if(y>=T&&y>=M?(C=l,N=f,H=m,q=g,l>=0?(x=c,b=h,E=d,I=u,P=_,O=p,$=v,V=S):(x=h,b=c,E=u,I=d,P=p,O=_,$=S,V=v)):T>=M?(C=c,N=d,H=_,q=v,c>=0?(x=h,b=l,E=u,I=f,P=p,O=m,$=S,V=g):(x=l,b=h,E=f,I=u,P=m,O=p,$=g,V=S)):(C=h,N=u,H=p,q=S,h>=0?(x=l,b=c,E=f,I=d,P=m,O=_,$=g,V=v):(x=c,b=l,E=d,I=f,P=_,O=m,$=v,V=g)),C===0)return null;let B=x/C,X=b/C,J=1/C,oe=E-B*N,K=I-X*N,U=P-B*H,se=O-X*H,xe=$-B*q,Me=V-X*q,le=xe*se-Me*U,Fe=oe*Me-K*xe,nt=U*K-se*oe;if(s){if(le<0||Fe<0||nt<0)return null}else if((le<0||Fe<0||nt<0)&&(le>0||Fe>0||nt>0))return null;let We=le+Fe+nt;if(We===0)return null;let dt=J*(le*N+Fe*H+nt*q);return(We>0?dt<0:dt>0)?null:this.at(dt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_u=new Et,Us=new Xo,fo=new ms,vu=new F,po=new F,mo=new F,go=new F,yu=new F,Mu=new F,Su=new F,xo=new ue,_o=new ue,vo=new ue,kc=new Ut,yo=new Ut,bu=new F,Mo=new F,fe=class extends Ht{constructor(e=new Bt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(kc.fromBufferAttribute(a[c],t),o?yo.addScaledVector(kc,f):yo.addScaledVector(kc.sub(n),f))}n.add(yo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(fo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(fo,vu)===null||Us.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),Us.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=So(this,g,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let v=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=So(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=y,x=y+1,b=y+2;s=So(this,g,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let v=p,S=p+1,y=p+2;s=So(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vf(i,e,t,n,s,r,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:i}}function So(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,po),i.getVertexAttribute("position",l,mo),i.getVertexAttribute("position",c,go);let h=Vf(i,e,t,n,po,mo,go,bu);if(h){let f=new F;Sr.getBarycoord(bu,po,mo,go,f),s&&(i.getVertexAttribute("uv",o,xo),i.getVertexAttribute("uv",l,_o),i.getVertexAttribute("uv",c,vo),h.uv=new ue().addScaledVector(xo,f.x).addScaledVector(_o,f.y).addScaledVector(vo,f.z)),r&&(i.getVertexAttribute("uv1",o,xo),i.getVertexAttribute("uv1",l,_o),i.getVertexAttribute("uv1",c,vo),h.uv1=new ue().addScaledVector(xo,f.x).addScaledVector(_o,f.y).addScaledVector(vo,f.z)),a&&(i.getVertexAttribute("normal",o,yu),i.getVertexAttribute("normal",l,Mu),i.getVertexAttribute("normal",c,Su),h.normal=new F().addScaledVector(yu,f.x).addScaledVector(Mu,f.y).addScaledVector(Su,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Sr.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=f}return h}var pa=class extends Yn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Et,Tu=new Et,bo=[],wu=new _i,Hf=new Et,ea=new fe,ta=new ms,ln=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),wu.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),ta.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),e.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Tu.multiplyMatrices(n,dr),ea.matrixWorld=Tu,ea.raycast(e,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=r,l.object=this,t.push(l)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(s*this.count),s,this.count,Ml,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fs=new ms,Wf=new ue(.5,.5),To=new F,gs=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,g-m,T-v).normalize(),s[1].setComponents(c+a,u+h,g+m,T+v).normalize(),s[2].setComponents(c+o,u+f,g+_,T+S).normalize(),s[3].setComponents(c-o,u-f,g-_,T-S).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,u-d,g-p,T-y).normalize();else if(s[4].setComponents(c-l,u-d,g-p,T-y).normalize(),t===mi)s[5].setComponents(c+l,u+d,g+p,T+y).normalize();else if(t===_r)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=Wf.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new Et,qo=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends Yn{constructor(e=[],t=ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends Yn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Yn{constructor(e,t,n=Ci,s,r,a,o=rn,l=rn,c,h=Fi,f=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends ts{constructor(e,t=Ci,n=ss,s,r,a=rn,o=rn,l,c=Fi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function m(_,p,g,v,S,y,T,M,x,b,C){let E=y/x,I=T/b,N=y/2,P=T/2,O=M/2,H=x+1,$=b+1,V=0,q=0,B=new F;for(let X=0;X<$;X++){let J=X*I-P;for(let oe=0;oe<H;oe++){let K=oe*E-N;B[_]=K*v,B[p]=J*S,B[g]=O,c.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[g]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(oe/x),f.push(1-X/b),V+=1}}for(let X=0;X<b;X++)for(let J=0;J<x;J++){let oe=d+J+H*X,K=d+J+H*(X+1),U=d+(J+1)+H*(X+1),se=d+(J+1)+H*X;l.push(oe,K,se),l.push(K,U,se),q+=6}o.addGroup(u,q,C),u+=q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xs=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,d=t,u=2*f+d,m=n*2+r,_=s+1,p=new F,g=new F;for(let v=0;v<=m;v++){let S=0,y=0,T=0,M=0;if(v<=n){let C=v/n,E=C*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),M=-e*Math.cos(E),S=C*f}else if(v<=n+r){let C=(v-n)/r;y=-h+C*t,T=e,M=0,S=f+C*d}else{let C=(v-n-r)/n,E=C*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),M=e*Math.sin(E),S=f+d+C*f}let x=Math.max(0,Math.min(1,S/u)),b=0;v===0?b=-.5/s:v===m&&(b=.5/s);for(let C=0;C<=s;C++){let E=C/s,I=E*Math.PI*2,N=Math.sin(I),P=Math.cos(I);g.x=-T*P,g.y=y,g.z=T*N,o.push(g.x,g.y,g.z),p.set(-T*P,M,T*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+b,x)}if(v>0){let C=(v-1)*_;for(let E=0;E<s;E++){let I=C+E,N=C+E+1,P=v*_+E,O=v*_+E+1;a.push(I,N,P),a.push(N,O,P)}}}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ei=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},On=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],p=n/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(u,2));function v(){let y=new F,T=new F,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let C=[],E=b/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,O=P*l+o,H=Math.sin(O),$=Math.cos(O);T.x=I*H,T.y=-E*n+p,T.z=I*$,f.push(T.x,T.y,T.z),y.set(H,x,$).normalize(),d.push(y.x,y.y,y.z),u.push(P,1-E),C.push(m++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let E=_[C][b],I=_[C+1][b],N=_[C+1][b+1],P=_[C][b+1];(e>0||C!==0)&&(h.push(E,I,P),M+=3),(t>0||C!==r-1)&&(h.push(I,N,P),M+=3)}c.addGroup(g,M,0),g+=M}function S(y){let T=m,M=new ue,x=new F,b=0,C=y===!0?e:t,E=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),m++;let I=m;for(let N=0;N<=s;N++){let O=N/s*l+o,H=Math.cos(O),$=Math.sin(O);x.x=C*$,x.y=p*E,x.z=C*H,f.push(x.x,x.y,x.z),d.push(0,E,0),M.x=H*.5+.5,M.y=$*.5*E+.5,u.push(M.x,M.y),m++}for(let N=0;N<s;N++){let P=T+N,O=I+N;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kn=class i extends On{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new F,y=new F,T=new F;for(let M=0;M<t.length;M+=3)u(t[M+0],S),u(t[M+1],y),u(t[M+2],T),l(S,y,T,v)}function l(v,S,y,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let C=v.clone().lerp(y,b/M),E=S.clone().lerp(y,b/M),I=M-b;for(let N=0;N<=I;N++)N===0&&b===M?x[b][N]=C:x[b][N]=C.clone().lerp(E,N/I)}for(let b=0;b<M;b++)for(let C=0;C<2*(M-b)-1;C++){let E=Math.floor(C/2);C%2===0?(d(x[b][E+1]),d(x[b+1][E]),d(x[b][E])):(d(x[b][E+1]),d(x[b+1][E+1]),d(x[b+1][E]))}}function c(v){let S=new F;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new F;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=p(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(y,1-T)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],T=a[v+4],M=Math.max(S,y,T),x=Math.min(S,y,T);M>.9&&x<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let v=new F,S=new F,y=new F,T=new F,M=new ue,x=new ue,b=new ue;for(let C=0,E=0;C<r.length;C+=9,E+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(v).add(S).add(y).divideScalar(3);let I=p(T);_(M,E+0,v,I),_(x,E+2,S,I),_(b,E+4,y,I)}}function _(v,S,y,T){T<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Et;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(St(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(St(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends li{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends Cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Eu=new F,Cu=new F,Vc=new Eh,Hc=new Eh,Wc=new Eh,Bs=class extends li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Vc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,p),Hc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,p),Wc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Hc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Wc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Vc.calc(l),Hc.calc(l),Wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ru(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Xf(i,e){let t=1-i;return t*t*e}function qf(i,e){return 2*(1-i)*i*e}function Yf(i,e){return i*i*e}function ia(i,e,t,n){return Xf(i,e)+qf(i,t)+Yf(i,n)}function Zf(i,e){let t=1-i;return t*t*t*e}function Qf(i,e){let t=1-i;return 3*t*t*i*e}function Jf(i,e){return 3*(1-i)*i*i*e}function $f(i,e){return i*i*i*e}function sa(i,e,t,n,s){return Zf(i,e)+Qf(i,t)+Jf(i,n)+$f(i,s)}var _a=class extends li{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends li{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(e,s.x,r.x,a.x,o.x),sa(e,s.y,r.y,a.y,o.y),sa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends li{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends li{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends li{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends li{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(e,s.x,r.x,a.x),ia(e,s.y,r.y,a.y),ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Ru(o,l.x,c.x,h.x,f.x),Ru(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Bs,CubicBezierCurve:_a,CubicBezierCurve3:Qo,EllipseCurve:Cr,LineCurve:va,LineCurve3:Jo,QuadraticBezierCurve:ya,QuadraticBezierCurve3:$o,SplineCurve:Ma}),Ko=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ns=class extends Ko{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new _a(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bn=class extends ns{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ns().fromJSON(s))}return this}};function Kf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Td(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ip(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Sa(r,a,t,o,l,c,0),a}function Td(i,e,t,n,s){let r;if(s===pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Iu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Iu(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(Ta(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||sn(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ep(i,n,s,r):jf(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tp(zs(i),e),Sa(i,e,t,n,s,r,2)):a===2&&np(i,e,t,n,s,r):Sa(zs(i),e,t,n,s,r,1);break}}}function jf(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&na(s,o,r,l,a,c,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),_=Math.max(o,l,c),p=Math.max(h,f,d),g=$c(u,m,e,t,n),v=$c(_,p,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=g&&y&&y.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&na(o,h,l,f,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&na(o,h,l,f,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=_&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&na(o,h,l,f,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&na(o,h,l,f,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&Ad(n,t,t.next,s)&&ba(n,s)&&ba(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function np(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&up(a,o)){let l=Ed(a,o);a=zs(a,a.next),l=zs(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Td(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hp(c))}s.sort(sp);for(let r=0;r<s.length;r++)t=rp(s[r],t);return t}function sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rp(i,e){let t=ap(i,e);if(!t)return e;let n=Ed(t,i);return zs(n,n.next),zs(t,t.next)}function ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ba(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function op(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function lp(i,e,t,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function na(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&wd(i,e,t,n,s,r,a,o)}function up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dp(i,e)&&(ba(i,e)&&ba(e,i)&&fp(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Rr(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function Ad(i,e,t,n){let s=Ao(sn(i,e,t)),r=Ao(sn(i,e,n)),a=Ao(sn(t,n,i)),o=Ao(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||a===0&&wo(t,i,n)||o===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function dp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function fp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ed(i,e){let t=Kc(i.i,i.x,i.y),n=Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Iu(i,e,t,n){let s=Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jc=class{static triangulate(e,t,n=2){return Kf(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pu(e),Lu(n,e);let a=e.length;t.forEach(Pu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Lu(n,t[l]);let o=jc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ci=class i extends Bt{constructor(e=new Bn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mp,S,y=!1,T,M,x,b;if(g){S=g.getSpacedPoints(h),y=!0,d=!1;let he=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,he),M=new F,x=new F,b=new F}d||(p=0,u=0,m=0,_=0);let C=o.extractPoints(c),E=C.shape,I=C.holes;!wi.isClockWise(E)&&(E=E.reverse());for(let he=0,Te=I.length;he<Te;he++){let ve=I[he];wi.isClockWise(ve)&&(I[he]=ve.reverse())}function P(he){let ve=10000000000000001e-36,Xe=he[0];for(let Ne=1;Ne<=he.length;Ne++){let it=Ne%he.length,Je=he[it],ft=Je.x-Xe.x,pt=Je.y-Xe.y,vt=ft*ft+pt*pt,z=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(Xe.x),Math.abs(Xe.y)),qt=ve*z*z;if(vt<=qt){he.splice(it,1),Ne--;continue}Xe=Je}}P(E),I.forEach(P);let O=I.length,H=E;for(let he=0;he<O;he++){let Te=I[he];E=E.concat(Te)}function $(he,Te,ve){return Te||rt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Te,ve)}let V=E.length;function q(he,Te,ve){let Xe,Ne,it,Je=he.x-Te.x,ft=he.y-Te.y,pt=ve.x-he.x,vt=ve.y-he.y,z=Je*Je+ft*ft,qt=Je*vt-ft*pt;if(Math.abs(qt)>Number.EPSILON){let yt=Math.sqrt(z),It=Math.sqrt(pt*pt+vt*vt),Se=Te.x-ft/yt,Yt=Te.y+Je/yt,et=ve.x-vt/It,at=ve.y+pt/It,R=((et-Se)*vt-(at-Yt)*pt)/(Je*vt-ft*pt);Xe=Se+Je*R-he.x,Ne=Yt+ft*R-he.y;let w=Xe*Xe+Ne*Ne;if(w<=2)return new ue(Xe,Ne);it=Math.sqrt(w/2)}else{let yt=!1;Je>Number.EPSILON?pt>Number.EPSILON&&(yt=!0):Je<-Number.EPSILON?pt<-Number.EPSILON&&(yt=!0):Math.sign(ft)===Math.sign(vt)&&(yt=!0),yt?(Xe=-ft,Ne=Je,it=Math.sqrt(z)):(Xe=Je,Ne=ft,it=Math.sqrt(z/2))}return new ue(Xe/it,Ne/it)}let B=[];for(let he=0,Te=H.length,ve=Te-1,Xe=he+1;he<Te;he++,ve++,Xe++)ve===Te&&(ve=0),Xe===Te&&(Xe=0),B[he]=q(H[he],H[ve],H[Xe]);let X=[],J,oe=B.concat();for(let he=0,Te=O;he<Te;he++){let ve=I[he];J=[];for(let Xe=0,Ne=ve.length,it=Ne-1,Je=Xe+1;Xe<Ne;Xe++,it++,Je++)it===Ne&&(it=0),Je===Ne&&(Je=0),J[Xe]=q(ve[Xe],ve[it],ve[Je]);X.push(J),oe=oe.concat(J)}let K;if(p===0)K=wi.triangulateShape(H,I);else{let he=[],Te=[];for(let ve=0;ve<p;ve++){let Xe=ve/p,Ne=u*Math.cos(Xe*Math.PI/2),it=m*Math.sin(Xe*Math.PI/2)+_;for(let Je=0,ft=H.length;Je<ft;Je++){let pt=$(H[Je],B[Je],it);Fe(pt.x,pt.y,-Ne),Xe===0&&he.push(pt)}for(let Je=0,ft=O;Je<ft;Je++){let pt=I[Je];J=X[Je];let vt=[];for(let z=0,qt=pt.length;z<qt;z++){let yt=$(pt[z],J[z],it);Fe(yt.x,yt.y,-Ne),Xe===0&&vt.push(yt)}Xe===0&&Te.push(vt)}}K=wi.triangulateShape(he,Te)}let U=K.length,se=m+_;for(let he=0;he<V;he++){let Te=d?$(E[he],oe[he],se):E[he];y?(x.copy(T.normals[0]).multiplyScalar(Te.x),M.copy(T.binormals[0]).multiplyScalar(Te.y),b.copy(S[0]).add(x).add(M),Fe(b.x,b.y,b.z)):Fe(Te.x,Te.y,0)}for(let he=1;he<=h;he++)for(let Te=0;Te<V;Te++){let ve=d?$(E[Te],oe[Te],se):E[Te];y?(x.copy(T.normals[he]).multiplyScalar(ve.x),M.copy(T.binormals[he]).multiplyScalar(ve.y),b.copy(S[he]).add(x).add(M),Fe(b.x,b.y,b.z)):Fe(ve.x,ve.y,f/h*he)}for(let he=p-1;he>=0;he--){let Te=he/p,ve=u*Math.cos(Te*Math.PI/2),Xe=m*Math.sin(Te*Math.PI/2)+_;for(let Ne=0,it=H.length;Ne<it;Ne++){let Je=$(H[Ne],B[Ne],Xe);Fe(Je.x,Je.y,f+ve)}for(let Ne=0,it=I.length;Ne<it;Ne++){let Je=I[Ne];J=X[Ne];for(let ft=0,pt=Je.length;ft<pt;ft++){let vt=$(Je[ft],J[ft],Xe);y?Fe(vt.x,vt.y+S[h-1].y,S[h-1].x+ve):Fe(vt.x,vt.y,f+ve)}}}xe(),Me();function xe(){let he=s.length/3;if(d){let Te=0,ve=V*Te;for(let Xe=0;Xe<U;Xe++){let Ne=K[Xe];nt(Ne[2]+ve,Ne[1]+ve,Ne[0]+ve)}Te=h+p*2,ve=V*Te;for(let Xe=0;Xe<U;Xe++){let Ne=K[Xe];nt(Ne[0]+ve,Ne[1]+ve,Ne[2]+ve)}}else{for(let Te=0;Te<U;Te++){let ve=K[Te];nt(ve[2],ve[1],ve[0])}for(let Te=0;Te<U;Te++){let ve=K[Te];nt(ve[0]+V*h,ve[1]+V*h,ve[2]+V*h)}}n.addGroup(he,s.length/3-he,0)}function Me(){let he=s.length/3,Te=0;le(H,Te),Te+=H.length;for(let ve=0,Xe=I.length;ve<Xe;ve++){let Ne=I[ve];le(Ne,Te),Te+=Ne.length}n.addGroup(he,s.length/3-he,1)}function le(he,Te){let ve=he.length;for(;--ve>=0;){let Xe=ve,Ne=ve-1;Ne<0&&(Ne=he.length-1);for(let it=0,Je=h+p*2;it<Je;it++){let ft=V*it,pt=V*(it+1),vt=Te+Xe+ft,z=Te+Ne+ft,qt=Te+Ne+pt,yt=Te+Xe+pt;We(vt,z,qt,yt)}}}function Fe(he,Te,ve){l.push(he),l.push(Te),l.push(ve)}function nt(he,Te,ve){dt(he),dt(Te),dt(ve);let Xe=s.length/3,Ne=v.generateTopUV(n,s,Xe-3,Xe-2,Xe-1);ht(Ne[0]),ht(Ne[1]),ht(Ne[2])}function We(he,Te,ve,Xe){dt(he),dt(Te),dt(Xe),dt(Te),dt(ve),dt(Xe);let Ne=s.length/3,it=v.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);ht(it[0]),ht(it[1]),ht(it[3]),ht(it[1]),ht(it[2]),ht(it[3])}function dt(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function ht(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,e.options)}},mp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-f),new ue(d,1-m),new ue(_,1-g)]:[new ue(o,1-l),new ue(h,1-f),new ue(u,1-m),new ue(p,1-g)]}};function gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gs=class i extends Bt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new F,d=new ue,u=new F,m=new F,_=new F,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,u.x=g*1,u.y=-p,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let v=0;v<=t;v++){let S=n+v*h*s,y=Math.sin(S),T=Math.cos(S);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*T,a.push(f.x,f.y,f.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let x=l[3*M+0]*y,b=l[3*M+1],C=l[3*M+0]*T;c.push(x,b,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,T=y,M=y+e.length,x=y+e.length+1,b=y+1;r.push(T,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*d-a;for(let S=0;S<c;S++){let y=S*f-r;m.push(y,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),M=v+1+c*g;u.push(S,y,M),u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wa=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new F,m=new ue;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let v=g+p,S=v,y=v+n+1,T=v+n+2,M=v+1;o.push(S,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Aa=class i extends Bt{constructor(e=new Bn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,m=d.holes;wi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];wi.isClockWise(v)===!0&&(m[p]=v.reverse())}let _=wi.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];u=u.concat(v)}for(let p=0,g=u.length;p<g;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=_.length;p<g;p++){let v=_[p],S=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function xp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kt=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=a+S*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let C=b/t,E=s+C*r;f.x=-M*Math.cos(E),f.y=T,f.z=M*Math.sin(E),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(C+x,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=h[g][v+1],y=h[g][v],T=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&u.push(S,y,M),(g!==n-1||l<Math.PI)&&u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mn=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new F,u=new F,m=new F;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(g,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Du(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var ic={clone:Xs,merge:zn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends Pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vi=class extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},el=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,o=2*t-n;break;case Qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=e,l=2*n-t;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-u)*p+(1.5+u)*_+.5*m,y=u*p-u*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+S*a[l+T]+y*a[f+T];return r}},il=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},sl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,u=e-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=u*d+m*2,v=f[g],S=f[g+1],y=e*d+m*2,T=h[y],M=h[y+1],x=Sp(n,t,v,T,s);r[m]=Cd(x,_,S,M,p)}return r}};function Cd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Cd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(Uu(this.settings.inTangents,e),Uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let _=t[f+m];if(_!==t[d+m]||_!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=ko;var ys=class extends ui{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ra;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";var ol=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="number";var ll=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ui{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ra;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="vector";var hl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new hl,ul=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new Et,Fu=new F,Ou=new F,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new F,Ro=new oi,Ni=new F,Ia=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Ro,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Co,Ro,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Ro,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new F,Bu=new ue,zu=new ue,Rn=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,zu),t.subVectors(zu,Bu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_c*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eh=class extends Ra{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ca*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},th=class extends Ra{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pr=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var pr=-90,mr=1,Lr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new Rn(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rh="\\[\\]\\.:\\/",bp=new RegExp("["+Rh+"]","g"),Ih="[^"+Rh+"]",Tp="[^"+Rh.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Ap=/(WCOD+)?/.source.replace("WCOD",Tp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Rp=new RegExp("^"+wp+Ap+Ep+Cp+"$"),Ip=["material","materials","bones","map"],Io=["__proto__","constructor","prototype"],nh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Io.includes(n)||Io.includes(t.objectIndex)||Io.includes(s)||Io.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=nh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var Fh=class Fh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var ih=Fh,Gu=new ue,fl=class{constructor(e=new ue(1/0,1/0),t=new ue(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var La=class{constructor(){this.type="ShapePath",this.color=new ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let d=0,u=f-1;d<f;u=d++){let m=c[d],_=c[u];m.y>l.y!=_.y>l.y&&l.x<(_.x-m.x)*(l.y-m.y)/(_.y-m.y)+m.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ue);if(e(h,l))return h;let f=h.y,d=[],u=l.length;for(let m=0;m<u;m++){let _=l[m],p=l[(m+1)%u];if(_.y>f!=p.y>f){let g=_.x+(f-_.y)*(p.x-_.x)/(p.y-_.y);d.push(g)}}return d.length>1&&(d.sort((m,_)=>m-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(lt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=wi.area(c);if(h===0)continue;let f=new fl;for(let d=0;d<c.length;d++)f.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let d=r[f];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Bn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ns;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Ph(i,e,t,n){let s=Pp(n);switch(t){case yh:return i*e;case Ml:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case As:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Il:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Va:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i){switch(i){case jn:case gh:return{byteLength:1,components:1};case Nr:case xh:case Sn:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case Ci:case _l:case Zn:return{byteLength:4,components:1};case _h:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $d(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Op(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let _=d[u],p=d[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,d[u]=p)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let p=d[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ANISOTROPY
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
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
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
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
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Q0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Bp,alphahash_pars_fragment:zp,alphamap_fragment:Gp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Hp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:Yp,begin_vertex:Zp,beginnormal_vertex:Qp,bsdfs:Jp,iridescence_fragment:$p,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:tm,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Rm,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:Sm,fog_pars_fragment:bm,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:wm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Em,lights_pars_begin:Cm,lights_toon_fragment:Im,lights_toon_pars_fragment:Pm,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Nm,lights_physical_pars_fragment:Um,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,lightprobes_pars_fragment:zm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Hm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:Jm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:d0,premultiplied_alpha_fragment:f0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:v0,shadowmap_pars_vertex:y0,shadowmap_vertex:M0,shadowmask_pars_fragment:S0,skinbase_vertex:b0,skinning_pars_vertex:T0,skinning_vertex:w0,skinnormal_vertex:A0,specularmap_fragment:E0,specularmap_pars_fragment:C0,tonemapping_fragment:R0,tonemapping_pars_fragment:I0,transmission_fragment:P0,transmission_pars_fragment:L0,uv_pars_fragment:D0,uv_pars_vertex:N0,uv_vertex:U0,worldpos_vertex:F0,background_vert:O0,background_frag:B0,backgroundCube_vert:z0,backgroundCube_frag:G0,cube_vert:k0,cube_frag:V0,depth_vert:H0,depth_frag:W0,distance_vert:X0,distance_frag:q0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:Q0,linedashed_frag:J0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},qs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:is});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=qn),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new fe(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ss||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(i,e,t){return new qs(i,{minFilter:rs,generateMipmaps:e,type:Sn,colorSpace:Os,depthBuffer:t})}function Or(i,e,t){return new In({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Ln,blending:is,depthTest:!1,depthWrite:!1})}function Id(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xg=256,Ld=256,_g=512,zh=class{constructor(e){this._cubeMapGenerator=new ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),xg),o=Math.min(2*a,Ld),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ss||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tc(s),Ld),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vg(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ke={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Hi={basic:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:zn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:zn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:zn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ze(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:zn([ke.points,ke.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:zn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:zn([ke.common,ke.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:zn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:zn([ke.sprite,ke.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:zn([ke.common,ke.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:zn([ke.lights,ke.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Hi.physical={uniforms:zn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var sc={r:0,b:0,g:0},yg=new Et,Kd=new gt;Kd.set(-1,0,0,0,1,0,0,0,1);function Mg(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,m=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ss||x===ws||x===Fa||x===Oa)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(T):M=e.get(M)}return M}function p(T){let M=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new zh(i)),x.renderTarget=m.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(T){let M=!1,x=_(T);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new yn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Xs(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=wt.getTransfer(x.colorSpace)!==Nt,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new Gt(2,2),new In({name:"BackgroundMaterial",uniforms:Xs(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=wt.getTransfer(x.colorSpace)!==Nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(sc,Ch(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:g,addToRenderList:v,dispose:y}}function Sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,P,O,H){let $=!1,V=f(I,O,P,N);r!==V&&(r=V,c(r.object)),$=u(I,O,P,H),$&&m(I,O,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(I,N,P,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,N,P,O){let H=O.wireframe===!0,$=n[N.id];$===void 0&&($={},n[N.id]=$);let V=I.isInstancedMesh===!0?I.id:0,q=$[V];q===void 0&&(q={},$[V]=q);let B=q[P.id];B===void 0&&(B={},q[P.id]=B);let X=B[H];return X===void 0&&(X=d(l()),B[H]=X),X}function d(I){let N=[],P=[],O=[];for(let H=0;H<t;H++)N[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:O,object:I,attributes:{},index:null}}function u(I,N,P,O){let H=r.attributes,$=N.attributes,V=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let J=H[B],oe=$[B];if(oe===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor)),J===void 0||J.attribute!==oe||oe&&J.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(I,N,P,O){let H={},$=N.attributes,V=0,q=P.getAttributes();for(let B in q)if(q[B].location>=0){let J=$[B];J===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let oe={};oe.attribute=J,J&&J.data&&(oe.data=J.data),H[B]=oe,V++}r.attributes=H,r.attributesNum=V,r.index=O}function _(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function p(I){g(I,0)}function g(I,N){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,O=N.length;P<O;P++)N[P]!==I[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function S(I,N,P,O,H,$,V){V===!0?i.vertexAttribIPointer(I,N,P,H,$):i.vertexAttribPointer(I,N,P,O,H,$)}function y(I,N,P,O){_();let H=O.attributes,$=P.getAttributes(),V=N.defaultAttributeValues;for(let q in $){let B=$[q];if(B.location>=0){let X=H[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let J=X.normalized,oe=X.itemSize,K=e.get(X);if(K===void 0)continue;let U=K.buffer,se=K.type,xe=K.bytesPerElement,Me=se===i.INT||se===i.UNSIGNED_INT||X.gpuType===_l;if(X.isInterleavedBufferAttribute){let le=X.data,Fe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,nt=X.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let We=0;We<B.locationSize;We++)g(B.location+We,le.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<B.locationSize;We++)p(B.location+We);i.bindBuffer(i.ARRAY_BUFFER,U);for(let We=0;We<B.locationSize;We++)S(B.location+We,oe/B.locationSize,se,J,Fe*xe,(nt+oe/B.locationSize*We)*xe,Me)}else{if(X.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)g(B.location+le,X.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let le=0;le<B.locationSize;le++)p(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,U);for(let le=0;le<B.locationSize;le++)S(B.location+le,oe/B.locationSize,se,J,oe*xe,oe/B.locationSize*le*xe,Me)}}else if(V!==void 0){let J=V[q];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}v()}function T(){C();for(let I in n){let N=n[I];for(let P in N){let O=N[P];for(let H in O){let $=O[H];for(let V in $)h($[V].object),delete $[V];delete O[H]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let O=N[P];for(let H in O){let $=O[H];for(let V in $)h($[V].object),delete $[V];delete O[H]}}delete n[I.id]}function x(I){for(let N in n){let P=n[N];for(let O in P){let H=P[O];if(H[I.id]===void 0)continue;let $=H[I.id];for(let V in $)h($[V].object),delete $[V];delete H[I.id]}}}function b(I){for(let N in n){let P=n[N],O=I.isInstancedMesh===!0?I.id:0,H=P[O];if(H!==void 0){for(let $ in H){let V=H[$];for(let q in V)h(V[q].object),delete V[q];delete H[$]}delete P[O],Object.keys(P).length===0&&delete n[N]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function bg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Zn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=h(m,d,S,u);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=u+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=u;S!==_;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Dd=256,Ag=3,Eg=20,jd=256,ef=16,Cg=3,Rg=new F,Ig=new ze,Fr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Rg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ig));let p=new Lr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,tc(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===ws?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oc(e,!1,!1),n=Math.log2(e)-Ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Lg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Pg(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function Lg(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Dg(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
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
	`)}function Ng(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Fa||u===Oa)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new qs(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Fa||u===Oa,_=u===ss||u===ws;if(m||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Fr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Fa?d.mapping=ss:u===Oa&&(d.mapping=ws),d}function l(d){let u=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ug(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,S=p.count>=65535?Tr:br,y=new S(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,C=0;b<v;b+=3){let E=x[b+0],I=x[b+1],N=x[b+2];T[C++]=E,T[C++]=I,T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=E}}else{g=p.version;for(let x=0,b=0;x<v;x+=3){let C=x+0,E=x+1,I=x+2;T[b++]=C,T[b++]=E,T[b++]=E,T[b++]=I,T[b++]=I,T[b++]=C}}y.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Og(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zg(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*f),x=new ha(M,y,T,f);x.type=Zn,x.needsUpdate=!0;let b=S*4;for(let E=0;E<f;E++){let I=p[E],N=g[E],P=v[E],O=y*T*4*E;for(let H=0;H<I.count;H++){let $=H*b;u===!0&&(s.fromBufferAttribute(I,H),M[O+$+0]=s.x,M[O+$+1]=s.y,M[O+$+2]=s.z,M[O+$+3]=0),m===!0&&(s.fromBufferAttribute(N,H),M[O+$+4]=s.x,M[O+$+5]=s.y,M[O+$+6]=s.z,M[O+$+7]=0),_===!0&&(s.fromBufferAttribute(P,H),M[O+$+8]=s.x,M[O+$+9]=s.y,M[O+$+10]=s.z,M[O+$+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ue(y,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var kg={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function Vg(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let f=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(h,f),u=new Pr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,S=[],y=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new dn(x,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(x,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ts(x,b),r===!0&&(c.format=ki,c.type=Ws)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(x,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Gi&&S.length===0)return!1;if(v=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Gi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,p=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,E=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(M,E,C,b),N.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,f.defines={},wt.getTransfer(m)===Nt&&(f.defines.SRGB_TRANSFER="");let I=kg[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(d,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var tf=new Yn,nf=new ts(1,1),sf=new ga(1),rf=new ha,af=new Wo,of=new ma,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),xn(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),xn(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),xn(t,n)}}function Jg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hc(nf):r=tf,t.setTexture2D(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||af,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hc(sf):r=of,t.setTextureCube(e||r,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rf,s)}function lx(i){switch(i){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Qg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(i,e){i.uniform1fv(this.addr,e)}function hx(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function dx(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function fx(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function px(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mx(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gx(i,e){i.uniform1iv(this.addr,e)}function xx(i,e){i.uniform2iv(this.addr,e)}function _x(i,e){i.uniform3iv(this.addr,e)}function vx(i,e){i.uniform4iv(this.addr,e)}function yx(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function Sx(i,e){i.uniform3uiv(this.addr,e)}function bx(i,e){i.uniform4uiv(this.addr,e)}function Tx(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hc(nf):a=tf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||af,r[a])}function Ax(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hc(sf):a=of;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rf,r[a])}function Cx(i){switch(i){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return Mx;case 36295:return Sx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lx(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function Rx(i,e,t){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zd(t,c===void 0?new Gh(o,i,e):new kh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Vh(o),zd(t,f)),t=f}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ix=37297,Px=0;function Lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kd=new gt;function Dx(i){wt._getMatrix(kd,wt.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Lx(i.getShaderSource(e),o)}else return r}function Nx(i,e){let t=Dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[fh]:"AgX",[Ua]:"Neutral",[dh]:"Custom"};function Fx(i,e){let t=Ux[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new F;function Ox(){wt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function Hd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(kx,Vx)}function Vx(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Hx,Wx)}function Wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xx={[ks]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function qx(i){return Xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yx={[ws]:"ENVMAP_MODE_REFRACTION"};function Zx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qx={[gl]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[i.combine]||"ENVMAP_BLENDING_NONE"}function $x(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zx(t),f=Jx(t),d=Bx(t),u=zx(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(_=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Nx("linearToOutputTexel",t.outputColorSpace),Ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Hh(a),a=Hd(a,t),a=Wd(a,t),o=Hh(o),o=Hd(o,t),o=Wd(o,t),a=Xd(a),o=Xd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,S=g+p+o,y=Gd(s,s.VERTEX_SHADER,v),T=Gd(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",O=I.trim(),H=N.trim(),$=P.trim(),V=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,T);else{let B=Vd(s,y,"vertex"),X=Vd(s,T,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+B+`
`+X)}else O!==""?lt("WebGLProgram: Program Info Log:",O):(H===""||$==="")&&(q=!1);q&&(E.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(y),s.deleteShader(T),x=new Ur(s,m),b=Gx(s,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Ix)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var Kx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=Kx++,this.code=e,this.usedTimes=0}};function jx(i){return i===As||i===Va||i===Ha}function e_(i,e,t,n,s,r){let a=new ua,o=new Wh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,C,E,I,N){let P=E.fog,O=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||H,$),q=d[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&lt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=X!==void 0?X.length:0,oe=0;O.morphAttributes.position!==void 0&&(oe=1),O.morphAttributes.normal!==void 0&&(oe=2),O.morphAttributes.color!==void 0&&(oe=3);let K,U,se,xe;if(q){let Ie=Hi[q];K=Ie.vertexShader,U=Ie.fragmentShader}else{K=x.vertexShader,U=x.fragmentShader;let Ie=o.getVertexShaderStage(x),Mt=o.getFragmentShaderStage(x);o.update(x,Ie,Mt),se=Ie.id,xe=Mt.id}let Me=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,We=!!x.map,dt=!!x.matcap,ht=!!V,he=ht&&V.isPMREMTexture===!0,Te=!!x.aoMap,ve=!!x.lightMap,Xe=!!x.bumpMap&&x.wireframe===!1,Ne=!!x.normalMap,it=!!x.displacementMap,Je=!!x.emissiveMap,ft=!!x.metalnessMap,pt=!!x.roughnessMap,vt=x.anisotropy>0,z=x.clearcoat>0,qt=x.diffuseRoughness>0,yt=x.dispersion>0,It=x.retroreflectivity>0,Se=x.iridescence>0,Yt=x.sheen>0,et=x.transmission>0,at=vt&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,pe=qt&&!!x.diffuseRoughnessMap,ae=Se&&!!x.iridescenceMap,we=Se&&!!x.iridescenceThicknessMap,Le=Yt&&!!x.sheenColorMap,ie=Yt&&!!x.sheenRoughnessMap,te=!!x.specularMap,Ce=!!x.specularColorMap,qe=!!x.specularIntensityMap,L=et&&!!x.transmissionMap,ne=et&&!!x.thicknessMap,de=!!x.gradientMap,be=!!x.alphaMap,De=x.alphaTest>0,Oe=!!x.alphaHash,st=!!x.extensions,_e=Gi;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(_e=i.toneMapping);let mt=he?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,me={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:U,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:dt,envMap:ht,envMapMode:ht&&V.mapping,envMapPMREM:he,envMapMaxLod:he?mt.length-1:null,envMapSize:he?mt[0].width:null,aoMap:Te,lightMap:ve,bumpMap:Xe,normalMap:Ne,displacementMap:it,emissiveMap:Je,normalMapObjectSpace:Ne&&x.normalMapType===cd,normalMapTangentSpace:Ne&&x.normalMapType===Wa,packedNormalMap:Ne&&x.normalMapType===Wa&&jx(x.normalMap.format),metalnessMap:ft,roughnessMap:pt,anisotropy:vt,anisotropyMap:at,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:qt,diffuseRoughnessMap:pe,dispersion:yt,retroreflection:It,iridescence:Se,iridescenceMap:ae,iridescenceThicknessMap:we,sheen:Yt,sheenColorMap:Le,sheenRoughnessMap:ie,specularMap:te,specularColorMap:Ce,specularIntensityMap:qe,transmission:et,transmissionMap:L,thicknessMap:ne,gradientMap:de,opaque:x.transparent===!1&&x.blending===Ts&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:De,alphaHash:Oe,combine:x.combine,mapUv:We&&u(x.map.channel),aoMapUv:Te&&u(x.aoMap.channel),lightMapUv:ve&&u(x.lightMap.channel),bumpMapUv:Xe&&u(x.bumpMap.channel),normalMapUv:Ne&&u(x.normalMap.channel),displacementMapUv:it&&u(x.displacementMap.channel),emissiveMapUv:Je&&u(x.emissiveMap.channel),metalnessMapUv:ft&&u(x.metalnessMap.channel),roughnessMapUv:pt&&u(x.roughnessMap.channel),anisotropyMapUv:at&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&u(x.sheenRoughnessMap.channel),specularMapUv:te&&u(x.specularMap.channel),specularColorMapUv:Ce&&u(x.specularColorMap.channel),specularIntensityMapUv:qe&&u(x.specularIntensityMap.channel),transmissionMapUv:L&&u(x.transmissionMap.channel),thicknessMapUv:ne&&u(x.thicknessMap.channel),alphaMapUv:be&&u(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ne||vt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(We||be),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Ne===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],C;if(b){let E=Hi[b];C=ic.clone(E.uniforms)}else C=x.uniforms;return C}function S(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new $x(i,b,x,s),c.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function t_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function n_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,_,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,u,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let S=o(d,u,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(d,u,m,_,p,g){let v=o(d,u,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,u){t.length>1&&t.sort(d||n_),n.length>1&&n.sort(u||Yd),s.length>1&&s.sort(u||Yd)}function f(){for(let d=e,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function i_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zd,i.set(n,[a])):s>=r.length?(a=new Zd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ze};break;case"SpotLight":t={position:new F,direction:new F,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a_=0;function o_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l_(i){let e=new s_,t=r_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Et,a=new Et;function o(c){let h=0,f=0,d=0,u=0,m=0,_=0,p=0,g=0,v=0,S=0,y=0,T=0,M=0,x=0,b=0,C=0;c.sort(o_);for(let I=0,N=c.length;I<N;I++){let P=c[I],O=P.color,H=P.intensity,$=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===As?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*H,f+=O.g*H,d+=O.b*H;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=V;let J=B.getViewportCount();for(let oe=0;oe<J;oe++)n.sunShadowMatrix[_+oe]=B.getMatrix(oe),n.sunShadowCascade[_+oe]=B._cascadeData[oe];_+=J,m++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(H),q.distance=$,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let B=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=B.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(O).multiplyScalar(H),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let B=P.shadow,X=t.get(P);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(H),q.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[y]=q,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,E.sunLength=u,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=b,n.version=a_++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Qd(i){let e=new l_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function c_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qd(i),e.set(s,[o])):r>=a.length?(o=new Qd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var h_=`void main() {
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
}`,d_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],f_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jd=new Et,Xa=new F,Bh=new F;function p_(i,e,t){let n=new gs,s=new ue,r=new ue,a=new Ut,o=new el,l=new tl,c={},h=t.maxTextureSize,f={[bs]:Ln,[Ln]:bs,[jt]:jt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:h_,fragmentShader:u_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Bt;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(M,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Hu&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(is),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=M.length;O<H;O++){let $=M[O],V=$.shadow;if(V===void 0){lt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();s.multiply(q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,V.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=B,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Dr){if($.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new dn(s.x,s.y,{format:As,type:Sn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new ts(s.x,s.y,Zn),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Fi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn}else $.isPointLight?(V.map=new qs(s.x),V.map.depthTexture=new ga(s.x,Ci)):(V.map=new dn(s.x,s.y),V.map.depthTexture=new ts(s.x,s.y,Ci)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Fi,this.type===ks?(V.map.depthTexture.compareFunction=B?bh:Sh,V.map.depthTexture.minFilter=qn,V.map.depthTexture.magFilter=qn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,b);let J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let oe=0;oe<X;oe++){let K=V.getCamera(oe);if($.isPointLight){let U=V.camera,se=V.matrix,xe=$.distance||U.far;xe!==U.far&&(U.far=xe,U.updateProjectionMatrix()),Xa.setFromMatrixPosition($.matrixWorld),U.position.copy(Xa),Bh.copy(U.position),Bh.add(d_[oe]),U.up.copy(f_[oe]),U.lookAt(Bh),U.updateMatrixWorld(),se.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Jd.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Jd,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(V.map),i.clear());let U=V.getViewport(oe);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}n=V.getFrustum(oe),y(x,b,K,$,J,this.type)}V.isPointLightShadow!==!0&&this.type===Dr&&v(V,b),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,E,I)};function v(M,x){let b=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new dn(s.x,s.y,{format:As,type:Sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,u,_,null)}function S(M,x,b,C){let E=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,P=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let H=O[P];H===void 0&&(H=E.clone(),O[P]=H,x.addEventListener("dispose",T)),E=H}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Dr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function y(M,x,b,C,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=e.update(M),H=M.material;if(Array.isArray(H)){let $=O.groups;for(let V=0,q=$.length;V<q;V++){let B=$[V],X=H[B.materialIndex];if(X&&X.visible){let J=S(M,X,C,I);M.onBeforeShadow(i,M,x,b,O,J,B),i.renderBufferDirect(b,null,O,J,M,B),M.onAfterShadow(i,M,x,b,O,J,B)}}}else if(H.visible){let $=S(M,H,C,I);M.onBeforeShadow(i,M,x,b,O,$,null),i.renderBufferDirect(b,null,O,$,M,null),M.onAfterShadow(i,M,x,b,O,$,null)}}let P=M.children;for(let O=0,H=P.length;O<H;O++)y(P[O],x,b,C,E,I)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function m_(i,e){function t(){let L=!1,ne=new Ut,de=null,be=new Ut(0,0,0,0);return{setMask:function(De){de!==De&&!L&&(i.colorMask(De,De,De,De),de=De)},setLocked:function(De){L=De},setClear:function(De,Oe,st,_e,mt){mt===!0&&(De*=_e,Oe*=_e,st*=_e),ne.set(De,Oe,st,_e),be.equals(ne)===!1&&(i.clearColor(De,Oe,st,_e),be.copy(ne))},reset:function(){L=!1,de=null,be.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,de=null,be=null,De=null;return{setReversed:function(Oe){if(ne!==Oe){let st=e.get("EXT_clip_control");Oe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ne=Oe;let _e=De;De=null,this.setClear(_e)}},getReversed:function(){return ne},setTest:function(Oe){Oe?le(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!L&&(i.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(ne&&(Oe=vd[Oe]),be!==Oe){switch(Oe){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Oe}},setLocked:function(Oe){L=Oe},setClear:function(Oe){De!==Oe&&(De=Oe,ne&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){L=!1,de=null,be=null,De=null,ne=!1}}}function s(){let L=!1,ne=null,de=null,be=null,De=null,Oe=null,st=null,_e=null,mt=null;return{setTest:function(me){L||(me?le(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(me){ne!==me&&!L&&(i.stencilMask(me),ne=me)},setFunc:function(me,Ie,Mt){(de!==me||be!==Ie||De!==Mt)&&(i.stencilFunc(me,Ie,Mt),de=me,be=Ie,De=Mt)},setOp:function(me,Ie,Mt){(Oe!==me||st!==Ie||_e!==Mt)&&(i.stencilOp(me,Ie,Mt),Oe=me,st=Ie,_e=Mt)},setLocked:function(me){L=me},setClear:function(me){mt!==me&&(i.clearStencil(me),mt=me)},reset:function(){L=!1,ne=null,de=null,be=null,De=null,Oe=null,st=null,_e=null,mt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new ze(0,0,0),C=0,E=!1,I=null,N=null,P=null,O=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=q>=2);let X=null,J={},oe=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),U=new Ut().fromArray(oe),se=new Ut().fromArray(K);function xe(L,ne,de,be){let De=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(L,Oe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<de;st++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ne+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Oe}let Me={};Me[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(xr),Ne(!1),it(sh),le(i.CULL_FACE),ve(is);function le(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Fe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function nt(L,ne){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(i.bindFramebuffer(L,ne),d[L]=ne,!0)}function We(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function dt(L,ne){let de=m,be=!1;if(L){de=u.get(ne),de===void 0&&(de=[],u.set(ne,de));let De=L.textures;if(de.length!==De.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,st=De.length;Oe<st;Oe++)de[Oe]=i.COLOR_ATTACHMENT0+Oe;de.length=De.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function ht(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let he={[Vs]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};he[qu]=i.MIN,he[Yu]=i.MAX;let Te={[Na]:i.ZERO,[ml]:i.ONE,[Zu]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Hs]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(L,ne,de,be,De,Oe,st,_e,mt,me){if(L===is){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),L!==Da){if(L!==g||me!==E){if((v!==Vs||T!==Vs)&&(i.blendEquation(i.FUNC_ADD),v=Vs,T=Vs),me)switch(L){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",L);break}S=null,y=null,M=null,x=null,b.set(0,0,0),C=0,g=L,E=me}return}De=De||ne,Oe=Oe||de,st=st||be,(ne!==v||De!==T)&&(i.blendEquationSeparate(he[ne],he[De]),v=ne,T=De),(de!==S||be!==y||Oe!==M||st!==x)&&(i.blendFuncSeparate(Te[de],Te[be],Te[Oe],Te[st]),S=de,y=be,M=Oe,x=st),(_e.equals(b)===!1||mt!==C)&&(i.blendColor(_e.r,_e.g,_e.b,mt),b.copy(_e),C=mt),g=L,E=!1}function Xe(L,ne){L.side===jt?Fe(i.CULL_FACE):le(i.CULL_FACE);let de=L.side===Ln;ne&&(de=!de),Ne(de),L.blending===Ts&&L.transparent===!1?ve(is):ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;o.setTest(be),be&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function it(L){L!==ku?(le(i.CULL_FACE),L!==N&&(L===sh?i.cullFace(i.BACK):L===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),N=L}function Je(L){L!==P&&(V&&i.lineWidth(L),P=L)}function ft(L,ne,de){L?(le(i.POLYGON_OFFSET_FILL),(O!==ne||H!==de)&&(O=ne,H=de,a.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):Fe(i.POLYGON_OFFSET_FILL)}function pt(L){L?le(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+$-1),X!==L&&(i.activeTexture(L),X=L)}function z(L,ne,de){de===void 0&&(X===null?de=i.TEXTURE0+$-1:de=X);let be=J[de];be===void 0&&(be={type:void 0,texture:void 0},J[de]=be),(be.type!==L||be.texture!==ne)&&(X!==de&&(i.activeTexture(de),X=de),i.bindTexture(L,ne||Me[L]),be.type=L,be.texture=ne)}function qt(){let L=J[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function Se(){try{i.texSubImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){rt("WebGLState:",L)}}function pe(){try{i.texImage3D(...arguments)}catch(L){rt("WebGLState:",L)}}function ae(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function we(L,ne){f[L]!==ne&&(i.pixelStorei(L,ne),f[L]=ne)}function Le(L){U.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),U.copy(L))}function ie(L){se.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),se.copy(L))}function te(L,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let be=de.get(L);be===void 0&&(be=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,be,be),de.set(L,be))}function Ce(L,ne,de){let De=c.get(ne).get(L);l[De]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,de),l[De]=de)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,J={},d={},l={},u=new WeakMap,m=[],_=null,p=!1,g=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new ze(0,0,0),C=0,E=!1,I=null,N=null,P=null,O=null,H=null,U.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Fe,bindFramebuffer:nt,getBoundFramebuffer:We,drawBuffers:dt,useProgram:ht,setBlending:ve,setMaterial:Xe,setFlipSided:Ne,setCullFace:it,setLineWidth:Je,setPolygonOffset:ft,setScissorTest:pt,activeTexture:vt,bindTexture:z,unbindTexture:qt,compressedTexImage2D:yt,compressedTexImage3D:It,texImage2D:Y,texImage3D:pe,pixelStorei:we,getParameter:ae,updateUBOMapping:te,uniformBlockBinding:Ce,texStorage2D:R,texStorage3D:w,texSubImage2D:Se,texSubImage3D:Yt,compressedTexSubImage2D:et,compressedTexSubImage3D:at,scissor:Le,viewport:ie,reset:qe}}function g_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):oa("canvas")}function v(R,w,Y){let pe=1,ae=at(R);if((ae.width>Y||ae.height>Y)&&(pe=Y/Math.max(ae.width,ae.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let we=Math.floor(pe*ae.width),Le=Math.floor(pe*ae.height);d===void 0&&(d=g(we,Le));let ie=w?g(we,Le):d;return ie.width=we,ie.height=Le,ie.getContext("2d").drawImage(R,0,0,we,Le),lt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+we+"x"+Le+")."),ie}else return"data"in R&&lt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function S(R){return R.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,Y,pe,ae,we=!1){if(R!==null){if(i[R]!==void 0)return i[R];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Le;pe&&(Le=e.get("EXT_texture_norm16"),Le||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.R16_EXT),Y===i.SHORT&&Le&&(ie=Le.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RG16_EXT),Y===i.SHORT&&Le&&(ie=Le.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RGB16_EXT),Y===i.SHORT&&Le&&(ie=Le.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let te=we?aa:wt.getTransfer(ae);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=te===Nt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Le&&(ie=Le.RGBA16_EXT),Y===i.SHORT&&Le&&(ie=Le.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(R,w){let Y;return R?w===null||w===Ci||w===Ws?Y=i.DEPTH24_STENCIL8:w===Zn?Y=i.DEPTH32F_STENCIL8:w===Nr&&(Y=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===Ws?Y=i.DEPTH_COMPONENT24:w===Zn?Y=i.DEPTH_COMPONENT32F:w===Nr&&(Y=i.DEPTH_COMPONENT16),Y}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,m.add(w),_.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function I(R){P(R.target)}function N(R){O(R.target)}function P(R){R.removeEventListener("dispose",I),E(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function O(R){R.removeEventListener("dispose",N),E(R),q(R)}function H(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):P(w))}m.clear(),f.clear()}function $(R){let w=n.get(R);if(w.__webglInit===void 0)return;let Y=R.source,pe=u.get(Y);if(pe){let ae=pe[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(R),Object.keys(pe).length===0&&u.delete(Y)}n.remove(R)}function V(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let Y=R.source,pe=u.get(Y);delete pe[w.__cacheKey],a.memory.textures--}function q(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&P(Y),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let we=0;we<w.__webglFramebuffer[ae].length;we++)i.deleteFramebuffer(w.__webglFramebuffer[ae][we]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=R.textures;for(let ae=0,we=pe.length;ae<we;ae++){let Le=n.get(pe[ae]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(pe[ae])}n.remove(R)}let B=0;function X(){B=0}function J(){return B}function oe(R){B=R}function K(){let R=B;return R>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function U(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function se(R,w){let Y=n.get(R);if(R.isVideoTexture&&Yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let pe=R.image;if(pe===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,R,w);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function xe(R,w){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ve(Y,R,w);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function Me(R,w){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ve(Y,R,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function le(R,w){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Xe(Y,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let Fe={[es]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},nt={[rn]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},We={[ud]:i.NEVER,[Th]:i.ALWAYS,[dd]:i.LESS,[Sh]:i.LEQUAL,[fd]:i.EQUAL,[bh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function dt(R,w){let Y=w.magFilter,pe=w.minFilter;if(w.type===Zn&&w.format!==Fi&&w.format!==ki&&e.has("OES_texture_float_linear")===!1&&((Y!==rn||pe!==rn&&pe!==xl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=rn,pe=pe!==rn&&pe!==qn&&w.mipmaps.length>0?xl:rn),i.texParameteri(R,i.TEXTURE_WRAP_S,Fe[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Fe[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Fe[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[Y]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[pe]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,We[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==mh&&w.minFilter!==rs||w.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ht(R,w){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),C(w));let pe=w.source,ae=u.get(pe);ae===void 0&&(ae={},u.set(pe,ae));let we=U(w);if(we!==R.__cacheKey){ae[we]===void 0&&(ae[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ae[we].usedTimes++;let Le=ae[R.__cacheKey];Le!==void 0&&(ae[R.__cacheKey].usedTimes--,Le.usedTimes===0&&V(w)),R.__cacheKey=we,R.__webglTexture=ae[we].texture}return Y}function he(R,w,Y){return Math.floor(Math.floor(R/Y)/w)}function Te(R,w,Y,pe){let we=R.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,pe,w.data);else{we.sort((qe,L)=>qe.start-L.start);let Le=0;for(let qe=1;qe<we.length;qe++){let L=we[Le],ne=we[qe],de=L.start+L.count,be=he(ne.start,w.width,4),De=he(L.start,w.width,4);ne.start<=de+1&&be===De&&he(ne.start+ne.count-1,w.width,4)===be?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++Le,we[Le]=ne)}we.length=Le+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let qe=0,L=we.length;qe<L;qe++){let ne=we[qe],de=Math.floor(ne.start/4),be=Math.ceil(ne.count/4),De=de%w.width,Oe=Math.floor(de/w.width),st=be,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,De,Oe,st,_e,Y,pe,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function ve(R,w,Y){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);let ae=ht(R,w),we=w.source;t.bindTexture(pe,R.__webglTexture,i.TEXTURE0+Y);let Le=n.get(we);if(we.version!==Le.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=wt.getPrimaries(wt.workingColorSpace),mt=w.colorSpace===as?null:wt.getPrimaries(w.colorSpace),me=w.colorSpace===as||_e===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,s.maxTextureSize);te=et(w,te);let Ce=r.convert(w.format,w.colorSpace),qe=r.convert(w.type),L=M(w.internalFormat,Ce,qe,w.normalized,w.colorSpace,w.isVideoTexture);dt(pe,w);let ne,de=w.mipmaps,be=w.isVideoTexture!==!0,De=Le.__version===void 0||ae===!0,Oe=we.dataReady,st=b(w,te);if(w.isDepthTexture)L=x(w.format===ki,w.type),De&&(be?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ce,qe,null));else if(w.isDataTexture)if(de.length>0){be&&De&&t.texStorage2D(i.TEXTURE_2D,st,L,de[0].width,de[0].height);for(let _e=0,mt=de.length;_e<mt;_e++)ne=de[_e],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,qe,ne.data):t.texImage2D(i.TEXTURE_2D,_e,L,ne.width,ne.height,0,Ce,qe,ne.data);w.generateMipmaps=!1}else be?(De&&t.texStorage2D(i.TEXTURE_2D,st,L,te.width,te.height),Oe&&Te(w,te,Ce,qe)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ce,qe,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,de[0].width,de[0].height,te.depth);for(let _e=0,mt=de.length;_e<mt;_e++)if(ne=de[_e],w.format!==Ri)if(Ce!==null)if(be){if(Oe)if(w.layerUpdates.size>0){let me=Ph(ne.width,ne.height,w.format,w.type);for(let Ie of w.layerUpdates){let Mt=ne.data.subarray(Ie*me/ne.data.BYTES_PER_ELEMENT,(Ie+1)*me/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ie,ne.width,ne.height,1,Ce,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,te.depth,Ce,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,L,ne.width,ne.height,te.depth,0,ne.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ne.width,ne.height,te.depth,Ce,qe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,L,ne.width,ne.height,te.depth,0,Ce,qe,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&De&&t.texStorage2D(i.TEXTURE_2D,st,L,de[0].width,de[0].height);for(let _e=0,mt=de.length;_e<mt;_e++)ne=de[_e],w.format!==Ri?Ce!==null?be?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,L,ne.width,ne.height,0,ne.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Oe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ne.width,ne.height,Ce,qe,ne.data):t.texImage2D(i.TEXTURE_2D,_e,L,ne.width,ne.height,0,Ce,qe,ne.data)}else if(w.isDataArrayTexture)if(be){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,L,te.width,te.height,te.depth),Oe)if(w.layerUpdates.size>0){let _e=Ph(te.width,te.height,w.format,w.type);for(let mt of w.layerUpdates){let me=te.data.subarray(mt*_e/te.data.BYTES_PER_ELEMENT,(mt+1)*_e/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,te.width,te.height,1,Ce,qe,me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ce,qe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,Ce,qe,te.data);else if(w.isData3DTexture)be?(De&&t.texStorage3D(i.TEXTURE_3D,st,L,te.width,te.height,te.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ce,qe,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,Ce,qe,te.data);else if(w.isFramebufferTexture){if(De)if(be)t.texStorage2D(i.TEXTURE_2D,st,L,te.width,te.height);else{let _e=te.width,mt=te.height;for(let me=0;me<st;me++)t.texImage2D(i.TEXTURE_2D,me,L,_e,mt,0,Ce,qe,null),_e>>=1,mt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==_e){_e.appendChild(te),f.add(w),_e.onpaint=Mt=>{let kt=Mt.changedElements;for(let on of f)kt.includes(on.image)&&(on.needsUpdate=!0)},_e.requestPaint();return}let mt;try{mt=_e.getElementImageDefaultSize(te)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;_e.requestPaint();return}let me=Math.ceil(mt.width),Ie=Math.ceil(mt.height);if(me===0||Ie===0)return;(De||R.__width!==me||R.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,me,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=me,R.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:me,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&De){let _e=at(de[0]);t.texStorage2D(i.TEXTURE_2D,st,L,_e.width,_e.height)}for(let _e=0,mt=de.length;_e<mt;_e++)ne=de[_e],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ce,qe,ne):t.texImage2D(i.TEXTURE_2D,_e,L,Ce,qe,ne);w.generateMipmaps=!1}else if(be){if(De){let _e=at(te);t.texStorage2D(i.TEXTURE_2D,st,L,_e.width,_e.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,qe,te)}else t.texImage2D(i.TEXTURE_2D,0,L,Ce,qe,te);S(w)&&w.mipmapsAutoUpdate===!0&&y(pe),Le.__version=we.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Xe(R,w,Y){if(w.image.length!==6)return;let pe=ht(R,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let we=n.get(ae);if(ae.version!==we.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let Le=wt.getPrimaries(wt.workingColorSpace),ie=w.colorSpace===as?null:wt.getPrimaries(w.colorSpace),te=w.colorSpace===as||Le===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,qe=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Ie=0;Ie<6;Ie++)!Ce&&!qe?L[Ie]=v(w.image[Ie],!0,s.maxCubemapSize):L[Ie]=qe?w.image[Ie].image:w.image[Ie],L[Ie]=et(w,L[Ie]);let ne=L[0],de=r.convert(w.format,w.colorSpace),be=r.convert(w.type),De=M(w.internalFormat,de,be,w.normalized,w.colorSpace),Oe=w.isVideoTexture!==!0,st=we.__version===void 0||pe===!0,_e=ae.dataReady,mt=b(w,ne);dt(i.TEXTURE_CUBE_MAP,w);let me;if(w.isDepthTexture){if(De=x(w.format===ki,w.type),st)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,ne.width,ne.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ne.width,ne.height,0,de,be,null)}else if(Ce){Oe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,De,ne.width,ne.height);for(let Ie=0;Ie<6;Ie++){me=L[Ie].mipmaps;for(let Mt=0;Mt<me.length;Mt++){let kt=me[Mt];w.format!==Ri?de!==null?Oe?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,De,kt.width,kt.height,0,kt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,kt.width,kt.height,de,be,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,De,kt.width,kt.height,0,de,be,kt.data)}}}else{if(me=w.mipmaps,Oe&&st){me.length>0&&mt++;let Ie=at(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,De,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(qe){Oe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,L[Ie].width,L[Ie].height,de,be,L[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,L[Ie].width,L[Ie].height,0,de,be,L[Ie].data);for(let Mt=0;Mt<me.length;Mt++){let on=me[Mt].image[Ie].image;Oe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,on.width,on.height,de,be,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,De,on.width,on.height,0,de,be,on.data)}}else{Oe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,de,be,L[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,de,be,L[Ie]);for(let Mt=0;Mt<me.length;Mt++){let kt=me[Mt];Oe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,de,be,kt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,De,de,be,kt.image[Ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ne(R,w,Y,pe,ae,we){let Le=r.convert(Y.format,Y.colorSpace),ie=r.convert(Y.type),te=M(Y.internalFormat,Le,ie,Y.normalized,Y.colorSpace),Ce=n.get(w),qe=n.get(Y);if(qe.__renderTarget=w,!Ce.__hasExternalTextures){let L=Math.max(1,w.width>>we),ne=Math.max(1,w.height>>we);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,we,te,L,ne,w.depth,0,Le,ie,null):t.texImage2D(ae,we,te,L,ne,0,Le,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ae,qe.__webglTexture,0,It(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ae,qe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let pe=w.depthTexture,ae=pe&&pe.isDepthTexture?pe.type:null,we=x(w.stencilBuffer,ae),Le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),we,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,R)}else{let pe=w.textures;for(let ae=0;ae<pe.length;ae++){let we=pe[ae],Le=r.convert(we.format,we.colorSpace),ie=r.convert(we.type),te=M(we.internalFormat,Le,ie,we.normalized,we.colorSpace);Se(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),te,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(R,w,Y){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(w.depthTexture);ae.__renderTarget=w;let we=pe?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),pe?le(w.depthTexture,0):se(w.depthTexture,0);let Le=ae.__webglTexture,ie=It(w),te=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ce=w.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,te,Le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,te,Le,0);else if(w.depthTexture.format===ki)Se(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,te,Le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,te,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(R){let w=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",ae)};pe.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=pe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)Je(w.__webglFramebuffer[pe],R,pe);else R.texture.mipmaps.length>0?Je(w.__webglFramebuffer[0],R,0):Je(w.__webglFramebuffer,R,0);else if(Y){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),it(w.__webglDepthbuffer[pe],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,we)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,w,Y){let pe=n.get(R);w!==void 0&&Ne(pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ft(R)}function vt(R){let w=R.texture,Y=n.get(R),pe=n.get(w);R.addEventListener("dispose",N),C(R);let ae=R.textures,we=R.isWebGLCubeRenderTarget===!0,Le=ae.length>1;if(Le||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,a.memory.textures++),we){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let te=0;te<w.mipmaps.length;te++)Y.__webglFramebuffer[ie][te]=i.createFramebuffer()}else Y.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ie=0,te=ae.length;ie<te;ie++){let Ce=n.get(ae[ie]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Se(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let te=ae[ie];Y.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);let Ce=r.convert(te.format,te.colorSpace),qe=r.convert(te.type),L=M(te.internalFormat,Ce,qe,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),ne=It(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),dt(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ne(Y.__webglFramebuffer[ie][te],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,te);else Ne(Y.__webglFramebuffer[ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ie=0,te=ae.length;ie<te;ie++){let Ce=ae[ie],qe=n.get(Ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,qe.__webglTexture),dt(L,Ce),Ne(Y.__webglFramebuffer,R,Ce,i.COLOR_ATTACHMENT0+ie,L,0),S(Ce)&&y(L)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ie=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),dt(ie,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ne(Y.__webglFramebuffer[te],R,w,i.COLOR_ATTACHMENT0,ie,te);else Ne(Y.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ie,0);S(w)?y(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ft(R)}function z(R){let w=R.textures;for(let Y=0,pe=w.length;Y<pe;Y++){let ae=w[Y];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let we=T(R),Le=n.get(ae).__webglTexture;t.bindTexture(we,Le),y(we),t.unbindTexture()}}}let qt=[];function yt(R){if(R.samples>0){if(Se(R)===!1){let w=R.textures,Y=R.width,pe=R.height,ae=i.COLOR_BUFFER_BIT,we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(R),ie=w.length>1;if(ie)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let qe=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,ae,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&qt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let qe=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(R){return Math.min(s.maxSamples,R.samples)}function Se(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Yt(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function et(R,w){let Y=R.colorSpace,pe=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Os&&Y!==as&&(wt.getTransfer(Y)===Nt?(pe!==Ri||ae!==jn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),w}function at(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=oe,this.setTexture2D=se,this.setTexture2DArray=xe,this.setTexture3D=Me,this.setTextureCube=le,this.rebindTextures=pt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Se,this.dispose=H}function x_(i,e){function t(n,s=as){let r,a=wt.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===xh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===Ri)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===As)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Ba||n===za||n===Ga||n===ka)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===El||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Va||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Il)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===Jl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===jl||n===Ha||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:__,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",p=new qh,g={},v=t.getContextAttributes(),S=null,y=null,T=[],M=[],x=new ue,b=null,C=null,E=new Rn;E.viewport=new Ut;let I=new Rn;I.viewport=new Ut;let N=[E,I],P=new dl,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getTargetRaySpace()},this.getControllerGrip=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getGripSpace()},this.getHand=function(U){let se=T[U];return se===void 0&&(se=new Mr,T[U]=se),se.getHandSpace()};function $(U){let se=M.indexOf(U.inputSource);if(se===-1)return;let xe=T[se];xe!==void 0&&(xe.update(U.inputSource,U.frame,c||a),xe.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let U=0;U<T.length;U++){let se=M[U];se!==null&&(M[U]=null,T[U].disconnect(se))}O=null,H=null,p.reset();for(let U in g)delete g[U];if(e.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){let U=C.camera;U.fov=C.fov,U.zoom=C.zoom,U.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Me=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?ki:Fi,Me=v.stencil?Ws:Ci);let Fe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dn(d.textureWidth,d.textureHeight,{format:Ri,type:jn,depthTexture:new ts(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new dn(u.framebufferWidth,u.framebufferHeight,{format:Ri,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(U){for(let se=0;se<U.removed.length;se++){let xe=U.removed[se],Me=M.indexOf(xe);Me>=0&&(M[Me]=null,T[Me].disconnect(xe))}for(let se=0;se<U.added.length;se++){let xe=U.added[se],Me=M.indexOf(xe);if(Me===-1){for(let Fe=0;Fe<T.length;Fe++)if(Fe>=M.length){M.push(xe),Me=Fe;break}else if(M[Fe]===null){M[Fe]=xe,Me=Fe;break}if(Me===-1)break}let le=T[Me];le&&le.connect(xe)}}function B(U,se){se===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(se.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let se=U.near,xe=U.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),P.near=I.near=E.near=se,P.far=I.far=E.far=xe,(O!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,H=P.far),P.layers.mask=U.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Me=U.parent,le=P.cameras;B(P,Me);for(let Fe=0;Fe<le.length;Fe++)B(le[Fe],Me);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&U.isPerspectiveCamera&&(C={camera:U,fov:U.fov,zoom:U.zoom}),X(U,P,Me)};function X(U,se,xe){xe===null?U.matrix.copy(se.matrixWorld):(U.matrix.copy(xe.matrixWorld),U.matrix.invert(),U.matrix.multiply(se.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(se.projectionMatrix),U.projectionMatrixInverse.copy(se.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ca*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(U){return g[U]};let J=null;function oe(U,se){if(h=se.getViewerPose(c||a),m=se,h!==null){let xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Me=!1;xe.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let We=0;We<xe.length;We++){let dt=xe[We],ht=null;if(u!==null)ht=u.getViewport(dt);else{let Te=f.getViewSubImage(d,dt);ht=Te.viewport,We===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let he=N[We];he===void 0&&(he=new Rn,he.layers.enable(We),he.viewport=new Ut,N[We]=he),he.matrix.fromArray(dt.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(dt.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ht.x,ht.y,ht.width,ht.height),We===0&&(P.matrix.copy(he.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(he)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let We=f.getDepthInformation(xe[0]);We&&We.isValid&&We.texture&&p.init(We,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let We=0;We<xe.length;We++){let dt=xe[We].camera;if(dt){let ht=g[dt];ht||(ht=new xa,g[dt]=ht);let he=f.getCameraImage(dt);ht.sourceTexture=he}}}}for(let xe=0;xe<T.length;xe++){let Me=M[xe],le=T[xe];Me!==null&&le!==void 0&&le.update(Me,se,c||a)}J&&J(U,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let K=new $d;K.setAnimationLoop(oe),this.setAnimationLoop=function(U){J=U},this.dispose=function(){}}},y_=new Et,lf=new gt;lf.set(-1,0,0,0,1,0,0,0,1);function M_(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ch(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,y=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)h(b[C],M,C,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,T){if(d(v,S,y,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let E=x[C],I=_(E,!0);f(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,T){let M=v.value,x=S+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let E=0;E<M.length;E++)u(M[E],b,E)===!0&&(C=!0);return C}return u(M,T,x)}function u(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let T=S[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let S=v.uniforms,y=0,T=16;for(let x=0,b=S.length;x<b;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,I=C.length;E<I;E++){let N=C[E],P=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(S[x])||Array.isArray(N.value),H=y;for(let V=0,q=P.length;V<q;V++){let B=P[V],X=_(B,O),J=y%T,oe=J%X.boundary,K=J+oe;y+=oe,K!==0&&T-K<X.storage&&(y+=T-K),V===0&&(H=y),y+=X.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((y-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function T_(){return Vi===null&&(Vi=new pa(b_,16,16,As,Sn),Vi.name="DFG_LUT",Vi.minFilter=qn,Vi.magFilter=qn,Vi.wrapS=Ui,Vi.wrapT=Ui,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var lc=class{constructor(e={}){let{canvas:t=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=jn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=u,p=new Set([Tl,bl,Sl]),g=new Set([jn,Ci,Nr,Ws,vl,yl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,P=null,O=null,H=null;this._outputColorSpace=Cn;let $=0,V=0,q=null,B=-1,X=null,J=new Ut,oe=new Ut,K=null,U=new ze(0),se=0,xe=t.width,Me=t.height,le=1,Fe=null,nt=null,We=new Ut(0,0,xe,Me),dt=new Ut(0,0,xe,Me),ht=!1,he=new gs,Te=new qo,ve=!1,Xe=!1,Ne=new Et,it=new F,Je=new Ut,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function vt(){return q===null?le:1}let z=n;function qt(A,G){return t.getContext(A,G)}let yt,It,Se,Yt,et,at,R,w,Y,pe,ae,we,Le,ie,te,Ce,qe,L,ne,de,be,De,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),z===null){let G="webgl2";if(z=qt(G,A),z===null)throw qt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),rt("WebGLRenderer: "+A.message),A}function st(){yt=new Ug(z),yt.init(),be=new x_(z,yt),It=new Tg(z,yt,e,be),Se=new m_(z,yt),It.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),P=z.createFramebuffer(),O=z.createFramebuffer(),H=z.createFramebuffer(),Yt=new Bg(z),et=new t_,at=new g_(z,yt,Se,et,It,be,Yt),R=new Ng(E),w=new Op(z),De=new Sg(z,w),Y=new Fg(z,w,Yt,De),pe=new Gg(z,Y,w,De,Yt),L=new zg(z,It,at),te=new wg(et),ae=new e_(E,R,yt,It,De,te),we=new M_(E,et),Le=new i_,ie=new c_(yt),qe=new Mg(E,R,Se,pe,m,l),Ce=new p_(E,pe,It),Oe=new S_(z,Yt,It,Se),ne=new bg(z,yt,Yt),de=new Og(z,yt,Yt),Yt.programs=ae.programs,E.capabilities=It,E.extensions=yt,E.properties=et,E.renderLists=Le,E.shadowMap=Ce,E.state=Se,E.info=Yt}_!==jn&&(C=new Vg(_,t.width,t.height,o,s,r));let _e=new Yh(E,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(xe,Me,!1))},this.getSize=function(A){return A.set(xe,Me)},this.setSize=function(A,G,ee=!0){if(_e.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,Me=G,t.width=Math.floor(A*le),t.height=Math.floor(G*le),ee===!0&&(t.style.width=A+"px",t.style.height=G+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(xe*le,Me*le).floor()},this.setDrawingBufferSize=function(A,G,ee){xe=A,Me=G,le=ee,t.width=Math.floor(A*ee),t.height=Math.floor(G*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(_===jn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,G,ee,Z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,G,ee,Z),Se.viewport(J.copy(We).multiplyScalar(vt()).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,G,ee,Z){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,G,ee,Z),Se.scissor(oe.copy(dt).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){Se.setScissorTest(ht=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ee=!0){let Z=0;if(A){let Q=!1;if(q!==null){let Ee=q.texture.format;Q=p.has(Ee)}if(Q){let Ee=q.texture.type,He=g.has(Ee),Pe=qe.getClearColor(),Ue=qe.getClearAlpha(),tt=Pe.r,ot=Pe.g,Tt=Pe.b;He?(v[0]=tt,v[1]=ot,v[2]=Tt,v[3]=Ue,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=tt,S[1]=ot,S[2]=Tt,S[3]=Ue,z.clearBufferiv(z.COLOR,0,S))}else Z|=z.COLOR_BUFFER_BIT}G&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),C!==null&&C.dispose(),qe.dispose(),Le.dispose(),ie.dispose(),at.dispose(),et.dispose(),R.dispose(),pe.dispose(),Y.dispose(),De.dispose(),Oe.dispose(),ae.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Rs),_e.removeEventListener("sessionend",ei),ti.stop()};function mt(A){A.preventDefault(),la("WebGLRenderer: Context Lost."),I=!0}function me(){la("WebGLRenderer: Context Restored."),I=!1;let A=Yt.autoReset,G=Ce.enabled,ee=Ce.autoUpdate,Z=Ce.needsUpdate,Q=Ce.type;st(),Yt.autoReset=A,Ce.enabled=G,Ce.autoUpdate=ee,Ce.needsUpdate=Z,Ce.type=Q}function Ie(A){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let G=A.target;G.removeEventListener("dispose",Mt),kt(G)}function kt(A){on(A),et.remove(A)}function on(A){let G=et.get(A).programs;G!==void 0&&(G.forEach(function(ee){ae.releaseProgram(ee)}),(A.isShaderMaterial||A.isNodeMaterial)&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ee,Z,Q,Ee){G===null&&(G=ft);let He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pe=gc(A,G,ee,Z,Q);Se.setMaterial(Z,He);let Ue=ee.index,tt=1;if(Z.wireframe===!0){if(Ue=Y.getWireframeAttribute(ee),Ue===void 0)return;tt=2}let ot=ee.drawRange,Tt=ee.attributes.position,Ae=ot.start*tt,_t=(ot.start+ot.count)*tt;Ee!==null&&(Ae=Math.max(Ae,Ee.start*tt),_t=Math.min(_t,(Ee.start+Ee.count)*tt)),Ue!==null?(Ae=Math.max(Ae,0),_t=Math.min(_t,Ue.count)):Tt!=null&&(Ae=Math.max(Ae,0),_t=Math.min(_t,Tt.count));let Vt=_t-Ae;if(Vt<0||Vt===1/0)return;De.setup(Q,Z,Pe,ee,Ue);let zt,Pt=ne;if(Ue!==null&&(zt=w.get(Ue),Pt=de,Pt.setIndex(zt)),Q.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*vt()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(Q.isLine){let tn=Z.linewidth;tn===void 0&&(tn=1),Se.setLineWidth(tn*vt()),Q.isLineSegments?Pt.setMode(z.LINES):Q.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else Q.isPoints?Pt.setMode(z.POINTS):Q.isSprite&&Pt.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let tn=Q._multiDrawStarts,Ze=Q._multiDrawCounts,vn=Q._multiDrawCount,Ct=Ue?w.get(Ue).bytesPerElement:1,wn=et.get(Z).currentProgram.getUniforms();for(let nn=0;nn<vn;nn++)wn.setValue(z,"_gl_DrawID",nn),Pt.render(tn[nn]/Ct,Ze[nn])}else if(Q.isInstancedMesh)Pt.renderInstances(Ae,Vt,Q.count);else if(ee.isInstancedBufferGeometry){let tn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ze=Math.min(ee.instanceCount,tn);Pt.renderInstances(Ae,Vt,Ze)}else Pt.render(Ae,Vt)};function bn(A,G,ee,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),ve===!0&&te.setState(A,ee,!1),A.transparent===!0&&A.side===jt&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,hs(A,G,Z),A.side=bs,A.needsUpdate=!0,hs(A,G,Z),A.side=jt):hs(A,G,Z)}this.compile=function(A,G,ee=null){ee===null&&(ee=A),N!==null&&N.renderStart(A,G,ee),M=ie.get(ee),M.init(G),b.push(M),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),A!==ee&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Xe=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Xe),ve===!0&&te.setGlobalState(this.clippingPlanes,G),N!==null&&Ce.render(M.state.shadowsArray,ee,G);let Z=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let He=0;He<Ee.length;He++){let Pe=Ee[He];bn(Pe,ee,G,Q),Z.add(Pe)}else bn(Ee,ee,G,Q),Z.add(Ee)}),M=b.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,G,ee=null){let Z=this.compile(A,G,ee);return new Promise(Q=>{function Ee(){if(Z.forEach(function(He){let Ue=et.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(He)}),Z.size===0){Q(A);return}setTimeout(Ee,10)}yt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ye=null;function Xr(A){ye&&ye(A)}function Rs(){ti.stop()}function ei(){ti.start()}let ti=new $d;ti.setAnimationLoop(Xr),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(A){ye=A,_e.setAnimationLoop(A),A===null?ti.stop():ti.start()},_e.addEventListener("sessionstart",Rs),_e.addEventListener("sessionend",ei),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,G);let ee=_e.enabled===!0&&_e.isPresenting===!0,Z=C!==null&&(q===null||ee)&&C.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(G),G=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,G,q),M=ie.get(A,b.length),M.init(G),M.state.textureUnits=at.getTextureUnits(),b.push(M),Ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Te.setFromArrayCamera(G):he.setFromProjectionMatrix(Ne,mi,G.reversedDepth),Xe=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Xe),T=Le.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let He=E.xr.getDepthSensingMesh();He!==null&&fi(He,G,-1/0,E.sortObjects)}fi(A,G,0,E.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),E.sortObjects===!0&&T.sort(Fe,nt),pt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,pt&&qe.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&te.beginShadows();let Q=M.state.shadowsArray;if(Ce.render(Q,A,G),ve===!0&&te.endShadows(),(Z&&C.hasRenderPass())===!1){let He=T.opaque,Pe=T.transmissive;if(M.setupLights(),G.isArrayCamera){let Ue=G.cameras;if(Pe.length>0)for(let tt=0,ot=Ue.length;tt<ot;tt++){let Tt=Ue[tt];Tn(He,Pe,A,Tt)}pt&&qe.render(A);for(let tt=0,ot=Ue.length;tt<ot;tt++){let Tt=Ue[tt];Ii(T,A,Tt,Tt.viewport)}}else Pe.length>0&&Tn(He,Pe,A,G),pt&&qe.render(A),Ii(T,A,G)}q!==null&&V===0&&(at.updateMultisampleRenderTarget(q),at.updateRenderTargetMipmap(q)),Z&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,G),De.resetDefaultState(),B=-1,X=null,b.pop(),b.length>0?(M=b[b.length-1],at.setTextureUnits(M.state.textureUnits),ve===!0&&te.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function fi(A,G,ee,Z){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let He=G.isArrayCamera?Te:he;if(!A.frustumCulled||A.intersectsFrustum(He)){Z&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ne);let Pe=pe.update(A),Ue=A.material;Ue.visible&&T.push(A,Pe,Ue,ee,Je.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let He=G.isArrayCamera?Te:he;if(!A.frustumCulled||A.intersectsFrustum(He)){let Pe=pe.update(A),Ue=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Je.copy(Pe.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ue)){let tt=Pe.groups;for(let ot=0,Tt=tt.length;ot<Tt;ot++){let Ae=tt[ot],_t=Ue[Ae.materialIndex];_t&&_t.visible&&T.push(A,Pe,_t,ee,Je.z,Ae,G)}}else Ue.visible&&T.push(A,Pe,Ue,ee,Je.z,null,G)}}}let Ee=A.children;for(let He=0,Pe=Ee.length;He<Pe;He++)fi(Ee[He],G,ee,Z)}function Ii(A,G,ee,Z){let{opaque:Q,transmissive:Ee,transparent:He}=A;M.setupLightsView(ee),ve===!0&&te.setGlobalState(E.clippingPlanes,ee),Z&&Se.viewport(J.copy(Z)),Q.length>0&&Dt(Q,G,ee),Ee.length>0&&Dt(Ee,G,ee),He.length>0&&Dt(He,G,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Tn(A,G,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ae=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new dn(1,1,{generateMipmaps:!0,type:Ae?Sn:jn,minFilter:rs,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[Z.id],He=Z.viewport||J;Ee.setSize(He.z*E.transmissionResolutionScale,He.w*E.transmissionResolutionScale);let Pe=E.getRenderTarget(),Ue=E.getActiveCubeFace(),tt=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(U),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),pt&&qe.render(ee);let ot=E.toneMapping;E.toneMapping=Gi;let Tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ve===!0&&te.setGlobalState(E.clippingPlanes,Z),Dt(A,ee,Z),at.updateMultisampleRenderTarget(Ee),at.updateRenderTargetMipmap(Ee),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let _t=0,Vt=G.length;_t<Vt;_t++){let zt=G[_t],{object:Pt,geometry:tn,material:Ze,group:vn}=zt;if(Ze.side===jt&&Pt.layers.test(Z.layers)){let Ct=Ze.side;Ze.side=Ln,Ze.needsUpdate=!0,Qn(Pt,ee,Z,tn,Ze,vn),Ze.side=Ct,Ze.needsUpdate=!0,Ae=!0}}Ae===!0&&(at.updateMultisampleRenderTarget(Ee),at.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Pe,Ue,tt),E.setClearColor(U,se),Tt!==void 0&&(Z.viewport=Tt),E.toneMapping=ot}function Dt(A,G,ee){let Z=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Ee=A.length;Q<Ee;Q++){let He=A[Q],{object:Pe,geometry:Ue,group:tt}=He,ot=He.material;ot.allowOverride===!0&&Z!==null&&(ot=Z),Pe.layers.test(ee.layers)&&Qn(Pe,G,ee,Ue,ot,tt)}}function Qn(A,G,ee,Z,Q,Ee){N!==null&&Q.isNodeMaterial&&N.setObject(A,Q),A.onBeforeRender(E,G,ee,Z,Q,Ee),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(E,G,ee,Z,A,Ee),Q.transparent===!0&&Q.side===jt&&Q.forceSinglePass===!1?(Q.side=Ln,Q.needsUpdate=!0,E.renderBufferDirect(ee,G,Z,Q,A,Ee),Q.side=bs,Q.needsUpdate=!0,E.renderBufferDirect(ee,G,Z,Q,A,Ee),Q.side=jt):E.renderBufferDirect(ee,G,Z,Q,A,Ee),A.onAfterRender(E,G,ee,Z,Q,Ee)}function qr(A){let G=0;for(let ee of A)ee.texture!==null&&G++;return G}function hs(A,G,ee){G.isScene!==!0&&(G=ft);let Z=et.get(A),Q=M.state.lights,Ee=M.state.shadowsArray,He=Q.state.version,Pe=ae.getParameters(A,Q.state,Ee,G,ee,M.state.lightProbeGridArray),Ue=ae.getProgramCacheKey(Pe),tt=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=R.get(A.envMap||Z.environment,ot),Z.envMapRotation=Z.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,tt===void 0&&(A.addEventListener("dispose",Mt),tt=new Map,Z.programs=tt,Z.programVariants=new Map);let Tt=tt.get(Ue);if(Tt!==void 0){if(Z.currentProgram===Tt&&Z.lightsStateVersion===He)return ni(A,Pe),Tt}else Pe.uniforms=ae.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ee,Pe),A.onBeforeCompile(Pe,E),Tt=ae.acquireProgram(Pe,Ue),tt.set(Ue,Tt),Z.uniforms=Pe.uniforms;let Ae=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ae.clippingPlanes=te.uniform),ni(A,Pe),Z.needsLights=eu(A),Z.lightsStateVersion=He,Z.needsLights&&(Ae.ambientLightColor.value=Q.state.ambient,Ae.sunLights.value=Q.state.sun,Ae.sunLightShadows.value=Q.state.sunShadow,Ae.directionalLights.value=Q.state.directional,Ae.directionalLightShadows.value=Q.state.directionalShadow,Ae.spotLights.value=Q.state.spot,Ae.spotLightShadows.value=Q.state.spotShadow,Ae.rectAreaLights.value=Q.state.rectArea,Ae.ltc_1.value=Q.state.rectAreaLTC1,Ae.ltc_2.value=Q.state.rectAreaLTC2,Ae.pointLights.value=Q.state.point,Ae.pointLightShadows.value=Q.state.pointShadow,Ae.hemisphereLights.value=Q.state.hemi,Ae.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ae.sunShadowCascade.value=Q.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Q.state.spotLightMatrix,Ae.spotLightMap.value=Q.state.spotLightMap,Ae.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=qr(M.state.lightProbeGridArray),Z.currentProgram=Tt,Z.uniformsList=null,Tt}function mc(A,G,ee,Z,Q){let Ee=et.get(A),He=Ee.currentProgram.id+","+Z+","+Q,Pe=Ee.programVariants.get(He);return Pe===void 0?(Pe=hs(A,G,ee),Ee.programVariants.set(He,Pe)):(Ee.currentProgram=Pe,Ee.uniformsList=null,Ee.outputColorSpace=Z,Ee.toneMapping=Q),Pe}function Ja(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function ni(A,G){let ee=et.get(A);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function gc(A,G,ee,Z,Q){G.isScene!==!0&&(G=ft),at.resetTextureUnits();let Ee=G.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Pe=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:wt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,tt=R.get(Z.envMap||He,Ue),ot=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Tt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ae=!!ee.morphAttributes.position,_t=!!ee.morphAttributes.normal,Vt=!!ee.morphAttributes.color,zt=Gi;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(zt=E.toneMapping);let Pt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,tn=Pt!==void 0?Pt.length:0,Ze=et.get(Z),vn=M.state.lights;if(ve===!0&&(Xe===!0||A!==X)){let Ot=A===X&&Z.id===B;te.setState(Z,A,Ot)}let Ct=!1,wn=!1;Z.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==vn.state.version||Q.isBatchedMesh&&Ze.batching===!1||!Q.isBatchedMesh&&Ze.batching===!0||Q.isBatchedMesh&&Ze.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ze.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ze.instancing===!1||!Q.isInstancedMesh&&Ze.instancing===!0||Q.isSkinnedMesh&&Ze.skinning===!1||!Q.isSkinnedMesh&&Ze.skinning===!0||Q.isInstancedMesh&&Ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ze.instancingMorph===!1&&Q.morphTexture!==null||Ze.envMap!==tt||Z.fog===!0&&Ze.fog!==Ee||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==te.numPlanes||Ze.numIntersection!==te.numIntersection)||Ze.vertexAlphas!==ot||Ze.vertexTangents!==Tt||Ze.morphTargets!==Ae||Ze.morphNormals!==_t||Ze.morphColors!==Vt||Ze.morphTargetsCount!==tn||Ze.numLightProbeGrids!==qr(M.state.lightProbeGridArray)?Ct=!0:(Ze.outputColorSpace!==Pe||Ze.toneMapping!==zt)&&(wn=!0):(Ct=!0,Ze.__version=Z.version);let nn=Ze.currentProgram;(Ct===!0||wn===!0)&&(nn=wn===!0?mc(Z,G,Q,Pe,zt):hs(Z,G,Q),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,nn,Ze));let Js=!1,Pi=!1,qi=!1,At=nn.getUniforms(),Lt=Ze.uniforms;if(Se.useProgram(nn.program)&&(Js=!0,Pi=!0,qi=!0),Z.id!==B&&(B=Z.id,Pi=!0),Js||X!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(z,"projectionMatrix",A.projectionMatrix),At.setValue(z,"viewMatrix",A.matrixWorldInverse);let cn=At.map.cameraPosition;cn!==void 0&&cn.setValue(z,it.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&At.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Pi=!0,qi=!0)}if(Ze.needsLights&&(vn.state.sunShadowMap.length>0&&At.setValue(z,"sunShadowMap",vn.state.sunShadowMap,at),vn.state.directionalShadowMap.length>0&&At.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,at),vn.state.spotShadowMap.length>0&&At.setValue(z,"spotShadowMap",vn.state.spotShadowMap,at),vn.state.pointShadowMap.length>0&&At.setValue(z,"pointShadowMap",vn.state.pointShadowMap,at)),Q.isSkinnedMesh){At.setOptional(z,Q,"bindMatrix"),At.setOptional(z,Q,"bindMatrixInverse");let Ot=Q.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),At.setValue(z,"boneTexture",Ot.boneTexture,at))}Q.isBatchedMesh&&(At.setOptional(z,Q,"batchingTexture"),At.setValue(z,"batchingTexture",Q._matricesTexture,at),At.setOptional(z,Q,"batchingIdTexture"),At.setValue(z,"batchingIdTexture",Q._indirectTexture,at),At.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(z,"batchingColorTexture",Q._colorsTexture,at));let kn=ee.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&L.update(Q,ee,nn),(Pi||Ze.receiveShadow!==Q.receiveShadow)&&(Ze.receiveShadow=Q.receiveShadow,At.setValue(z,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Lt.envMapIntensity.value=G.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=T_()),Pi){if(At.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&Is(Lt,qi),Ee&&Z.fog===!0&&we.refreshFogUniforms(Lt,Ee),we.refreshMaterialUniforms(Lt,Z,le,Me,M.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Ot=y,cn=0;for(let ii of M.state.lightProbeGridArray)ii.texture!==null&&(Ot.textures[cn]=ii.texture,Ot.min[cn]=ii.boundingBox.min,Ot.max[cn]=ii.boundingBox.max,Ot.resolution[cn]=ii.resolution,Ot.intensity[cn]=ii.intensity,cn++);for(let ii in Ot)Ot[ii].length=cn;Lt.probesSH.value=Ot.textures,Lt.probesMin.value=Ot.min,Lt.probesMax.value=Ot.max,Lt.probesResolution.value=Ot.resolution,Lt.probesIntensity.value=Ot.intensity}Ur.upload(z,Ja(Ze),Lt,at)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ur.upload(z,Ja(Ze),Lt,at),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(z,"center",Q.center),At.setValue(z,"modelViewMatrix",Q.modelViewMatrix),At.setValue(z,"normalMatrix",Q.normalMatrix),At.setValue(z,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Ot=Z.uniformsGroups;for(let cn=0,ii=Ot.length;cn<ii;cn++){let Ka=Ot[cn];Oe.update(Ka,nn),Oe.bind(Ka,nn)}}return nn}function Is(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function eu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,G,ee){let Z=et.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),et.get(A.texture).__webglTexture=G,et.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let ee=et.get(A);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ee=0){q=A,$=G,V=ee;let Z=null,Q=!1,Ee=!1;if(A){let Pe=et.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),J.copy(A.viewport),oe.copy(A.scissor),K=A.scissorTest,Se.viewport(J),Se.scissor(oe),Se.setScissorTest(K),B=-1;return}else if(Pe.__webglFramebuffer===void 0)at.setupRenderTarget(A);else if(Pe.__hasExternalTextures)at.rebindTextures(A,et.get(A.texture).__webglTexture,et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&et.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ee=!0);let tt=et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[G])?Z=tt[G][ee]:Z=tt[G],Q=!0):A.samples>0&&at.useMultisampledRTT(A)===!1?Z=et.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?Z=tt[ee]:Z=tt,J.copy(A.viewport),oe.copy(A.scissor),K=A.scissorTest}else J.copy(We).multiplyScalar(le).round(),oe.copy(dt).multiplyScalar(le).round(),K=ht;if(ee!==0&&(Z=P),Se.bindFramebuffer(z.FRAMEBUFFER,Z)&&Se.drawBuffers(A,Z),Se.viewport(J),Se.scissor(oe),Se.setScissorTest(K),Q){let Pe=et.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,ee)}else if(Ee){let Pe=G;for(let Ue=0;Ue<A.textures.length;Ue++){let tt=et.get(A.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,tt.__webglTexture,ee,Pe)}}else if(A!==null&&ee!==0){let Pe=et.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,ee)}B=-1};function $a(A){let G=et.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=It.textureFormatReadable(A.format),G.__typeReadable=It.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ee,Z,Q,Ee,He,Pe=0){if(!(A&&A.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let tt=Se.getBoundFramebuffer(z.READ_FRAMEBUFFER);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);try{let ot=A.textures[Pe],Tt=ot.format,Ae=ot.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let _t=$a(ot);if(_t.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-Z&&ee>=0&&ee<=A.height-Q&&z.readPixels(G,ee,Z,Q,be.convert(Tt),be.convert(Ae),Ee)}finally{Se.bindFramebuffer(z.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(A,G,ee,Z,Q,Ee,He,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(G>=0&&G<=A.width-Z&&ee>=0&&ee<=A.height-Q){let tt=Se.getBoundFramebuffer(z.READ_FRAMEBUFFER);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let ot=A.textures[Pe],Tt=ot.format,Ae=ot.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let _t=$a(ot);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(G,ee,Z,Q,be.convert(Tt),be.convert(Ae),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(z.READ_FRAMEBUFFER,tt);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _d(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Vt),z.deleteSync(zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ee=0){let Z=Math.pow(2,-ee),Q=Math.floor(A.image.width*Z),Ee=Math.floor(A.image.height*Z),He=G!==null?G.x:0,Pe=G!==null?G.y:0;at.setTexture2D(A,0),Se.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,He,Pe,Q,Ee),Se.unbindTexture()},this.copyTextureToTexture=function(A,G,ee=null,Z=null,Q=0,Ee=0){let He,Pe,Ue,tt,ot,Tt,Ae,_t,Vt,zt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ee!==null)He=ee.max.x-ee.min.x,Pe=ee.max.y-ee.min.y,Ue=ee.isBox3?ee.max.z-ee.min.z:1,tt=ee.min.x,ot=ee.min.y,Tt=ee.isBox3?ee.min.z:0;else{let At=Math.pow(2,-Q);He=Math.floor(A.width*At),Pe=Math.floor(A.height*At),A.isDataArrayTexture?Ue=zt.depth:A.isData3DTexture?Ue=Math.floor(zt.depth*At):Ue=1,tt=0,ot=0,Tt=0}Z!==null?(Ae=Z.x,_t=Z.y,Vt=Z.z):(Ae=0,_t=0,Vt=0);let Pt=be.convert(G.format),tn=be.convert(G.type),Ze;G.isData3DTexture?(at.setTexture3D(G,0),Ze=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(at.setTexture2DArray(G,0),Ze=z.TEXTURE_2D_ARRAY):(at.setTexture2D(G,0),Ze=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let vn=Se.getParameter(z.UNPACK_ROW_LENGTH),Ct=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),wn=Se.getParameter(z.UNPACK_SKIP_PIXELS),nn=Se.getParameter(z.UNPACK_SKIP_ROWS),Js=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,zt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,tt),Se.pixelStorei(z.UNPACK_SKIP_ROWS,ot),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Tt);let Pi=A.isDataArrayTexture||A.isData3DTexture,qi=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let At=et.get(A),Lt=et.get(G),kn=et.get(At.__renderTarget),Ot=et.get(Lt.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,kn.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let cn=0;cn<Ue;cn++)Pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(A).__webglTexture,Q,Tt+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(G).__webglTexture,Ee,Vt+cn)),z.blitFramebuffer(tt,ot,tt+He,ot+Pe,Ae,_t,Ae+He,_t+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||et.has(A)){let At=et.get(A),Lt=et.get(G);Se.bindFramebuffer(z.READ_FRAMEBUFFER,O),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let kn=0;kn<Ue;kn++)Pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,Q,Tt+kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,Q),qi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.__webglTexture,Ee,Vt+kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,Ee),Q!==0?z.blitFramebuffer(tt,ot,tt+He,ot+Pe,Ae,_t,Ae+He,_t+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):qi?z.copyTexSubImage3D(Ze,Ee,Ae,_t,Vt+kn,tt,ot,He,Pe):z.copyTexSubImage2D(Ze,Ee,Ae,_t,tt,ot,He,Pe);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ze,Ee,Ae,_t,Vt,He,Pe,Ue,Pt,tn,zt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ze,Ee,Ae,_t,Vt,zt.width,zt.height,Ue,Pt,zt.data):z.texSubImage3D(Ze,Ee,Ae,_t,Vt,He,Pe,Ue,Pt,tn,zt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,Ae,_t,He,Pe,Pt,tn,zt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,Ae,_t,zt.width,zt.height,Pt,zt.data):z.texSubImage2D(z.TEXTURE_2D,Ee,Ae,_t,He,Pe,Pt,tn,zt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,vn),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,wn),Se.pixelStorei(z.UNPACK_SKIP_ROWS,nn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Js),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&z.generateMipmap(Ze),Se.unbindTexture()},this.initRenderTarget=function(A){et.get(A).__webglFramebuffer===void 0&&at.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?at.setTextureCube(A,0):A.isData3DTexture?at.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?at.setTexture2DArray(A,0):at.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){$=0,V=0,q=null,Se.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Ya=new F;function yi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ya.copy(e),Ya[n]=0,Ya.normalize();let c=.5*a/(a+o),h=1-Ya.angleTo(i)/l;return Math.sign(Ya[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Nn=class i extends yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,_=new F,p=.5/a;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),u[v+0]=yi(_,c,"z","y",r,n),u[v+1]=1-yi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-yi(_,c,"z","y",r,n),u[v+1]=1-yi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-yi(_,c,"x","z",r,e),u[v+1]=yi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-yi(_,c,"x","z",r,e),u[v+1]=1-yi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-yi(_,c,"x","y",r,e),u[v+1]=1-yi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=yi(_,c,"x","y",r,e),u[v+1]=1-yi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Za(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);let m=cf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function cf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Zn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new un(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);o.setComponent(d+f,m,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var w_=new Float64Array(1),rM=new Int32Array(w_.buffer);var Gn=Math.PI,Ys=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),A_=i=>1+2*Math.pow(i-1,3)+1*Math.pow(i-1,2),_n=(i,e,t)=>i+(e-i)*t,hf=7,fn=()=>(hf=hf*16807%2147483647)/2147483647;function os(i,e){let t=[],n=new ze(i);return{G:t,add(s,r,a=0,o=0,l=0,c=0,h=0,f=0){s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let d=new Et().compose(new F(a,o,l),new oi().setFromEuler(new xi(h,f,c)),new F(1,1,1));s.applyMatrix4(d);let u=new ze(r).lerp(n,e),m=s.attributes.position.count,_=new Float32Array(m*3);for(let p=0;p<m;p++)_.set([u.r,u.g,u.b],p*3);s.setAttribute("color",new un(_,3)),t.push(s)},fin(s){return new fe(Za(t),s)}}}var Ft=(i,e,t)=>new yn(i,e,t);function E_(i,e,t,n){let s=os(n.teinte,n.k),r=os("#000",0),a=2.4,o=i*.72,l="#5a3319",c=a/2,h=new Bn;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(i/2,e),h.lineTo(0,e+o),h.lineTo(-i/2,e),h.closePath(),s.add(new ci(h,{depth:a,bevelEnabled:!1}),t,0,0,-a/2);let f=Math.atan2(o,i/2),d=Math.hypot(i/2,o)+.34;[-1,1].forEach(T=>{let M=T*(i/4+.04),x=e+o/2-.02;s.add(Ft(d,.13,a+.42),n.toit||"#8f3a24",M,x+.05,0,-T*f),n.neige&&s.add(Ft(d*.97,.13,a+.46),"#ffffff",M+T*.075,x+.15,0,-T*f)});let u=(T,M,x,b,C=0)=>s.add(Ft(T,M,.07),l,x,b,c+.02,C),m=Math.max(1,Math.round(e/1.35)),_=e/m;for(let T=0;T<=m;T++)u(i,.1,0,Math.max(.06,T*_));let p=Math.round(i/.72);for(let T=0;T<=p;T++)u(.09,e,-i/2+.045+T*(i-.09)/p,e/2);u(.09,o*.96,0,e+o*.47),u(i*.52,.09,0,e+o*.46),[-1,1].forEach(T=>{u(.08,o*.78,T*i*.13,e+o*.26,T*.75);for(let M=m>1?1:0;M<m;M++)u(.08,_*1.08,T*(i/2-(i-.09)/p/2),_*(M+.5),T*.55)});let g=(T,M,x,b)=>{if(s.add(Ft(x+.1,b+.1,.05),"#fff6e6",T,M,c+.05),r.add(Ft(x,b,.05),n.vitre[fn()<n.allume?0:1],T,M,c+.07),s.add(Ft(.035,b,.02),"#fff6e6",T,M,c+.1),s.add(Ft(x,.035,.02),"#fff6e6",T,M,c+.1),[-1,1].forEach(C=>s.add(Ft(x*.42,b+.08,.05),n.volet,T+C*(x*.76+.03),M,c+.06)),n.fleurs)for(let C=0;C<5;C++)s.add(new _s(.065,0),["#ff4d5e","#ffffff","#ffc533"][C%3],T-x*.45+C*x*.23,M-b/2-.07,c+.13);n.neige&&s.add(Ft(x+.16,.07,.14),"#ffffff",T,M-b/2-.07,c+.1)},v=i>2.6?3:2;for(let T=0;T<m;T++)for(let M=0;M<v;M++){let x=(M-(v-1)/2)*(i/v);!T&&M===v>>1?(s.add(Ft(.52,.95,.06),"#6e2a1a",x,.48,c+.06),r.add(Ft(.3,.3,.04),n.vitre[0],x,.72,c+.1)):g(x,_*(T+.52),.36,.48)}if(g(0,e+o*.27,.28,.34),s.add(Ft(.3,.8,.3),"#9a5a44",i*.24,e+o*.78,-.3),n.neige&&s.add(Ft(.36,.1,.36),"#fff",i*.24,e+o*.78+.43,-.3),n.cigogne){let T=i*.24,M=e+o*.78+.42;s.add(new On(.34,.24,.16,12),"#7a5432",T,M+.06,-.3);let x=(b,C,E,I,N=0)=>s.add(new Kt(b,14,10),C,T+E,M+I,-.3+N);[-.05,.05].forEach(b=>s.add(Ft(.03,.34,.03),"#ff6a2a",T+b,M+.28,-.3)),x(.2,"#fff",0,.55),x(.13,"#1a1a1a",.17,.5),s.add(new On(.05,.07,.36,8),"#fff",T-.15,M+.8,-.3,.25),x(.095,"#fff",-.2,1),s.add(new Kn(.035,.36,8),"#ff6a2a",T-.45,M+.97,-.3,Gn/2+.12)}let S=new je,y=s.fin(n.mat);return S.add(y),S.add(r.fin(n.lum)),S}function C_(i){let e=os(i.teinte,i.k),t=os("#000",0);e.add(Ft(1.5,5.2,1.5),"#f3e4c8",0,2.6),[.08,2.2,3.7,5.15].forEach(s=>e.add(Ft(1.62,.12,1.62),"#c9785a",0,s)),[-1,1].forEach(s=>e.add(Ft(.16,5.2,.1),"#c9785a",s*.7,2.6,.75)),e.add(new Kn(1.22,2.9,4),i.toit||"#7c3a2a",0,6.65,0,0,0,Gn/4),i.neige&&e.add(new Kn(.72,1.72,4),"#fff",0,7.32,.02,0,0,Gn/4),t.add(new Ei(.42,28),i.vitre[0],0,4.45,.78),e.add(Ft(.05,.3,.02),"#222",0,4.57,.8),e.add(Ft(.22,.05,.02),"#222",.1,4.45,.8),[-.3,.3].forEach(s=>t.add(Ft(.24,.7,.05),i.vitre[0],s,2.95,.77)),e.add(new Kt(.09,10,8),"#ffc533",0,8.15);let n=new je;return n.add(e.fin(i.mat),t.fin(i.lum)),n}function R_(i,e=1.9){let t=os(i.teinte,i.k);if(t.add(new On(.1,.14,.5,8),"#5a3319",0,.25),i.neige)for(let s=0;s<3;s++)t.add(new Kn(.8-s*.2,e*.5,12),"#1c6b3e",0,.55+e*.2+s*e*.27),t.add(new Kn(.5-s*.13,e*.29,12),"#ffffff",0,.62+e*.31+s*e*.27);else t.add(new _s(.72,2),"#3fae5a",0,1.25),t.add(new _s(.5,2),"#52c06c",.35,1.65,.1),t.add(new _s(.46,2),"#37994e",-.4,1.55,.1);let n=new je;return n.add(t.fin(i.mat)),n}function I_(i){let e=new je,t=[],n=["#2f6fd0","#ffc533","#2e9e5b","#ff7a1a","#e0409a","#c91817","#7a4fd0"],s=(o,l,c,h=20)=>new On(o,l,c,h);n.forEach((o,l)=>{let c=os("#fff",0);c.add(s(.5,.5,.12,30),"#e0ad6d",0,1.32,0,0,Gn/2),c.add(s(.46,.46,.06,30),o,0,1.32,.08,0,Gn/2),c.add(Ft(.2,.5,.13),"#e0ad6d",0,.62,0),[-1,1].forEach(f=>{c.add(new Kt(.105,12,8),"#fff",f*.16,1.4,.1),c.add(new Kt(.055,10,8),"#111",f*.15,1.39,.185),c.add(Ft(.16,.1,.28),"#fff",f*.14,.06,.05),c.add(Ft(.07,.32,.07),"#fff",f*.12,.25,0)}),c.add(new Mn(.13,.028,6,16,Gn),"#3a0506",0,1.24,.12,Gn),c.add(new Kn(.25,.55,18),n[(l+3)%7],0,2.02,0,-.08),c.add(new Kt(.075,10,8),"#fff",.03,2.32,0),l%2?(c.add(s(.018,.018,1.5,6),"#fff",.55,1.5,.1),c.add(Ft(.5,.34,.02),["#c91817","#2f5fa7","#ffc533"][l%3],.8,2.08,.1)):(c.add(s(.2,.2,.24,18),"#fff",0,.8,.28,0,Gn/2),c.add(s(.205,.205,.06,18),"#c91817",0,.8,.4,0,Gn/2));let h=c.fin(i);h.userData={i:l,x:l*1.5+(l>3?3.6:0)},e.add(h),t.push(h)});let r=os("#fff",0);r.add(Ft(2.6,.5,1.1),"#c91817",0,.62,0),r.add(Ft(2.7,.1,1.2),"#ffc533",0,.9,0);for(let o=0;o<9;o++)r.add(new Kt(.13,10,8),["#fff","#2f6fd0","#2e9e5b"][o%3],-1.2+o*.3,.4,.58);[-.85,.85].forEach(o=>{r.add(s(.3,.3,.14,20),"#222",o,.22,.6,0,Gn/2),r.add(s(.12,.12,.16,14),"#ffc533",o,.22,.61,0,Gn/2)}),r.add(new Kt(.85,28,20),"#fffaf0",0,1.78,0),r.add(new Mn(.855,.05,8,40),"#c91817",0,1.78,0,0,Gn/2.4),[-1.1,1.1].forEach(o=>{r.add(s(.03,.03,1.7,6),"#fff",o,1.7,0),r.add(Ft(.5,.32,.02),"#2f5fa7",o+.25,2.36,0)});let a=r.fin(i);return a.userData={i:9,x:7.6,char:1},e.add(a),t.push(a),{g:e,maj(o){t.forEach(l=>{let c=l.userData,h=9.5-((o*1.15+17-c.x)%26+26)%26,f=Math.abs(Math.sin(o*4.2+c.i*1.1));l.position.set(h,c.char?Math.abs(Math.sin(o*8))*.03:f*.24,0),l.rotation.set(0,c.char?0:-.45,c.char?0:Math.sin(o*4.2+c.i*1.1)*.13),l.scale.setScalar(c.char?1:.95)})}}}function P_(){let i=os("#fff",0),e="#0a2c1d",t=(r,a,o,l=1,c=1)=>{let h=new Kt(r,12,8);h.scale(l,c,.6),i.add(h,e,a,o)},n=(r,a,o,l,c=.035)=>i.add(Ft(Math.hypot(o-r,l-a),c,c),e,(r+o)/2,(a+l)/2,0,Math.atan2(l-a,o-r));return t(.34,0,.42,1.5,.7),n(-.55,.1,.6,.1,.05),n(.6,.1,.74,.28,.05),n(-.3,.1,-.3,.4),n(.3,.1,.3,.4),n(-.5,.5,-.62,.95,.09),t(.27,-.05,.98),n(-.05,.55,-.05,.8,.12),i.add(new Kn(.17,.36,10),e,-.12,1.32,0,.35),t(.22,-.42,.72),[1.35,2.15,2.95].forEach((r,a)=>{let o=.42+a*.07;t(.2,r,o,1.55,.8),n(r+.24,o+.05,r+.4,o+.36,.09),t(.1,r+.46,o+.4,1.4,.9),n(r-.22,o-.05,r-.42,o-.34),n(r-.16,o-.08,r-.2,o-.4),n(r+.2,o-.05,r+.44,o-.26),n(r+.14,o-.08,r+.3,o-.38),n(r+.4,o+.46,r+.3,o+.72,.028),n(r+.34,o+.6,r+.46,o+.74,.025),n(r+.34,o+.6,r+.2,o+.68,.025)}),n(.6,.45,2.9,.56,.018),i.add(new Kt(.06,10,8),"#ff4a3a",3.55,.97,.1),i.fin(new Wt({vertexColors:!0,toneMapped:!1}))}function uf(i,e,t,n=1){let s=n>1?84:46,r=e*s,a=new ln(new Gt(1,1),new Wt({map:i,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),r),o=new Ht,l=new ze,c=Array.from({length:e},(f,d)=>({t:-d*1.15-.8,p:null}));a.frustumCulled=!1;let h=Array.from({length:s},(f,d)=>{let u=1-2*(d+.5)/s,m=d*2.39996,_=Math.sqrt(1-u*u);return[Math.cos(m)*_,u,Math.sin(m)*_]});for(let f=0;f<r;f++)a.setColorAt(f,l.set("#000"));return{m:a,maj(f,d){c.forEach((u,m)=>{u.t+=f*(d?1.5:1),(u.t>2.6||!u.p&&u.t>0)&&(u.t=0,u.p=t(),u.c=new ze(["#ffd27a","#ff6a5a","#9dffb0","#8fc8ff","#ffb0ec"][Math.random()*5|0]),u.r=(1.3+Math.random()*.8)*n);let _=u.p&&u.t>=0,p=u.t-.65;if(!((!_||p>1.8)&&u.z)){u.z=!_||p>1.8;for(let g=0;g<s;g++){let v=m*s+g,S=h[g];if(!_||p>1.8)o.scale.setScalar(0);else if(p<0){let y=Ys(u.t/.65-g*.011);o.position.set(u.p[0],u.p[1]-4.5*(1-y)*(1-y),u.p[2]),o.scale.setScalar(g<14?.2*(1-g/14):0)}else{let y=1-Math.pow(1-Ys(p/1.5),3);o.position.set(u.p[0]+S[0]*y*u.r,u.p[1]+S[1]*y*u.r-p*p*.42,u.p[2]+S[2]*y*u.r),o.scale.setScalar((n>1?.36:.44)*(1-Ys(p/1.8))*(.7+.5*Math.sin(p*22+g)))}o.updateMatrix(),a.setMatrixAt(v,o.matrix),a.setColorAt(v,p<.12&&p>=0?l.set("#fff"):u.c||l.set("#000"))}}}),a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}}}var di=typeof innerWidth<"u"&&innerWidth<768;function df(i,e,t,n=()=>!0){let s=()=>r.push({g:new je,E:[]}),r=[],a=()=>new vi({vertexColors:!0}),o=()=>new Wt({vertexColors:!0,toneMapped:!1});function l(f,d){f.mat=a(),f.mat.color.setScalar(f.clair||1),f.lum=o();let u=new je,m=[];i.add(u);let _=document.createElement("canvas");_.width=4,_.height=128;let p=_.getContext("2d"),g=p.createLinearGradient(0,0,0,128);g.addColorStop(0,"rgba(255,255,255,0)"),g.addColorStop(.18,"rgba(255,255,255,1)"),g.addColorStop(.5,"rgba(255,255,255,.75)"),g.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=g,p.fillRect(0,0,4,128);let v=new fe(new Gt(60,8.6),new Wt({color:f.sol,map:new Ai(_),transparent:!0,depthWrite:!1}));v.rotation.x=-Gn/2,v.position.set(0,-.5,-8.9),v.renderOrder=-1,u.add(v);let S=(M,x,b,C,E=1)=>{M.position.set(x,-.5,b),M.userData={d:C,s:E,x},u.add(M),m.push(M)},y=()=>{let M=new je;return[0,1].forEach(x=>{let b=[];m.forEach(C=>{let E=C.children[x];if(!E)return;let I=E.geometry.clone();I.applyMatrix4(new Et().compose(C.position,new oi,new F().setScalar(C.userData.s))),b.push(I)}),M.add(new fe(Za(b),x?f.lum:f.mat))}),M.visible=!1,u.add(M),M};return[[-11.4,-9.4,2.5,2.7],[-8.6,-10.2,2.9,1.9],[-5.9,-9.3,2.3,2.8],[-3.3,-10,2.7,2],[3.3,-9.6,2.5,2.75],[6,-9.2,2.9,1.8],[8.8,-10,2.4,2.7]].forEach((M,x)=>S(E_(M[2],M[3],d[x%d.length],{...f,volet:f.volets[x%f.volets.length],cigogne:x===4&&f.cig}),M[0],M[1],.12+Math.abs(M[0])*.05)),S(C_(f),-1.9,-11.6,.05,.74),[[-7.3,-7.9],[-1.6,-8.6],[4.7,-7.7],[7.6,-7.8],[1.9,-8.8],[-10,-7.7]].forEach((M,x)=>S(R_(f,1.6+x%3*.25),M[0],M[1],.45+x*.06)),{g:u,E:m,F:y()}}function c(f,d,u,m){let _=d.length,p=new ln(new Gt(1,1),new Wt({map:e,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),_),g=new Ht,v=new ze;d.forEach((y,T)=>{g.position.set(...y),g.scale.setScalar(m*(y[3]||1)),g.updateMatrix(),p.setMatrixAt(T,g.matrix),p.setColorAt(T,v.set(u[T%u.length]))}),p.frustumCulled=!1,f.add(p);let S=d.map((y,T)=>new ze(u[T%u.length]));return y=>{for(let T=0;T<_;T++)p.setColorAt(T,v.copy(S[T]).multiplyScalar(.45+.55*Math.abs(Math.sin(y*1.7+T*1.9))));p.instanceColor.needsUpdate=!0}}let h=(f,d,u,m,_,p)=>Array.from({length:p},(g,v)=>{let S=v/(p-1);return[_n(f,d,S),u-m*4*S*(1-S),_]});if(!n(0))s();else{let f=l({teinte:"#0f5a3a",k:.34,sol:"#8fcfb0",clair:1.4,neige:1,vitre:["#ffc861","#20493a"],allume:.55,volets:["#2e7d57","#b23a2e","#2f5fa7"]},["#f3e6cf","#e8cfa2","#d9e4dc","#eac7ae"]),d=new fe(new Ei(.85,48),new Wt({color:"#fff6d8",toneMapped:!1}));d.position.set(di?3.1:4.6,di?4.75:5.5,-14);let u=new fe(new Gt(6.5,6.5),new Wt({map:e,transparent:!0,opacity:.34,depthWrite:!1,blending:Dn,color:"#ffefb8"}));u.position.set(di?3.1:4.6,di?4.75:5.5,-14.1),f.g.add(u,d);let m=c(f.g,Array.from({length:34},()=>[_n(-15,14,fn()),_n(4.5,9.4,fn()),-15,.5+fn()]),["#fff","#d7ffe9"],.2),_=P_();f.g.add(_),r.push({...f,maj:(p,g,v,S)=>{m(p);let y=(S-1.8)%11/5.2;_.visible=S>1.8&&y<1,_.position.set(_n(-6,11,y),(di?3.3:4.05)+Math.sin(y*Gn)*.85+Math.sin(p*3)*.08,-13.2),_.rotation.z=_n(.22,-.2,y),_.scale.setScalar(.62)}})}if(!n(1))s();else{let f=l({teinte:"#7a0f10",k:.36,sol:"#e9a99c",clair:1.45,neige:1,vitre:["#ffd27a","#ffb84a"],allume:.8,volets:["#1c8a4a","#8d1412","#f3e6cf"]},["#f6dfc0","#efc9a0","#f3e6cf","#e2b08c"]),d=[...h(-12,-5.2,5.2,1.1,-7.4,20),...h(-5.2,1.2,5.2,1.2,-7.4,20),...h(1.2,8.5,5.2,1.3,-7.4,22)],u=c(f.g,d,["#ffd98a","#ff8a5a","#fff3cf","#8dffb0"],.44),m=c(f.g,Array.from({length:22},()=>[_n(-13,10,fn()),_n(.6,7.5,fn()),_n(-6.6,-6,fn()),.6+fn()]),["#a8502c","#a8803c"],.85),_=uf(e,4,()=>[_n(-4,8,Math.random()),_n(4.5,5.5,Math.random()),-14]);f.g.add(_.m),r.push({...f,maj:(p,g,v)=>{u(p),m(p*.5),_.maj(g,v>.5)}})}if(!n(2))s();else{let f=l({teinte:"#8fc4ff",k:.06,clair:1.6,sol:"#8fd07a",neige:0,fleurs:1,cig:1,vitre:["#dff1ff","#a9d2ff"],allume:.5,toit:"#c4583a",volets:["#2e9e5b","#c91817","#2f5fa7","#ffffff"]},["#ffd35c","#ff9fae","#fff1d6","#8fd6c0","#ffb074","#bcd4ff"]),d=os("#ffffff",0);[[-7.5,5.6,.8],[1.2,6.1,.6],[6.4,5.3,.85]].forEach(_=>[[0,0,.62],[.62,-.08,.46],[-.6,-.1,.44],[.2,.26,.44]].forEach(p=>d.add(new Kt(p[2]*_[2],18,12),"#ffffff",_[0]+p[0]*_[2],_[1]+p[1]*_[2],0)));let u=d.fin(new Wt({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1}));u.position.z=-14,f.g.add(u);let m=I_(a());m.g.children.forEach(_=>_.material.color.setScalar(1.7)),m.g.position.set(0,-.35,-6.6),f.g.add(m.g),r.push({...f,maj:_=>{u.position.x=Math.sin(_*.12)*1.2,m.maj(_)}})}if(!n(3))s();else{let f=new je;i.add(f);let d=6,u=38,m=d*u,_=new ln(new xs(.27,.42,4,10),new vi,m),p=new ln(new Kt(.215,14,10),new vi,m),g=new ln(new xs(.075,.36,3,6),new vi,m*2),v=new ze,S=new Ht,y=[];for(let I=0;I<d;I++)for(let N=0;N<u;N++){let P=I*u+N;y.push({x:(N-(u-1)/2)*.86+I%2*.43+(fn()-.5)*.18,y:.05+I*.74,z:-7.6-I*1.05,p:fn()*6,s:.9+fn()*.2});let O=1-I*.1;_.setColorAt(P,v.set(["#c91817","#ffffff","#2f5fa7","#3a3a3a","#ffc533","#c91817","#7c1412"][fn()*7|0]).lerp(new ze("#2a0505"),.42+.09*I)),p.setColorAt(P,v.set(["#f0c09a","#d99b73","#8d5a3c","#f7d3b5"][fn()*4|0]).lerp(new ze("#2a0505"),.3+.1*I)),g.setColorAt(P*2,v),g.setColorAt(P*2+1,v)}[_,p,g].forEach(I=>{I.frustumCulled=!1,f.add(I)});let T=new vi({color:"#240606"});for(let I=0;I<d;I++){let N=new fe(Ft(46,.74,1.05),T);N.position.set(0,-.68+I*.74,-7.6-I*1.05),f.add(N)}let M=t("TT ROSENAU   ★   OPEN DU HAUT-RHIN   ★   20 ET 21 MARS   ★   ");M.wrapS=es,M.repeat.set(2.27,1);let x=new fe(new Gt(44,.86),new Wt({map:M,toneMapped:!1}));x.position.set(0,.42,-6.2);let b=new fe(Ft(44.2,1,.1),new vi({color:"#111"}));b.position.set(0,.42,-6.27),f.add(x,b);let C=new ln(new Gt(1,1),new Wt({map:e,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),7),E=Array.from({length:7},()=>({t:fn()*3,q:0}));C.frustumCulled=!1,f.add(C),r.push({g:f,E:[],maj(I,N,P){for(let O=0;O<m;O++){let H=y[O],$=Math.max(0,Math.sin(I*1.5-H.x*.32+Math.floor(O/u)*.15)),V=Math.pow($,10),q=V*.38+Math.abs(Math.sin(I*5.5+H.p))*(.045+P*.3),B=H.y+q;S.rotation.set(0,0,Math.sin(I*2+H.p)*.05),S.scale.setScalar(H.s),S.position.set(H.x,B,H.z),S.updateMatrix(),_.setMatrixAt(O,S.matrix),S.position.y=B+.68*H.s,S.updateMatrix(),p.setMatrixAt(O,S.matrix);let X=Math.max(V,P*.9*(.6+.4*Math.sin(I*9+H.p)));for(let J=0;J<2;J++){let oe=J?1:-1;S.position.set(H.x+oe*(.3+.06*X),B+_n(.02,.72,X),H.z+.12),S.rotation.set(0,0,-oe*_n(.25,-.3,X)),S.scale.setScalar(H.s),S.updateMatrix(),g.setMatrixAt(O*2+J,S.matrix)}}_.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=g.instanceMatrix.needsUpdate=!0,M.offset.x=I*.035,E.forEach((O,H)=>{O.t-=N*(1+P*2.5),O.t<0&&(O.t=.5+Math.random()*2.6,O.q=1,O.p=y[Math.random()*m|0]),O.q*=Math.pow(9e-4,N),S.rotation.set(0,0,0),S.position.set(O.p?O.p.x:0,O.p?O.p.y+.9:-50,O.p?O.p.z+.5:0),S.scale.setScalar(O.q>.03?.4+O.q*2.1:0),S.updateMatrix(),C.setMatrixAt(H,S.matrix)}),C.instanceMatrix.needsUpdate=!0}})}if(!n(4))s();else{let f=l({teinte:"#1a2a8a",k:.42,clair:1.25,sol:"#8ea2e8",neige:1,vitre:["#ffd27a","#ffb84a"],allume:.9,volets:["#c91817","#2f5fa7","#1c8a4a"]},["#f3e6cf","#e8cfa2","#d9def0","#eac7ae"]),d=c(f.g,Array.from({length:40},()=>[_n(-15,14,fn()),_n(4,9,fn()),-16,.5+fn()]),["#fff","#cfdcff"],.2),u=uf(e,innerWidth<768?5:8,()=>[_n(di?-4:-9,di?4.5:9,Math.random()),_n(4.1,di?5.2:5.9,Math.random()),-13.5],di?1.25:1.7);f.g.add(u.m),r.push({...f,maj:(m,_)=>{d(m),u.maj(_,!0)}})}if(!n(5))s();else{let f=new je;i.add(f);let d=document.createElement("canvas");d.width=2048,d.height=1024;let u=d.getContext("2d");u.fillStyle="#fff8ea",u.fillRect(0,0,2048,1024),u.fillStyle="#c91817",u.textAlign="center",[512,1536].forEach(v=>{u.font='400 70px Titre,"Arial Black",Arial',u.fillText("★ ★ ★",v,330),u.font='400 92px Titre,"Arial Black",Arial',u.fillText("40+",v,760)}),u.fillStyle="rgba(120,90,40,.22)",u.fillRect(0,509,2048,5);let m=new Ai(d);m.colorSpace=Cn,m.anisotropy=8;let _=new fe(new Kt(di?3.5:3.75,64,48),new Pn({map:m,color:"#4d473d",roughness:.8,emissive:"#fff3dc",emissiveMap:m,emissiveIntensity:.72}));_.position.set(di?0:.1,di?2.5:2.35,-9),_.rotation.set(.12,-Gn/2,-.2),f.add(_);let p=new fe(new Gt(17,17),new Wt({map:e,transparent:!0,opacity:.32,depthWrite:!1,blending:Dn,color:"#ff5a3c"}));p.position.set(0,2.4,-13),f.add(p);let g=c(f,Array.from({length:40},()=>[_n(-14,10,fn()),_n(-.2,7.5,fn()),_n(-8,-11.5,fn()),.5+fn()]),["#ff5a3c","#ffd9a0","#c91817"],.7);r.push({g:f,E:[],maj:v=>{g(v*.6),_.rotation.y=-Gn/2+Math.sin(v*.25)*.35,_.position.y=(di?2.5:2.35)+Math.sin(v*.7)*.06}})}return r.forEach(f=>f.g.visible=!1),{M:r,maj(f,d,u,m,_,p){r.forEach((g,v)=>{let S=v===f,y=v===u.n;if(g.g.visible=S&&d>=0||y&&u.q<.7,!g.g.visible)return;let T=y&&!S?1-Ys(u.q/.55):1;if(g.E.length){g.g.position.y=S?-(1-Ys(d/.5))*2.2:-(1-T)*4;let M=S&&d>1.7;g.F.visible=M,g.E.forEach(x=>{if(x.visible=!M,M)return;let b=x.userData,C=S?Ys((d-b.d)/.75):T,E=S?Math.max(.001,A_(C)):Math.max(.001,C);x.scale.set(b.s*(.6+.4*Math.min(1,E)),b.s*E,b.s),x.rotation.x=S?-(1-C)*.9:0})}else g.g.position.y=S?-(1-Math.pow(Ys(d/.9),.5))*5:-(1-T)*6;g.maj&&g.maj(m,_,p,d)})}}}var Qa=class i extends fe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ze(t.color):new ze(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ai,f=new F,d=new F,u=new F,m=new Et,_=new F(0,0,-1),p=new Ut,g=new F,v=new F,S=new Ut,y=new Et,T=new dn(r,a,{samples:c,type:Sn}),M=new In({name:l.name!==void 0?l.name:"unspecified",uniforms:ic.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(x,b,C){let E=this.getReflectionCamera(C);if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(C.matrixWorld),m.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),g.subVectors(d,u),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(d),m.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(u),v.subVectors(d,_),v.reflect(f).negate(),v.add(d),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(f),E.lookAt(v),E.far=C.far,E.updateMatrixWorld(),E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-C.far,S.w=1):(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-1,S.w=(1+N.elements[10])/N.elements[14]),p.multiplyScalar(2/p.dot(S)),N.elements[2]=p.x,N.elements[6]=p.y,E.isOrthographicCamera?(N.elements[10]=p.z-o,N.elements[14]=p.w-1):(N.elements[10]=p.z+1-o,N.elements[14]=p.w),n.visible=!1;let P=x.getRenderTarget(),O=x.xr.enabled,H=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=O,x.shadowMap.autoUpdate=H,x.setRenderTarget(P);let $=C.viewport;$!==void 0&&x.state.viewport($),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};Qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ff(i,e,t){let n={type:Sn,depthBuffer:!0},s={type:Sn,depthBuffer:!1},r=new dn(4,4,n),a=new dn(4,4,s),o=new dn(4,4,s),l=new dn(4,4,s),c=new dn(4,4,s),h=new Bi,f=new Pr(-1,1,1,-1,0,1),d=new fe(new Gt(2,2));d.frustumCulled=!1,h.add(d);let u="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",m=(P,O,H={})=>new In({uniforms:P,vertexShader:u,fragmentShader:"varying vec2 v;"+O,depthTest:!1,depthWrite:!1,blending:is,...H}),_=m({t:{value:null},d:{value:new ue}},"uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,v)*.1474;float w[6];w[0]=.1370;w[1]=.1101;w[2]=.0764;w[3]=.0458;w[4]=.0237;w[5]=.0106;for(int i=0;i<6;i++){vec2 o=d*float(i+1);s+=(texture2D(t,v+o)+texture2D(t,v-o))*w[i];}gl_FragColor=s/.9546;}"),p=m({t:{value:null}},"uniform sampler2D t;void main(){vec4 c=texture2D(t,v);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*smoothstep(.72,1.25,l),0.);}"),g=m({t:{value:null},h:{value:null},k:{value:.8}},`uniform sampler2D t,h;uniform float k;void main(){vec4 c=texture2D(t,v);vec3 b=texture2D(h,v).rgb*k;float a=clamp(c.a,0.,1.);vec3 r=c.rgb/max(a,.001);gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a+b*.55,a);}`,{blending:Da,blendSrc:ml,blendDst:Hs,transparent:!0}),v=(P,O)=>{d.material=P,i.setRenderTarget(O),i.render(h,f)},S=4,y=4,T=new Qa(new Gt(7,8.5),{textureWidth:448,textureHeight:224,clipBias:.002,multisample:0,shader:{name:"reflet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 p;void main(){u=textureMatrix*vec4(position,1.);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 u;varying vec3 p;void main(){vec2 q=u.xy/u.w;vec4 c=vec4(0.);for(int i=-4;i<=4;i++)c+=texture2D(tDiffuse,q+vec2(mod(float(i),2.)*.0036-.0018,float(i)*.0044));c/=9.;gl_FragColor=vec4(c.rgb/max(c.a,.001),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=c.a*.3;}`}});T.material.transparent=!0,T.material.depthWrite=!1,T.rotation.x=-Math.PI/2,T.position.set(0,.006,-1.25),T.renderOrder=1,e.add(T);let M=T.onBeforeRender,x=0,b=null,C=!0;T.onBeforeRender=(...P)=>{C&&M.apply(T,P)};let E=new In({vertexShader:"attribute vec3 g;varying vec3 u;void main(){u=g;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec3 u;void main(){gl_FragColor=vec4(0.,0.,0.,u.z<0.?1.-smoothstep(0.,1.,u.x):clamp(length(u.xy-vec2(u.z))-u.z+.5,0.,1.));}",depthTest:!1,depthWrite:!1,transparent:!0,blending:Da,blendSrc:Na,blendDst:Hs,blendSrcAlpha:Na,blendDstAlpha:Hs}),I=new Bi,N=new fe(new Bt,E);return N.frustumCulled=!1,I.add(N),{A:r,mir:T,async prets(){let P=[];for(let[O,H]of[[_,a],[p,l],[g,null]])d.material=O,i.setRenderTarget(H),P.push(i.compileAsync(h,f));P.push(i.compileAsync(I,f)),i.setRenderTarget(null),T.visible&&P.push(i.compileAsync(T,t,e)),await Promise.all(P)},async amorce(P){e.updateMatrixWorld();let O=T.visible,H=[],$=e.children.filter(q=>!q.isLight&&q!==T);e.traverse(q=>{q.isLight||q===e||q===T||(H.push([q,q.visible,q.frustumCulled]),q.visible=!0,q.frustumCulled=!1)}),$.forEach(q=>q.visible=!1),T.visible=!1;let V=T.getRenderTarget();for(let q of $){let B=0;q.traverse(X=>{(X.isMesh||X.isSprite)&&(B|=X.layers.mask)}),B&&(q.visible=!0,B&2?(i.shadowMap.autoUpdate=!1,t.layers.set(1),i.setRenderTarget(r),i.render(e,t)):(i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),i.render(e,t),O&&(i.shadowMap.autoUpdate=!1,t.layers.set(0),i.setRenderTarget(V),i.render(e,t))),q.visible=!1,await P())}H.forEach(([q,B,X])=>{q.visible=B,q.frustumCulled=X});for(let[q,B]of[[_,a],[p,l],[g,null]])q.uniforms.t.value=r.texture,v(q,B);i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),T.visible=O,O&&(i.render(e,t),await P())},reflet:!0,coins:null,x0:0,x1:0,taille(P,O,H,$,V=0){this.W=P,this.H=O,this.DB=V,this.pr=H;let q=H*($?.5:.46);this.nb=O*q,b=null,S=Math.max(4,P*q|0),y=Math.max(4,(O+V)*q|0),r.setSize(S,y),a.setSize(S,y),o.setSize(S,y),l.setSize(S>>2,y>>2),c.setSize(S>>2,y>>2),T.visible=!$&&this.reflet,this.x0=$||P<1e3?0:.2*P,this.x1=.36*P,this.forme()},forme(){let P=[],O=[],H=[],$=this.H+this.DB,V=(q,B,X,J,oe)=>{let K=P.length/3;[[0,0],[1,0],[0,1],[1,1]].forEach(U=>{P.push((q+U[0]*X)/this.W*2-1,(B+U[1]*J)/$*2-1,0),O.push(...oe(...U))}),H.push(K,K+1,K+2,K+2,K+1,K+3)};this.x0&&V(this.x0,0,this.x1-this.x0,$,(q,B)=>[q,B,-1]),(this.coins||[]).forEach((q,B)=>{if(!q)return;let X=B===0||B===3,J=B<2,oe=q*this.pr;V(X?0:this.W-q,J?this.H-q:0,q,q,(K,U)=>[(X?K:1-K)*oe,(J?1-U:U)*oe,oe])}),this.gomme=P.length>0,N.geometry.dispose(),N.geometry=new Bt,this.gomme&&(N.geometry.setAttribute("position",new ct(P,3)),N.geometry.setAttribute("g",new ct(O,3)),N.geometry.setIndex(H))},rendre(P,O,H,$){e.updateMatrixWorld();let V=T.visible,q=$||!b,B=(++x&1)===1,X=this.x0,J=X/this.W;i.setScissorTest(!1),i.autoClear=!0,C=q||!B,T.visible=!1,i.shadowMap.autoUpdate=!1,t.layers.set(1);for(let U of[r,a,o])U.scissor.set(J*S|0,0,S,y),U.scissorTest=J>0;i.setRenderTarget(r),i.render(e,t),b=r.texture;let oe=Math.max(.3,P*this.nb/430);if(oe&&(_.uniforms.t.value=b,_.uniforms.d.value.set(oe/S,0),v(_,a),_.uniforms.t.value=a.texture,_.uniforms.d.value.set(0,oe/y),v(_,o),b=o.texture),q||B){p.uniforms.t.value=r.texture,v(p,l);for(let U=0;U<2;U++)_.uniforms.t.value=l.texture,_.uniforms.d.value.set((1+U*1.3)/(S>>2),0),v(_,c),_.uniforms.t.value=c.texture,_.uniforms.d.value.set(0,(1+U*1.3)/(y>>2)),v(_,l)}g.uniforms.t.value=b,g.uniforms.h.value=l.texture,g.uniforms.k.value=O,i.setRenderTarget(null),i.clear(),i.autoClear=!1;let K=Math.floor(this.H*this.pr)/this.pr;i.setScissor(X,0,this.W-X,K),i.setScissorTest(!0),v(g,null),i.setScissor(X,0,this.W-X,H?K:this.H+this.DB),i.clearDepth(),T.visible=V,i.shadowMap.autoUpdate=q||B,t.layers.set(0),t.layers.enable(3),i.render(e,t),this.gomme&&(i.setScissorTest(!1),i.shadowMap.autoUpdate=!1,i.render(I,f)),i.setScissorTest(!1),i.autoClear=!0,i.shadowMap.autoUpdate=!0}}}var pf={0:{x:[0,.71],e:[[[.71,.655],[.71,.345],[.7097,.336],[.7082,.3116],[.7059,.2937],[.7013,.2696],[.6968,.2522],[.6891,.2289],[.6825,.2123],[.672,.19],[.6635,.1746],[.6502,.1536],[.64,.1395],[.6241,.1202],[.6124,.1076],[.5942,.0903],[.5812,.0792],[.561,.0642],[.5468,.0549],[.5249,.0422],[.5099,.0347],[.4865,.0247],[.4709,.0191],[.4464,.0118],[.4304,.008],[.4051,.0036],[.3888,.0017],[.3632,2e-4],[.3468,2e-4],[.3212,.0017],[.3049,.0036],[.2796,.008],[.2636,.0118],[.2391,.0191],[.2235,.0247],[.2001,.0347],[.1851,.0422],[.1632,.0549],[.149,.0642],[.1288,.0792],[.1158,.0903],[.0976,.1076],[.0859,.1202],[.07,.1395],[.0598,.1536],[.0465,.1746],[.038,.19],[.0275,.2123],[.0209,.2289],[.0132,.2522],[.0087,.2696],[.0041,.2937],[.0018,.3116],[3e-4,.336],[0,.345],[0,.655],[3e-4,.664],[.0018,.6884],[.0041,.7063],[.0087,.7304],[.0132,.7478],[.0209,.7711],[.0275,.7877],[.038,.81],[.0465,.8254],[.0598,.8464],[.07,.8605],[.0859,.8798],[.0976,.8924],[.1158,.9097],[.1288,.9208],[.149,.9358],[.1632,.9451],[.1851,.9578],[.2001,.9653],[.2235,.9753],[.2391,.9809],[.2636,.9882],[.2796,.992],[.3049,.9964],[.3212,.9983],[.3468,.9998],[.3632,.9998],[.3888,.9983],[.4051,.9964],[.4304,.992],[.4464,.9882],[.4709,.9809],[.4865,.9753],[.5099,.9653],[.5249,.9578],[.5468,.9451],[.561,.9358],[.5812,.9208],[.5942,.9097],[.6124,.8924],[.6241,.8798],[.64,.8605],[.6502,.8464],[.6635,.8254],[.672,.81],[.6825,.7877],[.6891,.7711],[.6968,.7478],[.7013,.7304],[.7059,.7063],[.7082,.6884],[.7097,.664]],[[.425,.6505],[.4243,.6614],[.4231,.6677],[.421,.674],[.4181,.6802],[.4142,.6863],[.4095,.6921],[.4038,.6975],[.3972,.7024],[.3899,.7066],[.3818,.7101],[.3732,.7127],[.3642,.7142],[.355,.7148],[.3458,.7142],[.3368,.7127],[.3282,.7101],[.3201,.7066],[.3128,.7024],[.3062,.6975],[.3005,.6921],[.2958,.6863],[.2919,.6802],[.289,.674],[.2869,.6677],[.2857,.6614],[.285,.6505],[.285,.3495],[.2857,.3386],[.2869,.3323],[.289,.326],[.2919,.3198],[.2958,.3137],[.3005,.3079],[.3062,.3025],[.3128,.2976],[.3201,.2934],[.3282,.2899],[.3368,.2873],[.3458,.2858],[.355,.2852],[.3642,.2858],[.3732,.2873],[.3818,.2899],[.3899,.2934],[.3972,.2976],[.4038,.3025],[.4095,.3079],[.4142,.3137],[.4181,.3198],[.421,.326],[.4231,.3323],[.4243,.3386],[.425,.3495]]],i:[[[.6725,.655],[.6725,.345],[.6723,.3383],[.6707,.3139],[.6691,.3008],[.6644,.2767],[.6611,.2639],[.6535,.2406],[.6486,.2284],[.6381,.2061],[.6318,.1946],[.6185,.1737],[.611,.1633],[.5952,.144],[.5865,.1347],[.5683,.1174],[.5587,.1093],[.5385,.0942],[.5281,.0874],[.5062,.0747],[.4951,.0692],[.4717,.0592],[.4602,.055],[.4357,.0477],[.4239,.0449],[.3987,.0405],[.3867,.0392],[.361,.0377],[.349,.0377],[.3233,.0392],[.3113,.0405],[.2861,.0449],[.2743,.0477],[.2498,.055],[.2383,.0592],[.2149,.0692],[.2038,.0747],[.1819,.0874],[.1715,.0942],[.1513,.1093],[.1417,.1174],[.1235,.1347],[.1148,.144],[.099,.1633],[.0915,.1737],[.0782,.1946],[.0719,.2061],[.0614,.2284],[.0565,.2406],[.0489,.2639],[.0456,.2767],[.0409,.3008],[.0393,.3139],[.0377,.3383],[.0375,.345],[.0375,.655],[.0377,.6617],[.0393,.6861],[.0409,.6992],[.0456,.7233],[.0489,.7361],[.0565,.7594],[.0614,.7716],[.0719,.7939],[.0782,.8054],[.0915,.8263],[.099,.8367],[.1148,.856],[.1235,.8653],[.1417,.8826],[.1513,.8907],[.1715,.9058],[.1819,.9126],[.2038,.9253],[.2149,.9308],[.2383,.9408],[.2498,.945],[.2743,.9523],[.2861,.9551],[.3113,.9595],[.3233,.9608],[.349,.9623],[.361,.9623],[.3867,.9608],[.3987,.9595],[.4239,.9551],[.4357,.9523],[.4602,.945],[.4717,.9408],[.4951,.9308],[.5062,.9253],[.5281,.9126],[.5385,.9058],[.5587,.8907],[.5683,.8826],[.5865,.8653],[.5952,.856],[.611,.8367],[.6185,.8263],[.6318,.8054],[.6381,.7939],[.6486,.7716],[.6535,.7594],[.6611,.7361],[.6644,.7233],[.6691,.6992],[.6707,.6861],[.6723,.6617]],[[.4625,.6517],[.4616,.6661],[.4595,.6771],[.4559,.6879],[.451,.6984],[.4447,.7083],[.437,.7177],[.428,.7262],[.4179,.7338],[.4067,.7402],[.3946,.7454],[.3818,.7492],[.3685,.7515],[.355,.7523],[.3415,.7515],[.3282,.7492],[.3154,.7454],[.3033,.7402],[.2921,.7338],[.282,.7262],[.273,.7177],[.2653,.7083],[.259,.6984],[.2541,.6879],[.2505,.6771],[.2484,.6661],[.2475,.6517],[.2475,.3483],[.2484,.3339],[.2505,.3229],[.2541,.3121],[.259,.3016],[.2653,.2917],[.273,.2823],[.282,.2738],[.2921,.2662],[.3033,.2598],[.3154,.2546],[.3282,.2508],[.3415,.2485],[.355,.2477],[.3685,.2485],[.3818,.2508],[.3946,.2546],[.4067,.2598],[.4179,.2662],[.428,.2738],[.437,.2823],[.4447,.2917],[.451,.3016],[.4559,.3121],[.4595,.3229],[.4616,.3339],[.4625,.3483]]],b:[[.5675,.655],[.544,.7473],[.4804,.8182],[.3921,.854],[.2969,.8495],[.2125,.8051],[.1568,.7278],[.1425,.6335],[.1425,.5373],[.1425,.4412],[.1425,.345],[.166,.2527],[.2296,.1818],[.3179,.146],[.4131,.1505],[.4975,.1949],[.5532,.2722],[.5675,.3665],[.5675,.4627],[.5675,.5588]]},2:{x:[.0045,.7225],e:[[[.017,.7615],[.0233,.7791],[.0338,.8036],[.0424,.8202],[.056,.8431],[.0666,.8585],[.0832,.8794],[.0958,.8933],[.1149,.9118],[.1292,.9239],[.1506,.9398],[.1663,.9499],[.1896,.9628],[.2065,.9708],[.2313,.9805],[.2492,.9862],[.275,.9926],[.2935,.9959],[.3199,.9989],[.3386,.9998],[.3652,.9992],[.3839,.9976],[.4102,.9936],[.4285,.9895],[.4541,.9821],[.4717,.9757],[.4961,.965],[.5127,.9563],[.5354,.9425],[.5508,.9317],[.5715,.915],[.5853,.9023],[.6036,.883],[.6156,.8687],[.6313,.8471],[.6413,.8313],[.6541,.8079],[.6619,.7909],[.6714,.7661],[.677,.7482],[.6832,.7223],[.6863,.7038],[.6891,.6773],[.6898,.6586],[.689,.632],[.6873,.6133],[.6831,.587],[.6789,.5688],[.6712,.5433],[.6647,.5257],[.6537,.5014],[.6367,.473],[.5829,.4031],[.5772,.3962],[.4843,.29],[.58,.29],[.6023,.2882],[.624,.283],[.6447,.2745],[.6638,.2628],[.6808,.2483],[.6953,.2313],[.707,.2122],[.7155,.1915],[.7207,.1698],[.7225,.1475],[.7207,.1252],[.7155,.1035],[.707,.0828],[.6953,.0637],[.6808,.0467],[.6638,.0322],[.6447,.0205],[.624,.012],[.6023,.0068],[.58,.005],[.1475,.005],[.1252,.0068],[.1035,.012],[.0828,.0205],[.0637,.0322],[.0467,.0467],[.0322,.0637],[.0205,.0828],[.012,.1035],[.0068,.1252],[.005,.1475],[.0068,.1698],[.012,.1915],[.0205,.2122],[.0322,.2313],[.0467,.2483],[.2259,.4274],[.3598,.5805],[.4007,.6336],[.4009,.6341],[.4032,.6417],[.4044,.6494],[.4046,.6572],[.4038,.665],[.402,.6727],[.3992,.68],[.3955,.6869],[.3908,.6932],[.3854,.6989],[.3793,.7039],[.3726,.7079],[.3654,.7111],[.3579,.7133],[.3501,.7145],[.3423,.7146],[.3345,.7138],[.3269,.7119],[.3196,.709],[.3127,.7052],[.3064,.7005],[.3007,.6951],[.2959,.6889],[.2919,.6822],[.2887,.675],[.2841,.6584],[.2763,.6374],[.2654,.6179],[.2515,.6003],[.2351,.5852],[.2165,.5727],[.1962,.5634],[.1747,.5573],[.1525,.5547],[.1301,.5556],[.1082,.56],[.0872,.5677],[.0677,.5786],[.0502,.5925],[.035,.6089],[.0226,.6275],[.0132,.6478],[.0072,.6693],[.0045,.6916],[.0054,.7139],[.0098,.7358]]],i:[[[.0531,.7513],[.0577,.7643],[.0683,.7887],[.0745,.801],[.0882,.8239],[.096,.8352],[.1126,.8561],[.1218,.8663],[.141,.8849],[.1515,.8938],[.1729,.9096],[.1845,.9171],[.2078,.93],[.2203,.9359],[.245,.9456],[.2582,.9498],[.284,.9562],[.2976,.9587],[.3241,.9616],[.3379,.9623],[.3645,.9617],[.3782,.9605],[.4046,.9565],[.418,.9535],[.4436,.9461],[.4566,.9414],[.4809,.9307],[.4932,.9243],[.5159,.9104],[.5272,.9025],[.548,.8858],[.5581,.8765],[.5765,.8572],[.5853,.8466],[.601,.8251],[.6084,.8134],[.6211,.79],[.6269,.7775],[.6364,.7526],[.6405,.7394],[.6467,.7135],[.649,.6999],[.6518,.6734],[.6523,.6597],[.6516,.633],[.6503,.6193],[.646,.593],[.6429,.5796],[.6353,.5541],[.6305,.5411],[.6195,.5168],[.607,.4959],[.5532,.426],[.549,.4209],[.409,.2609],[.4042,.2558],[.401,.2525],[.58,.2525],[.5964,.2512],[.6124,.2474],[.6277,.2411],[.6417,.2324],[.6542,.2217],[.6649,.2092],[.6736,.1952],[.6799,.1799],[.6837,.1639],[.685,.1475],[.6837,.1311],[.6799,.1151],[.6736,.0998],[.6649,.0858],[.6542,.0733],[.6417,.0626],[.6277,.0539],[.6124,.0476],[.5964,.0438],[.58,.0425],[.1475,.0425],[.1311,.0438],[.1151,.0476],[.0998,.0539],[.0858,.0626],[.0733,.0733],[.0626,.0858],[.0539,.0998],[.0476,.1151],[.0438,.1311],[.0425,.1475],[.0438,.1639],[.0476,.1799],[.0539,.1952],[.0626,.2092],[.0733,.2217],[.2533,.4018],[.3888,.5566],[.4331,.6142],[.4361,.621],[.4398,.6332],[.4418,.6459],[.4422,.6587],[.4409,.6714],[.4379,.6838],[.4333,.6958],[.4272,.707],[.4197,.7173],[.4109,.7266],[.4009,.7346],[.39,.7413],[.3783,.7464],[.366,.75],[.3533,.7519],[.3406,.7522],[.3279,.7507],[.3154,.7477],[.3035,.743],[.2924,.7368],[.2821,.7292],[.2729,.7203],[.2649,.7103],[.2584,.6993],[.2533,.6875],[.248,.6686],[.2423,.6531],[.2342,.6387],[.224,.6258],[.2119,.6146],[.1982,.6055],[.1832,.5986],[.1674,.5941],[.151,.5922],[.1345,.5928],[.1184,.5961],[.1029,.6018],[.0886,.6098],[.0756,.62],[.0644,.6321],[.0553,.6458],[.0484,.6608],[.0439,.6767],[.042,.693],[.0427,.7095],[.0459,.7256]]],b:[[.1469,.6971],[.1941,.7899],[.2811,.847],[.3849,.8533],[.4782,.8072],[.5361,.7209],[.5436,.6172],[.4967,.5248],[.4296,.4438],[.3603,.3646],[.2881,.2881],[.2137,.2137],[.1591,.1475],[.2643,.1475],[.3695,.1475],[.4748,.1475],[.58,.1475]]},7:{x:[0,.7175],e:[[[.354,.715],[.1425,.715],[.1202,.7168],[.0985,.722],[.0778,.7305],[.0587,.7422],[.0417,.7567],[.0272,.7737],[.0155,.7928],[.007,.8135],[.0018,.8352],[0,.8575],[.0018,.8798],[.007,.9015],[.0155,.9222],[.0272,.9413],[.0417,.9583],[.0587,.9728],[.0778,.9845],[.0985,.993],[.1202,.9982],[.1425,1],[.575,1],[.597,.9983],[.6184,.9932],[.6388,.9849],[.6577,.9735],[.6746,.9594],[.6891,.9428],[.7009,.9242],[.7097,.904],[.7153,.8827],[.7175,.8607],[.7163,.8387],[.7117,.8172],[.7038,.7966],[.6405,.6625],[.5539,.4509],[.494,.2666],[.4707,.1202],[.4655,.0984],[.4569,.0778],[.4453,.0587],[.4307,.0417],[.4137,.0272],[.3947,.0155],[.374,.007],[.3522,.0017],[.33,0],[.3077,.0018],[.2859,.007],[.2653,.0156],[.2462,.0272],[.2292,.0418],[.2147,.0588],[.203,.0778],[.1945,.0985],[.1892,.1203],[.1875,.1425],[.1893,.1648],[.2143,.3223],[.2195,.344],[.2845,.544],[.2881,.554]]],i:[[[.4098,.7525],[.1425,.7525],[.1261,.7538],[.1101,.7576],[.0948,.7639],[.0808,.7726],[.0683,.7833],[.0576,.7958],[.0489,.8098],[.0426,.8251],[.0388,.8411],[.0375,.8575],[.0388,.8739],[.0426,.8899],[.0489,.9052],[.0576,.9192],[.0683,.9317],[.0808,.9424],[.0948,.9511],[.1101,.9574],[.1261,.9612],[.1425,.9625],[.575,.9625],[.5912,.9612],[.607,.9575],[.622,.9514],[.6359,.943],[.6484,.9326],[.6591,.9204],[.6678,.9067],[.6743,.8918],[.6783,.8761],[.68,.8599],[.6791,.8437],[.6757,.8278],[.6699,.8126],[.6061,.6777],[.5187,.4638],[.4574,.2754],[.4337,.126],[.4298,.11],[.4235,.0948],[.4149,.0808],[.4042,.0682],[.3917,.0575],[.3776,.0489],[.3624,.0426],[.3464,.0388],[.33,.0375],[.3135,.0388],[.2975,.0427],[.2823,.049],[.2683,.0576],[.2557,.0683],[.245,.0808],[.2364,.0949],[.2301,.1101],[.2263,.1261],[.225,.1425],[.2263,.159],[.2513,.3165],[.2551,.3325],[.3201,.5325],[.3228,.5398]]],b:[[.1425,.8575],[.2509,.8575],[.3592,.8575],[.4676,.8575],[.5746,.8566],[.5283,.7586],[.4852,.6593],[.4441,.559],[.4062,.4575],[.3727,.3545],[.347,.2495],[.33,.1425]]}};var mf="data:image/webp;base64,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";var uc=class extends Bi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yn;e.deleteAttribute("uv");let t=new Pn({side:Ln}),n=new Pn,s=new Ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ln(e,n,6),o=new Ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new fe(e,zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new fe(e,zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new fe(e,zr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new fe(e,zr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new fe(e,zr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new fe(e,zr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zr(i){return new vi({color:0,emissive:16777215,emissiveIntensity:i})}var Ve=(i,e,t)=>new F(i,e,t),Ye=Math.PI,Rt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),en=(i,e,t)=>i+(e-i)*t,Wi=i=>1-Math.pow(1-i,3);var Kh=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),D_=i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375,Ke=(i,e=.5,{sheen:t=0,...n}={})=>new hi({color:i,roughness:e,...n,sheen:n.sheenColor?t:0}),Qh={},N_=(i,e)=>{let t=i+"|"+e;if(Qh[t])return Qh[t];let n=new hi({vertexColors:!0,roughness:1,metalness:1,side:e});return i&&(n.clearcoat=1),n.onBeforeCompile=s=>{s.vertexShader=`attribute vec4 pbr;varying vec4 vP;
`+s.vertexShader.replace("void main() {","void main() {vP=pbr;"),s.fragmentShader=`varying vec4 vP;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vP.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vP.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(i?"material.clearcoat=vP.z;material.clearcoatRoughness=min(max(vP.w,.0525)+geometryRoughness,1.);":""))},n.customProgramCacheKey=()=>"uni"+t,Qh[t]=n},U_=i=>(i.isMeshPhysicalMaterial||i.isMeshStandardMaterial)&&!i.map&&!i.bumpMap&&!i.transparent&&!(i.sheen>0)&&!(i.emissive.getHex()&&i.emissiveIntensity)&&i.envMapIntensity===1,F_=[];function Xt(i,e){e=(e||i.children).filter(n=>n.isMesh&&!n.isInstancedMesh&&!Array.isArray(n.material));let t=new Map;return e.forEach(n=>{let s=n.material,r=U_(s)?"u"+s.side:s;t.has(r)?t.get(r).push(n):t.set(r,[n])}),t.forEach((n,s)=>{if(n.length<2)return;let r=typeof s=="string",a=r&&n.some(h=>h.material.clearcoat>0),o=!r&&(n[0].material.map||n[0].material.bumpMap),l=n.map(h=>{h.updateMatrix();let f=h.matrix.clone();for(let _=h.parent;_&&_!==i;_=_.parent)_.updateMatrix(),f.premultiply(_.matrix);let d=h.geometry,u=new Bt,m=d.attributes.position.count;if(u.setAttribute("position",d.attributes.position.clone()),u.setAttribute("normal",d.attributes.normal.clone()),o&&u.setAttribute("uv",d.attributes.uv.clone()),u.setIndex(d.index?[...d.index.array]:[...Array(m).keys()]),u.applyMatrix4(f),r){let _=h.material,p=new Float32Array(m*3),g=new Float32Array(m*4);for(let v=0;v<m;v++)p[v*3]=_.color.r,p[v*3+1]=_.color.g,p[v*3+2]=_.color.b,g[v*4]=_.roughness,g[v*4+1]=_.metalness,g[v*4+2]=_.clearcoat||0,g[v*4+3]=_.clearcoatRoughness||0;u.setAttribute("color",new un(p,3)),u.setAttribute("pbr",new un(g,4))}return F_.push([h,h.matrix.clone(),i,h.material,JSON.stringify([h.material.color,h.material.roughness,h.material.emissiveIntensity])]),u}),c=new fe(Za(l),r?N_(a,n[0].material.side):s);c.castShadow=n.some(h=>h.castShadow),c.receiveShadow=n.some(h=>h.receiveShadow),c.layers.mask=n[0].layers.mask,n.forEach(h=>{h.parent.remove(h),h.geometry.dispose()}),i.add(c)}),i}var dc=(...i)=>i.forEach(e=>e.traverse(t=>{t.castShadow=!1,t.layers.set(3)})),Xi=()=>Ke("#ffc23d",.2,{metalness:1,envMapIntensity:3.2,emissive:"#7a4300",emissiveIntensity:.4}),O_=()=>Ke("#ffffff",.42,{sheen:.4}),Zs=["#c91817","#ffc533","#2e9e5b","#2f6fd0","#ff7900","#ffffff"],jh=["400","Titre"],Cs=i=>jh[0]+" "+i+"px "+jh[1]+',"Arial Black",Arial',ls=[{table:"#0a4f2a",rim:"#8dffb8",key:"#fff4e0",part:"neige",beam:0},{table:"#6d0a0a",rim:"#ffb199",key:"#fff0dc",part:"neige",beam:.05},{table:"#1450a8",rim:"#ffa23d",key:"#ffffff",part:"conf",beam:.16},{table:"#121212",rim:"#ff3a2e",key:"#fff1cf",part:"or",beam:.24},{table:"#10246b",rim:"#ffcf5a",key:"#fff1d6",part:"or",beam:.1},{table:"#a81210",rim:"#ff6a55",key:"#fff4e6",part:"or",beam:.16}];function fc(i,e,t,n){let s=[new ue(0,-e/2)];for(let a=0;a<=6;a++){let o=-Ye/2+a/6*Ye/2;s.push(new ue(i-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*Ye/2;s.push(new ue(i-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}s.push(new ue(0,e/2));let r=new Gs(s,72);return r.rotateX(Ye/2),ut(new fe(r,n))}function ut(i){return i.castShadow=!0,i.receiveShadow=!0,i}function an(i,e,t=0,n=0,s=0,r=1,a=1,o=1){let l=ut(new fe(new Kt(i,...i<.13?[14,10]:i<.3?[24,16]:[32,22]),e));return l.position.set(t,n,s),l.scale.set(r,a,o),l}function Hr(i,e,t,n=40){let s=new Bs(i),r=s.computeFrenetFrames(n),a=[],o=[],l=[],c=24;for(let f=0;f<=n;f++){let d=s.getPointAt(f/n),u=e(f/n);for(let m=0;m<=c;m++){let _=m/c*2*Ye,p=r.normals[f].clone().multiplyScalar(Math.cos(_)).addScaledVector(r.binormals[f],Math.sin(_));a.push(d.x+p.x*u,d.y+p.y*u,d.z+p.z*u),o.push(p.x,p.y,p.z)}}for(let f=0;f<n;f++)for(let d=0;d<c;d++){let u=f*(c+1)+d,m=u+c+1;l.push(u,u+1,m,m,u+1,m+1)}let h=new Bt;return h.setAttribute("position",new ct(a,3)),h.setAttribute("normal",new ct(o,3)),h.setIndex(l),t.side=jt,ut(new fe(h,t))}var B_=()=>new hi({color:"#ffffff",roughness:.95,sheen:1,sheenRoughness:.6,sheenColor:new ze("#ffffff"),emissive:"#8a94a8",emissiveIntensity:.16});function z_(i,e,t){let n=typeof t=="function"?t:()=>t,s=ut(new ln(new Kt(1,8,5),B_(),i)),r=new Ht,a=o=>{let l=Math.sin(o*127.1)*43758.5;return l-Math.floor(l)};for(let o=0;o<i;o++){r.position.copy(e(o,a));let l=n(o)*(.72+a(o+.7)*.6);r.scale.set(l,l*(.8+a(o+.3)*.5),l),r.rotation.set(a(o)*6,a(o+.5)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s}function G_(i,e,t,n,s,r,a=0,o=Ye){let l=new fe(new Mn(i,e,10,28,o),t);return l.position.set(n,s,r),l.rotation.z=a,l}function k_(){let i=new je,e=Ke("#d81e1c",.8,{sheen:1,sheenColor:new ze("#ff8a80")});return i.add(Hr([Ve(0,-.02,0),Ve(.02,.45,0),Ve(.22,.86,0),Ve(.66,.93,.04),Ve(1.02,.62,.08)],t=>en(.72,.09,Math.pow(t,.8)),e)),i.children[0].scale.z=.68,i.add(z_(550,(t,n)=>{if(t<420){let o=t*2.39996,l=n(t)*2*Ye,c=.12*Math.sqrt(.35+.65*n(t+.9)),h=1+Math.cos(l)*c/.7;return Ve(Math.cos(o)*.74*h,.02+Math.sin(l)*c*1.15,Math.sin(o)*.56*h)}t-=420;let s=1-2*(t+.5)/130,r=t*2.39996,a=Math.sqrt(1-s*s);return Ve(1.06+Math.cos(r)*a*.165,.55+s*.165,.08+Math.sin(r)*a*.165)},t=>t<420?.062:.055)),i}function V_(){let i=new je,e=Xi();[["#c91817",[-.42,.1,0],[-.95,.72,0],[-1.42,.62,.05],[-1.6,.18,.1]],["#ffc533",[0,.12,0],[.02,.82,.02],[.2,1.35,.05],[.62,1.45,.1]],["#2f6fd0",[.42,.1,0],[.95,.72,0],[1.42,.62,.05],[1.6,.18,.1]]].forEach(n=>{let s=n.slice(1).map(a=>Ve(...a));i.add(Hr([Ve(s[0].x*.5,-.05,0),...s],a=>en(.5,.07,Math.pow(a,.75)),Ke(n[0],.55,{sheen:1}))),i.children[i.children.length-1].scale.z=.85;let r=s[s.length-1];i.add(an(.14,e,r.x,r.y-.06,r.z))});for(let n=0;n<14;n++){let s=n/14*2*Ye;i.add(an(.11,e,Math.cos(s)*.8,0,Math.sin(s)*.5))}return Xt(i)}function pc(i,e,t,n,s){let r=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[f,d]=i(h/e,c/t);r.push(f,d,s),o.push(h/e,c/t)}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let f=c*(e+1)+h,d=f+e+1;a.push(f,d,f+1,d,d+1,f+1)}let l=new Bt;return l.setAttribute("position",new ct(r,3)),l.setAttribute("uv",new ct(o,2)),l.setIndex(a),l.computeVertexNormals(),n.side=jt,new fe(l,n)}function cs(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ai(s);return r.anisotropy=8,n&&(r.wrapS=r.wrapT=es,r.repeat.set(...n)),r}var Wr=i=>(i.colorSpace=Cn,i),H_="M275.3 513.2Q268.7 513.2 266.0 511.2Q263.2 509.2 262.6 506.1Q262.0 502.9 262.0 499.7L262.0 424.0Q262.0 420.8 262.6 417.7Q263.2 414.6 266.0 412.7Q268.7 410.7 275.5 410.7L304.7 410.7Q310.2 410.7 316.7 413.0Q323.1 415.2 328.9 419.9Q334.7 424.6 338.4 431.6Q342.1 438.7 342.1 448.4Q342.1 457.9 338.4 464.9Q334.7 472.0 328.9 476.6Q323.1 481.2 316.7 483.5Q310.2 485.8 304.5 485.8L288.8 485.8L288.8 499.8Q288.8 503.1 288.2 506.1Q287.7 509.2 284.9 511.2Q282.1 513.2 275.3 513.2ZM288.8 458.9 304.7 458.9Q306.6 458.9 309.1 458.0Q311.6 457.0 313.5 454.7Q315.4 452.3 315.4 448.2Q315.4 445.1 313.9 442.7Q312.4 440.3 310.0 438.9Q307.6 437.5 304.5 437.5L288.8 437.5Z|M365.4 513.3Q358.8 513.3 356.0 511.3Q353.2 509.4 352.7 506.3Q352.2 503.2 352.2 500.0L352.2 452.2Q352.2 448.9 352.8 445.9Q353.4 442.9 356.2 441.0Q358.9 439.0 365.5 439.0Q372.1 439.0 374.9 441.0Q377.6 442.9 378.2 446.0Q378.7 449.1 378.7 452.5L378.7 500.1Q378.7 503.3 378.2 506.4Q377.6 509.5 374.9 511.4Q372.1 513.3 365.4 513.3ZM365.4 431.8Q358.8 431.8 356.0 429.8Q353.2 427.8 352.7 424.8Q352.2 421.7 352.2 418.4Q352.2 415.1 352.8 412.1Q353.4 409.1 356.2 407.2Q358.9 405.3 365.5 405.3Q372.1 405.3 374.9 407.2Q377.6 409.2 378.2 412.3Q378.7 415.4 378.7 418.6Q378.7 421.8 378.2 424.9Q377.6 428.0 374.9 429.9Q372.1 431.8 365.4 431.8Z|M404.4 513.2Q397.8 513.2 395.0 511.2Q392.3 509.2 391.7 506.1Q391.2 503.1 391.2 499.8L391.2 451.6Q391.2 448.4 391.8 445.4Q392.4 442.5 395.2 440.7Q398.0 438.8 404.6 438.8Q410.6 438.8 413.3 440.4Q416.0 441.9 416.7 444.1Q417.5 446.3 417.4 448.1Q417.3 450.0 417.6 450.4L416.4 451.3Q416.3 449.1 418.1 446.9Q420.0 444.7 423.0 442.9Q426.0 441.0 429.4 439.9Q432.9 438.8 435.9 438.8Q443.3 438.8 448.9 441.6Q454.4 444.4 458.2 449.5Q461.9 454.5 463.8 461.3Q465.7 468.0 465.7 475.9L465.7 500.0Q465.7 503.2 465.1 506.3Q464.5 509.4 461.8 511.3Q459.1 513.2 452.4 513.2Q445.6 513.2 442.8 511.2Q440.1 509.2 439.5 506.1Q438.9 503.1 438.9 499.8L438.9 475.9Q438.9 472.6 437.6 470.2Q436.4 467.9 434.1 466.6Q431.8 465.4 428.5 465.4Q425.2 465.4 422.8 466.7Q420.4 468.0 419.1 470.4Q417.8 472.7 417.8 475.9L417.8 500.0Q417.8 503.2 417.2 506.3Q416.6 509.4 413.9 511.3Q411.2 513.2 404.4 513.2Z|M511.6 544.3Q506.5 544.3 501.1 542.9Q495.8 541.5 491.3 539.1Q486.7 536.8 483.9 534.1Q481.1 531.4 481.1 528.7Q481.1 525.8 482.2 523.3Q483.3 520.8 485.5 518.5Q487.9 516.0 489.6 514.5Q491.4 513.0 493.9 513.0Q496.1 513.0 497.8 514.1Q499.5 515.1 501.2 516.3Q503.0 517.6 505.5 518.6Q508.1 519.6 512.1 519.6Q514.3 519.6 516.2 518.7Q518.1 517.7 519.5 516.0Q520.9 514.3 521.8 512.1Q522.6 509.8 522.6 507.2L522.6 446.8Q523.2 442.4 526.3 440.4Q529.4 438.5 535.7 438.5Q542.1 438.5 544.8 440.4Q547.4 442.4 547.9 445.4Q548.4 448.4 548.4 451.6L548.4 508.0Q548.4 516.7 545.1 523.4Q541.8 530.2 536.4 534.8Q531.0 539.4 524.5 541.8Q518.1 544.3 511.6 544.3ZM508.0 511.1Q501.5 511.1 495.6 508.2Q489.6 505.3 484.9 500.1Q480.3 495.0 477.5 488.5Q474.8 481.9 474.8 474.8Q474.8 467.9 477.5 461.4Q480.3 455.0 485.0 449.9Q489.8 444.8 495.7 441.8Q501.7 438.8 508.0 438.8Q514.4 438.8 518.6 441.5Q522.8 444.1 525.2 448.9Q527.6 453.8 528.6 460.5Q529.7 467.1 529.7 475.2Q529.7 486.3 527.8 494.4Q526.0 502.5 521.3 506.8Q516.6 511.1 508.0 511.1ZM511.5 485.3Q514.3 485.3 516.5 483.8Q518.8 482.4 520.2 480.0Q521.6 477.7 521.6 475.0Q521.6 472.1 520.2 469.8Q518.8 467.4 516.5 466.0Q514.1 464.6 511.2 464.6Q508.4 464.6 506.1 466.1Q503.7 467.6 502.3 469.9Q500.9 472.3 500.9 475.0Q500.9 477.7 502.4 480.0Q503.9 482.4 506.3 483.8Q508.7 485.3 511.5 485.3Z|M598.0 514.9Q587.0 514.9 579.4 511.3Q571.8 507.7 567.1 502.0Q562.4 496.2 560.2 489.4Q558.0 482.7 558.0 476.4Q558.0 464.8 563.1 456.0Q568.3 447.2 577.3 442.2Q586.4 437.2 598.2 437.2Q607.3 437.2 613.7 440.2Q620.2 443.1 624.2 447.6Q628.2 452.2 630.1 457.3Q632.0 462.4 632.0 466.8Q632.0 475.2 627.9 479.6Q623.8 484.0 617.4 484.0L586.1 484.0Q586.7 486.3 588.6 488.0Q590.4 489.7 593.2 490.7Q596.0 491.6 599.2 491.6Q602.4 491.6 604.9 491.3Q607.4 490.9 609.2 490.3Q611.1 489.7 612.6 489.1Q614.2 488.5 615.4 488.2Q616.6 487.8 617.8 487.8Q620.5 487.8 622.7 489.6Q624.9 491.3 626.6 494.8Q627.6 496.8 628.1 498.4Q628.5 500.1 628.5 501.6Q628.5 506.0 624.9 508.9Q621.3 511.9 614.6 513.4Q607.8 514.9 598.0 514.9ZM586.1 470.2 602.6 470.2Q604.6 470.2 605.6 469.3Q606.5 468.5 606.5 466.7Q606.5 464.8 605.4 463.5Q604.3 462.1 602.4 461.5Q600.5 460.8 597.9 460.8Q594.4 460.8 591.7 462.2Q589.1 463.6 587.7 465.7Q586.3 467.9 586.1 470.2Z|M672.7 513.3Q665.9 513.3 660.9 512.7Q655.8 512.1 652.3 510.4Q648.8 508.6 646.6 505.3Q644.4 502.0 643.4 496.7Q642.3 491.3 642.3 483.3L642.3 418.3Q642.3 414.9 642.9 411.9Q643.5 408.9 646.3 406.9Q649.1 405.0 655.7 405.0Q662.3 405.0 665.0 406.9Q667.7 408.9 668.3 412.0Q668.9 415.1 668.9 418.4L668.9 481.6Q668.9 483.8 668.9 485.1Q669.0 486.3 669.4 486.9Q669.7 487.5 670.6 487.6Q671.4 487.7 672.8 487.7Q674.7 487.7 676.9 488.2Q679.0 488.7 680.5 491.3Q682.1 493.8 682.1 500.1Q682.1 506.7 680.5 509.5Q679.0 512.3 676.8 512.8Q674.6 513.3 672.7 513.3Z|M728.0 514.9Q717.0 514.9 709.4 511.3Q701.7 507.7 697.0 502.0Q692.4 496.2 690.2 489.4Q688.0 482.7 688.0 476.4Q688.0 464.8 693.1 456.0Q698.2 447.2 707.3 442.2Q716.4 437.2 728.1 437.2Q737.2 437.2 743.7 440.1Q750.1 443.1 754.2 447.6Q758.2 452.2 760.1 457.3Q762.0 462.4 762.0 466.8Q762.0 475.2 757.9 479.6Q753.8 484.0 747.3 484.0L716.1 484.0Q716.7 486.3 718.5 488.0Q720.4 489.7 723.1 490.7Q725.9 491.6 729.2 491.6Q732.4 491.6 734.9 491.2Q737.4 490.9 739.2 490.3Q741.0 489.7 742.6 489.1Q744.1 488.5 745.4 488.2Q746.6 487.8 747.8 487.8Q750.4 487.8 752.6 489.6Q754.8 491.3 756.6 494.8Q757.6 496.7 758.0 498.4Q758.5 500.1 758.5 501.6Q758.5 506.0 754.9 508.9Q751.3 511.9 744.6 513.4Q737.8 514.9 728.0 514.9ZM716.1 470.2 732.5 470.2Q734.6 470.2 735.5 469.3Q736.5 468.4 736.5 466.7Q736.5 464.8 735.4 463.5Q734.3 462.1 732.4 461.5Q730.5 460.8 727.8 460.8Q724.3 460.8 721.7 462.2Q719.0 463.6 717.6 465.7Q716.3 467.9 716.1 470.2Z",Jh=null;function _f(){if(Jh)return Jh;let i=Wr(cs(1024,1024,(r,a)=>{let o=r.createRadialGradient(400,350,60,512,512,560);o.addColorStop(0,"#ee302b"),o.addColorStop(.55,"#d51c1a"),o.addColorStop(1,"#a30e0e"),r.fillStyle=o,r.fillRect(0,0,a,a)})),e=cs(1024,1024,(r,a)=>{r.fillStyle="#808080",r.fillRect(0,0,a,a);for(let o=0,l=0;o<a;o+=15,l++)for(let c=l%2*8;c<a;c+=16)r.fillStyle="#979797",r.beginPath(),r.arc(c,o,4.4,0,7),r.fill()}),t=Wr(cs(256,256,(r,a)=>{r.fillStyle="#dcaa6b",r.fillRect(0,0,a,a);for(let o=0;o<70;o++){let l=Math.random()*a;r.strokeStyle=`rgba(${Math.random()<.5?"120,70,25":"255,225,170"},${.1+Math.random()*.2})`,r.lineWidth=1+Math.random()*3,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+9,80,l-9,170,l+3,a),r.stroke()}},[1.6,1.6])),n=cs(64,64,r=>{let a=r.createRadialGradient(32,32,4,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}),s=cs(64,64,r=>{r.fillStyle="#555",r.fillRect(0,0,64,64),r.strokeStyle="#ddd",r.lineWidth=9,r.lineCap="round";for(let a=0;a<4;a++)r.beginPath(),r.moveTo(a*16+2,18),r.lineTo(a*16+8,46),r.lineTo(a*16+14,18),r.stroke()},[26,4]);return Jh={gomme:i,picots:e,bois:t,joue:n,maille:s}}var Qs=(i,e,t,n,s,r=0,a=0,o=0)=>{let l=ut(new fe(new xs(e,i,6,14),t));return l.position.set(n,s,r),l.rotation.set(o,0,a),l};function W_(i){let n=new Bt,s=new Float32Array(663),r=new Float32Array(s.length),a=[];for(let u=0;u<16;u++)for(let m=0;m<12;m++){let _=u*13+m,p=_+12+1;a.push(_,_+1,p,p,_+1,p+1)}n.setAttribute("position",new un(s,3)),n.setAttribute("normal",new un(r,3)),n.setIndex(a),i.side=jt;let o=ut(new fe(n,i));o.frustumCulled=!1;let l=Ve(0,0,0),c=Ve(0,0,0),h=Ve(0,0,0),f=Ve(0,0,0),d=Ve(0,0,1);return o.userData.maj=(u,m,_)=>{for(let p=0;p<=16;p++){let g=p/16,v=1-g;l.set(0,0,0).addScaledVector(u,v*v).addScaledVector(m,2*v*g).addScaledVector(_,g*g),c.set(0,0,0).addScaledVector(u,-2*v).addScaledVector(m,2*(v-g)).addScaledVector(_,2*g).normalize(),h.crossVectors(c,d).normalize(),f.crossVectors(c,h);let S=en(.1,.078,g);for(let y=0;y<=12;y++){let T=y/12*2*Ye,M=Math.cos(T),x=Math.sin(T),b=(p*13+y)*3;for(let C=0;C<3;C++){let E=h.getComponent(C)*M+f.getComponent(C)*x;r[b+C]=E,s[b+C]=l.getComponent(C)+E*S}}}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0},o}function X_(i,e){let t=new je,n=Ke("#ffffff",.55,{sheen:.6}),s=new je;t.add(s),s.scale.setScalar(1.22),s.add(an(.17,n,0,.03,0,1.02,1.05,.72)),e==="ouverte"?([-1,0,1].forEach(o=>s.add(Qs(.13,.062,n,o*.115,.23-Math.abs(o)*.03,0,-o*.24))),s.add(Qs(.1,.06,n,-i*.19,.05,.03,i*.95))):([-1.5,-.5,.5,1.5].forEach(o=>s.add(an(.07,n,e==="pouce"?-i*.02:o*.078,e==="pouce"?.03+o*.075:.13,.1,e==="pouce"?1.7:1,1,1))),s.add(e==="pouce"?Qs(.15,.066,n,0,.26,.03,i*.1):Qs(.1,.055,n,-i*.05,.03,.15,i*1.25)));let r=ut(new fe(new Mn(.115,.055,12,28),n));r.rotation.x=Ye/2,r.position.y=-.15,s.add(r);let a=new fe(new Mn(.12,.026,10,28),Ke("#c91817",.5));return a.rotation.x=Ye/2,a.position.y=-.225,s.add(a),Xt(s),t}function q_(i){let e=new je,t=Ke("#d11917",.32,{clearcoat:1,clearcoatRoughness:.15}),n=Ke("#ffffff",.5);e.add(an(.24,t,0,.19,.07,.9,.74,1.3),an(.19,n,0,.14,.29,.98,.62,.78));let s=ut(new fe(new Nn(.45,.1,.72,5,.05),n));s.position.set(0,.05,.1),e.add(s);let r=new fe(new yn(.455,.022,.725),Ke("#c91817",.5));r.position.set(0,.06,.1),e.add(r),[0,1,2].forEach(o=>e.add(Qs(.13,.018,n,0,.355-o*.035,.05+o*.075,Ye/2+(o%2?.2:-.2))));let a=ut(new fe(new Mn(.125,.05,12,28),n));return a.rotation.x=Ye/2,a.position.set(0,.34,-.05),e.add(a),Xt(e),e.position.x=i,e}function vf(i,e,t,n){let s=new Bn;for(let r=0;r<10;r++){let a=r/10*2*Ye+Ye/2,o=r%2?e:i;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return ut(new fe(new ci(s,{depth:t,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),n))}function Gr(i){let e=_f(),t=new je,n=new je;t.add(n);let s=.172,r=new hi({map:e.bois,roughness:.5,clearcoat:.4,clearcoatRoughness:.3}),a=Ke("#161616",.4),o=Ke("#b51413",.5),l=Ke("#8d5b2a",.6),c=new je;c.position.y=2.12,c.scale.y=1.05,n.add(c),c.add(fc(1,.15,.05,Ke("#dcaa6b",.5))),[-.03,.03].forEach(K=>{let U=new fe(new Mn(1,.011,8,90),l);U.position.z=K,c.add(U)});let h=fc(.975,.1,.04,o);h.position.z=.11,c.add(h);let f=fc(.975,.1,.04,a);f.position.z=-.11,c.add(f);let d=new fe(new Ei(.95,72),new hi({map:e.gomme,bumpMap:e.picots,bumpScale:.7,roughness:.42,clearcoat:.35,clearcoatRoughness:.45}));d.position.z=.1615,d.receiveShadow=!0,c.add(d);let u=new Bn;u.moveTo(-.19,0),u.lineTo(.19,0),u.quadraticCurveTo(.24,.3,.62,.5),u.lineTo(-.62,.5),u.quadraticCurveTo(-.24,.3,-.19,0);let m=ut(new fe(new ci(u,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3}),r));m.position.set(0,.98,-.06),n.add(m);let _=new Bn;_.moveTo(-.19,0),_.lineTo(.19,0),_.quadraticCurveTo(.13,.35,.15,.66),_.lineTo(-.15,.66),_.quadraticCurveTo(-.13,.35,-.19,0);let p=ut(new fe(new ci(_,{depth:.22,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:6,curveSegments:16}),r));p.position.set(0,.55,-.11),n.add(p),[["#141414",-.095],["#c91817",0],["#141414",.095]].forEach(K=>{let U=new fe(new Nn(.06,.6,.02,2,.008),Ke(K[0],.5));U.position.set(K[1],.87,.183),n.add(U)}),Xt(n,[...c.children.filter(K=>K!==d),...n.children]);let g=Ke("#ffffff",.8),v=[-1,1].map(K=>{let U=new je;U.add(Qs(.26,.085,g,0,.43,0));let se=new fe(new On(.088,.088,.045,20),Ke("#c91817",.7));return se.position.y=.5,U.add(se),Xt(U),U.position.x=K*.17,t.add(U),U}),S=[-1,1].map(K=>{let U=q_(K*.22);return U.rotation.y=K*.22,t.add(U),U}),y=Ke("#c41716",.45,{clearcoat:.4}),T={dodo:["ouverte","ouverte"],noel:["ouverte","ouverte"],bouffon:["ouverte","ouverte"],champion:["pouce","poing"],an:["ouverte","poing"],arbitre:["pouce","ouverte"]}[i],M=[0,1].map(()=>{let K=W_(y);return t.add(K),K}),x=[-1,1].map((K,U)=>{let se=X_(K,T[U]);return se.position.set(K*1.3,1.6,.35),t.add(se),se}),b=[],C=new hi({color:"#0b0707",roughness:.08,clearcoat:1}),E=Ke("#6b3413",.25,{clearcoat:1}),I=Ke("#ffffff",.22,{clearcoat:.6}),N=new Wt({color:"#fff",toneMapped:!1}),P=Ke("#cf1d1b",.45,{clearcoat:.3}),O=Ke("#4a0d0a",.6);[-1,1].forEach(K=>{let U=new je;U.position.set(K*.315,2.24,s-.01),n.add(U),U.add(an(.265,I,0,0,0,.88,1.12,.32));let se=new je;U.add(se),se.add(an(.168,E,0,0,.05,.95,1.12,.27),an(.128,C,0,0,.068,.95,1.15,.3),an(.05,N,.055,.075,.106,1,1,.35),an(.024,N,-.05,-.07,.108,1,1,.35));let xe=new je;xe.scale.set(.88,1.12,.47),U.add(xe),P.side=jt;let Me=new fe(new Kt(.272,32,16,0,2*Ye,0,Ye/2),P);xe.add(Me);let le=new je;{let nt=G_(.19,.03,O,0,.03,.03,Ye);nt.scale.set(1,.72,1),le.add(nt),[-.62,0,.62].forEach(We=>le.add(Qs(.055,.018,O,Math.sin(We)*.215,.03-Math.cos(We)*.165,.03,We)))}U.add(le),U.userData.scl=U.children[0],Xt(se),Xt(le),dc(se,le,xe);let Fe=Hr([Ve(-.17,-.02,0),Ve(0,.055,.02),Ve(.17,-.02,0)],nt=>.034*Math.sqrt(Math.max(.05,Math.sin(nt*Ye)))+.008,O,18);Fe.position.set(K*.315,2.63,s+.03),dc(Fe),n.add(Fe),b.push({e:U,pu:se,li:Me,c:le,so:Fe,x:K})});let H=new je;H.position.set(0,1.9,0),n.add(H);let $=(K,U)=>new Pn({color:U,roughness:K}),V=K=>.045*K*K-.012,q=.33;H.add(pc((K,U)=>{let se=K*2-1;return[se*q,en(V(se),V(se)-.35*Math.pow(1-Math.pow(Math.abs(se),2.5),.75),U)]},34,12,$(.6,"#4a0608"),s)),H.add(pc((K,U)=>{let se=(K*2-1)*.86;return[se*q,en(V(se),V(se)-.075*Math.pow(1-Math.pow(Math.abs(se)/.87,6),.6),U)]},30,4,$(.3,"#ffffff"),s+.007)),H.add(pc((K,U)=>[Math.cos(K*2*Ye)*.15*U,-.268+Math.sin(K*2*Ye)*(Math.sin(K*2*Ye)<0?.07:.075)*U],28,5,$(.45,"#ff7d7a"),s+.007));let B=pc((K,U)=>[Math.cos(K*2*Ye)*.085*U,-.12+Math.sin(K*2*Ye)*.105*U],28,4,$(.6,"#4a0608"),s),X=new je;X.position.copy(H.position),X.add(B),n.add(X),X.visible=!1,dc(H,X),[-1,1].forEach(K=>{let U=new fe(new Ei(.19,28),new Wt({color:"#ff9d93",map:e.joue,transparent:!0,opacity:.75,depthWrite:!1}));U.scale.y=.8,U.position.set(K*.62,1.9,s-.003),dc(U),n.add(U)});let J={corps:n,mains:x,arms:M,pieds:S,jam:v,yeux:b,bouche:H,ob:X,k:i,coup:0,joie:0,reveil:0,bl:2,ouv:1,g:[0,0],gi:[0,0],gt:0,extra:[],m:[Ve(-1.2,1.5,.4),Ve(1.2,1.5,.4)]},oe=K=>Ke(K,.9,{bumpMap:e.maille,bumpScale:3,sheen:1});if(i==="dodo"||i==="noel"){let K=k_();K.position.set(.02,2.98,0),K.rotation.z=-.1,n.add(K),J.chapeau=K;let U=i==="noel"?"#1c8a4a":"#2f6fd0",se=ut(new fe(new Mn(.33,.125,16,48),oe(U)));se.rotation.x=Ye/2,se.scale.set(1.12,.9,1),se.position.set(0,1.1,.02),n.add(se);let xe=new je,Me=oe(U);[0,1].forEach(le=>{let Fe=ut(new fe(new Nn(.2,.52,.09,4,.04),Me));Fe.position.set(le*.13-.02,-.27,le*.03),Fe.rotation.z=le?.28:-.05,xe.add(Fe);let nt=new fe(new yn(.205,.06,.1),Ke("#fff",.9));nt.position.set(Fe.position.x+(le?.05:-.01),-.43,le*.03),nt.rotation.z=Fe.rotation.z,xe.add(nt)}),Xt(xe),xe.position.set(.2,1.06,.33),n.add(xe),J.bout=xe}if(i==="dodo"){let K=an(.3,Ke("#ff8a1f",.35,{clearcoat:.6}),0,1.12,.6);n.add(K),J.doudou=K;let U=new fe(new Kt(.2,24,18),new hi({color:"#dff4ff",transparent:!0,opacity:.42,roughness:.05,clearcoat:1,depthWrite:!1}));n.add(U),J.bulle=U}if(i==="bouffon"){let K=V_();K.position.set(0,2.98,0),n.add(K),J.chapeau=K;let U=new je,se=Xi();n.add(U);for(let xe=0;xe<16;xe++){let Me=xe/16*2*Ye,le=ut(new fe(new Kn(.17,.42,4),Ke(Zs[xe%5],.55)));le.position.set(Math.cos(Me)*.42,1.06,Math.sin(Me)*.34),le.lookAt(Math.cos(Me)*4,.45,Math.sin(Me)*4),le.rotateX(Ye/2),U.add(le),U.add(an(.045,se,Math.cos(Me)*.62,.93,Math.sin(Me)*.53))}Xt(U),J.jongle=["#ffc533","#2e9e5b","#ff7900"].map(xe=>{let Me=an(.155,Ke(xe,.3,{clearcoat:.8}));return t.add(Me),Me})}if(i==="champion"){let K=(le,Fe,nt,We,dt)=>{let ht=new Bn,he=Math.asin(le/nt),Te=Math.asin(Fe/nt);ht.absarc(0,0,nt,he,Te,!1),ht.absarc(0,0,nt,Ye-Te,Ye-he,!1);let ve=ut(new fe(new ci(ht,{depth:We,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16}),dt));ve.position.set(0,2.12,-We/2),ve.scale.y=1.05,n.add(ve)};K(.6,.84,1.02,.4,Ke("#fff",.85)),K(.68,.76,1.03,.43,Ke("#c91817",.8));let U=new je;U.position.set(.82,2.84,-.12),[["#fff",0],["#c91817",-.45]].forEach(le=>U.add(Hr([Ve(0,0,0),Ve(.25,-.02+le[1]*.2,-.04),Ve(.55,-.2+le[1]*.5,-.02)],Fe=>en(.05,.075,Fe),Ke(le[0],.85),16))),U.children.forEach(le=>le.scale.z=.45),Xt(U),n.add(U),J.noeud=U;let se=Xi();[[-1,"#141414"],[1,"#c91817"]].forEach(le=>{let Fe=ut(new fe(new Nn(.09,.5,.025,2,.01),Ke(le[1],.7)));Fe.position.set(le[0]*.13,1.03,.27),Fe.rotation.z=le[0]*-.42,Fe.rotation.x=-.12,n.add(Fe)});let xe=new je;xe.add(fc(.2,.06,.02,se));let Me=vf(.12,.05,.02,Ke("#fff3c4",.25,{metalness:.8}));Me.position.z=.03,xe.add(Me),xe.position.set(0,.76,.31),n.add(xe),J.medaille=xe}if(i==="an"){let K=e1();K.position.set(.03,2.92,0),n.add(K),J.chapeau=K;let U=new je,se=Xi();[-1,1].forEach(Me=>{let le=an(.19,se,Me*.2,0,0,1.15,.82,.5);le.rotation.z=Me*.18,U.add(le)}),U.add(an(.085,Ke("#c91817",.35,{clearcoat:.8}),0,0,.07)),Xt(U),U.position.set(0,1.06,.27),n.add(U);let xe=t1(e);x[1].add(xe),J.cierge=xe}if(i==="arbitre"){let K=K_();K.position.set(0,2.8,.02),K.rotation.z=-.05,n.add(K),J.chapeau=K;let U=Xi();[[-1,"#141414"],[1,"#c91817"]].forEach(Fe=>{let nt=ut(new fe(new Nn(.05,.52,.022,2,.01),Ke(Fe[1],.7)));nt.position.set(Fe[0]*.13,1.04,.27),nt.rotation.z=Fe[0]*-.42,nt.rotation.x=-.12,n.add(nt)});let se=new je,xe=ut(new fe(new On(.115,.115,.12,28),U));xe.rotation.x=Ye/2,se.add(xe);let Me=ut(new fe(new Nn(.2,.075,.12,3,.02),U));Me.position.set(.15,.075,0),se.add(Me);let le=new fe(new Ei(.045,20),Ke("#3a2200",.6));le.position.z=.062,se.add(le),Xt(se),se.position.set(-.02,.72,.33),n.add(se),J.sifflet=se}return t.userData=J,t}function Y_(){let i=new je,e=1.62,t=.5,n=t/2+.05,s=new je,r=.00272;i.add(s),s.position.y=.05;let a=(d,u,m,_,p,g,v,S,y)=>{let T=ut(new fe(new Nn(d,u,m,3,_),p));T.position.set(g,v,S),y.add(T)},o=Ke("#101010",.95,{envMapIntensity:.2});a(e+.1,t+.1,.07,.034,Ke("#c91817",.4,{clearcoat:.6}),0,n,0,s),a(e,t,.03,.014,o,0,n,.03,s),Xt(s);let l=new je;i.add(l),[-1,1].forEach(d=>a(.1,.06,.4,.02,o,d*.6,.03,-.06,l)),Xt(l);let c=Ke("#ffffff",.32,{clearcoat:.6,emissive:"#ffffff",emissiveIntensity:.16}),h=H_.split("|").map(d=>{let u=new La,m=0,_=0,p=1e9,g=-1e9,v=[];d.replace(/([MLHVQZ])([^MLHVQZ]*)/g,(M,x,b)=>{let C=b.trim().split(/[ ,]+/).map(Number);x!=="Z"&&(x==="H"&&C.push(_),x==="V"&&C.unshift(m),v.push([x,C]),m=C[C.length-2],_=C[C.length-1],p=Math.min(p,m),g=Math.max(g,m))});let S=(p+g)/2,y=M=>M.map((x,b)=>b%2?(512-x)*r:(x-S)*r);v.forEach(([M,x])=>u[M==="M"?"moveTo":M==="Q"?"quadraticCurveTo":"lineTo"](...y(x)));let T=ut(new fe(new ci(u.toShapes(),{depth:.03,bevelEnabled:!0,bevelSize:.006,bevelThickness:.012,bevelSegments:2,curveSegments:4}),c));return T.position.set((S-512)*r,n-.075,.05),s.add(T),T}),f=n-.075;return i.userData={tape:"pancarte",maj(d,u,m){let _=d-.42;s.rotation.x=-.2+(_>0?Math.exp(-_*3)*Math.sin(_*13)*.2:0),h.forEach((p,g)=>{let v=Rt((d-.6-g*.085)/.36),S=v?Math.max(.001,Kh(v)):.001,y=0,T=0;m.forEach(M=>{let x=Rt((u-M-g*.1)/.52);y+=Math.sin(x*Ye),T+=Math.sin(x*2*Ye)}),p.scale.set(S*(1-y*.06),S*(1+y*.12),S),p.position.y=f+y*.13+(1-S)*.1,p.position.z=.05+y*.07,p.rotation.z=-T*.16+(1-v)*.8})}},i}function $h(i,e,t,n){let s=new je;s.add(ut(new fe(new Nn(i,e,i,3,.03),Ke(t,.45,{clearcoat:.4}))));let r=Ke(n,.35,{sheen:1});return[[i*.18,e*1.02,i*1.02],[i*1.02,e*1.02,i*.18]].forEach(a=>s.add(ut(new fe(new yn(...a),r)))),[-1,1].forEach(a=>{let o=ut(new fe(new Mn(i*.17,i*.06,10,24),r));o.position.set(a*i*.17,e*.5+i*.13,0),o.rotation.z=a*.5,o.scale.set(1.25,.8,1.3),s.add(o)}),s.children.forEach(a=>a.position.y+=e/2),Xt(s),s.userData.tape="cadeau",s}function Z_(){let i=new je;return[[4.75,1.5,0],[4.2,1.15,.5]].forEach(e=>{let t=n=>e[0]-e[1]*(1-(n/4.6)**2)*.75;i.add(Hr([-4.6,-2.3,0,2.3,4.6].map(n=>Ve(n,t(n),e[2])),()=>.018,Ke("#fff",.7),30));for(let n=0;n<15;n++){let s=-4.2+n*.6,r=new Bn;r.moveTo(-.22,0),r.lineTo(.22,0),r.lineTo(0,-.46);let a=ut(new fe(new Aa(r),Ke(Zs[(n+(e[2]?2:0))%5],.7,{side:jt})));a.position.set(s,t(s),e[2]),a.rotation.z=s*.05,i.add(a)}}),Xt(i)}function gf(i){let e=new je;return i.forEach((t,n)=>{let s=(n-1)*.42,r=2.7+n%2*.45,a=an(.36,Ke(t,.18,{clearcoat:1}),s,r,n%2*.2,1,1.18,1);a.userData.gonfle=1,e.add(a);let o=ut(new fe(new Kn(.06,.09,12),Ke(t,.4)));o.position.set(s,r-.45,n%2*.2),e.add(o),e.add(Hr([Ve(s,r-.48,n%2*.2),Ve(s*.7+.05,1.4,.1),Ve(0,.05,0)],()=>.011,Ke("#fff",.7),16))}),e.add(an(.13,Xi(),0,.1,0)),Xt(e,e.children.filter(t=>!t.userData.gonfle))}function Q_(){let i=new je,e=ut(new fe(new Nn(2.05,.42,1.5,4,.05),Ke("#c91817",.4,{clearcoat:.7})));e.position.y=.21,i.add(e);let t=ut(new fe(new Nn(2.12,.07,1.57,3,.03),Ke("#fff",.4)));t.position.y=.42,i.add(t);let n=new fe(new Gt(.36,.36),new Pn({map:Wr(cs(128,128,s=>{s.font=Cs(120),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText("1",64,70)})),transparent:!0,roughness:.5}));return n.position.set(-.78,.2,.756),i.add(n),Xt(i)}function J_(){let i=new je,e=Ke("#ffffff",.95,{sheen:1});return[[-.85,.36,-.35],[.8,.44,-.4],[1.35,.27,-.15],[-1.4,.24,-.2],[0,.4,-.75],[-.45,.3,-.7]].forEach(t=>i.add(an(t[1],e,t[0],-.03,t[2],1.3,.72,1))),Xt(i)}function $_(){let i=new je,e=Xi(),t=[[0,0],[.5,0],[.5,.1],[.3,.17],[.12,.3],[.09,.52],[.14,.6],[.42,.74],[.62,1.05],[.7,1.5],[.74,1.56],[.68,1.58],[.6,1.1],[.38,.82],[0,.76]].map(a=>new ue(...a)),n=new Bs(t.map(a=>Ve(a.x,a.y,0)),!1,"catmullrom",.2).getPoints(90).map(a=>new ue(Math.max(0,a.x),a.y)),s=ut(new fe(new Gs(n,64),e));s.material.side=jt,i.add(s),[-1,1].forEach(a=>{let o=ut(new fe(new Mn(.33,.06,12,40,Ye*1.15),e));o.position.set(a*.72,1.17,0),o.rotation.z=a>0?-Ye*.56:Ye*.41,i.add(o)});let r=ut(new fe(new Nn(1.15,.3,1.15,4,.05),Ke("#1a1a1a",.25,{clearcoat:1})));return r.position.y=-.14,i.add(r),i.add(an(.36,O_(),0,1.72,0)),Xt(i)}function K_(){let i=new je,e=Ke("#161616",.62,{sheen:.8,sheenColor:new ze("#777")}),t=Ke("#d11917",.4,{clearcoat:.5}),n=ut(new fe(new Kt(.79,40,20,0,2*Ye,0,Ye/2),e));n.scale.set(1.02,.76,.8),i.add(n);let s=ut(new fe(new Mn(.79,.035,10,60),t));s.rotation.x=Ye/2,s.scale.set(1.02,.8,1),i.add(s),i.add(an(.66,t,0,.02,.46,1.08,.085,.86),an(.075,t,0,.61,0,1,.6,1)),[-.7,0,.7].forEach(a=>{let o=new fe(new Mn(.795,.008,6,40,Ye),Ke("#3a3a3a",.8));o.scale.set(1.02,.76,1),o.rotation.y=Ye/2+a;let l=new je;l.add(o),l.scale.z=.8,i.add(l)});let r=new fe(new Ei(.2,40),new Pn({map:Wr(cs(256,256,a=>{a.fillStyle="#fff",a.fillRect(0,0,256,256),a.fillStyle="#c91817",a.font=Cs(108),a.textAlign="center",a.textBaseline="middle",a.fillText("TTR",128,136)})),roughness:.5}));return r.position.set(0,.33,.585),r.rotation.x=-.5,i.add(r),Xt(i,[...i.children,...i.children.filter(a=>a.isGroup).flatMap(a=>a.children)])}function j_(i){let e=new je,t=Ke("#141414",.35,{clearcoat:.7}),n=Ke("#e9e9e9",.25,{metalness:.9}),s=.98,r=1.3,a=1.62,o=ut(new fe(new Nn(2.34,.14,.95,4,.05),t));o.position.y=.07,e.add(o);let l=new fe(new yn(2.345,.03,.955),Ke("#c91817",.4));l.position.y=.1,e.add(l);let c=ut(new fe(new Nn(2.24,1.66,.07,4,.03),t));c.position.set(0,.9,-.06),e.add(c);let h=(p,g,v)=>Wr(cs(392,520,(S,y,T)=>{S.fillStyle=g,S.fillRect(0,0,y,T),S.fillStyle="rgba(0,0,0,.16)",[.24,.76].forEach(x=>{S.beginPath(),S.arc(y*x,30,15,0,7),S.fill()}),S.fillStyle=v,S.textAlign="center",S.textBaseline="middle";let M=Array.isArray(p)?p:[p];if(M.length>1){let x=150;for(S.font=Cs(x);S.measureText(M[0]).width>y-44;)x-=4,S.font=Cs(x);S.fillText(M[0],y/2,200),S.font=Cs(148),S.fillStyle="#c91817",S.fillText(M[1],y/2,368)}else{let x=380;for(S.font=Cs(x);S.measureText(M[0]).width>y-46;)x-=6,S.font=Cs(x);S.fillText(M[0],y/2,T/2+34)}})),f=i?+i.j:11,d=[];for(let p=6;p>=0;p--)d.push(h(String(((f-p-1)%31+31)%31+1),"#d11917","#ffffff"));let u=[8,9,10,11].map(p=>h(String(p),"#ffffff","#141414"));u.push(h(i?[i.m,i.h]:"9","#ffffff","#141414"));let m=[[-1,d,0],[1,u,.25]].map(([p,g,v])=>{let S=new Gt(s,r).translate(0,-r/2-.05,0),y=()=>new Pn({map:g[0],roughness:.45,side:jt}),T=ut(new fe(S,y())),M=ut(new fe(S,y()));return[T,M].forEach((x,b)=>{x.position.set(p*.54,a,.02+b*.02),e.add(x)}),[-.26,.26].forEach(x=>{let b=ut(new fe(new Mn(.085,.017,10,24),n));b.rotation.y=Ye/2,b.position.set(p*.54+x,a,-.01),e.add(b)}),{tx:g,fixe:T,mob:M,dl:v}}),_=m.flatMap(p=>[p.fixe,p.mob]);return Xt(e,e.children.filter(p=>!_.includes(p))),e.userData={tape:"marqueur",ag:0,maj(p){let g=e.userData;g.ag+=p,m.forEach(v=>{let S=v.tx.length-1,y=Math.max(0,(g.ag-v.dl)/.19),T=Math.min(S,y|0),M=T<S?y-T:0;v.fixe.material.map=v.tx[Math.min(S,T+1)],v.mob.visible=T<S,v.mob.material.map=v.tx[T],v.mob.rotation.x=-Ye*.97*M*M*(3-2*M),v.fixe.rotation.x=T>=S?-Math.exp(-(y-S)*.75)*Math.abs(Math.sin((y-S)*1.5))*.22:0})}},e}function e1(){let i=new je,e=new hi({color:"#0b1244",roughness:.38,sheen:.25,sheenColor:new ze("#6f86ff"),clearcoat:.6,side:jt}),t=(s,r)=>{let a=ut(new fe(new Gs(s.map(o=>new ue(o[0],o[1])),56),r));return a.scale.z=.8,i.add(a),a};t([[0,-.02],[.98,.06],[1.04,.12],[1.02,.17],[.94,.12],[.6,.02],[.575,.1],[.56,.45],[.6,.92],[.66,1.12],[.65,1.18],[.58,1.2],[0,1.2]],e),t([[.585,.04],[.6,.05],[.585,.3],[.57,.31]],Xi());let n=vf(.2,.09,.05,Xi());return n.position.set(0,.21,.49),i.add(n),Xt(i)}function t1(i){let e=new je,t=ut(new fe(new On(.014,.014,.8,8),Ke("#d8d8d8",.3,{metalness:.8})));t.position.y=.48,e.add(t);let n=ut(new fe(new On(.026,.026,.4,8),Ke("#5b5b5b",.9)));n.position.y=.66,e.add(n),Xt(e);let s=h=>new Wt({map:i.joue,color:h,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),r=[["#ffb13d",1.5],["#fff3c4",.55]].map(h=>{let f=new fe(new Gt(h[1],h[1]),s(h[0]));return f.position.set(0,.88,.02),e.add(f),f}),a=34,o=new ln(new Gt(.022,1).translate(0,.5,0),s("#ffe9a6"),a),l=new Ht;o.frustumCulled=!1,o.position.set(0,.88,.03),e.add(o);let c=0;return e.userData.maj=h=>{c-=h;let f=.85+Math.random()*.3;if(r.forEach(d=>d.scale.setScalar(f)),!(c>0)){c=.045;for(let d=0;d<a;d++){l.rotation.set((Math.random()-.5)*1.2,0,Math.random()*2*Ye);let u=.12+Math.random()*Math.random()*.62;l.position.set(-Math.sin(l.rotation.z)*u*.25,Math.cos(l.rotation.z)*u*.25,0),l.scale.set(1,u,1),l.updateMatrix(),o.setMatrixAt(d,l.matrix)}o.instanceMatrix.needsUpdate=!0}},e}var xf=null;function n1(i,e){let t=new je,n=pf[i],s=2,r=(n.x[0]+n.x[1])/2,a=x=>x.map(b=>new ue((b[0]-r)*s,b[1]*s)),o=(x,b)=>{let C=new Bn(a(x));return b.forEach(E=>C.holes.push(new ns(a(E)))),C},[l,c]=xf||(xf=[Ke("#ffcf52",.2,{metalness:.9,envMapIntensity:3.6,clearcoat:1,emissive:"#8a4a00",emissiveIntensity:.38}),Ke("#c2100f",.16,{clearcoat:1,clearcoatRoughness:.06,emissive:"#4a0000",emissiveIntensity:.5})]),h=(x,b,C,E,I)=>{let N=ut(new fe(new ci(x,{depth:b,bevelEnabled:!0,bevelSize:C,bevelThickness:C,bevelSegments:2}),E));N.position.z=I,t.add(N)},[f,...d]=n.e,[u,...m]=n.i;h(o(f,d),.3,.02,l,-.2),h(o(u,m),.02,.006,c,.115),h(o(f,[u]),.1,.018,l,.13),d.forEach((x,b)=>h(o(m[b],[x]),.1,.018,l,.13)),Xt(t);let _=n.b.length,p=new ln(new Kt(.062,14,10),new Wt({toneMapped:!1}),_),g=new ln(new Gt(.42,.42),new Wt({map:_f().joue,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),_),v=new Ht,S=new ze,y=new ze("#ffa531"),T=new ze("#fff6d6"),M=new ze("#ff8a1e");return p.frustumCulled=g.frustumCulled=!1,n.b.forEach((x,b)=>{v.position.set((x[0]-r)*s,x[1]*s,.19),v.updateMatrix(),p.setMatrixAt(b,v.matrix),v.position.z=.235,v.updateMatrix(),g.setMatrixAt(b,v.matrix),p.setColorAt(b,y),g.setColorAt(b,M)}),t.add(p,g),t.userData={tape:"chiffre",ampoules(x,b){for(let C=0;C<_;C++){let E=Rt(b*(_+4)-C),I=E*(.42+.58*Math.pow(.5+.5*Math.sin(x*4.2-C*.55-e*2.1),2));p.setColorAt(C,S.copy(y).lerp(T,I).multiplyScalar(.28+.95*I)),g.setColorAt(C,S.copy(M).multiplyScalar(.95*I))}p.instanceColor.needsUpdate=g.instanceColor.needsUpdate=!0}},t}function i1(i,e,t,n){let s=new ln(new Gt(1,1),new Wt({map:n,transparent:!0,depthWrite:!1,blending:Dn,toneMapped:!1}),t),r=Array.from({length:t},()=>({l:0,p:e(0,-50,0),v:e(0,0,0),c:new ze,d:1,s:1,g:3,f:1})),a=new Ht,o=new ze,l=new ze("#fff"),c=0;s.frustumCulled=!1,i.add(s);for(let h=0;h<t;h++)s.setColorAt(h,l);return{m:s,jet(h,f,d,u,m,_,p){let g=r[c];c=(c+1)%t,g.p.copy(h),g.v.copy(f),g.c.set(d),g.l=g.d=u,g.s=m,g.g=_,g.f=p},maj(h){let f=!1;for(let d=0;d<t;d++){let u=r[d];if(u.l<=0){if(u.z)continue;u.z=1,a.position.set(0,-50,0),a.scale.setScalar(0)}else{u.z=0,f=!0,u.l-=h;let m=Math.max(0,u.l/u.d);u.v.multiplyScalar(Math.pow(u.f,h)),u.v.y-=u.g*h,u.p.addScaledVector(u.v,h),u.p.y<.02&&u.v.y<0&&Math.abs(u.p.x)<3.6&&(u.p.y=.02,u.v.y*=-.35,u.v.x*=.6);let _=Math.hypot(u.v.x,u.v.y);a.position.copy(u.p),a.rotation.set(0,0,Math.atan2(u.v.y,u.v.x));let p=u.s*(.35+.65*m);a.scale.set(p+_*.085,p,1),o.copy(u.c).lerp(l,Rt(m*2.4-1.75)).multiplyScalar(Math.min(1,m*2.2)*(m<.45?.65+.35*Math.sin(u.l*60+d):1)),s.setColorAt(d,o)}a.updateMatrix(),s.setMatrixAt(d,a.matrix)}(s.visible=f)&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}}}function s1(){let e=ut(new ln(new Kt(.185,...innerWidth<768?[12,8]:[15,10]),new hi({roughness:.32,clearcoat:.5}),184)),t=[],n=3.05;for(let d=0;d<184;d++){let u=(1.22-Math.sqrt(1.4884-1.4848*(d+.4)/184))/1.16,m=en(1.22,.06,u),_=d*2.39996;t.push({c:Ve(Math.cos(_)*m,.2+u*n,Math.sin(_)*m),p:Ve(0,0,0),v:Ve(0,0,0),d:u*.65+Math.random()*.12,a:_})}let s=["#d81e1c","#ffc533","#ffffff"],r=[],a=7,o=()=>(a=a*16807%2147483647)/2147483647,l=t.map((d,u)=>[o(),u]).sort((d,u)=>d[0]-u[0]).map(d=>d[1]);for(let d of l){let u=t[d].c,m=.36+.17*(1-(u.y-.2)/n);if(r.some(g=>t[g].c.distanceTo(u)<m))continue;let _=-1,p=0;s.forEach((g,v)=>{let S=Math.min(9,...r.filter(y=>t[y].k===v).map(y=>t[y].c.distanceTo(u)))+o()*.05;S>_&&(_=S,p=v)}),t[d].k=p,r.push(d)}t.forEach((d,u)=>e.setColorAt(u,new ze(d.k>=0?s[d.k]:u%3?"#15803f":"#0f6b33")));let c=new je;c.add(e);let h=new Bn;for(let d=0;d<10;d++){let u=d/10*2*Ye+Ye/2,m=d%2?.17:.4;h[d?"lineTo":"moveTo"](Math.cos(u)*m,Math.sin(u)*m)}let f=ut(new fe(new ci(h,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.05,bevelSegments:3}),Xi()));return f.material.emissive=new ze("#ff9d00"),f.material.emissiveIntensity=.55,c.add(f),c.userData={m:e,pts:t,e:f,H:n,N:184},c}var kr=!1,Vr=()=>window.scheduler&&scheduler.yield?scheduler.yield():new Promise(i=>setTimeout(i,1));async function r1(i){try{let e=new Image;e.src=mf,await e.decode();let t=document.createElement("canvas"),n=e.width/6,s=Math.log2(n)-2;t.width=e.width,t.height=e.height;let r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let a=new qs(n,{minFilter:rs,generateMipmaps:!1,type:Sn,colorSpace:Os,depthBuffer:!1});for(let c=0;c<s;c++)a.texture.mipmaps.push({width:n>>c,height:n>>c});a.texture.name="PMREM",a.texture.isPMREMTexture=!0,i.initRenderTarget(a);let o=i.getContext(),l=i.properties.get(a.texture).__webglTexture;if(!l)throw 0;o.bindTexture(o.TEXTURE_CUBE_MAP,l),[[o.UNPACK_FLIP_Y_WEBGL,!1],[o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[o.UNPACK_ALIGNMENT,4]].forEach(c=>o.pixelStorei(c[0],c[1]));for(let c=0,h=0;c<s;h+=n>>c,c++){let f=n>>c;for(let d=0;d<6;d++){let u=r.getImageData(d*f,h,f,f).data,m=new Uint16Array(u.length);for(let _=0;_<u.length;_+=4)m[_]=m[_+1]=m[_+2]=u[_]<<8|u[_+1],m[_+3]=15360;o.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+d,c,0,0,f,f,o.RGBA,o.HALF_FLOAT,m)}}return i.resetState(),a.texture}catch{return new Fr(i).fromScene(new uc,.04).texture}}async function yf(i,e){e.police&&(jh=e.police);let t=new lc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Ua,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=ks;let n=new Bi;n.matrixWorldAutoUpdate=!1;let s=r1(t);n.environmentIntensity=.3,await Vr();let r=new Rn(30,1,.1,80),a=1,o=1,l=1,c=0,h=!1,f=9,d=Ke(ls[0].table,.62,{clearcoat:.25,clearcoatRoughness:.55}),u=new je;n.add(u);let m=3.6,_=-5.6,p=3.1,g=p-_,v=(_+p)/2,S=ut(new fe(new Nn(m*2,.16,g,4,.05),d));S.position.set(0,-.08,v),u.add(S);let y=new Pn({color:"#fff",roughness:.5});[[m*2-.02,.1,0,p-.06],[m*2-.02,.1,0,_+.06],[.1,g-.02,-m+.06,v],[.1,g-.02,m-.06,v],[.045,g-.02,0,v]].forEach(k=>{let W=new fe(new Gt(k[0],k[1]),y);W.rotation.x=-Ye/2,W.position.set(k[2],.004,k[3]),W.receiveShadow=!0,u.add(W)}),Xt(u,u.children.filter(k=>k!==S));let T=document.createElement("canvas");T.width=T.height=32;let M=T.getContext("2d");M.strokeStyle="rgba(255,255,255,.75)",M.lineWidth=3,M.strokeRect(0,0,32,32);let x=new Ai(T);x.wrapS=x.wrapT=es,x.repeat.set(90,8),x.anisotropy=8;let b=v-.4,C=new fe(new Gt(m*2+.5,.62),new Pn({map:x,transparent:!0,side:jt,depthWrite:!1}));C.position.set(0,.33,b),u.add(C);let E=ut(new fe(new yn(m*2+.5,.07,.03),y));E.position.set(0,.66,b),u.add(E),[-1,1].forEach(k=>{let W=ut(new fe(new On(.05,.05,.8,12),Ke("#222",.4)));W.position.set(k*(m+.25),.3,b),u.add(W)});{let k=u.children[1];Xt(u,u.children.filter(W=>W!==S&&W!==k&&W!==C))}let I=new Pa("#fff",235,30,.6,.8,2);I.position.set(-3.4,8.4,6.2),I.target.position.set(0,1.2,0),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),I.shadow.radius=5,I.shadow.bias=-6e-4,I.shadow.normalBias=.05,n.add(I,I.target);let N=new Ss("#fff",46,16,2);N.position.set(3.2,3.6,-3),n.add(N);let P=N.clone();P.position.set(-3.6,2.4,-2.6),n.add(P),n.add(new Ca("#fff","#331111",.28));let O="varying float h;varying vec3 n;varying vec3 w;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);w=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",H="uniform vec3 c;uniform float o;varying float h;varying vec3 n;varying vec3 w;void main(){float e=pow(abs(dot(n,w)),1.6);gl_FragColor=vec4(c,o*e*h*h);}",$=[-1,1,-1,1].map((k,W)=>{let j=new fe(new On(.08,1.5,9,40,1,!0),new In({uniforms:{c:{value:new ze("#fff")},o:{value:0}},vertexShader:O,fragmentShader:H,transparent:!0,depthWrite:!1,blending:Dn,side:jt}));return j.geometry.translate(0,-4.5,0),j.position.set(k*(W<2?2.6:4.6),7.2,-3.4),j.layers.set(1),n.add(j),j}),V=[],q=e.scenes||[0,1,2,3,4,5],B=k=>q.includes(k),X=()=>{let k=new je;return k.userData={},k},J=async(k,W)=>B(k)?(await Vr(),W()):X(),oe=await J(1,s1),K=await J(3,$_),U=await J(0,()=>Gr("dodo")),se=await J(1,()=>Gr("noel")),xe=await J(2,()=>Gr("bouffon")),Me=await J(3,()=>Gr("champion")),le=await J(3,Q_),Fe=await J(4,()=>Gr("an")),nt=await J(5,()=>Gr("arbitre")),We=await J(5,()=>j_(e.marque)),dt=await Promise.all([..."2027"].map((k,W)=>J(4,()=>n1(k,W)))),ht=(k,W,j,D,ce=1,Be=0,Re=0,ge=0)=>(k.userData.dec={x:W,y:j,z:D,s:ce,ry:Be,r:Re,fl:ge},k);V.push([U,ht(await J(0,()=>J_()),0,0,0)],[oe,se,ht(await J(1,()=>$h(.62,.5,"#2f6fd0","#ffffff")),.08,0,1.5,1,.35,.9),ht(await J(1,()=>$h(.5,.62,"#ffc533","#c91817")),-1.45,0,1.3,1,-.3,1.05),ht(await J(1,()=>$h(.42,.34,"#ffffff","#2e9e5b")),.62,0,1.6,1,.8,1.2)],[xe,ht(await J(2,()=>Z_()),0,-.62,-2.4),ht(await J(2,()=>gf(["#ffc533","#c91817","#2e9e5b"])),2.15,0,-.9,1,0,.3,1),ht(await J(2,()=>gf(["#ff7900","#2f6fd0","#ffffff"])),-2.05,0,-1.5,.95,0,.4,1)],[Me,K,ht(le,0,0,0)],[Fe,...dt.map((k,W)=>ht(k,0,.02,-.35,1,[.2,.1,-.1,-.2][W],.05+W*.2))],[nt,We]);for(let[k,W,j,D,ce=1]of[[1,1.42,1.75,1.4,.66],[2,0,1.95,.9,.8],[3,-.57,.86,1,.68],[4,0,1.85,1,.8],[5,-1.2,1.85,1,.8]]){let Be=await J(k,Y_);B(k)&&V[k].push(ht(Be,W,0,j,ce,0,D))}V.flat().forEach(k=>{k.visible=!1,n.add(k)});let he=()=>{let k=h?.88:1;oe.userData.x=h?-.42:-.55,se.userData.x=h?1.05:1.25,le.userData.dec.x=h?-.62:-.75;{let W=j=>V[j][V[j].length-1].userData.dec;B(3)&&(W(3).x=le.userData.dec.x+.2),B(5)&&(W(5).x=h?-.98:-1.2),B(1)&&(W(1).x=h?1.5:1.44)}V[2][3].userData.dec.x=h?-1.75:-2.05,V[2][2].userData.dec.x=h?1.75:2.15,dt.forEach((W,j)=>{W.userData.dec.x=(h?[-2.62,-1.5,1.5,2.56]:[-2.86,-1.6,1.6,2.8])[j],W.userData.dec.s=h?.72:.88})},Te=document.createElement("canvas");Te.width=Te.height=128;let ve=Te.getContext("2d");ve.font="900 118px Arial Black,Arial",ve.fillStyle="#fff",ve.textAlign="center",ve.textBaseline="middle",ve.fillText("z",64,58);let Xe=new Ai(Te),Ne=[0,1,2].map(()=>{let k=new fa(new Ar({map:Xe,transparent:!0,depthWrite:!1}));return n.add(k),k}),it=an(.2,Ke("#fffaf0",.3,{clearcoat:.5}));it.visible=!1,n.add(it);let Je=new ln(new Kt(.19,14,10),new Wt({color:"#fff",transparent:!0,opacity:.16,depthWrite:!1,blending:Dn}),16);Je.frustumCulled=!1,n.add(Je);let ft=[],pt=new fe(new wa(.9,1,72),new Wt({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,side:jt,blending:Dn}));n.add(pt);let vt=pt.clone();vt.material=pt.material.clone(),vt.rotation.x=-Ye/2,vt.position.y=.02,n.add(vt);let z=9,qt=9,yt=V.map(k=>k.filter(W=>W.userData.corps||W===K||W===oe||W===We).map(W=>{let j=new fe(new Gt(1,1),new Wt({color:"#000",transparent:!0,opacity:0,depthWrite:!1}));return j.rotation.x=-Ye/2,n.add(j),{o:W,m:j}})).flat(),It=mt()?130:230,Se=new ln(new Gt(.15,.09),new Pn({side:jt,roughness:.5,emissive:"#fff",emissiveIntensity:.08}),It),Yt=[];for(let k=0;k<It;k++)Yt.push({p:Ve(0,-50,0),v:Ve(0,0,0),r:Ve(0,0,0),w:Ve(0,0,0),l:0}),Se.setColorAt(k,new ze("#fff"));Se.frustumCulled=!1,n.add(Se);let et=0,at=mt()?150:300,R=new ln(new Gt(1,1),new Wt({side:jt,transparent:!0,opacity:.95,toneMapped:!1}),at),w=[];for(let k=0;k<at;k++)w.push({p:Ve((Math.random()-.5)*15,Math.random()*9,en(-5,4.4,Math.random())),v:.5+Math.random()*.9,s:.6+Math.random(),a:Math.random()*6,b:Math.random()*6});R.frustumCulled=!1,n.add(R);let Y=document.createElement("canvas");Y.width=Y.height=64;let pe=Y.getContext("2d"),ae=pe.createRadialGradient(32,32,0,32,32,32);ae.addColorStop(0,"#fff"),ae.addColorStop(.45,"rgba(255,255,255,.9)"),ae.addColorStop(1,"rgba(255,255,255,0)"),pe.fillStyle=ae,pe.fillRect(0,0,64,64);let we=new Ai(Y);yt.forEach(k=>{k.m.material.map=we});let Le=k=>Wr(cs(2048,64,(W,j,D)=>{W.fillStyle="#160202",W.fillRect(0,0,j,D),W.font=Cs(44),W.textBaseline="middle",W.fillStyle="#ffb52e";let ce=W.measureText(k).width;W.save(),W.scale(j/ce,1),W.fillText(k,0,35),W.restore(),W.fillStyle="rgba(0,0,0,.32)";for(let Be=0;Be<D;Be+=4)W.fillRect(0,Be,j,1.4)}));await Vr();let ie=df(n,we,Le,B);ie.M.forEach(k=>k.g.traverse(W=>W.layers.set(1))),n.traverse(k=>k.isLight&&k.layers.enable(1));let te=ff(t,n,r),Ce=0,qe=0,L=B(4)?i1(n,Ve,mt()?560:1e3,we):null,ne=B(4)?new Ss("#ffd27a",0,14,1.6):null;ne&&n.add(ne);let de=[],be=1.3,De=0,Oe=[["#ffb02e","#ff7a12"],["#ff3b2e","#ffb347"],["#2f8dff","#bfe0ff"],["#2fe27a","#ffe27a"],["#ff4fc3","#ffd0f0"],["#ffc94a","#fff0c0"]];function st(k,W){let j=mt()?90:170,D=Ve(0,0,0);for(let ce=0;ce<j;ce++){let Be=1-2*(ce+.5)/j,Re=ce*2.39996,ge=Math.sqrt(1-Be*Be),$e=(ce%3?5.6:3.1)*(.88+Math.random()*.24);D.set(Math.cos(Re)*ge*$e,Be*$e+.5,Math.sin(Re)*ge*$e*.55),L.jet(k,D,W[ce%3?0:1],1.3+Math.random()*.85,.085,2.2,.14)}ne.color.set(W[0]),ne.position.copy(k),ne.intensity=95}function _e(k){if(!L)return;if(me===4&&(!ye||ye.pose)&&Ae>0){if(be-=k,be<0){be=Ae<4?.6:.85+Math.random()*.8;let D=de.dernier=-(de.dernier||1),ce=D*en(1.9,h?2.7:3.3,Math.random());de.push({p:Ve(ce*.8,.1,-.9),x:ce,y:en(h?4:3.5,h?5.2:4.05,Math.random()),t:0,z:en(.4,1.3,Math.random()),c:Oe[Math.random()*Oe.length|0]})}if(Ae>1.2&&(Ae<4.6||(Ae-4.4)%5.2<1.9))for(De+=k*(mt()?95:170);De>1;){De--;let D=Math.random()<.5?-1:1;L.jet(Ve(D*(h?2.3:2.35),.05,-.95),Ve((Math.random()-.5)*1.1,6.3+Math.random()*2.4,(Math.random()-.5)*.8),Math.random()<.6?"#ffc65a":"#fff0c4",.75+Math.random()*.5,.055,8.5,.6)}}for(let j=de.length-1;j>=0;j--){let D=de[j];D.t+=k/.62;let ce=Rt(D.t),Be=1-(1-ce)*(1-ce),Re=en(D.p.x,D.x,Be),ge=en(.1,D.y,Be);for(let $e=0;$e<2;$e++)L.jet(Ve(Re,ge,en(-.9,D.z,Be)),Ve((Math.random()-.5)*.5,-.9-Math.random(),0),"#ffcf7a",.3+Math.random()*.2,.075,1,.3);D.t>=1&&(st(Ve(D.x,D.y,D.z),D.c),de.splice(j,1))}ne.intensity*=Math.pow(.004,k),L.maj(k)}function mt(){return innerWidth<768}let me=0,Ie=null,Mt=1;function kt(k){Ie=ls[k].part,R.material.map=Ie==="conf"?null:we,R.material.blending=Ie==="or"?Dn:Ts,R.material.depthWrite=Ie==="conf",R.material.needsUpdate=!0;let W=new ze;w.forEach((j,D)=>{W.set(Ie==="neige"?"#ffffff":Ie==="or"?"#ffb52e":Zs[D%6]),R.setColorAt(D,W)}),R.instanceColor.needsUpdate=!0}function on(k,W,j,D=1){if(kr)return;let ce=new ze;for(let Be=0;Be<W;Be++){let Re=Yt[et],ge=Math.random()*2*Ye,$e=Math.random()*2-1,xt=(2+Math.random()*6.5)*D;Re.p.copy(k),Re.v.set(Math.cos(ge)*Math.sqrt(1-$e*$e)*xt,Math.abs($e)*xt+1.8,Math.sin(ge)*Math.sqrt(1-$e*$e)*xt*.8+1),Re.r.set(ge,$e*3,0),Re.w.set(Math.random()*12-6,Math.random()*12-6,Math.random()*8),Re.l=1.9+Math.random()*1.3,Se.setColorAt(et,ce.set(j[Be%j.length])),et=(et+1)%It}Se.instanceColor.needsUpdate=!0}let bn=0,ye=null,Xr=1,Rs={x:0,y:0},ei=0,ti=0,fi=0,Ii={t:new ze(ls[0].table),r:new ze(ls[0].rim),b:0},Tn=null,Dt=new Ht,Qn=new Map;function qr(k,W){let j=Rt(W/.42),D=W-.42,ce=(1-j*j)*7.5,Be=1;return D>0&&(Be=1-Math.exp(-D*5.2)*Math.cos(D*17)*.36,ce=Math.max(0,Math.exp(-D*4)*Math.sin(D*11)*.35)),{y:ce,sq:Be}}function hs(k,W){V[k].forEach((j,D)=>{let ce=j.userData;if(j.visible=W>=0,j===oe)return;let Be=ce.dec;if(Be){let Zt=qr(j,W-Be.r),pn=Be.s;j.position.set(Be.x,Be.y+Zt.y,Be.z),j.scale.set(pn/Math.sqrt(Zt.sq),pn*Zt.sq,pn/Math.sqrt(Zt.sq)),j.rotation.set(0,Be.ry,Be.fl?Math.sin(bn*1.1+Be.x)*.05:0);return}let Re=qr(j,W-(D?.22:0)-(k===1?.55:0)),ge=j===nt?h?.88:.98:j===We?h?.84:.98:j===Fe?h?.82:.88:j===se?.62:j===Me?h?.88:.96:j===xe?.9:j===K?h?.8:.9:1,$e=0,xt=0;k===1&&($e=ce.x),j===Me&&($e=h?-.62:-.75),j===nt&&($e=h?-.98:-1.2),j===We&&($e=h?.95:1.12,xt=.3),j===K&&($e=h?1.2:1.3,xt=.25),j.position.set($e,Re.y+(j===K?.29:j===Me?.45:0),xt),j.scale.set(ge/Math.sqrt(Re.sq),ge*Re.sq,ge/Math.sqrt(Re.sq)),j.rotation.set(0,j===We?-.14:j===K?W*.7:k===1?-.3:j===Me||j===nt?.12:0,0),ce.corps&&Ja(j,ce,W-(k===1?.55:0),ge,$e,j===Me?.45:0)})}let mc={dodo:1.7,noel:1.15,bouffon:.85,champion:.95,an:.95,arbitre:.95};function Ja(k,W,j,D,ce,Be){let Re=mc[W.k],ge=Rt(j/Re),$e=W.k,xt=j-Re;k.visible=j>=0;let Zt=ce,pn=Be,An=0,En=0,Jn=1;if($e==="dodo"?(pn+=(1-ge)*(1-ge)*5.2,En=Math.sin(j*3.6)*.42*(1-ge),Zt+=Math.sin(j*3.6)*.8*(1-ge)):$e==="noel"?(Zt+=(1-Wi(ge))*6,pn+=Math.abs(Math.sin(j*8.2))*.55*(1-ge),En=.22*(1-ge),k.rotation.y=en(-1.1,-.3,Wi(ge))):$e==="bouffon"?(pn+=(1-ge*ge)*6,En=-(1-ge)*2*Ye*1.5):(pn+=4*ge*(1-ge)*2.3+(1-ge)*-.2,An=(1-ge)*-4.4,Zt+=(1-ge)*2.4,k.rotation.y=.12+(1-Wi(ge))*Ye*4),En){let Vn=1.8*D;Zt+=Math.sin(En)*Vn,pn+=Vn*(1-Math.cos(En))}xt>0&&(Jn=1-Math.exp(-xt*5)*Math.cos(xt*16)*($e==="dodo"?.12:.32)),W.arrive=xt,xt>0&&!W.touche_&&(W.touche_=1,xt<.2&&(on(Ve(ce,Be+.1,.35),$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?46:16,$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?["#ffc533","#fff","#ff8a00"]:["#ffffff"],$e!=="noel"&&$e!=="dodo"&&$e!=="bouffon"?.8:.32),fi=Math.max(fi,$e==="dodo"?.08:.35))),k.position.set(Zt,pn,An),k.rotation.z=En,k.scale.set(D/Math.sqrt(Jn),D*Jn,D/Math.sqrt(Jn))}let ni=Ve(0,2.05,.32);function gc(){let k=ye.de;if(ye.smash){fi=.5,V[k].forEach(W=>W.visible=!1),ft.length=0,on(Ve(0,2.6,2),It*.5|0,ye.vers===3?["#ffc533","#fff","#ff8a00"]:["#fff","#bfe9ff","#ffc533"],1.1),e.impact&&e.impact(ye.vers,{x:o*(h?.5:.74),y:l*.4},!0);return}fi=1,z=0,V[k].forEach(W=>{let j=W.userData;j.corps&&Z(j)}),pt.position.copy(ni),on(ni,It*.62|0,ye.vers===2?Zs:ye.vers===3?["#ffc533","#fff","#ff8a00"]:ye.vers===1?["#fff","#ffc533","#2e9e5b","#ff5a50"]:["#fff","#bfe9ff","#ffc533"]),V[k].forEach((W,j)=>{W===oe?(W.userData.pts.forEach(D=>{let ce=D.p.clone().sub(Ve(0,1.3,1.2)),Be=Math.max(.5,ce.length());ce.normalize().multiplyScalar(9.5/Be+2+Math.random()*3),D.v.set(ce.x*1.25,Math.abs(ce.y)+2.5+Math.random()*3.5,ce.z*1.1+(Math.random()-.6)*2)}),W.userData.boum=!0):k===0&&j===1?(W.visible=!1,on(Ve(0,.3,0),40,["#ffffff"],.7)):Qn.set(W,{v:Ve((ye.sens>0?1:-1)*(2.4+j),5.6+j,-7.5),w:Ve(-7-j*2,3+j*3,ye.sens>0?-6:6)})}),e.impact&&e.impact(ye.vers,Is(ni))}function Is(k){let W=k.clone().project(r);return{x:(W.x+1)/2*o,y:(1-W.y)/2*(l+c)-c}}let eu=k=>V[k];function $a(k,W=1){return ye||k===me?!1:(ye={de:me,vers:k,sens:W,t:0,hit:!1,pose:!1,smash:me>=2,dt:me>=2?.36:0},G(me),Tn=null,!0)}function A(){ye||Tn||(Tn={t:0,hit:!1},G(me))}function G(k){ni.set(k===5?nt.position.x:k===3?Me.position.x:k===1?oe.position.x:0,k===3?2.25:2.05,.32)}function ee(k,W){let j=W>0?-1:1,D=Ve(j*3.4,2.7,f*.62),ce=Ve(j*.95,.2,1.75),Be=ni;if(k<.42){let ge=k/.42;return Ve(en(D.x,ce.x,ge),en(D.y,ce.y,ge*ge),en(D.z,ce.z,ge))}if(k<.7){let ge=(k-.42)/.28;return Ve(en(ce.x,Be.x,ge),en(ce.y,Be.y,1-(1-ge)*(1-ge)),en(ce.z,Be.z,ge))}let Re=k-.7;return Ve(Be.x+j*3.4*Re,Be.y+5.2*Re-4.5*Re*Re,Be.z+7.5*Re)}function Z(k){k.bouche.visible=!1,k.ob.visible=!0,k.ob.scale.setScalar(1.35),k.yeux.forEach(W=>{W.li.rotation.x=-1.5,W.c.visible=!1,W.e.userData.scl.visible=W.li.visible=!0,W.pu.visible=!0,W.so.position.y=2.74})}let Q=Ve(0,0,0),Ee=Ve(0,0,0),He=Ve(0,0,0),Pe=[Ve(0,0,0),Ve(0,0,0)],Ue=null;function tt(k,W,j){let D=k.userData;if(!D.corps)return;let ce=D.k,Be=D.corps,Re=1-Math.pow(8e-4,j),ge=Math.sin,$e=ye?ye.smash&&!ye.pose?ye.t:-1:Tn?Tn.t:-1;D.coup*=Math.pow(.03,j),D.joie=Math.max(0,D.joie-j),D.reveil=Math.max(0,D.reveil-j),D.attente&&(D.attente-=j,D.attente<=0&&(D.attente=0,D.joie=1.3));let xt=ce==="dodo"&&!D.reveil,Zt=!!Ue&&($e<0?!(ye&&ye.hit):$e<.72),pn=0,An=0,En=0,Jn=1+ge(W*2.4)*.012,[Vn,Hn]=Pe;if(ce==="dodo"){An=ge(W*1.05)*.06+.05,En=.09+ge(W*1.05)*.025,Jn=1+ge(W*1.05)*.022;let Ge=ge(W*1.05)*.03;Vn.set(-.35,1+Ge,.86),Hn.set(.35,1+Ge,.86),D.reveil&&(An=0,En=-.06,Vn.set(-1.15,2.3,.5),Hn.set(1.15,2.3,.5))}else if(ce==="noel")An=ge(W*2.6)*.055,Vn.set(-.92,1.28+ge(W*2.6)*.03,.42),Hn.set(1.42+ge(W*7)*.2,2.62+Math.cos(W*7)*.05,.4);else if(ce==="bouffon")pn=Math.abs(ge(W*3.4))*.1,An=ge(W*3.4)*.07,Vn.set(-.95+ge(W*6.8)*.08,1.42+ge(W*6.8)*.13,.8),Hn.set(.95+ge(W*6.8)*.08,1.42-ge(W*6.8)*.13,.8);else if(ce==="an")An=ge(W*2.2)*.06,pn=Math.abs(ge(W*2.2))*.05,Vn.set(-1.3+ge(W*7)*.16,2.55+Math.cos(W*7)*.05,.5),Hn.set(1.28+ge(W*1.9)*.2,2.5+ge(W*2.7)*.12,.6);else if(ce==="arbitre"){An=ge(W*1.9)*.04-.02;let Ge=Ae<2.4?Math.abs(ge(W*15))*.24:ge(W*2.1)*.05;Vn.set(-1.25,1.95+ge(W*1.9)*.06,.55),Hn.set(1.22,2.3+Ge,.75),D.sifflet.rotation.z=ge(W*1.9)*.12}else{An=ge(W*1.8)*.035;let Ge=Math.abs(ge(W*3.2))*.2;Vn.set(-1.28,1.95+ge(W*1.8)*.05,.55),Hn.set(1.16,2.85+Ge,.4),D.noeud.rotation.z=ge(W*3)*.16,D.medaille.rotation.y=ge(W*1.6)*.35}D.arrive<0&&ce!=="dodo"&&(Vn.set(-1.35,2.75,.35),Hn.set(1.35,2.75,.35));let Wn=(Ae-4.4)%5.2;if(!Ue&&!D.joie&&!ye&&Ae>4.4&&!D.reveil)if(ce==="dodo")Wn<1.5?En+=.34*Wi(Wn/1.5):Wn<1.75&&(En-=.16,D.ouv=.55);else if(ce==="noel")Wn<.05&&(D.joie=1.3);else if(ce==="an")Wn<.05&&(D.joie=1.3,on(Ve(0,3.1,.4),44,["#ffc533","#fff","#ff5a4d","#7fa4ff"],.85),kr||dt.forEach((Ge,Jt)=>Ge.userData.bond=-Jt*.13));else if(ce==="bouffon"){if(Wn<.8){let Ge=Wn/.8;k.rotation.y+=2*Ye*(Ge<.5?2*Ge*Ge:1-2*(1-Ge)*(1-Ge)),pn+=ge(Ge*Ye)*.55}}else if(Wn<2.4){let Ge=Wn/2.4,Jt=Math.abs(ge(Ge*Ye*3));Vn.set(-1.2-.1*Jt,2.3+.35*Jt,.35),Hn.set(1.2+.1*Jt,2.3+.35*Jt,.35),An=ge(Ge*Ye*3)*.12,Jn+=.04*Jt,Wn<.05&&!D.eclat_&&(D.eclat_=1,on(Ve(k.position.x,2.8,.5),30,["#ffc533","#fff"],.6))}else D.eclat_=0;if($e>=0&&ce!=="dodo"){if($e>.28&&$e<.7){let Ge=Rt(($e-.28)/.3);En-=.36*Ge,An+=.22*Ge,Hn.set(1.5,2.75,-.35),Jn-=.06*Ge}else if($e>=.7&&$e<1.2){let Ge=1-Rt(($e-.7)/.5);En+=.55*Ge,An-=.3*Ge,Hn.set(.15,2,1.15),Jn+=.08*Ge}}if(D.joie){let Ge=Math.abs(ge((1.3-D.joie)*Ye/.65));pn+=Ge*.45*Math.min(1,D.joie*3),Jn+=(Ge-.5)*.07,Vn.set(-1.2,3+Ge*.15,.45),Hn.set(1.2,3+Ge*.15,.45)}if(Be.rotation.z+=(An-Be.rotation.z)*Math.min(1,Re*2.2),Be.rotation.x+=(En-Be.rotation.x)*Math.min(1,Re*3),Be.scale.set(1,Jn,1),Be.position.y=0,k.position.y+=pn,D.chapeau){let Ge=(Be.rotation.z+k.rotation.z-(D.pz||0))/Math.max(j,.004);D.pz=Be.rotation.z+k.rotation.z;let Jt=(k.position.y-(D.py||0))/Math.max(j,.004);D.py=k.position.y;let hn=Math.min(j,.033);D.sv=(D.sv||0)+(-(D.sp||0)*130-(D.sv||0)*8-Rt(Ge,-6,6)*9)*hn,D.sp=Rt((D.sp||0)+D.sv*hn,-.45,.45),D.sw=(D.sw||0)+(-(D.se||0)*160-(D.sw||0)*9-Rt(Jt,-9,9)*3.2)*hn,D.se=Rt((D.se||0)+D.sw*hn,-.22,.28),D.chapeau.rotation.z=(ce==="bouffon"?0:-.1)+D.sp,D.chapeau.scale.y=1+D.se}D.bout&&(D.bout.rotation.z=ge(W*2.2)*.09-Be.rotation.z*.8),D.pieds.forEach((Ge,Jt)=>{let hn=Jt?1:-1;Ge.rotation.x=D.joie?.35:ce==="bouffon"?Math.max(0,hn*ge(W*3.4))*.35:ce==="noel"&&Jt?Math.max(0,ge(W*5.2))*.22:0}),D.gt-=j,D.gt<0&&(D.gt=1.2+Math.random()*2,D.gi=Math.random()<.55?[0,0]:[(Math.random()-.5)*1.5,Math.random()-.4]);let re=ei?ei*1.2:D.gi[0],Qe=ei?ti:D.gi[1];ce==="bouffon"&&!ei&&(re=ge(W*2.3)*.7,Qe=.7),Ue&&(re=Rt((Ue.x-k.position.x)/1.6,-1),Qe=Rt((Ue.y-2.1)/1.4,-1)),D.g[0]+=(re-D.g[0])*Re*1.6,D.g[1]+=(Qe-D.g[1])*Re*1.6,D.bl-=j,D.bl<-.16&&(D.bl=1.6+Math.random()*3);let Qt=xt?0:1;!xt&&D.bl<0&&(Qt=Math.abs(D.bl+.08)/.08),D.ouv+=(Qt-D.ouv)*(D.bl<0?1:Math.min(1,Re*3));let Yi=ce==="champion"&&!D.joie&&!Zt?-1.02:-1.38,$n=D.joie>0;D.yeux.forEach(Ge=>{Ge.pu.position.set(Rt(D.g[0],-1)*.062,Rt(D.g[1],-1)*.07,0),Ge.li.rotation.x=en(Ye/2,Yi,D.ouv),Ge.li.parent.scale.z=en(.34,.47,Rt(D.ouv*3)),Ge.pu.visible=D.ouv>.2;let Jt=D.ouv<.12;Ge.c.visible=Jt,Ge.e.userData.scl.visible=Ge.li.visible=!Jt;let hn=Zt||D.reveil?.1:$n?.06:ce==="champion"?-.01:ge(W*.9)*.012;Ge.so.position.y+=(2.63+hn-(xt?.05:0)-Ge.so.position.y)*Math.min(1,Re*2.5),Ge.so.rotation.z=ce==="champion"&&!$n&&!Zt?Ge.x*.2:-Ge.x*(Zt||D.reveil?.16:.07)});let Li=xt||Zt||D.reveil>0;if(D.ob.visible=Li,D.bouche.visible=!Li,D.ob.scale.setScalar(xt?.62+ge(W*2.1)*.16:1),D.bouche.scale.set(1+($n?.08:0),($n?1.15:1)+ge(W*3.1)*.035,1),D.bulle){let Ge=W*.334%1,Jt=xt&&Ge<.9;D.bulle.visible=Jt;let hn=.25+Ge*1.35;D.bulle.scale.setScalar(hn),D.bulle.position.set(.13+hn*.16,1.74+hn*.05,.3+hn*.12)}D.doudou&&(D.doudou.visible=!D.reveil),D.cierge&&D.cierge.userData.maj(j),D.jongle&&D.jongle.forEach((Ge,Jt)=>{let hn=(W*.62+Jt/3)%1*2,Ps=hn<1,$s=Ps?hn:hn-1,xc=Ps?-1:1;Ge.visible=!D.joie,Ge.position.set(xc*en(.95,-.95,$s),1.62+4*$s*(1-$s)*(Ps?2.55:2.25),.85+ge($s*Ye)*(Ps?.35:.1)),Ge.rotation.x=W*5}),Be.updateMatrix(),D.mains.forEach((Ge,Jt)=>{let hn=Jt?1:-1;D.m[Jt].lerp(Pe[Jt],ce==="bouffon"&&!D.joie?1:Math.min(1,Re*2)),Ge.position.copy(D.m[Jt]),Ee.set(hn*.87,1.62,0).applyMatrix4(Be.matrix);let Ps=Math.max(.05,1.5-Ee.distanceTo(Ge.position));He.copy(Ee).add(Ge.position).multiplyScalar(.5),He.x+=hn*(.12+Ps*(ce==="dodo"&&xt?.1:.34)),He.y-=.1+Ps*.42,He.z+=.12;let $s=Ge.position.x-He.x,xc=Ge.position.y-He.y;Ge.rotation.z=ce==="champion"&&!Jt&&!D.joie?.12:Math.atan2(xc,$s)-Ye/2,ce==="dodo"&&xt&&(Ge.rotation.z=hn*.62),He.sub(Ee).add(Ee);let nu=Ge.rotation.z+Ye/2;D.arms[Jt].userData.maj(Ee,He,Ve(Ge.position.x-Math.cos(nu)*.24,Ge.position.y-Math.sin(nu)*.24,Ge.position.z))}),ei&&(k.rotation.y+=ei*.3),Ue&&(k.rotation.y+=Rt((Ue.x-k.position.x)/6,-.25,.25))}function ot(k,W,j){let D=oe.userData,ce=h?.92:1;if(!oe.visible)return;let Be=0;if(D.pts.forEach((Re,ge)=>{if(D.boum)Re.v.y-=15*W,Re.p.addScaledVector(Re.v,W),Re.p.y<.185&&Re.v.y<0&&Math.abs(Re.p.x+oe.position.x)<m&&Re.p.z>_&&Re.p.z<p&&(Re.p.y=.185,Re.v.y*=-.72,Re.v.x*=.92,Re.v.z*=.92);else{let $e=Rt((k-Re.d)/.6),xt=Re.a+j*.22,Zt=Math.hypot(Re.c.x,Re.c.z);Re.p.set(Math.cos(xt)*Zt,Re.c.y+(1-D_($e))*7,Math.sin(xt)*Zt)}Dt.position.copy(Re.p),Dt.scale.setScalar(!D.boum&&k<Re.d?0:Re.k>=0?1.06+.1*Math.sin(j*3+ge):1),Dt.rotation.set(0,0,0),Dt.updateMatrix(),D.m.setMatrixAt(ge,Dt.matrix)}),D.m.frustumCulled=!1,D.m.instanceMatrix.needsUpdate=!0,oe.position.x=D.x,oe.scale.setScalar(ce),D.boum)D.e.position.y+=W*6,D.e.rotation.z+=W*14,D.e.scale.multiplyScalar(.93);else{let Re=Rt((k-.95)/.5);D.e.position.set(0,.2+D.H+.5+(1-Wi(Re))*4,-.06),D.e.scale.setScalar(Re?Math.max(.01,Kh(Re))*1.05:.001),D.e.rotation.set(0,Math.sin(j*1.3)*.6,0)}}function Tt(k,W,j=0){o=k,l=W,c=j,h=k<700,t.setPixelRatio(Math.min(devicePixelRatio||1,h?1.8:1.3)*a),t.setSize(k,W+j,!1),r.aspect=k/W,f=h?17.9:k<1e3?11.2:9.25,h?r.setViewOffset(k,W,0,W*.3-j,k,W+j):r.setViewOffset(k,W,-k*(k<1e3?.215:.235),W*.075-j,k,W+j),r.updateProjectionMatrix(),te.taille(k,W,t.getPixelRatio(),h,j),Vt=3,he()}let Ae=9,_t=0,Vt=3,zt=k=>k.userData.arrive<-.1,Pt=0;function tn(k,W){k=Math.min(k,.05);let j=ye&&(ye.smash?ye.t>.7&&ye.t<.76:ye.hit&&ye.t<.86)?.2:1;Xr+=(j-Xr)*Math.min(1,k*(j<1?40:7));let D=k*Xr;bn+=D,kr||(Ae+=D,Pt+=D),ei+=(Rs.x-ei)*Math.min(1,k*5),ti+=(Rs.y-ti)*Math.min(1,k*5);let ce=null,Be=0;if(ye){ye.t+=D;let re=Be=ye.t;if(ce=ee(re,ye.sens),ye.smash&&re>=.7){ye.co||(ye.co=1,fi=.6,z=0,pt.position.copy(ni),on(ni,34,Zs,.8));let Qe=Rt((re-.7)/.36);r.getWorldDirection(Dt.position),ce=ni.clone().lerp(Dt.position.multiplyScalar(1.05).add(r.position),Math.pow(Qe,1.7))}!ye.sol&&re>.42&&(ye.sol=1,qt=0,vt.position.set(ce.x,.02,ce.z)),!ye.hit&&re>=.7+ye.dt&&(ye.hit=!0,gc()),!ye.pose&&re>=(ye.smash,1.12)&&(ye.pose=!0,me=ye.vers,Ae=0,V[me].forEach(Qe=>Qe.userData.touche_=0),oe.userData.boum&&me===1&&(oe.userData.boum=!1),me===1&&(oe.userData.boum=!1),kt(me)),re>2.5+ye.dt&&(V[ye.de].forEach(Qe=>{Qe.visible=!1,Qn.delete(Qe)}),ye.de===1&&(oe.userData.boum=!1),ye=null,e.fini&&e.fini(me))}if(Tn&&(Tn.t+=D,Be=Tn.t,ce=ee(Tn.t,1),!Tn.hit&&Tn.t>=.7&&(Tn.hit=!0,z=0,pt.position.copy(ni),fi=.45,V[me].forEach(re=>{let Qe=re.userData;Qe.corps&&(Qe.k==="dodo"?Qe.reveil=2.4:Qe.attente=.32)}),e.rally&&e.rally(),on(ni,40,Zs,.7),me===1&&oe.userData.pts.forEach(()=>{})),Tn.t>1.7&&(Tn=null)),Ue=ce&&Be<1.05?ce:null,ye&&ye.smash&&ye.hit&&(ce=null),it.visible=!!ce,ce){it.position.copy(ce);let re=Be,Qe=re>.4&&re<.5?.7:1;it.scale.set(1/Math.sqrt(Qe),Qe,1/Math.sqrt(Qe)),ye&&ye.smash&&re>.7&&it.scale.setScalar(1+3.2*Math.pow(Rt((re-.7)/.36),3)),ft.unshift(ce.clone())}else ft.length&&ft.pop();ft.length=Math.min(ft.length,16);for(let re=0;re<16;re++){let Qe=ft[re];Dt.position.copy(Qe||Ve(0,-90,0)),Dt.scale.setScalar(Qe?1-re/16:.001),Dt.rotation.set(0,0,0),Dt.updateMatrix(),Je.setMatrixAt(re,Dt.matrix)}(Je.visible=ft.length>0)&&(Je.instanceMatrix.needsUpdate=!0),(!ye||ye.pose)&&hs(me,Ae),ye&&!ye.hit&&hs(ye.de,9),ot(me===1&&(!ye||ye.pose||!ye.hit)?ye&&!ye.pose?9:Ae:9,D,Pt),Qn.forEach((re,Qe)=>{re.v.y-=9*D,Qe.position.addScaledVector(re.v,D),Qe.rotation.x+=re.w.x*D,Qe.rotation.y+=re.w.y*D,Qe.rotation.z+=re.w.z*D}),V.flat().forEach(re=>{re.visible&&!Qn.has(re)&&tt(re,bn,D||.001)}),K.visible&&!Qn.has(K)&&(K.position.y+=Math.sin(bn*2)*.03),Ne.forEach((re,Qe)=>{let Qt=(bn*.34+Qe/3)%1,Yi=me===0&&!Qn.has(U)&&!U.userData.reveil&&Ae>1.1;re.visible=Yi,re.position.set(1.05+Qt*.75+Math.sin(Qt*6+Qe)*.12,2.7+Qt*1.35,.5),re.scale.setScalar(.2+Qt*.38),re.material.opacity=Math.sin(Qt*Ye)*.95}),We.visible&&We.userData.maj&&(me===5&&Ae<.55&&(We.userData.ag=0),We.userData.maj(D)),kr||_e(D),B(4)&&dt.forEach((re,Qe)=>re.visible&&re.userData.ampoules(bn,me===4&&Ae<9?Rt((Ae-.75-Qe*.2)/.7):1)),me===4&&dt.forEach(re=>{let Qe=re.userData;Qe.bond===void 0||Qn.has(re)||(Qe.bond+=D*1.5,Qe.bond>=1?Qe.bond=void 0:Qe.bond>0&&(re.position.y+=Math.sin(Qe.bond*Ye)*.55))}),V[me].forEach(re=>{let Qe=re.userData;if(Qe.saut&&!Qn.has(re)){Qe.saut=Math.max(0,Qe.saut-D*1.25);let Qt=1-Qe.saut;re!==oe&&(re.position.y+=Math.sin(Qt*Ye)*1.1),Qe.tape==="pancarte"&&(re.position.z+=.62*Rt(Qt*7)*Rt((1-Qt)*5)),re.rotation.y+=Wi(Qt)*Ye*2*(re===K?2:1)}if(Qe.tape==="pancarte"&&!Qn.has(re)){let Qt=Ae>4.4?(Ae-4.4)%5.2:9,Yi=me===1||me===2||me===4;Qe.maj(Ae-Qe.dec.r,Qt,Yi?[2.8]:[.15,2.9]),Yi&&Qt<2&&(re.position.y+=[.66,1.3].reduce(($n,Li,Ge)=>$n+Math.sin(Rt((Qt-Li)/.3)*Ye)*(Ge?.05:.09),0))}Qe.dec&&Qe.dec.fl&&re.children.forEach((Qt,Yi)=>{if(!Qt.userData.gonfle)return;let $n=Qt.userData;$n.eclate>0&&($n.eclate-=D);let Li=$n.eclate>.6?0:$n.eclate>0?Kh(1-$n.eclate/.6):1,Ge=Math.max(.001,Li);Qt.scale.set(Ge,1.18*Ge,Ge)})});let Re=ls[ye&&ye.hit?ye.vers:me],ge=Math.min(1,D*4.5);d.color.lerp(Ii.t.set(Re.table),ge),N.color.lerp(Ii.r.set(Re.rim),ge),P.color.copy(N.color),I.color.lerp(Ii.r.set(Re.key),ge),Ii.b+=(Re.beam-Ii.b)*ge,$.forEach((re,Qe)=>{re.visible=Ii.b>.004,re.material.uniforms.o.value=Ii.b*(Qe<2?1:.7),re.material.uniforms.c.value.copy(Qe%2?N.color:I.color),re.rotation.z=(Qe%2?-1:1)*(.2+Math.sin(bn*.9+Qe*1.7)*.26),re.rotation.x=-.12+Math.cos(bn*.7+Qe)*.12});let $e=me===4?.75:V[me].some(re=>re.userData.joie>0)?1:Ae<2.4?.8:0;_t+=($e-_t)*Math.min(1,D*4),ie.maj(ye&&ye.hit&&!ye.pose&&!ye.smash?-1:me,ye&&ye.smash&&ye.hit&&!ye.pose?-1:Ae,ye&&ye.hit&&!ye.smash?{n:ye.de,q:ye.t-.7}:{n:-1,q:9},bn,D,_t),yt.forEach(({o:re,m:Qe})=>{let Qt=re.visible&&!Qn.has(re)&&!(re===oe&&oe.userData.boum);if(Qe.visible=Qt,!Qt)return;let Yi=re===Me?.455:.012,$n=Math.max(0,re.position.y-(re===Me?.45:re===K?.29:0)),Li=1/(1+$n*1.6),Ge=re===We?2.7:re===oe?3.6:re===K?1.9:re===se?1.25:1.95;Qe.position.set(re.position.x,Yi,re.position.z+.06),Qe.scale.set(Ge*(.7+.3*Li),Ge*.62*(.7+.3*Li),1),Qe.material.opacity=.5*Li*(re===Me&&zt(re)?0:1)}),z+=k,qt+=k,pt.visible=z<.7,vt.visible=qt<.5,pt.scale.setScalar(.3+Wi(Rt(z/.7))*6),pt.material.opacity=(1-Rt(z/.7))*.5,pt.quaternion.copy(r.quaternion),vt.scale.setScalar(.15+Wi(Rt(qt/.5))*1.1),vt.material.opacity=(1-Rt(qt/.5))*.8;let xt=!1;Yt.forEach((re,Qe)=>{re.l<=0&&re.z||(xt=!0,re.z=re.l<=0,re.l>0&&(re.l-=D,re.v.y-=6.5*D,re.v.multiplyScalar(1-1.1*D),re.p.addScaledVector(re.v,D),re.r.addScaledVector(re.w,D),re.p.y<.03&&Math.abs(re.p.x)<m&&re.p.z<p&&(re.p.y=.03,re.v.set(0,0,0),re.w.set(0,0,0),re.r.x=-Ye/2,re.r.y=0)),Dt.position.copy(re.p),Dt.rotation.set(re.r.x,re.r.y,re.r.z),Dt.scale.setScalar(re.l>0?Math.min(1.25,re.l*2.5):0),Dt.updateMatrix(),Se.setMatrixAt(Qe,Dt.matrix))}),(Se.visible=xt)&&(Se.instanceMatrix.needsUpdate=!0);let Zt=Ie==="neige",pn=Ie==="or";w.forEach((re,Qe)=>{re.p.y+=(pn?.28:-(Zt?.62:1.15))*re.v*D,re.p.x+=Math.sin(bn*.8+re.a)*.18*D,re.p.y<-1.2&&(re.p.y=8.5),re.p.y>8.6&&(re.p.y=-1),Dt.position.copy(re.p),Q.copy(re.p).project(r);let Qt=(1-Q.y)/2*(l+c)<c+4;Zt||pn?(Dt.quaternion.copy(r.quaternion),Dt.scale.setScalar((Zt?.075:.05)*re.s*(pn?.5+.7*Math.abs(Math.sin(bn*2+re.b)):1))):(Dt.rotation.set(bn*2.2*re.v+re.a,bn*1.6+re.b,re.a),Dt.scale.set(.15*re.s,.09*re.s,1)),Qt&&Dt.scale.setScalar(0),Dt.updateMatrix(),R.setMatrixAt(Qe,Dt.matrix)}),R.instanceMatrix.needsUpdate=!0,fi*=Math.pow(.02,k*1.6);let An=fi*.13,En=ye?Math.sin(Rt(ye.t/1.6)*Ye)*.9:0,Jn=h?1.95:1.86,Vn=1-Wi(Rt(Ae/1.9)),Hn=[-1,1,-1,1,1,1][me],Wn=ye&&!ye.pose?0:Vn;r.position.set(ei*1.15+Hn*Wn*3.1+Math.sin(Pt*.28)*.35+(Math.random()-.5)*An,Jn+1.05+ti*.45+Wn*(me===3?-1.1:.9)+Math.sin(Pt*.21)*.12+(Math.random()-.5)*An,f-En-Wn*1.3-Math.min(Ae,9)*.045),r.position.y+=qe*1.9,r.lookAt(0,Jn-qe*.7,0),r.rotateZ(Hn*Wn*.09);let tu=ye&&!ye.pose?0:Wi(Rt((Ae-1.25)/1.5));Ce+=((me===5?.7:me===3?1.15:me===2?.95:1.2)*tu-Ce)*Math.min(1,k*6),W||te.rendre(Ce,me===2?.35:.95,!!ye&&ye.smash&&ye.t>.62&&ye.t<1.5,Vt-- >0)}kt(0);function Ze(k,W){let j=!1;return V[me].forEach(D=>{if(j||D.userData.corps||!D.visible||Qn.has(D))return;let ce=D.userData;if(ce.dec&&ce.dec.fl){D.children.forEach(xt=>{if(j||!xt.userData.gonfle||xt.scale.x<.5)return;let Zt=Is(xt.getWorldPosition(Ve(0,0,0)));Math.hypot(Zt.x-k,Zt.y-W)<l*.085&&(j=!0,xt.userData.eclate=2.6,on(xt.getWorldPosition(Ve(0,0,0)),46,["#"+xt.material.color.getHexString(),"#ffffff"],.8))});return}let Be=ce.tape==="cadeau",Re=ce.tape==="chiffre"||ce.tape==="marqueur",ge=D===K?Ve(0,1.1,0):Be?Ve(0,.3,0):Re?Ve(0,.85,0):ce.tape==="pancarte"?Ve(0,.25,0):D===oe?Ve(0,1.5,0):null;if(!ge)return;let $e=Is(ge.add(D.position));Math.hypot($e.x-k,$e.y-W)<l*(D===oe?.2:D===K?.16:Re?.14:.075)&&(j=!0,ce.tape==="marqueur"?ce.ag=0:ce.saut=1,on(D.position.clone().add(Ve(0,D===oe?3.2:Be?.6:1.7,.3)),Be?40:60,D===K||Re?["#ffc533","#fff","#ff8a00"]:Zs,.85))}),j}let vn=k=>{V.flat().forEach(W=>W.visible=!1),me=k,Ae=9,kt(k),d.color.set(ls[k].table),N.color.set(ls[k].rim)};function Ct(k){vn(k),G(k),bn=Pt=20,Ae=8.6,ei=ti=0,V[k].forEach(W=>{let j=W.userData;j.corps&&(j.gt=j.bl=99,j.g=[0,0],j.gi=[0,0])});for(let W=0;W<40;W++)tn(1/60,!0);We.userData.maj&&(We.userData.ag=k===5&&!e.marque?9:0),Vt=3}let wn=5,nn=.7;function Js(k){return k=(k%(2*wn)+2*wn)%(2*wn),k>wn&&(k=2*wn-k),k<nn?k*k/(2*nn):k>wn-nn?wn-nn-(wn-k)*(wn-k)/(2*nn):k-nn/2}function Pi(k,W){Ct(k),Ae=12.1,kr=!0;let j=Js(W);for(;j>1e-6;){let D=Math.min(.03333333333333333,j);tn(D,!0),j-=D}kr=!1,Vt=3,V[k].forEach(D=>{let ce=D.userData;ce.corps&&(ce.gt=.6,ce.bl=1.4)})}function qi(){let k=V[me].find(ce=>ce.userData.corps),W=new _i().setFromObject(k),j=[1e9,1e9,-1e9,-1e9],D=new F;for(let ce=0;ce<8;ce++){D.set(ce&1?W.max.x:W.min.x,ce&2?W.max.y:W.min.y,ce&4?W.max.z:W.min.z);let Be=Is(D);j[0]=Math.min(j[0],Be.x),j[1]=Math.min(j[1],Be.y),j[2]=Math.max(j[2],Be.x),j[3]=Math.max(j[3],Be.y)}return j}async function At(){n.environment=await s;let k=[],W=[],j=[];n.children.forEach(Re=>{if(Re.isLight||Re===te.mir)return;let ge=0;Re.traverse($e=>{($e.isMesh||$e.isSprite)&&(ge|=$e.layers.mask)}),(ge&2?W:k).push(Re)});let D=async(Re,ge,$e)=>{for(let xt of Re)r.layers.set($e),t.setRenderTarget(ge),j.push(t.compileAsync(xt,r,n)),t.setRenderTarget(null),await Vr()};await D(W,te.A,1),await D(k,null,0),te.mir.visible&&await D(k,te.mir.getRenderTarget(),0),r.layers.set(0),await Promise.race([Promise.all(j),new Promise(Re=>setTimeout(Re,6e3))]);let ce=new Set;n.traverse(Re=>{[].concat(Re.material||[]).forEach(ge=>{for(let $e in ge){let xt=ge[$e];xt&&xt.isTexture&&!xt.isRenderTargetTexture&&xt.image&&ce.add(xt)}})}),j.length=0,await Promise.race([te.prets(),new Promise(Re=>setTimeout(Re,3e3))]);let Be=0;for(let Re of ce)t.initTexture(Re),++Be%2===0&&await Vr()}let Lt=t.getContext(),kn=Lt.getExtension("EXT_disjoint_timer_query_webgl2"),Ot=()=>{let k=performance.now();return Lt.readPixels(0,0,1,1,Lt.RGBA,Lt.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-k};function cn(k=1/60){if(!kn){let ce=Math.min(Ot(),Ot()),Be=performance.now();return tn(k),Ot(),Promise.resolve(Math.max(0,performance.now()-Be-ce))}let W=Lt.createQuery(),j=performance.now();Lt.beginQuery(kn.TIME_ELAPSED_EXT,W),tn(k),Lt.endQuery(kn.TIME_ELAPSED_EXT);let D=performance.now()-j;return new Promise(ce=>{let Be=0,Re=()=>{if(Lt.isContextLost()||++Be>50)return ce(99);if(!Lt.getQueryParameter(W,Lt.QUERY_RESULT_AVAILABLE))return setTimeout(Re,8);let ge=Lt.getQueryParameter(W,Lt.QUERY_RESULT)/1e6;Lt.deleteQuery(W),ce(Math.max(ge,D))};setTimeout(Re,8)})}let ii=0;function Ka(){return ii>=5?!1:(ii++===2&&!h?te.reflet=!1:a*=.86,Tt(o,l,c),!0)}return{info:()=>({...t.info.render,programmes:t.info.programs.length}),coins:k=>{te.coins=k,te.forme()},image:k=>{let W=te.gomme,j=te.x0;return te.gomme=!1,te.x0=0,tn(.001),te.gomme=W,te.x0=j,i.toDataURL("image/webp",k)},toucher:Ze,qualite:Ka,affiche:Ct,attente:Pi,boite:qi,chauffer:At,chrono:cn,async amorce(){await te.amorce(Vr);let k=me,W=[...new Set(q.map(j=>j))];if(W.length>1){for(let j of W){kt(j),R.visible=!0;let D=n.children.filter(ce=>!ce.isLight&&ce!==R&&ce.visible);D.forEach(ce=>ce.visible=!1),r.layers.set(0),t.render(n,r),te.mir.visible&&(t.setRenderTarget(te.mir.getRenderTarget()),t.render(n,r),t.setRenderTarget(null)),D.forEach(ce=>ce.visible=!0)}kt(k),r.layers.enable(3)}},defile:k=>qe=k,pas:tn,taille:Tt,aller:$a,servir:A,pointe:(k,W)=>{Rs.x=k,Rs.y=W},occupe:()=>!!ye,heros:()=>Is(Ve(me===5?nt.position.x:me===3?Me.position.x:me===1?se.position.x:0,me===1?1.3:me===3?2.2:1.9,0)),debut:k=>{V.flat().forEach(W=>{W.visible=!1,W.userData.touche_=0}),me=k,Ae=-.15,kt(k),d.color.set(ls[k].table),N.color.set(ls[k].rim),G(k)},fixer:vn,cur:()=>me}}window.TTR3D=function(i,e,t={}){let n=l=>i.querySelector(l),s=n("canvas"),r=getComputedStyle(n(".c3-t")),a=[r.fontWeight,r.fontFamily],o=async()=>{let l,c=0,h=0,f=!0,d=!1,u=null,m=0,_=0,p=0,g=B=>new Promise(X=>setTimeout(X,B)),v=t.rot||e.length,S=7,y=[...n(".c3-fo").children],T="cubic-bezier(.16,1,.3,1)",M=(B,X,J,oe)=>{let K=e.indexOf(B),U=y[c],se=y[K];if(c=K,h=0,t.texte(K),oe)return;let xe=Math.hypot(Math.max(X.x,i.clientWidth-X.x),Math.max(X.y,i.clientHeight-X.y))+20;J?n(".c3-ecl").animate([{opacity:1,clipPath:`circle(${xe}px at ${X.x}px ${X.y}px)`},{opacity:1,clipPath:`circle(0px at ${X.x}px ${X.y}px)`}],{duration:620,easing:"cubic-bezier(.5,0,.2,1)"}):(U.style.visibility="visible",se.animate([{clipPath:`circle(0px at ${X.x}px ${X.y}px)`},{clipPath:`circle(${xe}px at ${X.x}px ${X.y}px)`}],{duration:900,easing:T}).onfinish=()=>{y[c]!==U&&(U.style.visibility="hidden")}),[...n(".c3-tx").children].forEach((Me,le)=>Me.animate([{opacity:0,transform:"translateY(26px)"},{opacity:1,transform:"none"}],{duration:700,delay:120+le*80,easing:T,fill:"backwards"}))};try{l=await yf(s,{scenes:e,police:a,impact:M,marque:t.marque,fini(){}})}catch{i.classList.add("sans");return}let x=(B,X=1)=>{if(B=(B+e.length)%e.length,!(B===c||l.occupe())){if(d){l.fixer(e[B]),M(e[B],null,0,!0);for(let J=0;J<40;J++)l.pas(.03,J<39);return}l.aller(e[B],X)}},b=()=>{let B=i.clientWidth,X=i.clientHeight,J=s.offsetHeight-X,oe=getComputedStyle(i),K=le=>parseFloat(oe["border"+le+"Radius"])||0,U=K("TopLeft"),se=K("TopRight"),xe=K("BottomRight"),Me=K("BottomLeft");l.coins([U,se,xe,Me]),l.taille(B,X,J)};b();try{if(await l.chauffer(),await g(30),l.affiche(e[0]),await g(30),await l.amorce(),l.pas(1/60),await g(30),l.pas(1/60),!t.test){for(let X=0;X<4;X++){p=99;for(let J=0;J<3&&p>=9;J++)p=Math.min(p,await l.chrono()),await g(12);if(p<9||p===99)break;l.qualite()}l.affiche(e[0])}let B=t.test?null:i.c3an;if(B&&B.currentTime!==null){let X=B.currentTime;l.attente(e[0],X/1e3);let J=(B.currentTime-X)/1e3+.05;for(;J>0;)l.pas(Math.min(J,.033),!0),J-=.033}l.pas(1/60)}catch{i.classList.add("sans");return}addEventListener("resize",b),i.classList.add("pret"),new IntersectionObserver(B=>f=B[0].isIntersecting).observe(i),i.addEventListener("c3aller",B=>x(B.detail,B.detail>c?1:-1));let C=n(".c3-pz");C.hidden=!1,C.onclick=()=>{d=!d,i.classList.toggle("arret",d),C.setAttribute("aria-label",d?"Relancer l’animation":"Mettre l’animation en pause")};let E=B=>{let X=i.getBoundingClientRect();return{x:B.clientX-X.left,y:B.clientY-X.top,w:X.width,h:X.height}};if(i.addEventListener("pointermove",B=>{let X=E(B);l.pointe(X.x/X.w*2-1,1-X.y/X.h*2)}),i.addEventListener("pointerleave",()=>l.pointe(0,0)),i.addEventListener("pointerdown",B=>{B.target.closest("a,button")||(u=B.clientX,m=B.clientY)}),addEventListener("pointerup",B=>{if(u===null)return;let X=B.clientX-u,J=Math.hypot(X,B.clientY-m);if(u=null,v>1&&Math.abs(X)>40){x((c+(X<0?1:-1)+v)%v,X<0?1:-1);return}if(J>9||d)return;let oe=E(B),K=l.heros();Math.hypot(oe.x-K.x,oe.y-K.y)<Math.min(oe.w,oe.h)*.3?l.servir():l.toucher(oe.x,oe.y)}),addEventListener("pointercancel",()=>u=null),addEventListener("scroll",()=>{let B=i.getBoundingClientRect();l.defile(Math.min(1,Math.max(0,-B.top/B.height)))},{passive:!0}),t.test){window.__z={E:l,aller:x,pas:(B,X=1/60)=>{for(let J=0;J<B;J++)l.pas(X,J<B-1)}};return}setTimeout(()=>{!d&&f&&!l.occupe()&&l.servir()},1300);let I=1/60,N=1/60,P=0,O=0,H=0,$=0,V=0,q=99;(function B(X){if(!i.isConnected)return;requestAnimationFrame(B);let J=_?(X-_)/1e3:1/60;if(J<.0095&&_)return;if(_=X,!f||document.hidden||d){P=O=0;return}$+=J,$>1.5&&J<.12&&!V&&(P++,J>N*1.45&&O++,P===45&&(H=O>=4?H+1:Math.max(0,H-.5),P=O=0,H>=2&&(H=0,V=6,q=99))),I=Math.abs(J-I)<I*.3?I+(J-I)*.18:J,v>1&&!i.querySelector(":focus-visible")&&J<.2&&(h+=J)>S&&(h=0,x((c+1)%v));let oe=Math.min(Math.max(I,0),.05);V>1?(V--,l.chrono(oe).then(K=>{q=Math.min(q,K),V===1&&(V=0,q>=10&&q<99?($=.9,l.qualite()):$=-30)})):l.pas(oe)})(0)};Promise.race([document.fonts.load(a[0]+" 40px "+a[1],"TT ROSENAU 1"),new Promise(l=>setTimeout(l,900))]).then(o,o)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
