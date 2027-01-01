(()=>{var Vu=0,ah=1,Hu=2;var Ws=1,Wu=2,Fr=3,Es=0,Dn=1,jt=2,as=0,Cs=1,Nn=2,oh=3,lh=4,Ua=5;var Xs=100,Xu=101,qu=102,Yu=103,Zu=104,Fa=200,xl=201,Qu=202,Ju=203,ch=204,qs=205,$u=206,Ku=207,ju=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Uo=0,Fo=1,Oo=2,yr=3,Bo=4,zo=5,Go=6,ko=7,_l=0,ad=1,od=2,Hi=0,hh=1,uh=2,dh=3,fh=4,ph=5,mh=6,Oa=7;var gh=300,os=301,Rs=302,Ba=303,za=304,is=1e3,Bi=1001,Vo=1002,rn=1003,vl=1004;var xh=1005;var Yn=1006,ld=1007;var ls=1008;var jn=1009,_h=1010,vh=1011,Or=1012,yl=1013,Ii=1014,Qn=1015,An=1016,Ml=1017,Sl=1018,Ys=1020,yh=35902,Mh=35899,Sh=1021,bh=1022,Pi=1023,zi=1026,Wi=1027,bl=1028,Tl=1029,Is=1030,wl=1031;var Al=1033,Ga=33776,ka=33777,Va=33778,Ha=33779,El=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,Wa=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,Gl=37811,kl=37812,Vl=37813,Hl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Ql=37820,Jl=37821,$l=36492,Kl=36494,jl=36495,ec=36283,tc=36284,Xa=36285,nc=36286;var oa=2300,Ho=2301,Do=2302,Zc=2303,Qc=2400,Jc=2401,$c=2402;var cd=3200;var qa=0,hd=1,cs="",Rn="srgb",ks="srgb-linear",la="linear",Lt="srgb";var No=7680;var ud=519,dd=512,fd=513,pd=514,Th=515,md=516,gd=517,wh=518,Ah=519,Eh=35044;var Ch="300 es",fi=2e3,Mr=2001;function Tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wf.Float16Array=Float16Array);function Af(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=ca("canvas");return i.style.display="block",i}var su={},Sr=null;function ha(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function _d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=_d(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=_d(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in su||(su[e]=!0,ht(...i))}function vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[Uo]:Uo,[Oo]:Go,[Bo]:Bo,[yr]:zo,[Fo]:Fo,[Go]:Oo,[ko]:ko,[zo]:yr},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,ua=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Ef(i,e){return(i%e+e)%e}function Mc(i,e,t){return(1-t)*i+t*e}function ic(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nh=class Nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var ce=Nh,si=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*_;p<0&&(d=-d,u=-u,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,o=Math.sin(o*v)/S,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var U=Uh,Sc=new U,ru=new si,Fh=class Fh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],S=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*p+o*S+l*M,r[6]=a*m+o*y+l*x,r[1]=c*_+h*v+f*T,r[4]=c*p+h*S+f*M,r[7]=c*m+h*y+f*x,r[2]=d*_+u*v+g*T,r[5]=d*p+u*S+g*M,r[8]=d*m+u*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var xt=Fh,bc=new xt,au=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:e,whitePoint:n,transfer:la,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var At=Cf();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=ca("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rf=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var If=0,wc=new U,Zn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=Yn,a=ls,o=Pi,l=jn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ps(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=gh;Zn.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,T=(m+1)/2,M=(h+d)/4,x=(f+_)/4,b=(g+p)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var Dt=Oh,Xo=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gl=class gl{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,_=c*f;t[0]=d+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pf,e,Lf)}lookAt(e,t,n){let s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ps.crossVectors(n,ti),ps.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ps.crossVectors(n,ti)),ps.normalize(),to.crossVectors(ti,ps),s[0]=ps.x,s[4]=to.x,s[8]=ti.x,s[1]=ps.y,s[5]=to.y,s[9]=ti.y,s[2]=ps.z,s[6]=to.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],S=n[7],y=n[11],T=n[15],M=s[0],x=s[4],b=s[8],C=s[12],E=s[1],I=s[5],N=s[9],P=s[13],F=s[2],W=s[6],Q=s[10],V=s[14],q=s[3],O=s[7],X=s[11],j=s[15];return r[0]=a*M+o*E+l*F+c*q,r[4]=a*x+o*I+l*W+c*O,r[8]=a*b+o*N+l*Q+c*X,r[12]=a*C+o*P+l*V+c*j,r[1]=h*M+f*E+d*F+u*q,r[5]=h*x+f*I+d*W+u*O,r[9]=h*b+f*N+d*Q+u*X,r[13]=h*C+f*P+d*V+u*j,r[2]=g*M+_*E+p*F+m*q,r[6]=g*x+_*I+p*W+m*O,r[10]=g*b+_*N+p*Q+m*X,r[14]=g*C+_*P+p*V+m*j,r[3]=v*M+S*E+y*F+T*q,r[7]=v*x+S*I+y*W+T*O,r[11]=v*b+S*N+y*Q+T*X,r[15]=v*C+S*P+y*V+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],_=e[7],p=e[11],m=e[15],v=l*u-c*d,S=o*u-c*f,y=o*d-l*f,T=a*u-c*h,M=a*d-l*h,x=a*f-o*h;return t*(_*v-p*S+m*y)-n*(g*v-p*T+m*M)+s*(g*S-_*T+m*x)-r*(g*y-_*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=t*o-n*a,S=t*l-s*a,y=t*c-r*a,T=n*l-s*o,M=n*c-r*o,x=s*c-r*l,b=h*_-f*g,C=h*p-d*g,E=h*m-u*g,I=f*p-d*_,N=f*m-u*_,P=d*m-u*p,F=v*P-S*N+y*I+T*E-M*C+x*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return e[0]=(o*P-l*N+c*I)*W,e[1]=(s*N-n*P-r*I)*W,e[2]=(_*x-p*M+m*T)*W,e[3]=(d*M-f*x-u*T)*W,e[4]=(l*E-a*P-c*C)*W,e[5]=(t*P-s*E+r*C)*W,e[6]=(p*y-g*x-m*S)*W,e[7]=(h*x-d*y+u*S)*W,e[8]=(a*N-o*E+c*b)*W,e[9]=(n*E-t*N-r*b)*W,e[10]=(g*M-_*y+m*v)*W,e[11]=(f*y-h*M-u*v)*W,e[12]=(o*C-a*I-l*b)*W,e[13]=(t*I-n*C+s*b)*W,e[14]=(_*S-g*T-p*v)*W,e[15]=(h*T-f*S+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,_=a*h,p=a*f,m=o*f,v=l*c,S=l*h,y=l*f,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+S)*x,s[9]=(p-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,h=1/o,f=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===fi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gl.prototype.isMatrix4=!0;var Ct=gl,nr=new U,bi=new Ct,Pf=new U(0,0,0),Lf=new U(1,1,1),ps=new U,to=new U,ti=new U,lu=new Ct,cu=new si,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,hu=new U,ir=new si,$i=new Ct,no=new U,Qr=new U,Nf=new U,Uf=new si,uu=new U(1,0,0),du=new U(0,1,0),fu=new U(0,0,1),pu={type:"added"},Ff={type:"removed"},sr={type:"childadded",child:null},Ac={type:"childremoved",child:null},Ec=!0,Cc=!0,Gt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new mi,n=new si,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new xt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Qr,no,this.up):$i.lookAt(no,Qr,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ir.setFromRotationMatrix($i),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),sr.child=e,this.dispatchEvent(sr),sr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};Gt.DEFAULT_UP=new U(0,1,0);var tt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Ef(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Rc(a,r,e+1/3),this.g=Rc(a,r,e),this.b=Rc(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return At.workingToColorSpace(On.copy(this),e),Math.round(St(On.r*255,0,255))*65536+Math.round(St(On.g*255,0,255))*256+Math.round(St(On.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Rn){At.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Fs),Ti.s===0&&(Ti.h=Fs.h),Fs.s===0&&(Fs.h=Ti.h);let n=Mc(Ti.h,Fs.h,t),s=Mc(Ti.s,Fs.s,t),r=Mc(Ti.l,Fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Fe;Fe.NAMES=bd;var ki=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new U,Ki=new U,Ic=new U,ji=new U,rr=new U,ar=new U,mu=new U,Pc=new U,Lc=new U,Dc=new U,Nc=new Dt,Uc=new Dt,Fc=new Dt,wr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),Ki.subVectors(n,t),Ic.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ki),l=wi.dot(Ic),c=Ki.dot(Ki),h=Ki.dot(Ic),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),Ki.subVectors(e,t),wi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),wi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),Pc.subVectors(e,n);let l=rr.dot(Pc),c=ar.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,s);let h=rr.dot(Lc),f=ar.dot(Lc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rr,a);Dc.subVectors(e,r);let u=rr.dot(Dc),g=ar.dot(Dc);if(g>=0&&u<=g)return t.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ar,o);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return mu.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(mu,o);let m=1/(p+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Jr),so.subVectors(this.max,Jr),or.subVectors(e.a,Jr),lr.subVectors(e.b,Jr),cr.subVectors(e.c,Jr),!Oc(Bf,or,lr,cr,so)))return!1;ms.subVectors(lr,or),gs.subVectors(cr,lr),Os.subVectors(or,cr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return Oc(t,or,lr,cr,so)?(ro.crossVectors(ms,gs),t=[ro.x,ro.y,ro.z],Oc(t,or,lr,cr,so)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],Ai=new U,io=new gi,or=new U,lr=new U,cr=new U,ms=new U,gs=new U,Os=new U,Jr=new U,so=new U,ro=new U,Bs=new U,Bf=[1,0,0,0,1,0,0,0,1];function Oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new U,ao=new ce,zf=0,hn=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.array)}};var Ar=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new gi,$r=new U,Bc=new U,_s=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Bc)),this.expandByPoint($r.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kf=0,di=new Ct,zc=new Gt,hr=new U,ni=new gi,Kr=new gi,Fi=new U,oo=new U,lo=new U,Bt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tf(e)?Er:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,ni.min),lo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(ni.min,Kr.min),lo.addVectors(ni.max,Kr.max),ni.expandByPoint(oo),ni.expandByPoint(lo)):(ni.expandByPoint(Kr.min),ni.expandByPoint(Kr.max))}ni.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fi.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),Fi.add(hr)),s=Math.max(s,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let h=new U,f=new U,d=new U,u=new ce,g=new ce,_=new ce,p=new U,m=new U;function v(C,E,I){c[C]=c[E]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,C),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),f.sub(h),d.sub(h),g.sub(u),_.sub(u);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(N),o[C].add(p),o[E].add(p),o[I].add(p),l[C].add(m),l[E].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,E=S.length;C<E;++C){let I=S[C],N=I.start,P=I.count;for(let F=N,W=Math.min(e.count,N+P);F<W;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new U,T=new U,M=new U,x=new U;function b(C){M.fromBufferAttribute(s,C),x.copy(M);let E=o[C];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,E);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,E=n.count;C<E;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new hn(d,h,f)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new U,Cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.data.array)}},Gc=new U,Vf=new U,Hf=new xt,ii=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,Vi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Cs,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=qs,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rr=class extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,jr=new U,dr=new U,fr=new U,pr=new ce,ea=new ce,Td=new Ct,co=new U,ta=new U,ho=new U,xu=new ce,kc=new ce,_u=new ce,ma=class extends Gt{constructor(e=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pa(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Cr(n,3,0,!1)),ur.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Td.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(co.set(-.5,-.5,0),fr,a,dr,s,r),uo(ta.set(.5,-.5,0),fr,a,dr,s,r),uo(ho.set(.5,.5,0),fr,a,dr,s,r),xu.set(0,0),kc.set(1,0),_u.set(1,1);let o=e.ray.intersectTriangle(co,ta,ho,!1,jr);if(o===null&&(uo(ta.set(-.5,.5,0),fr,a,dr,s,r),kc.set(0,1),o=e.ray.intersectTriangle(co,ho,ta,!1,jr),o===null))return;let l=e.ray.origin.distanceTo(jr);l<e.near||l>e.far||t.push({distance:l,point:jr.clone(),uv:wr.getInterpolation(jr,co,ta,ho,xu,kc,_u,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uo(i,e,t,n,s,r){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*pr.x-s*pr.y,ea.y=s*pr.x+r*pr.y):ea.copy(pr),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(Td)}var ts=new U,Vc=new U,fo=new U,po=new U,Yo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vc).addScaledVector(fo,d),u}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,C,E,I,N,P,F,W,Q,V,q;if(y>=T&&y>=M?(C=l,N=f,W=g,q=m,l>=0?(x=c,b=h,E=d,I=u,P=_,F=p,Q=v,V=S):(x=h,b=c,E=u,I=d,P=p,F=_,Q=S,V=v)):T>=M?(C=c,N=d,W=_,q=v,c>=0?(x=h,b=l,E=u,I=f,P=p,F=g,Q=S,V=m):(x=l,b=h,E=f,I=u,P=g,F=p,Q=m,V=S)):(C=h,N=u,W=p,q=S,h>=0?(x=l,b=c,E=f,I=d,P=g,F=_,Q=m,V=v):(x=c,b=l,E=d,I=f,P=_,F=g,Q=v,V=m)),C===0)return null;let O=x/C,X=b/C,j=1/C,ie=E-O*N,Te=I-X*N,B=P-O*W,J=F-X*W,he=Q-O*q,_e=V-X*q,ue=he*J-_e*B,be=ie*_e-Te*he,nt=B*Te-J*ie;if(s){if(ue<0||be<0||nt<0)return null}else if((ue<0||be<0||nt<0)&&(ue>0||be>0||nt>0))return null;let Le=ue+be+nt;if(Le===0)return null;let st=j*(ue*N+be*W+nt*q);return(Le>0?st<0:st>0)?null:this.at(st/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vu=new Ct,zs=new Yo,mo=new _s,yu=new U,go=new U,xo=new U,_o=new U,Mu=new U,Su=new U,bu=new U,vo=new ce,yo=new ce,Mo=new ce,Hc=new Dt,So=new Dt,Tu=new U,bo=new U,pe=class extends Gt{constructor(e=new Bt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){So.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Hc.fromBufferAttribute(a[c],t),o?So.addScaledVector(Hc,f):So.addScaledVector(Hc.sub(n),f))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(mo.containsPoint(zs.origin)===!1&&(zs.intersectSphere(mo,yu)===null||zs.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),zs.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=To(this,m,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let v=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=To(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let M=y,x=y+1,b=y+2;s=To(this,m,e,n,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,m=_;p<m;p+=3){let v=p,S=p+1,y=p+2;s=To(this,a,e,n,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xf(i,e,t,n,s,r,a,o){let l;if(e.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bo);return c<t.near||c>t.far?null:{distance:c,point:bo.clone(),object:i}}function To(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,xo),i.getVertexAttribute("position",c,_o);let h=Xf(i,e,t,n,go,xo,_o,Tu);if(h){let f=new U;wr.getBarycoord(Tu,go,xo,_o,f),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",c,Mo),h.uv=new ce().addScaledVector(vo,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",c,Mo),h.uv1=new ce().addScaledVector(vo,f.x).addScaledVector(yo,f.y).addScaledVector(Mo,f.z)),a&&(i.getVertexAttribute("normal",o,Mu),i.getVertexAttribute("normal",l,Su),i.getVertexAttribute("normal",c,bu),h.normal=new U().addScaledVector(Mu,f.x).addScaledVector(Su,f.y).addScaledVector(bu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};wr.getNormal(go,xo,_o,d.normal),h.face=d,h.barycoord=f}return h}var ga=class extends Zn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new Ct,wu=new Ct,wo=[],Au=new gi,qf=new Ct,na=new pe,ia=new _s,an=class extends pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Au.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),ia.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),wu.multiplyMatrices(n,mr),na.matrixWorld=wu,na.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,bl,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new _s,Yf=new ce(.5,.5),Ao=new U,vs=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],p=r[10],m=r[11],v=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-g,T-v).normalize(),s[1].setComponents(c+a,u+h,m+g,T+v).normalize(),s[2].setComponents(c+o,u+f,m+_,T+S).normalize(),s[3].setComponents(c-o,u-f,m-_,T-S).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,u-d,m-p,T-y).normalize();else if(s[4].setComponents(c-l,u-d,m-p,T-y).normalize(),t===fi)s[5].setComponents(c+l,u+d,m+p,T+y).normalize();else if(t===Mr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Yf.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new Ct,Zo=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xa=class extends Zn{constructor(e=[],t=os,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ci=class extends Zn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Zn{constructor(e,t,n=Ii,s,r,a,o=rn,l=rn,c,h=zi,f=1){if(h!==zi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_a=class extends ss{constructor(e,t=Ii,n=os,s,r,a=rn,o=rn,l,c=zi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},va=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function g(_,p,m,v,S,y,T,M,x,b,C){let E=y/x,I=T/b,N=y/2,P=T/2,F=M/2,W=x+1,Q=b+1,V=0,q=0,O=new U;for(let X=0;X<Q;X++){let j=X*I-P;for(let ie=0;ie<W;ie++){let Te=ie*E-N;O[_]=Te*v,O[p]=j*S,O[m]=F,c.push(O.x,O.y,O.z),O[_]=0,O[p]=0,O[m]=M>0?1:-1,h.push(O.x,O.y,O.z),f.push(ie/x),f.push(1-X/b),V+=1}}for(let X=0;X<b;X++)for(let j=0;j<x;j++){let ie=d+j+W*X,Te=d+j+W*(X+1),B=d+(j+1)+W*(X+1),J=d+(j+1)+W*X;l.push(ie,Te,J),l.push(Te,B,J),q+=6}o.addGroup(u,q,C),u+=q,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ys=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,d=t,u=2*f+d,g=n*2+r,_=s+1,p=new U,m=new U;for(let v=0;v<=g;v++){let S=0,y=0,T=0,M=0;if(v<=n){let C=v/n,E=C*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),M=-e*Math.cos(E),S=C*f}else if(v<=n+r){let C=(v-n)/r;y=-h+C*t,T=e,M=0,S=f+C*d}else{let C=(v-n-r)/n,E=C*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),M=e*Math.sin(E),S=f+d+C*f}let x=Math.max(0,Math.min(1,S/u)),b=0;v===0?b=-.5/s:v===g&&(b=.5/s);for(let C=0;C<=s;C++){let E=C/s,I=E*Math.PI*2,N=Math.sin(I),P=Math.cos(I);m.x=-T*P,m.y=y,m.z=T*N,o.push(m.x,m.y,m.z),p.set(-T*P,M,T*N),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+b,x)}if(v>0){let C=(v-1)*_;for(let E=0;E<s;E++){let I=C+E,N=C+E+1,P=v*_+E,F=v*_+E+1;a.push(I,N,P),a.push(N,F,P)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ri=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,_=[],p=n/2,m=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function v(){let y=new U,T=new U,M=0,x=(t-e)/n;for(let b=0;b<=r;b++){let C=[],E=b/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,F=P*l+o,W=Math.sin(F),Q=Math.cos(F);T.x=I*W,T.y=-E*n+p,T.z=I*Q,f.push(T.x,T.y,T.z),y.set(W,x,Q).normalize(),d.push(y.x,y.y,y.z),u.push(P,1-E),C.push(g++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let E=_[C][b],I=_[C+1][b],N=_[C+1][b+1],P=_[C][b+1];(e>0||C!==0)&&(h.push(E,I,P),M+=3),(t>0||C!==r-1)&&(h.push(I,N,P),M+=3)}c.addGroup(m,M,0),m+=M}function S(y){let T=g,M=new ce,x=new U,b=0,C=y===!0?e:t,E=y===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let F=N/s*l+o,W=Math.cos(F),Q=Math.sin(F);x.x=C*Q,x.y=p*E,x.z=C*W,f.push(x.x,x.y,x.z),d.push(0,E,0),M.x=W*.5+.5,M.y=Q*.5*E+.5,u.push(M.x,M.y),g++}for(let N=0;N<s;N++){let P=T+N,F=I+N;y===!0?h.push(F,F+1,P):h.push(F+1,F,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends Bn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qo=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new U,y=new U,T=new U;for(let M=0;M<t.length;M+=3)u(t[M+0],S),u(t[M+1],y),u(t[M+2],T),l(S,y,T,v)}function l(v,S,y,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let C=v.clone().lerp(y,b/M),E=S.clone().lerp(y,b/M),I=M-b;for(let N=0;N<=I;N++)N===0&&b===M?x[b][N]=C:x[b][N]=C.clone().lerp(E,N/I)}for(let b=0;b<M;b++)for(let C=0;C<2*(M-b)-1;C++){let E=Math.floor(C/2);C%2===0?(d(x[b][E+1]),d(x[b+1][E]),d(x[b][E])):(d(x[b][E+1]),d(x[b+1][E+1]),d(x[b+1][E]))}}function c(v){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(y,1-T)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],T=a[v+4],M=Math.max(S,y,T),x=Math.min(S,y,T);M>.9&&x<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let v=new U,S=new U,y=new U,T=new U,M=new ce,x=new ce,b=new ce;for(let C=0,E=0;C<r.length;C+=9,E+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),T.copy(v).add(S).add(y).divideScalar(3);let I=p(T);_(M,E+0,v,I),_(x,E+2,S,I),_(b,E+4,y,I)}}function _(v,S,y,T){T<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Ct;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(St(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(St(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends Pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Cu=new U,Ru=new U,Wc=new Rh,Xc=new Rh,qc=new Rh,Vs=class extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),c=Ru);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Wc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,p),Xc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,p),qc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Xc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),qc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Wc.calc(l),Xc.calc(l),qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Zf(i,e){let t=1-i;return t*t*e}function Qf(i,e){return 2*(1-i)*i*e}function Jf(i,e){return i*i*e}function ra(i,e,t,n){return Zf(i,e)+Qf(i,t)+Jf(i,n)}function $f(i,e){let t=1-i;return t*t*t*e}function Kf(i,e){let t=1-i;return 3*t*t*i*e}function jf(i,e){return 3*(1-i)*i*i*e}function ep(i,e){return i*i*i*e}function aa(i,e,t,n,s){return $f(i,e)+Kf(i,t)+jf(i,n)+ep(i,s)}var ya=class extends ri{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends ri{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y),aa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ri{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ri{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ri{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends ri{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y),ra(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,l.x,c.x,h.x,f.x),Iu(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Vs,CubicBezierCurve:ya,CubicBezierCurve3:$o,EllipseCurve:Pr,LineCurve:Ma,LineCurve3:Ko,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:jo,SplineCurve:ba}),el=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sa(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ya(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Pr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zn=class extends rs{constructor(e){super(e),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};function tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ap(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ta(r,a,t,o,l,c,0),a}function wd(i,e,t,n,s){let r;if(s===xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&Lr(r,r.next)&&(Aa(r),r=r.next),r}function Hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lr(t,t.next)||sn(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&up(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ip(i,n,s,r):np(i)){e.push(l.i,i.i,c.i),Aa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sp(Hs(i),e),Ta(i,e,t,n,s,r,2)):a===2&&rp(i,e,t,n,s,r):Ta(Hs(i),e,t,n,s,r,1);break}}}function np(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&sa(s,o,r,l,a,c,g.x,g.y)&&sn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),_=Math.max(o,l,c),p=Math.max(h,f,d),m=jc(u,g,e,t,n),v=jc(_,p,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=m&&y&&y.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&sa(o,h,l,f,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&sa(o,h,l,f,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&sa(o,h,l,f,c,d,S.x,S.y)&&sn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&sa(o,h,l,f,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lr(n,s)&&Ed(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Aa(t),Aa(t.next),t=i=s),t=t.next}while(t!==i);return Hs(t)}function rp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pp(a,o)){let l=Cd(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Ta(a,e,t,n,s,r,0),Ta(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ap(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=wd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fp(c))}s.sort(op);for(let r=0;r<s.length;r++)t=lp(s[r],t);return t}function op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lp(i,e){let t=cp(i,e);if(!t)return e;let n=Cd(t,i);return Hs(n,n.next),Hs(t,t.next)}function cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Lr(i,t))return t;do{if(Lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ad(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&hp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function hp(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function up(i,e,t,n){let s=i;do s.z===0&&(s.z=jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ad(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ad(i,e,t,n,s,r,a,o)}function pp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mp(i,e)&&(wa(i,e)&&wa(e,i)&&gp(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Lr(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lr(i,e){return i.x===e.x&&i.y===e.y}function Ed(i,e,t,n){let s=Co(sn(i,e,t)),r=Co(sn(i,e,n)),a=Co(sn(t,n,i)),o=Co(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||a===0&&Eo(t,i,n)||o===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Co(i){return i>0?1:i<0?-1:0}function mp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function gp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cd(i,e){let t=eh(i.i,i.x,i.y),n=eh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pu(i,e,t,n){let s=eh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var th=class{static triangulate(e,t,n=2){return tp(e,t,n)}},Ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lu(e),Du(n,e);let a=e.length;t.forEach(Lu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Du(n,t[l]);let o=th.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Du(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ai=class i extends Bt{constructor(e=new zn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_p,S,y=!1,T,M,x,b;if(m){S=m.getSpacedPoints(h),y=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,le),M=new U,x=new U,b=new U}d||(p=0,u=0,g=0,_=0);let C=o.extractPoints(c),E=C.shape,I=C.holes;!Ei.isClockWise(E)&&(E=E.reverse());for(let le=0,we=I.length;le<we;le++){let ve=I[le];Ei.isClockWise(ve)&&(I[le]=ve.reverse())}function P(le){let ve=10000000000000001e-36,He=le[0];for(let Ue=1;Ue<=le.length;Ue++){let rt=Ue%le.length,$e=le[rt],pt=$e.x-He.x,mt=$e.y-He.y,vt=pt*pt+mt*mt,z=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(He.x),Math.abs(He.y)),Xt=ve*z*z;if(vt<=Xt){le.splice(rt,1),Ue--;continue}He=$e}}P(E),I.forEach(P);let F=I.length,W=E;for(let le=0;le<F;le++){let we=I[le];E=E.concat(we)}function Q(le,we,ve){return we||ot("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,ve)}let V=E.length;function q(le,we,ve){let He,Ue,rt,$e=le.x-we.x,pt=le.y-we.y,mt=ve.x-le.x,vt=ve.y-le.y,z=$e*$e+pt*pt,Xt=$e*vt-pt*mt;if(Math.abs(Xt)>Number.EPSILON){let yt=Math.sqrt(z),It=Math.sqrt(mt*mt+vt*vt),ye=we.x-pt/yt,qt=we.y+$e/yt,it=ve.x-vt/It,lt=ve.y+mt/It,R=((it-ye)*vt-(lt-qt)*mt)/($e*vt-pt*mt);He=ye+$e*R-le.x,Ue=qt+pt*R-le.y;let w=He*He+Ue*Ue;if(w<=2)return new ce(He,Ue);rt=Math.sqrt(w/2)}else{let yt=!1;$e>Number.EPSILON?mt>Number.EPSILON&&(yt=!0):$e<-Number.EPSILON?mt<-Number.EPSILON&&(yt=!0):Math.sign(pt)===Math.sign(vt)&&(yt=!0),yt?(He=-pt,Ue=$e,rt=Math.sqrt(z)):(He=$e,Ue=pt,rt=Math.sqrt(z/2))}return new ce(He/rt,Ue/rt)}let O=[];for(let le=0,we=W.length,ve=we-1,He=le+1;le<we;le++,ve++,He++)ve===we&&(ve=0),He===we&&(He=0),O[le]=q(W[le],W[ve],W[He]);let X=[],j,ie=O.concat();for(let le=0,we=F;le<we;le++){let ve=I[le];j=[];for(let He=0,Ue=ve.length,rt=Ue-1,$e=He+1;He<Ue;He++,rt++,$e++)rt===Ue&&(rt=0),$e===Ue&&($e=0),j[He]=q(ve[He],ve[rt],ve[$e]);X.push(j),ie=ie.concat(j)}let Te;if(p===0)Te=Ei.triangulateShape(W,I);else{let le=[],we=[];for(let ve=0;ve<p;ve++){let He=ve/p,Ue=u*Math.cos(He*Math.PI/2),rt=g*Math.sin(He*Math.PI/2)+_;for(let $e=0,pt=W.length;$e<pt;$e++){let mt=Q(W[$e],O[$e],rt);be(mt.x,mt.y,-Ue),He===0&&le.push(mt)}for(let $e=0,pt=F;$e<pt;$e++){let mt=I[$e];j=X[$e];let vt=[];for(let z=0,Xt=mt.length;z<Xt;z++){let yt=Q(mt[z],j[z],rt);be(yt.x,yt.y,-Ue),He===0&&vt.push(yt)}He===0&&we.push(vt)}}Te=Ei.triangulateShape(le,we)}let B=Te.length,J=g+_;for(let le=0;le<V;le++){let we=d?Q(E[le],ie[le],J):E[le];y?(x.copy(T.normals[0]).multiplyScalar(we.x),M.copy(T.binormals[0]).multiplyScalar(we.y),b.copy(S[0]).add(x).add(M),be(b.x,b.y,b.z)):be(we.x,we.y,0)}for(let le=1;le<=h;le++)for(let we=0;we<V;we++){let ve=d?Q(E[we],ie[we],J):E[we];y?(x.copy(T.normals[le]).multiplyScalar(ve.x),M.copy(T.binormals[le]).multiplyScalar(ve.y),b.copy(S[le]).add(x).add(M),be(b.x,b.y,b.z)):be(ve.x,ve.y,f/h*le)}for(let le=p-1;le>=0;le--){let we=le/p,ve=u*Math.cos(we*Math.PI/2),He=g*Math.sin(we*Math.PI/2)+_;for(let Ue=0,rt=W.length;Ue<rt;Ue++){let $e=Q(W[Ue],O[Ue],He);be($e.x,$e.y,f+ve)}for(let Ue=0,rt=I.length;Ue<rt;Ue++){let $e=I[Ue];j=X[Ue];for(let pt=0,mt=$e.length;pt<mt;pt++){let vt=Q($e[pt],j[pt],He);y?be(vt.x,vt.y+S[h-1].y,S[h-1].x+ve):be(vt.x,vt.y,f+ve)}}}he(),_e();function he(){let le=s.length/3;if(d){let we=0,ve=V*we;for(let He=0;He<B;He++){let Ue=Te[He];nt(Ue[2]+ve,Ue[1]+ve,Ue[0]+ve)}we=h+p*2,ve=V*we;for(let He=0;He<B;He++){let Ue=Te[He];nt(Ue[0]+ve,Ue[1]+ve,Ue[2]+ve)}}else{for(let we=0;we<B;we++){let ve=Te[we];nt(ve[2],ve[1],ve[0])}for(let we=0;we<B;we++){let ve=Te[we];nt(ve[0]+V*h,ve[1]+V*h,ve[2]+V*h)}}n.addGroup(le,s.length/3-le,0)}function _e(){let le=s.length/3,we=0;ue(W,we),we+=W.length;for(let ve=0,He=I.length;ve<He;ve++){let Ue=I[ve];ue(Ue,we),we+=Ue.length}n.addGroup(le,s.length/3-le,1)}function ue(le,we){let ve=le.length;for(;--ve>=0;){let He=ve,Ue=ve-1;Ue<0&&(Ue=le.length-1);for(let rt=0,$e=h+p*2;rt<$e;rt++){let pt=V*rt,mt=V*(rt+1),vt=we+He+pt,z=we+Ue+pt,Xt=we+Ue+mt,yt=we+He+mt;Le(vt,z,Xt,yt)}}}function be(le,we,ve){l.push(le),l.push(we),l.push(ve)}function nt(le,we,ve){st(le),st(we),st(ve);let He=s.length/3,Ue=v.generateTopUV(n,s,He-3,He-2,He-1);ft(Ue[0]),ft(Ue[1]),ft(Ue[2])}function Le(le,we,ve,He){st(le),st(we),st(He),st(we),st(ve),st(He);let Ue=s.length/3,rt=v.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);ft(rt[0]),ft(rt[1]),ft(rt[3]),ft(rt[1]),ft(rt[2]),ft(rt[3])}function st(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function ft(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kc[s.type]().fromJSON(s)),new i(n,e.options)}},_p={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],_=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-f),new ce(d,1-g),new ce(_,1-m)]:[new ce(o,1-l),new ce(h,1-f),new ce(u,1-g),new ce(p,1-m)]}};function vp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ms=class i extends Qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ss=class i extends Bt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new U,d=new ce,u=new U,g=new U,_=new U,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=t;v++){let S=n+v*h*s,y=Math.sin(S),T=Math.cos(S);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*T,a.push(f.x,f.y,f.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let x=l[3*M+0]*y,b=l[3*M+1],C=l[3*M+0]*T;c.push(x,b,C)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,T=y,M=y+e.length,x=y+e.length+1,b=y+1;r.push(T,M,b),r.push(x,b,M)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-v,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let S=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;u.push(S,y,M),u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ea=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new U,g=new ce;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let v=m+p,S=v,y=v+n+1,T=v+n+2,M=v+1;o.push(S,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ca=class i extends Bt{constructor(e=new zn([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;Ei.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Ei.isClockWise(v)===!0&&(g[p]=v.reverse())}let _=Ei.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];u=u.concat(v)}for(let p=0,m=u.length;p<m;p++){let v=u[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=_.length;p<m;p++){let v=_[p],S=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function yp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kt=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,d=new U,u=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,y=a+S*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let C=b/t,E=s+C*r;f.x=-M*Math.cos(E),f.y=T,f.z=M*Math.sin(E),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(C+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],y=h[m][v],T=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&u.push(S,y,M),(m!==n-1||l<Math.PI)&&u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wn=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new U,u=new U,g=new U;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(m,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nu(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var rc={clone:Zs,merge:Gn},Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xi=class extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,o=2*t-n;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,l=2*n-t;break;case $c:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-u)*p+(1.5+u)*_+.5*g,y=u*p-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+v*a[c+T]+S*a[l+T]+y*a[f+T];return r}},rl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},al=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends bs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=u*d+g*2,v=f[m],S=f[m+1],y=e*d+g*2,T=h[y],M=h[y+1],x=wp(n,t,v,T,s);r[g]=Rd(x,_,S,M,p)}return r}};function Rd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Tp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(Uu(this.settings.inTangents,e),Uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Af(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ho;var Ts=class extends oi{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=oa;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends oi{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=oa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yc=new Ct,Ou=new U,Bu=new U,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new U,Po=new si,Oi=new U,La=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Po,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Io,Po,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new U,zu=new ce,Gu=new ce,In=class extends La{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Gu),t.subVectors(Gu,zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nh=class extends Pa{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ua*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Da=class extends Dr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ih=class extends Pa{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nr=class extends La{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var xr=-90,_r=1,Ur=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(xr,_r,e,t);s.layers=this.layers,this.add(s);let r=new In(xr,_r,e,t);r.layers=this.layers,this.add(r);let a=new In(xr,_r,e,t);a.layers=this.layers,this.add(a);let o=new In(xr,_r,e,t);o.layers=this.layers,this.add(o);let l=new In(xr,_r,e,t);l.layers=this.layers,this.add(l);let c=new In(xr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",Ap=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Ep="[^"+Ph.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Lp=new RegExp("^"+Cp+Rp+Ip+Pp+"$"),Dp=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],sh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=sh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u1=new Float32Array(1);var Bh=class Bh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bh.prototype.isMatrix2=!0;var rh=Bh,ku=new ce,ml=class{constructor(e=new ce(1/0,1/0),t=new ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ku.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ku).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Na=class{constructor(){this.type="ShapePath",this.color=new Fe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let d=0,u=f-1;d<f;u=d++){let g=c[d],_=c[u];g.y>l.y!=_.y>l.y&&l.x<(_.x-g.x)*(l.y-g.y)/(_.y-g.y)+g.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new ce);if(e(h,l))return h;let f=h.y,d=[],u=l.length;for(let g=0;g<u;g++){let _=l[g],p=l[(g+1)%u];if(_.y>f!=p.y>f){let m=_.x+(f-_.y)*(p.x-_.x)/(p.y-_.y);d.push(m)}}return d.length>1&&(d.sort((g,_)=>g-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(ht('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ei.area(c);if(h===0)continue;let f=new ml;for(let d=0;d<c.length;d++)f.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let d=r[f];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new zn;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new rs;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Dh(i,e,t,n){let s=Np(n);switch(t){case Sh:return i*e;case bl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Is:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case Pi:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Ga:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Wa:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Kl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xa:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Np(i){switch(i){case jn:case _h:return{byteLength:1,components:1};case Or:case vh:case An:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ii:case yl:case Qn:return{byteLength:4,components:1};case yh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gp(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let _=d[u],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,d[u]=p)}d.length=u+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var kp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ANISOTROPY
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,B0=`uniform sampler2D dfgLUT;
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
}`,z0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,dg=`#define TOON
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
}`,fg=`#define TOON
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
}`,xg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:kp,alphahash_pars_fragment:Vp,alphamap_fragment:Hp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:Qp,batching_vertex:Jp,begin_vertex:$p,beginnormal_vertex:Kp,bsdfs:jp,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:a0,color_pars_fragment:o0,color_pars_vertex:l0,color_vertex:c0,common:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:d0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:v0,envmap_pars_fragment:y0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:b0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:N0,lights_phong_fragment:U0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:G0,lights_fragment_end:k0,lightprobes_pars_fragment:V0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:Q0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:em,morphnormal_vertex:tm,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:bm,shadowmap_vertex:Tm,shadowmask_pars_fragment:wm,skinbase_vertex:Am,skinning_pars_vertex:Em,skinning_vertex:Cm,skinnormal_vertex:Rm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:Gm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distance_vert:Zm,distance_frag:Qm,equirect_vert:Jm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:eg,meshbasic_frag:tg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:dg,meshtoon_frag:fg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:xg,sprite_vert:_g,sprite_frag:vg},Qs=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:as});r.uniforms.tEquirect.value=t;let a=new pe(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=Yn),new Ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new pe(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===os||e.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(i,e,t){return new Qs(i,{minFilter:ls,generateMipmaps:e,type:An,colorSpace:ks,depthBuffer:t})}function Gr(i,e,t){return new Pn({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:Dn,blending:as,depthTest:!1,depthWrite:!1})}function Pd(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yg=256,Dd=256,Mg=512,kh=class{constructor(e){this._cubeMapGenerator=new lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ic(6/r),16),yg),o=Math.min(2*a,Dd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cc(a,!1,!1),n.texture.minFilter=Yn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===os||e.mapping===Rs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ic(s),Dd),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sg(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},qi={basic:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Gn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Gn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Fe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Gn([Ge.points,Ge.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Gn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Gn([Ge.common,Ge.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Gn([Ge.sprite,Ge.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Gn([Ge.common,Ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Gn([Ge.lights,Ge.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};qi.physical={uniforms:Gn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var ac={r:0,b:0,g:0},bg=new Ct,jd=new xt;jd.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,g=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===os||x===Rs||x===Ba||x===za)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(T):M=e.get(M)}return M}function p(T){let M=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new kh(i)),x.renderTarget=g.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new pe(new Tn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Zs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Lt,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new pe(new kt(2,2),new Pn({name:"BackgroundMaterial",uniforms:Zs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(ac,Ih(i)),t.buffers.color.setClear(ac.r,ac.g,ac.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:v,dispose:y}}function wg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,P,F,W){let Q=!1,V=f(I,F,P,N);r!==V&&(r=V,c(r.object)),Q=u(I,F,P,W),Q&&g(I,F,P,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(I,N,P,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,N,P,F){let W=F.wireframe===!0,Q=n[N.id];Q===void 0&&(Q={},n[N.id]=Q);let V=I.isInstancedMesh===!0?I.id:0,q=Q[V];q===void 0&&(q={},Q[V]=q);let O=q[P.id];O===void 0&&(O={},q[P.id]=O);let X=O[W];return X===void 0&&(X=d(l()),O[W]=X),X}function d(I){let N=[],P=[],F=[];for(let W=0;W<t;W++)N[W]=0,P[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:F,object:I,attributes:{},index:null}}function u(I,N,P,F){let W=r.attributes,Q=N.attributes,V=0,q=P.getAttributes();for(let O in q)if(q[O].location>=0){let j=W[O],ie=Q[O];if(ie===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),j===void 0||j.attribute!==ie||ie&&j.data!==ie.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(I,N,P,F){let W={},Q=N.attributes,V=0,q=P.getAttributes();for(let O in q)if(q[O].location>=0){let j=Q[O];j===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let ie={};ie.attribute=j,j&&j.data&&(ie.data=j.data),W[O]=ie,V++}r.attributes=W,r.attributesNum=V,r.index=F}function _(){let I=r.newAttributes;for(let N=0,P=I.length;N<P;N++)I[N]=0}function p(I){m(I,0)}function m(I,N){let P=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;P[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),W[I]!==N&&(i.vertexAttribDivisor(I,N),W[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let P=0,F=N.length;P<F;P++)N[P]!==I[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function S(I,N,P,F,W,Q,V){V===!0?i.vertexAttribIPointer(I,N,P,W,Q):i.vertexAttribPointer(I,N,P,F,W,Q)}function y(I,N,P,F){_();let W=F.attributes,Q=P.getAttributes(),V=N.defaultAttributeValues;for(let q in Q){let O=Q[q];if(O.location>=0){let X=W[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let j=X.normalized,ie=X.itemSize,Te=e.get(X);if(Te===void 0)continue;let B=Te.buffer,J=Te.type,he=Te.bytesPerElement,_e=J===i.INT||J===i.UNSIGNED_INT||X.gpuType===yl;if(X.isInterleavedBufferAttribute){let ue=X.data,be=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,nt=X.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Le=0;Le<O.locationSize;Le++)m(O.location+Le,ue.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Le=0;Le<O.locationSize;Le++)p(O.location+Le);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Le=0;Le<O.locationSize;Le++)S(O.location+Le,ie/O.locationSize,J,j,be*he,(nt+ie/O.locationSize*Le)*he,_e)}else{if(X.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue,X.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ue=0;ue<O.locationSize;ue++)p(O.location+ue);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ue=0;ue<O.locationSize;ue++)S(O.location+ue,ie/O.locationSize,J,j,ie*he,ie/O.locationSize*ue*he,_e)}}else if(V!==void 0){let j=V[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(O.location,j);break;case 3:i.vertexAttrib3fv(O.location,j);break;case 4:i.vertexAttrib4fv(O.location,j);break;default:i.vertexAttrib1fv(O.location,j)}}}}v()}function T(){C();for(let I in n){let N=n[I];for(let P in N){let F=N[P];for(let W in F){let Q=F[W];for(let V in Q)h(Q[V].object),delete Q[V];delete F[W]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let P in N){let F=N[P];for(let W in F){let Q=F[W];for(let V in Q)h(Q[V].object),delete Q[V];delete F[W]}}delete n[I.id]}function x(I){for(let N in n){let P=n[N];for(let F in P){let W=P[F];if(W[I.id]===void 0)continue;let Q=W[I.id];for(let V in Q)h(Q[V].object),delete Q[V];delete W[I.id]}}}function b(I){for(let N in n){let P=n[N],F=I.isInstancedMesh===!0?I.id:0,W=P[F];if(W!==void 0){for(let Q in W){let V=W[Q];for(let q in V)h(V[q].object),delete V[q];delete W[Q]}delete P[F],Object.keys(P).length===0&&delete n[N]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Ag(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Pi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Qn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Cg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,y=m.clippingState||null;l.value=y,y=h(g,d,S,u);for(let T=0;T!==S;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=u+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=u;S!==_;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Nd=256,Rg=3,Ig=20,ef=256,tf=16,Pg=3,Lg=new U,Dg=new Fe,zr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Lg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Dg));let p=new Ur(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,ic(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Rs?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-Rg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Pg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ng(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function Ug(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tf}},`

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
	`)}function Fg(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function Og(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ba||u===za)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Qs(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Ba||u===za,_=u===os||u===Rs;if(g||_){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new zr(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new zr(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Ba?d.mapping=os:u===za&&(d.mapping=Rs),d}function l(d){let u=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,S=p.count>=65535?Er:Ar,y=new S(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,C=0;b<v;b+=3){let E=x[b+0],I=x[b+1],N=x[b+2];T[C++]=E,T[C++]=I,T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=E}}else{m=p.version;for(let x=0,b=0;x<v;x+=3){let C=x+0,E=x+1,I=x+2;T[b++]=C,T[b++]=E,T[b++]=E,T[b++]=I,T[b++]=I,T[b++]=C}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Gg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,e,t){let n=new WeakMap,s=new Dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*f),x=new da(M,y,T,f);x.type=Qn,x.needsUpdate=!0;let b=S*4;for(let E=0;E<f;E++){let I=p[E],N=m[E],P=v[E],F=y*T*4*E;for(let W=0;W<I.count;W++){let Q=W*b;u===!0&&(s.fromBufferAttribute(I,W),M[F+Q+0]=s.x,M[F+Q+1]=s.y,M[F+Q+2]=s.z,M[F+Q+3]=0),g===!0&&(s.fromBufferAttribute(N,W),M[F+Q+4]=s.x,M[F+Q+5]=s.y,M[F+Q+6]=s.z,M[F+Q+7]=0),_===!0&&(s.fromBufferAttribute(P,W),M[F+Q+8]=s.x,M[F+Q+9]=s.y,M[F+Q+10]=s.z,M[F+Q+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new ce(y,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wg={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function Xg(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Bt;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let f=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,f),u=new Nr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,v=null,S=[],y=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new un(x,b,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,b,{type:An,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ss(x,b),r===!0&&(c.format=Wi,c.type=Ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(x,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Hi&&S.length===0)return!1;if(v=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let C=a,E=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(M,E,C,b),N.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,f.defines={},At.getTransfer(g)===Lt&&(f.defines.SRGB_TRANSFER="");let I=Wg[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(v),M.render(d,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nf=new Zn,sf=new ss(1,1),rf=new _a(1),af=new da,of=new qo,lf=new xa,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),_n(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),_n(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),_n(t,n)}}function jg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function dc(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dc(sf):r=nf,t.setTexture2D(e||r,s)}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||of,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dc(rf):r=lf,t.setTextureCube(e||r,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||af,s)}function ux(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Qg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function dx(i,e){i.uniform1fv(this.addr,e)}function fx(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function px(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function mx(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function gx(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xx(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _x(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vx(i,e){i.uniform1iv(this.addr,e)}function yx(i,e){i.uniform2iv(this.addr,e)}function Mx(i,e){i.uniform3iv(this.addr,e)}function Sx(i,e){i.uniform4iv(this.addr,e)}function bx(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function wx(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dc(sf):a=nf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||of,r[a])}function Rx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dc(rf):a=lf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||af,r[a])}function Px(i){switch(i){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Tx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Ix}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Lx(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gd(t,c===void 0?new Vh(o,i,e):new Hh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Wh(o),Gd(t,f)),t=f}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Lx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dx=37297,Nx=0;function Ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vd=new xt;function Fx(i){At._getMatrix(Vd,At.workingColorSpace,i);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ux(i.getShaderSource(e),o)}else return r}function Ox(i,e){let t=Fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bx={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[fh]:"ACESFilmic",[mh]:"AgX",[Oa]:"Neutral",[ph]:"Custom"};function zx(i,e){let t=Bx[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new U;function Gx(){At.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Za(i){return i!==""}function Wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Wx,Xx)}function Xx(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(qx,Yx)}function Yx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Zx={[Ws]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Qx(i){return Zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[Rs]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[_l]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(t),f=jx(t),d=kx(t),u=Vx(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Za).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(_=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),a=Xh(a),a=Wd(a,t),a=Xd(a,t),o=Xh(o),o=Wd(o,t),o=Xd(o,t),a=qd(a),o=qd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+_+a,S=m+p+o,y=kd(s,s.VERTEX_SHADER,v),T=kd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",F=I.trim(),W=N.trim(),Q=P.trim(),V=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let O=Hd(s,y,"vertex"),X=Hd(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+O+`
`+X)}else F!==""?ht("WebGLProgram: Program Info Log:",F):(W===""||Q==="")&&(q=!1);q&&(E.diagnostics={runnable:V,programLog:F,vertexShader:{log:W,prefix:_},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(y),s.deleteShader(T),x=new Br(s,g),b=Hx(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Dx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var t_=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function n_(i){return i===Is||i===Wa||i===Xa}function i_(i,e,t,n,s,r){let a=new fa,o=new qh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,C,E,I,N){let P=E.fog,F=I.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||W,Q),q=d[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&ht("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=X!==void 0?X.length:0,ie=0;F.morphAttributes.position!==void 0&&(ie=1),F.morphAttributes.normal!==void 0&&(ie=2),F.morphAttributes.color!==void 0&&(ie=3);let Te,B,J,he;if(q){let Ie=qi[q];Te=Ie.vertexShader,B=Ie.fragmentShader}else{Te=x.vertexShader,B=x.fragmentShader;let Ie=o.getVertexShaderStage(x),Mt=o.getFragmentShaderStage(x);o.update(x,Ie,Mt),J=Ie.id,he=Mt.id}let _e=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),be=I.isInstancedMesh===!0,nt=I.isBatchedMesh===!0,Le=!!x.map,st=!!x.matcap,ft=!!V,le=ft&&V.isPMREMTexture===!0,we=!!x.aoMap,ve=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,Ue=!!x.normalMap,rt=!!x.displacementMap,$e=!!x.emissiveMap,pt=!!x.metalnessMap,mt=!!x.roughnessMap,vt=x.anisotropy>0,z=x.clearcoat>0,Xt=x.diffuseRoughness>0,yt=x.dispersion>0,It=x.retroreflectivity>0,ye=x.iridescence>0,qt=x.sheen>0,it=x.transmission>0,lt=vt&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,me=Xt&&!!x.diffuseRoughnessMap,ae=ye&&!!x.iridescenceMap,Ee=ye&&!!x.iridescenceThicknessMap,De=qt&&!!x.sheenColorMap,se=qt&&!!x.sheenRoughnessMap,te=!!x.specularMap,Ce=!!x.specularColorMap,Ze=!!x.specularIntensityMap,L=it&&!!x.transmissionMap,ne=it&&!!x.thicknessMap,de=!!x.gradientMap,Me=!!x.alphaMap,Ne=x.alphaTest>0,Oe=!!x.alphaHash,at=!!x.extensions,xe=Hi;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(xe=i.toneMapping);let gt=le?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ge={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:B,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:nt,batchingColor:nt&&I._colorsTexture!==null,instancing:be,instancingColor:be&&I.instanceColor!==null,instancingMorph:be&&I.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:st,envMap:ft,envMapMode:ft&&V.mapping,envMapPMREM:le,envMapMaxLod:le?gt.length-1:null,envMapSize:le?gt[0].width:null,aoMap:we,lightMap:ve,bumpMap:He,normalMap:Ue,displacementMap:rt,emissiveMap:$e,normalMapObjectSpace:Ue&&x.normalMapType===hd,normalMapTangentSpace:Ue&&x.normalMapType===qa,packedNormalMap:Ue&&x.normalMapType===qa&&n_(x.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:vt,anisotropyMap:lt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Xt,diffuseRoughnessMap:me,dispersion:yt,retroreflection:It,iridescence:ye,iridescenceMap:ae,iridescenceThicknessMap:Ee,sheen:qt,sheenColorMap:De,sheenRoughnessMap:se,specularMap:te,specularColorMap:Ce,specularIntensityMap:Ze,transmission:it,transmissionMap:L,thicknessMap:ne,gradientMap:de,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Oe,combine:x.combine,mapUv:Le&&u(x.map.channel),aoMapUv:we&&u(x.aoMap.channel),lightMapUv:ve&&u(x.lightMap.channel),bumpMapUv:He&&u(x.bumpMap.channel),normalMapUv:Ue&&u(x.normalMap.channel),displacementMapUv:rt&&u(x.displacementMap.channel),emissiveMapUv:$e&&u(x.emissiveMap.channel),metalnessMapUv:pt&&u(x.metalnessMap.channel),roughnessMapUv:mt&&u(x.roughnessMap.channel),anisotropyMapUv:lt&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:De&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&u(x.sheenRoughnessMap.channel),specularMapUv:te&&u(x.specularMap.channel),specularColorMapUv:Ce&&u(x.specularColorMap.channel),specularIntensityMapUv:Ze&&u(x.specularIntensityMap.channel),transmissionMapUv:L&&u(x.transmissionMap.channel),thicknessMapUv:ne&&u(x.thicknessMap.channel),alphaMapUv:Me&&u(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ue||vt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Le||Me),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:$e&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],C;if(b){let E=qi[b];C=rc.clone(E.uniforms)}else C=x.uniforms;return C}function S(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new e_(i,b,x,s),c.push(C),h.set(b,C)),C}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function s_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,_,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,u,g,_,p,m,v){v.reversedDepth===!0&&(p=-p);let S=o(d,u,g,_,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(d,u,g,_,p,m){let v=o(d,u,g,_,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,u){t.length>1&&t.sort(d||r_),n.length>1&&n.sort(u||Zd),s.length>1&&s.sort(u||Zd)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function a_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qd,i.set(n,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u_(i){let e=new o_,t=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ct,a=new Ct;function o(c){let h=0,f=0,d=0,u=0,g=0,_=0,p=0,m=0,v=0,S=0,y=0,T=0,M=0,x=0,b=0,C=0;c.sort(h_);for(let I=0,N=c.length;I<N;I++){let P=c[I],F=P.color,W=P.intensity,Q=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Is?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*W,f+=F.g*W,d+=F.b*W;else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,X=t.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=V;let j=O.getViewportCount();for(let ie=0;ie<j;ie++)n.sunShadowMatrix[_+ie]=O.getMatrix(ie),n.sunShadowCascade[_+ie]=O._cascadeData[ie];_+=j,g++}n.sun[u]=q,u++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,X=t.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(F).multiplyScalar(W),q.distance=Q,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let O=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,O.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=O.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(F).multiplyScalar(W),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let O=P.shadow,X=t.get(P);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(W),q.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[y]=q,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==T||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,E.sunLength=u,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=T,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=b,n.version=c_++)}function l(c,h){let f=0,d=0,u=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Jd(i){let e=new u_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jd(i),e.set(s,[o])):r>=a.length?(o=new Jd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`,m_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],g_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],$d=new Ct,Ya=new U,Gh=new U;function x_(i,e,t){let n=new vs,s=new ce,r=new ce,a=new Dt,o=new nl,l=new il,c={},h=t.maxTextureSize,f={[Es]:Dn,[Dn]:Es,[jt]:jt},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let m=this.type;this.render=function(M,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Wu&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(as),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=M.length;F<W;F++){let Q=M[F],V=Q.shadow;if(V===void 0){ht("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();s.multiply(q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,V.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=O,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fr){if(Q.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:Is,type:An,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new ss(s.x,s.y,Qn),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=zi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn}else Q.isPointLight?(V.map=new Qs(s.x),V.map.depthTexture=new _a(s.x,Ii)):(V.map=new un(s.x,s.y),V.map.depthTexture=new ss(s.x,s.y,Ii)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=zi,this.type===Ws?(V.map.depthTexture.compareFunction=O?wh:Th,V.map.depthTexture.minFilter=Yn,V.map.depthTexture.magFilter=Yn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,b);let j=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let ie=0;ie<X;ie++){let Te=V.getCamera(ie);if(Q.isPointLight){let B=V.camera,J=V.matrix,he=Q.distance||B.far;he!==B.far&&(B.far=he,B.updateProjectionMatrix()),Ya.setFromMatrixPosition(Q.matrixWorld),B.position.copy(Ya),Gh.copy(B.position),Gh.add(m_[ie]),B.up.copy(g_[ie]),B.lookAt(Gh),B.updateMatrixWorld(),J.makeTranslation(-Ya.x,-Ya.y,-Ya.z),$d.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),V._frustum.setFromProjectionMatrix($d,B.coordinateSystem,B.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(V.map),i.clear());let B=V.getViewport(ie);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(a)}n=V.getFrustum(ie),y(x,b,Te,Q,j,this.type)}V.isPointLightShadow!==!0&&this.type===Fr&&v(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,E,I)};function v(M,x){let b=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new un(s.x,s.y,{format:Is,type:An}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,b,u,_,null)}function S(M,x,b,C){let E=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,P=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let W=F[P];W===void 0&&(W=E.clone(),F[P]=W,x.addEventListener("dispose",T)),E=W}if(E.visible=x.visible,E.wireframe=x.wireframe,C===Fr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function y(M,x,b,C,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Fr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let F=e.update(M),W=M.material;if(Array.isArray(W)){let Q=F.groups;for(let V=0,q=Q.length;V<q;V++){let O=Q[V],X=W[O.materialIndex];if(X&&X.visible){let j=S(M,X,C,I);M.onBeforeShadow(i,M,x,b,F,j,O),i.renderBufferDirect(b,null,F,j,M,O),M.onAfterShadow(i,M,x,b,F,j,O)}}}else if(W.visible){let Q=S(M,W,C,I);M.onBeforeShadow(i,M,x,b,F,Q,null),i.renderBufferDirect(b,null,F,Q,M,null),M.onAfterShadow(i,M,x,b,F,Q,null)}}let P=M.children;for(let F=0,W=P.length;F<W;F++)y(P[F],x,b,C,E,I)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function __(i,e){function t(){let L=!1,ne=new Dt,de=null,Me=new Dt(0,0,0,0);return{setMask:function(Ne){de!==Ne&&!L&&(i.colorMask(Ne,Ne,Ne,Ne),de=Ne)},setLocked:function(Ne){L=Ne},setClear:function(Ne,Oe,at,xe,gt){gt===!0&&(Ne*=xe,Oe*=xe,at*=xe),ne.set(Ne,Oe,at,xe),Me.equals(ne)===!1&&(i.clearColor(Ne,Oe,at,xe),Me.copy(ne))},reset:function(){L=!1,de=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,de=null,Me=null,Ne=null;return{setReversed:function(Oe){if(ne!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ne=Oe;let xe=Ne;Ne=null,this.setClear(xe)}},getReversed:function(){return ne},setTest:function(Oe){Oe?ue(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!L&&(i.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(ne&&(Oe=yd[Oe]),Me!==Oe){switch(Oe){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Oe}},setLocked:function(Oe){L=Oe},setClear:function(Oe){Ne!==Oe&&(Ne=Oe,ne&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){L=!1,de=null,Me=null,Ne=null,ne=!1}}}function s(){let L=!1,ne=null,de=null,Me=null,Ne=null,Oe=null,at=null,xe=null,gt=null;return{setTest:function(ge){L||(ge?ue(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ge){ne!==ge&&!L&&(i.stencilMask(ge),ne=ge)},setFunc:function(ge,Ie,Mt){(de!==ge||Me!==Ie||Ne!==Mt)&&(i.stencilFunc(ge,Ie,Mt),de=ge,Me=Ie,Ne=Mt)},setOp:function(ge,Ie,Mt){(Oe!==ge||at!==Ie||xe!==Mt)&&(i.stencilOp(ge,Ie,Mt),Oe=ge,at=Ie,xe=Mt)},setLocked:function(ge){L=ge},setClear:function(ge){gt!==ge&&(i.clearStencil(ge),gt=ge)},reset:function(){L=!1,ne=null,de=null,Me=null,Ne=null,Oe=null,at=null,xe=null,gt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new Fe(0,0,0),C=0,E=!1,I=null,N=null,P=null,F=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=q>=2);let X=null,j={},ie=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),B=new Dt().fromArray(ie),J=new Dt().fromArray(Te);function he(L,ne,de,Me){let Ne=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(L,Oe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<de;at++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(ne+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Oe}let _e={};_e[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(yr),Ue(!1),rt(ah),ue(i.CULL_FACE),ve(as);function ue(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function be(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function nt(L,ne){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[L]===ne?!1:(i.bindFramebuffer(L,ne),d[L]=ne,!0)}function Le(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function st(L,ne){let de=g,Me=!1;if(L){de=u.get(ne),de===void 0&&(de=[],u.set(ne,de));let Ne=L.textures;if(de.length!==Ne.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,at=Ne.length;Oe<at;Oe++)de[Oe]=i.COLOR_ATTACHMENT0+Oe;de.length=Ne.length,Me=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Me=!0);Me&&i.drawBuffers(de)}function ft(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let le={[Xs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};le[Yu]=i.MIN,le[Zu]=i.MAX;let we={[Fa]:i.ZERO,[xl]:i.ONE,[Qu]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[qs]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(L,ne,de,Me,Ne,Oe,at,xe,gt,ge){if(L===as){p===!0&&(be(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),L!==Ua){if(L!==m||ge!==E){if((v!==Xs||T!==Xs)&&(i.blendEquation(i.FUNC_ADD),v=Xs,T=Xs),ge)switch(L){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",L);break}S=null,y=null,M=null,x=null,b.set(0,0,0),C=0,m=L,E=ge}return}Ne=Ne||ne,Oe=Oe||de,at=at||Me,(ne!==v||Ne!==T)&&(i.blendEquationSeparate(le[ne],le[Ne]),v=ne,T=Ne),(de!==S||Me!==y||Oe!==M||at!==x)&&(i.blendFuncSeparate(we[de],we[Me],we[Oe],we[at]),S=de,y=Me,M=Oe,x=at),(xe.equals(b)===!1||gt!==C)&&(i.blendColor(xe.r,xe.g,xe.b,gt),b.copy(xe),C=gt),m=L,E=!1}function He(L,ne){L.side===jt?be(i.CULL_FACE):ue(i.CULL_FACE);let de=L.side===Dn;ne&&(de=!de),Ue(de),L.blending===Cs&&L.transparent===!1?ve(as):ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;o.setTest(Me),Me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function rt(L){L!==Vu?(ue(i.CULL_FACE),L!==N&&(L===ah?i.cullFace(i.BACK):L===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),N=L}function $e(L){L!==P&&(V&&i.lineWidth(L),P=L)}function pt(L,ne,de){L?(ue(i.POLYGON_OFFSET_FILL),(F!==ne||W!==de)&&(F=ne,W=de,a.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):be(i.POLYGON_OFFSET_FILL)}function mt(L){L?ue(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+Q-1),X!==L&&(i.activeTexture(L),X=L)}function z(L,ne,de){de===void 0&&(X===null?de=i.TEXTURE0+Q-1:de=X);let Me=j[de];Me===void 0&&(Me={type:void 0,texture:void 0},j[de]=Me),(Me.type!==L||Me.texture!==ne)&&(X!==de&&(i.activeTexture(de),X=de),i.bindTexture(L,ne||_e[L]),Me.type=L,Me.texture=ne)}function Xt(){let L=j[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(L){ot("WebGLState:",L)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(L){ot("WebGLState:",L)}}function ye(){try{i.texSubImage2D(...arguments)}catch(L){ot("WebGLState:",L)}}function qt(){try{i.texSubImage3D(...arguments)}catch(L){ot("WebGLState:",L)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ot("WebGLState:",L)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ot("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){ot("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){ot("WebGLState:",L)}}function Y(){try{i.texImage2D(...arguments)}catch(L){ot("WebGLState:",L)}}function me(){try{i.texImage3D(...arguments)}catch(L){ot("WebGLState:",L)}}function ae(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function Ee(L,ne){f[L]!==ne&&(i.pixelStorei(L,ne),f[L]=ne)}function De(L){B.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function se(L){J.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),J.copy(L))}function te(L,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let Me=de.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,Me,Me),de.set(L,Me))}function Ce(L,ne,de){let Ne=c.get(ne).get(L);l[Ne]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,de),l[Ne]=de)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,j={},d={},l={},u=new WeakMap,g=[],_=null,p=!1,m=null,v=null,S=null,y=null,T=null,M=null,x=null,b=new Fe(0,0,0),C=0,E=!1,I=null,N=null,P=null,F=null,W=null,B.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:be,bindFramebuffer:nt,getBoundFramebuffer:Le,drawBuffers:st,useProgram:ft,setBlending:ve,setMaterial:He,setFlipSided:Ue,setCullFace:rt,setLineWidth:$e,setPolygonOffset:pt,setScissorTest:mt,activeTexture:vt,bindTexture:z,unbindTexture:Xt,compressedTexImage2D:yt,compressedTexImage3D:It,texImage2D:Y,texImage3D:me,pixelStorei:Ee,getParameter:ae,updateUBOMapping:te,uniformBlockBinding:Ce,texStorage2D:R,texStorage3D:w,texSubImage2D:ye,texSubImage3D:qt,compressedTexSubImage2D:it,compressedTexSubImage3D:lt,scissor:De,viewport:se,reset:Ze}}function v_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):ca("canvas")}function v(R,w,Y){let me=1,ae=lt(R);if((ae.width>Y||ae.height>Y)&&(me=Y/Math.max(ae.width,ae.height)),me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ee=Math.floor(me*ae.width),De=Math.floor(me*ae.height);d===void 0&&(d=m(Ee,De));let se=w?m(Ee,De):d;return se.width=Ee,se.height=De,se.getContext("2d").drawImage(R,0,0,Ee,De),ht("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ee+"x"+De+")."),se}else return"data"in R&&ht("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function S(R){return R.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,Y,me,ae,Ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let De;me&&(De=e.get("EXT_texture_norm16"),De||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&De&&(se=De.R16_EXT),Y===i.SHORT&&De&&(se=De.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&De&&(se=De.RG16_EXT),Y===i.SHORT&&De&&(se=De.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&De&&(se=De.RGB16_EXT),Y===i.SHORT&&De&&(se=De.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let te=Ee?la:At.getTransfer(ae);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=te===Lt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&De&&(se=De.RGBA16_EXT),Y===i.SHORT&&De&&(se=De.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(R,w){let Y;return R?w===null||w===Ii||w===Ys?Y=i.DEPTH24_STENCIL8:w===Qn?Y=i.DEPTH32F_STENCIL8:w===Or&&(Y=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===Ys?Y=i.DEPTH_COMPONENT24:w===Qn?Y=i.DEPTH_COMPONENT32F:w===Or&&(Y=i.DEPTH_COMPONENT16),Y}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),_.register(R,w,w)}function E(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function I(R){P(R.target)}function N(R){F(R.target)}function P(R){R.removeEventListener("dispose",I),E(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",N),E(R),q(R)}function W(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):P(w))}g.clear(),f.clear()}function Q(R){let w=n.get(R);if(w.__webglInit===void 0)return;let Y=R.source,me=u.get(Y);if(me){let ae=me[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(R),Object.keys(me).length===0&&u.delete(Y)}n.remove(R)}function V(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let Y=R.source,me=u.get(Y);delete me[w.__cacheKey],a.memory.textures--}function q(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&P(Y),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let Ee=0;Ee<w.__webglFramebuffer[ae].length;Ee++)i.deleteFramebuffer(w.__webglFramebuffer[ae][Ee]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let me=R.textures;for(let ae=0,Ee=me.length;ae<Ee;ae++){let De=n.get(me[ae]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(me[ae])}n.remove(R)}let O=0;function X(){O=0}function j(){return O}function ie(R){O=R}function Te(){let R=O;return R>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function B(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function J(R,w){let Y=n.get(R);if(R.isVideoTexture&&qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let me=R.image;if(me===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,R,w);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function he(R,w){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ve(Y,R,w);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function _e(R,w){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ve(Y,R,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function ue(R,w){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){He(Y,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let be={[is]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},nt={[rn]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[xh]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},Le={[dd]:i.NEVER,[Ah]:i.ALWAYS,[fd]:i.LESS,[Th]:i.LEQUAL,[pd]:i.EQUAL,[wh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function st(R,w){let Y=w.magFilter,me=w.minFilter;if(w.type===Qn&&w.format!==zi&&w.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((Y!==rn||me!==rn&&me!==vl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=rn,me=me!==rn&&me!==Yn&&w.mipmaps.length>0?vl:rn),i.texParameteri(R,i.TEXTURE_WRAP_S,be[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,be[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,be[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,nt[Y]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,nt[me]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==xh&&w.minFilter!==ls||w.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(R,w){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),C(w));let me=w.source,ae=u.get(me);ae===void 0&&(ae={},u.set(me,ae));let Ee=B(w);if(Ee!==R.__cacheKey){ae[Ee]===void 0&&(ae[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ae[Ee].usedTimes++;let De=ae[R.__cacheKey];De!==void 0&&(ae[R.__cacheKey].usedTimes--,De.usedTimes===0&&V(w)),R.__cacheKey=Ee,R.__webglTexture=ae[Ee].texture}return Y}function le(R,w,Y){return Math.floor(Math.floor(R/Y)/w)}function we(R,w,Y,me){let Ee=R.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,me,w.data);else{Ee.sort((Ze,L)=>Ze.start-L.start);let De=0;for(let Ze=1;Ze<Ee.length;Ze++){let L=Ee[De],ne=Ee[Ze],de=L.start+L.count,Me=le(ne.start,w.width,4),Ne=le(L.start,w.width,4);ne.start<=de+1&&Me===Ne&&le(ne.start+ne.count-1,w.width,4)===Me?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++De,Ee[De]=ne)}Ee.length=De+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ze=0,L=Ee.length;Ze<L;Ze++){let ne=Ee[Ze],de=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),Ne=de%w.width,Oe=Math.floor(de/w.width),at=Me,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Ne,Oe,at,xe,Y,me,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function ve(R,w,Y){let me=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(me=i.TEXTURE_3D);let ae=ft(R,w),Ee=w.source;t.bindTexture(me,R.__webglTexture,i.TEXTURE0+Y);let De=n.get(Ee);if(Ee.version!==De.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xe=At.getPrimaries(At.workingColorSpace),gt=w.colorSpace===cs?null:At.getPrimaries(w.colorSpace),ge=w.colorSpace===cs||xe===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,s.maxTextureSize);te=it(w,te);let Ce=r.convert(w.format,w.colorSpace),Ze=r.convert(w.type),L=M(w.internalFormat,Ce,Ze,w.normalized,w.colorSpace,w.isVideoTexture);st(me,w);let ne,de=w.mipmaps,Me=w.isVideoTexture!==!0,Ne=De.__version===void 0||ae===!0,Oe=Ee.dataReady,at=b(w,te);if(w.isDepthTexture)L=x(w.format===Wi,w.type),Ne&&(Me?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ce,Ze,null));else if(w.isDataTexture)if(de.length>0){Me&&Ne&&t.texStorage2D(i.TEXTURE_2D,at,L,de[0].width,de[0].height);for(let xe=0,gt=de.length;xe<gt;xe++)ne=de[xe],Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ce,Ze,ne.data):t.texImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,Ce,Ze,ne.data);w.generateMipmaps=!1}else Me?(Ne&&t.texStorage2D(i.TEXTURE_2D,at,L,te.width,te.height),Oe&&we(w,te,Ce,Ze)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,Ce,Ze,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,L,de[0].width,de[0].height,te.depth);for(let xe=0,gt=de.length;xe<gt;xe++)if(ne=de[xe],w.format!==Pi)if(Ce!==null)if(Me){if(Oe)if(w.layerUpdates.size>0){let ge=Dh(ne.width,ne.height,w.format,w.type);for(let Ie of w.layerUpdates){let Mt=ne.data.subarray(Ie*ge/ne.data.BYTES_PER_ELEMENT,(Ie+1)*ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ie,ne.width,ne.height,1,Ce,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,te.depth,Ce,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,L,ne.width,ne.height,te.depth,0,ne.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,te.depth,Ce,Ze,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,L,ne.width,ne.height,te.depth,0,Ce,Ze,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&Ne&&t.texStorage2D(i.TEXTURE_2D,at,L,de[0].width,de[0].height);for(let xe=0,gt=de.length;xe<gt;xe++)ne=de[xe],w.format!==Pi?Ce!==null?Me?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ce,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,ne.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ce,Ze,ne.data):t.texImage2D(i.TEXTURE_2D,xe,L,ne.width,ne.height,0,Ce,Ze,ne.data)}else if(w.isDataArrayTexture)if(Me){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,L,te.width,te.height,te.depth),Oe)if(w.layerUpdates.size>0){let xe=Dh(te.width,te.height,w.format,w.type);for(let gt of w.layerUpdates){let ge=te.data.subarray(gt*xe/te.data.BYTES_PER_ELEMENT,(gt+1)*xe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,te.width,te.height,1,Ce,Ze,ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ce,Ze,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,Ce,Ze,te.data);else if(w.isData3DTexture)Me?(Ne&&t.texStorage3D(i.TEXTURE_3D,at,L,te.width,te.height,te.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ce,Ze,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,Ce,Ze,te.data);else if(w.isFramebufferTexture){if(Ne)if(Me)t.texStorage2D(i.TEXTURE_2D,at,L,te.width,te.height);else{let xe=te.width,gt=te.height;for(let ge=0;ge<at;ge++)t.texImage2D(i.TEXTURE_2D,ge,L,xe,gt,0,Ce,Ze,null),xe>>=1,gt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==xe){xe.appendChild(te),f.add(w),xe.onpaint=Mt=>{let tn=Mt.changedElements;for(let yn of f)tn.includes(yn.image)&&(yn.needsUpdate=!0)},xe.requestPaint();return}let gt;try{gt=xe.getElementImageDefaultSize(te)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;xe.requestPaint();return}let ge=Math.ceil(gt.width),Ie=Math.ceil(gt.height);if(ge===0||Ie===0)return;(Ne||R.__width!==ge||R.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ge,R.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:ge,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(Me&&Ne){let xe=lt(de[0]);t.texStorage2D(i.TEXTURE_2D,at,L,xe.width,xe.height)}for(let xe=0,gt=de.length;xe<gt;xe++)ne=de[xe],Me?Oe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ce,Ze,ne):t.texImage2D(i.TEXTURE_2D,xe,L,Ce,Ze,ne);w.generateMipmaps=!1}else if(Me){if(Ne){let xe=lt(te);t.texStorage2D(i.TEXTURE_2D,at,L,xe.width,xe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ze,te)}else t.texImage2D(i.TEXTURE_2D,0,L,Ce,Ze,te);S(w)&&w.mipmapsAutoUpdate===!0&&y(me),De.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function He(R,w,Y){if(w.image.length!==6)return;let me=ft(R,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let Ee=n.get(ae);if(ae.version!==Ee.__version||me===!0){t.activeTexture(i.TEXTURE0+Y);let De=At.getPrimaries(At.workingColorSpace),se=w.colorSpace===cs?null:At.getPrimaries(w.colorSpace),te=w.colorSpace===cs||De===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,Ze=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Ie=0;Ie<6;Ie++)!Ce&&!Ze?L[Ie]=v(w.image[Ie],!0,s.maxCubemapSize):L[Ie]=Ze?w.image[Ie].image:w.image[Ie],L[Ie]=it(w,L[Ie]);let ne=L[0],de=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),Ne=M(w.internalFormat,de,Me,w.normalized,w.colorSpace),Oe=w.isVideoTexture!==!0,at=Ee.__version===void 0||me===!0,xe=ae.dataReady,gt=b(w,ne);st(i.TEXTURE_CUBE_MAP,w);let ge;if(w.isDepthTexture){if(Ne=x(w.format===Wi,w.type),at)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,ne.width,ne.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ne,ne.width,ne.height,0,de,Me,null)}else if(Ce){Oe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ne,ne.width,ne.height);for(let Ie=0;Ie<6;Ie++){ge=L[Ie].mipmaps;for(let Mt=0;Mt<ge.length;Mt++){let tn=ge[Mt];w.format!==Pi?de!==null?Oe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,tn.width,tn.height,de,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,Ne,tn.width,tn.height,0,tn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,0,0,tn.width,tn.height,de,Me,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt,Ne,tn.width,tn.height,0,de,Me,tn.data)}}}else{if(ge=w.mipmaps,Oe&&at){ge.length>0&&gt++;let Ie=lt(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ne,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ze){Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,L[Ie].width,L[Ie].height,de,Me,L[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ne,L[Ie].width,L[Ie].height,0,de,Me,L[Ie].data);for(let Mt=0;Mt<ge.length;Mt++){let yn=ge[Mt].image[Ie].image;Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,yn.width,yn.height,de,Me,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,Ne,yn.width,yn.height,0,de,Me,yn.data)}}else{Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,de,Me,L[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ne,de,Me,L[Ie]);for(let Mt=0;Mt<ge.length;Mt++){let tn=ge[Mt];Oe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,0,0,de,Me,tn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Mt+1,Ne,de,Me,tn.image[Ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ee.__version=ae.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ue(R,w,Y,me,ae,Ee){let De=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),te=M(Y.internalFormat,De,se,Y.normalized,Y.colorSpace),Ce=n.get(w),Ze=n.get(Y);if(Ze.__renderTarget=w,!Ce.__hasExternalTextures){let L=Math.max(1,w.width>>Ee),ne=Math.max(1,w.height>>Ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ee,te,L,ne,w.depth,0,De,se,null):t.texImage2D(ae,Ee,te,L,ne,0,De,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ae,Ze.__webglTexture,0,It(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ae,Ze.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let me=w.depthTexture,ae=me&&me.isDepthTexture?me.type:null,Ee=x(w.stencilBuffer,ae),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),Ee,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,R)}else{let me=w.textures;for(let ae=0;ae<me.length;ae++){let Ee=me[ae],De=r.convert(Ee.format,Ee.colorSpace),se=r.convert(Ee.type),te=M(Ee.internalFormat,De,se,Ee.normalized,Ee.colorSpace);ye(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),te,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(R,w,Y){let me=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(w.depthTexture);ae.__renderTarget=w;let Ee=me?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||Ee.width!==w.width||Ee.height!==w.height)&&(Ee.width=w.width,Ee.height=w.height,w.depthTexture.needsUpdate=!0),me?ue(w.depthTexture,0):J(w.depthTexture,0);let De=ae.__webglTexture,se=It(w),te=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ce=w.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===zi)ye(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,te,De,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,te,De,0);else if(w.depthTexture.format===Wi)ye(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,te,De,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,te,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){let w=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let me=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),me){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,me.removeEventListener("dispose",ae)};me.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=me}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let me=0;me<6;me++)$e(w.__webglFramebuffer[me],R,me);else R.texture.mipmaps.length>0?$e(w.__webglFramebuffer[0],R,0):$e(w.__webglFramebuffer,R,0);else if(Y){w.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[me]),w.__webglDepthbuffer[me]===void 0)w.__webglDepthbuffer[me]=i.createRenderbuffer(),rt(w.__webglDepthbuffer[me],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ee)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rt(w.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(R,w,Y){let me=n.get(R);w!==void 0&&Ue(me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&pt(R)}function vt(R){let w=R.texture,Y=n.get(R),me=n.get(w);R.addEventListener("dispose",N),C(R);let ae=R.textures,Ee=R.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=w.version,a.memory.textures++),Ee){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let te=0;te<w.mipmaps.length;te++)Y.__webglFramebuffer[se][te]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(De)for(let se=0,te=ae.length;se<te;se++){let Ce=n.get(ae[se]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<ae.length;se++){let te=ae[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let Ce=r.convert(te.format,te.colorSpace),Ze=r.convert(te.type),L=M(te.internalFormat,Ce,Ze,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),ne=It(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),st(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ue(Y.__webglFramebuffer[se][te],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,te);else Ue(Y.__webglFramebuffer[se],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(De){for(let se=0,te=ae.length;se<te;se++){let Ce=ae[se],Ze=n.get(Ce),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ze.__webglTexture),st(L,Ce),Ue(Y.__webglFramebuffer,R,Ce,i.COLOR_ATTACHMENT0+se,L,0),S(Ce)&&y(L)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),st(se,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ue(Y.__webglFramebuffer[te],R,w,i.COLOR_ATTACHMENT0,se,te);else Ue(Y.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,se,0);S(w)?y(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function z(R){let w=R.textures;for(let Y=0,me=w.length;Y<me;Y++){let ae=w[Y];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let Ee=T(R),De=n.get(ae).__webglTexture;t.bindTexture(Ee,De),y(Ee),t.unbindTexture()}}}let Xt=[];function yt(R){if(R.samples>0){if(ye(R)===!1){let w=R.textures,Y=R.width,me=R.height,ae=i.COLOR_BUFFER_BIT,Ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(R),se=w.length>1;if(se)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Ze=n.get(w[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,Y,me,0,0,Y,me,ae,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ce]);let Ze=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function it(R,w){let Y=R.colorSpace,me=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==ks&&Y!==cs&&(At.getTransfer(Y)===Lt?(me!==Pi||ae!==jn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Y)),w}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=ie,this.setTexture2D=J,this.setTexture2DArray=he,this.setTexture3D=_e,this.setTextureCube=ue,this.rebindTextures=mt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ye,this.dispose=W}function y_(i,e){function t(n,s=cs){let r,a=At.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===vh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Pi)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ga||n===ka||n===Va||n===Ha)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Cl||n===Rl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Wa||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Ql||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Xa||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,_=typeof XRWebGLBinding<"u",p=new Zh,m={},v=t.getContextAttributes(),S=null,y=null,T=[],M=[],x=new ce,b=null,C=null,E=new In;E.viewport=new Dt;let I=new In;I.viewport=new Dt;let N=[E,I],P=new pl,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=T[B];return J===void 0&&(J=new Tr,T[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=T[B];return J===void 0&&(J=new Tr,T[B]=J),J.getGripSpace()},this.getHand=function(B){let J=T[B];return J===void 0&&(J=new Tr,T[B]=J),J.getHandSpace()};function Q(B){let J=M.indexOf(B.inputSource);if(J===-1)return;let he=T[J];he!==void 0&&(he.update(B.inputSource,B.frame,c||a),he.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let B=0;B<T.length;B++){let J=M[B];J!==null&&(M[B]=null,T[B].disconnect(J))}F=null,W=null,p.reset();for(let B in m)delete m[B];if(e.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,_e=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?Wi:zi,_e=v.stencil?Ys:Ii);let be={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new un(d.textureWidth,d.textureHeight,{format:Pi,type:jn,depthTexture:new ss(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new un(u.framebufferWidth,u.framebufferHeight,{format:Pi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(B){for(let J=0;J<B.removed.length;J++){let he=B.removed[J],_e=M.indexOf(he);_e>=0&&(M[_e]=null,T[_e].disconnect(he))}for(let J=0;J<B.added.length;J++){let he=B.added[J],_e=M.indexOf(he);if(_e===-1){for(let be=0;be<T.length;be++)if(be>=M.length){M.push(he),_e=be;break}else if(M[be]===null){M[be]=he,_e=be;break}if(_e===-1)break}let ue=T[_e];ue&&ue.connect(he)}}function O(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,he=B.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(he=p.depthFar)),P.near=I.near=E.near=J,P.far=I.far=E.far=he,(F!==P.near||W!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,W=P.far),P.layers.mask=B.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let _e=B.parent,ue=P.cameras;O(P,_e);for(let be=0;be<ue.length;be++)O(ue[be],_e);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),X(B,P,_e)};function X(B,J,he){he===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(he.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ua*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(B){return m[B]};let j=null;function ie(B,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let he=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let _e=!1;he.length!==P.cameras.length&&(P.cameras.length=0,_e=!0);for(let Le=0;Le<he.length;Le++){let st=he[Le],ft=null;if(u!==null)ft=u.getViewport(st);else{let we=f.getViewSubImage(d,st);ft=we.viewport,Le===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let le=N[Le];le===void 0&&(le=new In,le.layers.enable(Le),le.viewport=new Dt,N[Le]=le),le.matrix.fromArray(st.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(st.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ft.x,ft.y,ft.width,ft.height),Le===0&&(P.matrix.copy(le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),_e===!0&&P.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Le=f.getDepthInformation(he[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,s.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<he.length;Le++){let st=he[Le].camera;if(st){let ft=m[st];ft||(ft=new va,m[st]=ft);let le=f.getCameraImage(st);ft.sourceTexture=le}}}}for(let he=0;he<T.length;he++){let _e=M[he],ue=T[he];_e!==null&&ue!==void 0&&ue.update(_e,J,c||a)}j&&j(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Te=new Kd;Te.setAnimationLoop(ie),this.setAnimationLoop=function(B){j=B},this.dispose=function(){}}},b_=new Ct,cf=new xt;cf.set(-1,0,0,0,1,0,0,0,1);function T_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ih(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Dn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Dn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,y=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,e,t,n){let s={},r={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let T=S.program;n.updateUBOMapping(v,T);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let C=0,E=b.length;C<E;C++)h(b[C],M,C,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,y,T){if(d(v,S,y,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let E=x[C],I=_(E,!0);f(E,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,T){let M=v.value,x=S+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let E=0;E<M.length;E++)u(M[E],b,E)===!0&&(C=!0);return C}return u(M,T,x)}function u(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let T=S[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,y=0,T=16;for(let x=0,b=S.length;x<b;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,I=C.length;E<I;E++){let N=C[E],P=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(S[x])||Array.isArray(N.value),W=y;for(let V=0,q=P.length;V<q;V++){let O=P[V],X=_(O,F),j=y%T,ie=j%X.boundary,Te=j+ie;y+=ie,Te!==0&&T-Te<X.storage&&(y+=T-Te),V===0&&(W=y),y+=X.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((y-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function E_(){return Xi===null&&(Xi=new ga(A_,16,16,Is,An),Xi.name="DFG_LUT",Xi.minFilter=Yn,Xi.magFilter=Yn,Xi.wrapS=Bi,Xi.wrapT=Bi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var hc=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=jn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=u,p=new Set([Al,wl,Tl]),m=new Set([jn,Ii,Or,Ys,Ml,Sl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,P=null,F=null,W=null;this._outputColorSpace=Rn;let Q=0,V=0,q=null,O=-1,X=null,j=new Dt,ie=new Dt,Te=null,B=new Fe(0),J=0,he=t.width,_e=t.height,ue=1,be=null,nt=null,Le=new Dt(0,0,he,_e),st=new Dt(0,0,he,_e),ft=!1,le=new vs,we=new Zo,ve=!1,He=!1,Ue=new Ct,rt=new U,$e=new Dt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function vt(){return q===null?ue:1}let z=n;function Xt(A,k){return t.getContext(A,k)}let yt,It,ye,qt,it,lt,R,w,Y,me,ae,Ee,De,se,te,Ce,Ze,L,ne,de,Me,Ne,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),z===null){let k="webgl2";if(z=Xt(k,A),z===null)throw Xt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ot("WebGLRenderer: "+A.message),A}function at(){yt=new Bg(z),yt.init(),Me=new y_(z,yt),It=new Eg(z,yt,e,Me),ye=new __(z,yt),It.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),P=z.createFramebuffer(),F=z.createFramebuffer(),W=z.createFramebuffer(),qt=new kg(z),it=new s_,lt=new v_(z,yt,ye,it,It,Me,qt),R=new Og(E),w=new Gp(z),Ne=new wg(z,w),Y=new zg(z,w,qt,Ne),me=new Hg(z,Y,w,Ne,qt),L=new Vg(z,It,lt),te=new Cg(it),ae=new i_(E,R,yt,It,Ne,te),Ee=new T_(E,it),De=new a_,se=new d_(yt),Ze=new Tg(E,R,ye,me,g,l),Ce=new x_(E,me,It),Oe=new w_(z,qt,It,ye),ne=new Ag(z,yt,qt),de=new Gg(z,yt,qt),qt.programs=ae.programs,E.capabilities=It,E.extensions=yt,E.properties=it,E.renderLists=De,E.shadowMap=Ce,E.state=ye,E.info=qt}_!==jn&&(C=new Xg(_,t.width,t.height,o,s,r));let xe=new Qh(E,z);this.xr=xe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A===void 0||A===ue||(ue=A,this.setSize(he,_e,!1))},this.getSize=function(A){return A.set(he,_e)},this.setSize=function(A,k,ee=!0){if(xe.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,_e=k,t.width=Math.floor(A*ue),t.height=Math.floor(k*ue),ee===!0&&(t.style.width=A+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(he*ue,_e*ue).floor()},this.setDrawingBufferSize=function(A,k,ee){he=A,_e=k,ue=ee,t.width=Math.floor(A*ee),t.height=Math.floor(k*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===jn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,k,ee,Z){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,k,ee,Z),ye.viewport(j.copy(Le).multiplyScalar(vt()).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,k,ee,Z){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,k,ee,Z),ye.scissor(ie.copy(st).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){ye.setScissorTest(ft=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,ee=!0){let Z=0;if(A){let $=!1;if(q!==null){let Pe=q.texture.format;$=p.has(Pe)}if($){let Pe=q.texture.type,We=m.has(Pe),Ae=Ze.getClearColor(),ze=Ze.getClearAlpha(),Je=Ae.r,ct=Ae.g,wt=Ae.b;We?(v[0]=Je,v[1]=ct,v[2]=wt,v[3]=ze,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Je,S[1]=ct,S[2]=wt,S[3]=ze,z.clearBufferiv(z.COLOR,0,S))}else Z|=z.COLOR_BUFFER_BIT}k&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),C!==null&&C.dispose(),Ze.dispose(),De.dispose(),se.dispose(),lt.dispose(),it.dispose(),R.dispose(),me.dispose(),Y.dispose(),Ne.dispose(),Oe.dispose(),ae.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",js),xe.removeEventListener("sessionend",Ds),Sn.stop()};function gt(A){A.preventDefault(),ha("WebGLRenderer: Context Lost."),I=!0}function ge(){ha("WebGLRenderer: Context Restored."),I=!1;let A=qt.autoReset,k=Ce.enabled,ee=Ce.autoUpdate,Z=Ce.needsUpdate,$=Ce.type;at(),qt.autoReset=A,Ce.enabled=k,Ce.autoUpdate=ee,Ce.needsUpdate=Z,Ce.type=$}function Ie(A){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let k=A.target;k.removeEventListener("dispose",Mt),tn(k)}function tn(A){yn(A),it.remove(A)}function yn(A){let k=it.get(A).programs;k!==void 0&&(k.forEach(function(ee){ae.releaseProgram(ee)}),(A.isShaderMaterial||A.isNodeMaterial)&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,ee,Z,$,Pe){k===null&&(k=pt);let We=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=ci(A,k,ee,Z,$);ye.setMaterial(Z,We);let ze=ee.index,Je=1;if(Z.wireframe===!0){if(ze=Y.getWireframeAttribute(ee),ze===void 0)return;Je=2}let ct=ee.drawRange,wt=ee.attributes.position,Ke=ct.start*Je,Xe=(ct.start+ct.count)*Je;Pe!==null&&(Ke=Math.max(Ke,Pe.start*Je),Xe=Math.min(Xe,(Pe.start+Pe.count)*Je)),ze!==null?(Ke=Math.max(Ke,0),Xe=Math.min(Xe,ze.count)):wt!=null&&(Ke=Math.max(Ke,0),Xe=Math.min(Xe,wt.count));let Yt=Xe-Ke;if(Yt<0||Yt===1/0)return;Ne.setup($,Z,Ae,ee,ze);let Pt,Ut=ne;if(ze!==null&&(Pt=w.get(ze),Ut=de,Ut.setIndex(Pt)),$.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*vt()),Ut.setMode(z.LINES)):Ut.setMode(z.TRIANGLES);else if($.isLine){let ln=Z.linewidth;ln===void 0&&(ln=1),ye.setLineWidth(ln*vt()),$.isLineSegments?Ut.setMode(z.LINES):$.isLineLoop?Ut.setMode(z.LINE_LOOP):Ut.setMode(z.LINE_STRIP)}else $.isPoints?Ut.setMode(z.POINTS):$.isSprite&&Ut.setMode(z.TRIANGLES);if($.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ln=$._multiDrawStarts,qe=$._multiDrawCounts,En=$._multiDrawCount,Rt=ze?w.get(ze).bytesPerElement:1,Di=it.get(Z).currentProgram.getUniforms();for(let Zt=0;Zt<En;Zt++)Di.setValue(z,"_gl_DrawID",Zt),Ut.render(ln[Zt]/Rt,qe[Zt])}else if($.isInstancedMesh)Ut.renderInstances(Ke,Yt,$.count);else if(ee.isInstancedBufferGeometry){let ln=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,ln);Ut.renderInstances(Ke,Yt,qe)}else Ut.render(Ke,Yt)};function ei(A,k,ee,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),ve===!0&&te.setState(A,ee,!1),A.transparent===!0&&A.side===jt&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,fs(A,k,Z),A.side=Es,A.needsUpdate=!0,fs(A,k,Z),A.side=jt):fs(A,k,Z)}this.compile=function(A,k,ee=null){ee===null&&(ee=A),N!==null&&N.renderStart(A,k,ee),M=se.get(ee),M.init(k),b.push(M),ee.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),A!==ee&&A.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),He=this.localClippingEnabled,ve=te.init(this.clippingPlanes,He),ve===!0&&te.setGlobalState(this.clippingPlanes,k),N!==null&&Ce.render(M.state.shadowsArray,ee,k);let Z=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let We=0;We<Pe.length;We++){let Ae=Pe[We];ei(Ae,ee,k,$),Z.add(Ae)}else ei(Pe,ee,k,$),Z.add(Pe)}),M=b.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,k,ee=null){let Z=this.compile(A,k,ee);return new Promise($=>{function Pe(){if(Z.forEach(function(We){let ze=it.get(We).currentProgram;(ze===void 0||ze.isReady())&&Z.delete(We)}),Z.size===0){$(A);return}setTimeout(Pe,10)}yt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Mn=null;function Se(A){Mn&&Mn(A)}function js(){Sn.stop()}function Ds(){Sn.start()}let Sn=new Kd;Sn.setAnimationLoop(Se),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(A){Mn=A,xe.setAnimationLoop(A),A===null?Sn.stop():Sn.start()},xe.addEventListener("sessionstart",js),xe.addEventListener("sessionend",Ds),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,k);let ee=xe.enabled===!0&&xe.isPresenting===!0,Z=C!==null&&(q===null||ee)&&C.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(k),k=xe.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,k,q),M=se.get(A,b.length),M.init(k),M.state.textureUnits=lt.getTextureUnits(),b.push(M),Ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):le.setFromProjectionMatrix(Ue,fi,k.reversedDepth),He=this.localClippingEnabled,ve=te.init(this.clippingPlanes,He),T=De.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let We=E.xr.getDepthSensingMesh();We!==null&&Qi(We,k,-1/0,E.sortObjects)}Qi(A,k,0,E.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),E.sortObjects===!0&&T.sort(be,nt),mt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,mt&&Ze.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&te.beginShadows();let $=M.state.shadowsArray;if(Ce.render($,A,k),ve===!0&&te.endShadows(),(Z&&C.hasRenderPass())===!1){let We=T.opaque,Ae=T.transmissive;if(M.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Ae.length>0)for(let Je=0,ct=ze.length;Je<ct;Je++){let wt=ze[Je];Li(We,Ae,A,wt)}mt&&Ze.render(A);for(let Je=0,ct=ze.length;Je<ct;Je++){let wt=ze[Je];vi(T,A,wt,wt.viewport)}}else Ae.length>0&&Li(We,Ae,A,k),mt&&Ze.render(A),vi(T,A,k)}q!==null&&V===0&&(lt.updateMultisampleRenderTarget(q),lt.updateRenderTargetMipmap(q)),Z&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,k),Ne.resetDefaultState(),O=-1,X=null,b.pop(),b.length>0?(M=b[b.length-1],lt.setTextureUnits(M.state.textureUnits),ve===!0&&te.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function Qi(A,k,ee,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let We=k.isArrayCamera?we:le;if(!A.frustumCulled||A.intersectsFrustum(We)){Z&&$e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ue);let Ae=me.update(A),ze=A.material;ze.visible&&T.push(A,Ae,ze,ee,$e.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let We=k.isArrayCamera?we:le;if(!A.frustumCulled||A.intersectsFrustum(We)){let Ae=me.update(A),ze=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$e.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),$e.copy(Ae.boundingSphere.center)),$e.applyMatrix4(A.matrixWorld).applyMatrix4(Ue)),Array.isArray(ze)){let Je=Ae.groups;for(let ct=0,wt=Je.length;ct<wt;ct++){let Ke=Je[ct],Xe=ze[Ke.materialIndex];Xe&&Xe.visible&&T.push(A,Ae,Xe,ee,$e.z,Ke,k)}}else ze.visible&&T.push(A,Ae,ze,ee,$e.z,null,k)}}}let Pe=A.children;for(let We=0,Ae=Pe.length;We<Ae;We++)Qi(Pe[We],k,ee,Z)}function vi(A,k,ee,Z){let{opaque:$,transmissive:Pe,transparent:We}=A;M.setupLightsView(ee),ve===!0&&te.setGlobalState(E.clippingPlanes,ee),Z&&ye.viewport(j.copy(Z)),$.length>0&&gn($,k,ee),Pe.length>0&&gn(Pe,k,ee),We.length>0&&gn(We,k,ee),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Li(A,k,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ke=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:Ke?An:jn,minFilter:ls,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[Z.id],We=Z.viewport||j;Pe.setSize(We.z*E.transmissionResolutionScale,We.w*E.transmissionResolutionScale);let Ae=E.getRenderTarget(),ze=E.getActiveCubeFace(),Je=E.getActiveMipmapLevel();E.setRenderTarget(Pe),E.getClearColor(B),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),mt&&Ze.render(ee);let ct=E.toneMapping;E.toneMapping=Hi;let wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ve===!0&&te.setGlobalState(E.clippingPlanes,Z),gn(A,ee,Z),lt.updateMultisampleRenderTarget(Pe),lt.updateRenderTargetMipmap(Pe),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Xe=0,Yt=k.length;Xe<Yt;Xe++){let Pt=k[Xe],{object:Ut,geometry:ln,material:qe,group:En}=Pt;if(qe.side===jt&&Ut.layers.test(Z.layers)){let Rt=qe.side;qe.side=Dn,qe.needsUpdate=!0,zt(Ut,ee,Z,ln,qe,En),qe.side=Rt,qe.needsUpdate=!0,Ke=!0}}Ke===!0&&(lt.updateMultisampleRenderTarget(Pe),lt.updateRenderTargetMipmap(Pe))}E.setRenderTarget(Ae,ze,Je),E.setClearColor(B,J),wt!==void 0&&(Z.viewport=wt),E.toneMapping=ct}function gn(A,k,ee){let Z=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Pe=A.length;$<Pe;$++){let We=A[$],{object:Ae,geometry:ze,group:Je}=We,ct=We.material;ct.allowOverride===!0&&Z!==null&&(ct=Z),Ae.layers.test(ee.layers)&&zt(Ae,k,ee,ze,ct,Je)}}function zt(A,k,ee,Z,$,Pe){N!==null&&$.isNodeMaterial&&N.setObject(A,$),A.onBeforeRender(E,k,ee,Z,$,Pe),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(E,k,ee,Z,A,Pe),$.transparent===!0&&$.side===jt&&$.forceSinglePass===!1?($.side=Dn,$.needsUpdate=!0,E.renderBufferDirect(ee,k,Z,$,A,Pe),$.side=Es,$.needsUpdate=!0,E.renderBufferDirect(ee,k,Z,$,A,Pe),$.side=jt):E.renderBufferDirect(ee,k,Z,$,A,Pe),A.onAfterRender(E,k,ee,Z,$,Pe)}function Jn(A){let k=0;for(let ee of A)ee.texture!==null&&k++;return k}function fs(A,k,ee){k.isScene!==!0&&(k=pt);let Z=it.get(A),$=M.state.lights,Pe=M.state.shadowsArray,We=$.state.version,Ae=ae.getParameters(A,$.state,Pe,k,ee,M.state.lightProbeGridArray),ze=ae.getProgramCacheKey(Ae),Je=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=R.get(A.envMap||Z.environment,ct),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",Mt),Je=new Map,Z.programs=Je,Z.programVariants=new Map);let wt=Je.get(ze);if(wt!==void 0){if(Z.currentProgram===wt&&Z.lightsStateVersion===We)return eo(A,Ae),wt}else Ae.uniforms=ae.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ee,Ae),A.onBeforeCompile(Ae,E),wt=ae.acquireProgram(Ae,ze),Je.set(ze,wt),Z.uniforms=Ae.uniforms;let Ke=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=te.uniform),eo(A,Ae),Z.needsLights=Ns(A),Z.lightsStateVersion=We,Z.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.sunLights.value=$.state.sun,Ke.sunLightShadows.value=$.state.sunShadow,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.sunShadowMatrix.value=$.state.sunShadowMatrix,Ke.sunShadowCascade.value=$.state.sunShadowCascade,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Jn(M.state.lightProbeGridArray),Z.currentProgram=wt,Z.uniformsList=null,wt}function Ka(A,k,ee,Z,$){let Pe=it.get(A),We=Pe.currentProgram.id+","+Z+","+$,Ae=Pe.programVariants.get(We);return Ae===void 0?(Ae=fs(A,k,ee),Pe.programVariants.set(We,Ae)):(Pe.currentProgram=Ae,Pe.uniformsList=null,Pe.outputColorSpace=Z,Pe.toneMapping=$),Ae}function ja(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Br.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function eo(A,k){let ee=it.get(A);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function ci(A,k,ee,Z,$){k.isScene!==!0&&(k=pt),lt.resetTextureUnits();let Pe=k.fog,We=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ae=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:At.workingColorSpace,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Je=R.get(Z.envMap||We,ze),ct=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,wt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ke=!!ee.morphAttributes.position,Xe=!!ee.morphAttributes.normal,Yt=!!ee.morphAttributes.color,Pt=Hi;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pt=E.toneMapping);let Ut=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ln=Ut!==void 0?Ut.length:0,qe=it.get(Z),En=M.state.lights;if(ve===!0&&(He===!0||A!==X)){let Ft=A===X&&Z.id===O;te.setState(Z,A,Ft)}let Rt=!1,Di=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==En.state.version||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==Je||Z.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==te.numPlanes||qe.numIntersection!==te.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==wt||qe.morphTargets!==Ke||qe.morphNormals!==Xe||qe.morphColors!==Yt||qe.morphTargetsCount!==ln||qe.numLightProbeGrids!==Jn(M.state.lightProbeGridArray)?Rt=!0:(qe.outputColorSpace!==Ae||qe.toneMapping!==Pt)&&(Di=!0):(Rt=!0,qe.__version=Z.version);let Zt=qe.currentProgram;(Rt===!0||Di===!0)&&(Zt=Di===!0?Ka(Z,k,$,Ae,Pt):fs(Z,k,$),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,Zt,qe));let yi=!1,Ni=!1,Ji=!1,Et=Zt.getUniforms(),fn=qe.uniforms;if(ye.useProgram(Zt.program)&&(yi=!0,Ni=!0,Ji=!0),Z.id!==O&&(O=Z.id,Ni=!0),yi||X!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(z,"projectionMatrix",A.projectionMatrix),Et.setValue(z,"viewMatrix",A.matrixWorldInverse);let nn=Et.map.cameraPosition;nn!==void 0&&nn.setValue(z,rt.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,Ni=!0,Ji=!0)}if(qe.needsLights&&(En.state.sunShadowMap.length>0&&Et.setValue(z,"sunShadowMap",En.state.sunShadowMap,lt),En.state.directionalShadowMap.length>0&&Et.setValue(z,"directionalShadowMap",En.state.directionalShadowMap,lt),En.state.spotShadowMap.length>0&&Et.setValue(z,"spotShadowMap",En.state.spotShadowMap,lt),En.state.pointShadowMap.length>0&&Et.setValue(z,"pointShadowMap",En.state.pointShadowMap,lt)),$.isSkinnedMesh){Et.setOptional(z,$,"bindMatrix"),Et.setOptional(z,$,"bindMatrixInverse");let Ft=$.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Et.setValue(z,"boneTexture",Ft.boneTexture,lt))}$.isBatchedMesh&&(Et.setOptional(z,$,"batchingTexture"),Et.setValue(z,"batchingTexture",$._matricesTexture,lt),Et.setOptional(z,$,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",$._indirectTexture,lt),Et.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",$._colorsTexture,lt));let Jt=ee.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&L.update($,ee,Zt),(Ni||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Et.setValue(z,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=E_()),Ni){if(Et.setValue(z,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&xc(fn,Ji),Pe&&Z.fog===!0&&Ee.refreshFogUniforms(fn,Pe),Ee.refreshMaterialUniforms(fn,Z,ue,_e,M.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Ft=y,nn=0;for(let hi of M.state.lightProbeGridArray)hi.texture!==null&&(Ft.textures[nn]=hi.texture,Ft.min[nn]=hi.boundingBox.min,Ft.max[nn]=hi.boundingBox.max,Ft.resolution[nn]=hi.resolution,Ft.intensity[nn]=hi.intensity,nn++);for(let hi in Ft)Ft[hi].length=nn;fn.probesSH.value=Ft.textures,fn.probesMin.value=Ft.min,fn.probesMax.value=Ft.max,fn.probesResolution.value=Ft.resolution,fn.probesIntensity.value=Ft.intensity}Br.upload(z,ja(qe),fn,lt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Br.upload(z,ja(qe),fn,lt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(z,"center",$.center),Et.setValue(z,"modelViewMatrix",$.modelViewMatrix),Et.setValue(z,"normalMatrix",$.normalMatrix),Et.setValue(z,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Ft=Z.uniformsGroups;for(let nn=0,hi=Ft.length;nn<hi;nn++){let Zr=Ft[nn];Oe.update(Zr,Zt),Oe.bind(Zr,Zt)}}return Zt}function xc(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Ns(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,k,ee){let Z=it.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),it.get(A.texture).__webglTexture=k,it.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let ee=it.get(A);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,ee=0){q=A,Q=k,V=ee;let Z=null,$=!1,Pe=!1;if(A){let Ae=it.get(A);if(Ae.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,Ae.__webglFramebuffer),j.copy(A.viewport),ie.copy(A.scissor),Te=A.scissorTest,ye.viewport(j),ye.scissor(ie),ye.setScissorTest(Te),O=-1;return}else if(Ae.__webglFramebuffer===void 0)lt.setupRenderTarget(A);else if(Ae.__hasExternalTextures)lt.rebindTextures(A,it.get(A.texture).__webglTexture,it.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Ae.__boundDepthTexture!==ct){if(ct!==null&&it.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Pe=!0);let Je=it.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?Z=Je[k][ee]:Z=Je[k],$=!0):A.samples>0&&lt.useMultisampledRTT(A)===!1?Z=it.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[ee]:Z=Je,j.copy(A.viewport),ie.copy(A.scissor),Te=A.scissorTest}else j.copy(Le).multiplyScalar(ue).round(),ie.copy(st).multiplyScalar(ue).round(),Te=ft;if(ee!==0&&(Z=P),ye.bindFramebuffer(z.FRAMEBUFFER,Z)&&ye.drawBuffers(A,Z),ye.viewport(j),ye.scissor(ie),ye.setScissorTest(Te),$){let Ae=it.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,ee)}else if(Pe){let Ae=k;for(let ze=0;ze<A.textures.length;ze++){let Je=it.get(A.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,Je.__webglTexture,ee,Ae)}}else if(A!==null&&ee!==0){let Ae=it.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,ee)}O=-1};function _c(A){let k=it.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=It.textureFormatReadable(A.format),k.__typeReadable=It.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,ee,Z,$,Pe,We,Ae=0){if(!(A&&A.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We]),Array.isArray(ze)&&(ze=ze[0]),ze){let Je=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,ze);try{let ct=A.textures[Ae],wt=ct.format,Ke=ct.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ae);let Xe=_c(ct);if(Xe.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&ee>=0&&ee<=A.height-$&&z.readPixels(k,ee,Z,$,Me.convert(wt),Me.convert(Ke),Pe)}finally{ye.bindFramebuffer(z.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,k,ee,Z,$,Pe,We,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We]),Array.isArray(ze)&&(ze=ze[0]),ze)if(k>=0&&k<=A.width-Z&&ee>=0&&ee<=A.height-$){let Je=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,ze);let ct=A.textures[Ae],wt=ct.format,Ke=ct.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ae);let Xe=_c(ct);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Yt),z.bufferData(z.PIXEL_PACK_BUFFER,Pe.byteLength,z.STREAM_READ),z.readPixels(k,ee,Z,$,Me.convert(wt),Me.convert(Ke),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(z.READ_FRAMEBUFFER,Je);let Pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vd(z,Pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Yt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Yt),z.deleteSync(Pt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,ee=0){let Z=Math.pow(2,-ee),$=Math.floor(A.image.width*Z),Pe=Math.floor(A.image.height*Z),We=k!==null?k.x:0,Ae=k!==null?k.y:0;lt.setTexture2D(A,0),ye.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,We,Ae,$,Pe),ye.unbindTexture()},this.copyTextureToTexture=function(A,k,ee=null,Z=null,$=0,Pe=0){let We,Ae,ze,Je,ct,wt,Ke,Xe,Yt,Pt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ee!==null)We=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,Je=ee.min.x,ct=ee.min.y,wt=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-$);We=Math.floor(A.width*Et),Ae=Math.floor(A.height*Et),A.isDataArrayTexture?ze=Pt.depth:A.isData3DTexture?ze=Math.floor(Pt.depth*Et):ze=1,Je=0,ct=0,wt=0}Z!==null?(Ke=Z.x,Xe=Z.y,Yt=Z.z):(Ke=0,Xe=0,Yt=0);let Ut=Me.convert(k.format),ln=Me.convert(k.type),qe;k.isData3DTexture?(lt.setTexture3D(k,0),qe=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(lt.setTexture2DArray(k,0),qe=z.TEXTURE_2D_ARRAY):(lt.setTexture2D(k,0),qe=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let En=ye.getParameter(z.UNPACK_ROW_LENGTH),Rt=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),Di=ye.getParameter(z.UNPACK_SKIP_PIXELS),Zt=ye.getParameter(z.UNPACK_SKIP_ROWS),yi=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,Pt.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pt.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),ye.pixelStorei(z.UNPACK_SKIP_ROWS,ct),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,wt);let Ni=A.isDataArrayTexture||A.isData3DTexture,Ji=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Et=it.get(A),fn=it.get(k),Jt=it.get(Et.__renderTarget),Ft=it.get(fn.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let nn=0;nn<ze;nn++)Ni&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.get(A).__webglTexture,$,wt+nn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.get(k).__webglTexture,Pe,Yt+nn)),z.blitFramebuffer(Je,ct,Je+We,ct+Ae,Ke,Xe,Ke+We,Xe+Ae,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||it.has(A)){let Et=it.get(A),fn=it.get(k);ye.bindFramebuffer(z.READ_FRAMEBUFFER,F),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Jt=0;Jt<ze;Jt++)Ni?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.__webglTexture,$,wt+Jt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,$),Ji?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,Pe,Yt+Jt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,Pe),$!==0?z.blitFramebuffer(Je,ct,Je+We,ct+Ae,Ke,Xe,Ke+We,Xe+Ae,z.COLOR_BUFFER_BIT,z.NEAREST):Ji?z.copyTexSubImage3D(qe,Pe,Ke,Xe,Yt+Jt,Je,ct,We,Ae):z.copyTexSubImage2D(qe,Pe,Ke,Xe,Je,ct,We,Ae);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ji?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(qe,Pe,Ke,Xe,Yt,We,Ae,ze,Ut,ln,Pt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,Pe,Ke,Xe,Yt,Pt.width,Pt.height,ze,Ut,Pt.data):z.texSubImage3D(qe,Pe,Ke,Xe,Yt,We,Ae,ze,Ut,ln,Pt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pe,Ke,Xe,We,Ae,Ut,ln,Pt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pe,Ke,Xe,Pt.width,Pt.height,Ut,Pt.data):z.texSubImage2D(z.TEXTURE_2D,Pe,Ke,Xe,We,Ae,Ut,ln,Pt);ye.pixelStorei(z.UNPACK_ROW_LENGTH,En),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Di),ye.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,yi),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(qe),ye.unbindTexture()},this.initRenderTarget=function(A){it.get(A).__webglFramebuffer===void 0&&lt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?lt.setTextureCube(A,0):A.isData3DTexture?lt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?lt.setTexture2DArray(A,0):lt.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){Q=0,V=0,q=null,ye.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Qa=new U;function _i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(e),Qa[n]=0,Qa.normalize();let c=.5*a/(a+o),h=1-Qa.angleTo(i)/l;return Math.sign(Qa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Un=class i extends Tn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,_=new U,p=.5/a;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),u[v+0]=_i(_,c,"z","y",r,n),u[v+1]=1-_i(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),u[v+0]=1-_i(_,c,"z","y",r,n),u[v+1]=1-_i(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),u[v+0]=1-_i(_,c,"x","z",r,e),u[v+1]=_i(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[v+0]=1-_i(_,c,"x","z",r,e),u[v+1]=1-_i(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[v+0]=1-_i(_,c,"x","y",r,e),u[v+1]=1-_i(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),u[v+0]=_i(_,c,"x","y",r,e),u[v+1]=1-_i(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ja(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=hf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);let g=hf(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function hf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Qn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new hn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);o.setComponent(d+f,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var C_=new Float64Array(1),hM=new Int32Array(C_.buffer);var kn=Math.PI,Js=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),R_=i=>1+2*Math.pow(i-1,3)+1*Math.pow(i-1,2),vn=(i,e,t)=>i+(e-i)*t,uf=7,dn=()=>(uf=uf*16807%2147483647)/2147483647;function hs(i,e){let t=[],n=new Fe(i);return{G:t,add(s,r,a=0,o=0,l=0,c=0,h=0,f=0){s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let d=new Ct().compose(new U(a,o,l),new si().setFromEuler(new mi(h,f,c)),new U(1,1,1));s.applyMatrix4(d);let u=new Fe(r).lerp(n,e),g=s.attributes.position.count,_=new Float32Array(g*3);for(let p=0;p<g;p++)_.set([u.r,u.g,u.b],p*3);s.setAttribute("color",new hn(_,3)),t.push(s)},fin(s){return new pe(Ja(t),s)}}}var Nt=(i,e,t)=>new Tn(i,e,t);function I_(i,e,t,n){let s=hs(n.teinte,n.k),r=hs("#000",0),a=2.4,o=i*.72,l="#5a3319",c=a/2,h=new zn;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(i/2,e),h.lineTo(0,e+o),h.lineTo(-i/2,e),h.closePath(),s.add(new ai(h,{depth:a,bevelEnabled:!1}),t,0,0,-a/2);let f=Math.atan2(o,i/2),d=Math.hypot(i/2,o)+.34;[-1,1].forEach(T=>{let M=T*(i/4+.04),x=e+o/2-.02;s.add(Nt(d,.13,a+.42),n.toit||"#8f3a24",M,x+.05,0,-T*f),n.neige&&s.add(Nt(d*.97,.13,a+.46),"#ffffff",M+T*.075,x+.15,0,-T*f)});let u=(T,M,x,b,C=0)=>s.add(Nt(T,M,.07),l,x,b,c+.02,C),g=Math.max(1,Math.round(e/1.35)),_=e/g;for(let T=0;T<=g;T++)u(i,.1,0,Math.max(.06,T*_));let p=Math.round(i/.72);for(let T=0;T<=p;T++)u(.09,e,-i/2+.045+T*(i-.09)/p,e/2);u(.09,o*.96,0,e+o*.47),u(i*.52,.09,0,e+o*.46),[-1,1].forEach(T=>{u(.08,o*.78,T*i*.13,e+o*.26,T*.75);for(let M=g>1?1:0;M<g;M++)u(.08,_*1.08,T*(i/2-(i-.09)/p/2),_*(M+.5),T*.55)});let m=(T,M,x,b)=>{if(s.add(Nt(x+.1,b+.1,.05),"#fff6e6",T,M,c+.05),r.add(Nt(x,b,.05),n.vitre[dn()<n.allume?0:1],T,M,c+.07),s.add(Nt(.035,b,.02),"#fff6e6",T,M,c+.1),s.add(Nt(x,.035,.02),"#fff6e6",T,M,c+.1),[-1,1].forEach(C=>s.add(Nt(x*.42,b+.08,.05),n.volet,T+C*(x*.76+.03),M,c+.06)),n.fleurs)for(let C=0;C<5;C++)s.add(new Ms(.065,0),["#ff4d5e","#ffffff","#ffc533"][C%3],T-x*.45+C*x*.23,M-b/2-.07,c+.13);n.neige&&s.add(Nt(x+.16,.07,.14),"#ffffff",T,M-b/2-.07,c+.1)},v=i>2.6?3:2;for(let T=0;T<g;T++)for(let M=0;M<v;M++){let x=(M-(v-1)/2)*(i/v);!T&&M===v>>1?(s.add(Nt(.52,.95,.06),"#6e2a1a",x,.48,c+.06),r.add(Nt(.3,.3,.04),n.vitre[0],x,.72,c+.1)):m(x,_*(T+.52),.36,.48)}if(m(0,e+o*.27,.28,.34),s.add(Nt(.3,.8,.3),"#9a5a44",i*.24,e+o*.78,-.3),n.neige&&s.add(Nt(.36,.1,.36),"#fff",i*.24,e+o*.78+.43,-.3),n.cigogne){let T=i*.24,M=e+o*.78+.42;s.add(new Bn(.34,.24,.16,12),"#7a5432",T,M+.06,-.3);let x=(b,C,E,I,N=0)=>s.add(new Kt(b,14,10),C,T+E,M+I,-.3+N);[-.05,.05].forEach(b=>s.add(Nt(.03,.34,.03),"#ff6a2a",T+b,M+.28,-.3)),x(.2,"#fff",0,.55),x(.13,"#1a1a1a",.17,.5),s.add(new Bn(.05,.07,.36,8),"#fff",T-.15,M+.8,-.3,.25),x(.095,"#fff",-.2,1),s.add(new $n(.035,.36,8),"#ff6a2a",T-.45,M+.97,-.3,kn/2+.12)}let S=new tt,y=s.fin(n.mat);return S.add(y),S.add(r.fin(n.lum)),S}function P_(i){let e=hs(i.teinte,i.k),t=hs("#000",0);e.add(Nt(1.5,5.2,1.5),"#f3e4c8",0,2.6),[.08,2.2,3.7,5.15].forEach(s=>e.add(Nt(1.62,.12,1.62),"#c9785a",0,s)),[-1,1].forEach(s=>e.add(Nt(.16,5.2,.1),"#c9785a",s*.7,2.6,.75)),e.add(new $n(1.22,2.9,4),i.toit||"#7c3a2a",0,6.65,0,0,0,kn/4),i.neige&&e.add(new $n(.72,1.72,4),"#fff",0,7.32,.02,0,0,kn/4),t.add(new Ri(.42,28),i.vitre[0],0,4.45,.78),e.add(Nt(.05,.3,.02),"#222",0,4.57,.8),e.add(Nt(.22,.05,.02),"#222",.1,4.45,.8),[-.3,.3].forEach(s=>t.add(Nt(.24,.7,.05),i.vitre[0],s,2.95,.77)),e.add(new Kt(.09,10,8),"#ffc533",0,8.15);let n=new tt;return n.add(e.fin(i.mat),t.fin(i.lum)),n}function L_(i,e=1.9){let t=hs(i.teinte,i.k);if(t.add(new Bn(.1,.14,.5,8),"#5a3319",0,.25),i.neige)for(let s=0;s<3;s++)t.add(new $n(.8-s*.2,e*.5,12),"#1c6b3e",0,.55+e*.2+s*e*.27),t.add(new $n(.5-s*.13,e*.29,12),"#ffffff",0,.62+e*.31+s*e*.27);else t.add(new Ms(.72,2),"#3fae5a",0,1.25),t.add(new Ms(.5,2),"#52c06c",.35,1.65,.1),t.add(new Ms(.46,2),"#37994e",-.4,1.55,.1);let n=new tt;return n.add(t.fin(i.mat)),n}function D_(i){let e=new tt,t=[],n=["#2f6fd0","#ffc533","#2e9e5b","#ff7a1a","#e0409a","#c91817","#7a4fd0"],s=(o,l,c,h=20)=>new Bn(o,l,c,h);n.forEach((o,l)=>{let c=hs("#fff",0);c.add(s(.5,.5,.12,30),"#e0ad6d",0,1.32,0,0,kn/2),c.add(s(.46,.46,.06,30),o,0,1.32,.08,0,kn/2),c.add(Nt(.2,.5,.13),"#e0ad6d",0,.62,0),[-1,1].forEach(f=>{c.add(new Kt(.105,12,8),"#fff",f*.16,1.4,.1),c.add(new Kt(.055,10,8),"#111",f*.15,1.39,.185),c.add(Nt(.16,.1,.28),"#fff",f*.14,.06,.05),c.add(Nt(.07,.32,.07),"#fff",f*.12,.25,0)}),c.add(new wn(.13,.028,6,16,kn),"#3a0506",0,1.24,.12,kn),c.add(new $n(.25,.55,18),n[(l+3)%7],0,2.02,0,-.08),c.add(new Kt(.075,10,8),"#fff",.03,2.32,0),l%2?(c.add(s(.018,.018,1.5,6),"#fff",.55,1.5,.1),c.add(Nt(.5,.34,.02),["#c91817","#2f5fa7","#ffc533"][l%3],.8,2.08,.1)):(c.add(s(.2,.2,.24,18),"#fff",0,.8,.28,0,kn/2),c.add(s(.205,.205,.06,18),"#c91817",0,.8,.4,0,kn/2));let h=c.fin(i);h.userData={i:l,x:l*1.5+(l>3?3.6:0)},e.add(h),t.push(h)});let r=hs("#fff",0);r.add(Nt(2.6,.5,1.1),"#c91817",0,.62,0),r.add(Nt(2.7,.1,1.2),"#ffc533",0,.9,0);for(let o=0;o<9;o++)r.add(new Kt(.13,10,8),["#fff","#2f6fd0","#2e9e5b"][o%3],-1.2+o*.3,.4,.58);[-.85,.85].forEach(o=>{r.add(s(.3,.3,.14,20),"#222",o,.22,.6,0,kn/2),r.add(s(.12,.12,.16,14),"#ffc533",o,.22,.61,0,kn/2)}),r.add(new Kt(.85,28,20),"#fffaf0",0,1.78,0),r.add(new wn(.855,.05,8,40),"#c91817",0,1.78,0,0,kn/2.4),[-1.1,1.1].forEach(o=>{r.add(s(.03,.03,1.7,6),"#fff",o,1.7,0),r.add(Nt(.5,.32,.02),"#2f5fa7",o+.25,2.36,0)});let a=r.fin(i);return a.userData={i:9,x:7.6,char:1},e.add(a),t.push(a),{g:e,maj(o){t.forEach(l=>{let c=l.userData,h=9.5-((o*1.15+17-c.x)%26+26)%26,f=Math.abs(Math.sin(o*4.2+c.i*1.1));l.position.set(h,c.char?Math.abs(Math.sin(o*8))*.03:f*.24,0),l.rotation.set(0,c.char?0:-.45,c.char?0:Math.sin(o*4.2+c.i*1.1)*.13),l.scale.setScalar(c.char?1:.95)})}}}function N_(){let i=hs("#fff",0),e="#0a2c1d",t=(r,a,o,l=1,c=1)=>{let h=new Kt(r,12,8);h.scale(l,c,.6),i.add(h,e,a,o)},n=(r,a,o,l,c=.035)=>i.add(Nt(Math.hypot(o-r,l-a),c,c),e,(r+o)/2,(a+l)/2,0,Math.atan2(l-a,o-r));return t(.34,0,.42,1.5,.7),n(-.55,.1,.6,.1,.05),n(.6,.1,.74,.28,.05),n(-.3,.1,-.3,.4),n(.3,.1,.3,.4),n(-.5,.5,-.62,.95,.09),t(.27,-.05,.98),n(-.05,.55,-.05,.8,.12),i.add(new $n(.17,.36,10),e,-.12,1.32,0,.35),t(.22,-.42,.72),[1.35,2.15,2.95].forEach((r,a)=>{let o=.42+a*.07;t(.2,r,o,1.55,.8),n(r+.24,o+.05,r+.4,o+.36,.09),t(.1,r+.46,o+.4,1.4,.9),n(r-.22,o-.05,r-.42,o-.34),n(r-.16,o-.08,r-.2,o-.4),n(r+.2,o-.05,r+.44,o-.26),n(r+.14,o-.08,r+.3,o-.38),n(r+.4,o+.46,r+.3,o+.72,.028),n(r+.34,o+.6,r+.46,o+.74,.025),n(r+.34,o+.6,r+.2,o+.68,.025)}),n(.6,.45,2.9,.56,.018),i.add(new Kt(.06,10,8),"#ff4a3a",3.55,.97,.1),i.fin(new Ht({vertexColors:!0,toneMapped:!1}))}function df(i,e,t,n=1){let s=n>1?84:46,r=e*s,a=new an(new kt(1,1),new Ht({map:i,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),r),o=new Gt,l=new Fe,c=Array.from({length:e},(f,d)=>({t:-d*1.15-.8,p:null}));a.frustumCulled=!1;let h=Array.from({length:s},(f,d)=>{let u=1-2*(d+.5)/s,g=d*2.39996,_=Math.sqrt(1-u*u);return[Math.cos(g)*_,u,Math.sin(g)*_]});for(let f=0;f<r;f++)a.setColorAt(f,l.set("#000"));return{m:a,maj(f,d){c.forEach((u,g)=>{u.t+=f*(d?1.5:1),(u.t>2.6||!u.p&&u.t>0)&&(u.t=0,u.p=t(),u.c=new Fe(["#ffd27a","#ff6a5a","#9dffb0","#8fc8ff","#ffb0ec"][Math.random()*5|0]),u.r=(1.3+Math.random()*.8)*n);let _=u.p&&u.t>=0,p=u.t-.65;if(!((!_||p>1.8)&&u.z)){u.z=!_||p>1.8;for(let m=0;m<s;m++){let v=g*s+m,S=h[m];if(!_||p>1.8)o.scale.setScalar(0);else if(p<0){let y=Js(u.t/.65-m*.011);o.position.set(u.p[0],u.p[1]-4.5*(1-y)*(1-y),u.p[2]),o.scale.setScalar(m<14?.2*(1-m/14):0)}else{let y=1-Math.pow(1-Js(p/1.5),3);o.position.set(u.p[0]+S[0]*y*u.r,u.p[1]+S[1]*y*u.r-p*p*.42,u.p[2]+S[2]*y*u.r),o.scale.setScalar((n>1?.36:.44)*(1-Js(p/1.8))*(.7+.5*Math.sin(p*22+m)))}o.updateMatrix(),a.setMatrixAt(v,o.matrix),a.setColorAt(v,p<.12&&p>=0?l.set("#fff"):u.c||l.set("#000"))}}}),a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}}}var li=typeof innerWidth<"u"&&innerWidth<768;function ff(i,e,t,n=()=>!0){let s=()=>r.push({g:new tt,E:[]}),r=[],a=()=>new xi({vertexColors:!0}),o=()=>new Ht({vertexColors:!0,toneMapped:!1});function l(f,d){f.mat=a(),f.mat.color.setScalar(f.clair||1),f.lum=o();let u=new tt,g=[];i.add(u);let _=document.createElement("canvas");_.width=4,_.height=128;let p=_.getContext("2d"),m=p.createLinearGradient(0,0,0,128);m.addColorStop(0,"rgba(255,255,255,0)"),m.addColorStop(.18,"rgba(255,255,255,1)"),m.addColorStop(.5,"rgba(255,255,255,.75)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.fillRect(0,0,4,128);let v=new pe(new kt(60,8.6),new Ht({color:f.sol,map:new Ci(_),transparent:!0,depthWrite:!1}));v.rotation.x=-kn/2,v.position.set(0,-.5,-8.9),v.renderOrder=-1,u.add(v);let S=(M,x,b,C,E=1)=>{M.position.set(x,-.5,b),M.userData={d:C,s:E,x},u.add(M),g.push(M)},y=()=>{let M=new tt;return[0,1].forEach(x=>{let b=[];g.forEach(C=>{let E=C.children[x];if(!E)return;let I=E.geometry.clone();I.applyMatrix4(new Ct().compose(C.position,new si,new U().setScalar(C.userData.s))),b.push(I)}),M.add(new pe(Ja(b),x?f.lum:f.mat))}),M.visible=!1,u.add(M),M};return[[-11.4,-9.4,2.5,2.7],[-8.6,-10.2,2.9,1.9],[-5.9,-9.3,2.3,2.8],[-3.3,-10,2.7,2],[3.3,-9.6,2.5,2.75],[6,-9.2,2.9,1.8],[8.8,-10,2.4,2.7]].forEach((M,x)=>S(I_(M[2],M[3],d[x%d.length],{...f,volet:f.volets[x%f.volets.length],cigogne:x===4&&f.cig}),M[0],M[1],.12+Math.abs(M[0])*.05)),S(P_(f),-1.9,-11.6,.05,.74),[[-7.3,-7.9],[-1.6,-8.6],[4.7,-7.7],[7.6,-7.8],[1.9,-8.8],[-10,-7.7]].forEach((M,x)=>S(L_(f,1.6+x%3*.25),M[0],M[1],.45+x*.06)),{g:u,E:g,F:y()}}function c(f,d,u,g){let _=d.length,p=new an(new kt(1,1),new Ht({map:e,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),_),m=new Gt,v=new Fe;d.forEach((y,T)=>{m.position.set(...y),m.scale.setScalar(g*(y[3]||1)),m.updateMatrix(),p.setMatrixAt(T,m.matrix),p.setColorAt(T,v.set(u[T%u.length]))}),p.frustumCulled=!1,f.add(p);let S=d.map((y,T)=>new Fe(u[T%u.length]));return y=>{for(let T=0;T<_;T++)p.setColorAt(T,v.copy(S[T]).multiplyScalar(.45+.55*Math.abs(Math.sin(y*1.7+T*1.9))));p.instanceColor.needsUpdate=!0}}let h=(f,d,u,g,_,p)=>Array.from({length:p},(m,v)=>{let S=v/(p-1);return[vn(f,d,S),u-g*4*S*(1-S),_]});if(!n(0))s();else{let f=l({teinte:"#0f5a3a",k:.34,sol:"#8fcfb0",clair:1.4,neige:1,vitre:["#ffc861","#20493a"],allume:.55,volets:["#2e7d57","#b23a2e","#2f5fa7"]},["#f3e6cf","#e8cfa2","#d9e4dc","#eac7ae"]),d=new pe(new Ri(.85,48),new Ht({color:"#fff6d8",toneMapped:!1}));d.position.set(li?3.1:4.6,li?4.75:5.5,-14);let u=new pe(new kt(6.5,6.5),new Ht({map:e,transparent:!0,opacity:.34,depthWrite:!1,blending:Nn,color:"#ffefb8"}));u.position.set(li?3.1:4.6,li?4.75:5.5,-14.1),f.g.add(u,d);let g=c(f.g,Array.from({length:34},()=>[vn(-15,14,dn()),vn(4.5,9.4,dn()),-15,.5+dn()]),["#fff","#d7ffe9"],.2),_=N_();f.g.add(_),r.push({...f,maj:(p,m,v,S)=>{g(p);let y=(S-1.8)%11/5.2;_.visible=S>1.8&&y<1,_.position.set(vn(-6,11,y),(li?3.3:4.05)+Math.sin(y*kn)*.85+Math.sin(p*3)*.08,-13.2),_.rotation.z=vn(.22,-.2,y),_.scale.setScalar(.62)}})}if(!n(1))s();else{let f=l({teinte:"#7a0f10",k:.36,sol:"#e9a99c",clair:1.45,neige:1,vitre:["#ffd27a","#ffb84a"],allume:.8,volets:["#1c8a4a","#8d1412","#f3e6cf"]},["#f6dfc0","#efc9a0","#f3e6cf","#e2b08c"]),d=[...h(-12,-5.2,5.2,1.1,-7.4,20),...h(-5.2,1.2,5.2,1.2,-7.4,20),...h(1.2,8.5,5.2,1.3,-7.4,22)],u=c(f.g,d,["#ffd98a","#ff8a5a","#fff3cf","#8dffb0"],.44),g=c(f.g,Array.from({length:22},()=>[vn(-13,10,dn()),vn(.6,7.5,dn()),vn(-6.6,-6,dn()),.6+dn()]),["#a8502c","#a8803c"],.85),_=df(e,4,()=>[vn(-4,8,Math.random()),vn(4.5,5.5,Math.random()),-14]);f.g.add(_.m),r.push({...f,maj:(p,m,v)=>{u(p),g(p*.5),_.maj(m,v>.5)}})}if(!n(2))s();else{let f=l({teinte:"#8fc4ff",k:.06,clair:1.6,sol:"#8fd07a",neige:0,fleurs:1,cig:1,vitre:["#dff1ff","#a9d2ff"],allume:.5,toit:"#c4583a",volets:["#2e9e5b","#c91817","#2f5fa7","#ffffff"]},["#ffd35c","#ff9fae","#fff1d6","#8fd6c0","#ffb074","#bcd4ff"]),d=hs("#ffffff",0);[[-7.5,5.6,.8],[1.2,6.1,.6],[6.4,5.3,.85]].forEach(_=>[[0,0,.62],[.62,-.08,.46],[-.6,-.1,.44],[.2,.26,.44]].forEach(p=>d.add(new Kt(p[2]*_[2],18,12),"#ffffff",_[0]+p[0]*_[2],_[1]+p[1]*_[2],0)));let u=d.fin(new Ht({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1}));u.position.z=-14,f.g.add(u);let g=D_(a());g.g.children.forEach(_=>_.material.color.setScalar(1.7)),g.g.position.set(0,-.35,-6.6),f.g.add(g.g),r.push({...f,maj:_=>{u.position.x=Math.sin(_*.12)*1.2,g.maj(_)}})}if(!n(3))s();else{let f=new tt;i.add(f);let d=6,u=38,g=d*u,_=new an(new ys(.27,.42,4,10),new xi,g),p=new an(new Kt(.215,14,10),new xi,g),m=new an(new ys(.075,.36,3,6),new xi,g*2),v=new Fe,S=new Gt,y=[];for(let I=0;I<d;I++)for(let N=0;N<u;N++){let P=I*u+N;y.push({x:(N-(u-1)/2)*.86+I%2*.43+(dn()-.5)*.18,y:.05+I*.74,z:-7.6-I*1.05,p:dn()*6,s:.9+dn()*.2});let F=1-I*.1;_.setColorAt(P,v.set(["#c91817","#ffffff","#2f5fa7","#3a3a3a","#ffc533","#c91817","#7c1412"][dn()*7|0]).lerp(new Fe("#2a0505"),.42+.09*I)),p.setColorAt(P,v.set(["#f0c09a","#d99b73","#8d5a3c","#f7d3b5"][dn()*4|0]).lerp(new Fe("#2a0505"),.3+.1*I)),m.setColorAt(P*2,v),m.setColorAt(P*2+1,v)}[_,p,m].forEach(I=>{I.frustumCulled=!1,f.add(I)});let T=new xi({color:"#240606"});for(let I=0;I<d;I++){let N=new pe(Nt(46,.74,1.05),T);N.position.set(0,-.68+I*.74,-7.6-I*1.05),f.add(N)}let M=t("TT ROSENAU   ★   OPEN DU HAUT-RHIN   ★   20 ET 21 MARS   ★   ");M.wrapS=is,M.repeat.set(2.27,1);let x=new pe(new kt(44,.86),new Ht({map:M,toneMapped:!1}));x.position.set(0,.42,-6.2);let b=new pe(Nt(44.2,1,.1),new xi({color:"#111"}));b.position.set(0,.42,-6.27),f.add(x,b);let C=new an(new kt(1,1),new Ht({map:e,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),7),E=Array.from({length:7},()=>({t:dn()*3,q:0}));C.frustumCulled=!1,f.add(C),r.push({g:f,E:[],maj(I,N,P){for(let F=0;F<g;F++){let W=y[F],Q=Math.max(0,Math.sin(I*1.5-W.x*.32+Math.floor(F/u)*.15)),V=Math.pow(Q,10),q=V*.38+Math.abs(Math.sin(I*5.5+W.p))*(.045+P*.3),O=W.y+q;S.rotation.set(0,0,Math.sin(I*2+W.p)*.05),S.scale.setScalar(W.s),S.position.set(W.x,O,W.z),S.updateMatrix(),_.setMatrixAt(F,S.matrix),S.position.y=O+.68*W.s,S.updateMatrix(),p.setMatrixAt(F,S.matrix);let X=Math.max(V,P*.9*(.6+.4*Math.sin(I*9+W.p)));for(let j=0;j<2;j++){let ie=j?1:-1;S.position.set(W.x+ie*(.3+.06*X),O+vn(.02,.72,X),W.z+.12),S.rotation.set(0,0,-ie*vn(.25,-.3,X)),S.scale.setScalar(W.s),S.updateMatrix(),m.setMatrixAt(F*2+j,S.matrix)}}_.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0,M.offset.x=I*.035,E.forEach((F,W)=>{F.t-=N*(1+P*2.5),F.t<0&&(F.t=.5+Math.random()*2.6,F.q=1,F.p=y[Math.random()*g|0]),F.q*=Math.pow(9e-4,N),S.rotation.set(0,0,0),S.position.set(F.p?F.p.x:0,F.p?F.p.y+.9:-50,F.p?F.p.z+.5:0),S.scale.setScalar(F.q>.03?.4+F.q*2.1:0),S.updateMatrix(),C.setMatrixAt(W,S.matrix)}),C.instanceMatrix.needsUpdate=!0}})}if(!n(4))s();else{let f=l({teinte:"#1a2a8a",k:.42,clair:1.25,sol:"#8ea2e8",neige:1,vitre:["#ffd27a","#ffb84a"],allume:.9,volets:["#c91817","#2f5fa7","#1c8a4a"]},["#f3e6cf","#e8cfa2","#d9def0","#eac7ae"]),d=c(f.g,Array.from({length:40},()=>[vn(-15,14,dn()),vn(4,9,dn()),-16,.5+dn()]),["#fff","#cfdcff"],.2),u=df(e,innerWidth<768?5:8,()=>[vn(li?-4:-9,li?4.5:9,Math.random()),vn(4.1,li?5.2:5.9,Math.random()),-13.5],li?1.25:1.7);f.g.add(u.m),r.push({...f,maj:(g,_)=>{d(g),u.maj(_,!0)}})}if(!n(5))s();else{let f=new tt;i.add(f);let d=document.createElement("canvas");d.width=2048,d.height=1024;let u=d.getContext("2d");u.fillStyle="#fff8ea",u.fillRect(0,0,2048,1024),u.fillStyle="#c91817",u.textAlign="center",[512,1536].forEach(v=>{u.font='400 70px Titre,"Arial Black",Arial',u.fillText("★ ★ ★",v,330),u.font='400 92px Titre,"Arial Black",Arial',u.fillText("40+",v,760)}),u.fillStyle="rgba(120,90,40,.22)",u.fillRect(0,509,2048,5);let g=new Ci(d);g.colorSpace=Rn,g.anisotropy=8;let _=new pe(new Kt(li?3.5:3.75,64,48),new Ln({map:g,color:"#4d473d",roughness:.8,emissive:"#fff3dc",emissiveMap:g,emissiveIntensity:.72}));_.position.set(li?0:.1,li?2.5:2.35,-9),_.rotation.set(.12,-kn/2,-.2),f.add(_);let p=new pe(new kt(17,17),new Ht({map:e,transparent:!0,opacity:.32,depthWrite:!1,blending:Nn,color:"#ff5a3c"}));p.position.set(0,2.4,-13),f.add(p);let m=c(f,Array.from({length:40},()=>[vn(-14,10,dn()),vn(-.2,7.5,dn()),vn(-8,-11.5,dn()),.5+dn()]),["#ff5a3c","#ffd9a0","#c91817"],.7);r.push({g:f,E:[],maj:v=>{m(v*.6),_.rotation.y=-kn/2+Math.sin(v*.25)*.35,_.position.y=(li?2.5:2.35)+Math.sin(v*.7)*.06}})}return r.forEach(f=>f.g.visible=!1),{M:r,maj(f,d,u,g,_,p){r.forEach((m,v)=>{let S=v===f,y=v===u.n;if(m.g.visible=S&&d>=0||y&&u.q<.7,!m.g.visible)return;let T=y&&!S?1-Js(u.q/.55):1;if(m.E.length){m.g.position.y=S?-(1-Js(d/.5))*2.2:-(1-T)*4;let M=S&&d>1.7;m.F.visible=M,m.E.forEach(x=>{if(x.visible=!M,M)return;let b=x.userData,C=S?Js((d-b.d)/.75):T,E=S?Math.max(.001,R_(C)):Math.max(.001,C);x.scale.set(b.s*(.6+.4*Math.min(1,E)),b.s*E,b.s),x.rotation.x=S?-(1-C)*.9:0})}else m.g.position.y=S?-(1-Math.pow(Js(d/.9),.5))*5:-(1-T)*6;m.maj&&m.maj(g,_,p,d)})}}}var $a=class i extends pe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Fe(t.color):new Fe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ii,f=new U,d=new U,u=new U,g=new Ct,_=new U(0,0,-1),p=new Dt,m=new U,v=new U,S=new Dt,y=new Ct,T=new un(r,a,{samples:c,type:An}),M=new Pn({name:l.name!==void 0?l.name:"unspecified",uniforms:rc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=T.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(x,b,C){let E=this.getReflectionCamera(C);if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(C.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),g.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(u),v.subVectors(d,_),v.reflect(f).negate(),v.add(d),E.position.copy(m),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(f),E.lookAt(v),E.far=C.far,E.updateMatrixWorld(),E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=E.projectionMatrix;E.isOrthographicCamera?(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-C.far,S.w=1):(S.x=(Math.sign(p.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(p.y)+N.elements[9])/N.elements[5],S.z=-1,S.w=(1+N.elements[10])/N.elements[14]),p.multiplyScalar(2/p.dot(S)),N.elements[2]=p.x,N.elements[6]=p.y,E.isOrthographicCamera?(N.elements[10]=p.z-o,N.elements[14]=p.w-1):(N.elements[10]=p.z+1-o,N.elements[14]=p.w),n.visible=!1;let P=x.getRenderTarget(),F=x.xr.enabled,W=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(b,E),x.xr.enabled=F,x.shadowMap.autoUpdate=W,x.setRenderTarget(P);let Q=C.viewport;Q!==void 0&&x.state.viewport(Q),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let b=this._reflectionCameras.get(x);return b===void 0&&(b=x.clone(),this._reflectionCameras.set(x,b)),b}}};$a.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function pf(i,e,t){let n={type:An,depthBuffer:!0},s={type:An,depthBuffer:!1},r=new un(4,4,n),a=new un(4,4,s),o=new un(4,4,s),l=new un(4,4,s),c=new un(4,4,s),h=new ki,f=new Nr(-1,1,1,-1,0,1),d=new pe(new kt(2,2));d.frustumCulled=!1,h.add(d);let u="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",g=(P,F,W={})=>new Pn({uniforms:P,vertexShader:u,fragmentShader:"varying vec2 v;"+F,depthTest:!1,depthWrite:!1,blending:as,...W}),_=g({t:{value:null},d:{value:new ce}},"uniform sampler2D t;uniform vec2 d;void main(){vec4 s=texture2D(t,v)*.1474;float w[6];w[0]=.1370;w[1]=.1101;w[2]=.0764;w[3]=.0458;w[4]=.0237;w[5]=.0106;for(int i=0;i<6;i++){vec2 o=d*float(i+1);s+=(texture2D(t,v+o)+texture2D(t,v-o))*w[i];}gl_FragColor=s/.9546;}"),p=g({t:{value:null}},"uniform sampler2D t;void main(){vec4 c=texture2D(t,v);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*smoothstep(.72,1.25,l),0.);}"),m=g({t:{value:null},h:{value:null},k:{value:.8}},`uniform sampler2D t,h;uniform float k;void main(){vec4 c=texture2D(t,v);vec3 b=texture2D(h,v).rgb*k;float a=clamp(c.a,0.,1.);vec3 r=c.rgb/max(a,.001);gl_FragColor=vec4(r,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a+b*.55,a);}`,{blending:Ua,blendSrc:xl,blendDst:qs,transparent:!0}),v=(P,F)=>{d.material=P,i.setRenderTarget(F),i.render(h,f)},S=4,y=4,T=new $a(new kt(7,8.5),{textureWidth:448,textureHeight:224,clipBias:.002,multisample:0,shader:{name:"reflet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 p;void main(){u=textureMatrix*vec4(position,1.);p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 u;varying vec3 p;void main(){vec2 q=u.xy/u.w;vec4 c=vec4(0.);for(int i=-4;i<=4;i++)c+=texture2D(tDiffuse,q+vec2(mod(float(i),2.)*.0036-.0018,float(i)*.0044));c/=9.;gl_FragColor=vec4(c.rgb/max(c.a,.001),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.a=c.a*.3;}`}});T.material.transparent=!0,T.material.depthWrite=!1,T.rotation.x=-Math.PI/2,T.position.set(0,.006,-1.25),T.renderOrder=1,e.add(T);let M=T.onBeforeRender,x=0,b=null,C=!0;T.onBeforeRender=(...P)=>{C&&M.apply(T,P)};let E=new Pn({vertexShader:"attribute vec3 g;varying vec3 u;void main(){u=g;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec3 u;void main(){gl_FragColor=vec4(0.,0.,0.,u.z<0.?1.-smoothstep(0.,1.,u.x):clamp(length(u.xy-vec2(u.z))-u.z+.5,0.,1.));}",depthTest:!1,depthWrite:!1,transparent:!0,blending:Ua,blendSrc:Fa,blendDst:qs,blendSrcAlpha:Fa,blendDstAlpha:qs}),I=new ki,N=new pe(new Bt,E);return N.frustumCulled=!1,I.add(N),{A:r,mir:T,async prets(){let P=[];for(let[F,W]of[[_,a],[p,l],[m,null]])d.material=F,i.setRenderTarget(W),P.push(i.compileAsync(h,f));P.push(i.compileAsync(I,f)),i.setRenderTarget(null),T.visible&&P.push(i.compileAsync(T,t,e)),await Promise.all(P)},async amorce(P){e.updateMatrixWorld();let F=T.visible,W=[],Q=e.children.filter(q=>!q.isLight&&q!==T);e.traverse(q=>{q.isLight||q===e||q===T||(W.push([q,q.visible,q.frustumCulled]),q.visible=!0,q.frustumCulled=!1)}),Q.forEach(q=>q.visible=!1),T.visible=!1;let V=T.getRenderTarget();for(let q of Q){let O=0;q.traverse(X=>{(X.isMesh||X.isSprite)&&(O|=X.layers.mask)}),O&&(q.visible=!0,O&2?(i.shadowMap.autoUpdate=!1,t.layers.set(1),i.setRenderTarget(r),i.render(e,t)):(i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),i.render(e,t),F&&(i.shadowMap.autoUpdate=!1,t.layers.set(0),i.setRenderTarget(V),i.render(e,t))),q.visible=!1,await P())}W.forEach(([q,O,X])=>{q.visible=O,q.frustumCulled=X});for(let[q,O]of[[_,a],[p,l],[m,null]])q.uniforms.t.value=r.texture,v(q,O);i.shadowMap.autoUpdate=!0,t.layers.set(0),t.layers.enable(3),i.setRenderTarget(null),T.visible=F,F&&(i.render(e,t),await P())},reflet:!0,coins:null,x0:0,x1:0,taille(P,F,W,Q,V=0){this.W=P,this.H=F,this.DB=V,this.pr=W;let q=W*(Q?.5:.46);this.nb=F*q,b=null,S=Math.max(4,P*q|0),y=Math.max(4,(F+V)*q|0),r.setSize(S,y),a.setSize(S,y),o.setSize(S,y),l.setSize(S>>2,y>>2),c.setSize(S>>2,y>>2),T.visible=!Q&&this.reflet,this.x0=Q||P<1e3?0:.2*P,this.x1=.36*P,this.forme()},forme(){let P=[],F=[],W=[],Q=this.H+this.DB,V=(q,O,X,j,ie)=>{let Te=P.length/3;[[0,0],[1,0],[0,1],[1,1]].forEach(B=>{P.push((q+B[0]*X)/this.W*2-1,(O+B[1]*j)/Q*2-1,0),F.push(...ie(...B))}),W.push(Te,Te+1,Te+2,Te+2,Te+1,Te+3)};this.x0&&V(this.x0,0,this.x1-this.x0,Q,(q,O)=>[q,O,-1]),(this.coins||[]).forEach((q,O)=>{if(!q)return;let X=O===0||O===3,j=O<2,ie=q*this.pr;V(X?0:this.W-q,j?this.H-q:0,q,q,(Te,B)=>[(X?Te:1-Te)*ie,(j?1-B:B)*ie,ie])}),this.gomme=P.length>0,N.geometry.dispose(),N.geometry=new Bt,this.gomme&&(N.geometry.setAttribute("position",new ut(P,3)),N.geometry.setAttribute("g",new ut(F,3)),N.geometry.setIndex(W))},rendre(P,F,W,Q){e.updateMatrixWorld();let V=T.visible,q=Q||!b,O=(++x&1)===1,X=this.x0,j=X/this.W;i.setScissorTest(!1),i.autoClear=!0,C=q||!O,T.visible=!1,i.shadowMap.autoUpdate=!1,t.layers.set(1);for(let B of[r,a,o])B.scissor.set(j*S|0,0,S,y),B.scissorTest=j>0;i.setRenderTarget(r),i.render(e,t),b=r.texture;let ie=Math.max(.3,P*this.nb/430);if(ie&&(_.uniforms.t.value=b,_.uniforms.d.value.set(ie/S,0),v(_,a),_.uniforms.t.value=a.texture,_.uniforms.d.value.set(0,ie/y),v(_,o),b=o.texture),q||O){p.uniforms.t.value=r.texture,v(p,l);for(let B=0;B<2;B++)_.uniforms.t.value=l.texture,_.uniforms.d.value.set((1+B*1.3)/(S>>2),0),v(_,c),_.uniforms.t.value=c.texture,_.uniforms.d.value.set(0,(1+B*1.3)/(y>>2)),v(_,l)}m.uniforms.t.value=b,m.uniforms.h.value=l.texture,m.uniforms.k.value=F,i.setRenderTarget(null),i.clear(),i.autoClear=!1;let Te=Math.floor(this.H*this.pr)/this.pr;i.setScissor(X,0,this.W-X,Te),i.setScissorTest(!0),v(m,null),i.setScissor(X,0,this.W-X,W?Te:this.H+this.DB),i.clearDepth(),T.visible=V,i.shadowMap.autoUpdate=q||O,t.layers.set(0),t.layers.enable(3),i.render(e,t),this.gomme&&(i.setScissorTest(!1),i.shadowMap.autoUpdate=!1,i.render(I,f)),i.setScissorTest(!1),i.autoClear=!0,i.shadowMap.autoUpdate=!0}}}var mf={0:{x:[0,.71],e:[[[.71,.655],[.71,.345],[.7097,.336],[.7082,.3116],[.7059,.2937],[.7013,.2696],[.6968,.2522],[.6891,.2289],[.6825,.2123],[.672,.19],[.6635,.1746],[.6502,.1536],[.64,.1395],[.6241,.1202],[.6124,.1076],[.5942,.0903],[.5812,.0792],[.561,.0642],[.5468,.0549],[.5249,.0422],[.5099,.0347],[.4865,.0247],[.4709,.0191],[.4464,.0118],[.4304,.008],[.4051,.0036],[.3888,.0017],[.3632,2e-4],[.3468,2e-4],[.3212,.0017],[.3049,.0036],[.2796,.008],[.2636,.0118],[.2391,.0191],[.2235,.0247],[.2001,.0347],[.1851,.0422],[.1632,.0549],[.149,.0642],[.1288,.0792],[.1158,.0903],[.0976,.1076],[.0859,.1202],[.07,.1395],[.0598,.1536],[.0465,.1746],[.038,.19],[.0275,.2123],[.0209,.2289],[.0132,.2522],[.0087,.2696],[.0041,.2937],[.0018,.3116],[3e-4,.336],[0,.345],[0,.655],[3e-4,.664],[.0018,.6884],[.0041,.7063],[.0087,.7304],[.0132,.7478],[.0209,.7711],[.0275,.7877],[.038,.81],[.0465,.8254],[.0598,.8464],[.07,.8605],[.0859,.8798],[.0976,.8924],[.1158,.9097],[.1288,.9208],[.149,.9358],[.1632,.9451],[.1851,.9578],[.2001,.9653],[.2235,.9753],[.2391,.9809],[.2636,.9882],[.2796,.992],[.3049,.9964],[.3212,.9983],[.3468,.9998],[.3632,.9998],[.3888,.9983],[.4051,.9964],[.4304,.992],[.4464,.9882],[.4709,.9809],[.4865,.9753],[.5099,.9653],[.5249,.9578],[.5468,.9451],[.561,.9358],[.5812,.9208],[.5942,.9097],[.6124,.8924],[.6241,.8798],[.64,.8605],[.6502,.8464],[.6635,.8254],[.672,.81],[.6825,.7877],[.6891,.7711],[.6968,.7478],[.7013,.7304],[.7059,.7063],[.7082,.6884],[.7097,.664]],[[.425,.6505],[.4243,.6614],[.4231,.6677],[.421,.674],[.4181,.6802],[.4142,.6863],[.4095,.6921],[.4038,.6975],[.3972,.7024],[.3899,.7066],[.3818,.7101],[.3732,.7127],[.3642,.7142],[.355,.7148],[.3458,.7142],[.3368,.7127],[.3282,.7101],[.3201,.7066],[.3128,.7024],[.3062,.6975],[.3005,.6921],[.2958,.6863],[.2919,.6802],[.289,.674],[.2869,.6677],[.2857,.6614],[.285,.6505],[.285,.3495],[.2857,.3386],[.2869,.3323],[.289,.326],[.2919,.3198],[.2958,.3137],[.3005,.3079],[.3062,.3025],[.3128,.2976],[.3201,.2934],[.3282,.2899],[.3368,.2873],[.3458,.2858],[.355,.2852],[.3642,.2858],[.3732,.2873],[.3818,.2899],[.3899,.2934],[.3972,.2976],[.4038,.3025],[.4095,.3079],[.4142,.3137],[.4181,.3198],[.421,.326],[.4231,.3323],[.4243,.3386],[.425,.3495]]],i:[[[.6725,.655],[.6725,.345],[.6723,.3383],[.6707,.3139],[.6691,.3008],[.6644,.2767],[.6611,.2639],[.6535,.2406],[.6486,.2284],[.6381,.2061],[.6318,.1946],[.6185,.1737],[.611,.1633],[.5952,.144],[.5865,.1347],[.5683,.1174],[.5587,.1093],[.5385,.0942],[.5281,.0874],[.5062,.0747],[.4951,.0692],[.4717,.0592],[.4602,.055],[.4357,.0477],[.4239,.0449],[.3987,.0405],[.3867,.0392],[.361,.0377],[.349,.0377],[.3233,.0392],[.3113,.0405],[.2861,.0449],[.2743,.0477],[.2498,.055],[.2383,.0592],[.2149,.0692],[.2038,.0747],[.1819,.0874],[.1715,.0942],[.1513,.1093],[.1417,.1174],[.1235,.1347],[.1148,.144],[.099,.1633],[.0915,.1737],[.0782,.1946],[.0719,.2061],[.0614,.2284],[.0565,.2406],[.0489,.2639],[.0456,.2767],[.0409,.3008],[.0393,.3139],[.0377,.3383],[.0375,.345],[.0375,.655],[.0377,.6617],[.0393,.6861],[.0409,.6992],[.0456,.7233],[.0489,.7361],[.0565,.7594],[.0614,.7716],[.0719,.7939],[.0782,.8054],[.0915,.8263],[.099,.8367],[.1148,.856],[.1235,.8653],[.1417,.8826],[.1513,.8907],[.1715,.9058],[.1819,.9126],[.2038,.9253],[.2149,.9308],[.2383,.9408],[.2498,.945],[.2743,.9523],[.2861,.9551],[.3113,.9595],[.3233,.9608],[.349,.9623],[.361,.9623],[.3867,.9608],[.3987,.9595],[.4239,.9551],[.4357,.9523],[.4602,.945],[.4717,.9408],[.4951,.9308],[.5062,.9253],[.5281,.9126],[.5385,.9058],[.5587,.8907],[.5683,.8826],[.5865,.8653],[.5952,.856],[.611,.8367],[.6185,.8263],[.6318,.8054],[.6381,.7939],[.6486,.7716],[.6535,.7594],[.6611,.7361],[.6644,.7233],[.6691,.6992],[.6707,.6861],[.6723,.6617]],[[.4625,.6517],[.4616,.6661],[.4595,.6771],[.4559,.6879],[.451,.6984],[.4447,.7083],[.437,.7177],[.428,.7262],[.4179,.7338],[.4067,.7402],[.3946,.7454],[.3818,.7492],[.3685,.7515],[.355,.7523],[.3415,.7515],[.3282,.7492],[.3154,.7454],[.3033,.7402],[.2921,.7338],[.282,.7262],[.273,.7177],[.2653,.7083],[.259,.6984],[.2541,.6879],[.2505,.6771],[.2484,.6661],[.2475,.6517],[.2475,.3483],[.2484,.3339],[.2505,.3229],[.2541,.3121],[.259,.3016],[.2653,.2917],[.273,.2823],[.282,.2738],[.2921,.2662],[.3033,.2598],[.3154,.2546],[.3282,.2508],[.3415,.2485],[.355,.2477],[.3685,.2485],[.3818,.2508],[.3946,.2546],[.4067,.2598],[.4179,.2662],[.428,.2738],[.437,.2823],[.4447,.2917],[.451,.3016],[.4559,.3121],[.4595,.3229],[.4616,.3339],[.4625,.3483]]],b:[[.5675,.655],[.544,.7473],[.4804,.8182],[.3921,.854],[.2969,.8495],[.2125,.8051],[.1568,.7278],[.1425,.6335],[.1425,.5373],[.1425,.4412],[.1425,.345],[.166,.2527],[.2296,.1818],[.3179,.146],[.4131,.1505],[.4975,.1949],[.5532,.2722],[.5675,.3665],[.5675,.4627],[.5675,.5588]]},2:{x:[.0045,.7225],e:[[[.017,.7615],[.0233,.7791],[.0338,.8036],[.0424,.8202],[.056,.8431],[.0666,.8585],[.0832,.8794],[.0958,.8933],[.1149,.9118],[.1292,.9239],[.1506,.9398],[.1663,.9499],[.1896,.9628],[.2065,.9708],[.2313,.9805],[.2492,.9862],[.275,.9926],[.2935,.9959],[.3199,.9989],[.3386,.9998],[.3652,.9992],[.3839,.9976],[.4102,.9936],[.4285,.9895],[.4541,.9821],[.4717,.9757],[.4961,.965],[.5127,.9563],[.5354,.9425],[.5508,.9317],[.5715,.915],[.5853,.9023],[.6036,.883],[.6156,.8687],[.6313,.8471],[.6413,.8313],[.6541,.8079],[.6619,.7909],[.6714,.7661],[.677,.7482],[.6832,.7223],[.6863,.7038],[.6891,.6773],[.6898,.6586],[.689,.632],[.6873,.6133],[.6831,.587],[.6789,.5688],[.6712,.5433],[.6647,.5257],[.6537,.5014],[.6367,.473],[.5829,.4031],[.5772,.3962],[.4843,.29],[.58,.29],[.6023,.2882],[.624,.283],[.6447,.2745],[.6638,.2628],[.6808,.2483],[.6953,.2313],[.707,.2122],[.7155,.1915],[.7207,.1698],[.7225,.1475],[.7207,.1252],[.7155,.1035],[.707,.0828],[.6953,.0637],[.6808,.0467],[.6638,.0322],[.6447,.0205],[.624,.012],[.6023,.0068],[.58,.005],[.1475,.005],[.1252,.0068],[.1035,.012],[.0828,.0205],[.0637,.0322],[.0467,.0467],[.0322,.0637],[.0205,.0828],[.012,.1035],[.0068,.1252],[.005,.1475],[.0068,.1698],[.012,.1915],[.0205,.2122],[.0322,.2313],[.0467,.2483],[.2259,.4274],[.3598,.5805],[.4007,.6336],[.4009,.6341],[.4032,.6417],[.4044,.6494],[.4046,.6572],[.4038,.665],[.402,.6727],[.3992,.68],[.3955,.6869],[.3908,.6932],[.3854,.6989],[.3793,.7039],[.3726,.7079],[.3654,.7111],[.3579,.7133],[.3501,.7145],[.3423,.7146],[.3345,.7138],[.3269,.7119],[.3196,.709],[.3127,.7052],[.3064,.7005],[.3007,.6951],[.2959,.6889],[.2919,.6822],[.2887,.675],[.2841,.6584],[.2763,.6374],[.2654,.6179],[.2515,.6003],[.2351,.5852],[.2165,.5727],[.1962,.5634],[.1747,.5573],[.1525,.5547],[.1301,.5556],[.1082,.56],[.0872,.5677],[.0677,.5786],[.0502,.5925],[.035,.6089],[.0226,.6275],[.0132,.6478],[.0072,.6693],[.0045,.6916],[.0054,.7139],[.0098,.7358]]],i:[[[.0531,.7513],[.0577,.7643],[.0683,.7887],[.0745,.801],[.0882,.8239],[.096,.8352],[.1126,.8561],[.1218,.8663],[.141,.8849],[.1515,.8938],[.1729,.9096],[.1845,.9171],[.2078,.93],[.2203,.9359],[.245,.9456],[.2582,.9498],[.284,.9562],[.2976,.9587],[.3241,.9616],[.3379,.9623],[.3645,.9617],[.3782,.9605],[.4046,.9565],[.418,.9535],[.4436,.9461],[.4566,.9414],[.4809,.9307],[.4932,.9243],[.5159,.9104],[.5272,.9025],[.548,.8858],[.5581,.8765],[.5765,.8572],[.5853,.8466],[.601,.8251],[.6084,.8134],[.6211,.79],[.6269,.7775],[.6364,.7526],[.6405,.7394],[.6467,.7135],[.649,.6999],[.6518,.6734],[.6523,.6597],[.6516,.633],[.6503,.6193],[.646,.593],[.6429,.5796],[.6353,.5541],[.6305,.5411],[.6195,.5168],[.607,.4959],[.5532,.426],[.549,.4209],[.409,.2609],[.4042,.2558],[.401,.2525],[.58,.2525],[.5964,.2512],[.6124,.2474],[.6277,.2411],[.6417,.2324],[.6542,.2217],[.6649,.2092],[.6736,.1952],[.6799,.1799],[.6837,.1639],[.685,.1475],[.6837,.1311],[.6799,.1151],[.6736,.0998],[.6649,.0858],[.6542,.0733],[.6417,.0626],[.6277,.0539],[.6124,.0476],[.5964,.0438],[.58,.0425],[.1475,.0425],[.1311,.0438],[.1151,.0476],[.0998,.0539],[.0858,.0626],[.0733,.0733],[.0626,.0858],[.0539,.0998],[.0476,.1151],[.0438,.1311],[.0425,.1475],[.0438,.1639],[.0476,.1799],[.0539,.1952],[.0626,.2092],[.0733,.2217],[.2533,.4018],[.3888,.5566],[.4331,.6142],[.4361,.621],[.4398,.6332],[.4418,.6459],[.4422,.6587],[.4409,.6714],[.4379,.6838],[.4333,.6958],[.4272,.707],[.4197,.7173],[.4109,.7266],[.4009,.7346],[.39,.7413],[.3783,.7464],[.366,.75],[.3533,.7519],[.3406,.7522],[.3279,.7507],[.3154,.7477],[.3035,.743],[.2924,.7368],[.2821,.7292],[.2729,.7203],[.2649,.7103],[.2584,.6993],[.2533,.6875],[.248,.6686],[.2423,.6531],[.2342,.6387],[.224,.6258],[.2119,.6146],[.1982,.6055],[.1832,.5986],[.1674,.5941],[.151,.5922],[.1345,.5928],[.1184,.5961],[.1029,.6018],[.0886,.6098],[.0756,.62],[.0644,.6321],[.0553,.6458],[.0484,.6608],[.0439,.6767],[.042,.693],[.0427,.7095],[.0459,.7256]]],b:[[.1469,.6971],[.1941,.7899],[.2811,.847],[.3849,.8533],[.4782,.8072],[.5361,.7209],[.5436,.6172],[.4967,.5248],[.4296,.4438],[.3603,.3646],[.2881,.2881],[.2137,.2137],[.1591,.1475],[.2643,.1475],[.3695,.1475],[.4748,.1475],[.58,.1475]]},7:{x:[0,.7175],e:[[[.354,.715],[.1425,.715],[.1202,.7168],[.0985,.722],[.0778,.7305],[.0587,.7422],[.0417,.7567],[.0272,.7737],[.0155,.7928],[.007,.8135],[.0018,.8352],[0,.8575],[.0018,.8798],[.007,.9015],[.0155,.9222],[.0272,.9413],[.0417,.9583],[.0587,.9728],[.0778,.9845],[.0985,.993],[.1202,.9982],[.1425,1],[.575,1],[.597,.9983],[.6184,.9932],[.6388,.9849],[.6577,.9735],[.6746,.9594],[.6891,.9428],[.7009,.9242],[.7097,.904],[.7153,.8827],[.7175,.8607],[.7163,.8387],[.7117,.8172],[.7038,.7966],[.6405,.6625],[.5539,.4509],[.494,.2666],[.4707,.1202],[.4655,.0984],[.4569,.0778],[.4453,.0587],[.4307,.0417],[.4137,.0272],[.3947,.0155],[.374,.007],[.3522,.0017],[.33,0],[.3077,.0018],[.2859,.007],[.2653,.0156],[.2462,.0272],[.2292,.0418],[.2147,.0588],[.203,.0778],[.1945,.0985],[.1892,.1203],[.1875,.1425],[.1893,.1648],[.2143,.3223],[.2195,.344],[.2845,.544],[.2881,.554]]],i:[[[.4098,.7525],[.1425,.7525],[.1261,.7538],[.1101,.7576],[.0948,.7639],[.0808,.7726],[.0683,.7833],[.0576,.7958],[.0489,.8098],[.0426,.8251],[.0388,.8411],[.0375,.8575],[.0388,.8739],[.0426,.8899],[.0489,.9052],[.0576,.9192],[.0683,.9317],[.0808,.9424],[.0948,.9511],[.1101,.9574],[.1261,.9612],[.1425,.9625],[.575,.9625],[.5912,.9612],[.607,.9575],[.622,.9514],[.6359,.943],[.6484,.9326],[.6591,.9204],[.6678,.9067],[.6743,.8918],[.6783,.8761],[.68,.8599],[.6791,.8437],[.6757,.8278],[.6699,.8126],[.6061,.6777],[.5187,.4638],[.4574,.2754],[.4337,.126],[.4298,.11],[.4235,.0948],[.4149,.0808],[.4042,.0682],[.3917,.0575],[.3776,.0489],[.3624,.0426],[.3464,.0388],[.33,.0375],[.3135,.0388],[.2975,.0427],[.2823,.049],[.2683,.0576],[.2557,.0683],[.245,.0808],[.2364,.0949],[.2301,.1101],[.2263,.1261],[.225,.1425],[.2263,.159],[.2513,.3165],[.2551,.3325],[.3201,.5325],[.3228,.5398]]],b:[[.1425,.8575],[.2509,.8575],[.3592,.8575],[.4676,.8575],[.5746,.8566],[.5283,.7586],[.4852,.6593],[.4441,.559],[.4062,.4575],[.3727,.3545],[.347,.2495],[.33,.1425]]}};var gf="data:image/webp;base64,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";var fc=class extends ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Tn;e.deleteAttribute("uv");let t=new Ln({side:Dn}),n=new Ln,s=new As(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new an(e,n,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pe(e,Vr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new pe(e,Vr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new pe(e,Vr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new pe(e,Vr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new pe(e,Vr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new pe(e,Vr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vr(i){return new xi({color:0,emissive:16777215,emissiveIntensity:i})}var Ve=(i,e,t)=>new U(i,e,t),Ye=Math.PI,Tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),en=(i,e,t)=>i+(e-i)*t,Yi=i=>1-Math.pow(1-i,3);var eu=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),F_=i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375,et=(i,e=.5,{sheen:t=0,...n}={})=>new Kn({color:i,roughness:e,...n,sheen:n.sheenColor?t:0}),$h={},O_=(i,e)=>{let t=i+"|"+e;if($h[t])return $h[t];let n=new Kn({vertexColors:!0,roughness:1,metalness:1,side:e});return i&&(n.clearcoat=1),n.onBeforeCompile=s=>{s.vertexShader=`attribute vec4 pbr;varying vec4 vP;
`+s.vertexShader.replace("void main() {","void main() {vP=pbr;"),s.fragmentShader=`varying vec4 vP;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vP.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vP.y;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+(i?"material.clearcoat=vP.z;material.clearcoatRoughness=min(max(vP.w,.0525)+geometryRoughness,1.);":""))},n.customProgramCacheKey=()=>"uni"+t,$h[t]=n},B_=i=>(i.isMeshPhysicalMaterial||i.isMeshStandardMaterial)&&!i.map&&!i.bumpMap&&!i.transparent&&!(i.sheen>0)&&!(i.emissive.getHex()&&i.emissiveIntensity)&&i.envMapIntensity===1,z_=[];function Wt(i,e){e=(e||i.children).filter(n=>n.isMesh&&!n.isInstancedMesh&&!Array.isArray(n.material));let t=new Map;return e.forEach(n=>{let s=n.material,r=B_(s)?"u"+s.side:s;t.has(r)?t.get(r).push(n):t.set(r,[n])}),t.forEach((n,s)=>{if(n.length<2)return;let r=typeof s=="string",a=r&&n.some(h=>h.material.clearcoat>0),o=!r&&(n[0].material.map||n[0].material.bumpMap),l=n.map(h=>{h.updateMatrix();let f=h.matrix.clone();for(let _=h.parent;_&&_!==i;_=_.parent)_.updateMatrix(),f.premultiply(_.matrix);let d=h.geometry,u=new Bt,g=d.attributes.position.count;if(u.setAttribute("position",d.attributes.position.clone()),u.setAttribute("normal",d.attributes.normal.clone()),o&&u.setAttribute("uv",d.attributes.uv.clone()),u.setIndex(d.index?[...d.index.array]:[...Array(g).keys()]),u.applyMatrix4(f),r){let _=h.material,p=new Float32Array(g*3),m=new Float32Array(g*4);for(let v=0;v<g;v++)p[v*3]=_.color.r,p[v*3+1]=_.color.g,p[v*3+2]=_.color.b,m[v*4]=_.roughness,m[v*4+1]=_.metalness,m[v*4+2]=_.clearcoat||0,m[v*4+3]=_.clearcoatRoughness||0;u.setAttribute("color",new hn(p,3)),u.setAttribute("pbr",new hn(m,4))}return z_.push([h,h.matrix.clone(),i,h.material,JSON.stringify([h.material.color,h.material.roughness,h.material.emissiveIntensity])]),u}),c=new pe(Ja(l),r?O_(a,n[0].material.side):s);c.castShadow=n.some(h=>h.castShadow),c.receiveShadow=n.some(h=>h.receiveShadow),c.layers.mask=n[0].layers.mask,n.forEach(h=>{h.parent.remove(h),h.geometry.dispose()}),i.add(c)}),i}var pc=(...i)=>i.forEach(e=>e.traverse(t=>{t.castShadow=!1,t.layers.set(3)})),Zi=()=>et("#ffc23d",.2,{metalness:1,envMapIntensity:3.2,emissive:"#7a4300",emissiveIntensity:.4}),G_=()=>et("#ffffff",.42,{sheen:.4}),$s=["#c91817","#ffc533","#2e9e5b","#2f6fd0","#ff7900","#ffffff"],tu=["400","Titre"],Ls=i=>tu[0]+" "+i+"px "+tu[1]+',"Arial Black",Arial',us=[{table:"#0a4f2a",rim:"#8dffb8",key:"#fff4e0",part:"neige",beam:0},{table:"#6d0a0a",rim:"#ffb199",key:"#fff0dc",part:"neige",beam:.05},{table:"#1450a8",rim:"#ffa23d",key:"#ffffff",part:"conf",beam:.16},{table:"#121212",rim:"#ff3a2e",key:"#fff1cf",part:"or",beam:.24},{table:"#10246b",rim:"#ffcf5a",key:"#fff1d6",part:"or",beam:.1},{table:"#a81210",rim:"#ff6a55",key:"#fff4e6",part:"or",beam:.16}];function mc(i,e,t,n){let s=[new ce(0,-e/2)];for(let a=0;a<=6;a++){let o=-Ye/2+a/6*Ye/2;s.push(new ce(i-t+Math.cos(o)*t,-e/2+t+Math.sin(o)*t))}for(let a=0;a<=6;a++){let o=a/6*Ye/2;s.push(new ce(i-t+Math.cos(o)*t,e/2-t+Math.sin(o)*t))}s.push(new ce(0,e/2));let r=new Ss(s,72);return r.rotateX(Ye/2),dt(new pe(r,n))}function dt(i){return i.castShadow=!0,i.receiveShadow=!0,i}function on(i,e,t=0,n=0,s=0,r=1,a=1,o=1){let l=dt(new pe(new Kt(i,...i<.13?[14,10]:i<.3?[24,16]:[32,22]),e));return l.position.set(t,n,s),l.scale.set(r,a,o),l}function qr(i,e,t,n=40){let s=new Vs(i),r=s.computeFrenetFrames(n),a=[],o=[],l=[],c=24;for(let f=0;f<=n;f++){let d=s.getPointAt(f/n),u=e(f/n);for(let g=0;g<=c;g++){let _=g/c*2*Ye,p=r.normals[f].clone().multiplyScalar(Math.cos(_)).addScaledVector(r.binormals[f],Math.sin(_));a.push(d.x+p.x*u,d.y+p.y*u,d.z+p.z*u),o.push(p.x,p.y,p.z)}}for(let f=0;f<n;f++)for(let d=0;d<c;d++){let u=f*(c+1)+d,g=u+c+1;l.push(u,u+1,g,g,u+1,g+1)}let h=new Bt;return h.setAttribute("position",new ut(a,3)),h.setAttribute("normal",new ut(o,3)),h.setIndex(l),t.side=jt,dt(new pe(h,t))}var k_=()=>new Kn({color:"#ffffff",roughness:.95,sheen:1,sheenRoughness:.6,sheenColor:new Fe("#ffffff"),emissive:"#8a94a8",emissiveIntensity:.16});function V_(i,e,t){let n=typeof t=="function"?t:()=>t,s=dt(new an(new Kt(1,8,5),k_(),i)),r=new Gt,a=o=>{let l=Math.sin(o*127.1)*43758.5;return l-Math.floor(l)};for(let o=0;o<i;o++){r.position.copy(e(o,a));let l=n(o)*(.72+a(o+.7)*.6);r.scale.set(l,l*(.8+a(o+.3)*.5),l),r.rotation.set(a(o)*6,a(o+.5)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s}function H_(i,e,t,n,s,r,a=0,o=Ye){let l=new pe(new wn(i,e,10,28,o),t);return l.position.set(n,s,r),l.rotation.z=a,l}function W_(){let i=new tt,e=et("#d81e1c",.8,{sheen:1,sheenColor:new Fe("#ff8a80")});return i.add(qr([Ve(0,-.02,0),Ve(.02,.45,0),Ve(.22,.86,0),Ve(.66,.93,.04),Ve(1.02,.62,.08)],t=>en(.72,.09,Math.pow(t,.8)),e)),i.children[0].scale.z=.68,i.add(V_(550,(t,n)=>{if(t<420){let o=t*2.39996,l=n(t)*2*Ye,c=.12*Math.sqrt(.35+.65*n(t+.9)),h=1+Math.cos(l)*c/.7;return Ve(Math.cos(o)*.74*h,.02+Math.sin(l)*c*1.15,Math.sin(o)*.56*h)}t-=420;let s=1-2*(t+.5)/130,r=t*2.39996,a=Math.sqrt(1-s*s);return Ve(1.06+Math.cos(r)*a*.165,.55+s*.165,.08+Math.sin(r)*a*.165)},t=>t<420?.062:.055)),i}function X_(){let i=new tt,e=Zi();[["#c91817",[-.42,.1,0],[-.95,.72,0],[-1.42,.62,.05],[-1.6,.18,.1]],["#ffc533",[0,.12,0],[.02,.82,.02],[.2,1.35,.05],[.62,1.45,.1]],["#2f6fd0",[.42,.1,0],[.95,.72,0],[1.42,.62,.05],[1.6,.18,.1]]].forEach(n=>{let s=n.slice(1).map(a=>Ve(...a));i.add(qr([Ve(s[0].x*.5,-.05,0),...s],a=>en(.5,.07,Math.pow(a,.75)),et(n[0],.55,{sheen:1}))),i.children[i.children.length-1].scale.z=.85;let r=s[s.length-1];i.add(on(.14,e,r.x,r.y-.06,r.z))});for(let n=0;n<14;n++){let s=n/14*2*Ye;i.add(on(.11,e,Math.cos(s)*.8,0,Math.sin(s)*.5))}return Wt(i)}function gc(i,e,t,n,s){let r=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[f,d]=i(h/e,c/t);r.push(f,d,s),o.push(h/e,c/t)}for(let c=0;c<t;c++)for(let h=0;h<e;h++){let f=c*(e+1)+h,d=f+e+1;a.push(f,d,f+1,d,d+1,f+1)}let l=new Bt;return l.setAttribute("position",new ut(r,3)),l.setAttribute("uv",new ut(o,2)),l.setIndex(a),l.computeVertexNormals(),n.side=jt,new pe(l,n)}function ds(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ci(s);return r.anisotropy=8,n&&(r.wrapS=r.wrapT=is,r.repeat.set(...n)),r}var Yr=i=>(i.colorSpace=Rn,i),q_="M275.3 513.2Q268.7 513.2 266.0 511.2Q263.2 509.2 262.6 506.1Q262.0 502.9 262.0 499.7L262.0 424.0Q262.0 420.8 262.6 417.7Q263.2 414.6 266.0 412.7Q268.7 410.7 275.5 410.7L304.7 410.7Q310.2 410.7 316.7 413.0Q323.1 415.2 328.9 419.9Q334.7 424.6 338.4 431.6Q342.1 438.7 342.1 448.4Q342.1 457.9 338.4 464.9Q334.7 472.0 328.9 476.6Q323.1 481.2 316.7 483.5Q310.2 485.8 304.5 485.8L288.8 485.8L288.8 499.8Q288.8 503.1 288.2 506.1Q287.7 509.2 284.9 511.2Q282.1 513.2 275.3 513.2ZM288.8 458.9 304.7 458.9Q306.6 458.9 309.1 458.0Q311.6 457.0 313.5 454.7Q315.4 452.3 315.4 448.2Q315.4 445.1 313.9 442.7Q312.4 440.3 310.0 438.9Q307.6 437.5 304.5 437.5L288.8 437.5Z|M365.4 513.3Q358.8 513.3 356.0 511.3Q353.2 509.4 352.7 506.3Q352.2 503.2 352.2 500.0L352.2 452.2Q352.2 448.9 352.8 445.9Q353.4 442.9 356.2 441.0Q358.9 439.0 365.5 439.0Q372.1 439.0 374.9 441.0Q377.6 442.9 378.2 446.0Q378.7 449.1 378.7 452.5L378.7 500.1Q378.7 503.3 378.2 506.4Q377.6 509.5 374.9 511.4Q372.1 513.3 365.4 513.3ZM365.4 431.8Q358.8 431.8 356.0 429.8Q353.2 427.8 352.7 424.8Q352.2 421.7 352.2 418.4Q352.2 415.1 352.8 412.1Q353.4 409.1 356.2 407.2Q358.9 405.3 365.5 405.3Q372.1 405.3 374.9 407.2Q377.6 409.2 378.2 412.3Q378.7 415.4 378.7 418.6Q378.7 421.8 378.2 424.9Q377.6 428.0 374.9 429.9Q372.1 431.8 365.4 431.8Z|M404.4 513.2Q397.8 513.2 395.0 511.2Q392.3 509.2 391.7 506.1Q391.2 503.1 391.2 499.8L391.2 451.6Q391.2 448.4 391.8 445.4Q392.4 442.5 395.2 440.7Q398.0 438.8 404.6 438.8Q410.6 438.8 413.3 440.4Q416.0 441.9 416.7 444.1Q417.5 446.3 417.4 448.1Q417.3 450.0 417.6 450.4L416.4 451.3Q416.3 449.1 418.1 446.9Q420.0 444.7 423.0 442.9Q426.0 441.0 429.4 439.9Q432.9 438.8 435.9 438.8Q443.3 438.8 448.9 441.6Q454.4 444.4 458.2 449.5Q461.9 454.5 463.8 461.3Q465.7 468.0 465.7 475.9L465.7 500.0Q465.7 503.2 465.1 506.3Q464.5 509.4 461.8 511.3Q459.1 513.2 452.4 513.2Q445.6 513.2 442.8 511.2Q440.1 509.2 439.5 506.1Q438.9 503.1 438.9 499.8L438.9 475.9Q438.9 472.6 437.6 470.2Q436.4 467.9 434.1 466.6Q431.8 465.4 428.5 465.4Q425.2 465.4 422.8 466.7Q420.4 468.0 419.1 470.4Q417.8 472.7 417.8 475.9L417.8 500.0Q417.8 503.2 417.2 506.3Q416.6 509.4 413.9 511.3Q411.2 513.2 404.4 513.2Z|M511.6 544.3Q506.5 544.3 501.1 542.9Q495.8 541.5 491.3 539.1Q486.7 536.8 483.9 534.1Q481.1 531.4 481.1 528.7Q481.1 525.8 482.2 523.3Q483.3 520.8 485.5 518.5Q487.9 516.0 489.6 514.5Q491.4 513.0 493.9 513.0Q496.1 513.0 497.8 514.1Q499.5 515.1 501.2 516.3Q503.0 517.6 505.5 518.6Q508.1 519.6 512.1 519.6Q514.3 519.6 516.2 518.7Q518.1 517.7 519.5 516.0Q520.9 514.3 521.8 512.1Q522.6 509.8 522.6 507.2L522.6 446.8Q523.2 442.4 526.3 440.4Q529.4 438.5 535.7 438.5Q542.1 438.5 544.8 440.4Q547.4 442.4 547.9 445.4Q548.4 448.4 548.4 451.6L548.4 508.0Q548.4 516.7 545.1 523.4Q541.8 530.2 536.4 534.8Q531.0 539.4 524.5 541.8Q518.1 544.3 511.6 544.3ZM508.0 511.1Q501.5 511.1 495.6 508.2Q489.6 505.3 484.9 500.1Q480.3 495.0 477.5 488.5Q474.8 481.9 474.8 474.8Q474.8 467.9 477.5 461.4Q480.3 455.0 485.0 449.9Q489.8 444.8 495.7 441.8Q501.7 438.8 508.0 438.8Q514.4 438.8 518.6 441.5Q522.8 444.1 525.2 448.9Q527.6 453.8 528.6 460.5Q529.7 467.1 529.7 475.2Q529.7 486.3 527.8 494.4Q526.0 502.5 521.3 506.8Q516.6 511.1 508.0 511.1ZM511.5 485.3Q514.3 485.3 516.5 483.8Q518.8 482.4 520.2 480.0Q521.6 477.7 521.6 475.0Q521.6 472.1 520.2 469.8Q518.8 467.4 516.5 466.0Q514.1 464.6 511.2 464.6Q508.4 464.6 506.1 466.1Q503.7 467.6 502.3 469.9Q500.9 472.3 500.9 475.0Q500.9 477.7 502.4 480.0Q503.9 482.4 506.3 483.8Q508.7 485.3 511.5 485.3Z|M598.0 514.9Q587.0 514.9 579.4 511.3Q571.8 507.7 567.1 502.0Q562.4 496.2 560.2 489.4Q558.0 482.7 558.0 476.4Q558.0 464.8 563.1 456.0Q568.3 447.2 577.3 442.2Q586.4 437.2 598.2 437.2Q607.3 437.2 613.7 440.2Q620.2 443.1 624.2 447.6Q628.2 452.2 630.1 457.3Q632.0 462.4 632.0 466.8Q632.0 475.2 627.9 479.6Q623.8 484.0 617.4 484.0L586.1 484.0Q586.7 486.3 588.6 488.0Q590.4 489.7 593.2 490.7Q596.0 491.6 599.2 491.6Q602.4 491.6 604.9 491.3Q607.4 490.9 609.2 490.3Q611.1 489.7 612.6 489.1Q614.2 488.5 615.4 488.2Q616.6 487.8 617.8 487.8Q620.5 487.8 622.7 489.6Q624.9 491.3 626.6 494.8Q627.6 496.8 628.1 498.4Q628.5 500.1 628.5 501.6Q628.5 506.0 624.9 508.9Q621.3 511.9 614.6 513.4Q607.8 514.9 598.0 514.9ZM586.1 470.2 602.6 470.2Q604.6 470.2 605.6 469.3Q606.5 468.5 606.5 466.7Q606.5 464.8 605.4 463.5Q604.3 462.1 602.4 461.5Q600.5 460.8 597.9 460.8Q594.4 460.8 591.7 462.2Q589.1 463.6 587.7 465.7Q586.3 467.9 586.1 470.2Z|M672.7 513.3Q665.9 513.3 660.9 512.7Q655.8 512.1 652.3 510.4Q648.8 508.6 646.6 505.3Q644.4 502.0 643.4 496.7Q642.3 491.3 642.3 483.3L642.3 418.3Q642.3 414.9 642.9 411.9Q643.5 408.9 646.3 406.9Q649.1 405.0 655.7 405.0Q662.3 405.0 665.0 406.9Q667.7 408.9 668.3 412.0Q668.9 415.1 668.9 418.4L668.9 481.6Q668.9 483.8 668.9 485.1Q669.0 486.3 669.4 486.9Q669.7 487.5 670.6 487.6Q671.4 487.7 672.8 487.7Q674.7 487.7 676.9 488.2Q679.0 488.7 680.5 491.3Q682.1 493.8 682.1 500.1Q682.1 506.7 680.5 509.5Q679.0 512.3 676.8 512.8Q674.6 513.3 672.7 513.3Z|M728.0 514.9Q717.0 514.9 709.4 511.3Q701.7 507.7 697.0 502.0Q692.4 496.2 690.2 489.4Q688.0 482.7 688.0 476.4Q688.0 464.8 693.1 456.0Q698.2 447.2 707.3 442.2Q716.4 437.2 728.1 437.2Q737.2 437.2 743.7 440.1Q750.1 443.1 754.2 447.6Q758.2 452.2 760.1 457.3Q762.0 462.4 762.0 466.8Q762.0 475.2 757.9 479.6Q753.8 484.0 747.3 484.0L716.1 484.0Q716.7 486.3 718.5 488.0Q720.4 489.7 723.1 490.7Q725.9 491.6 729.2 491.6Q732.4 491.6 734.9 491.2Q737.4 490.9 739.2 490.3Q741.0 489.7 742.6 489.1Q744.1 488.5 745.4 488.2Q746.6 487.8 747.8 487.8Q750.4 487.8 752.6 489.6Q754.8 491.3 756.6 494.8Q757.6 496.7 758.0 498.4Q758.5 500.1 758.5 501.6Q758.5 506.0 754.9 508.9Q751.3 511.9 744.6 513.4Q737.8 514.9 728.0 514.9ZM716.1 470.2 732.5 470.2Q734.6 470.2 735.5 469.3Q736.5 468.4 736.5 466.7Q736.5 464.8 735.4 463.5Q734.3 462.1 732.4 461.5Q730.5 460.8 727.8 460.8Q724.3 460.8 721.7 462.2Q719.0 463.6 717.6 465.7Q716.3 467.9 716.1 470.2Z",Kh=null;function yf(){if(Kh)return Kh;let i=Yr(ds(1024,1024,(r,a)=>{let o=r.createRadialGradient(400,350,60,512,512,560);o.addColorStop(0,"#ee302b"),o.addColorStop(.55,"#d51c1a"),o.addColorStop(1,"#a30e0e"),r.fillStyle=o,r.fillRect(0,0,a,a)})),e=ds(1024,1024,(r,a)=>{r.fillStyle="#808080",r.fillRect(0,0,a,a);for(let o=0,l=0;o<a;o+=15,l++)for(let c=l%2*8;c<a;c+=16)r.fillStyle="#979797",r.beginPath(),r.arc(c,o,4.4,0,7),r.fill()}),t=Yr(ds(256,256,(r,a)=>{r.fillStyle="#dcaa6b",r.fillRect(0,0,a,a);for(let o=0;o<70;o++){let l=Math.random()*a;r.strokeStyle=`rgba(${Math.random()<.5?"120,70,25":"255,225,170"},${.1+Math.random()*.2})`,r.lineWidth=1+Math.random()*3,r.beginPath(),r.moveTo(l,0),r.bezierCurveTo(l+9,80,l-9,170,l+3,a),r.stroke()}},[1.6,1.6])),n=ds(64,64,r=>{let a=r.createRadialGradient(32,32,4,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.5,"rgba(255,255,255,.75)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}),s=ds(64,64,r=>{r.fillStyle="#555",r.fillRect(0,0,64,64),r.strokeStyle="#ddd",r.lineWidth=9,r.lineCap="round";for(let a=0;a<4;a++)r.beginPath(),r.moveTo(a*16+2,18),r.lineTo(a*16+8,46),r.lineTo(a*16+14,18),r.stroke()},[26,4]);return Kh={gomme:i,picots:e,bois:t,joue:n,maille:s}}var Ks=(i,e,t,n,s,r=0,a=0,o=0)=>{let l=dt(new pe(new ys(e,i,6,14),t));return l.position.set(n,s,r),l.rotation.set(o,0,a),l};function Y_(i){let n=new Bt,s=new Float32Array(663),r=new Float32Array(s.length),a=[];for(let u=0;u<16;u++)for(let g=0;g<12;g++){let _=u*13+g,p=_+12+1;a.push(_,_+1,p,p,_+1,p+1)}n.setAttribute("position",new hn(s,3)),n.setAttribute("normal",new hn(r,3)),n.setIndex(a),i.side=jt;let o=dt(new pe(n,i));o.frustumCulled=!1;let l=Ve(0,0,0),c=Ve(0,0,0),h=Ve(0,0,0),f=Ve(0,0,0),d=Ve(0,0,1);return o.userData.maj=(u,g,_)=>{for(let p=0;p<=16;p++){let m=p/16,v=1-m;l.set(0,0,0).addScaledVector(u,v*v).addScaledVector(g,2*v*m).addScaledVector(_,m*m),c.set(0,0,0).addScaledVector(u,-2*v).addScaledVector(g,2*(v-m)).addScaledVector(_,2*m).normalize(),h.crossVectors(c,d).normalize(),f.crossVectors(c,h);let S=en(.1,.078,m);for(let y=0;y<=12;y++){let T=y/12*2*Ye,M=Math.cos(T),x=Math.sin(T),b=(p*13+y)*3;for(let C=0;C<3;C++){let E=h.getComponent(C)*M+f.getComponent(C)*x;r[b+C]=E,s[b+C]=l.getComponent(C)+E*S}}}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0},o}function Z_(i,e){let t=new tt,n=et("#ffffff",.55,{sheen:.6}),s=new tt;t.add(s),s.scale.setScalar(1.22),s.add(on(.17,n,0,.03,0,1.02,1.05,.72)),e==="ouverte"?([-1,0,1].forEach(o=>s.add(Ks(.13,.062,n,o*.115,.23-Math.abs(o)*.03,0,-o*.24))),s.add(Ks(.1,.06,n,-i*.19,.05,.03,i*.95))):([-1.5,-.5,.5,1.5].forEach(o=>s.add(on(.07,n,e==="pouce"?-i*.02:o*.078,e==="pouce"?.03+o*.075:.13,.1,e==="pouce"?1.7:1,1,1))),s.add(e==="pouce"?Ks(.15,.066,n,0,.26,.03,i*.1):Ks(.1,.055,n,-i*.05,.03,.15,i*1.25)));let r=dt(new pe(new wn(.115,.055,12,28),n));r.rotation.x=Ye/2,r.position.y=-.15,s.add(r);let a=new pe(new wn(.12,.026,10,28),et("#c91817",.5));return a.rotation.x=Ye/2,a.position.y=-.225,s.add(a),Wt(s),t}function Q_(i){let e=new tt,t=et("#d11917",.32,{clearcoat:1,clearcoatRoughness:.15}),n=et("#ffffff",.5);e.add(on(.24,t,0,.19,.07,.9,.74,1.3),on(.19,n,0,.14,.29,.98,.62,.78));let s=dt(new pe(new Un(.45,.1,.72,5,.05),n));s.position.set(0,.05,.1),e.add(s);let r=new pe(new Tn(.455,.022,.725),et("#c91817",.5));r.position.set(0,.06,.1),e.add(r),[0,1,2].forEach(o=>e.add(Ks(.13,.018,n,0,.355-o*.035,.05+o*.075,Ye/2+(o%2?.2:-.2))));let a=dt(new pe(new wn(.125,.05,12,28),n));return a.rotation.x=Ye/2,a.position.set(0,.34,-.05),e.add(a),Wt(e),e.position.x=i,e}function Mf(i,e,t,n){let s=new zn;for(let r=0;r<10;r++){let a=r/10*2*Ye+Ye/2,o=r%2?e:i;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return dt(new pe(new ai(s,{depth:t,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),n))}var xf=18.1,J_=16;function $_(i){let n=[[.029,0],[.0245,.72],[.0165,.96],[0,1]].map(_=>new ce(_[0],_[1]*.056)),s=new Ss(n,innerWidth<768?6:8);s.rotateX(Ye/2);let r=[],a=(_,p,m,v,S,y)=>((_-m)/S)**2+((p-v)/y)**2<1;for(let _=-14;_<=14;_++)for(let p=-13;p<=13;p++){let m=(p+(_&1)*.5)*.08,v=_*.08*.866;Math.hypot(m,v)>.915||a(Math.abs(m),v,.315,.114,.272,.325)||a(m,v,0,-.36,.385,.27)&&v<-.12||Math.abs(m)<.37&&v>-.27&&v<-.13||Math.abs(m)<.29&&v<-.77||i==="champion"&&v>.53&&v<.87||r.push([m,v])}let o=new an(s,new Kn({color:"#fff",roughness:.38,clearcoat:.4,clearcoatRoughness:.35}),r.length),l=new Fe,c=new Fe("#ff8d83"),h=new Gt,f=[[0,"#ff4a42"],[.55,"#e22a26"],[1,"#b81615"]].map(_=>[_[0],new Fe(_[1])]);r.map(_=>{let p=Tt((Math.hypot(_[0]+.2,_[1]-.3)-.05)/1.15),m=p<.55?0:1;l.copy(f[m][1]).lerp(f[m+1][1],(p-f[m][0])/(f[m+1][0]-f[m][0]));let v=Tt(1-Math.hypot(Math.abs(_[0])-.62,(_[1]+.21)*1.2)/.2);return l.lerp(c,v*.8),l.clone()}).forEach((_,p)=>o.setColorAt(p,_)),o.castShadow=!1,o.receiveShadow=!0,o.frustumCulled=!1,o.visible=!1,o.position.z=.1605;let u=5.6,g=!1;return o.userData={duree:u,maj(_){let p=_>=0&&_<u;if(o.visible=p,!p){g=!1;return}let m=_>1.75&&_<u-1.25;m&&g||(g=m,r.forEach((v,S)=>{let y=(v[0]*.55-v[1]*.85+1)*.36,T=Tt((_-.3-y)/.34),M=Tt((_-(u-1.25)-y)/.26),x=T<=0?0:T>=1?1:1+2.7*(T-1)**3+1.7*(T-1)**2,b=Math.max(.001,x*(1-M*M));h.position.set(v[0],v[1],0);let C=.55+.45*Math.min(1,b);h.scale.set(C,C,b),h.updateMatrix(),o.setMatrixAt(S,h.matrix)}),o.instanceMatrix.needsUpdate=!0)}},o}function Hr(i){let e=yf(),t=new tt,n=new tt;t.add(n);let s=.172,r=new Kn({map:e.bois,roughness:.5,clearcoat:.4,clearcoatRoughness:.3}),a=et("#161616",.4),o=et("#b51413",.5),l=et("#8d5b2a",.6),c=new tt;c.position.y=2.12,c.scale.y=1.05,n.add(c),c.add(mc(1,.15,.05,et("#dcaa6b",.5))),[-.03,.03].forEach(B=>{let J=new pe(new wn(1,.011,8,90),l);J.position.z=B,c.add(J)});let h=mc(.975,.1,.04,o);h.position.z=.11,c.add(h);let f=mc(.975,.1,.04,a);f.position.z=-.11,c.add(f);let d=new pe(new Ri(.95,72),new Kn({map:e.gomme,bumpMap:e.picots,bumpScale:.7,roughness:.42,clearcoat:.35,clearcoatRoughness:.45}));d.position.z=.1615,d.receiveShadow=!0,c.add(d);let u=$_(i),g=new zn;g.moveTo(-.19,0),g.lineTo(.19,0),g.quadraticCurveTo(.24,.3,.62,.5),g.lineTo(-.62,.5),g.quadraticCurveTo(-.24,.3,-.19,0);let _=dt(new pe(new ai(g,{depth:.12,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3}),r));_.position.set(0,.98,-.06),n.add(_);let p=new zn;p.moveTo(-.19,0),p.lineTo(.19,0),p.quadraticCurveTo(.13,.35,.15,.66),p.lineTo(-.15,.66),p.quadraticCurveTo(-.13,.35,-.19,0);let m=dt(new pe(new ai(p,{depth:.22,bevelEnabled:!0,bevelSize:.07,bevelThickness:.07,bevelSegments:6,curveSegments:16}),r));m.position.set(0,.55,-.11),n.add(m),[["#141414",-.095],["#c91817",0],["#141414",.095]].forEach(B=>{let J=new pe(new Un(.06,.6,.02,2,.008),et(B[0],.5));J.position.set(B[1],.87,.183),n.add(J)}),Wt(n,[...c.children.filter(B=>B!==d),...n.children]),c.add(u);let v=et("#ffffff",.8),S=[-1,1].map(B=>{let J=new tt;J.add(Ks(.26,.085,v,0,.43,0));let he=new pe(new Bn(.088,.088,.045,20),et("#c91817",.7));return he.position.y=.5,J.add(he),Wt(J),J.position.x=B*.17,t.add(J),J}),y=[-1,1].map(B=>{let J=Q_(B*.22);return J.rotation.y=B*.22,t.add(J),J}),T=et("#c41716",.45,{clearcoat:.4}),M={dodo:["ouverte","ouverte"],noel:["ouverte","ouverte"],bouffon:["ouverte","ouverte"],champion:["pouce","poing"],an:["ouverte","poing"],arbitre:["pouce","ouverte"]}[i],x=[0,1].map(()=>{let B=Y_(T);return t.add(B),B}),b=[-1,1].map((B,J)=>{let he=Z_(B,M[J]);return he.position.set(B*1.3,1.6,.35),t.add(he),he}),C=[],E=new Kn({color:"#0b0707",roughness:.08,clearcoat:1}),I=et("#6b3413",.25,{clearcoat:1}),N=et("#ffffff",.22,{clearcoat:.6}),P=new Ht({color:"#fff",toneMapped:!1}),F=et("#cf1d1b",.45,{clearcoat:.3}),W=et("#4a0d0a",.6);[-1,1].forEach(B=>{let J=new tt;J.position.set(B*.315,2.24,s-.01),n.add(J),J.add(on(.265,N,0,0,0,.88,1.12,.32));let he=new tt;J.add(he),he.add(on(.168,I,0,0,.05,.95,1.12,.27),on(.128,E,0,0,.068,.95,1.15,.3),on(.05,P,.055,.075,.106,1,1,.35),on(.024,P,-.05,-.07,.108,1,1,.35));let _e=new tt;_e.scale.set(.88,1.12,.47),J.add(_e),F.side=jt;let ue=new pe(new Kt(.272,32,16,0,2*Ye,0,Ye/2),F);_e.add(ue);let be=new tt;{let Le=H_(.19,.03,W,0,.03,.03,Ye);Le.scale.set(1,.72,1),be.add(Le),[-.62,0,.62].forEach(st=>be.add(Ks(.055,.018,W,Math.sin(st)*.215,.03-Math.cos(st)*.165,.03,st)))}J.add(be),J.userData.scl=J.children[0],Wt(he),Wt(be),pc(he,be,_e);let nt=qr([Ve(-.17,-.02,0),Ve(0,.055,.02),Ve(.17,-.02,0)],Le=>.034*Math.sqrt(Math.max(.05,Math.sin(Le*Ye)))+.008,W,18);nt.position.set(B*.315,2.63,s+.03),pc(nt),n.add(nt),C.push({e:J,pu:he,li:ue,c:be,so:nt,x:B})});let Q=new tt;Q.position.set(0,1.9,0),n.add(Q);let V=(B,J)=>new Ln({color:J,roughness:B}),q=B=>.045*B*B-.012,O=.33;Q.add(gc((B,J)=>{let he=B*2-1;return[he*O,en(q(he),q(he)-.35*Math.pow(1-Math.pow(Math.abs(he),2.5),.75),J)]},34,12,V(.6,"#4a0608"),s)),Q.add(gc((B,J)=>{let he=(B*2-1)*.86;return[he*O,en(q(he),q(he)-.075*Math.pow(1-Math.pow(Math.abs(he)/.87,6),.6),J)]},30,4,V(.3,"#ffffff"),s+.007)),Q.add(gc((B,J)=>[Math.cos(B*2*Ye)*.15*J,-.268+Math.sin(B*2*Ye)*(Math.sin(B*2*Ye)<0?.07:.075)*J],28,5,V(.45,"#ff7d7a"),s+.007));let X=gc((B,J)=>[Math.cos(B*2*Ye)*.085*J,-.12+Math.sin(B*2*Ye)*.105*J],28,4,V(.6,"#4a0608"),s),j=new tt;j.position.copy(Q.position),j.add(X),n.add(j),j.visible=!1,pc(Q,j),[-1,1].forEach(B=>{let J=new pe(new Ri(.19,28),new Ht({color:"#ff9d93",map:e.joue,transparent:!0,opacity:.75,depthWrite:!1}));J.scale.y=.8,J.position.set(B*.62,1.9,s-.003),pc(J),n.add(J)});let ie={pic:u,corps:n,mains:b,arms:x,pieds:y,jam:S,yeux:C,bouche:Q,ob:j,k:i,coup:0,joie:0,reveil:0,bl:2,ouv:1,g:[0,0],gi:[0,0],gt:0,extra:[],m:[Ve(-1.2,1.5,.4),Ve(1.2,1.5,.4)]},Te=B=>et(B,.9,{bumpMap:e.maille,bumpScale:3,sheen:1});if(i==="dodo"||i==="noel"){let B=W_();B.position.set(.02,2.98,0),B.rotation.z=-.1,n.add(B),ie.chapeau=B;let J=i==="noel"?"#1c8a4a":"#2f6fd0",he=dt(new pe(new wn(.33,.125,16,48),Te(J)));he.rotation.x=Ye/2,he.scale.set(1.12,.9,1),he.position.set(0,1.1,.02),n.add(he);let _e=new tt,ue=Te(J);[0,1].forEach(be=>{let nt=dt(new pe(new Un(.2,.52,.09,4,.04),ue));nt.position.set(be*.13-.02,-.27,be*.03),nt.rotation.z=be?.28:-.05,_e.add(nt);let Le=new pe(new Tn(.205,.06,.1),et("#fff",.9));Le.position.set(nt.position.x+(be?.05:-.01),-.43,be*.03),Le.rotation.z=nt.rotation.z,_e.add(Le)}),Wt(_e),_e.position.set(.2,1.06,.33),n.add(_e),ie.bout=_e}if(i==="dodo"){let B=on(.3,et("#ff8a1f",.35,{clearcoat:.6}),0,1.12,.6);n.add(B),ie.doudou=B;let J=new pe(new Kt(.2,24,18),new Kn({color:"#dff4ff",transparent:!0,opacity:.42,roughness:.05,clearcoat:1,depthWrite:!1}));n.add(J),ie.bulle=J}if(i==="bouffon"){let B=X_();B.position.set(0,2.98,0),n.add(B),ie.chapeau=B;let J=new tt,he=Zi();n.add(J);for(let _e=0;_e<16;_e++){let ue=_e/16*2*Ye,be=dt(new pe(new $n(.17,.42,4),et($s[_e%5],.55)));be.position.set(Math.cos(ue)*.42,1.06,Math.sin(ue)*.34),be.lookAt(Math.cos(ue)*4,.45,Math.sin(ue)*4),be.rotateX(Ye/2),J.add(be),J.add(on(.045,he,Math.cos(ue)*.62,.93,Math.sin(ue)*.53))}Wt(J),ie.jongle=["#ffc533","#2e9e5b","#ff7900"].map(_e=>{let ue=on(.155,et(_e,.3,{clearcoat:.8}));return t.add(ue),ue})}if(i==="champion"){let B=(be,nt,Le,st,ft)=>{let le=new zn,we=Math.asin(be/Le),ve=Math.asin(nt/Le);le.absarc(0,0,Le,we,ve,!1),le.absarc(0,0,Le,Ye-ve,Ye-we,!1);let He=dt(new pe(new ai(le,{depth:st,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:16}),ft));He.position.set(0,2.12,-st/2),He.scale.y=1.05,n.add(He)};B(.6,.84,1.02,.4,et("#fff",.85)),B(.68,.76,1.03,.43,et("#c91817",.8));let J=new tt;J.position.set(.82,2.84,-.12),[["#fff",0],["#c91817",-.45]].forEach(be=>J.add(qr([Ve(0,0,0),Ve(.25,-.02+be[1]*.2,-.04),Ve(.55,-.2+be[1]*.5,-.02)],nt=>en(.05,.075,nt),et(be[0],.85),16))),J.children.forEach(be=>be.scale.z=.45),Wt(J),n.add(J),ie.noeud=J;let he=Zi();[[-1,"#141414"],[1,"#c91817"]].forEach(be=>{let nt=dt(new pe(new Un(.09,.5,.025,2,.01),et(be[1],.7)));nt.position.set(be[0]*.13,1.03,.27),nt.rotation.z=be[0]*-.42,nt.rotation.x=-.12,n.add(nt)});let _e=new tt;_e.add(mc(.2,.06,.02,he));let ue=Mf(.12,.05,.02,et("#fff3c4",.25,{metalness:.8}));ue.position.z=.03,_e.add(ue),_e.position.set(0,.76,.31),n.add(_e),ie.medaille=_e}if(i==="an"){let B=r1();B.position.set(.03,2.92,0),n.add(B),ie.chapeau=B;let J=new tt,he=Zi();[-1,1].forEach(ue=>{let be=on(.19,he,ue*.2,0,0,1.15,.82,.5);be.rotation.z=ue*.18,J.add(be)}),J.add(on(.085,et("#c91817",.35,{clearcoat:.8}),0,0,.07)),Wt(J),J.position.set(0,1.06,.27),n.add(J);let _e=a1(e);b[1].add(_e),ie.cierge=_e}if(i==="arbitre"){let B=i1();B.position.set(0,2.8,.02),B.rotation.z=-.05,n.add(B),ie.chapeau=B;let J=Zi();[[-1,"#141414"],[1,"#c91817"]].forEach(nt=>{let Le=dt(new pe(new Un(.05,.52,.022,2,.01),et(nt[1],.7)));Le.position.set(nt[0]*.13,1.04,.27),Le.rotation.z=nt[0]*-.42,Le.rotation.x=-.12,n.add(Le)});let he=new tt,_e=dt(new pe(new Bn(.115,.115,.12,28),J));_e.rotation.x=Ye/2,he.add(_e);let ue=dt(new pe(new Un(.2,.075,.12,3,.02),J));ue.position.set(.15,.075,0),he.add(ue);let be=new pe(new Ri(.045,20),et("#3a2200",.6));be.position.z=.062,he.add(be),Wt(he),he.position.set(-.02,.72,.33),n.add(he),ie.sifflet=he}return t.userData=ie,t}function K_(){let i=new tt,e=1.62,t=.5,n=t/2+.05,s=new tt,r=.00272;i.add(s),s.position.y=.05;let a=(d,u,g,_,p,m,v,S,y)=>{let T=dt(new pe(new Un(d,u,g,3,_),p));T.position.set(m,v,S),y.add(T)},o=et("#101010",.95,{envMapIntensity:.2});a(e+.1,t+.1,.07,.034,et("#c91817",.4,{clearcoat:.6}),0,n,0,s),a(e,t,.03,.014,o,0,n,.03,s),Wt(s);let l=new tt;i.add(l),[-1,1].forEach(d=>a(.1,.06,.4,.02,o,d*.6,.03,-.06,l)),Wt(l);let c=et("#ffffff",.32,{clearcoat:.6,emissive:"#ffffff",emissiveIntensity:.16}),h=q_.split("|").map(d=>{let u=new Na,g=0,_=0,p=1e9,m=-1e9,v=[];d.replace(/([MLHVQZ])([^MLHVQZ]*)/g,(M,x,b)=>{let C=b.trim().split(/[ ,]+/).map(Number);x!=="Z"&&(x==="H"&&C.push(_),x==="V"&&C.unshift(g),v.push([x,C]),g=C[C.length-2],_=C[C.length-1],p=Math.min(p,g),m=Math.max(m,g))});let S=(p+m)/2,y=M=>M.map((x,b)=>b%2?(512-x)*r:(x-S)*r);v.forEach(([M,x])=>u[M==="M"?"moveTo":M==="Q"?"quadraticCurveTo":"lineTo"](...y(x)));let T=dt(new pe(new ai(u.toShapes(),{depth:.03,bevelEnabled:!0,bevelSize:.006,bevelThickness:.012,bevelSegments:2,curveSegments:4}),c));return T.position.set((S-512)*r,n-.075,.05),s.add(T),T}),f=n-.075;return i.userData={tape:"pancarte",maj(d,u,g){let _=d-.42;s.rotation.x=-.2+(_>0?Math.exp(-_*3)*Math.sin(_*13)*.2:0),h.forEach((p,m)=>{let v=Tt((d-.6-m*.085)/.36),S=v?Math.max(.001,eu(v)):.001,y=0,T=0;g.forEach(M=>{let x=Tt((u-M-m*.1)/.52);y+=Math.sin(x*Ye),T+=Math.sin(x*2*Ye)}),p.scale.set(S*(1-y*.06),S*(1+y*.12),S),p.position.y=f+y*.13+(1-S)*.1,p.position.z=.05+y*.07,p.rotation.z=-T*.16+(1-v)*.8})}},i}function jh(i,e,t,n){let s=new tt;s.add(dt(new pe(new Un(i,e,i,3,.03),et(t,.45,{clearcoat:.4}))));let r=et(n,.35,{sheen:1});return[[i*.18,e*1.02,i*1.02],[i*1.02,e*1.02,i*.18]].forEach(a=>s.add(dt(new pe(new Tn(...a),r)))),[-1,1].forEach(a=>{let o=dt(new pe(new wn(i*.17,i*.06,10,24),r));o.position.set(a*i*.17,e*.5+i*.13,0),o.rotation.z=a*.5,o.scale.set(1.25,.8,1.3),s.add(o)}),s.children.forEach(a=>a.position.y+=e/2),Wt(s),s.userData.tape="cadeau",s}function j_(){let i=new tt;return[[4.75,1.5,0],[4.2,1.15,.5]].forEach(e=>{let t=n=>e[0]-e[1]*(1-(n/4.6)**2)*.75;i.add(qr([-4.6,-2.3,0,2.3,4.6].map(n=>Ve(n,t(n),e[2])),()=>.018,et("#fff",.7),30));for(let n=0;n<15;n++){let s=-4.2+n*.6,r=new zn;r.moveTo(-.22,0),r.lineTo(.22,0),r.lineTo(0,-.46);let a=dt(new pe(new Ca(r),et($s[(n+(e[2]?2:0))%5],.7,{side:jt})));a.position.set(s,t(s),e[2]),a.rotation.z=s*.05,i.add(a)}}),Wt(i)}function _f(i){let e=new tt;return i.forEach((t,n)=>{let s=(n-1)*.42,r=2.7+n%2*.45,a=on(.36,et(t,.18,{clearcoat:1}),s,r,n%2*.2,1,1.18,1);a.userData.gonfle=1,e.add(a);let o=dt(new pe(new $n(.06,.09,12),et(t,.4)));o.position.set(s,r-.45,n%2*.2),e.add(o),e.add(qr([Ve(s,r-.48,n%2*.2),Ve(s*.7+.05,1.4,.1),Ve(0,.05,0)],()=>.011,et("#fff",.7),16))}),e.add(on(.13,Zi(),0,.1,0)),Wt(e,e.children.filter(t=>!t.userData.gonfle))}function e1(){let i=new tt,e=dt(new pe(new Un(2.05,.42,1.5,4,.05),et("#c91817",.4,{clearcoat:.7})));e.position.y=.21,i.add(e);let t=dt(new pe(new Un(2.12,.07,1.57,3,.03),et("#fff",.4)));t.position.y=.42,i.add(t);let n=new pe(new kt(.36,.36),new Ln({map:Yr(ds(128,128,s=>{s.font=Ls(120),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText("1",64,70)})),transparent:!0,roughness:.5}));return n.position.set(-.78,.2,.756),i.add(n),Wt(i)}function t1(){let i=new tt,e=et("#ffffff",.95,{sheen:1});return[[-.85,.36,-.35],[.8,.44,-.4],[1.35,.27,-.15],[-1.4,.24,-.2],[0,.4,-.75],[-.45,.3,-.7]].forEach(t=>i.add(on(t[1],e,t[0],-.03,t[2],1.3,.72,1))),Wt(i)}function n1(){let i=new tt,e=Zi(),t=[[0,0],[.5,0],[.5,.1],[.3,.17],[.12,.3],[.09,.52],[.14,.6],[.42,.74],[.62,1.05],[.7,1.5],[.74,1.56],[.68,1.58],[.6,1.1],[.38,.82],[0,.76]].map(a=>new ce(...a)),n=new Vs(t.map(a=>Ve(a.x,a.y,0)),!1,"catmullrom",.2).getPoints(90).map(a=>new ce(Math.max(0,a.x),a.y)),s=dt(new pe(new Ss(n,64),e));s.material.side=jt,i.add(s),[-1,1].forEach(a=>{let o=dt(new pe(new wn(.33,.06,12,40,Ye*1.15),e));o.position.set(a*.72,1.17,0),o.rotation.z=a>0?-Ye*.56:Ye*.41,i.add(o)});let r=dt(new pe(new Un(1.15,.3,1.15,4,.05),et("#1a1a1a",.25,{clearcoat:1})));return r.position.y=-.14,i.add(r),i.add(on(.36,G_(),0,1.72,0)),Wt(i)}function i1(){let i=new tt,e=et("#161616",.62,{sheen:.8,sheenColor:new Fe("#777")}),t=et("#d11917",.4,{clearcoat:.5}),n=dt(new pe(new Kt(.79,40,20,0,2*Ye,0,Ye/2),e));n.scale.set(1.02,.76,.8),i.add(n);let s=dt(new pe(new wn(.79,.035,10,60),t));s.rotation.x=Ye/2,s.scale.set(1.02,.8,1),i.add(s),i.add(on(.66,t,0,.02,.46,1.08,.085,.86),on(.075,t,0,.61,0,1,.6,1)),[-.7,0,.7].forEach(a=>{let o=new pe(new wn(.795,.008,6,40,Ye),et("#3a3a3a",.8));o.scale.set(1.02,.76,1),o.rotation.y=Ye/2+a;let l=new tt;l.add(o),l.scale.z=.8,i.add(l)});let r=new pe(new Ri(.2,40),new Ln({map:Yr(ds(256,256,a=>{a.fillStyle="#fff",a.fillRect(0,0,256,256),a.fillStyle="#c91817",a.font=Ls(108),a.textAlign="center",a.textBaseline="middle",a.fillText("TTR",128,136)})),roughness:.5}));return r.position.set(0,.33,.585),r.rotation.x=-.5,i.add(r),Wt(i,[...i.children,...i.children.filter(a=>a.isGroup).flatMap(a=>a.children)])}function s1(i){let e=new tt,t=et("#141414",.35,{clearcoat:.7}),n=et("#e9e9e9",.25,{metalness:.9}),s=.98,r=1.3,a=1.62,o=dt(new pe(new Un(2.34,.14,.95,4,.05),t));o.position.y=.07,e.add(o);let l=new pe(new Tn(2.345,.03,.955),et("#c91817",.4));l.position.y=.1,e.add(l);let c=dt(new pe(new Un(2.24,1.66,.07,4,.03),t));c.position.set(0,.9,-.06),e.add(c);let h=(p,m,v)=>Yr(ds(392,520,(S,y,T)=>{S.fillStyle=m,S.fillRect(0,0,y,T),S.fillStyle="rgba(0,0,0,.16)",[.24,.76].forEach(x=>{S.beginPath(),S.arc(y*x,30,15,0,7),S.fill()}),S.fillStyle=v,S.textAlign="center",S.textBaseline="middle";let M=Array.isArray(p)?p:[p];if(M.length>1){let x=150;for(S.font=Ls(x);S.measureText(M[0]).width>y-44;)x-=4,S.font=Ls(x);S.fillText(M[0],y/2,200),S.font=Ls(148),S.fillStyle="#c91817",S.fillText(M[1],y/2,368)}else{let x=380;for(S.font=Ls(x);S.measureText(M[0]).width>y-46;)x-=6,S.font=Ls(x);S.fillText(M[0],y/2,T/2+34)}})),f=i?+i.j:11,d=[];for(let p=6;p>=0;p--)d.push(h(String(((f-p-1)%31+31)%31+1),"#d11917","#ffffff"));let u=[8,9,10,11].map(p=>h(String(p),"#ffffff","#141414"));u.push(h(i?[i.m,i.h]:"9","#ffffff","#141414"));let g=[[-1,d,0],[1,u,.25]].map(([p,m,v])=>{let S=new kt(s,r).translate(0,-r/2-.05,0),y=()=>new Ln({map:m[0],roughness:.45,side:jt}),T=dt(new pe(S,y())),M=dt(new pe(S,y()));return[T,M].forEach((x,b)=>{x.position.set(p*.54,a,.02+b*.02),e.add(x)}),[-.26,.26].forEach(x=>{let b=dt(new pe(new wn(.085,.017,10,24),n));b.rotation.y=Ye/2,b.position.set(p*.54+x,a,-.01),e.add(b)}),{tx:m,fixe:T,mob:M,dl:v}}),_=g.flatMap(p=>[p.fixe,p.mob]);return Wt(e,e.children.filter(p=>!_.includes(p))),e.userData={tape:"marqueur",ag:0,maj(p){let m=e.userData;m.ag+=p,g.forEach(v=>{let S=v.tx.length-1,y=Math.max(0,(m.ag-v.dl)/.19),T=Math.min(S,y|0),M=T<S?y-T:0;v.fixe.material.map=v.tx[Math.min(S,T+1)],v.mob.visible=T<S,v.mob.material.map=v.tx[T],v.mob.rotation.x=-Ye*.97*M*M*(3-2*M),v.fixe.rotation.x=T>=S?-Math.exp(-(y-S)*.75)*Math.abs(Math.sin((y-S)*1.5))*.22:0})}},e}function r1(){let i=new tt,e=new Kn({color:"#0b1244",roughness:.38,sheen:.25,sheenColor:new Fe("#6f86ff"),clearcoat:.6,side:jt}),t=(s,r)=>{let a=dt(new pe(new Ss(s.map(o=>new ce(o[0],o[1])),56),r));return a.scale.z=.8,i.add(a),a};t([[0,-.02],[.98,.06],[1.04,.12],[1.02,.17],[.94,.12],[.6,.02],[.575,.1],[.56,.45],[.6,.92],[.66,1.12],[.65,1.18],[.58,1.2],[0,1.2]],e),t([[.585,.04],[.6,.05],[.585,.3],[.57,.31]],Zi());let n=Mf(.2,.09,.05,Zi());return n.position.set(0,.21,.49),i.add(n),Wt(i)}function a1(i){let e=new tt,t=dt(new pe(new Bn(.014,.014,.8,8),et("#d8d8d8",.3,{metalness:.8})));t.position.y=.48,e.add(t);let n=dt(new pe(new Bn(.026,.026,.4,8),et("#5b5b5b",.9)));n.position.y=.66,e.add(n),Wt(e);let s=h=>new Ht({map:i.joue,color:h,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),r=[["#ffb13d",1.5],["#fff3c4",.55]].map(h=>{let f=new pe(new kt(h[1],h[1]),s(h[0]));return f.position.set(0,.88,.02),e.add(f),f}),a=34,o=new an(new kt(.022,1).translate(0,.5,0),s("#ffe9a6"),a),l=new Gt;o.frustumCulled=!1,o.position.set(0,.88,.03),e.add(o);let c=0;return e.userData.maj=h=>{c-=h;let f=.85+Math.random()*.3;if(r.forEach(d=>d.scale.setScalar(f)),!(c>0)){c=.045;for(let d=0;d<a;d++){l.rotation.set((Math.random()-.5)*1.2,0,Math.random()*2*Ye);let u=.12+Math.random()*Math.random()*.62;l.position.set(-Math.sin(l.rotation.z)*u*.25,Math.cos(l.rotation.z)*u*.25,0),l.scale.set(1,u,1),l.updateMatrix(),o.setMatrixAt(d,l.matrix)}o.instanceMatrix.needsUpdate=!0}},e}var vf=null;function o1(i,e){let t=new tt,n=mf[i],s=2,r=(n.x[0]+n.x[1])/2,a=x=>x.map(b=>new ce((b[0]-r)*s,b[1]*s)),o=(x,b)=>{let C=new zn(a(x));return b.forEach(E=>C.holes.push(new rs(a(E)))),C},[l,c]=vf||(vf=[et("#ffcf52",.2,{metalness:.9,envMapIntensity:3.6,clearcoat:1,emissive:"#8a4a00",emissiveIntensity:.38}),et("#c2100f",.16,{clearcoat:1,clearcoatRoughness:.06,emissive:"#4a0000",emissiveIntensity:.5})]),h=(x,b,C,E,I)=>{let N=dt(new pe(new ai(x,{depth:b,bevelEnabled:!0,bevelSize:C,bevelThickness:C,bevelSegments:2}),E));N.position.z=I,t.add(N)},[f,...d]=n.e,[u,...g]=n.i;h(o(f,d),.3,.02,l,-.2),h(o(u,g),.02,.006,c,.115),h(o(f,[u]),.1,.018,l,.13),d.forEach((x,b)=>h(o(g[b],[x]),.1,.018,l,.13)),Wt(t);let _=n.b.length,p=new an(new Kt(.062,14,10),new Ht({toneMapped:!1}),_),m=new an(new kt(.42,.42),new Ht({map:yf().joue,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),_),v=new Gt,S=new Fe,y=new Fe("#ffa531"),T=new Fe("#fff6d6"),M=new Fe("#ff8a1e");return p.frustumCulled=m.frustumCulled=!1,n.b.forEach((x,b)=>{v.position.set((x[0]-r)*s,x[1]*s,.19),v.updateMatrix(),p.setMatrixAt(b,v.matrix),v.position.z=.235,v.updateMatrix(),m.setMatrixAt(b,v.matrix),p.setColorAt(b,y),m.setColorAt(b,M)}),t.add(p,m),t.userData={tape:"chiffre",ampoules(x,b){for(let C=0;C<_;C++){let E=Tt(b*(_+4)-C),I=E*(.42+.58*Math.pow(.5+.5*Math.sin(x*4.2-C*.55-e*2.1),2));p.setColorAt(C,S.copy(y).lerp(T,I).multiplyScalar(.28+.95*I)),m.setColorAt(C,S.copy(M).multiplyScalar(.95*I))}p.instanceColor.needsUpdate=m.instanceColor.needsUpdate=!0}},t}function l1(i,e,t,n){let s=new an(new kt(1,1),new Ht({map:n,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1}),t),r=Array.from({length:t},()=>({l:0,p:e(0,-50,0),v:e(0,0,0),c:new Fe,d:1,s:1,g:3,f:1})),a=new Gt,o=new Fe,l=new Fe("#fff"),c=0;s.frustumCulled=!1,i.add(s);for(let h=0;h<t;h++)s.setColorAt(h,l);return{m:s,jet(h,f,d,u,g,_,p){let m=r[c];c=(c+1)%t,m.p.copy(h),m.v.copy(f),m.c.set(d),m.l=m.d=u,m.s=g,m.g=_,m.f=p},maj(h){let f=!1;for(let d=0;d<t;d++){let u=r[d];if(u.l<=0){if(u.z)continue;u.z=1,a.position.set(0,-50,0),a.scale.setScalar(0)}else{u.z=0,f=!0,u.l-=h;let g=Math.max(0,u.l/u.d);u.v.multiplyScalar(Math.pow(u.f,h)),u.v.y-=u.g*h,u.p.addScaledVector(u.v,h),u.p.y<.02&&u.v.y<0&&Math.abs(u.p.x)<3.6&&(u.p.y=.02,u.v.y*=-.35,u.v.x*=.6);let _=Math.hypot(u.v.x,u.v.y);a.position.copy(u.p),a.rotation.set(0,0,Math.atan2(u.v.y,u.v.x));let p=u.s*(.35+.65*g);a.scale.set(p+_*.085,p,1),o.copy(u.c).lerp(l,Tt(g*2.4-1.75)).multiplyScalar(Math.min(1,g*2.2)*(g<.45?.65+.35*Math.sin(u.l*60+d):1)),s.setColorAt(d,o)}a.updateMatrix(),s.setMatrixAt(d,a.matrix)}(s.visible=f)&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}}}function c1(){let e=dt(new an(new Kt(.185,...innerWidth<768?[12,8]:[15,10]),new Kn({roughness:.32,clearcoat:.5}),184)),t=[],n=3.05;for(let d=0;d<184;d++){let u=(1.22-Math.sqrt(1.4884-1.4848*(d+.4)/184))/1.16,g=en(1.22,.06,u),_=d*2.39996;t.push({c:Ve(Math.cos(_)*g,.2+u*n,Math.sin(_)*g),p:Ve(0,0,0),v:Ve(0,0,0),d:u*.65+Math.random()*.12,a:_})}let s=["#d81e1c","#ffc533","#ffffff"],r=[],a=7,o=()=>(a=a*16807%2147483647)/2147483647,l=t.map((d,u)=>[o(),u]).sort((d,u)=>d[0]-u[0]).map(d=>d[1]);for(let d of l){let u=t[d].c,g=.36+.17*(1-(u.y-.2)/n);if(r.some(m=>t[m].c.distanceTo(u)<g))continue;let _=-1,p=0;s.forEach((m,v)=>{let S=Math.min(9,...r.filter(y=>t[y].k===v).map(y=>t[y].c.distanceTo(u)))+o()*.05;S>_&&(_=S,p=v)}),t[d].k=p,r.push(d)}t.forEach((d,u)=>e.setColorAt(u,new Fe(d.k>=0?s[d.k]:u%3?"#15803f":"#0f6b33")));let c=new tt;c.add(e);let h=new zn;for(let d=0;d<10;d++){let u=d/10*2*Ye+Ye/2,g=d%2?.17:.4;h[d?"lineTo":"moveTo"](Math.cos(u)*g,Math.sin(u)*g)}let f=dt(new pe(new ai(h,{depth:.12,bevelEnabled:!0,bevelSize:.04,bevelThickness:.05,bevelSegments:3}),Zi()));return f.material.emissive=new Fe("#ff9d00"),f.material.emissiveIntensity=.55,c.add(f),c.userData={m:e,pts:t,e:f,H:n,N:184},c}var Wr=!1,Xr=()=>window.scheduler&&scheduler.yield?scheduler.yield():new Promise(i=>setTimeout(i,1));async function h1(i){try{let e=new Image;e.src=gf,await e.decode();let t=document.createElement("canvas"),n=e.width/6,s=Math.log2(n)-2;t.width=e.width,t.height=e.height;let r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let a=new Qs(n,{minFilter:ls,generateMipmaps:!1,type:An,colorSpace:ks,depthBuffer:!1});for(let c=0;c<s;c++)a.texture.mipmaps.push({width:n>>c,height:n>>c});a.texture.name="PMREM",a.texture.isPMREMTexture=!0,i.initRenderTarget(a);let o=i.getContext(),l=i.properties.get(a.texture).__webglTexture;if(!l)throw 0;o.bindTexture(o.TEXTURE_CUBE_MAP,l),[[o.UNPACK_FLIP_Y_WEBGL,!1],[o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1],[o.UNPACK_ALIGNMENT,4]].forEach(c=>o.pixelStorei(c[0],c[1]));for(let c=0,h=0;c<s;h+=n>>c,c++){let f=n>>c;for(let d=0;d<6;d++){let u=r.getImageData(d*f,h,f,f).data,g=new Uint16Array(u.length);for(let _=0;_<u.length;_+=4)g[_]=g[_+1]=g[_+2]=u[_]<<8|u[_+1],g[_+3]=15360;o.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+d,c,0,0,f,f,o.RGBA,o.HALF_FLOAT,g)}}return i.resetState(),a.texture}catch{return new zr(i).fromScene(new fc,.04).texture}}async function Sf(i,e){e.police&&(tu=e.police);let t=new hc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.toneMapping=Oa,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Ws;let n=new ki;n.matrixWorldAutoUpdate=!1;let s=h1(t);n.environmentIntensity=.3,await Xr();let r=new In(30,1,.1,80),a=1,o=1,l=1,c=0,h=!1,f=9,d=et(us[0].table,.62,{clearcoat:.25,clearcoatRoughness:.55}),u=new tt;n.add(u);let g=3.6,_=-5.6,p=3.1,m=p-_,v=(_+p)/2,S=dt(new pe(new Un(g*2,.16,m,4,.05),d));S.position.set(0,-.08,v),u.add(S);let y=new Ln({color:"#fff",roughness:.5});[[g*2-.02,.1,0,p-.06],[g*2-.02,.1,0,_+.06],[.1,m-.02,-g+.06,v],[.1,m-.02,g-.06,v],[.045,m-.02,0,v]].forEach(G=>{let H=new pe(new kt(G[0],G[1]),y);H.rotation.x=-Ye/2,H.position.set(G[2],.004,G[3]),H.receiveShadow=!0,u.add(H)}),Wt(u,u.children.filter(G=>G!==S));let T=document.createElement("canvas");T.width=T.height=32;let M=T.getContext("2d");M.strokeStyle="rgba(255,255,255,.75)",M.lineWidth=3,M.strokeRect(0,0,32,32);let x=new Ci(T);x.wrapS=x.wrapT=is,x.repeat.set(90,8),x.anisotropy=8;let b=v-.4,C=new pe(new kt(g*2+.5,.62),new Ln({map:x,transparent:!0,side:jt,depthWrite:!1}));C.position.set(0,.33,b),u.add(C);let E=dt(new pe(new Tn(g*2+.5,.07,.03),y));E.position.set(0,.66,b),u.add(E),[-1,1].forEach(G=>{let H=dt(new pe(new Bn(.05,.05,.8,12),et("#222",.4)));H.position.set(G*(g+.25),.3,b),u.add(H)});{let G=u.children[1];Wt(u,u.children.filter(H=>H!==S&&H!==G&&H!==C))}let I=new Da("#fff",235,30,.6,.8,2);I.position.set(-3.4,8.4,6.2),I.target.position.set(0,1.2,0),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),I.shadow.radius=5,I.shadow.bias=-6e-4,I.shadow.normalBias=.05,n.add(I,I.target);let N=new As("#fff",46,16,2);N.position.set(3.2,3.6,-3),n.add(N);let P=N.clone();P.position.set(-3.6,2.4,-2.6),n.add(P),n.add(new Ia("#fff","#331111",.28));let F="varying float h;varying vec3 n;varying vec3 w;void main(){h=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);w=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",W="uniform vec3 c;uniform float o;varying float h;varying vec3 n;varying vec3 w;void main(){float e=pow(abs(dot(n,w)),1.6);gl_FragColor=vec4(c,o*e*h*h);}",Q=[-1,1,-1,1].map((G,H)=>{let K=new pe(new Bn(.08,1.5,9,40,1,!0),new Pn({uniforms:{c:{value:new Fe("#fff")},o:{value:0}},vertexShader:F,fragmentShader:W,transparent:!0,depthWrite:!1,blending:Nn,side:jt}));return K.geometry.translate(0,-4.5,0),K.position.set(G*(H<2?2.6:4.6),7.2,-3.4),K.layers.set(1),n.add(K),K}),V=[],q=e.scenes||[0,1,2,3,4,5],O=G=>q.includes(G),X=()=>{let G=new tt;return G.userData={},G},j=async(G,H)=>O(G)?(await Xr(),H()):X(),ie=await j(1,c1),Te=await j(3,n1),B=await j(0,()=>Hr("dodo")),J=await j(1,()=>Hr("noel")),he=await j(2,()=>Hr("bouffon")),_e=await j(3,()=>Hr("champion")),ue=await j(3,e1),be=await j(4,()=>Hr("an")),nt=await j(5,()=>Hr("arbitre")),Le=await j(5,()=>s1(e.marque)),st=await Promise.all([..."2027"].map((G,H)=>j(4,()=>o1(G,H)))),ft=(G,H,K,D,oe=1,Be=0,Re=0,fe=0)=>(G.userData.dec={x:H,y:K,z:D,s:oe,ry:Be,r:Re,fl:fe},G);V.push([B,ft(await j(0,()=>t1()),0,0,0)],[ie,J,ft(await j(1,()=>jh(.62,.5,"#2f6fd0","#ffffff")),.08,0,1.5,1,.35,.9),ft(await j(1,()=>jh(.5,.62,"#ffc533","#c91817")),-1.45,0,1.3,1,-.3,1.05),ft(await j(1,()=>jh(.42,.34,"#ffffff","#2e9e5b")),.62,0,1.6,1,.8,1.2)],[he,ft(await j(2,()=>j_()),0,-.62,-2.4),ft(await j(2,()=>_f(["#ffc533","#c91817","#2e9e5b"])),2.15,0,-.9,1,0,.3,1),ft(await j(2,()=>_f(["#ff7900","#2f6fd0","#ffffff"])),-2.05,0,-1.5,.95,0,.4,1)],[_e,Te,ft(ue,0,0,0)],[be,...st.map((G,H)=>ft(G,0,.02,-.35,1,[.2,.1,-.1,-.2][H],.05+H*.2))],[nt,Le]);for(let[G,H,K,D,oe=1]of[[1,1.42,1.75,1.4,.66],[2,0,1.95,.9,.8],[3,-.57,.86,1,.68],[4,0,1.85,1,.8],[5,-1.2,1.85,1,.8]]){let Be=await j(G,K_);O(G)&&V[G].push(ft(Be,H,0,K,oe,0,D))}V.flat().forEach(G=>{G.visible=!1,n.add(G)});let le=()=>{let G=h?.88:1;ie.userData.x=h?-.42:-.55,J.userData.x=h?1.05:1.25,ue.userData.dec.x=h?-.62:-.75;{let H=K=>V[K][V[K].length-1].userData.dec;O(3)&&(H(3).x=ue.userData.dec.x+.2),O(5)&&(H(5).x=h?-.98:-1.2),O(1)&&(H(1).x=h?1.5:1.44)}V[2][3].userData.dec.x=h?-1.75:-2.05,V[2][2].userData.dec.x=h?1.75:2.15,st.forEach((H,K)=>{H.userData.dec.x=(h?[-2.62,-1.5,1.5,2.56]:[-2.86,-1.6,1.6,2.8])[K],H.userData.dec.s=h?.72:.88})},we=document.createElement("canvas");we.width=we.height=128;let ve=we.getContext("2d");ve.font="900 118px Arial Black,Arial",ve.fillStyle="#fff",ve.textAlign="center",ve.textBaseline="middle",ve.fillText("z",64,58);let He=new Ci(we),Ue=[0,1,2].map(()=>{let G=new ma(new Rr({map:He,transparent:!0,depthWrite:!1}));return n.add(G),G}),rt=on(.2,et("#fffaf0",.3,{clearcoat:.5}));rt.visible=!1,n.add(rt);let $e=new an(new Kt(.19,14,10),new Ht({color:"#fff",transparent:!0,opacity:.16,depthWrite:!1,blending:Nn}),16);$e.frustumCulled=!1,n.add($e);let pt=[],mt=new pe(new Ea(.9,1,72),new Ht({color:"#fff",transparent:!0,opacity:0,depthWrite:!1,side:jt,blending:Nn}));n.add(mt);let vt=mt.clone();vt.material=mt.material.clone(),vt.rotation.x=-Ye/2,vt.position.y=.02,n.add(vt);let z=9,Xt=9,yt=V.map(G=>G.filter(H=>H.userData.corps||H===Te||H===ie||H===Le).map(H=>{let K=new pe(new kt(1,1),new Ht({color:"#000",transparent:!0,opacity:0,depthWrite:!1}));return K.rotation.x=-Ye/2,n.add(K),{o:H,m:K}})).flat(),It=gt()?130:230,ye=new an(new kt(.15,.09),new Ln({side:jt,roughness:.5,emissive:"#fff",emissiveIntensity:.08}),It),qt=[];for(let G=0;G<It;G++)qt.push({p:Ve(0,-50,0),v:Ve(0,0,0),r:Ve(0,0,0),w:Ve(0,0,0),l:0}),ye.setColorAt(G,new Fe("#fff"));ye.frustumCulled=!1,n.add(ye);let it=0,lt=gt()?150:300,R=new an(new kt(1,1),new Ht({side:jt,transparent:!0,opacity:.95,toneMapped:!1}),lt),w=[];for(let G=0;G<lt;G++)w.push({p:Ve((Math.random()-.5)*15,Math.random()*9,en(-5,4.4,Math.random())),v:.5+Math.random()*.9,s:.6+Math.random(),a:Math.random()*6,b:Math.random()*6});R.frustumCulled=!1,n.add(R);let Y=document.createElement("canvas");Y.width=Y.height=64;let me=Y.getContext("2d"),ae=me.createRadialGradient(32,32,0,32,32,32);ae.addColorStop(0,"#fff"),ae.addColorStop(.45,"rgba(255,255,255,.9)"),ae.addColorStop(1,"rgba(255,255,255,0)"),me.fillStyle=ae,me.fillRect(0,0,64,64);let Ee=new Ci(Y);yt.forEach(G=>{G.m.material.map=Ee});let De=G=>Yr(ds(2048,64,(H,K,D)=>{H.fillStyle="#160202",H.fillRect(0,0,K,D),H.font=Ls(44),H.textBaseline="middle",H.fillStyle="#ffb52e";let oe=H.measureText(G).width;H.save(),H.scale(K/oe,1),H.fillText(G,0,35),H.restore(),H.fillStyle="rgba(0,0,0,.32)";for(let Be=0;Be<D;Be+=4)H.fillRect(0,Be,K,1.4)}));await Xr();let se=ff(n,Ee,De,O);se.M.forEach(G=>G.g.traverse(H=>H.layers.set(1))),n.traverse(G=>G.isLight&&G.layers.enable(1));let te=pf(t,n,r),Ce=0,Ze=0,L=O(4)?l1(n,Ve,gt()?560:1e3,Ee):null,ne=O(4)?new As("#ffd27a",0,14,1.6):null;ne&&n.add(ne);let de=[],Me=1.3,Ne=0,Oe=[["#ffb02e","#ff7a12"],["#ff3b2e","#ffb347"],["#2f8dff","#bfe0ff"],["#2fe27a","#ffe27a"],["#ff4fc3","#ffd0f0"],["#ffc94a","#fff0c0"]];function at(G,H){let K=gt()?90:170,D=Ve(0,0,0);for(let oe=0;oe<K;oe++){let Be=1-2*(oe+.5)/K,Re=oe*2.39996,fe=Math.sqrt(1-Be*Be),je=(oe%3?5.6:3.1)*(.88+Math.random()*.24);D.set(Math.cos(Re)*fe*je,Be*je+.5,Math.sin(Re)*fe*je*.55),L.jet(G,D,H[oe%3?0:1],1.3+Math.random()*.85,.085,2.2,.14)}ne.color.set(H[0]),ne.position.copy(G),ne.intensity=95}function xe(G){if(!L)return;if(ge===4&&(!Se||Se.pose)&&Xe>0){if(Me-=G,Me<0){Me=Xe<4?.6:.85+Math.random()*.8;let D=de.dernier=-(de.dernier||1),oe=D*en(1.9,h?2.7:3.3,Math.random());de.push({p:Ve(oe*.8,.1,-.9),x:oe,y:en(h?4:3.5,h?5.2:4.05,Math.random()),t:0,z:en(.4,1.3,Math.random()),c:Oe[Math.random()*Oe.length|0]})}if(Xe>1.2&&(Xe<4.6||(Xe-4.4)%5.2<1.9))for(Ne+=G*(gt()?95:170);Ne>1;){Ne--;let D=Math.random()<.5?-1:1;L.jet(Ve(D*(h?2.3:2.35),.05,-.95),Ve((Math.random()-.5)*1.1,6.3+Math.random()*2.4,(Math.random()-.5)*.8),Math.random()<.6?"#ffc65a":"#fff0c4",.75+Math.random()*.5,.055,8.5,.6)}}for(let K=de.length-1;K>=0;K--){let D=de[K];D.t+=G/.62;let oe=Tt(D.t),Be=1-(1-oe)*(1-oe),Re=en(D.p.x,D.x,Be),fe=en(.1,D.y,Be);for(let je=0;je<2;je++)L.jet(Ve(Re,fe,en(-.9,D.z,Be)),Ve((Math.random()-.5)*.5,-.9-Math.random(),0),"#ffcf7a",.3+Math.random()*.2,.075,1,.3);D.t>=1&&(at(Ve(D.x,D.y,D.z),D.c),de.splice(K,1))}ne.intensity*=Math.pow(.004,G),L.maj(G)}function gt(){return innerWidth<768}let ge=0,Ie=null,Mt=1,tn=0;function yn(G){Ie=us[G].part,R.material.map=Ie==="conf"?null:Ee,R.material.blending=Ie==="or"?Nn:Cs,R.material.depthWrite=Ie==="conf",R.material.needsUpdate=!0;let H=new Fe;w.forEach((K,D)=>{H.set(Ie==="neige"?"#ffffff":Ie==="or"?"#ffb52e":$s[D%6]),R.setColorAt(D,H)}),R.instanceColor.needsUpdate=!0}function ei(G,H,K,D=1){if(Wr)return;let oe=new Fe;for(let Be=0;Be<H;Be++){let Re=qt[it],fe=Math.random()*2*Ye,je=Math.random()*2-1,_t=(2+Math.random()*6.5)*D;Re.p.copy(G),Re.v.set(Math.cos(fe)*Math.sqrt(1-je*je)*_t,Math.abs(je)*_t+1.8,Math.sin(fe)*Math.sqrt(1-je*je)*_t*.8+1),Re.r.set(fe,je*3,0),Re.w.set(Math.random()*12-6,Math.random()*12-6,Math.random()*8),Re.l=1.9+Math.random()*1.3,ye.setColorAt(it,oe.set(K[Be%K.length])),it=(it+1)%It}ye.instanceColor.needsUpdate=!0}let Mn=0,Se=null,js=1,Ds={x:0,y:0},Sn=0,Qi=0,vi=0,Li={t:new Fe(us[0].table),r:new Fe(us[0].rim),b:0},gn=null,zt=new Gt,Jn=new Map;function fs(G,H){let K=Tt(H/.42),D=H-.42,oe=(1-K*K)*7.5,Be=1;return D>0&&(Be=1-Math.exp(-D*5.2)*Math.cos(D*17)*.36,oe=Math.max(0,Math.exp(-D*4)*Math.sin(D*11)*.35)),{y:oe,sq:Be}}function Ka(G,H){V[G].forEach((K,D)=>{let oe=K.userData;if(K.visible=H>=0,K===ie)return;let Be=oe.dec;if(Be){let Qt=fs(K,H-Be.r),pn=Be.s;K.position.set(Be.x,Be.y+Qt.y,Be.z),K.scale.set(pn/Math.sqrt(Qt.sq),pn*Qt.sq,pn/Math.sqrt(Qt.sq)),K.rotation.set(0,Be.ry,Be.fl?Math.sin(Mn*1.1+Be.x)*.05:0);return}let Re=fs(K,H-(D?.22:0)-(G===1?.55:0)),fe=K===nt?h?.88:.98:K===Le?h?.84:.98:K===be?h?.82:.88:K===J?.62:K===_e?h?.88:.96:K===he?.9:K===Te?h?.8:.9:1,je=0,_t=0;G===1&&(je=oe.x),K===_e&&(je=h?-.62:-.75),K===nt&&(je=h?-.98:-1.2),K===Le&&(je=h?.95:1.12,_t=.3),K===Te&&(je=h?1.2:1.3,_t=.25),K.position.set(je,Re.y+(K===Te?.29:K===_e?.45:0),_t),K.scale.set(fe/Math.sqrt(Re.sq),fe*Re.sq,fe/Math.sqrt(Re.sq)),K.rotation.set(0,K===Le?-.14:K===Te?H*.7:G===1?-.3:K===_e||K===nt?.12:0,0),oe.corps&&eo(K,oe,H-(G===1?.55:0),fe,je,K===_e?.45:0)})}let ja={dodo:1.7,noel:1.15,bouffon:.85,champion:.95,an:.95,arbitre:.95};function eo(G,H,K,D,oe,Be){let Re=ja[H.k],fe=Tt(K/Re),je=H.k,_t=K-Re;G.visible=K>=0;let Qt=oe,pn=Be,bn=0,Cn=0,Vn=1;if(je==="dodo"?(pn+=(1-fe)*(1-fe)*5.2,Cn=Math.sin(K*3.6)*.42*(1-fe),Qt+=Math.sin(K*3.6)*.8*(1-fe)):je==="noel"?(Qt+=(1-Yi(fe))*6,pn+=Math.abs(Math.sin(K*8.2))*.55*(1-fe),Cn=.22*(1-fe),G.rotation.y=en(-1.1,-.3,Yi(fe))):je==="bouffon"?(pn+=(1-fe*fe)*6,Cn=-(1-fe)*2*Ye*1.5):(pn+=4*fe*(1-fe)*2.3+(1-fe)*-.2,bn=(1-fe)*-4.4,Qt+=(1-fe)*2.4,G.rotation.y=.12+(1-Yi(fe))*Ye*4),Cn){let Hn=1.8*D;Qt+=Math.sin(Cn)*Hn,pn+=Hn*(1-Math.cos(Cn))}_t>0&&(Vn=1-Math.exp(-_t*5)*Math.cos(_t*16)*(je==="dodo"?.12:.32)),H.arrive=_t,_t>0&&!H.touche_&&(H.touche_=1,_t<.2&&(ei(Ve(oe,Be+.1,.35),je!=="noel"&&je!=="dodo"&&je!=="bouffon"?46:16,je!=="noel"&&je!=="dodo"&&je!=="bouffon"?["#ffc533","#fff","#ff8a00"]:["#ffffff"],je!=="noel"&&je!=="dodo"&&je!=="bouffon"?.8:.32),vi=Math.max(vi,je==="dodo"?.08:.35))),G.position.set(Qt,pn,bn),G.rotation.z=Cn,G.scale.set(D/Math.sqrt(Vn),D*Vn,D/Math.sqrt(Vn))}let ci=Ve(0,2.05,.32);function xc(){let G=Se.de;if(Se.smash){vi=.5,V[G].forEach(H=>H.visible=!1),pt.length=0,ei(Ve(0,2.6,2),It*.5|0,Se.vers===3?["#ffc533","#fff","#ff8a00"]:["#fff","#bfe9ff","#ffc533"],1.1),e.impact&&e.impact(Se.vers,{x:o*(h?.5:.74),y:l*.4},!0);return}vi=1,z=0,V[G].forEach(H=>{let K=H.userData;K.corps&&$(K)}),mt.position.copy(ci),ei(ci,It*.62|0,Se.vers===2?$s:Se.vers===3?["#ffc533","#fff","#ff8a00"]:Se.vers===1?["#fff","#ffc533","#2e9e5b","#ff5a50"]:["#fff","#bfe9ff","#ffc533"]),V[G].forEach((H,K)=>{H===ie?(H.userData.pts.forEach(D=>{let oe=D.p.clone().sub(Ve(0,1.3,1.2)),Be=Math.max(.5,oe.length());oe.normalize().multiplyScalar(9.5/Be+2+Math.random()*3),D.v.set(oe.x*1.25,Math.abs(oe.y)+2.5+Math.random()*3.5,oe.z*1.1+(Math.random()-.6)*2)}),H.userData.boum=!0):G===0&&K===1?(H.visible=!1,ei(Ve(0,.3,0),40,["#ffffff"],.7)):Jn.set(H,{v:Ve((Se.sens>0?1:-1)*(2.4+K),5.6+K,-7.5),w:Ve(-7-K*2,3+K*3,Se.sens>0?-6:6)})}),e.impact&&e.impact(Se.vers,Ns(ci))}function Ns(G){let H=G.clone().project(r);return{x:(H.x+1)/2*o,y:(1-H.y)/2*(l+c)-c}}let _c=G=>V[G];function A(G,H=1){return Se||G===ge?!1:(Se={de:ge,vers:G,sens:H,t:0,hit:!1,pose:!1,smash:ge>=2,dt:ge>=2?.36:0},ee(ge),gn=null,!0)}function k(){Se||gn||(gn={t:0,hit:!1},ee(ge))}function ee(G){ci.set(G===5?nt.position.x:G===3?_e.position.x:G===1?ie.position.x:0,G===3?2.25:2.05,.32)}function Z(G,H){let K=H>0?-1:1,D=Ve(K*3.4,2.7,f*.62),oe=Ve(K*.95,.2,1.75),Be=ci;if(G<.42){let fe=G/.42;return Ve(en(D.x,oe.x,fe),en(D.y,oe.y,fe*fe),en(D.z,oe.z,fe))}if(G<.7){let fe=(G-.42)/.28;return Ve(en(oe.x,Be.x,fe),en(oe.y,Be.y,1-(1-fe)*(1-fe)),en(oe.z,Be.z,fe))}let Re=G-.7;return Ve(Be.x+K*3.4*Re,Be.y+5.2*Re-4.5*Re*Re,Be.z+7.5*Re)}function $(G){G.bouche.visible=!1,G.ob.visible=!0,G.ob.scale.setScalar(1.35),G.yeux.forEach(H=>{H.li.rotation.x=-1.5,H.c.visible=!1,H.e.userData.scl.visible=H.li.visible=!0,H.pu.visible=!0,H.so.position.y=2.74})}let Pe=Ve(0,0,0),We=Ve(0,0,0),Ae=Ve(0,0,0),ze=[Ve(0,0,0),Ve(0,0,0)],Je=null;function ct(G,H,K){let D=G.userData;if(!D.corps)return;let oe=D.k,Be=D.corps,Re=1-Math.pow(8e-4,K),fe=Math.sin,je=Se?Se.smash&&!Se.pose?Se.t:-1:gn?gn.t:-1;D.coup*=Math.pow(.03,K),D.joie=Math.max(0,D.joie-K),D.reveil=Math.max(0,D.reveil-K),D.attente&&(D.attente-=K,D.attente<=0&&(D.attente=0,D.joie=1.3));let _t=oe==="dodo"&&!D.reveil,Qt=!!Je&&(je<0?!(Se&&Se.hit):je<.72),pn=0,bn=0,Cn=0,Vn=1+fe(H*2.4)*.012,[Hn,Wn]=ze;if(oe==="dodo"){bn=fe(H*1.05)*.06+.05,Cn=.09+fe(H*1.05)*.025,Vn=1+fe(H*1.05)*.022;let ke=fe(H*1.05)*.03;Hn.set(-.35,1+ke,.86),Wn.set(.35,1+ke,.86),D.reveil&&(bn=0,Cn=-.06,Hn.set(-1.15,2.3,.5),Wn.set(1.15,2.3,.5))}else if(oe==="noel")bn=fe(H*2.6)*.055,Hn.set(-.92,1.28+fe(H*2.6)*.03,.42),Wn.set(1.42+fe(H*7)*.2,2.62+Math.cos(H*7)*.05,.4);else if(oe==="bouffon")pn=Math.abs(fe(H*3.4))*.1,bn=fe(H*3.4)*.07,Hn.set(-.95+fe(H*6.8)*.08,1.42+fe(H*6.8)*.13,.8),Wn.set(.95+fe(H*6.8)*.08,1.42-fe(H*6.8)*.13,.8);else if(oe==="an")bn=fe(H*2.2)*.06,pn=Math.abs(fe(H*2.2))*.05,Hn.set(-1.3+fe(H*7)*.16,2.55+Math.cos(H*7)*.05,.5),Wn.set(1.28+fe(H*1.9)*.2,2.5+fe(H*2.7)*.12,.6);else if(oe==="arbitre"){bn=fe(H*1.9)*.04-.02;let ke=Xe<2.4?Math.abs(fe(H*15))*.24:fe(H*2.1)*.05;Hn.set(-1.25,1.95+fe(H*1.9)*.06,.55),Wn.set(1.22,2.3+ke,.75),D.sifflet.rotation.z=fe(H*1.9)*.12}else{bn=fe(H*1.8)*.035;let ke=Math.abs(fe(H*3.2))*.2;Hn.set(-1.28,1.95+fe(H*1.8)*.05,.55),Wn.set(1.16,2.85+ke,.4),D.noeud.rotation.z=fe(H*3)*.16,D.medaille.rotation.y=fe(H*1.6)*.35}D.arrive<0&&oe!=="dodo"&&(Hn.set(-1.35,2.75,.35),Wn.set(1.35,2.75,.35));let Xn=(Xe-4.4)%5.2;if(!Je&&!D.joie&&!Se&&Xe>4.4&&!D.reveil)if(oe==="dodo")Xn<1.5?Cn+=.34*Yi(Xn/1.5):Xn<1.75&&(Cn-=.16,D.ouv=.55);else if(oe==="noel")Xn<.05&&(D.joie=1.3);else if(oe==="an")Xn<.05&&(D.joie=1.3,ei(Ve(0,3.1,.4),44,["#ffc533","#fff","#ff5a4d","#7fa4ff"],.85),Wr||st.forEach((ke,Ot)=>ke.userData.bond=-Ot*.13));else if(oe==="bouffon"){if(Xn<.8){let ke=Xn/.8;G.rotation.y+=2*Ye*(ke<.5?2*ke*ke:1-2*(1-ke)*(1-ke)),pn+=fe(ke*Ye)*.55}}else if(Xn<2.4){let ke=Xn/2.4,Ot=Math.abs(fe(ke*Ye*3));Hn.set(-1.2-.1*Ot,2.3+.35*Ot,.35),Wn.set(1.2+.1*Ot,2.3+.35*Ot,.35),bn=fe(ke*Ye*3)*.12,Vn+=.04*Ot,Xn<.05&&!D.eclat_&&(D.eclat_=1,ei(Ve(G.position.x,2.8,.5),30,["#ffc533","#fff"],.6))}else D.eclat_=0;let re=0;if(D.pic){let ke=oe==="dodo"||Se||Je?-1:e.scenes.length>1?tn%(e.scenes.length%3?3:4)===1?Xe-1.2:-1:Xe<xf?-1:(Xe-xf)%J_;if(D.pic.userData.maj(ke),ke>=0&&ke<1.15){re=1;let Ot=Math.sin(Tt(ke/1.15)*Ye);bn+=fe(ke*62)*.035*Ot,Vn+=.02*Ot}}if(je>=0&&oe!=="dodo"){if(je>.28&&je<.7){let ke=Tt((je-.28)/.3);Cn-=.36*ke,bn+=.22*ke,Wn.set(1.5,2.75,-.35),Vn-=.06*ke}else if(je>=.7&&je<1.2){let ke=1-Tt((je-.7)/.5);Cn+=.55*ke,bn-=.3*ke,Wn.set(.15,2,1.15),Vn+=.08*ke}}if(D.joie){let ke=Math.abs(fe((1.3-D.joie)*Ye/.65));pn+=ke*.45*Math.min(1,D.joie*3),Vn+=(ke-.5)*.07,Hn.set(-1.2,3+ke*.15,.45),Wn.set(1.2,3+ke*.15,.45)}if(Be.rotation.z+=(bn-Be.rotation.z)*Math.min(1,Re*2.2),Be.rotation.x+=(Cn-Be.rotation.x)*Math.min(1,Re*3),Be.scale.set(1,Vn,1),Be.position.y=0,G.position.y+=pn,D.chapeau){let ke=(Be.rotation.z+G.rotation.z-(D.pz||0))/Math.max(K,.004);D.pz=Be.rotation.z+G.rotation.z;let Ot=(G.position.y-(D.py||0))/Math.max(K,.004);D.py=G.position.y;let cn=Math.min(K,.033);D.sv=(D.sv||0)+(-(D.sp||0)*130-(D.sv||0)*8-Tt(ke,-6,6)*9)*cn,D.sp=Tt((D.sp||0)+D.sv*cn,-.45,.45),D.sw=(D.sw||0)+(-(D.se||0)*160-(D.sw||0)*9-Tt(Ot,-9,9)*3.2)*cn,D.se=Tt((D.se||0)+D.sw*cn,-.22,.28),D.chapeau.rotation.z=(oe==="bouffon"?0:-.1)+D.sp,D.chapeau.scale.y=1+D.se}D.bout&&(D.bout.rotation.z=fe(H*2.2)*.09-Be.rotation.z*.8),D.pieds.forEach((ke,Ot)=>{let cn=Ot?1:-1;ke.rotation.x=D.joie?.35:oe==="bouffon"?Math.max(0,cn*fe(H*3.4))*.35:oe==="noel"&&Ot?Math.max(0,fe(H*5.2))*.22:0}),D.gt-=K,D.gt<0&&(D.gt=1.2+Math.random()*2,D.gi=Math.random()<.55?[0,0]:[(Math.random()-.5)*1.5,Math.random()-.4]);let Qe=Sn?Sn*1.2:D.gi[0],Vt=Sn?Qi:D.gi[1];oe==="bouffon"&&!Sn&&(Qe=fe(H*2.3)*.7,Vt=.7),Je&&(Qe=Tt((Je.x-G.position.x)/1.6,-1),Vt=Tt((Je.y-2.1)/1.4,-1)),D.g[0]+=(Qe-D.g[0])*Re*1.6,D.g[1]+=(Vt-D.g[1])*Re*1.6,D.bl-=K,D.bl<-.16&&(D.bl=1.6+Math.random()*3);let Ui=_t?0:1;!_t&&D.bl<0&&(Ui=Math.abs(D.bl+.08)/.08),D.ouv+=(Ui-D.ouv)*(D.bl<0?1:Math.min(1,Re*3));let Mi=oe==="champion"&&!D.joie&&!Qt?-1.02:-1.38,ui=D.joie>0;D.yeux.forEach(ke=>{ke.pu.position.set(Tt(D.g[0],-1)*.062,Tt(D.g[1],-1)*.07,0),ke.li.rotation.x=en(Ye/2,Mi,D.ouv),ke.li.parent.scale.z=en(.34,.47,Tt(D.ouv*3)),ke.pu.visible=D.ouv>.2;let Ot=D.ouv<.12;ke.c.visible=Ot,ke.e.userData.scl.visible=ke.li.visible=!Ot;let cn=Qt||D.reveil||re?.1:ui?.06:oe==="champion"?-.01:fe(H*.9)*.012;ke.so.position.y+=(2.63+cn-(_t?.05:0)-ke.so.position.y)*Math.min(1,Re*2.5),ke.so.rotation.z=oe==="champion"&&!ui&&!Qt?ke.x*.2:-ke.x*(Qt||D.reveil?.16:.07)});let Si=_t||Qt||D.reveil>0||re>0;if(D.ob.visible=Si,D.bouche.visible=!Si,D.ob.scale.setScalar(_t?.62+fe(H*2.1)*.16:1),D.bouche.scale.set(1+(ui?.08:0),(ui?1.15:1)+fe(H*3.1)*.035,1),D.bulle){let ke=H*.334%1,Ot=_t&&ke<.9;D.bulle.visible=Ot;let cn=.25+ke*1.35;D.bulle.scale.setScalar(cn),D.bulle.position.set(.13+cn*.16,1.74+cn*.05,.3+cn*.12)}D.doudou&&(D.doudou.visible=!D.reveil),D.cierge&&D.cierge.userData.maj(K),D.jongle&&D.jongle.forEach((ke,Ot)=>{let cn=(H*.62+Ot/3)%1*2,Us=cn<1,er=Us?cn:cn-1,vc=Us?-1:1;ke.visible=!D.joie,ke.position.set(vc*en(.95,-.95,er),1.62+4*er*(1-er)*(Us?2.55:2.25),.85+fe(er*Ye)*(Us?.35:.1)),ke.rotation.x=H*5}),Be.updateMatrix(),D.mains.forEach((ke,Ot)=>{let cn=Ot?1:-1;D.m[Ot].lerp(ze[Ot],oe==="bouffon"&&!D.joie?1:Math.min(1,Re*2)),ke.position.copy(D.m[Ot]),We.set(cn*.87,1.62,0).applyMatrix4(Be.matrix);let Us=Math.max(.05,1.5-We.distanceTo(ke.position));Ae.copy(We).add(ke.position).multiplyScalar(.5),Ae.x+=cn*(.12+Us*(oe==="dodo"&&_t?.1:.34)),Ae.y-=.1+Us*.42,Ae.z+=.12;let er=ke.position.x-Ae.x,vc=ke.position.y-Ae.y;ke.rotation.z=oe==="champion"&&!Ot&&!D.joie?.12:Math.atan2(vc,er)-Ye/2,oe==="dodo"&&_t&&(ke.rotation.z=cn*.62),Ae.sub(We).add(We);let iu=ke.rotation.z+Ye/2;D.arms[Ot].userData.maj(We,Ae,Ve(ke.position.x-Math.cos(iu)*.24,ke.position.y-Math.sin(iu)*.24,ke.position.z))}),Sn&&(G.rotation.y+=Sn*.3),Je&&(G.rotation.y+=Tt((Je.x-G.position.x)/6,-.25,.25))}function wt(G,H,K){let D=ie.userData,oe=h?.92:1;if(!ie.visible)return;let Be=0;if(D.pts.forEach((Re,fe)=>{if(D.boum)Re.v.y-=15*H,Re.p.addScaledVector(Re.v,H),Re.p.y<.185&&Re.v.y<0&&Math.abs(Re.p.x+ie.position.x)<g&&Re.p.z>_&&Re.p.z<p&&(Re.p.y=.185,Re.v.y*=-.72,Re.v.x*=.92,Re.v.z*=.92);else{let je=Tt((G-Re.d)/.6),_t=Re.a+K*.22,Qt=Math.hypot(Re.c.x,Re.c.z);Re.p.set(Math.cos(_t)*Qt,Re.c.y+(1-F_(je))*7,Math.sin(_t)*Qt)}zt.position.copy(Re.p),zt.scale.setScalar(!D.boum&&G<Re.d?0:Re.k>=0?1.06+.1*Math.sin(K*3+fe):1),zt.rotation.set(0,0,0),zt.updateMatrix(),D.m.setMatrixAt(fe,zt.matrix)}),D.m.frustumCulled=!1,D.m.instanceMatrix.needsUpdate=!0,ie.position.x=D.x,ie.scale.setScalar(oe),D.boum)D.e.position.y+=H*6,D.e.rotation.z+=H*14,D.e.scale.multiplyScalar(.93);else{let Re=Tt((G-.95)/.5);D.e.position.set(0,.2+D.H+.5+(1-Yi(Re))*4,-.06),D.e.scale.setScalar(Re?Math.max(.01,eu(Re))*1.05:.001),D.e.rotation.set(0,Math.sin(K*1.3)*.6,0)}}function Ke(G,H,K=0){o=G,l=H,c=K,h=G<700,t.setPixelRatio(Math.min(devicePixelRatio||1,h?1.8:1.3)*a),t.setSize(G,H+K,!1),r.aspect=G/H,f=h?17.9:G<1e3?11.2:9.25,h?r.setViewOffset(G,H,0,H*.3-K,G,H+K):r.setViewOffset(G,H,-G*(G<1e3?.215:.235),H*.075-K,G,H+K),r.updateProjectionMatrix(),te.taille(G,H,t.getPixelRatio(),h,K),Pt=3,le()}let Xe=9,Yt=0,Pt=3,Ut=G=>G.userData.arrive<-.1,ln=0;function qe(G,H){G=Math.min(G,.05);let K=Se&&(Se.smash?Se.t>.7&&Se.t<.76:Se.hit&&Se.t<.86)?.2:1;js+=(K-js)*Math.min(1,G*(K<1?40:7));let D=G*js;Mn+=D,Wr||(Xe+=D,ln+=D),Sn+=(Ds.x-Sn)*Math.min(1,G*5),Qi+=(Ds.y-Qi)*Math.min(1,G*5);let oe=null,Be=0;if(Se){Se.t+=D;let re=Be=Se.t;if(oe=Z(re,Se.sens),Se.smash&&re>=.7){Se.co||(Se.co=1,vi=.6,z=0,mt.position.copy(ci),ei(ci,34,$s,.8));let Qe=Tt((re-.7)/.36);r.getWorldDirection(zt.position),oe=ci.clone().lerp(zt.position.multiplyScalar(1.05).add(r.position),Math.pow(Qe,1.7))}!Se.sol&&re>.42&&(Se.sol=1,Xt=0,vt.position.set(oe.x,.02,oe.z)),!Se.hit&&re>=.7+Se.dt&&(Se.hit=!0,xc()),!Se.pose&&re>=(Se.smash,1.12)&&(Se.pose=!0,ge=Se.vers,Xe=0,tn++,V[ge].forEach(Qe=>Qe.userData.touche_=0),ie.userData.boum&&ge===1&&(ie.userData.boum=!1),ge===1&&(ie.userData.boum=!1),yn(ge)),re>2.5+Se.dt&&(V[Se.de].forEach(Qe=>{Qe.visible=!1,Jn.delete(Qe)}),Se.de===1&&(ie.userData.boum=!1),Se=null,e.fini&&e.fini(ge))}if(gn&&(gn.t+=D,Be=gn.t,oe=Z(gn.t,1),!gn.hit&&gn.t>=.7&&(gn.hit=!0,z=0,mt.position.copy(ci),vi=.45,V[ge].forEach(re=>{let Qe=re.userData;Qe.corps&&(Qe.k==="dodo"?Qe.reveil=2.4:Qe.attente=.32)}),e.rally&&e.rally(),ei(ci,40,$s,.7),ge===1&&ie.userData.pts.forEach(()=>{})),gn.t>1.7&&(gn=null)),Je=oe&&Be<1.05?oe:null,Se&&Se.smash&&Se.hit&&(oe=null),rt.visible=!!oe,oe){rt.position.copy(oe);let re=Be,Qe=re>.4&&re<.5?.7:1;rt.scale.set(1/Math.sqrt(Qe),Qe,1/Math.sqrt(Qe)),Se&&Se.smash&&re>.7&&rt.scale.setScalar(1+3.2*Math.pow(Tt((re-.7)/.36),3)),pt.unshift(oe.clone())}else pt.length&&pt.pop();pt.length=Math.min(pt.length,16);for(let re=0;re<16;re++){let Qe=pt[re];zt.position.copy(Qe||Ve(0,-90,0)),zt.scale.setScalar(Qe?1-re/16:.001),zt.rotation.set(0,0,0),zt.updateMatrix(),$e.setMatrixAt(re,zt.matrix)}($e.visible=pt.length>0)&&($e.instanceMatrix.needsUpdate=!0),(!Se||Se.pose)&&Ka(ge,Xe),Se&&!Se.hit&&Ka(Se.de,9),wt(ge===1&&(!Se||Se.pose||!Se.hit)?Se&&!Se.pose?9:Xe:9,D,ln),Jn.forEach((re,Qe)=>{re.v.y-=9*D,Qe.position.addScaledVector(re.v,D),Qe.rotation.x+=re.w.x*D,Qe.rotation.y+=re.w.y*D,Qe.rotation.z+=re.w.z*D}),V.flat().forEach(re=>{re.visible&&!Jn.has(re)&&ct(re,Mn,D||.001)}),Te.visible&&!Jn.has(Te)&&(Te.position.y+=Math.sin(Mn*2)*.03),Ue.forEach((re,Qe)=>{let Vt=(Mn*.34+Qe/3)%1,Ui=ge===0&&!Jn.has(B)&&!B.userData.reveil&&Xe>1.1;re.visible=Ui,re.position.set(1.05+Vt*.75+Math.sin(Vt*6+Qe)*.12,2.7+Vt*1.35,.5),re.scale.setScalar(.2+Vt*.38),re.material.opacity=Math.sin(Vt*Ye)*.95}),Le.visible&&Le.userData.maj&&(ge===5&&Xe<.55&&(Le.userData.ag=0),Le.userData.maj(D)),Wr||xe(D),O(4)&&st.forEach((re,Qe)=>re.visible&&re.userData.ampoules(Mn,ge===4&&Xe<9?Tt((Xe-.75-Qe*.2)/.7):1)),ge===4&&st.forEach(re=>{let Qe=re.userData;Qe.bond===void 0||Jn.has(re)||(Qe.bond+=D*1.5,Qe.bond>=1?Qe.bond=void 0:Qe.bond>0&&(re.position.y+=Math.sin(Qe.bond*Ye)*.55))}),V[ge].forEach(re=>{let Qe=re.userData;if(Qe.saut&&!Jn.has(re)){Qe.saut=Math.max(0,Qe.saut-D*1.25);let Vt=1-Qe.saut;re!==ie&&(re.position.y+=Math.sin(Vt*Ye)*1.1),Qe.tape==="pancarte"&&(re.position.z+=.62*Tt(Vt*7)*Tt((1-Vt)*5)),re.rotation.y+=Yi(Vt)*Ye*2*(re===Te?2:1)}if(Qe.tape==="pancarte"&&!Jn.has(re)){let Vt=Xe>4.4?(Xe-4.4)%5.2:9,Ui=ge===1||ge===2||ge===4;Qe.maj(Xe-Qe.dec.r,Vt,Ui?[2.8]:[.15,2.9]),Ui&&Vt<2&&(re.position.y+=[.66,1.3].reduce((Mi,ui,Si)=>Mi+Math.sin(Tt((Vt-ui)/.3)*Ye)*(Si?.05:.09),0))}Qe.dec&&Qe.dec.fl&&re.children.forEach((Vt,Ui)=>{if(!Vt.userData.gonfle)return;let Mi=Vt.userData;Mi.eclate>0&&(Mi.eclate-=D);let ui=Mi.eclate>.6?0:Mi.eclate>0?eu(1-Mi.eclate/.6):1,Si=Math.max(.001,ui);Vt.scale.set(Si,1.18*Si,Si)})});let Re=us[Se&&Se.hit?Se.vers:ge],fe=Math.min(1,D*4.5);d.color.lerp(Li.t.set(Re.table),fe),N.color.lerp(Li.r.set(Re.rim),fe),P.color.copy(N.color),I.color.lerp(Li.r.set(Re.key),fe),Li.b+=(Re.beam-Li.b)*fe,Q.forEach((re,Qe)=>{re.visible=Li.b>.004,re.material.uniforms.o.value=Li.b*(Qe<2?1:.7),re.material.uniforms.c.value.copy(Qe%2?N.color:I.color),re.rotation.z=(Qe%2?-1:1)*(.2+Math.sin(Mn*.9+Qe*1.7)*.26),re.rotation.x=-.12+Math.cos(Mn*.7+Qe)*.12});let je=ge===4?.75:V[ge].some(re=>re.userData.joie>0)?1:Xe<2.4?.8:0;Yt+=(je-Yt)*Math.min(1,D*4),se.maj(Se&&Se.hit&&!Se.pose&&!Se.smash?-1:ge,Se&&Se.smash&&Se.hit&&!Se.pose?-1:Xe,Se&&Se.hit&&!Se.smash?{n:Se.de,q:Se.t-.7}:{n:-1,q:9},Mn,D,Yt),yt.forEach(({o:re,m:Qe})=>{let Vt=re.visible&&!Jn.has(re)&&!(re===ie&&ie.userData.boum);if(Qe.visible=Vt,!Vt)return;let Ui=re===_e?.455:.012,Mi=Math.max(0,re.position.y-(re===_e?.45:re===Te?.29:0)),ui=1/(1+Mi*1.6),Si=re===Le?2.7:re===ie?3.6:re===Te?1.9:re===J?1.25:1.95;Qe.position.set(re.position.x,Ui,re.position.z+.06),Qe.scale.set(Si*(.7+.3*ui),Si*.62*(.7+.3*ui),1),Qe.material.opacity=.5*ui*(re===_e&&Ut(re)?0:1)}),z+=G,Xt+=G,mt.visible=z<.7,vt.visible=Xt<.5,mt.scale.setScalar(.3+Yi(Tt(z/.7))*6),mt.material.opacity=(1-Tt(z/.7))*.5,mt.quaternion.copy(r.quaternion),vt.scale.setScalar(.15+Yi(Tt(Xt/.5))*1.1),vt.material.opacity=(1-Tt(Xt/.5))*.8;let _t=!1;qt.forEach((re,Qe)=>{re.l<=0&&re.z||(_t=!0,re.z=re.l<=0,re.l>0&&(re.l-=D,re.v.y-=6.5*D,re.v.multiplyScalar(1-1.1*D),re.p.addScaledVector(re.v,D),re.r.addScaledVector(re.w,D),re.p.y<.03&&Math.abs(re.p.x)<g&&re.p.z<p&&(re.p.y=.03,re.v.set(0,0,0),re.w.set(0,0,0),re.r.x=-Ye/2,re.r.y=0)),zt.position.copy(re.p),zt.rotation.set(re.r.x,re.r.y,re.r.z),zt.scale.setScalar(re.l>0?Math.min(1.25,re.l*2.5):0),zt.updateMatrix(),ye.setMatrixAt(Qe,zt.matrix))}),(ye.visible=_t)&&(ye.instanceMatrix.needsUpdate=!0);let Qt=Ie==="neige",pn=Ie==="or";w.forEach((re,Qe)=>{re.p.y+=(pn?.28:-(Qt?.62:1.15))*re.v*D,re.p.x+=Math.sin(Mn*.8+re.a)*.18*D,re.p.y<-1.2&&(re.p.y=8.5),re.p.y>8.6&&(re.p.y=-1),zt.position.copy(re.p),Pe.copy(re.p).project(r);let Vt=(1-Pe.y)/2*(l+c)<c+4;Qt||pn?(zt.quaternion.copy(r.quaternion),zt.scale.setScalar((Qt?.075:.05)*re.s*(pn?.5+.7*Math.abs(Math.sin(Mn*2+re.b)):1))):(zt.rotation.set(Mn*2.2*re.v+re.a,Mn*1.6+re.b,re.a),zt.scale.set(.15*re.s,.09*re.s,1)),Vt&&zt.scale.setScalar(0),zt.updateMatrix(),R.setMatrixAt(Qe,zt.matrix)}),R.instanceMatrix.needsUpdate=!0,vi*=Math.pow(.02,G*1.6);let bn=vi*.13,Cn=Se?Math.sin(Tt(Se.t/1.6)*Ye)*.9:0,Vn=h?1.95:1.86,Hn=1-Yi(Tt(Xe/1.9)),Wn=[-1,1,-1,1,1,1][ge],Xn=Se&&!Se.pose?0:Hn;r.position.set(Sn*1.15+Wn*Xn*3.1+Math.sin(ln*.28)*.35+(Math.random()-.5)*bn,Vn+1.05+Qi*.45+Xn*(ge===3?-1.1:.9)+Math.sin(ln*.21)*.12+(Math.random()-.5)*bn,f-Cn-Xn*1.3-Math.min(Xe,9)*.045),r.position.y+=Ze*1.9,r.lookAt(0,Vn-Ze*.7,0),r.rotateZ(Wn*Xn*.09);let nu=Se&&!Se.pose?0:Yi(Tt((Xe-1.25)/1.5));Ce+=((ge===5?.7:ge===3?1.15:ge===2?.95:1.2)*nu-Ce)*Math.min(1,G*6),H||te.rendre(Ce,ge===2?.35:.95,!!Se&&Se.smash&&Se.t>.62&&Se.t<1.5,Pt-- >0)}yn(0);function En(G,H){let K=!1;return V[ge].forEach(D=>{if(K||D.userData.corps||!D.visible||Jn.has(D))return;let oe=D.userData;if(oe.dec&&oe.dec.fl){D.children.forEach(_t=>{if(K||!_t.userData.gonfle||_t.scale.x<.5)return;let Qt=Ns(_t.getWorldPosition(Ve(0,0,0)));Math.hypot(Qt.x-G,Qt.y-H)<l*.085&&(K=!0,_t.userData.eclate=2.6,ei(_t.getWorldPosition(Ve(0,0,0)),46,["#"+_t.material.color.getHexString(),"#ffffff"],.8))});return}let Be=oe.tape==="cadeau",Re=oe.tape==="chiffre"||oe.tape==="marqueur",fe=D===Te?Ve(0,1.1,0):Be?Ve(0,.3,0):Re?Ve(0,.85,0):oe.tape==="pancarte"?Ve(0,.25,0):D===ie?Ve(0,1.5,0):null;if(!fe)return;let je=Ns(fe.add(D.position));Math.hypot(je.x-G,je.y-H)<l*(D===ie?.2:D===Te?.16:Re?.14:.075)&&(K=!0,oe.tape==="marqueur"?oe.ag=0:oe.saut=1,ei(D.position.clone().add(Ve(0,D===ie?3.2:Be?.6:1.7,.3)),Be?40:60,D===Te||Re?["#ffc533","#fff","#ff8a00"]:$s,.85))}),K}let Rt=G=>{V.flat().forEach(H=>H.visible=!1),ge=G,Xe=9,yn(G),d.color.set(us[G].table),N.color.set(us[G].rim)};function Di(G){Rt(G),ee(G),Mn=ln=20,Xe=8.6,Sn=Qi=0,V[G].forEach(H=>{let K=H.userData;K.corps&&(K.gt=K.bl=99,K.g=[0,0],K.gi=[0,0])});for(let H=0;H<40;H++)qe(1/60,!0);Le.userData.maj&&(Le.userData.ag=G===5&&!e.marque?9:0),Pt=3}let Zt=5,yi=.7;function Ni(G){return G=(G%(2*Zt)+2*Zt)%(2*Zt),G>Zt&&(G=2*Zt-G),G<yi?G*G/(2*yi):G>Zt-yi?Zt-yi-(Zt-G)*(Zt-G)/(2*yi):G-yi/2}function Ji(G,H){Di(G),Xe=12.1,Wr=!0;let K=Ni(H);for(;K>1e-6;){let D=Math.min(.03333333333333333,K);qe(D,!0),K-=D}Wr=!1,Pt=3,V[G].forEach(D=>{let oe=D.userData;oe.corps&&(oe.gt=.6,oe.bl=1.4)})}function Et(){let G=V[ge].find(oe=>oe.userData.corps),H=new gi().setFromObject(G),K=[1e9,1e9,-1e9,-1e9],D=new U;for(let oe=0;oe<8;oe++){D.set(oe&1?H.max.x:H.min.x,oe&2?H.max.y:H.min.y,oe&4?H.max.z:H.min.z);let Be=Ns(D);K[0]=Math.min(K[0],Be.x),K[1]=Math.min(K[1],Be.y),K[2]=Math.max(K[2],Be.x),K[3]=Math.max(K[3],Be.y)}return K}async function fn(){n.environment=await s;let G=[],H=[],K=[];n.children.forEach(Re=>{if(Re.isLight||Re===te.mir)return;let fe=0;Re.traverse(je=>{(je.isMesh||je.isSprite)&&(fe|=je.layers.mask)}),(fe&2?H:G).push(Re)});let D=async(Re,fe,je)=>{for(let _t of Re)r.layers.set(je),t.setRenderTarget(fe),K.push(t.compileAsync(_t,r,n)),t.setRenderTarget(null),await Xr()};await D(H,te.A,1),await D(G,null,0),te.mir.visible&&await D(G,te.mir.getRenderTarget(),0),r.layers.set(0),await Promise.race([Promise.all(K),new Promise(Re=>setTimeout(Re,6e3))]);let oe=new Set;n.traverse(Re=>{[].concat(Re.material||[]).forEach(fe=>{for(let je in fe){let _t=fe[je];_t&&_t.isTexture&&!_t.isRenderTargetTexture&&_t.image&&oe.add(_t)}})}),K.length=0,await Promise.race([te.prets(),new Promise(Re=>setTimeout(Re,3e3))]);let Be=0;for(let Re of oe)t.initTexture(Re),++Be%2===0&&await Xr()}let Jt=t.getContext(),Ft=Jt.getExtension("EXT_disjoint_timer_query_webgl2"),nn=()=>{let G=performance.now();return Jt.readPixels(0,0,1,1,Jt.RGBA,Jt.UNSIGNED_BYTE,new Uint8Array(4)),performance.now()-G};function hi(G=1/60){if(!Ft){let oe=Math.min(nn(),nn()),Be=performance.now();return qe(G),nn(),Promise.resolve(Math.max(0,performance.now()-Be-oe))}let H=Jt.createQuery(),K=performance.now();Jt.beginQuery(Ft.TIME_ELAPSED_EXT,H),qe(G),Jt.endQuery(Ft.TIME_ELAPSED_EXT);let D=performance.now()-K;return new Promise(oe=>{let Be=0,Re=()=>{if(Jt.isContextLost()||++Be>50)return oe(99);if(!Jt.getQueryParameter(H,Jt.QUERY_RESULT_AVAILABLE))return setTimeout(Re,8);let fe=Jt.getQueryParameter(H,Jt.QUERY_RESULT)/1e6;Jt.deleteQuery(H),oe(Math.max(fe,D))};setTimeout(Re,8)})}let Zr=0;function bf(){return Zr>=5?!1:(Zr++===2&&!h?te.reflet=!1:a*=.86,Ke(o,l,c),!0)}return{info:()=>({...t.info.render,programmes:t.info.programs.length}),coins:G=>{te.coins=G,te.forme()},image:G=>{let H=te.gomme,K=te.x0;return te.gomme=!1,te.x0=0,qe(.001),te.gomme=H,te.x0=K,i.toDataURL("image/webp",G)},toucher:En,qualite:bf,affiche:Di,attente:Ji,boite:Et,chauffer:fn,chrono:hi,async amorce(){await te.amorce(Xr);let G=ge,H=[...new Set(q.map(K=>K))];if(H.length>1){for(let K of H){yn(K),R.visible=!0;let D=n.children.filter(oe=>!oe.isLight&&oe!==R&&oe.visible);D.forEach(oe=>oe.visible=!1),r.layers.set(0),t.render(n,r),te.mir.visible&&(t.setRenderTarget(te.mir.getRenderTarget()),t.render(n,r),t.setRenderTarget(null)),D.forEach(oe=>oe.visible=!0)}yn(G),r.layers.enable(3)}},defile:G=>Ze=G,pas:qe,taille:Ke,aller:A,servir:k,pointe:(G,H)=>{Ds.x=G,Ds.y=H},occupe:()=>!!Se,heros:()=>Ns(Ve(ge===5?nt.position.x:ge===3?_e.position.x:ge===1?J.position.x:0,ge===1?1.3:ge===3?2.2:1.9,0)),debut:G=>{V.flat().forEach(H=>{H.visible=!1,H.userData.touche_=0}),ge=G,Xe=-.15,yn(G),d.color.set(us[G].table),N.color.set(us[G].rim),ee(G)},fixer:Rt,cur:()=>ge}}window.TTR3D=function(i,e,t={}){let n=l=>i.querySelector(l),s=n("canvas"),r=getComputedStyle(n(".c3-t")),a=[r.fontWeight,r.fontFamily],o=async()=>{let l,c=0,h=0,f=!0,d=!1,u=null,g=0,_=0,p=0,m=O=>new Promise(X=>setTimeout(X,O)),v=t.rot||e.length,S=7,y=[...n(".c3-fo").children],T="cubic-bezier(.16,1,.3,1)",M=(O,X,j,ie)=>{let Te=e.indexOf(O),B=y[c],J=y[Te];if(c=Te,h=0,t.texte(Te),ie)return;let he=Math.hypot(Math.max(X.x,i.clientWidth-X.x),Math.max(X.y,i.clientHeight-X.y))+20;j?n(".c3-ecl").animate([{opacity:1,clipPath:`circle(${he}px at ${X.x}px ${X.y}px)`},{opacity:1,clipPath:`circle(0px at ${X.x}px ${X.y}px)`}],{duration:620,easing:"cubic-bezier(.5,0,.2,1)"}):(B.style.visibility="visible",J.animate([{clipPath:`circle(0px at ${X.x}px ${X.y}px)`},{clipPath:`circle(${he}px at ${X.x}px ${X.y}px)`}],{duration:900,easing:T}).onfinish=()=>{y[c]!==B&&(B.style.visibility="hidden")}),[...n(".c3-tx").children].forEach((_e,ue)=>_e.animate([{opacity:0,transform:"translateY(26px)"},{opacity:1,transform:"none"}],{duration:700,delay:120+ue*80,easing:T,fill:"backwards"}))};try{l=await Sf(s,{scenes:e,police:a,impact:M,marque:t.marque,fini(){}})}catch{i.classList.add("sans");return}let x=(O,X=1)=>{if(O=(O+e.length)%e.length,!(O===c||l.occupe())){if(d){l.fixer(e[O]),M(e[O],null,0,!0);for(let j=0;j<40;j++)l.pas(.03,j<39);return}l.aller(e[O],X)}},b=()=>{let O=i.clientWidth,X=i.clientHeight,j=s.offsetHeight-X,ie=getComputedStyle(i),Te=ue=>parseFloat(ie["border"+ue+"Radius"])||0,B=Te("TopLeft"),J=Te("TopRight"),he=Te("BottomRight"),_e=Te("BottomLeft");l.coins([B,J,he,_e]),l.taille(O,X,j)};b();try{if(await l.chauffer(),await m(30),l.affiche(e[0]),await m(30),await l.amorce(),l.pas(1/60),await m(30),l.pas(1/60),!t.test){for(let X=0;X<4;X++){p=99;for(let j=0;j<3&&p>=9;j++)p=Math.min(p,await l.chrono()),await m(12);if(p<9||p===99)break;l.qualite()}l.affiche(e[0])}let O=t.test?null:i.c3an;if(O&&O.currentTime!==null){let X=O.currentTime;l.attente(e[0],X/1e3);let j=(O.currentTime-X)/1e3+.05;for(;j>0;)l.pas(Math.min(j,.033),!0),j-=.033}l.pas(1/60)}catch{i.classList.add("sans");return}addEventListener("resize",b),i.classList.add("pret"),new IntersectionObserver(O=>f=O[0].isIntersecting).observe(i),i.addEventListener("c3aller",O=>x(O.detail,O.detail>c?1:-1));let C=n(".c3-pz");C.hidden=!1,C.onclick=()=>{d=!d,i.classList.toggle("arret",d),C.setAttribute("aria-label",d?"Relancer l’animation":"Mettre l’animation en pause")};let E=O=>{let X=i.getBoundingClientRect();return{x:O.clientX-X.left,y:O.clientY-X.top,w:X.width,h:X.height}};if(i.addEventListener("pointermove",O=>{let X=E(O);l.pointe(X.x/X.w*2-1,1-X.y/X.h*2)}),i.addEventListener("pointerleave",()=>l.pointe(0,0)),i.addEventListener("pointerdown",O=>{O.target.closest("a,button")||(u=O.clientX,g=O.clientY)}),addEventListener("pointerup",O=>{if(u===null)return;let X=O.clientX-u,j=Math.hypot(X,O.clientY-g);if(u=null,v>1&&Math.abs(X)>40){x((c+(X<0?1:-1)+v)%v,X<0?1:-1);return}if(j>9||d)return;let ie=E(O),Te=l.heros();Math.hypot(ie.x-Te.x,ie.y-Te.y)<Math.min(ie.w,ie.h)*.3?l.servir():l.toucher(ie.x,ie.y)}),addEventListener("pointercancel",()=>u=null),addEventListener("scroll",()=>{let O=i.getBoundingClientRect();l.defile(Math.min(1,Math.max(0,-O.top/O.height)))},{passive:!0}),t.test){window.__z={E:l,aller:x,pas:(O,X=1/60)=>{for(let j=0;j<O;j++)l.pas(X,j<O-1)}};return}setTimeout(()=>{!d&&f&&!l.occupe()&&l.servir()},1300);let I=1/60,N=1/60,P=0,F=0,W=0,Q=0,V=0,q=99;(function O(X){if(!i.isConnected)return;requestAnimationFrame(O);let j=_?(X-_)/1e3:1/60;if(j<.0095&&_)return;if(_=X,!f||document.hidden||d){P=F=0;return}Q+=j,Q>1.5&&j<.12&&!V&&(P++,j>N*1.45&&F++,P===45&&(W=F>=4?W+1:Math.max(0,W-.5),P=F=0,W>=2&&(W=0,V=6,q=99))),I=Math.abs(j-I)<I*.3?I+(j-I)*.18:j,v>1&&!i.querySelector(":focus-visible")&&j<.2&&(h+=j)>S&&(h=0,x((c+1)%v));let ie=Math.min(Math.max(I,0),.05);V>1?(V--,l.chrono(ie).then(Te=>{q=Math.min(q,Te),V===1&&(V=0,q>=10&&q<99?(Q=.9,l.qualite()):Q=-30)})):l.pas(ie)})(0)};Promise.race([document.fonts.load(a[0]+" 40px "+a[1],"TT ROSENAU 1"),new Promise(l=>setTimeout(l,900))]).then(o,o)};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
