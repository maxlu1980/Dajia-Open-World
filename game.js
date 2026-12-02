/* Dajia Open World - (c) 2026 Max Lu. Third-party: three.js (MIT), astronomy-engine (MIT). Map data (c) OpenStreetMap contributors (ODbL). Star catalogue: XHIP. */
var E1=0,lc=1,T1=2;var Kr=1,$o=2,$s=3,zi=0,$e=1,xn=2,We=0,Zs=1,mi=2,cc=3,hc=4,Zo=5;var An=100,A1=101,R1=102,C1=103,P1=104,os=200,I1=201,D1=202,L1=203,uc=204,dc=205,Qr=206,N1=207,jr=208,U1=209,O1=210,F1=211,B1=212,z1=213,k1=214,go=0,xo=1,_o=2,Ls=3,vo=4,yo=5,Mo=6,So=7,fc=0,G1=1,V1=2,Jn=0,ta=1,ea=2,na=3,ls=4,ia=5,sa=6,ra=7;var pc=300,cs=301,Js=302,Jo=303,Ko=304,wn=1e3,qn=1001,bo=1002,Oe=1003,H1=1004;var aa=1005;var on=1006,Qo=1007;var zn=1008;var en=1009,mc=1010,gc=1011,Ks=1012,jo=1013,kn=1014,Rn=1015,Ne=1016,t0=1017,e0=1018,gi=1020,xc=35902,_c=35899,vc=1021,yc=1022,_n=1023,hi=1026,Gn=1027,n0=1028,i0=1029,ki=1030,s0=1031;var r0=1033,oa=33776,la=33777,ca=33778,ha=33779,a0=35840,o0=35841,l0=35842,c0=35843,h0=36196,u0=37492,d0=37496,f0=37488,p0=37489,ua=37490,m0=37491,g0=37808,x0=37809,_0=37810,v0=37811,y0=37812,M0=37813,S0=37814,b0=37815,w0=37816,E0=37817,T0=37818,A0=37819,R0=37820,C0=37821,P0=36492,I0=36494,D0=36495,L0=36283,N0=36284,da=36285,U0=36286;var Sr=2300,wo=2301,po=2302,Zl=2303,Jl=2400,Kl=2401,Ql=2402;var W1=3200;var fa=0,X1=1,xi="",an="srgb",br="srgb-linear",wr="linear",fe="srgb";var mo=7680;var q1=519,Y1=512,$1=513,Z1=514,Mc=515,J1=516,K1=517,Sc=518,bc=519,Q1=35044;var wc="300 es",bn=2e3,Ns=2001;function qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function j1(){let i=Er("canvas");return i.style.display="block",i}var Xh={},Us=null;function Ec(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function tu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=tu(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=tu(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function es(...i){let t=i.join(" ");t in Xh||(Xh[t]=!0,qt(...i))}function eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nu={[go]:go,[_o]:Mo,[vo]:vo,[Ls]:yo,[xo]:xo,[Mo]:_o,[So]:So,[yo]:Ls},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Tr=180/Math.PI;function pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function Al(i,t,e){return(1-e)*i+e*t}function iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(i,t){if(t.constructor===Float32Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jd(i,t){if(t.constructor===Float32Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ic=class Ic{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ic.prototype.isVector2=!0;var It=Ic,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dc=class Dc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dc.prototype.isVector3=!0;var F=Dc,Rl=new F,qh=new En,Lc=class Lc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*m+o*M+l*w,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*E,r[4]=c*m+h*M+u*w,r[7]=c*g+h*y+u*x,r[2]=d*_+f*v+p*E,r[5]=d*m+f*M+p*w,r[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;var Yt=Lc,Cl=new Yt,Yh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Yh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var ae=Kd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Er("canvas")),_s.width=t.width,_s.height=t.height;let s=_s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qd=0,Os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var jd=0,Il=new F,ln=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=on,a=zn,o=_n,l=en,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=pa(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=pc;ln.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,E=(g+1)/2,w=(h+d)/4,x=(u+_)/4,b=(p+m)/4;return M>y&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var Ae=Nc,To=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yo=class Yo{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),ka.crossVectors(pn,Ci),s[0]=Ci.x,s[4]=ka.x,s[8]=pn.x,s[1]=Ci.y,s[5]=ka.y,s[9]=pn.y,s[2]=Ci.z,s[6]=ka.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],E=n[15],w=s[0],x=s[4],b=s[8],R=s[12],A=s[1],D=s[5],P=s[9],O=s[13],I=s[2],W=s[6],Y=s[10],H=s[14],tt=s[3],k=s[7],B=s[11],z=s[15];return r[0]=a*w+o*A+l*I+c*tt,r[4]=a*x+o*D+l*W+c*k,r[8]=a*b+o*P+l*Y+c*B,r[12]=a*R+o*O+l*H+c*z,r[1]=h*w+u*A+d*I+f*tt,r[5]=h*x+u*D+d*W+f*k,r[9]=h*b+u*P+d*Y+f*B,r[13]=h*R+u*O+d*H+f*z,r[2]=p*w+_*A+m*I+g*tt,r[6]=p*x+_*D+m*W+g*k,r[10]=p*b+_*P+m*Y+g*B,r[14]=p*R+_*O+m*H+g*z,r[3]=v*w+M*A+y*I+E*tt,r[7]=v*x+M*D+y*W+E*k,r[11]=v*b+M*P+y*Y+E*B,r[15]=v*R+M*O+y*H+E*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,E=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return e*(_*v-m*M+g*y)-n*(p*v-m*E+g*w)+s*(p*M-_*E+g*x)-r*(p*y-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-s*a,y=e*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=h*_-u*p,R=h*m-d*p,A=h*g-f*p,D=u*m-d*_,P=u*g-f*_,O=d*g-f*m,I=v*O-M*P+y*D+E*A-w*R+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return t[0]=(o*O-l*P+c*D)*W,t[1]=(s*P-n*O-r*D)*W,t[2]=(_*x-m*w+g*E)*W,t[3]=(d*w-u*x-f*E)*W,t[4]=(l*A-a*O-c*R)*W,t[5]=(e*O-s*A+r*R)*W,t[6]=(m*y-p*x-g*M)*W,t[7]=(h*x-d*y+f*M)*W,t[8]=(a*P-o*A+c*b)*W,t[9]=(n*A-e*P-r*b)*W,t[10]=(p*w-_*y+g*v)*W,t[11]=(u*y-h*w-f*v)*W,t[12]=(o*R-a*D-l*b)*W,t[13]=(e*D-n*R+s*b)*W,t[14]=(_*M-p*E-m*v)*W,t[15]=(h*E-u*M+d*v)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+y)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+g))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,u=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===bn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ns)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===bn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ns)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Yo.prototype.isMatrix4=!0;var oe=Yo,vs=new F,Dn=new oe,tf=new F(0,0,0),ef=new F(1,1,1),Ci=new F,ka=new F,pn=new F,Zh=new oe,Jh=new En,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nf=0,Kh=new F,ys=new En,si=new oe,Ga=new F,pr=new F,sf=new F,rf=new En,Qh=new F(1,0,0),jh=new F(0,1,0),t1=new F(0,0,1),e1={type:"added"},af={type:"removed"},Ms={type:"childadded",child:null},Dl={type:"childremoved",child:null},Ce=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new On,n=new En,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Yt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(t1,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(t1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(pr,Ga,this.up):si.lookAt(Ga,pr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(si),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e1),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e1),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new F(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=$d(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ae.workingToColorSpace(tn.copy(this),t),Math.round(he(tn.r*255,0,255))*65536+Math.round(he(tn.g*255,0,255))*256+Math.round(he(tn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=an){ae.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Va);let n=Al(Pi.h,Va.h,e),s=Al(Pi.s,Va.s,e),r=Al(Pi.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new zt;zt.NAMES=su;var Cr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ns=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new F,ri=new F,Nl=new F,ai=new F,Ss=new F,bs=new F,n1=new F,Ul=new F,Ol=new F,Fl=new F,Bl=new Ae,zl=new Ae,kl=new Ae,Ni=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ri.subVectors(n,e),Nl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ri),l=Ln.dot(Nl),c=ri.dot(ri),h=ri.dot(Nl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bl.setScalar(0),zl.setScalar(0),kl.setScalar(0),Bl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ri.subVectors(t,e),Ln.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),bs.subVectors(r,n),Ul.subVectors(t,n);let l=Ss.dot(Ul),c=bs.dot(Ul);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,s);let h=Ss.dot(Ol),u=bs.dot(Ol);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ss,a);Fl.subVectors(t,r);let f=Ss.dot(Fl),p=bs.dot(Fl);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(bs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return n1.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(n1,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Wa.subVectors(this.max,mr),ws.subVectors(t.a,mr),Es.subVectors(t.b,mr),Ts.subVectors(t.c,mr),Ii.subVectors(Es,ws),Di.subVectors(Ts,Es),Ki.subVectors(ws,Ts);let e=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Ki.z,Ki.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Ki.z,0,-Ki.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Ki.y,Ki.x,0];return!Gl(e,ws,Es,Ts,Wa)||(e=[1,0,0,0,1,0,0,0,1],!Gl(e,ws,Es,Ts,Wa))?!1:(Xa.crossVectors(Ii,Di),e=[Xa.x,Xa.y,Xa.z],Gl(e,ws,Es,Ts,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,Ha=new $n,ws=new F,Es=new F,Ts=new F,Ii=new F,Di=new F,Ki=new F,mr=new F,Wa=new F,Xa=new F,Qi=new F;function Gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Be=new F,qa=new It,lf=0,Te=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Q1,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}};var Pr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},cf=new $n,gr=new F,Vl=new F,Zn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Vl)),this.expandByPoint(gr.copy(t.center).sub(Vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hf=0,Sn=new oe,Hl=new Ce,As=new F,mn=new $n,xr=new $n,He=new F,_e=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?Ir:Pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(mn.min,xr.min),mn.expandByPoint(He),He.addVectors(mn.max,xr.max),mn.expandByPoint(He)):(mn.expandByPoint(xr.min),mn.expandByPoint(xr.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),He.add(As)),s=Math.max(s,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,u=new F,d=new F,f=new It,p=new It,_=new It,m=new F,g=new F;function v(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),o[R].add(m),o[A].add(m),o[D].add(m),l[R].add(g),l[A].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let D=M[R],P=D.start,O=D.count;for(let I=P,W=P+O;I<W;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new F,E=new F,w=new F,x=new F;function b(R){w.fromBufferAttribute(s,R),x.copy(w);let A=o[R];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(x,A);let P=E.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Te(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new F,uf=new F,df=new Yt,Un=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wl.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||df.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ff=0,Fn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=Zs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=dc,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new F,Xl=new F,Ya=new F,$a=new F,Bs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xl.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=$a.dot(this.direction),l=-$a.dot(Ya),c=$a.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xl).addScaledVector(Ya,d),f}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,b,R,A,D,P,O,I,W,Y,H,tt;if(y>=E&&y>=w?(R=l,P=u,W=p,tt=g,l>=0?(x=c,b=h,A=d,D=f,O=_,I=m,Y=v,H=M):(x=h,b=c,A=f,D=d,O=m,I=_,Y=M,H=v)):E>=w?(R=c,P=d,W=_,tt=v,c>=0?(x=h,b=l,A=f,D=u,O=m,I=p,Y=M,H=g):(x=l,b=h,A=u,D=f,O=p,I=m,Y=g,H=M)):(R=h,P=f,W=m,tt=M,h>=0?(x=l,b=c,A=u,D=d,O=p,I=_,Y=g,H=v):(x=c,b=l,A=d,D=u,O=_,I=p,Y=v,H=g)),R===0)return null;let k=x/R,B=b/R,z=1/R,K=A-k*P,ht=D-B*P,X=O-k*W,ut=I-B*W,mt=Y-k*tt,yt=H-B*tt,lt=mt*ut-yt*X,G=K*yt-ht*mt,Nt=X*ht-ut*K;if(s){if(lt<0||G<0||Nt<0)return null}else if((lt<0||G<0||Nt<0)&&(lt>0||G>0||Nt>0))return null;let Ct=lt+G+Nt;if(Ct===0)return null;let V=z*(lt*P+G*W+Nt*tt);return(Ct>0?V<0:V>0)?null:this.at(V/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},i1=new oe,ji=new Bs,Za=new Zn,s1=new F,Ja=new F,Ka=new F,Qa=new F,ql=new F,ja=new F,r1=new F,to=new F,ve=class extends Ce{constructor(t=new _e,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,t),a?ja.addScaledVector(ql,h):ja.addScaledVector(ql.sub(e),h))}e.add(ja)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Za.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Za,s1)===null||ji.origin.distanceToSquared(s1)>(t.far-t.near)**2))&&(i1.copy(r).invert(),ji.copy(t.ray).applyMatrix4(i1),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){let w=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=eo(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=eo(this,a,t,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=M;y<E;y+=3){let w=y,x=y+1,b=y+2;s=eo(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;s=eo(this,a,t,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pf(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ja),i.getVertexPosition(l,Ka),i.getVertexPosition(c,Qa);let h=pf(i,t,e,n,Ja,Ka,Qa,r1);if(h){let u=new F;Ni.getBarycoord(r1,Ja,Ka,Qa,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,l,c,u,new It)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,l,c,u,new It)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ni.getNormal(Ja,Ka,Qa,d.normal),h.face=d,h.barycoord=u}return h}var di=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new oe,a1=new oe,no=[],o1=new $n,mf=new oe,_r=new ve,vr=new Zn,ks=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),o1.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(o1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),vr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),a1.multiplyMatrices(n,Rs),_r.matrixWorld=a1,_r.raycast(t,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,e.push(l)}no.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,n0,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new Zn,gf=new It(.5,.5),io=new F,Ui=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-v).normalize(),s[1].setComponents(c+a,f+h,g+p,E+v).normalize(),s[2].setComponents(c+o,f+u,g+_,E+M).normalize(),s[3].setComponents(c-o,f-u,g-_,E-M).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,E-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-y).normalize(),e===bn)s[5].setComponents(c+l,f+d,g+m,E+y).normalize();else if(e===Ns)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=gf.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l1=new oe,Ro=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];l1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(l1,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Gs=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Co=new F,Po=new F,c1=new oe,yr=new Bs,so=new Zn,Yl=new F,h1=new F,Io=class extends Ce{constructor(t=new _e,e=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new te(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;c1.copy(s).invert(),yr.copy(t.ray).applyMatrix4(c1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),M=ro(this,t,yr,l,g,v,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=ro(this,t,yr,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=ro(this,t,yr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=ro(this,t,yr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ro(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Yl,h1)>n)return;Yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yl);if(!(c<t.near||c>t.far))return{distance:c,point:h1.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var u1=new F,d1=new F,is=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)u1.fromBufferAttribute(e,s),d1.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+u1.distanceTo(d1);t.setAttribute("lineDistance",new te(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},f1=new oe,jl=new Bs,ao=new Zn,oo=new F,Dr=class extends Ce{constructor(t=new _e,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;f1.copy(s).invert(),jl.copy(t.ray).applyMatrix4(f1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);oo.fromBufferAttribute(u,m),p1(oo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)oo.fromBufferAttribute(u,p),p1(oo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function p1(i,t,e,n,s,r,a){let o=jl.distanceSqToPoint(i);if(o<e){let l=new F;jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends ln{constructor(t=[],e=cs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends ln{constructor(t,e,n=kn,s,r,a,o=Oe,l=Oe,c,h=hi,u=1){if(h!==hi&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends Bn{constructor(t,e=kn,n=cs,s,r,a=Oe,o=Oe,l,c=hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(_,m,g,v,M,y,E,w,x,b,R){let A=y/x,D=E/b,P=y/2,O=E/2,I=w/2,W=x+1,Y=b+1,H=0,tt=0,k=new F;for(let B=0;B<Y;B++){let z=B*D-O;for(let K=0;K<W;K++){let ht=K*A-P;k[_]=ht*v,k[m]=z*M,k[g]=I,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/x),u.push(1-B/b),H+=1}}for(let B=0;B<b;B++)for(let z=0;z<x;z++){let K=d+z+W*B,ht=d+z+W*(B+1),X=d+(z+1)+W*(B+1),ut=d+(z+1)+W*B;l.push(K,ht,ut),l.push(ht,X,ut),tt+=6}o.addGroup(f,tt,R),f+=tt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fi=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,_=s+1,m=new F,g=new F;for(let v=0;v<=p;v++){let M=0,y=0,E=0,w=0;if(v<=n){let R=v/n,A=R*Math.PI/2;y=-h-t*Math.cos(A),E=t*Math.sin(A),w=-t*Math.cos(A),M=R*u}else if(v<=n+r){let R=(v-n)/r;y=-h+R*e,E=t,w=0,M=u+R*d}else{let R=(v-n-r)/n,A=R*Math.PI/2;y=h+t*Math.sin(A),E=t*Math.cos(A),w=t*Math.sin(A),M=u+d+R*u}let x=Math.max(0,Math.min(1,M/f)),b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let R=0;R<=s;R++){let A=R/s,D=A*Math.PI*2,P=Math.sin(D),O=Math.cos(D);g.x=-E*O,g.y=y,g.z=E*P,o.push(g.x,g.y,g.z),m.set(-E*O,w,E*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+b,x)}if(v>0){let R=(v-1)*_;for(let A=0;A<s;A++){let D=R+A,P=R+A+1,O=v*_+A,I=v*_+A+1;a.push(D,P,O),a.push(P,I,O)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Tn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function v(){let y=new F,E=new F,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,D=A*(e-t)+t;for(let P=0;P<=s;P++){let O=P/s,I=O*l+o,W=Math.sin(I),Y=Math.cos(I);E.x=D*W,E.y=-A*n+m,E.z=D*Y,u.push(E.x,E.y,E.z),y.set(W,x,Y).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-A),R.push(p++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let A=_[R][b],D=_[R+1][b],P=_[R+1][b+1],O=_[R][b+1];(t>0||R!==0)&&(h.push(A,D,O),w+=3),(e>0||R!==r-1)&&(h.push(D,P,O),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){let E=p,w=new It,x=new F,b=0,R=y===!0?t:e,A=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let D=p;for(let P=0;P<=s;P++){let I=P/s*l+o,W=Math.cos(I),Y=Math.sin(I);x.x=R*Y,x.y=m*A,x.z=R*W,u.push(x.x,x.y,x.z),d.push(0,A,0),w.x=W*.5+.5,w.y=Y*.5*A+.5,f.push(w.x,w.y),p++}for(let P=0;P<s;P++){let O=E+P,I=D+P;y===!0?h.push(I,I+1,O):h.push(I+1,I,O),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lo=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new F,y=new F,E=new F;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],y),f(e[w+2],E),l(M,y,E,v)}function l(v,M,y,E){let w=E+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let R=v.clone().lerp(y,b/w),A=M.clone().lerp(y,b/w),D=w-b;for(let P=0;P<=D;P++)P===0&&b===w?x[b][P]=R:x[b][P]=R.clone().lerp(A,P/D)}for(let b=0;b<w;b++)for(let R=0;R<2*(w-b)-1;R++){let A=Math.floor(R/2);R%2===0?(d(x[b][A+1]),d(x[b+1][A]),d(x[b][A])):(d(x[b][A+1]),d(x[b+1][A+1]),d(x[b+1][A]))}}function c(v){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new F;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;a.push(y,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],E=a[v+4],w=Math.max(M,y,E),x=Math.min(M,y,E);w>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new F,M=new F,y=new F,E=new F,w=new It,x=new It,b=new It;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(v).add(M).add(y).divideScalar(3);let D=m(E);_(w,A+0,v,D),_(x,A+2,M,D),_(b,A+4,y,D)}}function _(v,M,y,E){E<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function xf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Sf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Fr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===Lf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=m1(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=m1(a/n|0,i[a],i[a+1],r);return r&&Vs(r,r.next)&&(zr(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||De(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Af(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vf(i,n,s,r):_f(i)){t.push(l.i,i.i,c.i),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=yf(ss(i),t),Fr(i,t,e,n,s,r,2)):a===2&&Mf(i,t,e,n,s,r):Fr(ss(i),t,e,n,s,r,1);break}}}function _f(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Mr(s,o,r,l,a,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=tc(f,p,t,e,n),v=tc(_,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Mr(o,h,l,u,c,d,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Mr(o,h,l,u,c,d,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Mr(o,h,l,u,c,d,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Mr(o,h,l,u,c,d,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vs(n,s)&&ou(n,e,e.next,s)&&Br(n,s)&&Br(s,n)&&(t.push(n.i,e.i,s.i),zr(e),zr(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function Mf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pf(a,o)){let l=lu(a,o);a=ss(a,a.next),l=ss(l,l.next),Fr(a,t,e,n,s,r,0),Fr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cf(c))}s.sort(bf);for(let r=0;r<s.length;r++)e=wf(s[r],e);return e}function bf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wf(i,t){let e=Ef(i,t);if(!e)return t;let n=lu(e,i);return ss(n,n.next),ss(e,e.next)}function Ef(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Vs(i,e))return e;do{if(Vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Br(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Tf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Tf(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Af(i,t,e,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rf(s)}function Rf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Mr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function Pf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!If(i,t)&&(Br(i,t)&&Br(t,i)&&Df(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Vs(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=co(De(i,t,e)),r=co(De(i,t,n)),a=co(De(e,n,i)),o=co(De(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function If(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Df(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=ec(i.i,i.x,i.y),n=ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function m1(i,t,e,n){let s=ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nc=class{static triangulate(t,e,n=2){return xf(t,e,n)}},kr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];g1(t),x1(n,t);let a=t.length;e.forEach(g1);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,x1(n,e[l]);let o=nc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function g1(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function x1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gr=class i extends Lo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;f.push(M,y,w),f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vr=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,p=new It;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,y=v+n+1,E=v+n+2,w=v+1;o.push(M,y,w),o.push(y,E,w)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var un=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,E=t*Math.cos(y),w=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=s+R*r;u.x=-w*Math.cos(A),u.y=E,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],E=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,w),(g!==n-1||l<Math.PI)&&f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hs=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_1(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_1(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function _1(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ac(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ze={clone:hs,merge:nn},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ws=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},re=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xs=class extends re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Hr=class extends Fn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var No=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+M*a[l+E]+y*a[u+E];return r}},Fo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Bo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],y=t*d+p*2,E=h[y],w=h[y+1],x=Bf(n,e,v,E,s);r[p]=cu(x,_,M,w,m)}return r}};function cu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ff(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ho(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ho(this.settings)&&(v1(this.settings.inTangents,t),v1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ho(this.settings)&&(y1(this.settings.inTangents,t),y1(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function v1(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function y1(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=wo;var Fi=class extends gn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="color";var Go=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Vo=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wr=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends gn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Sr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$l=new oe,M1=new F,S1=new F,qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;M1.setFromMatrixPosition(t.matrixWorld),e.position.copy(M1),S1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(S1),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($l,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new F,fo=new En,Xn=new F,qr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(uo,fo,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new F,b1=new It,w1=new It,Ye=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,b1,w1),e.subVectors(w1,b1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ic=class extends qs{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Tr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Yr=class extends rs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},sc=class extends qs{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},as=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rc=class extends qs{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ps=-90,Is=1,Ys=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ps,Is,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new Ye(Ps,Is,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zf(){this._document.hidden===!1&&this.reset()}var Rc="\\[\\]\\.:\\/",kf=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",Gf="[^"+Rc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Hf=/(WCOD+)?/.source.replace("WCOD",Gf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),qf=new RegExp("^"+Vf+Hf+Wf+Xf+"$"),Yf=["material","materials","bones","map"],ac=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kf,"")}static parseTrackName(t){let e=qf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ac;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Km=new Float32Array(1);var Uc=class Uc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Uc.prototype.isMatrix2=!0;var oc=Uc;function Pc(i,t,e,n){let s=$f(n);switch(e){case vc:return i*t;case n0:return i*t/s.components*s.byteLength;case i0:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case s0:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case r0:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case o0:case c0:return Math.max(i,16)*Math.max(t,8)/4;case a0:case l0:return Math.max(i,8)*Math.max(t,8)/2;case h0:case u0:case f0:case p0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case d0:case ua:case m0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case g0:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case x0:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _0:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case v0:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case y0:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case M0:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case S0:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case b0:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case w0:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case E0:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case T0:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case A0:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case R0:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case C0:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case P0:case I0:case D0:return Math.ceil(i/4)*Math.ceil(t/4)*16;case L0:case N0:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case U0:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case en:case mc:return{byteLength:1,components:1};case Ks:case gc:case Ne:return{byteLength:2,components:1};case t0:case e0:return{byteLength:2,components:4};case kn:case jo:case Rn:return{byteLength:4,components:1};case xc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n2(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var i2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s2=`#ifdef USE_ALPHAHASH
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
#endif`,r2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c2=`#ifdef USE_AOMAP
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
#endif`,h2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u2=`#ifdef USE_BATCHING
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
#endif`,d2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g2=`#ifdef USE_IRIDESCENCE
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
#endif`,x2=`#ifdef USE_BUMPMAP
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
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T2=`#define PI 3.141592653589793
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
} // validated`,A2=`vec3 transformedNormal = objectNormal;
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
#endif`,R2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D2="gl_FragColor = linearToOutputTexel( gl_FragColor );",L2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N2=`#ifdef USE_ENVMAP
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
#endif`,U2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H2=`#ifdef USE_GRADIENTMAP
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
}`,W2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j2=`PhysicalMaterial material;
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
#endif`,tp=`uniform sampler2D dfgLUT;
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
}`,ep=`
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
#endif`,np=`#if defined( RE_IndirectDiffuse )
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i5=`uniform sampler2D t2D;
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
}`,s5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r5=`uniform float backgroundBlurriness;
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
}`,a5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l5=`#include <common>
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
}`,c5=`#if DEPTH_PACKING == 3200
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
}`,h5=`#define DISTANCE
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
}`,u5=`#define DISTANCE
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
}`,d5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p5=`uniform float scale;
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
}`,m5=`uniform vec3 diffuse;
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
}`,g5=`#include <common>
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
}`,x5=`uniform vec3 diffuse;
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
}`,_5=`#define LAMBERT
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
}`,v5=`#define LAMBERT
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
}`,y5=`#define MATCAP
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
}`,M5=`#define MATCAP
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
}`,S5=`#define NORMAL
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
}`,b5=`#define NORMAL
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
}`,w5=`#define PHONG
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
}`,E5=`#define PHONG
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
}`,T5=`#define STANDARD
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
}`,A5=`#define STANDARD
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
}`,R5=`#define TOON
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
}`,C5=`#define TOON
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
}`,P5=`uniform float size;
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
}`,I5=`uniform vec3 diffuse;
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
}`,D5=`#include <common>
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
}`,L5=`uniform vec3 color;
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
}`,N5=`uniform float rotation;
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
}`,U5=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:i2,alphahash_pars_fragment:s2,alphamap_fragment:r2,alphamap_pars_fragment:a2,alphatest_fragment:o2,alphatest_pars_fragment:l2,aomap_fragment:c2,aomap_pars_fragment:h2,batching_pars_vertex:u2,batching_vertex:d2,begin_vertex:f2,beginnormal_vertex:p2,bsdfs:m2,iridescence_fragment:g2,bumpmap_pars_fragment:x2,clipping_planes_fragment:_2,clipping_planes_pars_fragment:v2,clipping_planes_pars_vertex:y2,clipping_planes_vertex:M2,color_fragment:S2,color_pars_fragment:b2,color_pars_vertex:w2,color_vertex:E2,common:T2,defaultnormal_vertex:A2,displacementmap_pars_vertex:R2,displacementmap_vertex:C2,emissivemap_fragment:P2,emissivemap_pars_fragment:I2,colorspace_fragment:D2,colorspace_pars_fragment:L2,envmap_fragment:N2,envmap_common_pars_fragment:U2,envmap_pars_fragment:O2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:$2,envmap_vertex:B2,fog_vertex:z2,fog_pars_vertex:k2,fog_fragment:G2,fog_pars_fragment:V2,gradientmap_pars_fragment:H2,lightmap_pars_fragment:W2,lights_lambert_fragment:X2,lights_lambert_pars_fragment:q2,lights_pars_begin:Y2,lights_toon_fragment:Z2,lights_toon_pars_fragment:J2,lights_phong_fragment:K2,lights_phong_pars_fragment:Q2,lights_physical_fragment:j2,lights_physical_pars_fragment:tp,lights_fragment_begin:ep,lights_fragment_maps:np,lights_fragment_end:ip,lightprobes_pars_fragment:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:vp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:bp,normal_vertex:wp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Ip,premultiplied_alpha_fragment:Dp,project_vertex:Lp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:kp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:Yp,tonemapping_fragment:$p,tonemapping_pars_fragment:Zp,transmission_fragment:Jp,transmission_pars_fragment:Kp,uv_pars_fragment:Qp,uv_pars_vertex:jp,uv_vertex:t5,worldpos_vertex:e5,background_vert:n5,background_frag:i5,backgroundCube_vert:s5,backgroundCube_frag:r5,cube_vert:a5,cube_frag:o5,depth_vert:l5,depth_frag:c5,distance_vert:h5,distance_frag:u5,equirect_vert:d5,equirect_frag:f5,linedashed_vert:p5,linedashed_frag:m5,meshbasic_vert:g5,meshbasic_frag:x5,meshlambert_vert:_5,meshlambert_frag:v5,meshmatcap_vert:y5,meshmatcap_frag:M5,meshnormal_vert:S5,meshnormal_frag:b5,meshphong_vert:w5,meshphong_frag:E5,meshphysical_vert:T5,meshphysical_frag:A5,meshtoon_vert:R5,meshtoon_frag:C5,points_vert:P5,points_frag:I5,shadow_vert:D5,shadow_frag:L5,sprite_vert:N5,sprite_frag:U5},At={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:nn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:nn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:nn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new zt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:nn([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:nn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:nn([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:nn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:nn([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:nn([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:nn([At.lights,At.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var O0={r:0,b:0,g:0},O5=new oe,Lu=new Yt;Lu.set(-1,0,0,0,1,0,0,0,1);function F5(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new ve(new cn(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:hs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O5.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==fe,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ve(new pi(2,2),new me({name:"BackgroundMaterial",uniforms:hs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(O0,Ac(i)),e.buffers.color.setClear(O0.r,O0.g,O0.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function B5(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,P,O,I,W){let Y=!1,H=u(D,I,O,P);r!==H&&(r=H,c(r.object)),Y=f(D,I,O,W),Y&&p(D,I,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(D,P,O,I),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,P,O,I){let W=I.wireframe===!0,Y=n[P.id];Y===void 0&&(Y={},n[P.id]=Y);let H=D.isInstancedMesh===!0?D.id:0,tt=Y[H];tt===void 0&&(tt={},Y[H]=tt);let k=tt[O.id];k===void 0&&(k={},tt[O.id]=k);let B=k[W];return B===void 0&&(B=d(l()),k[W]=B),B}function d(D){let P=[],O=[],I=[];for(let W=0;W<e;W++)P[W]=0,O[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,P,O,I){let W=r.attributes,Y=P.attributes,H=0,tt=O.getAttributes();for(let k in tt)if(tt[k].location>=0){let z=W[k],K=Y[k];if(K===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(D,P,O,I){let W={},Y=P.attributes,H=0,tt=O.getAttributes();for(let k in tt)if(tt[k].location>=0){let z=Y[k];z===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(z=D.instanceColor));let K={};K.attribute=z,z&&z.data&&(K.data=z.data),W[k]=K,H++}r.attributes=W,r.attributesNum=H,r.index=I}function _(){let D=r.newAttributes;for(let P=0,O=D.length;P<O;P++)D[P]=0}function m(D){g(D,0)}function g(D,P){let O=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;O[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),W[D]!==P&&(i.vertexAttribDivisor(D,P),W[D]=P)}function v(){let D=r.newAttributes,P=r.enabledAttributes;for(let O=0,I=P.length;O<I;O++)P[O]!==D[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function M(D,P,O,I,W,Y,H){H===!0?i.vertexAttribIPointer(D,P,O,W,Y):i.vertexAttribPointer(D,P,O,I,W,Y)}function y(D,P,O,I){_();let W=I.attributes,Y=O.getAttributes(),H=P.defaultAttributeValues;for(let tt in Y){let k=Y[tt];if(k.location>=0){let B=W[tt];if(B===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let z=B.normalized,K=B.itemSize,ht=t.get(B);if(ht===void 0)continue;let X=ht.buffer,ut=ht.type,mt=ht.bytesPerElement,yt=ut===i.INT||ut===i.UNSIGNED_INT||B.gpuType===jo;if(B.isInterleavedBufferAttribute){let lt=B.data,G=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Nt=B.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ct=0;Ct<k.locationSize;Ct++)g(k.location+Ct,lt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)m(k.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ct=0;Ct<k.locationSize;Ct++)M(k.location+Ct,K/k.locationSize,ut,z,G*mt,(Nt+K/k.locationSize*Ct)*mt,yt)}else{if(B.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)g(k.location+lt,B.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let lt=0;lt<k.locationSize;lt++)M(k.location+lt,K/k.locationSize,ut,z,K*mt,K/k.locationSize*lt*mt,yt)}}else if(H!==void 0){let z=H[tt];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(k.location,z);break;case 3:i.vertexAttrib3fv(k.location,z);break;case 4:i.vertexAttrib4fv(k.location,z);break;default:i.vertexAttrib1fv(k.location,z)}}}}v()}function E(){R();for(let D in n){let P=n[D];for(let O in P){let I=P[O];for(let W in I){let Y=I[W];for(let H in Y)h(Y[H].object),delete Y[H];delete I[W]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let P=n[D.id];for(let O in P){let I=P[O];for(let W in I){let Y=I[W];for(let H in Y)h(Y[H].object),delete Y[H];delete I[W]}}delete n[D.id]}function x(D){for(let P in n){let O=n[P];for(let I in O){let W=O[I];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let H in Y)h(Y[H].object),delete Y[H];delete W[D.id]}}}function b(D){for(let P in n){let O=n[P],I=D.isInstancedMesh===!0?D.id:0,W=O[I];if(W!==void 0){for(let Y in W){let H=W[Y];for(let tt in H)h(H[tt].object),delete H[tt];delete W[Y]}delete O[I],Object.keys(O).length===0&&delete n[P]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function z5(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k5(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==_n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ne&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==en&&x!==Rn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:w}}function G5(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let E=0;E!==M;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var xa=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:We});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=on),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},uu=256,V5=3,H5=20,Nu=256,Uu=16,W5=3,X5=new F,q5=new zt,js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new ve(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=X5}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(q5));let m=new Ys(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(uu,iu(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Js?this._setSize(t.image.length===0?uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=du(t,!1,!1),n=Math.log2(t)-V5;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=du(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===cs||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y5(),this._integrationMaterial=$5());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-W5)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z5());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function du(i,t,e){return new xa(i,{minFilter:zn,generateMipmaps:t,type:Ne,colorSpace:br,depthBuffer:e})}function _a(i,t,e){return new me({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:$e,blending:We,depthTest:!1,depthWrite:!1})}function Y5(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function $5(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Z5(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H5}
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
	`)}function fu(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function J5(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jo||f===Ko)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new xa(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Jo||f===Ko,_=f===cs||f===Js;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new js(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new js(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Jo?d.mapping=cs:f===Ko&&(d.mapping=Js),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function K5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&es("WebGLRenderer: "+n+" extension not supported."),s}}}function Q5(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Ir:Pr,y=new M(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,R=0;b<v;b+=3){let A=x[b+0],D=x[b+1],P=x[b+2];E[R++]=A,E[R++]=D,E[R++]=D,E[R++]=P,E[R++]=P,E[R++]=A}}else{g=m.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,A=x+1,D=x+2;E[b++]=R,E[b++]=A,E[b++]=A,E[b++]=D,E[b++]=D,E[b++]=R}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function j5(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e3(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*u),x=new Ar(w,y,E,u);x.type=Rn,x.needsUpdate=!0;let b=M*4;for(let A=0;A<u;A++){let D=m[A],P=g[A],O=v[A],I=y*E*4*A;for(let W=0;W<D.count;W++){let Y=W*b;f===!0&&(s.fromBufferAttribute(D,W),w[I+Y+0]=s.x,w[I+Y+1]=s.y,w[I+Y+2]=s.z,w[I+Y+3]=0),p===!0&&(s.fromBufferAttribute(P,W),w[I+Y+4]=s.x,w[I+Y+5]=s.y,w[I+Y+6]=s.z,w[I+Y+7]=0),_===!0&&(s.fromBufferAttribute(O,W),w[I+Y+8]=s.x,w[I+Y+9]=s.y,w[I+Y+10]=s.z,w[I+Y+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new It(y,E)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function n3(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i3={[ta]:"LINEAR_TONE_MAPPING",[ea]:"REINHARD_TONE_MAPPING",[na]:"CINEON_TONE_MAPPING",[ls]:"ACES_FILMIC_TONE_MAPPING",[sa]:"AGX_TONE_MAPPING",[ra]:"NEUTRAL_TONE_MAPPING",[ia]:"CUSTOM_TONE_MAPPING"};function s3(i,t,e,n,s,r){let a=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new Ws({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(h,u),f=new as(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(E,w)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new Re(w,x,{type:Ne,depthBuffer:!1,stencilBuffer:!1}),l=new Re(w,x,{type:Ne,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(R=>R.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Bn(w,x),r===!0&&(c.format=Gn,c.type=gi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(w,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,w){if(m||E.toneMapping===Jn&&M.length===0)return!1;if(v=w,w!==null){let x=w.width,b=w.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=g,m=!0;let x=a,b=o;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(E,b,x,w),A.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},ae.getTransfer(p)===fe&&(u.defines.SRGB_TRANSFER="");let R=i3[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ou=new ln,Fu=new Bn(1,1),Bu=new Ur(1),zu=new Ar,ku=new Ao,Gu=new Lr,mu=[],gu=[],xu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function z0(i,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function l3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function c3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),ke(e,n)}}function h3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),ke(e,n)}}function u3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),ke(e,n)}}function d3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function p3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function m3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function g3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function _3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function v3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function k0(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function y3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=k0(Fu):r=Ou,e.setTexture2D(t||r,s)}function M3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ku,s)}function S3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=k0(Bu):r=Gu,e.setTextureCube(t||r,s)}function b3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function w3(i){switch(i){case 5126:return r3;case 35664:return a3;case 35665:return o3;case 35666:return l3;case 35674:return c3;case 35675:return h3;case 35676:return u3;case 5124:case 35670:return d3;case 35667:case 35671:return f3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return g3;case 36294:return x3;case 36295:return _3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return y3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return b3}}function E3(i,t){i.uniform1fv(this.addr,t)}function T3(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function A3(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function R3(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function C3(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P3(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I3(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D3(i,t){i.uniform1iv(this.addr,t)}function L3(i,t){i.uniform2iv(this.addr,t)}function N3(i,t){i.uniform3iv(this.addr,t)}function U3(i,t){i.uniform4iv(this.addr,t)}function O3(i,t){i.uniform1uiv(this.addr,t)}function F3(i,t){i.uniform2uiv(this.addr,t)}function B3(i,t){i.uniform3uiv(this.addr,t)}function z3(i,t){i.uniform4uiv(this.addr,t)}function k3(i,t,e){let n=this.cache,s=t.length,r=z0(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=k0(Fu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function G3(i,t,e){let n=this.cache,s=t.length,r=z0(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ku,r[a])}function V3(i,t,e){let n=this.cache,s=t.length,r=z0(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=k0(Bu):a=Gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H3(i,t,e){let n=this.cache,s=t.length,r=z0(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function W3(i){switch(i){case 5126:return E3;case 35664:return T3;case 35665:return A3;case 35666:return R3;case 35674:return C3;case 35675:return P3;case 35676:return I3;case 5124:case 35670:return D3;case 35667:case 35671:return L3;case 35668:case 35672:return N3;case 35669:case 35673:return U3;case 5125:return O3;case 36294:return F3;case 36295:return B3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return k3;case 35679:case 36299:case 36307:return G3;case 35680:case 36300:case 36308:case 36293:return V3;case 36289:case 36303:case 36311:case 36292:return H3}}var Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w3(e.type)}},zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W3(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function yu(i,t){i.seq.push(t),i.map[t.id]=t}function X3(i,t,e){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(e,c===void 0?new Bc(o,i,t):new zc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kc(o),yu(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q3=37297,Y3=0;function $3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Su=new Yt;function Z3(i){ae._getMatrix(Su,ae.workingColorSpace,i);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$3(i.getShaderSource(t),o)}else return r}function J3(i,t){let e=Z3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K3={[ta]:"Linear",[ea]:"Reinhard",[na]:"Cineon",[ls]:"ACESFilmic",[sa]:"AgX",[ra]:"Neutral",[ia]:"Custom"};function Q3(i,t){let e=K3[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var F0=new F;function j3(){ae.getLuminanceCoefficients(F0);let i=F0.x.toFixed(4),t=F0.y.toFixed(4),e=F0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function e4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ga(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(i4,s4)}function s4(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var r4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(i){return i.replace(r4,a4)}function a4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var o4={[Kr]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function l4(i){return o4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c4={[Js]:"ENVMAP_MODE_REFRACTION"};function h4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u4={[fc]:"ENVMAP_BLENDING_MULTIPLY",[G1]:"ENVMAP_BLENDING_MIX",[V1]:"ENVMAP_BLENDING_ADD"};function d4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u4[i.combine]||"ENVMAP_BLENDING_NONE"}function f4(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=l4(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h4(e),u=d4(e),d=t4(e),f=e4(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(_=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?se.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Q3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,J3("linearToOutputTexel",e.outputColorSpace),j3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=Gc(a),a=wu(a,e),a=Eu(a,e),o=Gc(o),o=wu(o,e),o=Eu(o,e),a=Tu(a),o=Tu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,y=Mu(s,s.VERTEX_SHADER,v),E=Mu(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",I=D.trim(),W=P.trim(),Y=O.trim(),H=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let k=bu(s,y,"vertex"),B=bu(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+B)}else I!==""?qt("WebGLProgram: Program Info Log:",I):(W===""||Y==="")&&(tt=!1);tt&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:W,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(E),x=new Qs(s,p),b=n4(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,q3)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var p4=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=p4++,this.code=t,this.usedTimes=0}};function m4(i){return i===ki||i===ua||i===da}function g4(i,t,e,n,s,r){let a=new Rr,o=new Vc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,A,D,P){let O=A.fog,I=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||W,Y),tt=d[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,z=B!==void 0?B.length:0,K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let ht,X,ut,mt;if(tt){let Tt=Qn[tt];ht=Tt.vertexShader,X=Tt.fragmentShader}else{ht=x.vertexShader,X=x.fragmentShader;let Tt=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,Tt,xe),ut=Tt.id,mt=xe.id}let yt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),G=D.isInstancedMesh===!0,Nt=D.isBatchedMesh===!0,Ct=!!x.map,V=!!x.matcap,$=!!H,Q=$&&H.isPMREMTexture===!0,at=!!x.aoMap,ct=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,Bt=!!x.displacementMap,Ut=!!x.emissiveMap,Xt=!!x.metalnessMap,ne=!!x.roughnessMap,ue=x.anisotropy>0,N=x.clearcoat>0,ge=x.diffuseRoughness>0,Qt=x.dispersion>0,$t=x.retroreflectivity>0,ft=x.iridescence>0,ye=x.sheen>0,Ot=x.transmission>0,Gt=ue&&!!x.anisotropyMap,C=N&&!!x.clearcoatMap,S=N&&!!x.clearcoatNormalMap,q=N&&!!x.clearcoatRoughnessMap,dt=ge&&!!x.diffuseRoughnessMap,ot=ft&&!!x.iridescenceMap,gt=ft&&!!x.iridescenceThicknessMap,vt=ye&&!!x.sheenColorMap,et=ye&&!!x.sheenRoughnessMap,it=!!x.specularMap,xt=!!x.specularColorMap,L=!!x.specularIntensityMap,rt=Ot&&!!x.transmissionMap,nt=Ot&&!!x.thicknessMap,St=!!x.gradientMap,_t=!!x.alphaMap,Mt=x.alphaTest>0,Vt=!!x.alphaHash,ie=!!x.extensions,pt=Jn;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Wt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ee={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:X,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Nt,batchingColor:Nt&&D._colorsTexture!==null,instancing:G,instancingColor:G&&D.instanceColor!==null,instancingMorph:G&&D.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:V,envMap:$,envMapMode:$&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?Wt.length-1:null,envMapSize:Q?Wt[0].width:null,aoMap:at,lightMap:ct,bumpMap:st,normalMap:wt,displacementMap:Bt,emissiveMap:Ut,normalMapObjectSpace:wt&&x.normalMapType===X1,normalMapTangentSpace:wt&&x.normalMapType===fa,packedNormalMap:wt&&x.normalMapType===fa&&m4(x.normalMap.format),metalnessMap:Xt,roughnessMap:ne,anisotropy:ue,anisotropyMap:Gt,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:ge,diffuseRoughnessMap:dt,dispersion:Qt,retroreflection:$t,iridescence:ft,iridescenceMap:ot,iridescenceThicknessMap:gt,sheen:ye,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:it,specularColorMap:xt,specularIntensityMap:L,transmission:Ot,transmissionMap:rt,thicknessMap:nt,gradientMap:St,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Vt,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:at&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:st&&f(x.bumpMap.channel),normalMapUv:wt&&f(x.normalMap.channel),displacementMapUv:Bt&&f(x.displacementMap.channel),emissiveMapUv:Ut&&f(x.emissiveMap.channel),metalnessMapUv:Xt&&f(x.metalnessMap.channel),roughnessMapUv:ne&&f(x.roughnessMap.channel),anisotropyMapUv:Gt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:it&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:rt&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||ue),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ct||_t),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let b=d[x.type],R;if(b){let A=Qn[b];R=Ze.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new f4(i,b,x,s),c.push(R),h.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function x4(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||_4),n.length>1&&n.sort(f||Ru),s.length>1&&s.sort(f||Ru)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function v4(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cu,i.set(n,[a])):s>=r.length?(a=new Cu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function y4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function M4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S4=0;function b4(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w4(i){let t=new y4,e=M4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,E=0,w=0,x=0,b=0,R=0,A=0;c.sort(b4);for(let P=0,O=c.length;P<O;P++){let I=c[P],W=I.color,Y=I.intensity,H=I.distance,tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ki?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],Y);A++}else if(I.isSunLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=tt;let K=B.getViewportCount();for(let ht=0;ht<K;ht++)n.sunShadowMatrix[_+ht]=B.getMatrix(ht),n.sunShadowCascade[_+ht]=B._cascadeData[ht];_+=K,p++}n.sun[f]=k,f++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=k,m++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(W).multiplyScalar(Y),k.distance=H,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[v]=k;let B=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,B.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=B.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=tt,x++}v++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(W).multiplyScalar(Y),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=k,M++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let B=I.shadow,z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=k,g++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(Y),k.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[y]=k,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=A,n.version=S4++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Pu(i){let t=new w4(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E4(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pu(i),t.set(s,[o])):r>=a.length?(o=new Pu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var T4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A4=`uniform sampler2D shadow_pass;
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
}`,R4=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],C4=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Iu=new oe,ma=new F,Fc=new F;function P4(i,t,e){let n=new Ui,s=new It,r=new It,a=new Ae,o=new No,l=new Uo,c={},h=e.maxTextureSize,u={[zi]:$e,[$e]:zi,[xn]:xn},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:T4,fragmentShader:A4}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let g=this.type;this.render=function(w,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===$o&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),P=i.state;P.setBlending(We),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=w.length;I<W;I++){let Y=w[I],H=Y.shadow;if(H===void 0){qt("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$s){if(Y.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Re(s.x,s.y,{format:ki,type:Ne,minFilter:on,magFilter:on,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Bn(s.x,s.y,Rn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe}else Y.isPointLight?(H.map=new xa(s.x),H.map.depthTexture=new Ur(s.x,kn)):(H.map=new Re(s.x,s.y),H.map.depthTexture=new Bn(s.x,s.y,kn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=hi,this.type===Kr?(H.map.depthTexture.compareFunction=k?Sc:Mc,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let B=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let z=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let K=0;K<B;K++){let ht=H.getCamera(K);if(Y.isPointLight){let X=H.camera,ut=H.matrix,mt=Y.distance||X.far;mt!==X.far&&(X.far=mt,X.updateProjectionMatrix()),ma.setFromMatrixPosition(Y.matrixWorld),X.position.copy(ma),Fc.copy(X.position),Fc.add(R4[K]),X.up.copy(C4[K]),X.lookAt(Fc),X.updateMatrixWorld(),ut.makeTranslation(-ma.x,-ma.y,-ma.z),Iu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Iu,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,K),i.clear();else{K===0&&(i.setRenderTarget(H.map),i.clear());let X=H.getViewport(K);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a)}n=H.getFrustum(K),y(x,b,ht,Y,z,this.type)}H.isPointLightShadow!==!0&&this.type===$s&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,D)};function v(w,x){let b=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Re(s.x,s.y,{format:ki,type:Ne}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,f,_,null)}function M(w,x,b,R){let A=null,D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=A.uuid,O=x.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let W=I[O];W===void 0&&(W=A.clone(),I[O]=W,x.addEventListener("dispose",E)),A=W}if(A.visible=x.visible,A.wireframe=x.wireframe,R===$s?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=b}return A}function y(w,x,b,R,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===$s)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=t.update(w),W=w.material;if(Array.isArray(W)){let Y=I.groups;for(let H=0,tt=Y.length;H<tt;H++){let k=Y[H],B=W[k.materialIndex];if(B&&B.visible){let z=M(w,B,R,D);w.onBeforeShadow(i,w,x,b,I,z,k),i.renderBufferDirect(b,null,I,z,w,k),w.onAfterShadow(i,w,x,b,I,z,k)}}}else if(W.visible){let Y=M(w,W,R,D);w.onBeforeShadow(i,w,x,b,I,Y,null),i.renderBufferDirect(b,null,I,Y,w,null),w.onAfterShadow(i,w,x,b,I,Y,null)}}let O=w.children;for(let I=0,W=O.length;I<W;I++)y(O[I],x,b,R,A,D)}function E(w){w.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function I4(i,t){function e(){let L=!1,rt=new Ae,nt=null,St=new Ae(0,0,0,0);return{setMask:function(_t){nt!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),nt=_t)},setLocked:function(_t){L=_t},setClear:function(_t,Mt,Vt,ie,pt){pt===!0&&(_t*=ie,Mt*=ie,Vt*=ie),rt.set(_t,Mt,Vt,ie),St.equals(rt)===!1&&(i.clearColor(_t,Mt,Vt,ie),St.copy(rt))},reset:function(){L=!1,nt=null,St.set(-1,0,0,0)}}}function n(){let L=!1,rt=!1,nt=null,St=null,_t=null;return{setReversed:function(Mt){if(rt!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),rt=Mt;let ie=_t;_t=null,this.setClear(ie)}},getReversed:function(){return rt},setTest:function(Mt){Mt?lt(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!L&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(rt&&(Mt=nu[Mt]),St!==Mt){switch(Mt){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,rt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){L=!1,nt=null,St=null,_t=null,rt=!1}}}function s(){let L=!1,rt=null,nt=null,St=null,_t=null,Mt=null,Vt=null,ie=null,pt=null;return{setTest:function(Wt){L||(Wt?lt(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(Wt){rt!==Wt&&!L&&(i.stencilMask(Wt),rt=Wt)},setFunc:function(Wt,ee,Tt){(nt!==Wt||St!==ee||_t!==Tt)&&(i.stencilFunc(Wt,ee,Tt),nt=Wt,St=ee,_t=Tt)},setOp:function(Wt,ee,Tt){(Mt!==Wt||Vt!==ee||ie!==Tt)&&(i.stencilOp(Wt,ee,Tt),Mt=Wt,Vt=ee,ie=Tt)},setLocked:function(Wt){L=Wt},setClear:function(Wt){pt!==Wt&&(i.clearStencil(Wt),pt=Wt)},reset:function(){L=!1,rt=null,nt=null,St=null,_t=null,Mt=null,Vt=null,ie=null,pt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,E=null,w=null,x=null,b=new zt(0,0,0),R=0,A=!1,D=null,P=null,O=null,I=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=tt>=1):k.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=tt>=2);let B=null,z={},K=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),X=new Ae().fromArray(K),ut=new Ae().fromArray(ht);function mt(L,rt,nt,St){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(L,Mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(rt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let yt={};yt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ls),st(!1),wt(lc),lt(i.CULL_FACE),at(We);function lt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function G(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Nt(L,rt){return d[L]!==rt?(i.bindFramebuffer(L,rt),d[L]=rt,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ct(L,rt){let nt=p,St=!1;if(L){nt=f.get(rt),nt===void 0&&(nt=[],f.set(rt,nt));let _t=L.textures;if(nt.length!==_t.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=_t.length;Mt<Vt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=_t.length,St=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,St=!0);St&&i.drawBuffers(nt)}function V(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let $={[An]:i.FUNC_ADD,[A1]:i.FUNC_SUBTRACT,[R1]:i.FUNC_REVERSE_SUBTRACT};$[C1]=i.MIN,$[P1]=i.MAX;let Q={[os]:i.ZERO,[I1]:i.ONE,[D1]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[O1]:i.SRC_ALPHA_SATURATE,[jr]:i.DST_COLOR,[Qr]:i.DST_ALPHA,[L1]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[U1]:i.ONE_MINUS_DST_COLOR,[N1]:i.ONE_MINUS_DST_ALPHA,[F1]:i.CONSTANT_COLOR,[B1]:i.ONE_MINUS_CONSTANT_COLOR,[z1]:i.CONSTANT_ALPHA,[k1]:i.ONE_MINUS_CONSTANT_ALPHA};function at(L,rt,nt,St,_t,Mt,Vt,ie,pt,Wt){if(L===We){m===!0&&(G(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),L!==Zo){if(L!==g||Wt!==A){if((v!==An||E!==An)&&(i.blendEquation(i.FUNC_ADD),v=An,E=An),Wt)switch(L){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",L);break}else switch(L){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",L);break}M=null,y=null,w=null,x=null,b.set(0,0,0),R=0,g=L,A=Wt}return}_t=_t||rt,Mt=Mt||nt,Vt=Vt||St,(rt!==v||_t!==E)&&(i.blendEquationSeparate($[rt],$[_t]),v=rt,E=_t),(nt!==M||St!==y||Mt!==w||Vt!==x)&&(i.blendFuncSeparate(Q[nt],Q[St],Q[Mt],Q[Vt]),M=nt,y=St,w=Mt,x=Vt),(ie.equals(b)===!1||pt!==R)&&(i.blendColor(ie.r,ie.g,ie.b,pt),b.copy(ie),R=pt),g=L,A=!1}function ct(L,rt){L.side===xn?G(i.CULL_FACE):lt(i.CULL_FACE);let nt=L.side===$e;rt&&(nt=!nt),st(nt),L.blending===Zs&&L.transparent===!1?at(We):at(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let St=L.stencilWrite;o.setTest(St),St&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function wt(L){L!==E1?(lt(i.CULL_FACE),L!==P&&(L===lc?i.cullFace(i.BACK):L===T1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),P=L}function Bt(L){L!==O&&(H&&i.lineWidth(L),O=L)}function Ut(L,rt,nt){L?(lt(i.POLYGON_OFFSET_FILL),(I!==rt||W!==nt)&&(I=rt,W=nt,a.getReversed()&&(rt=-rt,nt=-nt),i.polygonOffset(rt,nt))):G(i.POLYGON_OFFSET_FILL)}function Xt(L){L?lt(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function ne(L){L===void 0&&(L=i.TEXTURE0+Y-1),B!==L&&(i.activeTexture(L),B=L)}function ue(L,rt,nt){nt===void 0&&(B===null?nt=i.TEXTURE0+Y-1:nt=B);let St=z[nt];St===void 0&&(St={type:void 0,texture:void 0},z[nt]=St),(St.type!==L||St.texture!==rt)&&(B!==nt&&(i.activeTexture(nt),B=nt),i.bindTexture(L,rt||yt[L]),St.type=L,St.texture=rt)}function N(){let L=z[B];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function $t(){try{i.texSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ft(){try{i.texSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function Gt(){try{i.texStorage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function q(){try{i.texImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function dt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ot(L,rt){u[L]!==rt&&(i.pixelStorei(L,rt),u[L]=rt)}function gt(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function vt(L){ut.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ut.copy(L))}function et(L,rt){let nt=c.get(rt);nt===void 0&&(nt=new WeakMap,c.set(rt,nt));let St=nt.get(L);St===void 0&&(St=i.getUniformBlockIndex(rt,L.name),i.uniformBlockBinding(rt,St,St),nt.set(L,St))}function it(L,rt,nt){let _t=c.get(rt).get(L);l[_t]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,nt),l[_t]=nt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,z={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,E=null,w=null,x=null,b=new zt(0,0,0),R=0,A=!1,D=null,P=null,O=null,I=null,W=null,X.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:G,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:V,setBlending:at,setMaterial:ct,setFlipSided:st,setCullFace:wt,setLineWidth:Bt,setPolygonOffset:Ut,setScissorTest:Xt,activeTexture:ne,bindTexture:ue,unbindTexture:N,compressedTexImage2D:ge,compressedTexImage3D:Qt,texImage2D:S,texImage3D:q,pixelStorei:ot,getParameter:dt,updateUBOMapping:et,uniformBlockBinding:it,texStorage2D:Gt,texStorage3D:C,texSubImage2D:$t,texSubImage3D:ft,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ot,scissor:gt,viewport:vt,reset:xt}}function D4(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):Er("canvas")}function v(C,S,q){let dt=1,ot=Gt(C);if((ot.width>q||ot.height>q)&&(dt=q/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let gt=Math.floor(dt*ot.width),vt=Math.floor(dt*ot.height);d===void 0&&(d=g(gt,vt));let et=S?g(gt,vt):d;return et.width=gt,et.height=vt,et.getContext("2d").drawImage(C,0,0,gt,vt),qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+gt+"x"+vt+")."),et}else return"data"in C&&qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,S,q,dt,ot,gt=!1){if(C!==null){if(i[C]!==void 0)return i[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let vt;dt&&(vt=t.get("EXT_texture_norm16"),vt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),q===i.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),S===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),q===i.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),q===i.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),S===i.RGBA){let it=gt?wr:ae.getTransfer(ot);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=it===fe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),q===i.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,S){let q;return C?S===null||S===kn||S===gi?q=i.DEPTH24_STENCIL8:S===Rn?q=i.DEPTH32F_STENCIL8:S===Ks&&(q=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===kn||S===gi?q=i.DEPTH_COMPONENT24:S===Rn?q=i.DEPTH_COMPONENT32F:S===Ks&&(q=i.DEPTH_COMPONENT16),q}function b(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);n.get(C).__ref=S,p.add(S),_.register(C,S,S)}function A(C){let S=n.get(C).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function D(C){O(C.target)}function P(C){I(C.target)}function O(C){C.removeEventListener("dispose",D),A(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",P),A(C),tt(C)}function W(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):O(S))}p.clear(),u.clear()}function Y(C){let S=n.get(C);if(S.__webglInit===void 0)return;let q=C.source,dt=f.get(q);if(dt){let ot=dt[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&H(C),Object.keys(dt).length===0&&f.delete(q)}n.remove(C)}function H(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let q=C.source,dt=f.get(q);delete dt[S.__cacheKey],a.memory.textures--}function tt(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&O(q),C.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let gt=0;gt<S.__webglFramebuffer[ot].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=C.textures;for(let ot=0,gt=dt.length;ot<gt;ot++){let vt=n.get(dt[ot]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(dt[ot])}n.remove(C)}let k=0;function B(){k=0}function z(){return k}function K(C){k=C}function ht(){let C=k;return C>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function X(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ut(C,S){let q=n.get(C);if(C.isVideoTexture&&ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let dt=C.image;if(dt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(q,C,S);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function mt(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ct(q,C,S);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function yt(C,S){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ct(q,C,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function lt(C,S){let q=n.get(C);if(C.version>0&&q.__version!==C.version){st(q,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let G={[wn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Nt={[Oe]:i.NEAREST,[H1]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},Ct={[Y1]:i.NEVER,[bc]:i.ALWAYS,[$1]:i.LESS,[Mc]:i.LEQUAL,[Z1]:i.EQUAL,[Sc]:i.GEQUAL,[J1]:i.GREATER,[K1]:i.NOTEQUAL};function V(C,S){if(S.type===Rn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===Qo||S.magFilter===aa||S.magFilter===zn||S.minFilter===on||S.minFilter===Qo||S.minFilter===aa||S.minFilter===zn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,G[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,G[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,G[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Nt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Nt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Oe||S.minFilter!==aa&&S.minFilter!==zn||S.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(C,S){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),R(S));let dt=S.source,ot=f.get(dt);ot===void 0&&(ot={},f.set(dt,ot));let gt=X(S);if(gt!==C.__cacheKey){ot[gt]===void 0&&(ot[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ot[gt].usedTimes++;let vt=ot[C.__cacheKey];vt!==void 0&&(ot[C.__cacheKey].usedTimes--,vt.usedTimes===0&&H(S)),C.__cacheKey=gt,C.__webglTexture=ot[gt].texture}return q}function Q(C,S,q){return Math.floor(Math.floor(C/q)/S)}function at(C,S,q,dt){let gt=C.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,dt,S.data);else{gt.sort((L,rt)=>L.start-rt.start);let vt=0;for(let L=1;L<gt.length;L++){let rt=gt[vt],nt=gt[L],St=rt.start+rt.count,_t=Q(nt.start,S.width,4),Mt=Q(rt.start,S.width,4);nt.start<=St+1&&_t===Mt&&Q(nt.start+nt.count-1,S.width,4)===_t?rt.count=Math.max(rt.count,nt.start+nt.count-rt.start):(++vt,gt[vt]=nt)}gt.length=vt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,rt=gt.length;L<rt;L++){let nt=gt[L],St=Math.floor(nt.start/4),_t=Math.ceil(nt.count/4),Mt=St%S.width,Vt=Math.floor(St/S.width),ie=_t,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Vt,ie,pt,q,dt,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ct(C,S,q){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let ot=$(C,S),gt=S.source;e.bindTexture(dt,C.__webglTexture,i.TEXTURE0+q);let vt=n.get(gt);if(gt.version!==vt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=ae.getPrimaries(ae.workingColorSpace),Wt=S.colorSpace===xi?null:ae.getPrimaries(S.colorSpace),ee=S.colorSpace===xi||pt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let it=v(S.image,!1,s.maxTextureSize);it=Ot(S,it);let xt=r.convert(S.format,S.colorSpace),L=r.convert(S.type),rt=w(S.internalFormat,xt,L,S.normalized,S.colorSpace,S.isVideoTexture);V(dt,S);let nt,St=S.mipmaps,_t=S.isVideoTexture!==!0,Mt=vt.__version===void 0||ot===!0,Vt=gt.dataReady,ie=b(S,it);if(S.isDepthTexture)rt=x(S.format===Gn,S.type),Mt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,rt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,rt,it.width,it.height,0,xt,L,null));else if(S.isDataTexture)if(St.length>0){_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,St[0].width,St[0].height);for(let pt=0,Wt=St.length;pt<Wt;pt++)nt=St[pt],_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,xt,L,nt.data):e.texImage2D(i.TEXTURE_2D,pt,rt,nt.width,nt.height,0,xt,L,nt.data);S.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,it.width,it.height),Vt&&at(S,it,xt,L)):e.texImage2D(i.TEXTURE_2D,0,rt,it.width,it.height,0,xt,L,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,St[0].width,St[0].height,it.depth);for(let pt=0,Wt=St.length;pt<Wt;pt++)if(nt=St[pt],S.format!==_n)if(xt!==null)if(_t){if(Vt)if(S.layerUpdates.size>0){let ee=Pc(nt.width,nt.height,S.format,S.type);for(let Tt of S.layerUpdates){let xe=nt.data.subarray(Tt*ee/nt.data.BYTES_PER_ELEMENT,(Tt+1)*ee/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Tt,nt.width,nt.height,1,xt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,it.depth,xt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,rt,nt.width,nt.height,it.depth,0,nt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,nt.width,nt.height,it.depth,xt,L,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,rt,nt.width,nt.height,it.depth,0,xt,L,nt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,St[0].width,St[0].height);for(let pt=0,Wt=St.length;pt<Wt;pt++)nt=St[pt],S.format!==_n?xt!==null?_t?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,xt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,rt,nt.width,nt.height,0,nt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,nt.width,nt.height,xt,L,nt.data):e.texImage2D(i.TEXTURE_2D,pt,rt,nt.width,nt.height,0,xt,L,nt.data)}else if(S.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,it.width,it.height,it.depth),Vt)if(S.layerUpdates.size>0){let pt=Pc(it.width,it.height,S.format,S.type);for(let Wt of S.layerUpdates){let ee=it.data.subarray(Wt*pt/it.data.BYTES_PER_ELEMENT,(Wt+1)*pt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,it.width,it.height,1,xt,L,ee)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,L,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,it.width,it.height,it.depth,0,xt,L,it.data);else if(S.isData3DTexture)_t?(Mt&&e.texStorage3D(i.TEXTURE_3D,ie,rt,it.width,it.height,it.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,L,it.data)):e.texImage3D(i.TEXTURE_3D,0,rt,it.width,it.height,it.depth,0,xt,L,it.data);else if(S.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(i.TEXTURE_2D,ie,rt,it.width,it.height);else{let pt=it.width,Wt=it.height;for(let ee=0;ee<ie;ee++)e.texImage2D(i.TEXTURE_2D,ee,rt,pt,Wt,0,xt,L,null),pt>>=1,Wt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),it.parentNode!==pt){pt.appendChild(it),u.add(S),pt.onpaint=Wt=>{let ee=Wt.changedElements;for(let Tt of u)ee.includes(Tt.image)&&(Tt.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let ee=i.RGBA,Tt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Tt,xe,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(_t&&Mt){let pt=Gt(St[0]);e.texStorage2D(i.TEXTURE_2D,ie,rt,pt.width,pt.height)}for(let pt=0,Wt=St.length;pt<Wt;pt++)nt=St[pt],_t?Vt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,xt,L,nt):e.texImage2D(i.TEXTURE_2D,pt,rt,xt,L,nt);S.generateMipmaps=!1}else if(_t){if(Mt){let pt=Gt(it);e.texStorage2D(i.TEXTURE_2D,ie,rt,pt.width,pt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,L,it)}else e.texImage2D(i.TEXTURE_2D,0,rt,xt,L,it);M(S)&&S.mipmapsAutoUpdate===!0&&y(dt),vt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function st(C,S,q){if(S.image.length!==6)return;let dt=$(C,S),ot=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let gt=n.get(ot);if(ot.version!==gt.__version||dt===!0){e.activeTexture(i.TEXTURE0+q);let vt=ae.getPrimaries(ae.workingColorSpace),et=S.colorSpace===xi?null:ae.getPrimaries(S.colorSpace),it=S.colorSpace===xi||vt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,rt=[];for(let Tt=0;Tt<6;Tt++)!xt&&!L?rt[Tt]=v(S.image[Tt],!0,s.maxCubemapSize):rt[Tt]=L?S.image[Tt].image:S.image[Tt],rt[Tt]=Ot(S,rt[Tt]);let nt=rt[0],St=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),Mt=w(S.internalFormat,St,_t,S.normalized,S.colorSpace),Vt=S.isVideoTexture!==!0,ie=gt.__version===void 0||dt===!0,pt=ot.dataReady,Wt=b(S,nt);V(i.TEXTURE_CUBE_MAP,S);let ee;if(S.isDepthTexture){if(Mt=x(S.format===Gn,S.type),ie)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,nt.width,nt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,nt.width,nt.height,0,St,_t,null)}else if(xt){Vt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,nt.width,nt.height);for(let Tt=0;Tt<6;Tt++){ee=rt[Tt].mipmaps;for(let xe=0;xe<ee.length;xe++){let Ge=ee[xe];S.format!==_n?St!==null?Vt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,0,0,Ge.width,Ge.height,St,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,Mt,Ge.width,Ge.height,0,Ge.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,0,0,Ge.width,Ge.height,St,_t,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe,Mt,Ge.width,Ge.height,0,St,_t,Ge.data)}}}else{if(ee=S.mipmaps,Vt&&ie){ee.length>0&&Wt++;let Tt=Gt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(L){Vt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt[Tt].width,rt[Tt].height,St,_t,rt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,rt[Tt].width,rt[Tt].height,0,St,_t,rt[Tt].data);for(let xe=0;xe<ee.length;xe++){let Ai=ee[xe].image[Tt].image;Vt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,0,0,Ai.width,Ai.height,St,_t,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,Mt,Ai.width,Ai.height,0,St,_t,Ai.data)}}else{Vt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,St,_t,rt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,St,_t,rt[Tt]);for(let xe=0;xe<ee.length;xe++){let Ge=ee[xe];Vt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,0,0,St,_t,Ge.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,xe+1,Mt,St,_t,Ge.image[Tt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),gt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function wt(C,S,q,dt,ot,gt){let vt=r.convert(q.format,q.colorSpace),et=r.convert(q.type),it=w(q.internalFormat,vt,et,q.normalized,q.colorSpace),xt=n.get(S),L=n.get(q);if(L.__renderTarget=S,!xt.__hasExternalTextures){let rt=Math.max(1,S.width>>gt),nt=Math.max(1,S.height>>gt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,gt,it,rt,nt,S.depth,0,vt,et,null):e.texImage2D(ot,gt,it,rt,nt,0,vt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ot,L.__webglTexture,0,$t(S)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ot,L.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(C,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let dt=S.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,gt=x(S.stencilBuffer,ot),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(S),gt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{let dt=S.textures;for(let ot=0;ot<dt.length;ot++){let gt=dt[ot],vt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),it=w(gt.internalFormat,vt,et,gt.normalized,gt.colorSpace);ft(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t(S),it,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t(S),it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,S,q){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(S.depthTexture);ot.__renderTarget=S;let gt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!ot.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),dt?lt(S.depthTexture,0):ut(S.depthTexture,0);let vt=ot.__webglTexture,et=$t(S),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=S.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===hi)ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,vt,0);else if(S.depthTexture.format===Gn)ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(C){let S=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=dt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let dt=0;dt<6;dt++)Ut(S.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],C,0):Ut(S.__webglFramebuffer,C,0);else if(q){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Bt(S.__webglDepthbuffer[dt],C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,gt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Bt(S.__webglDepthbuffer,C,!1);else{let ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(C,S,q){let dt=n.get(C);S!==void 0&&wt(dt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xt(C)}function ue(C){let S=C.texture,q=n.get(C),dt=n.get(S);C.addEventListener("dispose",P),R(C);let ot=C.textures,gt=C.isWebGLCubeRenderTarget===!0,vt=ot.length>1;if(vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),gt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let it=0;it<S.mipmaps.length;it++)q.__webglFramebuffer[et][it]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(vt)for(let et=0,it=ot.length;et<it;et++){let xt=n.get(ot[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<ot.length;et++){let it=ot[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);let xt=r.convert(it.format,it.colorSpace),L=r.convert(it.type),rt=w(it.internalFormat,xt,L,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),nt=$t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),V(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)wt(q.__webglFramebuffer[et][it],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else wt(q.__webglFramebuffer[et],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let et=0,it=ot.length;et<it;et++){let xt=ot[et],L=n.get(xt),rt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,L.__webglTexture),V(rt,xt),wt(q.__webglFramebuffer,C,xt,i.COLOR_ATTACHMENT0+et,rt,0),M(xt)&&y(rt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,dt.__webglTexture),V(et,S),S.mipmaps.length>0)for(let it=0;it<S.mipmaps.length;it++)wt(q.__webglFramebuffer[it],C,S,i.COLOR_ATTACHMENT0,et,it);else wt(q.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,et,0);M(S)?y(et):S.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Xt(C)}function N(C){let S=C.textures;for(let q=0,dt=S.length;q<dt;q++){let ot=S[q];if(M(ot)&&ot.mipmapsAutoUpdate===!0){let gt=E(C),vt=n.get(ot).__webglTexture;e.bindTexture(gt,vt),y(gt),e.unbindTexture()}}}let ge=[];function Qt(C){if(C.samples>0){if(ft(C)===!1){let S=C.textures,q=C.width,dt=C.height,ot=i.COLOR_BUFFER_BIT,gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),et=S.length>1;if(et)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let L=n.get(S[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,q,dt,0,0,q,dt,ot,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ge.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let L=n.get(S[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function $t(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ot(C,S){let q=C.colorSpace,dt=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==br&&q!==xi&&(ae.getTransfer(q)===fe?(dt!==_n||ot!==en)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",q)),S}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=B,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=ut,this.setTexture2DArray=mt,this.setTexture3D=yt,this.setTextureCube=lt,this.rebindTextures=ne,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ft,this.dispose=W}function L4(i,t){function e(n,s=xi){let r,a=ae.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===t0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===e0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ne)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===yc)return i.RGB;if(n===_n)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===n0)return i.RED;if(n===i0)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===s0)return i.RG_INTEGER;if(n===r0)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===a0||n===o0||n===l0||n===c0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===a0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===o0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===l0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===c0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===h0||n===u0||n===d0||n===f0||n===p0||n===ua||n===m0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===h0||n===u0)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===d0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===f0)return r.COMPRESSED_R11_EAC;if(n===p0)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===m0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===g0||n===x0||n===_0||n===v0||n===y0||n===M0||n===S0||n===b0||n===w0||n===E0||n===T0||n===A0||n===R0||n===C0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===g0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===x0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===v0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===y0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===M0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===S0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===b0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===w0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===E0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===T0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===A0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===R0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===C0)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===P0||n===I0||n===D0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===P0)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===I0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===D0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===L0||n===N0||n===da||n===U0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===L0)return r.COMPRESSED_RED_RGTC1_EXT;if(n===N0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===U0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U4=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:N4,fragmentShader:U4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Wc,g={},v=e.getContextAttributes(),M=null,y=null,E=[],w=[],x=new It,b=null,R=null,A=new Ye;A.viewport=new Ae;let D=new Ye;D.viewport=new Ae;let P=[A,D],O=new qo,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ut=E[X];return ut===void 0&&(ut=new Fs,E[X]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(X){let ut=E[X];return ut===void 0&&(ut=new Fs,E[X]=ut),ut.getGripSpace()},this.getHand=function(X){let ut=E[X];return ut===void 0&&(ut=new Fs,E[X]=ut),ut.getHandSpace()};function Y(X){let ut=w.indexOf(X.inputSource);if(ut===-1)return;let mt=E[ut];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||a),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let X=0;X<E.length;X++){let ut=w[X];ut!==null&&(w[X]=null,E[X].disconnect(ut))}I=null,W=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,yt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Gn:hi,yt=v.stencil?gi:kn);let G={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(G),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Re(d.textureWidth,d.textureHeight,{format:_n,type:en,depthTexture:new Bn(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Re(f.framebufferWidth,f.framebufferHeight,{format:_n,type:en,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(X){for(let ut=0;ut<X.removed.length;ut++){let mt=X.removed[ut],yt=w.indexOf(mt);yt>=0&&(w[yt]=null,E[yt].disconnect(mt))}for(let ut=0;ut<X.added.length;ut++){let mt=X.added[ut],yt=w.indexOf(mt);if(yt===-1){for(let G=0;G<E.length;G++)if(G>=w.length){w.push(mt),yt=G;break}else if(w[G]===null){w[G]=mt,yt=G;break}if(yt===-1)break}let lt=E[yt];lt&&lt.connect(mt)}}function k(X,ut){ut===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ut.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ut=X.near,mt=X.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),O.near=D.near=A.near=ut,O.far=D.far=A.far=mt,(I!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,W=O.far),O.layers.mask=X.layers.mask|6,A.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let yt=X.parent,lt=O.cameras;k(O,yt);for(let G=0;G<lt.length;G++)k(lt[G],yt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),B(X,O,yt)};function B(X,ut,mt){mt===null?X.matrix.copy(ut.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ut.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ut.projectionMatrix),X.projectionMatrixInverse.copy(ut.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return g[X]};let z=null;function K(X,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let yt=!1;mt.length!==O.cameras.length&&(O.cameras.length=0,yt=!0);for(let Ct=0;Ct<mt.length;Ct++){let V=mt[Ct],$=null;if(f!==null)$=f.getViewport(V);else{let at=u.getViewSubImage(d,V);$=at.viewport,Ct===0&&(t.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(y))}let Q=P[Ct];Q===void 0&&(Q=new Ye,Q.layers.enable(Ct),Q.viewport=new Ae,P[Ct]=Q),Q.matrix.fromArray(V.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(V.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set($.x,$.y,$.width,$.height),Ct===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),yt===!0&&O.cameras.push(Q)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Ct=u.getDepthInformation(mt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Ct=0;Ct<mt.length;Ct++){let V=mt[Ct].camera;if(V){let $=g[V];$||($=new Or,g[V]=$);let Q=u.getCameraImage(V);$.sourceTexture=Q}}}}for(let mt=0;mt<E.length;mt++){let yt=w[mt],lt=E[mt];yt!==null&&lt!==void 0&&lt.update(yt,ut,c||a)}z&&z(X,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let ht=new Du;ht.setAnimationLoop(K),this.setAnimationLoop=function(X){z=X},this.dispose=function(){}}},O4=new oe,Vu=new Yt;Vu.set(-1,0,0,0,1,0,0,0,1);function F4(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ac(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(O4.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B4(i,t,e,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let M=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let b=y[w];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],w,R,E);else h(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,E){if(d(v,M,y,E)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],D=_(A,!0);u(A,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,E){let w=v.value,x=M+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let b=E[x],R=!1;for(let A=0;A<w.length;A++)f(w[A],b,A)===!0&&(R=!0);return R}return f(w,E,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let E=M[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,E=16;for(let x=0,b=M.length;x<b;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,D=R.length;A<D;A++){let P=R[A],O=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(M[x])||Array.isArray(P.value),W=y;for(let H=0,tt=O.length;H<tt;H++){let k=O[H],B=_(k,I),z=y%E,K=z%B.boundary,ht=z+K;y+=K,ht!==0&&E-ht<B.storage&&(y+=E-ht),H===0&&(W=y),y+=B.storage}let Y=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Y((y-W)/Float32Array.BYTES_PER_ELEMENT),P.__offset=W}}let w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var z4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function k4(){return Kn===null&&(Kn=new di(z4,16,16,ki,Ne),Kn.name="DFG_LUT",Kn.minFilter=on,Kn.magFilter=on,Kn.wrapS=qn,Kn.wrapT=qn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var B0=class{constructor(t={}){let{canvas:e=j1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=en}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([r0,s0,i0]),g=new Set([en,kn,Ks,gi,t0,e0]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,P=null,O=null,I=null,W=null;this._outputColorSpace=an;let Y=0,H=0,tt=null,k=-1,B=null,z=new Ae,K=new Ae,ht=null,X=new zt(0),ut=0,mt=e.width,yt=e.height,lt=1,G=null,Nt=null,Ct=new Ae(0,0,mt,yt),V=new Ae(0,0,mt,yt),$=!1,Q=new Ui,at=new Ro,ct=!1,st=!1,wt=new oe,Bt=new F,Ut=new Ae,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ue(){return tt===null?lt:1}let N=n;function ge(T,U){return e.getContext(T,U)}let Qt,$t,ft,ye,Ot,Gt,C,S,q,dt,ot,gt,vt,et,it,xt,L,rt,nt,St,_t,Mt,Vt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){let U="webgl2";if(N=ge(U,T),N===null)throw ge(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Zt("WebGLRenderer: "+T.message),T}function ie(){Qt=new K5(N),Qt.init(),_t=new L4(N,Qt),$t=new k5(N,Qt,t,_t),ft=new I4(N,Qt),$t.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),O=N.createFramebuffer(),I=N.createFramebuffer(),W=N.createFramebuffer(),ye=new t3(N),Ot=new x4,Gt=new D4(N,Qt,ft,Ot,$t,_t,ye),C=new J5(A),S=new n2(N),Mt=new B5(N,S),q=new Q5(N,S,ye,Mt),dt=new n3(N,q,S,Mt,ye),rt=new e3(N,$t,Gt),it=new G5(Ot),ot=new g4(A,C,Qt,$t,Mt,it),gt=new F4(A,Ot),vt=new v4,et=new E4(Qt),L=new F5(A,C,ft,dt,p,l),xt=new P4(A,dt,$t),Vt=new B4(N,ye,$t,ft),nt=new z5(N,Qt,ye),St=new j5(N,Qt,ye),ye.programs=ot.programs,A.capabilities=$t,A.extensions=Qt,A.properties=Ot,A.renderLists=vt,A.shadowMap=xt,A.state=ft,A.info=ye}_!==en&&(R=new s3(_,e.width,e.height,o,s,r));let pt=new Xc(A,N);this.xr=pt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=Qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(T){T!==void 0&&(lt=T,this.setSize(mt,yt,!1))},this.getSize=function(T){return T.set(mt,yt)},this.setSize=function(T,U,j=!0){if(pt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=T,yt=U,e.width=Math.floor(T*lt),e.height=Math.floor(U*lt),j===!0&&(e.style.width=T+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(mt*lt,yt*lt).floor()},this.setDrawingBufferSize=function(T,U,j){mt=T,yt=U,lt=j,e.width=Math.floor(T*j),e.height=Math.floor(U*j),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(_===en){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,U,j,Z){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,U,j,Z),ft.viewport(z.copy(Ct).multiplyScalar(ue()).round())},this.getScissor=function(T){return T.copy(V)},this.setScissor=function(T,U,j,Z){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,U,j,Z),ft.scissor(K.copy(V).multiplyScalar(ue()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){ft.setScissorTest($=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){Nt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,j=!0){let Z=0;if(T){let J=!1;if(tt!==null){let Et=tt.texture.format;J=m.has(Et)}if(J){let Et=tt.texture.type,Pt=g.has(Et),bt=L.getClearColor(),Rt=L.getClearAlpha(),Ft=bt.r,jt=bt.g,le=bt.b;Pt?(v[0]=Ft,v[1]=jt,v[2]=le,v[3]=Rt,N.clearBufferuiv(N.COLOR,0,v)):(M[0]=Ft,M[1]=jt,M[2]=le,M[3]=Rt,N.clearBufferiv(N.COLOR,0,M))}else Z|=N.COLOR_BUFFER_BIT}U&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L.dispose(),vt.dispose(),et.dispose(),Gt.dispose(),Ot.dispose(),C.dispose(),dt.dispose(),q.dispose(),Mt.dispose(),Vt.dispose(),ot.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Uh),pt.removeEventListener("sessionend",Oh),$i.stop()};function Wt(T){T.preventDefault(),Ec("WebGLRenderer: Context Lost."),D=!0}function ee(){Ec("WebGLRenderer: Context Restored."),D=!1;let T=ye.autoReset,U=xt.enabled,j=xt.autoUpdate,Z=xt.needsUpdate,J=xt.type;ie(),ye.autoReset=T,xt.enabled=U,xt.autoUpdate=j,xt.needsUpdate=Z,xt.type=J}function Tt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xe(T){let U=T.target;U.removeEventListener("dispose",xe),Ge(U)}function Ge(T){Ai(T),Ot.remove(T)}function Ai(T){let U=Ot.get(T).programs;U!==void 0&&(U.forEach(function(j){ot.releaseProgram(j)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,j,Z,J,Et){U===null&&(U=Xt);let Pt=J.isMesh&&J.matrixWorld.determinantAffine()<0,bt=Hd(T,U,j,Z,J);ft.setMaterial(Z,Pt);let Rt=j.index,Ft=1;if(Z.wireframe===!0){if(Rt=q.getWireframeAttribute(j),Rt===void 0)return;Ft=2}let jt=j.drawRange,le=j.attributes.position,Dt=jt.start*Ft,ce=(jt.start+jt.count)*Ft;Et!==null&&(Dt=Math.max(Dt,Et.start*Ft),ce=Math.min(ce,(Et.start+Et.count)*Ft)),Rt!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,Rt.count)):le!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,le.count));let Fe=ce-Dt;if(Fe<0||Fe===1/0)return;Mt.setup(J,Z,bt,j,Rt);let be,Me=nt;if(Rt!==null&&(be=S.get(Rt),Me=St,Me.setIndex(be)),J.isMesh)Z.wireframe===!0?(ft.setLineWidth(Z.wireframeLinewidth*ue()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if(J.isLine){let Ke=Z.linewidth;Ke===void 0&&(Ke=1),ft.setLineWidth(Ke*ue()),J.isLineSegments?Me.setMode(N.LINES):J.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else J.isPoints?Me.setMode(N.POINTS):J.isSprite&&Me.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Me.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ke=J._multiDrawStarts,Lt=J._multiDrawCounts,rn=J._multiDrawCount,pe=Rt?S.get(Rt).bytesPerElement:1,Zi=Ot.get(Z).currentProgram.getUniforms();for(let Qe=0;Qe<rn;Qe++)Zi.setValue(N,"_gl_DrawID",Qe),Me.render(Ke[Qe]/pe,Lt[Qe])}else if(J.isInstancedMesh)Me.renderInstances(Dt,Fe,J.count);else if(j.isInstancedBufferGeometry){let Ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lt=Math.min(j.instanceCount,Ke);Me.renderInstances(Dt,Fe,Lt)}else Me.render(Dt,Fe)};function Nh(T,U,j,Z){P!==null&&T.isNodeMaterial&&P.setObject(Z,T),ct===!0&&it.setState(T,j,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=$e,T.needsUpdate=!0,fr(T,U,Z),T.side=zi,T.needsUpdate=!0,fr(T,U,Z),T.side=xn):fr(T,U,Z)}this.compile=function(T,U,j=null){j===null&&(j=T),P!==null&&P.renderStart(T,U,j),w=et.get(j),w.init(U),b.push(w),j.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),T!==j&&T.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),st=this.localClippingEnabled,ct=it.init(this.clippingPlanes,st),ct===!0&&it.setGlobalState(this.clippingPlanes,U),P!==null&&xt.render(w.state.shadowsArray,j,U);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Et=J.material;if(Et)if(Array.isArray(Et))for(let Pt=0;Pt<Et.length;Pt++){let bt=Et[Pt];Nh(bt,j,U,J),Z.add(bt)}else Nh(Et,j,U,J),Z.add(Et)}),w=b.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(T,U,j=null){let Z=this.compile(T,U,j);return new Promise(J=>{function Et(){if(Z.forEach(function(Pt){let Rt=Ot.get(Pt).currentProgram;(Rt===void 0||Rt.isReady())&&Z.delete(Pt)}),Z.size===0){J(T);return}setTimeout(Et,10)}Qt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let wl=null;function Gd(T){wl&&wl(T)}function Uh(){$i.stop()}function Oh(){$i.start()}let $i=new Du;$i.setAnimationLoop(Gd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(T){wl=T,pt.setAnimationLoop(T),T===null?$i.stop():$i.start()},pt.addEventListener("sessionstart",Uh),pt.addEventListener("sessionend",Oh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(T,U);let j=pt.enabled===!0&&pt.isPresenting===!0,Z=R!==null&&(tt===null||j)&&R.begin(A,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(U),U=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,tt),w=et.get(T,b.length),w.init(U),w.state.textureUnits=Gt.getTextureUnits(),b.push(w),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?at.setFromArrayCamera(U):Q.setFromProjectionMatrix(wt,bn,U.reversedDepth),st=this.localClippingEnabled,ct=it.init(this.clippingPlanes,st),E=vt.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&El(Pt,U,-1/0,A.sortObjects)}El(T,U,0,A.sortObjects),E.finish(),P!==null&&P.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(G,Nt),ne=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ne&&L.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&it.beginShadows();let J=w.state.shadowsArray;if(xt.render(J,T,U),ct===!0&&it.endShadows(),(Z&&R.hasRenderPass())===!1){let Pt=E.opaque,bt=E.transmissive;if(w.setupLights(),U.isArrayCamera){let Rt=U.cameras;if(bt.length>0)for(let Ft=0,jt=Rt.length;Ft<jt;Ft++){let le=Rt[Ft];Bh(Pt,bt,T,le)}ne&&L.render(T);for(let Ft=0,jt=Rt.length;Ft<jt;Ft++){let le=Rt[Ft];Fh(E,T,le,le.viewport)}}else bt.length>0&&Bh(Pt,bt,T,U),ne&&L.render(T),Fh(E,T,U)}tt!==null&&H===0&&(Gt.updateMultisampleRenderTarget(tt),Gt.updateRenderTargetMipmap(tt)),Z&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),Mt.resetDefaultState(),k=-1,B=null,b.pop(),b.length>0?(w=b[b.length-1],Gt.setTextureUnits(w.state.textureUnits),ct===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,P!==null&&P.renderEnd()};function El(T,U,j,Z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Pt=U.isArrayCamera?at:Q;if(!T.frustumCulled||T.intersectsFrustum(Pt)){Z&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(wt);let bt=dt.update(T),Rt=T.material;Rt.visible&&E.push(T,bt,Rt,j,Ut.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=U.isArrayCamera?at:Q;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let bt=dt.update(T),Rt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ut.copy(bt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(wt)),Array.isArray(Rt)){let Ft=bt.groups;for(let jt=0,le=Ft.length;jt<le;jt++){let Dt=Ft[jt],ce=Rt[Dt.materialIndex];ce&&ce.visible&&E.push(T,bt,ce,j,Ut.z,Dt,U)}}else Rt.visible&&E.push(T,bt,Rt,j,Ut.z,null,U)}}}let Et=T.children;for(let Pt=0,bt=Et.length;Pt<bt;Pt++)El(Et[Pt],U,j,Z)}function Fh(T,U,j,Z){let{opaque:J,transmissive:Et,transparent:Pt}=T;w.setupLightsView(j),ct===!0&&it.setGlobalState(A.clippingPlanes,j),Z&&ft.viewport(z.copy(Z)),J.length>0&&Ba(J,U,j),Et.length>0&&Ba(Et,U,j),Pt.length>0&&Ba(Pt,U,j),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Bh(T,U,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Dt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Re(1,1,{generateMipmaps:!0,type:Dt?Ne:en,minFilter:zn,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Et=w.state.transmissionRenderTarget[Z.id],Pt=Z.viewport||z;Et.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Rt=A.getActiveCubeFace(),Ft=A.getActiveMipmapLevel();A.setRenderTarget(Et),A.getClearColor(X),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),ne&&L.render(j);let jt=A.toneMapping;A.toneMapping=Jn;let le=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),ct===!0&&it.setGlobalState(A.clippingPlanes,Z),Ba(T,j,Z),Gt.updateMultisampleRenderTarget(Et),Gt.updateRenderTargetMipmap(Et),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,Fe=U.length;ce<Fe;ce++){let be=U[ce],{object:Me,geometry:Ke,material:Lt,group:rn}=be;if(Lt.side===xn&&Me.layers.test(Z.layers)){let pe=Lt.side;Lt.side=$e,Lt.needsUpdate=!0,zh(Me,j,Z,Ke,Lt,rn),Lt.side=pe,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Gt.updateMultisampleRenderTarget(Et),Gt.updateRenderTargetMipmap(Et))}A.setRenderTarget(bt,Rt,Ft),A.setClearColor(X,ut),le!==void 0&&(Z.viewport=le),A.toneMapping=jt}function Ba(T,U,j){let Z=U.isScene===!0?U.overrideMaterial:null;for(let J=0,Et=T.length;J<Et;J++){let Pt=T[J],{object:bt,geometry:Rt,group:Ft}=Pt,jt=Pt.material;jt.allowOverride===!0&&Z!==null&&(jt=Z),bt.layers.test(j.layers)&&zh(bt,U,j,Rt,jt,Ft)}}function zh(T,U,j,Z,J,Et){P!==null&&J.isNodeMaterial&&P.setObject(T,J),T.onBeforeRender(A,U,j,Z,J,Et),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(A,U,j,Z,T,Et),J.transparent===!0&&J.side===xn&&J.forceSinglePass===!1?(J.side=$e,J.needsUpdate=!0,A.renderBufferDirect(j,U,Z,J,T,Et),J.side=zi,J.needsUpdate=!0,A.renderBufferDirect(j,U,Z,J,T,Et),J.side=xn):A.renderBufferDirect(j,U,Z,J,T,Et),T.onAfterRender(A,U,j,Z,J,Et)}function kh(T){let U=0;for(let j of T)j.texture!==null&&U++;return U}function fr(T,U,j){U.isScene!==!0&&(U=Xt);let Z=Ot.get(T),J=w.state.lights,Et=w.state.shadowsArray,Pt=J.state.version,bt=ot.getParameters(T,J.state,Et,U,j,w.state.lightProbeGridArray),Rt=ot.getProgramCacheKey(bt),Ft=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,Z.fog=U.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=C.get(T.envMap||Z.environment,jt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",xe),Ft=new Map,Z.programs=Ft,Z.programVariants=new Map);let le=Ft.get(Rt);if(le!==void 0){if(Z.currentProgram===le&&Z.lightsStateVersion===Pt)return Vh(T,bt),le}else bt.uniforms=ot.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,j,bt),T.onBeforeCompile(bt,A),le=ot.acquireProgram(bt,Rt),Ft.set(Rt,le),Z.uniforms=bt.uniforms;let Dt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=it.uniform),Vh(T,bt),Z.needsLights=Xd(T),Z.lightsStateVersion=Pt,Z.needsLights&&(Dt.ambientLightColor.value=J.state.ambient,Dt.lightProbe.value=J.state.probe,Dt.sunLights.value=J.state.sun,Dt.sunLightShadows.value=J.state.sunShadow,Dt.directionalLights.value=J.state.directional,Dt.directionalLightShadows.value=J.state.directionalShadow,Dt.spotLights.value=J.state.spot,Dt.spotLightShadows.value=J.state.spotShadow,Dt.rectAreaLights.value=J.state.rectArea,Dt.ltc_1.value=J.state.rectAreaLTC1,Dt.ltc_2.value=J.state.rectAreaLTC2,Dt.pointLights.value=J.state.point,Dt.pointLightShadows.value=J.state.pointShadow,Dt.hemisphereLights.value=J.state.hemi,Dt.sunShadowMatrix.value=J.state.sunShadowMatrix,Dt.sunShadowCascade.value=J.state.sunShadowCascade,Dt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Dt.spotLightMatrix.value=J.state.spotLightMatrix,Dt.spotLightMap.value=J.state.spotLightMap,Dt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=kh(w.state.lightProbeGridArray),Z.currentProgram=le,Z.uniformsList=null,le}function Vd(T,U,j,Z,J){let Et=Ot.get(T),Pt=Et.currentProgram.id+","+Z+","+J,bt=Et.programVariants.get(Pt);return bt===void 0?(bt=fr(T,U,j),Et.programVariants.set(Pt,bt)):(Et.currentProgram=bt,Et.uniformsList=null,Et.outputColorSpace=Z,Et.toneMapping=J),bt}function Gh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Vh(T,U){let j=Ot.get(T);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Hd(T,U,j,Z,J){U.isScene!==!0&&(U=Xt),Gt.resetTextureUnits();let Et=U.fog,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?U.environment:null,bt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ae.workingColorSpace,Rt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ft=C.get(Z.envMap||Pt,Rt),jt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,le=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!j.morphAttributes.position,ce=!!j.morphAttributes.normal,Fe=!!j.morphAttributes.color,be=Jn;Z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(be=A.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ke=Me!==void 0?Me.length:0,Lt=Ot.get(Z),rn=w.state.lights;if(ct===!0&&(st===!0||T!==B)){let Ie=T===B&&Z.id===k;it.setState(Z,T,Ie)}let pe=!1,Zi=!1;Z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==rn.state.version||J.isBatchedMesh&&Lt.batching===!1||!J.isBatchedMesh&&Lt.batching===!0||J.isBatchedMesh&&Lt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Lt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Lt.instancing===!1||!J.isInstancedMesh&&Lt.instancing===!0||J.isSkinnedMesh&&Lt.skinning===!1||!J.isSkinnedMesh&&Lt.skinning===!0||J.isInstancedMesh&&Lt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Lt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Lt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Lt.instancingMorph===!1&&J.morphTexture!==null||Lt.envMap!==Ft||Z.fog===!0&&Lt.fog!==Et||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==it.numPlanes||Lt.numIntersection!==it.numIntersection)||Lt.vertexAlphas!==jt||Lt.vertexTangents!==le||Lt.morphTargets!==Dt||Lt.morphNormals!==ce||Lt.morphColors!==Fe||Lt.morphTargetsCount!==Ke||Lt.numLightProbeGrids!==kh(w.state.lightProbeGridArray)?pe=!0:(Lt.outputColorSpace!==bt||Lt.toneMapping!==be)&&(Zi=!0):(pe=!0,Lt.__version=Z.version);let Qe=Lt.currentProgram;(pe===!0||Zi===!0)&&(Qe=Zi===!0?Vd(Z,U,J,bt,be):fr(Z,U,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,Qe,Lt));let za=!1,Ri=!1,Ji=!1,de=Qe.getUniforms(),qe=Lt.uniforms;if(ft.useProgram(Qe.program)&&(za=!0,Ri=!0,Ji=!0),Z.id!==k&&(k=Z.id,Ri=!0),za||B!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(N,"projectionMatrix",T.projectionMatrix),de.setValue(N,"viewMatrix",T.matrixWorldInverse);let Ve=de.map.cameraPosition;Ve!==void 0&&Ve.setValue(N,Bt.setFromMatrixPosition(T.matrixWorld)),$t.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&de.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Ri=!0,Ji=!0)}if(Lt.needsLights&&(rn.state.sunShadowMap.length>0&&de.setValue(N,"sunShadowMap",rn.state.sunShadowMap,Gt),rn.state.directionalShadowMap.length>0&&de.setValue(N,"directionalShadowMap",rn.state.directionalShadowMap,Gt),rn.state.spotShadowMap.length>0&&de.setValue(N,"spotShadowMap",rn.state.spotShadowMap,Gt),rn.state.pointShadowMap.length>0&&de.setValue(N,"pointShadowMap",rn.state.pointShadowMap,Gt)),J.isSkinnedMesh){de.setOptional(N,J,"bindMatrix"),de.setOptional(N,J,"bindMatrixInverse");let Ie=J.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),de.setValue(N,"boneTexture",Ie.boneTexture,Gt))}J.isBatchedMesh&&(de.setOptional(N,J,"batchingTexture"),de.setValue(N,"batchingTexture",J._matricesTexture,Gt),de.setOptional(N,J,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",J._indirectTexture,Gt),de.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",J._colorsTexture,Gt));let In=j.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&rt.update(J,j,Qe),(Ri||Lt.receiveShadow!==J.receiveShadow)&&(Lt.receiveShadow=J.receiveShadow,de.setValue(N,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&U.environment!==null&&(qe.envMapIntensity.value=U.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=k4()),Ri){if(de.setValue(N,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&Wd(qe,Ji),Et&&Z.fog===!0&&gt.refreshFogUniforms(qe,Et),gt.refreshMaterialUniforms(qe,Z,lt,yt,w.state.transmissionRenderTarget[T.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=y,Ve=0;for(let ii of w.state.lightProbeGridArray)ii.texture!==null&&(Ie.textures[Ve]=ii.texture,Ie.min[Ve]=ii.boundingBox.min,Ie.max[Ve]=ii.boundingBox.max,Ie.resolution[Ve]=ii.resolution,Ve++);for(let ii in Ie)Ie[ii].length=Ve;qe.probesSH.value=Ie.textures,qe.probesMin.value=Ie.min,qe.probesMax.value=Ie.max,qe.probesResolution.value=Ie.resolution}Qs.upload(N,Gh(Lt),qe,Gt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Qs.upload(N,Gh(Lt),qe,Gt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&de.setValue(N,"center",J.center),de.setValue(N,"modelViewMatrix",J.modelViewMatrix),de.setValue(N,"normalMatrix",J.normalMatrix),de.setValue(N,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ie=Z.uniformsGroups;for(let Ve=0,ii=Ie.length;Ve<ii;Ve++){let Wh=Ie[Ve];Vt.update(Wh,Qe),Vt.bind(Wh,Qe)}}return Qe}function Wd(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,U,j){let Z=Ot.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=U,Ot.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let j=Ot.get(T);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,j=0){tt=T,Y=U,H=j;let Z=null,J=!1,Et=!1;if(T){let bt=Ot.get(T);if(bt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,bt.__webglFramebuffer),z.copy(T.viewport),K.copy(T.scissor),ht=T.scissorTest,ft.viewport(z),ft.scissor(K),ft.setScissorTest(ht),k=-1;return}else if(bt.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Gt.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(bt.__boundDepthTexture!==jt){if(jt!==null&&Ot.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Et=!0);let Ft=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?Z=Ft[U][j]:Z=Ft[U],J=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?Z=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?Z=Ft[j]:Z=Ft,z.copy(T.viewport),K.copy(T.scissor),ht=T.scissorTest}else z.copy(Ct).multiplyScalar(lt).floor(),K.copy(V).multiplyScalar(lt).floor(),ht=$;if(j!==0&&(Z=O),ft.bindFramebuffer(N.FRAMEBUFFER,Z)&&ft.drawBuffers(T,Z),ft.viewport(z),ft.scissor(K),ft.setScissorTest(ht),J){let bt=Ot.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,j)}else if(Et){let bt=U;for(let Rt=0;Rt<T.textures.length;Rt++){let Ft=Ot.get(T.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,Ft.__webglTexture,j,bt)}}else if(T!==null&&j!==0){let bt=Ot.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,j)}k=-1};function Hh(T){let U=Ot.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=$t.textureFormatReadable(T.format),U.__typeReadable=$t.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,j,Z,J,Et,Pt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt){ft.bindFramebuffer(N.FRAMEBUFFER,Rt);try{let Ft=T.textures[bt],jt=Ft.format,le=Ft.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Dt=Hh(Ft);if(Dt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Z&&j>=0&&j<=T.height-J&&N.readPixels(U,j,Z,J,_t.convert(jt),_t.convert(le),Et)}finally{let Ft=tt!==null?Ot.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,U,j,Z,J,Et,Pt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Rt=Rt[Pt],Array.isArray(Rt)&&(Rt=Rt[0])),Rt)if(U>=0&&U<=T.width-Z&&j>=0&&j<=T.height-J){ft.bindFramebuffer(N.FRAMEBUFFER,Rt);let Ft=T.textures[bt],jt=Ft.format,le=Ft.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Dt=Hh(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ce),N.bufferData(N.PIXEL_PACK_BUFFER,Et.byteLength,N.STREAM_READ),N.readPixels(U,j,Z,J,_t.convert(jt),_t.convert(le),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Fe=tt!==null?Ot.get(tt).__webglFramebuffer:null;ft.bindFramebuffer(N.FRAMEBUFFER,Fe);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await eu(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ce),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Et),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ce),N.deleteSync(be),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(T.image.width*Z),Et=Math.floor(T.image.height*Z),Pt=U!==null?U.x:0,bt=U!==null?U.y:0;Gt.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Pt,bt,J,Et),ft.unbindTexture()},this.copyTextureToTexture=function(T,U,j=null,Z=null,J=0,Et=0){let Pt,bt,Rt,Ft,jt,le,Dt,ce,Fe,be=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(j!==null)Pt=j.max.x-j.min.x,bt=j.max.y-j.min.y,Rt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,jt=j.min.y,le=j.isBox3?j.min.z:0;else{let de=Math.pow(2,-J);Pt=Math.floor(be.width*de),bt=Math.floor(be.height*de),T.isDataArrayTexture?Rt=be.depth:T.isData3DTexture?Rt=Math.floor(be.depth*de):Rt=1,Ft=0,jt=0,le=0}Z!==null?(Dt=Z.x,ce=Z.y,Fe=Z.z):(Dt=0,ce=0,Fe=0);let Me=_t.convert(U.format),Ke=_t.convert(U.type),Lt;U.isData3DTexture?(Gt.setTexture3D(U,0),Lt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Lt=N.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Lt=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let rn=ft.getParameter(N.UNPACK_ROW_LENGTH),pe=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),Zi=ft.getParameter(N.UNPACK_SKIP_PIXELS),Qe=ft.getParameter(N.UNPACK_SKIP_ROWS),za=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),ft.pixelStorei(N.UNPACK_SKIP_ROWS,jt),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let Ri=T.isDataArrayTexture||T.isData3DTexture,Ji=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let de=Ot.get(T),qe=Ot.get(U),In=Ot.get(de.__renderTarget),Ie=Ot.get(qe.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ve=0;Ve<Rt;Ve++)Ri&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,J,le+Ve),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.get(U).__webglTexture,Et,Fe+Ve)),N.blitFramebuffer(Ft,jt,Ft+Pt,jt+bt,Dt,ce,Dt+Pt,ce+bt,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Ot.has(T)){let de=Ot.get(T),qe=Ot.get(U);ft.bindFramebuffer(N.READ_FRAMEBUFFER,I),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let In=0;In<Rt;In++)Ri?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,J,le+In):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,J),Ji?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,Et,Fe+In):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,Et),J!==0?N.blitFramebuffer(Ft,jt,Ft+Pt,jt+bt,Dt,ce,Dt+Pt,ce+bt,N.COLOR_BUFFER_BIT,N.NEAREST):Ji?N.copyTexSubImage3D(Lt,Et,Dt,ce,Fe+In,Ft,jt,Pt,bt):N.copyTexSubImage2D(Lt,Et,Dt,ce,Ft,jt,Pt,bt);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ji?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Lt,Et,Dt,ce,Fe,Pt,bt,Rt,Me,Ke,be.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,Et,Dt,ce,Fe,Pt,bt,Rt,Me,be.data):N.texSubImage3D(Lt,Et,Dt,ce,Fe,Pt,bt,Rt,Me,Ke,be):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Et,Dt,ce,Pt,bt,Me,Ke,be.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Et,Dt,ce,be.width,be.height,Me,be.data):N.texSubImage2D(N.TEXTURE_2D,Et,Dt,ce,Pt,bt,Me,Ke,be);ft.pixelStorei(N.UNPACK_ROW_LENGTH,rn),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Zi),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,za),Et===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Lt),ft.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){Y=0,H=0,tt=null,ft.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var jn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},G4=new as(-1,1,1,-1,0,1),qc=class extends _e{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},V4=new qc,ti=class{constructor(t){this._mesh=new ve(V4,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,G4)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var G0=class extends hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ze.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ti(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var va=class extends hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},V0=class extends hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var H0=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ne}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new G0(jn),this.copyPass.material.blending=We,this.timer=new Jr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}va!==void 0&&(a instanceof va?n=!0:a instanceof V0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var W0=class extends hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new zt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Hu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var er=class i extends hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,a,{type:Ne,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Re(r,a,{type:Ne,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Re(r,a,{type:Ne,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Hu;this.highPassUniforms=Ze.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new It(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ze.clone(jn.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:jn.vertexShader,fragmentShader:jn.fragmentShader,premultipliedAlpha:!0,blending:mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new ui,this._fsQuad=new ti(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new me({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};er.BlurDirectionX=new It(1,0);er.BlurDirectionY=new It(0,1);var ya={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new oe},cameraProjectionMatrixInverse:{value:new oe},cameraWorldMatrix:{value:new oe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ma={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},X0={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Wu(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=H4(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],l=2*Math.PI*o/n,c=new F(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new di(s,t,t);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}function H4(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var Sa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Yc(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraProjectionMatrixInverse:{value:new oe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Yc(i,t,e){let n=W4(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function W4(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}var q0=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=t-d,_=e-f,m,g;p>_?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=_-g+h,y=p-1+2*h,E=_-1+2*h,w=l&255,x=c&255,b=this.perm[w+this.perm[x]]%12,R=this.perm[w+m+this.perm[x+g]]%12,A=this.perm[w+1+this.perm[x+1]]%12,D=.5-p*p-_*_;D<0?n=0:(D*=D,n=D*D*this._dot(this.grad3[b],p,_));let P=.5-v*v-M*M;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[R],v,M));let O=.5-y*y-E*E;return O<0?r=0:(O*=O,r=O*O*this._dot(this.grad3[A],y,E)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,_=h-p,m=u-p,g=d-p,v=t-_,M=e-m,y=n-g,E,w,x,b,R,A;v>=M?M>=y?(E=1,w=0,x=0,b=1,R=1,A=0):v>=y?(E=1,w=0,x=0,b=1,R=0,A=1):(E=0,w=0,x=1,b=1,R=0,A=1):M<y?(E=0,w=0,x=1,b=0,R=1,A=1):v<y?(E=0,w=1,x=0,b=0,R=1,A=1):(E=0,w=1,x=0,b=1,R=1,A=0);let D=v-E+f,P=M-w+f,O=y-x+f,I=v-b+2*f,W=M-R+2*f,Y=y-A+2*f,H=v-1+3*f,tt=M-1+3*f,k=y-1+3*f,B=h&255,z=u&255,K=d&255,ht=this.perm[B+this.perm[z+this.perm[K]]]%12,X=this.perm[B+E+this.perm[z+w+this.perm[K+x]]]%12,ut=this.perm[B+b+this.perm[z+R+this.perm[K+A]]]%12,mt=this.perm[B+1+this.perm[z+1+this.perm[K+1]]]%12,yt=.6-v*v-M*M-y*y;yt<0?s=0:(yt*=yt,s=yt*yt*this._dot3(this.grad3[ht],v,M,y));let lt=.6-D*D-P*P-O*O;lt<0?r=0:(lt*=lt,r=lt*lt*this._dot3(this.grad3[X],D,P,O));let G=.6-I*I-W*W-Y*Y;G<0?a=0:(G*=G,a=G*G*this._dot3(this.grad3[ut],I,W,Y));let Nt=.6-H*H-tt*tt-k*k;return Nt<0?o=0:(Nt*=Nt,o=Nt*Nt*this._dot3(this.grad3[mt],H,tt,k)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,_=(t+e+n+s)*l,m=Math.floor(t+_),g=Math.floor(e+_),v=Math.floor(n+_),M=Math.floor(s+_),y=(m+g+v+M)*c,E=m-y,w=g-y,x=v-y,b=M-y,R=t-E,A=e-w,D=n-x,P=s-b,O=R>A?32:0,I=R>D?16:0,W=A>D?8:0,Y=R>P?4:0,H=A>P?2:0,tt=D>P?1:0,k=O+I+W+Y+H+tt,B=a[k][0]>=3?1:0,z=a[k][1]>=3?1:0,K=a[k][2]>=3?1:0,ht=a[k][3]>=3?1:0,X=a[k][0]>=2?1:0,ut=a[k][1]>=2?1:0,mt=a[k][2]>=2?1:0,yt=a[k][3]>=2?1:0,lt=a[k][0]>=1?1:0,G=a[k][1]>=1?1:0,Nt=a[k][2]>=1?1:0,Ct=a[k][3]>=1?1:0,V=R-B+c,$=A-z+c,Q=D-K+c,at=P-ht+c,ct=R-X+2*c,st=A-ut+2*c,wt=D-mt+2*c,Bt=P-yt+2*c,Ut=R-lt+3*c,Xt=A-G+3*c,ne=D-Nt+3*c,ue=P-Ct+3*c,N=R-1+4*c,ge=A-1+4*c,Qt=D-1+4*c,$t=P-1+4*c,ft=m&255,ye=g&255,Ot=v&255,Gt=M&255,C=o[ft+o[ye+o[Ot+o[Gt]]]]%32,S=o[ft+B+o[ye+z+o[Ot+K+o[Gt+ht]]]]%32,q=o[ft+X+o[ye+ut+o[Ot+mt+o[Gt+yt]]]]%32,dt=o[ft+lt+o[ye+G+o[Ot+Nt+o[Gt+Ct]]]]%32,ot=o[ft+1+o[ye+1+o[Ot+1+o[Gt+1]]]]%32,gt=.6-R*R-A*A-D*D-P*P;gt<0?h=0:(gt*=gt,h=gt*gt*this._dot4(r[C],R,A,D,P));let vt=.6-V*V-$*$-Q*Q-at*at;vt<0?u=0:(vt*=vt,u=vt*vt*this._dot4(r[S],V,$,Q,at));let et=.6-ct*ct-st*st-wt*wt-Bt*Bt;et<0?d=0:(et*=et,d=et*et*this._dot4(r[q],ct,st,wt,Bt));let it=.6-Ut*Ut-Xt*Xt-ne*ne-ue*ue;it<0?f=0:(it*=it,f=it*it*this._dot4(r[dt],Ut,Xt,ne,ue));let xt=.6-N*N-ge*ge-Qt*Qt-$t*$t;return xt<0?p=0:(xt*=xt,p=xt*xt*this._dot4(r[ot],N,ge,Qt,$t)),27*(h+u+d+f+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ba=class i extends hn{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Wu(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Re(this.width,this.height,{type:Ne,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new me({defines:Object.assign({},ya.defines),uniforms:Ze.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,blending:We,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Hr,this.normalMaterial.blending=We,this.pdMaterial=new me({defines:Object.assign({},Sa.defines),uniforms:Ze.clone(Sa.uniforms),vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new me({defines:Object.assign({},Ma.defines),uniforms:Ze.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,blending:We}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new me({uniforms:Ze.clone(jn.uniforms),vertexShader:jn.vertexShader,fragmentShader:jn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:jr,blendDst:os,blendEquation:An,blendSrcAlpha:Qr,blendDstAlpha:os,blendEquationAlpha:An}),this.blendMaterial=new me({uniforms:Ze.clone(X0.uniforms),vertexShader:X0.vertexShader,fragmentShader:X0.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zo,blendSrc:jr,blendDst:os,blendEquation:An,blendSrcAlpha:Qr,blendDstAlpha:os,blendEquationAlpha:An}),this._fsQuad=new ti(null),this._originalClearColor=new zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Bn;s.format=Gn,s.type=gi,this.normalRenderTarget=new Re(this.width,this.height,{minFilter:Oe,magFilter:Oe,type:Ne,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Yc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=We,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=We,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=We,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=We,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=We,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new q0,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new di(s,t,t,_n,en);return r.wrapS=wn,r.wrapT=wn,r.needsUpdate=!0,r}};ba.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Y0=class extends hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ze.clone(wa.uniforms),this.material=new Ws({name:wa.name,uniforms:this.uniforms,vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader}),this._fsQuad=new ti(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===na?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ia&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ea="0.1.1",Xu="2026-12-02",Vn={lat:24.3529,lon:120.6312,elev:56};var $c="dajia.save.v1",qu="full";var _i=Math.PI*2,Hn=Math.PI/180,Jt=(i,t,e)=>Math.min(e,Math.max(t,i)),Kt=(i,t,e)=>i+(t-i)*e,Ue=(i,t,e)=>{let n=Jt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Pe=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function nr(i,t){let e=(t-i)%_i;return e>Math.PI&&(e-=_i),e<-Math.PI&&(e+=_i),e}function Ta(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vi={get(i,t){try{let e=localStorage.getItem(i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{return localStorage.setItem(i,JSON.stringify(t)),!0}catch{return!1}}};function Vi(i){try{return new URLSearchParams(location.search).get(i)}catch{return null}}var Yu={KeyF:"interact",Enter:"interact",Tab:"switch",KeyC:"switch",KeyR:"call",KeyX:"shiftUp",KeyZ:"shiftDown",KeyL:"light",Escape:"pause",KeyP:"pause",KeyM:"auto",KeyE:"talk",KeyI:"engine"},$0=class{constructor(t){this.keys=new Set,this.pressed=new Set,this.look={dx:0,dy:0},this.zoom=0,this.lastLook=0,this.touch={mx:0,my:0,throttle:0,brake:0,horn:!1},this.padPrev=[],this.usingTouch=!1,this.usingPad=!1,addEventListener("keydown",s=>{s.target&&/INPUT|SELECT|TEXTAREA/.test(s.target.tagName)||(Yu[s.code]&&!s.repeat&&this.pressed.add(Yu[s.code]),this.keys.add(s.code),["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault())}),addEventListener("keyup",s=>this.keys.delete(s.code)),addEventListener("blur",()=>this.keys.clear());let e=null;t.addEventListener("pointerdown",s=>{e=s.pointerId;try{t.setPointerCapture(s.pointerId)}catch{}this._px=s.clientX,this._py=s.clientY}),t.addEventListener("pointermove",s=>{e===s.pointerId&&(this.look.dx+=s.clientX-this._px,this.look.dy+=s.clientY-this._py,this._px=s.clientX,this._py=s.clientY,this.lastLook=performance.now())});let n=s=>{e===s.pointerId&&(e=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",s=>{this.zoom+=Math.sign(s.deltaY),s.preventDefault()},{passive:!1}),t.addEventListener("contextmenu",s=>s.preventDefault())}press(t){this.pressed.add(t)}take(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}read(){let t=this.keys,e=this.touch,n=0,s=0,r=0,a=0,o=!1,l=!1;(t.has("KeyA")||t.has("ArrowLeft"))&&(n-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(n+=1),(t.has("KeyW")||t.has("ArrowUp"))&&(s+=1,r=1),(t.has("KeyS")||t.has("ArrowDown"))&&(s-=1,a=1),t.has("Space")&&(a=1),o=t.has("ShiftLeft")||t.has("ShiftRight"),l=t.has("KeyH"),(e.mx||e.my||e.throttle||e.brake)&&(n+=e.mx,s+=e.my,r=Math.max(r,e.throttle),a=Math.max(a,e.brake),Math.hypot(e.mx,e.my)>.85&&(o=!0)),l=l||e.horn;let c=navigator.getGamepads?navigator.getGamepads():[],h=c&&Array.from(c).find(u=>u&&u.connected);if(h){let u=v=>Math.abs(v)<.14?0:v,d=u(h.axes[0]||0),f=u(h.axes[1]||0);(d||f)&&(n+=d,s-=f,Math.hypot(d,f)>.85&&(o=!0),this.usingPad=!0);let p=v=>h.buttons[v]?h.buttons[v].value:0;r=Math.max(r,p(7)),a=Math.max(a,p(6)),l=l||p(2)>.5;let _=u(h.axes[2]||0),m=u(h.axes[3]||0);(_||m)&&(this.look.dx+=_*14,this.look.dy+=m*10,this.lastLook=performance.now());let g={0:"interact",3:"switch",1:"call",4:"shiftDown",5:"shiftUp",9:"pause",8:"talk"};for(let v in g){let M=p(v)>.5;M&&!this.padPrev[v]&&this.pressed.add(g[v]),this.padPrev[v]=M}}return{mx:Jt(n,-1,1),my:Jt(s,-1,1),throttle:r,brake:a,run:o,horn:l}}endFrame(){this.look.dx=0,this.look.dy=0,this.zoom=0}};var Hi={low:{key:"low",label:"\u7701\u96FB",dprMax:1,dprMin:.5,shadows:!1,shadowSize:0,shadowRange:60,post:!1,bloom:!1,gtao:!1,msaa:0,stars:1800,trees:60,rain:1500,far:700,lights:2,aniso:2,env:!0,envEvery:120,target:30},medium:{key:"medium",label:"\u6A19\u6E96",dprMax:1.25,dprMin:.6,shadows:!0,shadowSize:1024,shadowRange:70,post:!1,bloom:!1,gtao:!1,msaa:4,stars:3200,trees:140,rain:3e3,far:1200,lights:4,aniso:4,env:!0,envEvery:60,target:45},high:{key:"high",label:"\u9AD8",dprMax:1.5,dprMin:.7,shadows:!0,shadowSize:2048,shadowRange:90,post:!0,bloom:!0,gtao:!1,msaa:4,stars:5044,trees:220,rain:5e3,far:1800,lights:6,aniso:8,env:!0,envEvery:30,target:60},ultra:{key:"ultra",label:"\u6975\u81F4",dprMax:2,dprMin:.8,shadows:!0,shadowSize:4096,shadowRange:110,post:!0,bloom:!0,gtao:!0,msaa:4,stars:5044,trees:320,rain:7e3,far:2400,lights:8,aniso:16,env:!0,envEvery:20,target:60}},Aa=["low","medium","high","ultra"];function $u(){let i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl"),e="\u672A\u77E5",n="";if(t){let d=t.getExtension("WEBGL_debug_renderer_info");d&&(e=t.getParameter(d.UNMASKED_RENDERER_WEBGL)||e,n=t.getParameter(d.UNMASKED_VENDOR_WEBGL)||"")}let s=navigator.deviceMemory||0,r=navigator.hardwareConcurrency||0,a=(navigator.maxTouchPoints||0)>0,o=Math.min(screen.width,screen.height),l=Math.max(screen.width,screen.height),c=a?o>=600?"tablet":"phone":"desktop",h=1,u=e.toLowerCase();return/swiftshader|llvmpipe|software|basic render/.test(u)?h=0:/rtx|radeon rx|rx \d{4}|arc\(tm\) a|apple m[2-9]|apple m1 (pro|max|ultra)|gtx (10[6-9]0|1[6-9]\d0|[2-9]\d{3})/.test(u)?h=3:/apple m1|apple a1[5-9]|apple gpu|adreno \(tm\) 7[3-9]\d|adreno \(tm\) 8\d\d|mali-g7[1-9]\d|immortalis|xclipse|gtx/.test(u)?h=2:/adreno \(tm\) [3-5]\d\d|mali-4|mali-t|powervr|hd graphics [2-5]\d{3}|uhd graphics 6[0-2]\d/.test(u)&&(h=0),s&&s<=2?h=Math.min(h,0):s&&s<=4&&(h=Math.min(h,1)),c==="phone"&&(h=Math.min(h,2)),{gpu:e,vendor:n,mem:s,cores:r,touch:a,form:c,screen:`${screen.width}\xD7${screen.height}`,dpr:window.devicePixelRatio||1,webgl2:!!(t&&typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext),tier:h,recommended:Aa[h]}}function Zu(i,t){let e=Aa.indexOf(i.recommended),n=1e3/Hi[Aa[e]].target;return t>n*1.6&&e>0?e--:t<n*.45&&e<Aa.length-1&&i.form!=="phone"&&e++,Aa[e]}function Ju(i,t){let e=vi.get("dajia.quality",null),n=t&&Hi[t]?t:e&&Hi[e.key]?e.key:i.recommended;return{preset:Hi[n],auto:!(e&&e.manual)&&!t}}function Zc(i,t){vi.set("dajia.quality",{key:i,manual:t})}var Z0=class{constructor(t,e,n){this.r=t,this.p=e,this.scale=Math.min(window.devicePixelRatio||1,e.dprMax),this.ema=1e3/e.target,this.hold=0,this.onChange=n,t.setPixelRatio(this.scale)}update(t){if(this.ema+=(t-this.ema)*.05,this.hold-=t,this.hold>0)return;let e=1e3/this.p.target,n=this.scale;this.ema>e*1.25?n=Math.max(this.p.dprMin,n*.9):this.ema<e*.8&&(n=Math.min(Math.min(window.devicePixelRatio||1,this.p.dprMax),n*1.06)),Math.abs(n-this.scale)>.01?(this.scale=n,this.r.setPixelRatio(n),this.hold=1500,this.onChange&&this.onChange(n)):this.hold=500}};function dn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function vn(i,{srgb:t=!0,repeat:e=!0,aniso:n=4}={}){let s=new Nr(i);return t&&(s.colorSpace=an),e&&(s.wrapS=s.wrapT=wn),s.anisotropy=n,s.generateMipmaps=!0,s.minFilter=zn,s}function Jc(i,t=2){let e=i.width,n=i.height,r=i.getContext("2d").getImageData(0,0,e,n).data,a=dn(e,n),o=a.getContext("2d"),l=o.createImageData(e,n),c=l.data,h=(u,d)=>r[((d+n)%n*e+(u+e)%e)*4]/255;for(let u=0;u<n;u++)for(let d=0;d<e;d++){let f=(h(d+1,u)-h(d-1,u))*t,p=(h(d,u+1)-h(d,u-1))*t,_=Math.hypot(f,p,1),m=(u*e+d)*4;c[m]=(-f/_*.5+.5)*255,c[m+1]=(p/_*.5+.5)*255,c[m+2]=(1/_*.5+.5)*255,c[m+3]=255}return o.putImageData(l,0,0),a}function us(i,t,e,n,s,r,a,o=1){for(let l=0;l<s;l++){let c=r+n()*(a-r)|0;i.fillStyle=`rgb(${c},${c},${c})`;let h=o*(.5+n());i.fillRect(n()*t,n()*e,h,h)}}function Ku(i=4){let t={},e=Ta(20261202);{let s=dn(512,512),r=s.getContext("2d");r.fillStyle="#5c5c5e",r.fillRect(0,0,512,512),us(r,512,512,e,26e3,62,128,1.6),us(r,512,512,e,5e3,40,70,2.4);for(let l=0;l<9;l++)r.fillStyle=`rgba(${60+e()*34|0},${60+e()*34|0},${62+e()*34|0},0.35)`,r.fillRect(e()*512,e()*512,60+e()*160,40+e()*120);r.strokeStyle="rgba(18,18,18,0.55)",r.lineWidth=1;for(let l=0;l<14;l++){r.beginPath();let c=e()*512,h=e()*512;r.moveTo(c,h);for(let u=0;u<9;u++)c+=(e()-.5)*60,h+=(e()-.5)*60,r.lineTo(c,h);r.stroke()}let a=dn(512,512),o=a.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,512,512),us(o,512,512,e,3e4,70,190,1.8),t.asphalt=vn(s,{aniso:i}),t.asphaltN=vn(Jc(a,1.6),{srgb:!1,aniso:i})}{let s=dn(512,512),r=s.getContext("2d");r.fillStyle="#9a9891",r.fillRect(0,0,512,512),us(r,512,512,e,2e4,120,185,1.5);for(let a=0;a<26;a++){let o=r.createLinearGradient(0,0,0,512),l=e()*512;o.addColorStop(0,"rgba(50,48,44,0.28)"),o.addColorStop(1,"rgba(50,48,44,0)"),r.fillStyle=o,r.fillRect(l,0,4+e()*18,200+e()*300)}t.concrete=vn(s,{aniso:i})}{let s=dn(256,256),r=s.getContext("2d"),a=dn(256,256),o=a.getContext("2d");for(let l=0;l<256;l++){let c=Math.sin(l/256*Math.PI*2*16),h=214+c*26|0;r.fillStyle=`rgb(${h},${h},${h})`,r.fillRect(l,0,1,256);let u=128+c*110|0;o.fillStyle=`rgb(${u},${u},${u})`,o.fillRect(l,0,1,256)}for(let l=0;l<40;l++){let c=r.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(90,60,40,0)"),c.addColorStop(1,`rgba(90,60,40,${.08+e()*.18})`),r.fillStyle=c,r.fillRect(e()*256,100+e()*100,2+e()*6,156)}t.metal=vn(s,{aniso:i}),t.metalN=vn(Jc(a,3.2),{srgb:!1,aniso:i})}function n(s,r){let a=Ta(s),o=512,l=1024,c=l/4,h=dn(o,l),u=h.getContext("2d"),d=dn(o,l),f=d.getContext("2d");f.fillStyle="#000",f.fillRect(0,0,o,l);let p=[[188,176,152],[168,138,116],[150,156,160],[196,184,160]][s%4];u.fillStyle=`rgb(${p})`,u.fillRect(0,0,o,l),u.strokeStyle="rgba(60,55,50,0.16)",u.lineWidth=1;for(let _=0;_<l;_+=12)u.beginPath(),u.moveTo(0,_),u.lineTo(o,_),u.stroke();for(let _=0,m=0;_<l;_+=12,m++)for(let g=m%2*24;g<o;g+=48)u.beginPath(),u.moveTo(g,_),u.lineTo(g,_+12),u.stroke();for(let _=0;_<4;_++){let m=l-(_+1)*c;if(_===0){u.fillStyle="#8f949a",u.fillRect(40,m+40,300,c-40),u.strokeStyle="rgba(40,44,48,0.5)";for(let g=m+44;g<m+c;g+=9)u.beginPath(),u.moveTo(40,g),u.lineTo(340,g),u.stroke();u.fillStyle="#5a4636",u.fillRect(372,m+70,100,c-70),u.fillStyle="#2c2f33",u.fillRect(384,m+86,76,70),u.fillStyle="rgba(0,0,0,0.25)",u.fillRect(0,m+22,o,16)}else{u.fillStyle="#d7d2c6",u.fillRect(0,m+c-26,o,26);let g=70,v=m+60,M=372,y=c-120;u.fillStyle="#c9ccd0",u.fillRect(g-8,v-8,M+16,y+16);let E=a()<r;if(u.fillStyle=E?"#59636b":"#27313a",u.fillRect(g,v,M,y),u.fillStyle="#c9ccd0",u.fillRect(g+M/2-4,v,8,y),u.fillRect(g,v+y*.3,M,6),E){let w=a()<.6;f.fillStyle=w?"#ffd9a0":"#dfeaff",f.fillRect(g,v,M,y),f.fillStyle="#000",f.fillRect(g+M/2-4,v,8,y),f.fillRect(g,v+y*.3,M,6),a()<.5&&(f.fillStyle="rgba(0,0,0,0.55)",f.fillRect(g,v,M*(.3+a()*.4),y))}u.strokeStyle="rgba(70,74,78,0.9)",u.lineWidth=3,u.beginPath(),u.moveTo(20,m+c-70),u.lineTo(o-20,m+c-70),u.stroke(),u.lineWidth=2;for(let w=28;w<o-20;w+=22)u.beginPath(),u.moveTo(w,m+c-70),u.lineTo(w,m+c-26),u.stroke();a()<.6&&(u.fillStyle="#e6e6e2",u.fillRect(24+a()*20,m+c-66,54,36),u.fillStyle="#9aa0a6",u.fillRect(30+a()*20,m+c-60,30,24))}}for(let _=0;_<18;_++){let m=u.createLinearGradient(0,0,0,l);m.addColorStop(0,"rgba(60,55,45,0.20)"),m.addColorStop(.6,"rgba(60,55,45,0)"),u.fillStyle=m,u.fillRect(a()*o,0,3+a()*10,l)}return{map:vn(h,{aniso:i}),emissive:vn(d,{aniso:i})}}t.facades=[n(11,.55),n(22,.35),n(33,.7),n(44,.45)];{let s=dn(256,256),r=s.getContext("2d");r.fillStyle="#c8c2b6",r.fillRect(0,0,256,256),us(r,256,256,e,6e3,170,215,1.4);for(let a=0;a<14;a++){let o=r.createLinearGradient(0,0,0,256);o.addColorStop(0,"rgba(50,46,40,0.25)"),o.addColorStop(1,"rgba(50,46,40,0)"),r.fillStyle=o,r.fillRect(e()*256,0,3+e()*9,256)}t.wall=vn(s,{aniso:i})}{let s=dn(256,256),r=s.getContext("2d");r.fillStyle="#77756f",r.fillRect(0,0,256,256),us(r,256,256,e,9e3,90,140,1.6),t.roof=vn(s,{aniso:i})}{let s=dn(512,512),r=s.getContext("2d");r.fillStyle="#5d6341",r.fillRect(0,0,512,512);for(let a=0;a<46e3;a++){let o=70+e()*70|0;r.fillStyle=`rgb(${o*.78|0},${o},${o*.45|0})`,r.fillRect(e()*512,e()*512,1.5,2.5)}for(let a=0;a<60;a++)r.fillStyle=`rgba(${110+e()*30|0},${95+e()*20|0},${70+e()*20|0},0.25)`,r.beginPath(),r.ellipse(e()*512,e()*512,10+e()*40,6+e()*26,e()*3,0,7),r.fill();t.ground=vn(s,{aniso:i})}{let s=dn(256,256),r=s.getContext("2d");r.fillStyle="#4c5a2e",r.fillRect(0,0,256,256);for(let a=0;a<256;a+=16){r.fillStyle="#5d4a33",r.fillRect(0,a,256,5);for(let o=0;o<60;o++){let l=90+e()*80|0;r.fillStyle=`rgb(${l*.55|0},${l},${l*.35|0})`,r.fillRect(e()*256,a+5+e()*10,3,3)}}t.farm=vn(s,{aniso:i})}{let s=dn(256,256),r=s.getContext("2d");r.fillStyle="#808080",r.fillRect(0,0,256,256);for(let a=0;a<700;a++){let o=90+e()*80|0;r.fillStyle=`rgba(${o},${o},${o},0.5)`,r.beginPath(),r.ellipse(e()*256,e()*256,6+e()*16,2+e()*4,e()*.6,0,7),r.fill()}t.waterN=vn(Jc(s,2.4),{srgb:!1,aniso:i})}{let s=dn(256,256),r=s.getContext("2d");r.fillStyle="#6f6a63",r.fillRect(0,0,256,256),us(r,256,256,e,14e3,60,150,2.6),t.ballast=vn(s,{aniso:i})}return t}function J0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=Qu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Qu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Te(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Wn={meta:{origin:[24.3529,120.6312],unit:"dm",x:"east,y=north",src:"OpenStreetMap contributors (ODbL)",date:"2026-12-02"},roads:[{cls:"residential",name:"\u91D1\u83EF\u8DEF",lanes:"",oneway:"",flags:"",pts:[[-1.7,-330.3],[-166.9,-586],[-197.6,-634.2],[-219.5,-670.9]]},{cls:"residential",name:"\u91D1\u83EF\u897F\u8DEF",lanes:"",oneway:"",flags:"",pts:[[-35.8,-320.7],[-270.1,-693.9]]},{cls:"residential",name:"",lanes:"",oneway:"",flags:"",pts:[[-89,-465],[-94,-461.9]]},{cls:"residential",name:"",lanes:"",oneway:"",flags:"t",pts:[[-94,-461.9],[-106.5,-454.5]]},{cls:"residential",name:"",lanes:"",oneway:"",flags:"",pts:[[-106.5,-454.5],[-116.2,-448.7]]},{cls:"residential",name:"\u5927\u767C\u8DEF",lanes:"",oneway:"",flags:"",pts:[[-19.6,-53.1],[156.6,134.7],[160.1,141.2],[162,148.5],[163.1,157.9],[162.7,170.9],[160.6,180.3],[158.1,187.2],[151.6,198.3],[129.4,226.2],[99.2,258.7],[89.8,272.3]]},{cls:"residential",name:"\u5927\u667A\u8857",lanes:"",oneway:"",flags:"",pts:[[-527.1,321.8],[-425.3,318.8],[-395.4,316.8],[-256.8,310.6],[-37.1,302.1],[83.3,295],[124.6,297.3]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[209.9,360.9],[232.9,377.9],[320.9,438.7],[357.2,468.3],[385.7,495.7],[409.3,530.8],[566.7,756.2],[598.5,800],[684.5,923.7]]},{cls:"unclassified",name:"",lanes:"",oneway:"",flags:"",pts:[[-165.2,-856.3],[-165.5,-838.7],[-133.3,-738.7],[-71.7,-649.8],[-21.2,-578.4],[25.2,-510.7],[50,-477.1],[75.9,-437.4],[99.9,-402.8],[-1.7,-330.3]]},{cls:"unclassified",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-35.8,-320.7],[-38,-314],[-43.9,-309.8],[-65.2,-304.9],[-78.6,-300.6],[-172.1,-262.6]]},{cls:"unclassified",name:"\u5F48\u6B63\u8DEF",lanes:"",oneway:"",flags:"",pts:[[89.8,272.3],[83.3,295],[109.8,378.4],[114.1,394.6],[115.9,413.9],[102.5,458.3],[99.4,482.2],[101.7,498.8],[107.7,511.6],[146.7,608.7],[160.4,634.9],[172.2,654.7],[187.3,685.9],[234.9,844.8],[250.9,889.4],[254.6,905.8],[284.5,958.6],[302.5,986.8],[369.5,1086.7],[424.9,1160.7],[477.6,1229.3],[530.6,1458.9],[548.9,1540.7]]},{cls:"residential",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51289\u5DF7",lanes:"",oneway:"",flags:"",pts:[[115.9,413.9],[134.1,402.4],[147.3,393],[209.9,360.9]]},{cls:"unclassified",name:"\u9326\u4E0A\u8857",lanes:"",oneway:"",flags:"",pts:[[-535.4,183.2],[-304.6,180.4],[-264.6,178.1],[-239.6,167.7],[-232,161.8],[-214.7,152.1],[-188.1,123.4],[-159.6,95.7],[-131.5,66.9]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51135\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-378,-31.6],[-299.6,-63],[-277.2,-77]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51147\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-376.7,85.8],[-346.9,127.4],[-315.5,109.9],[-278.2,85.7],[-243.7,68.5],[-222,53.5],[-191.8,7.7]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51147\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-223.5,-22.6],[-269.3,3.7],[-291.7,20.5],[-309.1,28.1],[-334.9,46.6],[-339.9,49.3]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5898\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-365.1,-468.1],[-250.9,-465.7]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-116.2,-448.7],[-131.8,-438.7],[-121.4,-419.4],[-112.4,-404.6],[-106.6,-393],[-103.8,-384.8],[-98.5,-375.8],[-94.7,-372.1],[-91.8,-367.8],[-91.5,-363.6],[-92.4,-351.2],[-91.2,-345.7],[-85.9,-329.5],[-85.7,-313.2],[-78.6,-300.6]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-64.9,-180.5],[5.5,-230.8]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-216.9,-245.3],[-185,-360.9]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-43.6,-146.9],[-5.3,-173.7],[22.5,-199.2]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-65.2,-304.9],[-49.9,-274.9],[-28.7,-235.6]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-53,-88.1],[-20,-112],[26.2,-149.4],[44.4,-166.3]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-202,-299.1],[-209.4,-308],[-217.6,-344.5],[-196,-377]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[62.9,-147.5],[44.4,-166.3],[11.1,-217.4]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-78.6,-300.6],[-72.3,-280.9],[-96.6,-233.6],[-64.9,-180.5],[-43.6,-146.9],[-20,-112]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-267.6,-225.9],[-280.9,-272.1],[-280.8,-277.4],[-234.3,-375.5],[-233,-381.8]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-250.9,-465.7],[-247,-532.2]]},{cls:"track",name:"",lanes:"",oneway:"",flags:"",pts:[[-196,-377],[-192.7,-390.6],[-191.8,-392.7],[-190,-394.6],[-163.8,-416.9],[-146.4,-429.6],[-131.8,-438.7]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51158\u5DF7",lanes:"",oneway:"no",flags:"",pts:[[348.7,251.6],[366.9,234],[394.4,228.2],[411.7,228],[416.1,223.4],[423.8,218.6],[427.4,210.9],[432.2,179.6],[436.6,164.1],[442.9,151.6],[485,97.6],[494.1,82.4],[498.9,49],[504,30.6],[508.9,15.6],[534.4,-40.9],[542.1,-66.2],[545.6,-80.4],[561,-103.4],[588.2,-124.4],[590.9,-133.1],[595.1,-141.5],[598.9,-151.3],[631.8,-191.5],[639.4,-199.2],[699.5,-224.1]]},{cls:"tertiary",name:"\u9806\u5929\u8DEF",lanes:"",oneway:"no",flags:"",pts:[[-938.5,-959],[-935.1,-943.5],[-928.7,-925],[-917.5,-897.2],[-909.7,-885.7],[-891.5,-866.8],[-816.5,-817.4],[-808.7,-810.8],[-770.9,-767.7],[-712.1,-694.8],[-663,-623.5],[-616.3,-563.9],[-552,-488.3],[-517.4,-431.9],[-481.7,-377.8],[-383,-223.2]]},{cls:"residential",name:"\u93AE\u653F\u8DEF",lanes:"",oneway:"no",flags:"",pts:[[-622.8,-876],[-487,-500.3],[-376.4,-331.1]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[-345.5,-166.7],[-307.7,-115.9],[-277.2,-77],[-253.2,-51.9],[-237.8,-37.7],[-223.5,-22.6],[-152.2,45.8],[-131.5,66.9],[-53.7,142.3],[20,211.6],[89.8,272.3]]},{cls:"tertiary",name:"\u9802\u5C71\u8173\u6A4B",lanes:"",oneway:"no",flags:"b",pts:[[-360.7,-190.2],[-345.5,-166.7]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[-383,-223.2],[-360.7,-190.2]]},{cls:"service",name:"\u9326\u4E0A\u885712\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-159.6,95.7],[-121.1,145.7]]},{cls:"service",name:"\u9326\u4E0A\u885713\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-222,53.5],[-167.2,103.1]]},{cls:"service",name:"\u9326\u4E0A\u885729\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-268.7,43.5],[-232.9,21.9]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51147\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-269.3,3.7],[-277.8,-25.4]]},{cls:"unclassified",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-206.3,-249.4],[-360.7,-190.2]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-1.7,-330.3],[27,-285.7]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-203.2,-88.3],[-228.8,-74.2]]},{cls:"service",name:"\u91D1\u83EF\u8DEF30\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-24.2,-423.2],[-41.1,-416.8],[-52.4,-408.2]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-166.9,-586],[-145.1,-572.7],[-132.5,-560.4],[-101.5,-501.2],[-87.9,-487.7],[-66.3,-460.7]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[152.7,474.2],[173.2,488]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[146.3,428],[172.6,446.8]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[194.6,421.6],[270.1,490.6],[320.9,438.7]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51146\u5DF7",lanes:"",oneway:"",flags:"",pts:[[174.9,335.1],[216.8,283.5],[199.4,266.4]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[162.8,372],[156,353.1],[154.5,343.8],[161.5,342.4],[174.9,335.1]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[109.8,378.4],[140.7,371.1]]},{cls:"service",name:"\u5F48\u6B63\u8DEF15\u5DF7",lanes:"",oneway:"",flags:"",pts:[[60.4,390.3],[76.8,389.4],[97.6,378.6],[109.2,376.4]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[108.9,437.1],[97.2,436.6],[80.9,447.3],[60.4,467.9],[41.1,468.7],[33.8,479.6],[20.3,515.5]]},{cls:"service",name:"\u5F48\u6B63\u8DEF32\u5DF7",lanes:"",oneway:"",flags:"",pts:[[101.7,498.8],[105.1,496.9],[114.6,501.6],[121.3,501],[125.8,499.3],[126.9,493.1],[130.5,487.4],[138.8,481.5],[147.8,476.2],[152.7,474.2],[164.5,452],[172.6,446.8]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51299\u5DF7",lanes:"",oneway:"",flags:"",pts:[[232.9,377.9],[172.6,446.8],[186.6,459.3],[223.3,496.9]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-250.9,-465.7],[-222.9,-476.1]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-53.7,142.3],[-35.5,139.6],[-23.3,144.4],[-2.9,155],[19.4,156.6]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-273.1,-356.5],[-249.4,-344]]},{cls:"service",name:"\u5927\u767C\u8DEF83\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-149.9,-102.8],[-138.1,-75.1],[-132,-73.5],[-67.2,-103]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51225\u5DF7",lanes:"",oneway:"",flags:"",pts:[[20,211.6],[-19.4,230.3],[-15.3,275.9]]},{cls:"service",name:"\u5927\u667A\u885751\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-19.4,230.3],[-24.9,232.9],[-39.7,243.6],[-37.1,302.1]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[124.6,297.3],[209.9,360.9]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[89.8,272.3],[124.6,297.3]]},{cls:"unclassified",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-172.1,-262.6],[-206.3,-249.4]]},{cls:"residential",name:"\u80B2\u82F1\u8DEF",lanes:"",oneway:"no",flags:"",pts:[[-360.7,-190.2],[-426.5,-154.9]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51158\u5DF7",lanes:"",oneway:"",flags:"",pts:[[209.9,360.9],[254.6,349.2],[260.8,346.9],[293.5,320.8],[303.9,305.1],[344.3,256.8]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51158\u5DF7",lanes:"",oneway:"",flags:"b",pts:[[344.3,256.8],[348.7,251.6]]},{cls:"residential",name:"\u5927\u767C\u8DEF",lanes:"",oneway:"",flags:"",pts:[[-172.1,-262.6],[-147.9,-197.5],[-125.6,-164.3],[-32.9,-67.1]]},{cls:"residential",name:"\u5927\u767C\u6A4B",lanes:"",oneway:"",flags:"b",pts:[[-32.9,-67.1],[-19.6,-53.1]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-190.5,8.9],[-156.1,-29.8],[-153.1,-31.1],[-147.7,-31.5],[-135.1,-21.1]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[-233.5,-70.1],[-253.2,-51.9]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"b",pts:[[-228.8,-74.2],[-233.5,-70.1]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[162.7,170.9],[187.1,175.8],[202.1,176.6],[205.8,175],[245.2,142.3]]},{cls:"track",name:"",lanes:"",oneway:"",flags:"",pts:[[-16.5,-49.6],[57.2,-72.2],[88.2,-85],[118.8,-104.8],[125,-110.7]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB51158\u5DF7",lanes:"",oneway:"",flags:"",pts:[[353.2,247],[351.8,236.5],[344.6,219.3],[336.9,205.2],[329.5,186.8],[322.7,167.1],[307.4,138.2],[271.6,93.2],[262.3,79.5],[257.1,73.1],[245.4,70.7],[231.6,71.5],[218.4,75.4]]},{cls:"service",name:"",lanes:"",oneway:"",flags:"",pts:[[366.9,234],[372.8,209.2]]},{cls:"service",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7",lanes:"",oneway:"",flags:"",pts:[[-217.6,-344.5],[-226.5,-378.1],[-227.7,-380.4],[-230.2,-381.6],[-371,-391.8]]},{cls:"tertiary",name:"\u4E2D\u5C71\u8DEF\u4E00\u6BB5",lanes:"",oneway:"no",flags:"",pts:[[-368.1,-445.9],[-371.2,-387.1],[-376.4,-331.1],[-383,-223.2]]}],buildings:[{kind:"house",levels:"",use:"",pts:[[-60.7,375],[-81.5,353.5],[-48.8,322.3],[-28,343.8]]},{kind:"yes",levels:"",use:"",pts:[[141.5,76.2],[112.7,47],[190.5,-28.3],[243.8,32.5],[207.6,66.2],[175.5,68.1],[163.8,56.2]]},{kind:"yes",levels:"",use:"",pts:[[108,42.4],[68.1,-1.1],[142.6,-72.6],[182,-27.3]]},{kind:"yes",levels:"",use:"",pts:[[66.7,-4],[40,-32.1],[95.8,-84.3],[109.4,-71.6],[129.5,-88.1],[141.5,-74.8]]},{kind:"yes",levels:"",use:"restaurant",pts:[[3.7,-44.5],[1.9,-53.5],[32.6,-61.9],[48.9,-45.6],[34.2,-32],[18.1,-49.5]]},{kind:"yes",levels:"",use:"supermarket",pts:[[-291.6,-187.5],[-300.5,-206.3],[-275.1,-213.1],[-260.8,-216.9],[-240.6,-177.7],[-259.6,-163.2],[-277.1,-195.8]]},{kind:"yes",levels:"",use:"car",pts:[[-261.3,-163.6],[-278,-194.4],[-292.9,-185.8],[-298.6,-197.9],[-327.3,-180],[-295.9,-141]]},{kind:"yes",levels:"",use:"car",pts:[[140.9,296.4],[161,309.6],[197.7,260.2],[174.8,257.3],[167.4,244.1],[157.8,257.7],[166.8,265.2]]},{kind:"yes",levels:"",use:"car",pts:[[-276.3,-122.3],[-289.1,-143.7],[-242.6,-172.5],[-229.2,-153.5]]},{kind:"yes",levels:"",use:"",pts:[[-133.4,-9.7],[-115.8,-29.1],[-101.7,-27.5],[-91.7,-13.8],[-89.8,-4.8],[-75.4,16],[-61.7,26.7],[-82,48.9],[-138.4,1.2],[-147.7,12.2],[-168.7,-7.1],[-179.8,5.3],[-183.3,2],[-154.7,-28.3]]},{kind:"yes",levels:"",use:"",pts:[[40.5,110.4],[13,80],[55.9,39.9],[83.2,71.3]]},{kind:"yes",levels:"",use:"",pts:[[58.3,112.1],[50.7,102.9],[84.3,72.2],[97.2,84],[70.3,110.5]]},{kind:"yes",levels:"",use:"",pts:[[-47.4,64.2],[-33.6,49.4],[-27.5,54.7],[-6,32.5],[23.5,61.5],[-12.6,99.5]]},{kind:"residential",levels:"",use:"",pts:[[244.5,187.4],[231.6,166.8],[237.8,163.4],[236.2,161],[239.7,158.9],[241.3,161.4],[246.9,158.4],[259,179.4]]},{kind:"yes",levels:"",use:"place_of_worship",pts:[[-176.8,-389.1],[-180.5,-393.6],[-171.4,-402.5],[-167.4,-398]]},{kind:"industrial",levels:"",use:"",pts:[[-364.9,-321.1],[-363.8,-341.8],[-292.7,-338],[-293.8,-317.3]]},{kind:"industrial",levels:"",use:"",pts:[[-315.2,-218.3],[-272.3,-233.9],[-302,-304.1],[-323.2,-295.7],[-345.5,-286.3]]},{kind:"yes",levels:"",use:"",pts:[[-126,-261.1],[-141.3,-257.2],[-144.6,-270.2],[-129.4,-274.1]]},{kind:"yes",levels:"",use:"",pts:[[-142.5,-282.2],[-153.2,-282.5],[-153.2,-307.4],[-141.8,-306.9],[-141.8,-303.1],[-140.2,-303.2],[-140.2,-300.5],[-142.2,-300.6],[-142.6,-285.2]]},{kind:"yes",levels:"",use:"",pts:[[-216.5,-90.6],[-189.6,-102.7],[-186,-108.1],[-196.7,-126.6],[-228.3,-107.2]]},{kind:"yes",levels:"",use:"",pts:[[-196.4,-172.1],[-207.8,-166.6],[-217.9,-160.8],[-204.9,-136.9],[-196.2,-134.5],[-186.3,-139.8]]},{kind:"yes",levels:"",use:"",pts:[[-184.7,-118.8],[-182.9,-119.7],[-182.9,-126.3],[-186.5,-136],[-193.7,-131.3]]},{kind:"yes",levels:"",use:"",pts:[[-103.1,-147.3],[-97.8,-141],[-95.3,-142.1],[-76.3,-123.6],[-66.6,-133.3],[-83.4,-151],[-82.2,-152.7],[-86.4,-159.6],[-89.2,-156.5],[-91.5,-158.4]]},{kind:"yes",levels:"",use:"",pts:[[-55.5,-153],[-67.8,-146.8],[-60.6,-133.2],[-54.6,-135],[-52.6,-137.8],[-48.9,-140.4]]},{kind:"residential",levels:"",use:"",pts:[[55.1,341.1],[58,349.8],[70.8,345.5],[73.9,354.7],[59.8,359.3],[62.8,368],[46.3,373.4],[37.4,347]]},{kind:"roof",levels:"",use:"",pts:[[83.6,221.6],[74,212.3],[69.6,216.9],[71.4,218.5],[65.5,225.3],[67.9,227.5],[62.5,232.7],[71.6,242.2],[77.7,236.1],[75.8,233.8],[81.1,227.8],[79.2,225.8]]}],lines:[{kind:"rail:rail",name:"\u6D77\u5CB8\u7DDA",pts:[[128.6,-114.9],[151.3,-84.8],[220.1,-12.1],[374.2,178.4],[416.1,223.4],[496.8,321.6],[586.2,450.4],[941.6,992.5],[1030.9,1124.7]]},{kind:"water:canal",name:"\u74E6\u78D8\u6EAA",pts:[[548.6,-711.1],[512,-707.7],[487.6,-668.5],[462.1,-605.1],[457,-550.6],[406.2,-493.7],[386.7,-454],[375.1,-408.7],[351.9,-367.8],[302.6,-329.8],[247,-306.1],[209.3,-260.6],[181.4,-218],[152.7,-148],[117.6,-110.3],[73.4,-83.8],[4.8,-62.4],[-87.6,-37.8],[-136.8,-46.1],[-183.2,-39.5],[-266,-97.7],[-340.8,-181.2],[-364.6,-165.7],[-410.8,-142.7],[-448.5,-130.3],[-464.3,-108.9],[-477.8,-84.3],[-502.9,-60.5],[-541.3,-35],[-570.6,-26.7],[-615.8,-.5],[-619.9,3],[-740,154.2],[-746.2,175.3],[-748.2,187.7],[-759,213.6],[-774.6,242.7],[-787.4,259],[-807.5,268.5],[-825.1,266.9],[-840.7,257.8],[-864.8,249.4],[-896.8,254.6],[-950.1,271.7],[-984.2,274.5],[-1039.4,280.5],[-1215.3,253.8],[-1231.8,259.8],[-1259,277.3],[-1272.2,277.7],[-1295.9,262.2],[-1332.7,267.3],[-1385.6,270.5],[-1404.4,265.3],[-1427.7,253.4],[-1540.1,254.7],[-1573.6,251.4],[-1588.7,245.1],[-1606.4,239.9],[-1641.2,243.5],[-1665.7,253.8],[-1688.5,253.4],[-1759.8,255.8],[-1776.7,263.8],[-1797.1,271.3],[-1807.5,267.3],[-1850,245.9],[-1877.6,230.7],[-1905.7,224],[-1928.1,217.2],[-1955.7,211.6],[-1980.2,214],[-2016.2,229],[-2030.3,230.7],[-2042.5,231.2],[-2059.4,226.7],[-2074,220.2],[-2089,209.3],[-2106.2,179.9],[-2145.3,147.9],[-2172.5,122.5],[-2189.2,103.2],[-2207.1,95.3],[-2229.1,93.5],[-2247.4,88.5],[-2259.1,81.2],[-2271.1,71.1],[-2279.5,55.6],[-2280.9,13],[-2293.5,-15.1],[-2315.1,-40.9],[-2360.6,-30.8],[-2510.1,9.1],[-2551.1,27.4],[-2594,64.8],[-2626.3,116]]},{kind:"rail:rail",name:"\u6D77\u5CB8\u7DDA",pts:[[102.9,-144.8],[128.6,-114.9]]},{kind:"rail:rail",name:"\u6D77\u5CB8\u7DDA",pts:[[-207.4,-631],[17.3,-272.3],[70.1,-185.6],[102.9,-144.8]]},{kind:"water:drain",name:"\u540E\u91CC\u6392\u6C34\u6E9D",pts:[[240.3,77.7],[251.6,83],[280.2,115.5],[287.5,128.9],[307.2,158.8],[316.2,185.8],[325.6,204],[342.4,243.6],[350.9,265.8],[357.4,312],[383,367.2],[389.1,383.3],[393,397.6],[416.6,431],[450.7,467.3],[486.5,509.2],[521.2,539.6],[531.9,566.6],[555.4,609.6]]}],areas:[{kind:"cemetery",pts:[[389,-407.1],[405.4,-414.7],[435.3,-410.6],[457.6,-404.8],[483.4,-358.2],[508,-334.3],[530.3,-316.3],[637.6,-205.4],[581.6,-131.2],[567.5,-121.7],[543.3,-118.4],[525.9,-103.6],[527.1,-93.3],[526.3,-79.1],[527.9,-73.3],[533.7,-71.3],[521.8,-44.2],[515.8,-49.8],[509.8,-51],[506.5,-47.8],[507.7,-41.2],[514.3,-33.7],[508.3,-21.5],[498.7,-23.3],[490.6,-29],[459.4,-9.3],[442.8,-3.6],[420,1.2],[444.1,33.7],[451,40.8],[467.2,42.6],[474.4,53.7],[486.7,66.8],[484.3,78.7],[443.8,136.9],[421.5,162.2],[419.9,189.1],[411.9,193.3],[373.2,151.5],[243.8,4.7],[212.8,-67.5],[209.2,-95.2],[203.2,-100],[190.9,-98.2],[189.7,-113.4],[183.1,-121.7],[160,-142.6],[184.9,-184.1],[189.7,-196],[210.1,-185.6],[222.1,-217.8],[208.9,-236.6],[277.1,-298.9],[306.5,-328.8],[343.8,-356.8],[364.5,-370.2],[380.7,-383.3],[389.7,-395.9]]},{kind:"garages",pts:[[-177.4,-251.1],[-190.6,-246.9],[-211.3,-237.2],[-199.1,-201],[-160.4,-217.3]]},{kind:"commercial",pts:[[-353.5,-63.1],[-299.3,-97.8],[-282.5,-76.2],[-299.1,-64.8],[-339.7,-48.5]]},{kind:"grass",pts:[[3.3,-43.1],[23.4,-23.4],[33.2,-31.7],[17.1,-48.5]]},{kind:"industrial",pts:[[-187.5,1.2],[-156.8,-33.4],[-153.1,-35.7],[-136.2,-38.5],[-116.2,-33],[-103.8,-32.4],[-89,-15.3],[-86.9,-6],[-74.5,13.2],[-60.6,25.4],[-56.8,32.7],[-84,51.4],[-136.4,5.3],[-145.8,14.9],[-168.7,-5.9],[-180.5,7.5]]},{kind:"industrial",pts:[[290.6,398.3],[301.3,380.5],[278.9,354.2],[291.7,349.3],[311.2,351.1],[358.5,319.5],[372.9,355.3],[386,380.3],[390.1,401.3],[402.3,415.5],[396.4,420.5],[365.1,386.8],[338.8,408.5],[340.4,411.5],[326.8,426.1]]},{kind:"industrial",pts:[[137.4,93.9],[25.3,-21.7],[97.4,-86.8],[109.6,-75.2],[130.8,-93.6],[260.6,47.7],[242.1,65],[230.7,63.9],[212.2,66.6],[211.3,72.6],[179.5,76.9],[147.2,87.2]]},{kind:"industrial",pts:[[-206.9,287.4],[-209.7,272.6],[-204.5,270.4],[-212.4,264.2],[-202.3,250.7],[-200.2,236.4],[-195.3,233.7],[-195.8,218],[-201.2,210.7],[-195.8,199.6],[-164.5,180.2],[-145.5,164.8],[-135,160.6],[-83.6,115.8],[-17.1,179.5],[-41.8,204.5],[-53.3,194.2],[-82.4,218.7],[-70.8,229.1],[-74.1,233.1],[-83.3,234.3],[-83.6,253.2]]},{kind:"playground",pts:[[27,-27],[23.6,-30.5],[26.8,-33.3],[30.4,-29.9]]},{kind:"farmland",pts:[[-219.8,-337.9],[-212.3,-304.3],[-206.4,-301.2],[-217.8,-255.6],[-259,-240.5],[-265.5,-251.2],[-233.6,-320.4]]}],points:{signal:[[-426.5,-154.9],[-383,-223.2],[-360.7,-190.2],[-172.1,-262.6],[-131.5,66.9],[83.3,295],[89.8,272.3],[124.6,297.3],[209.9,360.9]],"amenity:fuel":[[-359.9,-271.2]],bus_stop:[[-425.3,-172.5],[-326.7,-119.5],[-316.1,-133.7],[-204.2,-242.8],[-103.1,301.1],[-85.4,128.2],[-78.9,306.8],[-29.4,151.5],[202.4,347.4],[223.6,388.5]],power_tower:[[48.5,-290.3]],"amenity:charging_station":[[-360.4,-257.3],[66.1,209.9]],"shop:convenience":[[68.3,282.9]]},addresses:{\u5927\u767C\u8DEF:[[-154.5,-255.3],[-83.4,-134.8],[21.7,-41.7],[59.4,-14.4],[21.1,41.1],[53.4,50.3],[96.8,16.6],[80.2,80],[119.5,73.8],[147,103.9],[165.2,126.3],[100.3,198.1],[113.9,223.8],[125.6,214.3]],\u5927\u767C\u8DEF83\u5DF7:[[-138.9,-104.7]],\u4E2D\u5C71\u8DEF\u4E00\u6BB5908\u5DF7:[[-193.5,-311.4],[-195.2,-306.4],[-196.9,-301.6],[-198.3,-297],[-184.7,-282.2],[-205.2,-261.3],[-199.3,-263.5],[-191.3,-266.1],[-188.3,-266.8],[-182.9,-268.7],[-106.7,-239.9],[-106.2,-233.8],[-113.3,-225.5],[-103.1,-233.4],[-111.7,-221.9],[-104.7,-228.4],[-97,-217.3],[-90.9,-209.7],[-87.2,-203.9],[-83.7,-199.1],[-81.1,-195.2],[-78.8,-192],[-79.9,-189.5],[-76.3,-187.2],[-77.5,-185.8],[-72.8,-181.7],[-69,-177.2],[-66.8,-173],[-63.8,-169.4],[-49.6,-139.2],[-30.1,-134.6],[-39.5,-120.4],[-26.2,-129],[-20.1,-123.7],[-34.8,-91.8],[-28,-98.1],[-22,-102.4],[-12.8,-109.2],[-7.7,-113.5]],\u5927\u667A\u8857:[[48.5,304.6],[53.1,304.7],[57.8,304.3],[62.4,304.1],[67.1,304.1]],\u4E2D\u5C71\u8DEF\u4E00\u6BB5:[[39.7,250.4],[41.6,256.2],[45.3,260.6],[52,259.7],[56.2,263],[59.6,266.1],[63.5,269],[67.5,272.1],[112.6,271.2],[116.4,278.3],[120.1,281.3],[96.2,309.2],[94.2,312],[124.4,284.4],[130,284.9],[150.4,269.2],[133.2,286.5],[147,274],[143.6,278.7],[113.5,312.9]],\u5F48\u6B63\u8DEF:[[70.8,275.3],[81.5,306.3],[82.9,312.7],[84.4,317.6],[78.3,324.3],[85.6,322.8]]},village:{name:"\u5CB7\u5C71\u91CC",pts:[[-340.1,-153.8],[-358.2,-175.6],[-485.1,-376.7],[-368.1,-448.7],[-348.4,-631],[-349.3,-686.4],[-303.6,-689.1],[-275.6,-694.4],[-260.6,-702.3],[-242.9,-674],[-164.6,-674],[-67.1,-668.7],[9.6,-676],[251.3,-819.8],[342,-878.1],[359.2,-837.1],[377.7,-782.4],[395,-750.5],[474.6,-729.7],[484.6,-717.8],[500,-708.2],[528.3,-712],[503.7,-620.8],[476.7,-503.3],[455.6,-467.3],[380.2,-377.9],[244,-235],[178.1,-149.5],[137.7,-111.6],[9.2,-52.3],[-48.9,-30.9],[-98.2,-25.6],[-137.9,-30.6],[-179.5,-49.6],[-212.7,-75.1],[-302.2,-153],[-326.8,-157.9]]}};var a7=Wn.meta,ds=i=>({x:i[0],z:-i[1]}),ju={tertiary:{width:15,y:.03,mark:"double"},residential:{width:8,y:.026,mark:"dash"},unclassified:{width:6,y:.022,mark:"none"},service:{width:4.2,y:.018,mark:"none"},track:{width:3,y:.014,mark:"none"}},td={\u5927\u767C\u8DEF:10,\u5927\u767C\u6A4B:10,\u4E2D\u5C71\u8DEF\u4E00\u6BB5:20,\u9806\u5929\u8DEF:18,\u4E2D\u5C71\u8DEF\u4E00\u6BB51158\u5DF7:12},fs=Wn.roads.map((i,t)=>{let e=ju[i.cls]||ju.service;return{id:t,cls:i.cls,name:i.name,pts:i.pts.map(ds),width:td[i.name]||e.width,y:e.y,mark:td[i.name]>=10&&e.mark==="none"?"dash":e.mark,bridge:i.flags.includes("b"),tunnel:i.flags.includes("t")}}),ed=Wn.buildings.map(i=>({kind:i.kind,levels:parseInt(i.levels,10)||0,use:i.use,pts:i.pts.map(ds)})),ir=Wn.lines.map(i=>({kind:i.kind,name:i.name,pts:i.pts.map(ds)})),nd=Wn.areas.map(i=>({kind:i.kind,pts:i.pts.map(ds)})),Kc=Object.fromEntries(Object.entries(Wn.points).map(([i,t])=>[i,t.map(ds)])),id=Object.fromEntries(Object.entries(Wn.addresses).map(([i,t])=>[i,t.map(ds)])),Qc=Wn.village?{name:Wn.village.name,pts:Wn.village.pts.map(ds)}:null;function K0(i){let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e].x-i[e-1].x,i[e].z-i[e-1].z);return t}function yi(i,t){let e=0;for(let n=1;n<i.length;n++){let s=i[n-1],r=i[n],a=Math.hypot(r.x-s.x,r.z-s.z);if(t<=e+a||n===i.length-1){let o=a?Math.min(1,Math.max(0,(t-e)/a)):0;return{x:s.x+(r.x-s.x)*o,z:s.z+(r.z-s.z)*o,dx:(r.x-s.x)/(a||1),dz:(r.z-s.z)/(a||1)}}e+=a}return{x:i[0].x,z:i[0].z,dx:1,dz:0}}function jc(i,t,e){let n={d:1/0,s:0,x:0,z:0,dx:1,dz:0},s=0;for(let r=1;r<i.length;r++){let a=i[r-1],o=i[r],l=o.x-a.x,c=o.z-a.z,h=l*l+c*c,u=Math.sqrt(h),d=h?((t-a.x)*l+(e-a.z)*c)/h:0;d=Math.min(1,Math.max(0,d));let f=a.x+l*d,p=a.z+c*d,_=Math.hypot(t-f,e-p);_<n.d&&(n={d:_,s:s+u*d,x:f,z:p,dx:l/(u||1),dz:c/(u||1)}),s+=u}return n}function Wi(i,t,e=60){let n=null;for(let s of fs){let r=jc(s.pts,i,t);r.d<e&&(!n||r.d<n.d)&&(n={...r,road:s})}return n}function th(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let a=i[s],o=i[r];a.z>e!=o.z>e&&t<(o.x-a.x)*(e-a.z)/(o.z-a.z)+a.x&&(n=!n)}return n}function sd(i){let t=0,e=0;for(let n of i)t+=n.x,e+=n.z;return{x:t/i.length,z:e/i.length}}function q4(i){let t=fs.filter(s=>i.includes(s.name)).map(s=>s.pts.slice());if(!t.length)return[];t.sort((s,r)=>r[0].z-s[0].z);let e=t.shift(),n=0;for(;t.length&&n++<50;){let s=e[e.length-1],r=e[0],a=!1;for(let o=0;o<t.length;o++){let l=t[o],c=l[0],h=l[l.length-1];if(Math.hypot(c.x-s.x,c.z-s.z)<1.5){e=e.concat(l.slice(1)),t.splice(o,1),a=!0;break}if(Math.hypot(h.x-s.x,h.z-s.z)<1.5){e=e.concat(l.reverse().slice(1)),t.splice(o,1),a=!0;break}if(Math.hypot(h.x-r.x,h.z-r.z)<1.5){e=l.concat(e.slice(1)),t.splice(o,1),a=!0;break}if(Math.hypot(c.x-r.x,c.z-r.z)<1.5){e=l.reverse().concat(e.slice(1)),t.splice(o,1),a=!0;break}}if(!a)break}return e[0].z<e[e.length-1].z&&e.reverse(),e}var ps=q4(["\u5927\u767C\u8DEF","\u5927\u767C\u6A4B"]),Ra=K0(ps),fn={minX:-420,maxX:420,minZ:-520,maxZ:420};var Q0=class{constructor(t=32){this.cell=t,this.grid=new Map,this.polys=[]}_key(t,e){return t*73856093^e*19349663}add(t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let l of t)e=Math.min(e,l.x),n=Math.max(n,l.x),s=Math.min(s,l.z),r=Math.max(r,l.z);let a={pts:t,minX:e,maxX:n,minZ:s,maxZ:r};this.polys.push(a);let o=this.cell;for(let l=Math.floor(e/o);l<=Math.floor(n/o);l++)for(let c=Math.floor(s/o);c<=Math.floor(r/o);c++){let h=this._key(l,c);this.grid.has(h)||this.grid.set(h,[]),this.grid.get(h).push(a)}return a}near(t,e,n){let s=this.cell,r=new Set;for(let a=Math.floor((t-n)/s);a<=Math.floor((t+n)/s);a++)for(let o=Math.floor((e-n)/s);o<=Math.floor((e+n)/s);o++){let l=this.grid.get(this._key(a,o));if(l)for(let c of l)r.add(c)}return r}inside(t,e){for(let n of this.near(t,e,.1))if(t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ&&th(n.pts,t,e))return!0;return!1}resolveCircle(t,e,n){let s=!1,r=0,a=0;for(let o=0;o<2;o++)for(let l of this.near(t,e,n)){if(t<l.minX-n||t>l.maxX+n||e<l.minZ-n||e>l.maxZ+n)continue;let c=1/0,h=0,u=0,d=l.pts;for(let p=0,_=d.length-1;p<d.length;_=p++){let m=d[_],g=d[p],v=g.x-m.x,M=g.z-m.z,y=v*v+M*M,E=y?((t-m.x)*v+(e-m.z)*M)/y:0;E=Math.min(1,Math.max(0,E));let w=m.x+v*E,x=m.z+M*E,b=Math.hypot(t-w,e-x);b<c&&(c=b,h=w,u=x)}if(th(d,t,e)){let p=h-t,_=u-e,m=Math.hypot(p,_)||1;t=h+p/m*n,e=u+_/m*n,r=p/m,a=_/m,s=!0}else if(c<n){let p=t-h,_=e-u,m=Math.hypot(p,_)||1;t=h+p/m*n,e=u+_/m*n,r=p/m,a=_/m,s=!0}}return{x:t,z:e,hit:s,nx:r,nz:a}}};var sn=class{constructor(t=!1){this.p=[],this.n=[],this.uv=[],this.i=[],this.c=t?[]:null}v(t,e,n,s,r,a,o,l,c){return this.p.push(t,e,n),this.n.push(s,r,a),this.uv.push(o,l),this.c&&this.c.push(c?c[0]:1,c?c[1]:1,c?c[2]:1),this.p.length/3-1}triUp(t,e,n,s,r,a){let o=(e.z-t.z)*(n.x-t.x)-(e.x-t.x)*(n.z-t.z),l=this.v(t.x,s,t.z,0,1,0,t.x*r,t.z*r,a),c=this.v(e.x,s,e.z,0,1,0,e.x*r,e.z*r,a),h=this.v(n.x,s,n.z,0,1,0,n.x*r,n.z*r,a);o>=0?this.i.push(l,c,h):this.i.push(l,h,c)}wall(t,e,n,s,r,a,o,l,c,h,u){let d=this.v(t.x,n,t.z,r,0,a,o,c,u),f=this.v(e.x,n,e.z,r,0,a,l,c,u),p=this.v(e.x,s,e.z,r,0,a,l,h,u),_=this.v(t.x,s,t.z,r,0,a,o,h,u),m=-(e.z-t.z),g=e.x-t.x;m*r+g*a>=0?this.i.push(d,f,p,d,p,_):this.i.push(d,p,f,d,_,p)}empty(){return this.i.length===0}build(){let t=new _e;return t.setAttribute("position",new te(this.p,3)),t.setAttribute("normal",new te(this.n,3)),t.setAttribute("uv",new te(this.uv,2)),this.c&&t.setAttribute("color",new te(this.c,3)),t.setIndex(this.i),t.computeBoundingSphere(),t}};function Mi(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[s],a=i[Math.max(0,s-1)],o=i[Math.min(e-1,s+1)],l=r.x-a.x,c=r.z-a.z,h=o.x-r.x,u=o.z-r.z,d=Math.hypot(l,c),f=Math.hypot(h,u);(s===0||d<1e-6)&&(l=h,c=u,d=f),(s===e-1||f<1e-6)&&(h=l,u=c,f=d),d=d||1,f=f||1,l/=d,c/=d,h/=f,u/=f;let p=l+h,_=c+u,m=Math.hypot(p,_);m<1e-4&&(p=l,_=c,m=1),p/=m,_/=m;let g=t/Math.max(.5,l*p+c*_);n.push({x:r.x-_*g,z:r.z+p*g})}return n}function Cn(i,t,e,n,s,r){if(t.length<2)return;let a=Mi(t,e),o=Mi(t,-e);for(let l=0;l<t.length-1;l++)i.triUp(a[l],o[l],o[l+1],n,s,r),i.triUp(a[l],o[l+1],a[l+1],n,s,r)}function rd(i,t,e,n,s,r,a,o=14){let l={x:t,z:e};for(let c=0;c<o;c++){let h=c/o*Math.PI*2,u=(c+1)/o*Math.PI*2;i.triUp(l,{x:t+Math.cos(h)*n,z:e+Math.sin(h)*n},{x:t+Math.cos(u)*n,z:e+Math.sin(u)*n},s,r,a)}}function Y4(i,t,e,n,s,r,a,o){let l=e?Mi(t,e):t,c=K0(l);for(let h=a*.5;h+r<c;h+=r+a){let u=yi(l,h),d=yi(l,h+r);Cn(i,[u,d],n/2,s,.1,o)}}function ad(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=i[n].x*i[e].z-i[e].x*i[n].z;return t/2}function Pa(i,t,e,n,s){let r=t.map(o=>new It(o.x,o.z)),a=kr.triangulateShape(r,[]);for(let o of a)i.triUp(t[o[0]],t[o[1]],t[o[2]],e,n,s)}function Ca(i,t,e,n,s,r,a,o,l,c=.25){let h=ad(e)>0,u=0;for(let d=0;d<e.length;d++){let f=e[d],p=e[(d+1)%e.length],_=p.x-f.x,m=p.z-f.z,g=Math.hypot(_,m);if(g<.05)continue;let v=m/g,M=-_/g;h||(v=-v,M=-M),i.wall(f,p,n,n+s,v,M,u/r,(u+g)/r,0,s/a,o),u+=g}t&&Pa(t,e,n+s,c,l)}function nh(i,t,e,n,s,r){let a=-n,o=e,l=s/2,c=r/2;return[{x:i+e*c-a*l,z:t+n*c-o*l},{x:i+e*c+a*l,z:t+n*c+o*l},{x:i-e*c+a*l,z:t-n*c+o*l},{x:i-e*c-a*l,z:t-n*c-o*l}]}function od(i,t,e){let n=Ta(437003),s=new Ee;s.name="world",i.add(s);let r=new Q0(32),a=[],o={},l=(V,$)=>o[V]=$;l("asphalt",new re({map:t.asphalt,normalMap:t.asphaltN,normalScale:new It(.6,.6),roughness:.93,metalness:0,color:16777215})),l("mark",new re({vertexColors:!0,roughness:.6,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),l("concrete",new re({map:t.concrete,roughness:.9,vertexColors:!0})),l("ground",new re({map:t.ground,roughness:1})),l("area",new re({vertexColors:!0,roughness:.95,map:t.concrete,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),l("farm",new re({map:t.farm,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),l("metal",new re({map:t.metal,normalMap:t.metalN,roughness:.5,metalness:.15,vertexColors:!0})),l("wall",new re({map:t.wall,roughness:.9,vertexColors:!0})),l("roof",new re({map:t.roof,roughness:.95,vertexColors:!0})),t.facades.forEach((V,$)=>l("facade"+$,new re({map:V.map,emissiveMap:V.emissive,emissive:16777215,emissiveIntensity:0,roughness:.8,vertexColors:!0}))),l("water",new re({color:2375738,roughness:.08,metalness:0,normalMap:t.waterN,normalScale:new It(.35,.35),envMapIntensity:1.4,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),l("ballast",new re({map:t.ballast,roughness:1})),l("steel",new re({color:9080208,roughness:.35,metalness:.9})),l("pole",new re({color:9276036,roughness:.9,map:t.concrete})),l("dark",new re({color:2434858,roughness:.7,metalness:.3})),l("lamp",new re({color:5592405,emissive:16767400,emissiveIntensity:0,roughness:.4})),l("sigR",new re({color:3342336,emissive:16722458,emissiveIntensity:0})),l("sigY",new re({color:3351040,emissive:16757760,emissiveIntensity:0})),l("sigG",new re({color:10770,emissive:1965962,emissiveIntensity:0})),l("sign",new re({color:2056112,roughness:.5,metalness:.2})),l("trunk",new re({color:5982778,roughness:1})),l("leaf",new re({color:4155956,roughness:.95,flatShading:!0})),l("tank",new re({color:13225168,roughness:.25,metalness:.95})),l("wire",new Gs({color:1118740}));let c=(V,$,{cast:Q=!0,receive:at=!0,name:ct}={})=>{let st=new ve(V,$);return st.castShadow=Q,st.receiveShadow=at,ct&&(st.name=ct),s.add(st),st};{let V=new pi(3200,3200,1,1);V.rotateX(-Math.PI/2);let $=V.attributes.uv;for(let Q=0;Q<$.count;Q++)$.setXY(Q,$.getX(Q)*266,$.getY(Q)*266);c(V,o.ground,{cast:!1,name:"ground"})}{let V=new sn(!0),$=new sn(!1),Q={industrial:[.62,.62,.6],commercial:[.7,.68,.64],garages:[.55,.55,.55],cemetery:[.5,.58,.46],grass:[.42,.62,.36],playground:[.7,.45,.36]};for(let at of nd)at.pts.length<3||(at.kind==="farmland"?Pa($,at.pts,.006,1/8):Pa(V,at.pts,at.kind==="grass"||at.kind==="playground"?.012:.008,1/4,Q[at.kind]||[.6,.6,.6]));V.empty()||c(V.build(),o.area,{cast:!1,name:"areas"}),$.empty()||c($.build(),o.farm,{cast:!1,name:"farmland"})}{let V=new sn(!1),$=new sn(!0);for(let Q of ir){if(!Q.kind.startsWith("water"))continue;let at=Q.kind==="water:canal"?5:1.6;Cn($,Q.pts,at+1.2,.004,1/4,[.75,.75,.73]),Cn(V,Q.pts,at,.01,1/5)}V.empty()||(c($.build(),o.concrete,{cast:!1,name:"banks"}),c(V.build(),o.water,{cast:!1,name:"water"}))}{let V=new sn(!1),$=new sn(!0),Q=new sn(!0),at=[1,.78,.1],ct=[.92,.92,.9];for(let st of fs){let wt=st.width/2;st.cls!=="track"&&st.width>=6&&Cn(Q,st.pts,wt+.6,st.y-.008,1/4,[.8,.8,.78]),Cn(V,st.pts,wt,st.y,1/6),rd(V,st.pts[0].x,st.pts[0].z,wt,st.y,1/6);let Bt=st.pts[st.pts.length-1];rd(V,Bt.x,Bt.z,wt,st.y,1/6);let Ut=st.y+.012;st.mark==="double"?(Cn($,Mi(st.pts,.16),.06,Ut,.1,at),Cn($,Mi(st.pts,-.16),.06,Ut,.1,at)):st.mark==="dash"&&Y4($,st.pts,0,.12,Ut,4,6,at),st.width>=7&&(Cn($,Mi(st.pts,wt-.35),.07,Ut,.1,ct),Cn($,Mi(st.pts,-(wt-.35)),.07,Ut,.1,ct))}c(Q.build(),o.concrete,{cast:!1,name:"gutters"}),c(V.build(),o.asphalt,{cast:!1,name:"roads"}),c($.build(),o.mark,{cast:!1,name:"markings"})}let h=new sn(!0),u=new sn(!0),d=new sn(!0),f=t.facades.map(()=>new sn(!0)),p=[],_=[[.46,.55,.62],[.36,.5,.45],[.6,.57,.5],[.28,.4,.6],[.52,.53,.54],[.62,.36,.3]];for(let V of ed){if(V.pts.length<3)continue;let $=Math.abs(ad(V.pts));if(V.kind==="roof"){Pa(d,V.pts,4.6,.25,[.6,.62,.66]);continue}if(r.add(V.pts),V.kind==="industrial"||V.kind==="yes"&&$>260&&!V.use){let Q=7+($>1500?3:0)+n()*2,at=_[n()*_.length|0];Ca(h,h,V.pts,0,Q,2,2,at,[at[0]*.8,at[1]*.8,at[2]*.8],.5)}else if(V.use==="place_of_worship")Ca(u,d,V.pts,0,6.5,4,4,[.8,.6,.46],[.7,.26,.14]);else if(V.use){let Q=5+n()*1.5;Ca(u,d,V.pts,0,Q,4,4,[.7,.68,.62],[.55,.55,.55])}else if(V.kind==="house"||V.kind==="residential"){let Q=V.levels||3,at=n()*f.length|0;Ca(f[at],d,V.pts,0,Q*3.3,4.6,13.2,[.85,.85,.85],[.55,.55,.55]),p.push(sd(V.pts),Q*3.3)}else{let Q=3.6+n()*3.4;Ca(u,d,V.pts,0,Q,4,4,[.6+n()*.12,.6,.56],[.5,.5,.5])}}let m=[];for(let[V,$]of Object.entries(id))for(let Q=0;Q<$.length;Q++){let at=$[Q];if(r.inside(at.x,at.z))continue;let ct=Wi(at.x,at.z,45);if(!ct)continue;let st=ct.x-at.x,wt=ct.z-at.z,Bt=Math.hypot(st,wt);Bt<.5&&(st=-ct.dz,wt=ct.dx,Bt=1),st/=Bt,wt/=Bt;let Ut=99;for(let q=0;q<$.length;q++)q!==Q&&(Ut=Math.min(Ut,Math.hypot($[q].x-at.x,$[q].z-at.z)));let Xt=Jt(Ut,3.8,5.6)-.15,ne=10+n()*3,ue=n()<.15?2:n()<.8?3:4,N=Math.max(Bt,ct.road.width/2+1),ge=ct.x-st*(N+ne/2-.3),Qt=ct.z-wt*(N+ne/2-.3);if(m.some(q=>Math.hypot(q.cx-ge,q.cz-Qt)<3.2)||r.inside(ge,Qt))continue;let $t=nh(ge,Qt,st,wt,Xt,ne);if($t.some(q=>{let dt=Wi(q.x,q.z,20);return dt&&dt.d<dt.road.width/2-.2}))continue;m.push({cx:ge,cz:Qt}),r.add($t);let ft=ue*3.3+.9,ye=n()*f.length|0,Ot=.6+n()*.28,Gt=[Ot,Ot*(.94+n()*.06),Ot*(.86+n()*.1)];f[ye].wall($t[0],$t[1],0,ue*3.3,st,wt,0,1,0,ue/4,Gt),u.wall($t[0],$t[1],ue*3.3,ft,st,wt,0,Xt/4,0,.2,Gt);let C=-wt,S=st;u.wall($t[1],$t[2],0,ft,C,S,0,ne/4,0,ft/4,Gt),u.wall($t[2],$t[3],0,ft,-st,-wt,0,Xt/4,0,ft/4,Gt),u.wall($t[3],$t[0],0,ft,-C,-S,0,ne/4,0,ft/4,Gt),Pa(d,$t,ft-.5,.25,[.55,.55,.55]),n()<.7&&p.push({x:ge-st*(ne/2-1.6)+C*(n()-.5)*(Xt-2),z:Qt-wt*(ne/2-1.6)+S*(n()-.5)*(Xt-2)},ft-.5)}h.empty()||c(h.build(),o.metal,{name:"sheds"}),u.empty()||c(u.build(),o.wall,{name:"walls"}),d.empty()||c(d.build(),o.roof,{name:"roofs"}),f.forEach((V,$)=>{V.empty()||c(V.build(),o["facade"+$],{name:"facade"+$})});let g={},v=(V,$,Q)=>{(g[V]=g[V]||[]).push($.clone().applyMatrix4(Q))},M=new oe,y=new En,E=new On,w=new F(1,1,1),x=(V,$,Q,at=0,ct=0,st=0,wt=1,Bt=1,Ut=1)=>M.compose(new F(V,$,Q),y.setFromEuler(E.set(ct,at,st,"YXZ")),w.set(wt,Bt,Ut)).clone(),b=(V,$,Q,at=8)=>new Tn(V,$,Q,at),R=(V,$,Q)=>new cn(V,$,Q),A=b(.13,.17,9.5),D=R(2.2,.1,.1),P=b(.05,.05,.25,6),O=b(.3,.3,.9,10),I=b(.07,.1,8,8),W=b(.04,.04,2,6),Y=R(.7,.12,.28),H=R(.5,.04,.2),tt=b(.55,.55,1.3,14),k=R(1,.5,1);for(let V=0;V<p.length;V+=2){let $=p[V],Q=p[V+1];v("steel",k,x($.x,Q+.25,$.z)),v("tank",tt,x($.x,Q+1.15,$.z))}let B=5,z=[],K=null;for(let V=12;V<Ra-8;V+=38){let $=yi(ps,V),Q=-$.dz,at=$.dx,ct=$.x+Q*(B+1),st=$.z+at*(B+1),wt=Math.atan2($.dx,$.dz);if(r.inside(ct,st)){K=null;continue}v("pole",A,x(ct,4.75,st)),v("dark",D,x(ct,8.9,st,wt)),n()<.3&&v("steel",O,x(ct+Q*.45,7.2,st+at*.45));let Bt=[-.95,0,.95].map(Ut=>new F(ct+Q*Ut,9.05,st+at*Ut));if(Bt.forEach(Ut=>v("dark",P,x(Ut.x,9.05,Ut.z))),K)for(let Ut=0;Ut<3;Ut++){let Xt=K[Ut],ne=Bt[Ut];for(let ue=0;ue<8;ue++){let N=ue/8,ge=(ue+1)/8,Qt=$t=>-1.1*4*$t*(1-$t);z.push(Kt(Xt.x,ne.x,N),Xt.y+Qt(N),Kt(Xt.z,ne.z,N),Kt(Xt.x,ne.x,ge),Xt.y+Qt(ge),Kt(Xt.z,ne.z,ge))}}K=Bt}for(let V=26;V<Ra-6;V+=42){let $=yi(ps,V),Q=$.dz,at=-$.dx,ct=$.x+Q*(B+.9),st=$.z+at*(B+.9);if(r.inside(ct,st))continue;let wt=Math.atan2(-Q,-at);v("pole",I,x(ct,4,st)),v("pole",W,x(ct-Q*.9,7.95,st-at*.9,wt,Math.PI/2)),v("dark",Y,x(ct-Q*1.9,7.9,st-at*1.9,wt+Math.PI/2)),v("lamp",H,x(ct-Q*1.9,7.83,st-at*1.9,wt+Math.PI/2)),a.push({x:ct-Q*1.9,y:7.7,z:st-at*1.9})}let ht=b(.09,.11,5.6),X=b(.05,.05,3.2,6),ut=R(1.25,.42,.3),mt=new un(.13,10,8);for(let V of Kc.signal||[]){let $=Wi(V.x,V.z,30),Q=$?$.dx:1,at=$?$.dz:0,ct=($?$.road.width/2:5)+.8,st=V.x-at*ct,wt=V.z+Q*ct,Bt=Math.atan2(Q,at);v("pole",ht,x(st,2.8,wt)),v("pole",X,x(st+at*1.6,5.5,wt-Q*1.6,Bt,0,Math.PI/2)),v("dark",ut,x(st+at*2.6,5.5,wt-Q*2.6,Bt)),["sigR","sigY","sigG"].forEach((Ut,Xt)=>v(Ut,mt,x(st+at*2.6+Math.cos(Bt)*(Xt-1)*.4-Q*.16,5.5,wt-Q*2.6-Math.sin(Bt)*(Xt-1)*.4-at*.16)))}let yt=b(.04,.04,2.6,6),lt=b(.3,.3,.04,16);for(let V of Kc.bus_stop||[]){let $=Wi(V.x,V.z,30),Q=($?$.road.width/2:4)+.9,at=$?$.dx:1,ct=$?$.dz:0,st=$&&(V.x-$.x)*-ct+(V.z-$.z)*at<0?-1:1,wt=($?$.x:V.x)-ct*Q*st,Bt=($?$.z:V.z)+at*Q*st;v("steel",yt,x(wt,1.3,Bt)),v("sign",lt,x(wt,2.45,Bt,Math.atan2(at,ct),0,Math.PI/2))}let G=R(1,.95,.28);for(let V of fs)if(!(!V.bridge||V.width<6))for(let $ of[1,-1]){let Q=Mi(V.pts,$*(V.width/2+.25));for(let at=0;at<Q.length-1;at++){let ct=Q[at],st=Q[at+1],wt=Math.hypot(st.x-ct.x,st.z-ct.z);v("pole",G,x((ct.x+st.x)/2,.47,(ct.z+st.z)/2,Math.atan2(st.x-ct.x,st.z-ct.z)+Math.PI/2,0,0,wt+.3,1,1)),r.add(nh((ct.x+st.x)/2,(ct.z+st.z)/2,-(st.z-ct.z)/wt,(st.x-ct.x)/wt,wt+.3,.3))}}{let V=new sn(!0),$=new sn(!1),Q=new sn(!1),at=R(.22,7.2,.22),ct=R(3,.08,.08);for(let st of ir){if(st.kind!=="rail:rail")continue;Cn(V,st.pts,4.6,.05,1/4,[.62,.6,.56]),Cn($,st.pts,2.3,.32,1/3);for(let Ut of[.5335,-.5335])Cn(Q,Mi(st.pts,Ut),.035,.5,1);let wt=K0(st.pts),Bt=null;for(let Ut=10;Ut<wt;Ut+=50){let Xt=yi(st.pts,Ut),ne=Xt.x-Xt.dz*3.1,ue=Xt.z+Xt.dx*3.1;v("steel",at,x(ne,3.6,ue)),v("steel",ct,x(ne+Xt.dz*1.5,6.2,ue-Xt.dx*1.5,Math.atan2(Xt.dx,Xt.dz)+Math.PI/2));let N=new F(Xt.x,5.6,Xt.z);Bt&&Bt.distanceTo(N)<60&&z.push(Bt.x,Bt.y,Bt.z,N.x,N.y,N.z),Bt=N}}$.empty()||(c(V.build(),o.concrete,{cast:!1,name:"rail-embankment"}),c($.build(),o.ballast,{cast:!1,name:"ballast"}),c(Q.build(),o.steel,{cast:!1,name:"rails"}))}for(let[V,$]of Object.entries(g))c(J0($,!1),o[V],{name:"props-"+V,receive:!V.startsWith("sig")&&V!=="lamp"});if(z.length){let V=new _e;V.setAttribute("position",new te(z,3));let $=new is(V,o.wire);$.name="wires",s.add($)}{let V=e.trees,$=new Tn(.12,.2,1,6);$.translate(0,.5,0);let Q=new Gr(1,1),at=new ks($,o.trunk,V),ct=new ks(Q,o.leaf,V*2),st=new Ce,wt=new zt,Bt=0,Ut=0;for(;Bt<V&&Ut++<V*30;){let Xt=Kt(fn.minX,fn.maxX,n()),ne=Kt(fn.minZ,fn.maxZ,n()),ue=Wi(Xt,ne,14);if(ue&&ue.d<ue.road.width/2+2.2||r.inside(Xt,ne))continue;let N=!1;for(let $t of ir)if(jc($t.pts,Xt,ne).d<7){N=!0;break}if(N)continue;let ge=3.5+n()*4.5,Qt=1.4+n()*1.6;st.position.set(Xt,0,ne),st.rotation.set(0,n()*6.28,0),st.scale.set(1+n()*.6,ge*.55,1+n()*.6),st.updateMatrix(),at.setMatrixAt(Bt,st.matrix),st.position.set(Xt,ge*.62,ne),st.scale.set(Qt,Qt*(.8+n()*.4),Qt),st.updateMatrix(),ct.setMatrixAt(Bt*2,st.matrix),ct.setColorAt(Bt*2,wt.setHSL(.27+n()*.07,.4+n()*.2,.26+n()*.1)),st.position.set(Xt+(n()-.5)*Qt,ge*.62+Qt*.55,ne+(n()-.5)*Qt),st.scale.setScalar(Qt*.7),st.updateMatrix(),ct.setMatrixAt(Bt*2+1,st.matrix),ct.setColorAt(Bt*2+1,wt.setHSL(.26+n()*.08,.45,.3+n()*.1)),r.add(nh(Xt,ne,1,0,.5,.5)),Bt++}at.count=Bt,ct.count=Bt*2,at.castShadow=ct.castShadow=!0,ct.receiveShadow=!0,at.name="trunks",ct.name="leaves",s.add(at,ct)}let Nt=0;function Ct(V,$){t.waterN.offset.x+=V*.02,t.waterN.offset.y+=V*.035;let Q=$.night;for(let st=0;st<t.facades.length;st++)o["facade"+st].emissiveIntensity=Q*.9;o.lamp.emissiveIntensity=Q>.25?6:0,Nt=(Nt+V)%60;let at=Nt<26?"G":Nt<30?"Y":"R";o.sigG.emissiveIntensity=at==="G"?4:0,o.sigY.emissiveIntensity=at==="Y"?4:0,o.sigR.emissiveIntensity=at==="R"?4:0;let ct=$.wet||0;o.asphalt.roughness=Kt(.93,.32,ct),o.asphalt.color.setScalar(Kt(1,.55,ct)),o.asphalt.envMapIntensity=Kt(.6,1.6,ct),o.leaf.color.setHex(4155956).multiplyScalar(1-ct*.2)}return{group:s,colliders:r,lamps:a,mats:o,update:Ct,houses:m.length}}var Ia=class i extends ve{constructor(){let t=i.SkyShader,e=new me({name:t.name,uniforms:Ze.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:$e,depthWrite:!1});super(new cn(1,1,1),e),this.isSky=!0}};Ia.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new F},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var sr=[10129,-1672,-144,1,9599,-5270,-62,16,21392,1918,-5,124,21990,-6083,-1,71,27923,3878,3,0,7917,4600,8,80,7863,-820,18,-3,11483,523,40,43,2443,-5724,45,-16,8879,741,45,150,21096,-6037,61,-23,29770,887,76,22,18665,-6310,77,-24,6898,1651,87,154,20130,-1116,98,-23,24735,-2643,106,187,11633,2803,116,99,34441,-2962,117,14,19193,-5969,125,-24,31036,4528,125,9,21990,-6084,135,90,15209,1197,136,-9,10466,-2897,150,-21,11365,3189,158,3,18779,-5711,159,160,26340,-3710,162,-23,8128,635,164,-22,8157,2861,165,-13,13830,-6972,167,7,8405,-120,169,-18,33206,-4696,173,-7,8519,-194,174,-20,12238,-4734,175,-14,19351,5596,176,-2,5108,4986,179,48,27604,-3438,179,-3,16593,6175,181,106,10710,-2639,183,67,20689,4931,185,-10,12563,-5951,186,120,26433,-4300,186,41,8988,4495,190,8,25217,-6903,191,145,9943,1640,193,0,13118,-5471,193,4,30641,-5674,194,-12,3795,8926,197,64,9567,-1796,198,-24,14190,-866,199,144,3179,2346,201,115,15499,1984,201,113,1090,-1799,204,102,28382,-2630,205,-13,21167,-3637,206,101,210,2909,207,-4,1743,3562,207,158,8694,-967,207,-17,22268,7416,207,147,34067,-4688,207,161,26373,1256,208,16,4704,4096,209,0,3097,4233,210,137,17726,1457,214,9,1418,6072,215,-5,19038,-4896,220,-2,12090,-4e3,221,-27,13927,-5928,221,19,23367,2671,222,3,13700,-4343,223,167,20098,5493,223,6,30556,4026,223,67,1013,5654,224,117,26915,5149,224,152,8300,-30,225,-17,229,5915,228,38,20497,-5347,229,-17,24008,-2262,229,-12,25254,-3429,229,114,22048,-4739,230,-15,21888,-4216,233,-16,16546,5638,234,3,22125,2707,235,97,32605,988,238,152,26562,-3903,239,-17,657,-4231,240,108,17846,5369,241,4,25759,-1572,243,6,34594,2808,244,166,11102,-2930,245,-8,31964,6259,245,26,14053,-5501,247,-14,31155,3397,248,102,34619,1521,249,0,4557,409,254,163,24929,-1057,254,4,20888,-4729,255,-18,16853,2052,256,13,24136,-1981,256,-6,8318,-1782,258,21,18209,-5072,258,-13,18395,-1754,258,-11,28565,-2988,260,6,22925,-938,261,-7,23607,643,263,117,2866,2081,264,17,8491,-3407,265,-12,8993,3721,265,-8,18860,-2340,265,89,2145,6024,266,16,20867,1840,268,58,22463,-4313,268,-18,7425,3317,269,149,16169,-4942,269,90,18930,-6914,269,-18,26269,-3730,270,-18,10929,-3710,271,162,27525,-2983,272,138,29656,1061,272,151,24359,-369,273,158,24600,6151,273,91,16074,-6439,274,-22,19042,-145,274,37,8386,-591,275,-21,20015,-3671,275,7,22272,-1604,275,15,26587,457,276,117,7696,-509,278,16,24756,2149,278,95,25866,1439,278,116,18379,-5875,279,-19,26261,5230,279,95,23379,-4117,280,-22,8206,-2076,281,81,25032,3160,281,65,644,-7725,282,62,24897,-2822,282,-21,27699,-2542,282,102,331,1518,283,-19,12189,-2430,283,46,23879,-6343,283,32,5853,3188,284,27,26133,-5553,284,148,26296,-4988,284,-14,5687,2411,285,-9,19554,1096,285,93,32676,-1613,285,18,2969,-6157,286,29,29624,4513,286,0,9574,2251,287,162,22973,-6868,287,1,33463,-6026,287,139,4457,-4030,288,13,28744,-2102,288,38,11179,829,289,-10,19401,3832,289,-11,23971,-2611,289,-18,5946,4001,290,-20,24530,-2559,290,30,32289,-557,290,83,4620,5351,291,72,14678,-6507,292,27,34075,3022,293,85,10248,-5061,294,121,18747,-1652,294,-1,33145,-32,295,97,5951,-1351,297,159,8441,2114,297,-15,14646,2377,297,81,27145,-3042,298,98,19973,-2317,299,92,26690,-4013,299,51,28635,1386,299,1,3239,3499,300,14,16742,4450,300,114,23018,7183,300,6,25297,-3805,300,-20,32848,-3736,300,-8,5573,4779,301,-12,9508,-3006,302,-16,10576,-2383,302,-8,18253,-2262,302,133,7549,4382,303,54,19157,-6811,304,-18,21802,3831,304,19,29268,2796,305,109,30525,-1478,305,79,10098,2513,306,138,15558,4150,306,160,28814,6766,307,99,27441,-3676,310,158,13385,595,311,98,16241,-1619,311,123,17395,-6302,311,-4,30939,-4729,311,100,8774,-3577,312,115,13480,4804,312,22,25466,-5599,312,155,25876,2484,312,8,22479,-4210,313,-21,14026,3439,314,155,14281,-5703,316,154,25876,3681,316,144,9944,-4320,317,-10,14321,5168,317,48,25720,6571,317,-12,28141,-2699,317,-11,7663,4123,318,-15,22063,-6498,318,26,7246,696,319,48,7637,-2237,319,146,25442,938,319,116,26746,-3704,319,119,31823,3023,321,99,35484,7763,321,103,23034,-4065,322,-23,24458,-469,323,97,27533,-290,323,94,32217,7056,323,-20,10205,-6194,324,23,30283,-82,324,-7,11231,-4330,325,151,21159,-2668,325,109,22602,-2528,325,167,28474,3269,325,-5,5681,-7424,326,159,983,3086,327,127,26050,-2500,327,-19,34366,-1582,327,7,7823,-1621,329,-11,15343,-7004,329,-7,23123,5897,329,117,6850,-5504,330,-8,15801,-6169,330,-9,9372,2251,331,160,26135,-5638,331,-15,1652,-4672,332,89,4629,3884,332,153,18386,5703,332,8,25804,-4324,332,44,26976,-977,332,99,28674,-2767,332,117,6361,-6247,333,92,16856,1543,333,0,11732,-2486,334,122,2860,6367,335,-15,8112,-240,335,-24,10132,1290,335,44,12757,6072,335,86,29137,311,336,32,23067,-4469,337,-19,13169,642,338,69,20367,-60,338,11,8378,993,339,-16,15427,-6133,339,154,19390,340,339,157,33271,5820,339,156,6717,1587,340,18,2209,-4332,341,154,6017,1249,341,-10,20738,-4169,341,-22,22807,-5210,341,92,31132,6184,341,91,34037,1083,341,-9,2827,2958,342,49,24003,-3840,342,-21,26661,2772,342,75,31124,-6620,342,16,13774,-5897,343,-19,15417,2342,343,31,28656,-488,343,-10,15427,4291,345,3,1228,5782,346,59,1715,-1018,346,116,11919,-5298,346,-18,22888,3331,346,96,4083,324,347,9,20740,-4247,347,-17,15183,1676,348,-3,25072,3892,348,92,2602,-1594,349,73,10543,-2793,349,173,16962,3309,349,140,22549,4039,349,96,27674,-4597,349,-18,34214,-5132,349,8,10246,-3251,350,-12,11003,2198,350,37,34242,6620,350,105,29969,1949,351,157,34250,2460,351,93,5581,-976,352,92,14529,989,352,52,14922,-5457,352,-7,28252,3336,352,0,28443,-2111,352,115,33255,620,352,9,6715,1918,353,101,12413,919,353,148,17325,-3186,354,95,23741,-343,354,-4,26440,-1540,354,26,6447,-3380,355,-11,8674,-1482,355,10,21485,-4606,355,-18,27526,7273,355,49,30218,-6618,355,75,486,-882,356,121,3413,-5151,356,-12,16984,-1478,356,111,25308,-3802,356,-21,11611,2440,357,93,13591,4716,357,1,21796,3037,357,130,23045,-3626,357,153,10952,1654,358,11,30451,-1254,358,88,2450,4863,359,127,7940,-684,359,-11,8612,-2245,359,48,17767,176,359,52,18534,-6040,359,139,2101,-818,360,107,10320,3396,360,10,13007,-5292,360,-17,14268,-4047,360,37,23426,-2814,360,136,26277,-6068,360,-10,4250,2726,361,-10,5120,903,361,89,15265,-1235,361,101,19557,-7155,361,119,26643,-6472,361,116,2287,1535,362,97,5729,2405,362,-7,11631,-3797,362,171,25365,-4236,362,139,34548,4233,362,-10,17640,-6673,363,16,30939,1460,364,43,6495,1563,365,98,14288,6306,365,36,23655,1542,365,7,27166,-5009,365,-10,33721,-2,365,41,23196,2911,366,32,23466,-2978,366,-18,21110,6438,367,-5,31370,-5845,367,125,7280,561,368,-16,13090,-3319,368,-18,29685,1853,368,131,34736,-2117,368,120,924,5390,369,-20,2899,-5161,369,84,7562,4108,369,115,14631,-6251,369,101,17651,4778,369,118,32502,-1666,369,32,4988,-2176,370,161,26944,2925,370,94,34929,328,370,92,7356,244,371,-18,8910,-1417,371,34,11805,-4058,371,101,23770,448,371,15,27184,956,371,16,29883,641,371,86,5323,-946,372,88,5622,2411,372,-10,8988,5428,372,101,31623,4393,372,161,5179,973,373,-8,22156,189,373,0,26838,5687,373,118,32537,-7739,373,101,34315,-758,373,163,2787,-1033,374,114,24548,1915,374,30,31870,3805,374,39,13604,-4710,375,117,26697,271,375,4,8341,-6249,376,64,8783,-2088,376,98,9720,-703,376,-11,28617,-2174,376,101,29243,5173,376,15,33782,5028,376,3,4267,5590,377,169,5630,4258,377,43,6573,1754,377,98,8469,-260,377,-19,12643,-6614,377,113,13016,-4665,377,67,25245,-5904,377,156,30991,1591,377,-6,32167,-2241,377,100,33175,2535,377,44,10719,-7050,378,101,11143,2780,378,102,14775,5904,378,29,16337,-5885,378,95,22029,1373,378,4,31192,-950,378,0,4737,4486,379,98,16333,3421,379,104,16955,3153,379,61,4802,-2899,380,54,11471,-2680,380,-16,23370,1054,380,27,28928,5337,380,95,30341,4674,380,127,6889,-3056,381,96,15697,-5874,381,32,23569,2630,381,2,35439,4646,381,98,3051,276,382,2,13971,3680,382,7,17285,6933,382,161,24773,198,382,2,26487,4601,382,-18,15652,-1684,383,146,20957,-4210,383,-22,22197,-7904,383,143,5605,-6481,384,113,5608,3229,384,2,6714,1596,384,95,13376,-6064,384,-10,15820,931,384,-15,15933,-4823,384,30,18812,-7213,384,-16,27189,2876,384,-2,27344,-2106,384,20,29704,7027,384,89,6350,-4229,385,109,8682,-5107,385,17,9553,-3344,385,86,15368,-4212,385,5,18837,6979,385,-12,18943,-4854,385,5,23911,1566,385,48,27592,2177,385,117,27880,-824,385,132,1419,3850,386,13,6955,-1430,386,108,8280,-3547,386,113,24386,-6369,386,111,24836,-7890,386,92,26906,3725,386,135,33541,-139,386,-6,5646,2437,387,-6,13151,-4604,387,2,20967,-4480,387,-21,22077,-566,387,39,23922,-2921,387,-20,29812,101,387,63,235,-4575,388,101,2838,1929,388,-5,14819,2601,388,122,22798,-4874,388,-3,34759,-4525,388,100,4411,-890,389,109,10353,-2418,389,174,13859,231,389,-6,18498,-67,389,3,29908,3508,389,102,14496,-114,390,131,17025,-5449,390,-16,20276,-3941,390,119,6079,599,391,3,12642,-391,391,-1,18701,-5023,391,-19,22628,-4705,391,-14,23388,-1479,391,101,24494,4631,391,-15,25507,3093,392,-2,29042,-1785,392,23,31896,525,392,55,655,-4368,393,18,2281,-4907,393,97,4356,5276,393,76,6908,-335,393,-21,11546,-7261,393,103,16715,-5897,393,123,24170,-2067,393,-5,27016,293,393,3,1710,-5525,394,-12,11531,-955,394,102,11595,-2895,394,16,13117,1815,394,108,31429,4117,394,3,3086,7242,395,0,9917,-1926,395,104,6217,4771,396,-2,8979,-4282,396,115,13516,4178,396,46,13782,-6232,396,-18,29066,-4446,396,-8,29097,-4062,396,-10,30387,4771,396,145,35074,-2010,396,108,6601,-3402,397,147,8787,3915,397,113,10921,-6796,397,76,13003,-3531,397,94,18291,-5237,397,-16,23774,-3363,397,-4,30015,-7291,397,-3,33732,-4350,397,102,34163,2357,397,107,5974,3579,398,2,32350,4559,398,89,3e3,-2108,399,155,9371,-627,399,132,15610,-7403,399,37,20131,5499,399,17,34936,-5824,399,41,13561,-6640,400,14,17098,1053,400,42,24300,-1946,400,8,2592,5069,401,-10,7138,-325,401,-15,10603,2057,401,90,10870,-2677,401,-15,22049,-3779,401,-16,24047,5857,401,53,24496,-5016,401,108,28076,-7143,401,113,30735,3037,401,40,13263,-2771,402,127,18210,-2473,402,33,28491,1507,402,108,28542,-574,402,108,3433,3385,403,2,7585,6044,403,92,13167,2876,403,101,19365,-5718,403,-18,27136,250,403,86,30830,1130,403,-12,35983,686,403,42,6297,-684,404,33,17646,653,404,150,21630,5185,404,50,33884,-12,404,-8,4727,4961,405,60,12463,-7692,405,41,13110,-4265,405,87,17028,603,405,-6,20737,1580,405,152,21514,-3789,405,-3,21947,-4943,405,-15,34240,-1359,405,157,7409,1351,406,116,11398,2690,406,154,17122,-1768,406,22,18439,-6796,406,160,18461,-6400,406,-17,22091,-3517,406,136,25490,-5316,406,145,21400,-600,407,51,22721,-4528,407,-16,22938,-5880,407,9,33729,5842,407,78,1183,2427,408,110,3544,-6866,408,3,3987,33,408,-21,4560,-2362,408,16,10355,-1204,408,142,14361,-5923,408,-1,16494,-1830,408,108,28383,4395,408,140,31649,-1723,408,-1,32052,1980,408,111,8423,929,409,95,23718,1814,409,162,2420,4141,410,54,4105,4923,410,51,11731,-4637,410,-16,27721,-4907,410,100,28751,-3934,410,116,4017,-3986,411,101,10594,-1563,411,-11,12941,-4299,411,11,14787,-1485,411,92,15887,-7861,411,158,17663,-6118,411,90,23418,-6632,411,116,28737,-3790,411,4,34522,-5275,411,96,3990,-6827,412,-6,6372,4841,412,94,9060,965,412,17,18130,873,412,97,29882,-4187,412,106,31296,-2692,412,163,33744,-4375,412,157,8099,-781,413,94,9724,2021,413,-11,23846,-1673,413,100,31152,-2527,413,43,34151,-8138,413,21,35499,563,413,51,5272,1294,414,111,5658,2395,414,-5,12941,570,414,0,18172,-6461,414,35,23323,3136,414,-13,23940,2688,414,123,32616,2565,414,43,33399,3775,414,145,10797,-49,415,0,26092,3715,415,-1,35510,4433,415,-7,9103,2326,416,84,11228,3178,416,32,24109,-1137,416,46,26159,-2418,416,28,825,6293,417,13,5736,-3620,417,93,33421,-778,417,98,21322,-1027,418,132,21410,4609,418,9,24909,-3526,418,154,33376,5704,418,28,34016,-2704,418,-10,20736,-3445,419,152,28142,2055,419,48,8270,595,420,-14,11921,-2288,420,72,15697,3671,420,91,24853,4244,420,-1,34167,1217,420,50,34399,-3254,420,95,5227,5994,421,42,6634,2229,421,14,25149,8204,421,90,30740,6299,421,20,32161,-6537,421,49,4265,3832,422,34,5671,-2325,422,43,11833,-4810,422,-13,24165,-3680,422,-18,24676,-1846,422,22,27519,7134,422,-9,28179,-475,422,109,28305,-6219,422,-15,28363,3690,422,158,31142,3072,422,105,31935,3939,422,10,34858,-605,422,155,502,-6487,423,58,11583,2888,423,112,19797,2788,423,57,20642,-3304,423,39,21041,154,423,12,24219,4493,423,-4,25077,-7752,423,106,28660,-3706,423,52,32588,5878,423,224,32670,4931,423,-12,1719,8626,424,121,3675,-4770,424,-14,4103,-1386,424,-12,18459,-7931,424,-12,18844,4136,424,59,24785,-3470,424,-17,26535,-1288,424,9,34897,-909,424,111,1894,-6888,425,48,6165,5035,425,-1,6891,1016,425,18,6917,4126,425,117,7729,-875,425,-19,12571,4319,425,155,19336,-4018,425,22,21688,7570,425,143,32636,6112,425,47,1738,4724,426,1,2635,916,426,94,4998,-4307,426,71,5345,-2163,426,-11,6401,-5149,426,31,7351,6634,426,-1,13462,1186,426,14,26414,-3864,426,108,27038,2160,426,41,33095,6463,426,38,1574,789,427,95,4124,1011,427,31,6388,889,427,-5,6954,1251,427,12,7056,2296,427,-11,19673,-4991,427,-18,22963,-4788,427,-9,29080,-4480,427,35,31166,1612,427,104,35199,638,427,106,6658,2281,428,26,14427,8133,428,149,15679,-3107,428,143,26184,-2987,428,40,30335,5657,428,11,32056,-1683,428,89,33250,3318,428,47,34672,-4352,428,42,5422,40,429,57,7989,-1318,429,-23,15983,-5560,429,102,17823,-3391,429,-10,23601,7779,429,4,24778,-1661,429,92,33161,-1387,429,-7,33788,-3235,429,1,35453,4327,429,-8,1465,-2936,430,-15,3704,846,430,-5,5630,2447,430,-11,5715,-3762,430,-4,6637,1793,430,5,8998,4594,430,170,13081,340,430,-19,16390,2475,430,2,17424,-82,430,98,17742,-6379,430,-15,18802,-1620,430,39,21508,-5639,430,8,30441,-1251,430,93,13015,-5976,431,-12,21673,-8367,431,130,23112,3738,431,31,24185,-2087,431,83,30958,-111,431,95,5412,4819,432,-6,7011,-1967,432,160,8305,1859,432,206,9384,2950,432,102,13159,-1355,432,90,14293,2297,432,154,18076,-6331,432,28,19750,1753,432,46,20796,-3299,432,-15,22291,-4358,432,-15,26021,-1285,432,4,11204,893,433,143,19328,-4894,433,134,21655,-4538,433,43,25884,-2660,433,86,27215,-6367,433,23,27497,3606,433,116,922,3372,434,-12,964,2931,434,87,1778,5515,434,17,8619,-6574,434,22,9796,-2342,434,-24,12516,-7748,434,116,13905,-5754,434,160,14421,-4935,434,17,21043,-4560,434,60,23451,-4257,434,141,26163,414,434,148,28119,3761,434,19,28176,1818,434,15,32613,1735,434,116,33738,4771,434,168,4791,1973,435,103,7265,890,435,1,9874,-5298,435,-2,10432,5842,435,85,12198,-6862,435,-11,13211,584,435,-4,18673,2827,435,113,22946,-3015,435,110,26305,8659,435,2,27581,-6149,435,146,28909,3813,435,126,32624,-3303,435,-5,789,-6296,436,-6,1084,-5746,436,2,3325,885,436,88,5264,4800,436,137,6117,2208,436,106,7322,-545,436,26,7831,-1294,436,-9,8938,-3528,436,-16,10403,-1705,436,-6,12215,-298,436,97,21151,-4118,436,-20,29418,-129,436,-8,49,-601,437,163,9414,-3514,437,98,10968,-2495,437,-13,16504,-4223,437,12,27219,2081,437,-16,29993,-3528,437,-15,19749,-554,438,-1,30222,7771,438,-5,35151,-2064,438,146,35324,-3782,438,-9,2841,-4630,439,160,5738,6553,439,187,8371,949,439,-16,8860,2028,439,59,9594,459,439,22,12057,233,439,125,15198,1e3,439,145,22573,209,439,103,25350,1017,439,-9,26025,-2111,439,39,29502,1801,439,78,29526,1748,439,104,31997,-5345,439,19,1430,2342,440,94,11702,-2594,440,-7,12226,-1924,440,-16,28424,-6723,440,53,32948,-5499,440,30,10246,-5362,441,90,10778,3025,441,126,21576,-3951,441,-18,26268,2611,441,143,26963,3019,441,38,31948,3490,441,-10,34697,7539,441,80,34948,-918,441,-14,34971,-3253,441,111,9189,1477,442,-16,9947,-1824,442,114,10838,-4464,442,133,10856,-2635,442,-17,12351,-4035,442,117,16558,2018,442,5,22257,-2796,442,137,23661,735,442,60,27044,131,442,5,33589,5223,442,101,35134,2340,442,62,5654,-1210,443,160,6382,-765,443,82,7432,5375,443,-2,28844,3915,443,-15,30066,-2771,443,164,30597,3219,443,133,31086,1507,443,30,31193,-503,443,164,366,-1893,444,164,1217,759,444,150,6412,-5930,444,108,7014,-4186,444,34,9491,5901,444,3,11351,-2230,444,52,12284,-3962,444,159,12464,-3666,444,22,21815,-5046,444,-18,29218,2466,444,150,2536,549,445,135,4227,-3241,445,98,7807,-1187,445,-10,9299,1421,445,-18,12969,334,445,122,13502,-4125,445,65,15890,-5756,445,160,16145,-8054,445,-19,16917,-365,445,21,24803,-2147,445,13,28889,7336,445,126,29352,738,445,118,3727,6740,446,15,5857,-295,446,67,7832,286,446,117,13722,5160,446,29,16791,-2283,446,3,18202,-5066,446,-16,24680,-4755,446,-7,34313,-3288,446,-4,4128,-1857,447,48,5008,2905,447,156,7464,171,447,137,9704,-3258,447,-17,9823,733,447,2,11956,-4924,447,-18,13629,-7260,447,61,14116,2618,447,122,14371,5205,447,3,17779,-4517,447,128,21867,2975,447,36,22430,-435,447,32,31862,1001,447,53,33153,-3954,447,135,1118,4828,448,-7,6022,-6216,448,150,6659,1562,448,26,10197,241,448,110,15198,-37,448,-3,23084,-5932,448,17,24603,-2004,448,100,34597,382,448,-11,34667,-2374,448,89,3049,7091,449,16,6838,-2977,449,97,10100,1323,449,117,10814,-4676,449,32,11816,-3886,449,-19,15186,3524,449,19,22018,1642,449,0,29411,5022,449,40,31678,-2501,449,160,32604,2874,449,51,35551,178,449,20,35568,-1454,449,-3,35998,-6558,449,-7,8480,412,450,-10,8746,-5617,450,108,13168,-5677,450,-17,15523,-5604,450,-10,17700,2022,450,55,20682,1746,450,51,30394,2781,450,126,31740,-1137,450,93,32218,-2181,450,89,33210,-3299,450,5,33347,3971,450,139,34013,4428,450,132,458,3679,451,5,1792,3009,451,109,8729,3918,451,95,14231,-3595,451,141,14484,-6133,451,-7,23539,1967,451,6,30070,6787,451,131,31101,-5192,451,28,32427,-1947,451,-18,33683,-6497,451,-3,35860,5750,451,119,4198,2925,452,111,20066,-6099,452,-14,20100,-6454,452,82,21478,-1337,452,13,22611,2695,452,124,27281,-4595,452,101,29043,-1595,452,8,31134,5758,452,54,32249,2364,452,162,33762,4312,452,-9,789,-6297,453,15,1245,4108,453,-14,9001,-307,453,120,11434,-3497,453,-8,21337,5179,453,23,26166,-509,453,39,26689,-2783,453,60,31185,3649,453,-8,34814,4941,453,30,7954,3337,454,125,9876,-2296,454,-4,14300,-118,454,11,14356,3640,454,91,14362,6983,454,78,22285,1910,454,72,22806,-1979,454,-7,23079,-3686,454,-15,29924,-2717,454,146,34675,941,454,156,35229,1276,454,94,94,-1734,455,-5,5248,5888,455,49,7610,-3548,455,118,10502,7698,455,137,11245,1201,455,128,14803,5406,455,4,23397,-4496,455,-17,24516,-2417,455,76,27202,-2846,455,94,32548,7131,455,111,33526,4654,455,-10,33613,4948,455,9,4288,3506,456,155,5969,-6140,456,159,8833,2761,456,-1,13663,3845,456,104,16880,2310,456,166,21653,-4522,456,-15,26392,-4651,456,-2,31303,2710,456,84,31665,4765,456,157,5427,-4027,457,102,24635,1403,457,0,24640,-2345,457,23,26548,7215,457,43,28369,2265,457,78,28709,-4050,457,107,29837,2408,457,-5,8385,-484,458,-18,14792,-4655,458,117,16088,-6057,458,170,19807,-5992,458,-7,20786,6472,458,157,24308,-2793,458,-17,26446,-812,458,13,35016,2374,458,18,1033,-4608,459,95,5571,-3731,459,119,5759,7133,459,6,8171,310,459,-20,13005,6433,459,118,14229,-277,459,41,15490,-5503,459,160,16815,-6032,459,54,23740,2607,459,79,23840,-2533,459,-7,28109,3961,459,18,29418,-2488,459,-7,35723,-2813,459,0,6456,5030,460,4,15128,-1306,460,-9,16418,-3714,460,101,22131,1696,460,97,23133,-3873,460,0,23817,4245,460,56,29017,6571,460,3,133,-571,461,103,427,3868,461,6,2839,319,461,93,4782,3961,461,112,11168,4921,461,0,11997,-1840,461,9,23354,-1006,461,100,30848,3525,461,159,1417,5918,462,96,5998,-2402,462,-12,7577,2159,462,16,8298,-730,462,-26,13701,-2586,462,159,16625,734,462,33,16664,-6242,462,99,17369,-5426,462,-8,19159,-5649,462,-15,19366,-5915,462,-15,24695,-837,462,19,27012,-369,462,39,27838,-4231,462,99,28405,420,462,16,4480,2134,463,5,11588,-2841,463,163,11827,-4961,463,-23,13092,-723,463,84,13894,-3741,463,47,18997,-3999,463,-8,20518,5468,463,163,22440,6593,463,159,23774,-2575,463,-7,24088,-5778,463,25,27784,-6228,463,-12,28280,5939,463,119,35944,2514,463,158,5843,-2461,464,-14,7372,1015,464,9,9098,2014,464,24,20666,-5143,464,96,23484,3664,464,-10,23530,-4466,464,41,25246,-1078,464,48,25942,3729,464,4,27183,873,464,95,29163,34,464,58,30883,1467,464,12,33934,5155,464,25,34605,5005,464,106,4086,2771,465,-12,6846,1484,465,26,7614,1540,465,-6,8853,-6309,465,102,10958,-3673,465,-10,11268,-3096,465,90,11385,-2837,465,-11,15685,-5764,465,47,18022,661,465,12,24080,-4923,465,90,1786,2103,466,102,2740,-1069,466,33,10024,990,466,-23,10391,-2014,466,37,10915,-2788,466,159,13082,2147,466,1,13641,-7054,466,-15,16349,4319,466,-4,18981,-800,466,124,19065,-4881,466,108,23494,-3441,466,96,27126,-2958,466,77,27451,-2704,466,163,27591,-893,466,93,30028,2775,466,18,1844,2458,467,105,5234,4951,467,-10,6372,4048,467,101,6982,1592,467,15,9154,-1494,467,5,12305,1765,467,53,13773,6351,467,38,27001,1675,467,125,27730,-1457,467,8,28108,3967,467,17,29309,6966,467,79,31532,-3226,467,89,2348,5923,468,99,2873,-6765,468,93,3112,-2930,468,-16,4469,3966,468,7,13408,-5272,468,-11,14461,465,468,131,15005,804,468,159,15968,3198,468,82,20299,-626,468,161,20361,4902,468,13,24509,-7870,468,168,29484,3015,468,97,32444,-785,468,18,34090,-1883,468,136,6665,1471,469,98,7979,4010,469,63,11458,-2536,469,-10,11708,-4708,469,104,12031,-139,469,148,15969,-5918,469,156,19141,-6098,469,105,32552,5119,469,-12,33084,-5679,469,106,35377,-4262,469,8,8011,-2124,470,-5,17417,-980,470,-7,17505,-3474,470,-7,25350,-4236,470,44,28057,-905,470,36,29896,-2630,470,75,31759,1013,470,26,34360,8435,470,142,35332,-2091,470,2,4493,891,471,-11,5234,-6294,471,41,7313,1425,471,177,7638,-5747,471,53,8243,-109,471,159,8318,3219,471,28,14037,-2597,471,163,14080,-2883,471,89,17619,-1835,471,96,19657,-4846,471,-15,20941,-6369,471,108,29856,846,471,102,31948,-3217,471,7,34748,-2246,471,67,2148,6813,472,105,8044,-38,472,-17,8776,3731,472,162,9257,-5497,472,-23,12282,-1293,472,94,14183,-2234,472,115,15648,3380,472,26,15758,-7199,472,4,15831,4043,472,22,18108,-6317,472,-8,18518,1779,472,101,19939,4057,472,31,24070,4604,472,-9,25915,-45,472,112,32566,-1887,472,87,3641,5028,473,153,10366,1318,473,32,12286,-4299,473,16,16546,-248,473,159,24162,-4517,473,23,24224,3649,473,101,31316,-898,473,33,794,5452,474,-10,1987,2726,474,3,3802,-1524,474,45,3995,-4289,474,6,5e3,6565,474,-11,5265,-508,474,-9,12225,-6130,474,44,13030,-4732,474,14,13564,6763,474,154,19960,-1831,474,71,21248,-5344,474,94,23782,2098,474,153,26995,-2382,474,-3,28578,-4210,474,-3,29294,3445,474,-15,31496,4752,474,-8,33083,-216,474,-10,35446,-4549,474,8,10866,-4827,475,-9,17706,-6681,475,152,20830,-3193,475,-11,21404,5137,475,24,23549,-1968,475,157,23567,-3471,475,-15,30890,-6058,475,29,34966,6811,475,84,785,-4880,476,2,4262,-7507,476,134,4276,-2100,476,91,8811,186,476,138,9471,6932,476,3,11942,-3033,476,15,14532,-2359,476,-12,16056,-6447,476,-14,16978,3819,476,11,18601,5156,476,88,19473,1741,476,157,20186,-1597,476,110,20795,3444,476,161,21565,-5846,476,80,26050,-6777,476,119,26510,-4942,476,42,28905,2139,476,-6,32448,6208,476,25,34678,2547,476,129,1105,-1061,477,100,4639,5671,477,102,8472,-721,477,14,10183,804,477,140,13994,-1197,477,93,17258,-300,477,153,19359,-954,477,159,26424,6876,477,43,27077,-818,477,41,27814,5705,477,61,30089,-3794,477,142,30445,3803,477,38,30517,-1276,477,-5,30722,-1781,477,39,34187,8315,477,126,40,-7707,478,125,1325,-114,478,155,3212,3786,478,12,5651,6335,478,75,6764,1619,478,17,7498,-1254,478,27,8376,-600,478,-25,12211,5151,478,5,12337,-3590,478,-11,14605,-2777,478,52,15493,1947,478,45,18563,2585,478,52,19940,547,478,164,21518,-4519,478,31,21577,-2775,478,130,26285,-2396,478,2,26755,-4009,478,26,28136,-6487,478,20,33533,2833,478,-1,33696,470,478,104,365,2021,479,157,2948,2360,479,29,7316,3670,479,141,12563,-4849,479,-15,14024,-6240,479,93,19881,-6789,479,-8,23781,3566,479,100,24755,-2512,479,-12,26729,-3170,479,-3,27007,437,479,-10,30382,2559,479,-18,33245,7234,479,92,33390,-4135,479,79,1052,5051,480,-10,1327,6112,480,54,4896,-882,480,23,6539,4650,480,-2,6602,1744,480,15,7536,-717,480,-16,9983,4249,480,124,13760,6713,480,49,13905,5402,480,20,14012,-956,480,91,16103,-6396,480,-13,18871,2263,480,1,19679,2762,480,148,21221,7755,480,137,21450,3551,480,106,22086,2653,480,167,22553,2501,480,151,24457,-2861,480,1,25933,3310,480,-17,30333,4682,480,10,31331,4439,480,-13,32019,-4081,480,3,33632,138,480,-17,34044,2931,480,-1,7742,1560,481,31,7844,-6719,481,127,7937,-3490,481,99,8950,2595,481,-9,12008,-6357,481,-17,14377,3962,481,99,17115,-1086,481,156,21705,-223,481,69,27634,-2054,481,131,30963,2120,481,-3,31223,4611,481,57,2929,-4739,482,86,7836,3848,482,19,9982,-1415,482,146,10339,-2022,482,-21,11345,-1452,482,136,15558,-4165,482,110,15766,5598,482,54,18663,-5145,482,-14,20437,3629,482,24,21260,2509,482,54,24057,2280,482,7,24552,103,482,34,25231,4598,482,9,25527,-422,482,148,27650,6556,482,118,28360,7130,482,115,31610,-1985,482,17,33538,1221,482,-13,33766,-1068,482,-5,34944,4902,482,167,35544,-1782,482,82,1375,5897,483,122,2191,4541,483,42,3989,-1187,483,45,4139,-6762,483,6,10721,-3966,483,-18,10915,-2332,483,160,12535,-3305,483,142,13061,-5311,483,-17,19589,-4953,483,3,22595,4765,483,65,22821,-4450,483,-18,24716,4188,483,129,25621,-3412,483,26,28152,2666,483,120,28427,-585,483,106,28468,-3711,483,40,2255,614,484,137,3331,4423,484,148,3426,3422,484,61,4984,337,484,68,6348,926,484,80,8532,1653,484,-12,11486,-3831,484,-19,12883,-5801,484,98,16514,362,484,114,17632,826,484,17,21494,1631,484,123,24815,1149,484,150,25023,6459,484,121,25132,5678,484,38,29974,-2620,484,88,34087,-4141,484,103,34141,-5350,484,118,34665,5942,484,-6,4798,7439,485,4,4968,3422,485,149,11246,-2302,485,24,15223,-5181,485,-12,19801,-3780,485,69,22941,-6361,485,126,26920,-4434,485,118,27522,338,485,91,28462,-5294,485,-5,698,-3301,486,163,4959,-2251,486,90,10156,5944,486,8,12993,-2956,486,90,15877,7571,486,96,19930,-6678,486,148,21584,845,486,1,22041,816,486,99,24552,3089,486,97,24852,-4405,486,5,24969,4893,486,156,26307,5517,486,28,26586,-2168,486,47,28108,-3564,486,-17,28354,-2274,486,141,28889,-2526,486,57,30940,-6153,486,45,33142,506,486,144,2059,4553,487,108,3897,559,487,88,4873,2104,487,-1,6360,-1026,487,116,10831,-4518,487,0,13043,-1594,487,106,13388,-2768,487,14,14855,-2593,487,120,15931,-2741,487,163,16171,-6438,487,-15,29659,-1976,487,106,32369,3853,487,109,3649,-1229,488,-3,8191,2194,488,-14,8725,2457,488,102,8828,-3380,488,-15,10967,-2456,488,-16,17991,-7822,488,-5,19047,1024,488,8,19507,3079,488,117,25401,6513,488,48,26945,-4172,488,162,28088,-828,488,111,28941,-1895,488,101,29380,-4810,488,110,35676,5865,488,112,35967,-356,488,93,35975,5575,488,-7,282,-1547,489,49,7248,3749,489,145,8119,185,489,-20,8739,1265,489,-7,11479,3458,489,41,11653,1851,489,143,15784,-5372,489,50,15939,-1338,489,280,17663,-4050,489,66,17796,-6521,489,-12,19332,2124,489,90,21456,-8101,489,24,25634,1274,489,13,26304,5518,489,25,29607,3735,489,95,31249,-3378,489,100,33982,3905,489,-21,35251,5855,489,-12,1221,5097,490,-9,2141,-1460,490,123,8562,147,490,114,10440,4509,490,3,19267,-3400,490,-3,19856,-5910,490,49,24085,-3860,490,-15,24136,-1980,490,-2,24712,-7008,490,56,29777,2261,490,-15,31237,-4623,490,149,4056,4019,491,58,6797,-4,491,132,7536,-2005,491,-5,7686,1865,491,66,9500,-294,491,161,10756,-424,491,102,10791,3932,491,145,15965,-1688,491,92,19049,-5969,491,-4,20370,3718,491,40,22524,-852,491,0,22866,-3152,491,37,25039,-1774,491,110,25633,5447,491,47,29891,5244,491,12,30741,-289,491,116,30918,-255,491,161,33825,-6198,491,161,34381,882,491,0,2917,-2253,492,143,9046,-1060,492,-13,9125,-1648,492,20,9622,4929,492,191,10597,-4958,492,14,11277,8241,492,163,13890,-3857,492,108,16633,-2729,492,37,18660,2727,492,28,20353,366,492,3,20743,2126,492,143,22125,-3519,492,1,23105,-1032,492,45,27171,-4343,492,26,27507,2196,492,159,27794,-4591,492,-10,28331,5071,492,90,31122,2527,492,118,6271,-4199,493,33,6432,2058,493,26,6510,3457,493,95,7481,3789,493,4,11392,-5253,493,137,11575,5871,493,10,11993,-368,493,121,13424,-5923,493,-18,14556,-2392,493,53,17307,-2926,493,54,17522,-6209,493,111,18409,2395,493,96,19292,2754,493,68,19518,5637,493,37,21271,-1630,493,168,22275,-230,493,99,22683,2487,493,43,24300,-1006,493,9,29422,-703,493,-5,30185,-5288,493,159,30236,3684,493,-14,30363,3681,493,15,31179,3437,493,129,34921,-773,493,161,35600,2936,493,94,3309,3030,494,77,4477,3518,494,124,10407,-4872,494,167,11056,-1902,494,-4,12088,2779,494,113,13245,-4531,494,4,14872,-1901,494,156,15603,6557,494,-5,15776,-7322,494,168,19726,-2312,494,105,19843,4015,494,106,24700,6877,494,-5,28500,3215,494,147,30357,1520,494,7,30751,4895,494,-9,33254,-3255,494,49,1087,4702,495,17,2002,5823,495,68,5936,6307,495,-7,8521,-113,495,-20,9301,1613,495,-15,17198,286,495,100,18868,7002,495,131,23955,-1428,495,-8,24337,-5463,495,102,24438,7576,495,39,29897,3849,495,-9,30044,-5938,495,136,34301,4331,495,156,35173,126,495,4,35660,349,495,251,2515,4058,496,-7,2545,4261,496,62,3846,-2823,496,-5,5036,4333,496,5,6711,1636,496,114,7982,2210,496,94,8871,5571,496,5,20747,-1813,496,106,23945,5475,496,27,24084,-2587,496,123,27151,2222,496,166,27293,-2370,496,106,27298,3141,496,164,35121,6228,496,168,1880,-4553,497,57,2900,6869,497,-8,5559,3397,497,-5,6033,-6108,497,139,6509,2735,497,115,8887,-3712,497,110,11837,2677,497,10,15574,-6690,497,-13,18509,331,497,117,20211,1378,497,71,21704,-2949,497,-7,23507,-2382,497,130,24425,-5007,497,79,25578,1409,497,160,35349,3133,497,138,35495,-1422,497,26,35651,4642,497,109,2568,-369,498,138,3236,2594,498,34,4470,-6407,498,13,7667,5160,498,34,8382,-539,498,60,8385,-542,498,-10,11510,-1526,498,154,13001,-1248,498,142,16519,610,498,17,17749,-7023,498,136,18675,2683,498,9,23295,4090,498,9,24036,2985,498,-5,27598,5880,498,8,28406,420,498,20,29014,-542,498,94,29898,5885,498,158,113,-1051,499,162,3058,5449,499,-7,5201,4906,499,-9,5556,-3194,499,-16,5928,6111,499,144,6972,-1212,499,7,8071,354,499,-10,10269,4178,499,126,10272,-3437,499,138,10573,-424,499,-19,11141,928,499,99,12333,-1579,499,107,13649,509,499,119,13777,-4487,499,22,14299,1130,499,105,17071,4348,499,100,18413,3306,499,114,20544,-5456,499,-5,21307,241,499,-12,23053,-4793,499,52,23080,3029,499,58,23988,-4174,499,99,27347,6440,499,44,29103,2962,499,-12,30108,-3206,499,121,33211,-3404,499,150,34411,4973,499,178,34974,-961,499,-2,6111,5916,500,50,8111,1738,500,54,9188,-3725,500,-9,9394,-1372,500,-8,10403,-1404,500,118,10963,4946,500,9,14430,684,500,105,17080,-3616,500,146,17588,-6249,500,78,23285,7735,500,155,24202,1705,500,93,26977,-3025,500,165,27187,4346,500,91,28378,-2267,500,135,28536,4693,500,19,28848,5771,500,116,29365,1977,500,-9,29661,3373,500,48,35940,-6430,500,6,258,4607,501,41,701,1789,501,158,2484,4439,501,88,7554,-2627,501,106,7885,3269,501,22,9281,-6559,501,160,9448,6152,501,184,11245,2792,501,112,11807,-3471,501,47,12868,-4994,501,130,14354,-5126,501,-18,16077,6908,501,141,17487,-6540,501,80,18475,-5514,501,160,18646,3902,501,96,18753,6920,501,162,26008,1806,501,165,29724,1914,501,10,29949,-1549,501,6,6721,1305,502,22,8116,3739,502,145,14330,-2112,502,102,15824,-4700,502,105,16393,3351,502,110,20914,2749,502,144,22321,-3780,502,-15,22927,7182,502,137,26727,5078,502,4,26736,7696,502,52,27539,4912,502,162,28121,206,502,-5,28434,-2066,502,14,29132,-2451,502,24,32693,-3090,502,4,3164,2265,503,12,7255,-1622,503,99,9082,-2628,503,134,10921,-3659,503,-16,11649,-1456,503,34,12736,-4472,503,-17,16487,4043,503,62,18878,1838,503,115,20540,-870,503,162,21374,-5709,503,-7,25294,2466,503,125,25547,-3214,503,-10,25965,1086,503,154,28066,5554,503,-7,29071,-5442,503,2,29267,-279,503,177,29766,5299,503,129,31364,2806,503,148,58,-2972,504,-15,1700,4394,504,11,2653,-5352,504,3,4905,5094,504,111,7051,-3714,504,39,8977,-956,504,19,9176,-6215,504,126,9411,1227,504,43,10077,4452,504,148,11087,2505,504,90,11487,1767,504,162,11574,-4517,504,77,12167,-4527,504,149,18119,-7652,504,149,19801,-1620,504,46,20128,-7489,504,111,20236,-5117,504,6,22924,-6096,504,-8,22983,177,504,54,23273,4083,504,159,23833,-2017,504,-1,31961,4395,504,-6,32424,4041,504,20,32981,7318,504,44,33944,-423,504,114,4978,5010,505,-7,5730,2414,505,-8,7624,-4958,505,148,8e3,3396,505,29,9966,-4822,505,100,11513,8702,505,160,12978,-2266,505,72,27176,3056,505,53,33288,5941,505,19,34738,868,505,148,35009,538,505,120,35698,6781,505,1,5554,6322,506,165,7885,-2694,506,-7,8044,-2477,506,66,9218,-6884,506,-7,9297,-655,506,-20,9699,-476,506,-17,11358,-2347,506,47,12458,-6561,506,113,15155,-4737,506,88,16521,3921,506,26,21560,-8011,506,-11,25768,-4456,506,87,29521,4552,506,43,29563,-1612,506,32,30034,5010,506,112,30963,2412,506,-13,31252,4406,506,20,31288,-5161,506,113,31834,-7013,506,158,35812,1912,506,159,818,-6303,507,4,1224,1694,507,50,4819,-120,507,57,6771,-4495,507,-19,6998,5308,507,108,8112,-89,507,96,10460,-3411,507,-15,10834,1616,507,165,11234,2812,507,12,11685,-3851,507,-11,14299,972,507,136,14347,-8094,507,-14,14508,-1433,507,-15,14813,-810,507,4,15870,695,507,92,17294,-5944,507,103,21319,-2726,507,113,24906,5292,507,-3,25739,4078,507,127,26299,6814,507,108,27801,-4576,507,-13,28674,1107,507,-5,30978,1009,507,70,32746,3017,507,1,33129,6228,507,24,903,5417,508,-10,5707,1114,508,-12,6979,1580,508,14,7284,1884,508,21,8064,7923,508,51,8191,3448,508,140,9256,-7475,508,71,10191,-900,508,180,11933,-4411,508,-17,12690,-5309,508,26,14715,4602,508,62,15757,-64,508,-14,15850,-2375,508,160,15909,-5956,508,117,16085,2319,508,4,17084,-1878,508,44,19365,-5717,508,-9,22418,-6278,508,-2,28368,-1560,508,14,30172,2361,508,-16,30683,-1821,508,-5,32832,-1355,508,38,33894,7364,508,40,1215,-7492,509,135,2934,1782,509,92,5250,5545,509,2,7509,8119,509,130,9841,-122,509,-13,11049,2044,509,153,11159,-5102,509,104,11977,-2331,509,111,12349,-3632,509,-18,13264,-4653,509,-20,14157,-5338,509,-10,14663,5713,509,159,14749,-4573,509,-10,17084,-6495,509,-6,18400,1490,509,7,23782,-309,509,14,24276,-2942,509,113,26720,2562,509,114,27558,-3866,509,150,30129,1999,509,106,32505,4327,509,160,32827,2593,509,-15,33151,4501,509,157,33501,-8044,509,128,34565,4276,509,9,35077,1231,509,132,35584,1033,509,169,4432,3193,510,-1,5069,2074,510,123,6251,8070,510,59,6597,946,510,7,8747,-6690,510,-13,17719,-2675,510,159,19922,-3151,510,96,21605,582,510,12,24031,1782,510,99,25167,-6711,510,-8,26105,-4416,510,-5,27222,2005,510,18,28964,109,510,114,32489,224,510,103,32625,-908,510,111,34502,5695,510,101,35803,-8202,510,93,2240,-2163,511,3,5841,-3473,511,-13,7718,-446,511,46,10343,6889,511,-11,10966,-3674,511,-17,14942,4106,511,48,16714,-6195,511,20,20153,-3976,511,118,23887,-6860,511,111,27606,3951,511,5,28095,-3832,511,8,28729,7656,511,31,31001,-6055,511,54,31212,-4399,511,36,32916,6363,511,155,33411,-4163,511,93,33966,5680,511,154,34102,4182,511,96,2859,-4250,512,-6,4590,-5974,512,35,7669,-466,512,-6,10770,-4893,512,125,11051,3676,512,108,11592,-4093,512,110,11793,177,512,-12,13910,-4427,512,164,14344,-4901,512,-11,16049,6572,512,121,16339,5459,512,136,17295,-5952,512,43,18894,-4102,512,22,19166,1658,512,135,26604,-5183,512,69,27525,2887,512,21,27786,-1840,512,2,27876,-1098,512,93,29269,2797,512,-9,29378,-1056,512,112,29776,1042,512,56,30848,-4452,512,100,33540,-2160,512,106,34587,-3475,512,31,46,-303,513,-13,362,-778,513,160,1945,361,513,7,3701,-3381,513,9,5117,6459,513,204,8382,-539,513,2,12502,2722,513,49,12648,756,513,93,17323,-3109,513,158,21198,4385,513,149,22633,-4107,513,101,23366,-2805,513,131,24381,-4737,513,-11,26023,2450,513,0,28792,5686,513,101,31618,-7702,513,49,35973,-5275,513,112,919,4449,514,159,1860,-792,514,45,5260,1134,514,-4,5739,3309,514,6,8158,-5891,514,99,9086,1969,514,-10,10248,-4661,514,46,10274,6757,514,-15,10521,-5140,514,165,10591,1095,514,139,10608,-5675,514,-3,11432,-411,514,44,11688,3342,514,164,11947,-4558,514,126,12127,1312,514,2,12340,-4699,514,-14,16174,-5676,514,-8,17215,-4267,514,-3,17425,-6128,514,111,18305,7762,514,36,18523,-1357,514,105,19956,4968,514,-5,21489,-227,514,102,23381,3901,514,165,23922,-3397,514,13,25950,-2429,514,105,28465,-6020,514,136,28843,229,514,-7,29137,1980,514,100,29832,5752,514,-12,30466,3498,514,66,31049,-6676,514,-6,1778,3142,515,26,3043,-4471,515,147,3803,3615,515,147,9442,-1682,515,129,11666,3752,515,159,13092,-4982,515,-20,13299,4373,515,97,13710,6687,515,151,14574,7225,515,103,15338,-6637,515,22,16682,-4264,515,3,17453,-6183,515,-4,18091,-4243,515,42,18553,-6752,515,20,19697,-1074,515,114,20673,-3625,515,-1,22150,-2544,515,32,22267,-1600,515,40,22866,6735,515,55,22902,-4149,515,56,23216,184,515,25,25146,858,515,154,29998,3704,515,-13,30985,49,515,106,31001,-1814,515,165,31166,1612,515,50,34793,872,515,14,528,3797,516,44,3559,5585,516,37,4416,-371,516,8,4966,5022,516,-7,8772,-5211,516,96,9785,-1239,516,126,11794,-1390,516,60,12382,-6292,516,9,13734,2205,516,97,15879,5708,516,35,20868,-150,516,109,22620,-6403,516,94,23145,1543,516,165,23361,-918,516,-9,27809,-3970,516,8,32072,681,516,6,32539,-1405,516,67,34310,984,516,49,759,-2379,517,13,1253,-1064,517,51,1707,5492,517,70,3951,7282,517,90,4124,1245,517,23,6592,-375,517,7,11742,-1723,517,128,13472,-4723,517,27,13485,-5908,517,42,17900,-1715,517,-2,18196,-7537,517,128,18608,2610,517,8,19032,-1301,517,43,19427,-5120,517,-7,26833,4001,517,117,28658,-5234,517,53,29124,1194,517,76,29154,3632,517,-12,29416,4469,517,93,31631,-5473,517,120,31891,-2065,517,116,35784,-1891,517,-12,538,-2898,518,101,706,4439,518,4,2573,7062,518,-2,6165,2760,518,-12,7370,1143,518,12,7792,1605,518,153,8297,-7634,518,113,8493,2590,518,-15,8650,-3231,518,-27,10496,-6792,518,140,11117,-1620,518,-4,12534,-3648,518,-19,12638,-5173,518,-16,12999,-5305,518,-15,13859,6142,518,61,16089,4620,518,32,16932,201,518,151,17143,-6397,518,50,21302,6943,518,160,22389,-6011,518,116,28317,-5211,518,96,29480,540,518,0,29764,3872,518,167,30388,2351,518,102,30788,7495,518,10,32577,7232,518,106,35682,-5023,518,-16,3564,-2382,519,61,3610,5001,519,98,7689,-6340,519,165,9106,-671,519,-7,9681,30,519,119,11991,-6059,519,176,12977,-7039,519,1,13246,-3278,519,88,15737,-274,519,-5,17401,6932,519,97,19919,942,519,59,22666,-1626,519,159,23667,6260,519,6,24771,-6163,519,124,26150,-5063,519,106,30356,2869,519,19,31390,1372,519,112,31984,6487,519,-4,33966,6358,519,8,34978,-1345,519,90,35066,-1504,519,20,753,2975,520,27,881,-359,520,57,6418,5361,520,5,6855,-823,520,171,8874,5989,520,1,9371,1916,520,43,9737,-5685,520,109,10060,1765,520,6,10560,2422,520,95,10601,-4234,520,20,10898,5964,520,108,11193,2145,520,46,12240,-4412,520,-17,13008,-4026,520,-3,13049,-4541,520,17,17543,-3250,520,148,18514,-2222,520,-9,19644,3580,520,-6,20963,-2497,520,-9,24559,3380,520,163,27680,20,520,49,28194,-4041,520,78,28426,3290,520,59,28686,3250,520,37,31660,-3234,520,110,31672,3875,520,107,34978,-1346,520,79,1695,-4149,521,16,1843,758,521,32,4017,-5455,521,41,6175,2900,521,36,8971,55,521,1,9604,-1153,521,123,9670,5842,521,154,10048,-917,521,153,17137,-3606,521,98,19899,-1994,521,101,20324,-1016,521,96,23757,220,521,102,26082,-4747,521,-10,33867,-2071,521,45,1119,-2201,522,35,3138,7612,522,95,4468,-278,522,1,6365,1001,522,-8,6940,-247,522,28,7654,5897,522,-8,8045,4180,522,-13,9795,1154,522,19,10191,4879,522,113,10548,-572,522,169,11201,694,522,22,11688,-4661,522,-15,11987,-3930,522,40,13431,1532,522,15,16819,-6417,522,-8,17165,-6112,522,-8,18053,4305,522,28,19140,767,522,32,21496,-6127,522,28,22176,-5238,522,98,25194,525,522,0,28242,-2032,522,140,28247,3255,522,10,29071,2626,522,-12,30037,6482,522,160,32236,4654,522,97,35282,3924,522,103,2028,2874,523,140,3320,2121,523,46,4664,-609,523,158,10112,-3107,523,-13,11104,4067,523,125,12243,-4794,523,-20,13392,2793,523,100,13489,3242,523,91,13544,-5219,523,-12,13694,1067,523,-9,14972,-3589,523,30,16162,-6426,523,-8,16337,-2014,523,48,19387,6544,523,30,22194,-2609,523,94,23566,-3742,523,99,24367,3386,523,60,25289,-4123,523,5,25365,-615,523,110,26375,6187,523,60,28725,607,523,35,30051,2494,523,37,293,-3513,524,46,1267,-5099,524,36,2562,2027,524,84,4522,5235,524,-5,4955,-6251,524,60,5407,-1747,524,-12,5613,-116,524,-9,5692,-2387,524,8,5758,2558,524,23,6547,-6339,524,96,6855,-897,524,147,8087,5754,524,-1,8391,-486,524,27,10168,4358,524,57,10964,-3921,524,3,11302,191,524,23,12947,-2625,524,-3,13860,-4323,524,-14,13917,-635,524,117,17462,813,524,150,19785,-4337,524,105,22657,5456,524,96,24346,-1184,524,139,24693,-760,524,172,24764,2048,524,127,27608,-4411,524,-16,29928,-5890,524,1,30982,-1495,524,-13,31477,429,524,46,32550,-2326,524,99,33295,5684,524,53,34189,-1961,524,94,35605,-1828,524,-8,2554,-3233,525,104,3398,3336,525,0,4226,-6281,525,10,8088,-1393,525,-22,9809,-3770,525,98,9945,-3234,525,118,11657,1077,525,2,12107,-3267,525,188,15441,-807,525,34,15777,8256,525,40,23446,4035,525,89,26452,-5450,525,20,27060,2083,525,-10,27570,1783,525,125,28144,7409,525,95,28683,3610,525,-11,31826,-3942,525,46,34037,4023,525,-14,34589,6721,525,125,4232,1746,526,-7,4607,-760,526,19,6515,1510,526,23,6517,6514,526,82,8700,645,526,23,9880,2802,526,-1,13857,-5557,526,98,13952,-5105,526,-6,14956,1244,526,-4,15218,-6582,526,97,16313,-5724,526,13,17398,-4764,526,26,17520,2135,526,98,17868,-2571,526,88,20802,-5281,526,-8,21207,4946,526,164,23235,-4673,526,173,23412,1001,526,93,24545,6911,526,112,28494,2623,526,123,33097,6312,526,156,2253,4701,527,100,3128,7728,527,35,3323,-3072,527,-1,3788,227,527,127,3792,-7911,527,98,5031,2115,527,-7,6635,2220,527,25,9493,-782,527,-18,10184,-3793,527,-8,11340,1583,527,6,12881,-5822,527,-13,14893,4982,527,9,15335,-5123,527,26,15722,-6417,527,186,17673,5563,527,128,19071,-6306,527,20,20168,-1271,527,148,22358,-2464,527,134,24511,-7867,527,141,25540,3357,527,3,25579,-5324,527,50,28477,1362,527,57,30423,4037,527,165,32773,-8272,527,76,33125,6279,527,141,33329,8611,527,-3,35562,-1545,527,134,2463,7304,528,97,5915,5070,528,43,6038,-155,528,-13,7109,-5973,528,21,7695,2042,528,12,8444,-2869,528,49,8693,1390,528,-16,9192,-1917,528,166,9745,-5024,528,37,10171,-1443,528,-2,10289,2176,528,-2,12552,-7340,528,1,13181,-190,528,6,13896,5674,528,157,13935,-7489,528,2,14459,4024,528,22,17643,-4569,528,-12,18021,-1966,528,-19,18495,4898,528,162,22862,2916,528,6,24699,-6406,528,38,24950,5602,528,106,26172,-4584,528,-6,27849,-3302,528,-11,28945,1160,528,20,29564,1183,528,57,29906,1142,528,1,30485,-1912,528,139,33615,-7226,528,66,35650,-1868,528,30,251,-8222,529,105,304,-1794,529,148,2641,-2505,529,40,2991,6462,529,0,3474,2864,529,4,3549,40,529,165,3704,2967,529,31,6339,772,529,37,6653,3144,529,99,7200,5676,529,25,8e3,-1232,529,-10,8556,-3467,529,-3,8871,-5264,529,30,10395,-2294,529,-16,10971,-2659,529,96,14797,2440,529,23,18723,2591,529,-6,21371,1010,529,101,27380,-2073,529,1,28370,-8761,529,130,32172,4884,529,11,32302,-4118,529,111,32652,2295,529,138,33120,-91,529,23,1028,3946,530,89,3935,-5254,530,29,4017,2706,530,8,5311,4606,530,40,7069,-5048,530,98,7073,4337,530,3,7568,-7131,530,100,10150,-1480,530,8,10807,-4050,530,7,11603,2578,530,154,11959,222,530,93,12194,2158,530,64,13234,-344,530,-8,13845,4322,530,-13,14518,-5798,530,20,15252,-1282,530,37,17227,3934,530,2,26084,-2814,530,155,27479,2445,530,151,29518,-1629,530,111,29996,-3470,530,17,30420,2467,530,95,30579,534,530,98,31457,2233,530,142,31477,429,530,46,31714,-2119,530,0,32184,3712,530,-14,32556,568,530,165,34691,4639,530,141,35516,-3207,530,97,35815,1095,530,19,3340,5107,531,93,3482,4738,531,1,8661,-4660,531,104,11602,5043,531,0,13346,-4752,531,28,13924,-3940,531,117,16897,1331,531,119,17526,3420,531,72,17698,825,531,4,18351,-4572,531,140,19855,-1993,531,86,24792,-4182,531,30,26260,-106,531,72,28747,-6842,531,90,31894,-1517,531,164,33624,-5780,531,67,1766,6878,532,-1,4568,-769,532,94,5081,4921,532,-8,6094,544,532,-8,6931,100,532,-11,8357,377,532,5,11726,-2491,532,75,12627,-2405,532,148,16231,1055,532,4,17562,6674,532,127,18590,-3541,532,-7,20131,-6449,532,41,22233,-1415,532,7,22394,-3386,532,5,22880,494,532,109,24562,-4957,532,-5,25812,1059,532,159,29796,-3987,532,-4,30047,-6694,532,122,30280,-3610,532,87,31574,-3863,532,42,34260,-8012,532,-13,1642,2147,533,0,6482,-4427,533,107,7334,251,533,163,7370,778,533,121,7697,850,533,34,12183,-2055,533,10,12495,-7151,533,-6,12727,-4793,533,-14,12790,1809,533,157,12818,2044,533,125,16157,-6451,533,-10,19932,1368,533,130,27572,-3667,533,-12,28456,1736,533,73,29701,-5636,533,20,30001,1752,533,158,33358,-2107,533,81,35337,2250,533,148,3031,-3e3,534,88,4343,3834,534,42,5642,605,534,-10,6490,2177,534,-11,7980,260,534,41,8317,-159,534,-19,8325,-6423,534,104,9385,1614,534,-10,9544,5345,534,45,9970,3990,534,-7,10171,5717,534,96,10327,5945,534,68,11379,3096,534,101,12320,6847,534,104,13265,-6679,534,42,14104,-8079,534,45,15587,-3801,534,25,18116,-6833,534,-1,18206,-4869,534,-1,19399,-5684,534,1,21620,-2481,534,96,23545,1285,534,3,25324,3170,534,32,29367,4241,534,6,31342,-3981,534,132,32754,1729,534,39,33320,3460,534,113,33420,-1283,534,113,34427,4868,534,-10,1268,6425,535,53,1401,-1127,535,151,2156,1917,535,40,7151,1171,535,20,9165,3848,535,25,9250,5894,535,110,11118,-3181,535,107,11248,4967,535,47,13025,4583,535,99,14308,-4065,535,90,20577,354,535,109,23026,72,535,119,23866,4314,535,165,24203,-2633,535,164,24743,-4624,535,49,25384,1843,535,141,26416,4859,535,114,28407,-4271,535,100,28817,-794,535,9,33505,-782,535,-5,35048,3181,535,-10,35478,5047,535,-6,998,2144,536,116,1164,1548,536,156,1683,-6178,536,88,3622,-6031,536,40,3804,-103,536,100,6104,283,536,51,6999,5347,536,33,8338,-116,536,-17,8784,-752,536,-19,9321,6572,536,134,9471,-939,536,124,10858,311,536,119,10884,-3069,536,-15,11640,-3417,536,59,11924,-4350,536,-17,12289,-777,536,89,13881,1494,536,132,14593,1402,536,161,16067,-5922,536,21,16147,3068,536,-5,17999,366,536,0,20075,-1774,536,99,22132,-6288,536,31,23119,-3971,536,-9,23473,-1930,536,88,26004,2554,536,6,27428,-5602,536,-5,28417,-3734,536,-15,31189,8055,536,114,33457,-5363,536,61,35539,-1803,536,158,2650,-573,537,152,7570,-4915,537,42,8386,2404,537,-9,9166,-419,537,-12,9392,6e3,537,134,9637,-6969,537,97,11087,-2783,537,154,11124,1167,537,11,12005,7392,537,142,15025,3192,537,68,16814,-4910,537,18,18749,5841,537,21,19498,6660,537,128,22447,-7666,537,144,24431,5976,537,155,24601,-3919,537,63,27071,-2428,537,50,27777,-3299,537,18,28159,-2239,537,159,28159,7543,537,5,33248,-3401,537,24,33301,6076,537,118,33511,579,537,-4,34617,-5396,537,145,515,819,538,134,620,6183,538,1,815,2029,538,107,1062,-6547,538,52,3895,3469,538,165,6065,-27,538,52,6516,-2064,538,-3,6565,2563,538,-4,6978,787,538,26,7975,3375,538,-17,11016,-5209,538,-7,11892,1988,538,-4,13932,-6869,538,42,14194,-607,538,64,18571,-5768,538,-10,18687,-5899,538,154,19231,8341,538,3,20550,-5879,538,-3,21759,-4952,538,6,22407,-5281,538,14,23045,3293,538,-5,23847,-2453,538,-1,26016,3247,538,62,27742,-199,538,96,27849,5235,538,109,27912,912,538,39,28187,-571,538,128,28909,-4547,538,135,29769,-1076,538,40,30159,3597,538,85,30706,8142,538,101,31530,4616,538,-21,32104,-2085,538,118,33279,5082,538,15,1571,-4640,539,90,4248,-2794,539,1,5899,4787,539,-7,6271,2648,539,35,7111,1115,539,25,7496,-1026,539,80,9428,994,539,11,10172,-5127,539,133,10224,-1514,539,-10,12120,7948,539,-4,14289,3510,539,154,17101,141,539,94,17341,-4059,539,12,21933,-4613,539,93,21971,4440,539,3,23652,-180,539,-4,24026,3330,539,61,24246,-347,539,145,25373,2096,539,97,26052,-7012,539,-4,27504,-1583,539,147,28506,5053,539,-18,29371,2946,539,58,29736,-7250,539,23,30849,1303,539,9,32192,2761,539,5,34751,982,539,-7,1576,-484,540,111,4064,-5080,540,56,5731,7087,540,10,6545,6074,540,150,6766,1372,540,26,8179,1796,540,-9,8466,3049,540,45,9914,3845,540,277,11075,-3192,540,-16,13356,3058,540,105,14211,906,540,61,14217,4560,540,99,14391,3581,540,77,16844,-7,540,-2,20211,5995,540,-1,21661,1923,540,23,23288,-7339,540,-15,24562,3370,540,152,24617,-2970,540,63,28124,-3969,540,85,28573,-370,540,0,28623,5340,540,-1,28624,-403,540,112,30139,6200,540,119,31949,-1799,540,-12,289,-2780,541,135,1132,5522,541,2,2400,-1540,541,123,10286,-7096,541,-11,10667,-1129,541,3,11088,-3220,541,-17,11227,-3881,541,-15,11532,-3853,541,-13,18943,-2714,541,33,20686,-1786,541,162,21482,1300,541,39,23602,-1567,541,24,23848,-2398,541,-3,24714,67,541,146,25701,3594,541,31,26221,33,541,24,27479,726,541,108,27554,2329,541,163,27916,3347,541,-10,29486,4282,541,-6,29769,-5919,541,8,31055,5034,541,-11,31233,-6878,541,112,31832,-2762,541,143,234,-2799,542,41,711,-3991,542,156,1194,7485,542,-7,1915,-250,542,89,2117,-4149,542,103,2832,4073,542,131,3080,13,542,15,3555,-88,542,34,6676,8082,542,118,9846,-3623,542,142,10119,2897,542,145,11346,-3634,542,-8,12788,-1958,542,-6,13700,2965,542,89,15417,1373,542,165,17683,-5770,542,166,18841,3325,542,101,19128,4544,542,299,21717,-690,542,149,24613,-3757,542,-10,27990,-4319,542,165,30945,1138,542,5,32194,6681,542,-10,34717,213,542,91,2994,-2082,543,164,3011,-852,543,139,3551,-1078,543,36,4102,4430,543,90,7733,983,543,25,8254,6307,543,170,9796,-816,543,137,13163,-4591,543,24,13417,-8566,543,31,14659,-7678,543,90,15805,1414,543,170,16623,-3580,543,2,16718,-2808,543,7,19189,6679,543,157,22970,-6050,543,-9,23471,-5237,543,1,23895,3795,543,35,23965,-2483,543,-9,24303,-855,543,12,25745,-1052,543,47,26880,7201,543,34,27916,667,543,39,28307,2143,543,-7,33021,-2845,543,-9,33266,-1156,543,-12,34244,5590,543,117,34276,-3916,543,144,34486,96,543,98,35721,6221,543,67,1446,2899,544,108,4435,-2386,544,24,5008,7773,544,21,5709,2342,544,-7,6259,-692,544,94,7809,7395,544,-11,7984,-5061,544,52,8496,-3263,544,91,9394,1255,544,2,10156,7956,544,53,10360,-113,544,17,10785,-30,544,31,11826,-3636,544,116,13398,1163,544,146,13424,3291,544,18,14430,-5367,544,14,16172,-1730,544,11,17956,-5632,544,-6,19703,-6531,544,-3,23405,-4440,544,150,24158,6781,544,-2,24482,-4267,544,10,26920,-408,544,116,27673,-4812,544,86,30331,-101,544,143,30783,4922,544,157,34629,-769,544,31,34987,4863,544,101,934,3540,545,89,979,4935,545,164,1375,-6953,545,110,3970,2196,545,17,4636,2526,545,-3,5620,2429,545,-3,6099,820,545,37,6232,-1639,545,-15,6370,-6219,545,111,7001,1220,545,-12,8321,-3851,545,122,10414,-7942,545,4,10439,-2463,545,39,11295,1709,545,113,12647,-4215,545,-14,12933,-6285,545,101,12985,-5344,545,-13,13568,2445,545,-4,14252,-5152,545,-8,16343,-213,545,97,18277,-2360,545,6,18709,-3904,545,-7,19375,-8512,545,99,22575,-3264,545,-13,22782,-5535,545,112,23864,2031,545,159,24418,-5381,545,170,27397,-4421,545,96,29137,-2396,545,144,29445,-465,545,43,31720,-8896,545,28,32909,-3725,545,8,33358,-2777,545,-12,33747,7882,545,9,34437,2077,545,67,1374,2363,546,101,6109,2411,546,81,6481,5005,546,24,6983,-1436,546,105,8006,4109,546,12,8254,-4708,546,62,8281,329,546,-18,8648,4983,546,3,8757,-7936,546,-8,9163,-2311,546,6,10758,-2749,546,100,10835,5143,546,164,10906,-1559,546,8,13033,-7896,546,-10,14178,-7160,546,108,14290,-7308,546,156,16132,-8047,546,96,17309,6108,546,52,17439,-4775,546,123,19100,-2832,546,135,19383,-4292,546,167,20488,5292,546,11,20691,-5032,546,135,21168,-931,546,35,23157,3434,546,141,23183,-3677,546,-15,24331,502,546,147,24909,-4286,546,34,25351,-4181,546,18,28221,-4368,546,13,28372,4160,546,103,28943,2303,546,2,29015,-89,546,-4,29247,-2699,546,112,29439,-1430,546,50,29931,4037,546,-9,32444,1932,546,32,1317,-2401,547,127,4496,4722,547,87,5304,4802,547,-10,6750,8334,547,86,6766,1569,547,26,7302,6351,547,156,7380,-7494,547,152,8232,2515,547,-4,8686,1773,547,30,10709,1593,547,102,11868,4756,547,146,12865,6515,547,21,13241,-4032,547,7,13740,-879,547,100,15936,-5873,547,50,16506,4553,547,147,18471,7516,547,5,18736,2411,547,45,18775,2457,547,6,20016,-5275,547,-12,21059,-2743,547,133,22262,3727,547,103,24008,-1653,547,52,25977,-4664,547,76,26886,2605,547,34,27261,-6200,547,59,27330,-4134,547,-15,27590,-7504,547,4,27818,-1487,547,200,27821,3055,547,-8,31008,-3343,547,112,31347,3344,547,152,32219,-6951,547,155,33650,7077,547,122,33716,-3913,547,96,3620,1061,548,-10,4267,-3568,548,126,5817,-536,548,-9,7942,-1352,548,93,9535,-1177,548,0,11699,-1219,548,48,11855,-3588,548,-17,13057,-4810,548,-17,13635,4853,548,48,17467,-1320,548,52,18844,-945,548,-4,22286,5929,548,137,22419,-1141,548,149,23571,5236,548,-4,24271,7588,548,-9,24498,3971,548,41,25170,-3938,548,98,25258,725,548,11,25430,-3326,548,161,31158,-3920,548,-8,31333,4518,548,109,32105,-1288,548,30,32132,-356,548,145,1155,-2252,549,98,2323,-3687,549,102,2652,-5082,549,162,4653,7942,549,157,4945,4403,549,-6,5912,3508,549,-6,7190,-1693,549,63,8740,-1448,549,87,9224,-2243,549,-1,11651,-677,549,138,13058,-5310,549,-13,13917,-874,549,-8,14248,-2659,549,135,15406,2931,549,2,16161,1419,549,91,18792,-5942,549,62,18978,2106,549,98,24391,-837,549,65,27201,3640,549,116,27357,-2171,549,153,27847,-2403,549,180,28610,-3105,549,3,29589,-1547,549,46,31423,-970,549,147,33446,-7751,549,31,35449,1840,549,1,35699,-276,549,94,516,-6962,550,-5,1561,-3155,550,8,1570,3180,550,-4,2167,1924,550,111,3074,3328,550,3,5035,-2364,550,89,5108,2472,550,119,6486,2114,550,-7,7410,-517,550,-12,7703,2427,550,3,7868,516,550,137,8306,1706,550,0,9197,-4215,550,1,10581,-5918,550,-12,11009,-5231,550,48,14997,5681,550,149,15880,-3956,550,302,16160,1889,550,113,17374,-4914,550,104,20430,7124,550,122,20648,-1243,550,90,23315,-1967,550,20,23324,-119,550,109,24247,-3355,550,-7,24858,-7099,550,124,24894,-6550,550,95,27267,332,550,120,29593,2577,550,94,30551,2445,550,-9,32176,-4255,550,39,32982,-3840,550,100,35202,-8748,550,128,892,-4800,551,46,1176,1197,551,99,1709,565,551,33,2171,-1306,551,32,3425,-642,551,96,4556,-7190,551,-12,4899,-7739,551,44,6229,1961,551,108,6706,8381,551,-11,7434,1715,551,130,9456,-1997,551,-16,12682,-7009,551,-2,14451,-4319,551,99,16005,-6510,551,-16,16076,2633,551,16,16581,-1130,551,94,18223,-4123,551,-10,20675,3854,551,104,21754,-4532,551,-9,22439,-17,551,113,23004,2962,551,101,25285,122,551,6,26009,4624,551,159,26760,2932,551,107,28290,5298,551,84,28311,-4660,551,164,28485,-1284,551,-4,28518,5566,551,86,28831,-1228,551,144,29651,-3191,551,2,29966,3098,551,-6,30103,728,551,106,30264,2690,551,9,30295,2681,551,140,31461,1084,551,93,31982,5862,551,111,32578,4116,551,162,33749,443,551,39,34490,-2946,551,27,2562,-5374,552,55,4287,1508,552,-10,5698,-3017,552,97,6215,3804,552,52,7376,5526,552,2,7902,1134,552,-1,8194,1587,552,2,8909,-3138,552,38,9915,-521,552,-8,12069,-4131,552,-15,12127,-5311,552,135,12339,-5020,552,165,12595,5322,552,13,12667,-1253,552,117,15453,-2899,552,28,15604,3372,552,119,15742,8425,552,24,16673,196,552,96,18508,2662,552,109,20322,-1536,552,123,22533,-275,552,169,22578,3521,552,102,22910,-2240,552,136,26170,2008,552,-12,27195,-1715,552,113,27587,-3624,552,101,28930,-6666,552,17,31275,-3791,552,138,32770,-6963,552,138,32812,2879,552,43,33266,7013,552,39,33677,6513,552,30,34142,-4655,552,130,33,-5034,553,162,2800,5515,553,-17,3900,-783,553,161,4944,-6258,553,64,5516,-521,553,-14,6682,2300,553,-10,6713,138,553,-10,7077,-7093,553,-11,7103,-1867,553,3,8278,-2086,553,1,8427,1704,553,24,9661,5629,553,24,12267,-1380,553,49,15018,-8221,553,4,17892,1565,553,12,19659,2262,553,146,20839,-3566,553,44,21332,-5367,553,144,21352,1296,553,54,21385,-1820,553,0,23323,-1685,553,-15,23724,-382,553,12,24020,-841,553,4,24489,-3091,553,47,24635,3739,553,17,24905,5290,553,-6,25457,-5064,553,2,25927,-3266,553,51,26571,-3695,553,155,27252,-3073,553,98,28666,2863,553,30,28991,1237,553,27,31026,3231,553,87,31602,-582,553,68,32275,6046,553,10,32686,6069,553,158,33346,4544,553,2,33588,-2476,553,98,34369,-1627,553,111,34622,-6882,553,40,35165,-5272,553,41,251,1115,554,-6,2427,1214,554,35,8071,4103,554,13,8762,1431,554,101,9032,-3391,554,158,9254,-4035,554,167,9426,-3774,554,113,10205,5570,554,60,10896,4724,554,58,11141,-7909,554,128,13823,-5941,554,85,17262,1841,554,106,17533,-4310,554,4,18019,-1045,554,76,18521,5786,554,145,23028,-582,554,105,23697,-6544,554,23,23931,1441,554,114,25814,6287,554,22,26369,-1124,554,1,26549,1595,554,39,29801,2499,554,68,29944,1679,554,-5,31391,1257,554,13,31486,5944,554,141,32923,1208,554,5,34954,-4082,554,45,142,1340,555,90,842,-2956,555,126,1247,2771,555,40,1642,2147,555,-5,2453,5798,555,139,3687,3180,555,111,4811,666,555,101,5055,2761,555,110,5496,306,555,93,5528,3758,555,-6,6505,5092,555,-3,7957,4279,555,149,8872,-3996,555,152,9515,-3414,555,-18,9682,-28,555,138,9684,291,555,103,10655,3447,555,91,11200,-2916,555,-5,11551,1421,555,164,12488,7576,555,90,13289,-718,555,15,15977,5367,555,127,17105,-7226,555,2,19244,-7199,555,115,20612,-1618,555,81,21504,-4306,555,91,21908,-4625,555,149,22043,1166,555,94,24643,7896,555,25,25047,-1992,555,44,25183,-5834,555,-10,26043,3997,555,67,29283,5031,555,127,31304,-551,555,-8,31458,4447,555,97,31661,-4139,555,135,33052,5800,555,2,33082,-652,555,96,33664,-1674,555,62,34533,-2885,555,135,34891,7089,555,26,35366,4024,555,10,35676,5745,555,163,1420,6036,556,-5,1699,2074,556,12,1786,6420,556,-5,4492,-246,556,-7,5399,-1119,556,92,5624,-30,556,141,7003,-2448,556,93,8206,-3723,556,3,9239,-1458,556,115,9566,-6998,556,151,10599,-4361,556,62,12668,1265,556,161,13007,-5302,556,-12,13534,-4186,556,-13,13813,-4361,556,-11,14046,-4219,556,164,14364,-591,556,116,14593,-5389,556,-4,14773,-6275,556,132,17459,4363,556,35,17804,-5699,556,7,18672,-3283,556,1,20523,-8579,556,18,21628,-6820,556,44,23066,3958,556,163,25658,2208,556,130,26562,2456,556,144,27391,4216,556,-11,28388,-1638,556,45,28432,254,556,0,28707,-1929,556,-9,29863,2432,556,-2,33716,-6749,556,21,34889,-350,556,6,34985,-512,556,39,35064,6013,556,168,35121,3238,556,-7,35175,8731,556,25,161,6420,557,-2,226,1821,557,104,862,-5237,557,47,934,-2477,557,72,1200,-2172,557,-6,1745,1966,557,70,1792,6502,557,-7,2559,6804,557,-5,2991,-4203,557,105,3356,-6784,557,156,3393,2504,557,52,3524,5015,557,-9,5240,-1267,557,17,7230,3144,557,113,9840,1416,557,111,11728,-5641,557,112,13416,6460,557,88,14418,3116,557,159,15740,-3061,557,-4,15838,3499,557,3,16285,5932,557,116,19049,681,557,0,19714,-898,557,118,20489,1075,557,35,21558,-3479,557,-9,23582,-8447,557,12,23600,3252,557,108,23635,545,557,4,24233,-5793,557,-2,25034,-4876,557,17,25420,-2315,557,-2,26284,272,557,84,27250,3647,557,92,29158,-2178,557,123,29234,1460,557,105,31195,601,557,-1,32335,-4485,557,104,32663,-1137,557,0,32707,-4730,557,60,33074,4465,557,-3,34832,5717,557,100,35929,5571,557,48,40,6122,558,41,607,5202,558,-11,1652,-984,558,1,2472,-2128,558,35,3453,1990,558,1,4411,1802,558,47,5222,4985,558,-5,6499,1404,558,28,6754,1564,558,32,7273,-5346,558,34,9783,-5183,558,53,10871,-2704,558,122,11464,3505,558,92,11530,4813,558,101,12534,-2008,558,77,12662,2789,558,142,14663,-4476,558,-18,15670,-5488,558,156,15737,-2966,558,142,16671,-7088,558,-7,17140,1646,558,39,17876,844,558,94,18839,-1283,558,86,19594,-2058,558,55,21716,4984,558,86,26835,-3490,558,110,27392,-6306,558,94,27626,-3076,558,114,28343,3697,558,-14,28386,662,558,104,28883,1508,558,107,30462,3700,558,6,30552,4580,558,108,32027,2386,558,106,33231,3317,558,99,33344,-2518,558,50,34918,5321,558,56,35021,3041,558,150,117,-7144,559,-10,792,5284,559,116,1236,-1356,559,133,1372,8371,559,11,1533,-3892,559,119,3075,6439,559,33,4399,6152,559,45,5589,-1049,559,22,6141,-2765,559,32,6919,-6208,559,150,9885,-3678,559,-13,10465,-2541,559,-16,11024,-1436,559,97,11330,329,559,32,11945,-6030,559,57,12457,-3545,559,125,13290,-5763,559,-10,13749,-3037,559,18,15179,-1714,559,149,15388,-4311,559,152,15775,-1359,559,-3,17942,-6245,559,-15,17970,-6434,559,17,18041,3604,559,102,19665,-4159,559,105,22331,-7319,559,82,22636,4815,559,0,22973,-4079,559,-10,23923,-3396,559,7,28913,483,559,10,28992,-3542,559,-12,29016,-2240,559,28,29334,-4527,559,-2,30503,6888,559,147,30927,2646,559,-5,31080,6666,559,22,31463,5046,559,-14,32133,4671,559,34,35799,293,559,153,35987,-2949,559,160,1807,7967,560,1,2092,3771,560,28,3451,176,560,59,5613,3646,560,6,7785,-1185,560,135,8126,-1033,560,154,8348,1431,560,-12,8381,1024,560,15,8774,2797,560,98,8809,1417,560,-5,9573,-5637,560,24,9810,-587,560,26,10183,-5554,560,155,11178,-1786,560,31,11233,-191,560,149,11580,-3605,560,-13,11754,-918,560,145,12020,1731,560,132,12661,-399,560,22,13718,-859,560,-6,14135,-512,560,152,15643,-706,560,153,18304,2054,560,96,20008,4015,560,120,20353,5535,560,-1,25134,1575,560,164,25883,-3355,560,-6,28240,-4343,560,-8,29156,2010,560,-1,29800,4703,560,-8,29869,27,560,10,30561,-4205,560,0,31196,4783,560,147,31716,3021,560,-5,33027,60,560,128,33728,913,560,158,34410,4160,560,-15,34709,-2882,560,88,35133,-5685,560,106,35182,7036,560,16,544,-2006,561,158,3092,-410,561,159,4884,3056,561,1,5988,-1257,561,148,6728,-1305,561,-20,7597,-2439,561,9,9598,-2558,561,156,10001,-8081,561,21,11740,-3329,561,162,12615,-375,561,48,12762,-3216,561,151,14046,-5551,561,19,14550,3976,561,95,15631,878,561,163,16249,-3406,561,4,19400,3831,561,34,20495,-4005,561,130,20716,3119,561,103,21368,-4184,561,93,22184,-2562,561,-4,23668,-3468,561,-12,23974,3664,561,153,24396,-5791,561,14,24795,4560,561,13,26337,-574,561,19,26678,1770,561,4,27524,2986,561,23,33027,1312,561,34,34284,6170,561,78,1468,-1138,562,95,2366,-1568,562,7,4559,435,562,-11,4959,-93,562,105,5308,8491,562,89,5922,2248,562,35,6109,-1279,562,106,8561,6570,562,125,8814,-3763,562,105,8868,-1177,562,152,9389,-51,562,51,9600,-3671,562,103,9865,-3272,562,-8,10138,-3095,562,-14,11614,-2467,562,-19,11793,-2117,562,96,11872,-5730,562,130,12329,2966,562,-7,13080,1268,562,44,14429,-3218,562,102,14783,-4619,562,117,17776,-533,562,106,22413,-4788,562,-4,22895,37,562,18,24295,3643,562,135,25042,-4965,562,-4,26896,2246,562,125,27888,2361,562,101,28411,6526,562,94,30115,3222,562,76,32750,-6471,562,102,33146,-5964,562,147,33578,-4593,562,37,34672,-3889,562,1,2517,4330,563,21,2551,3525,563,-6,2694,6385,563,80,4990,-2412,563,166,9124,416,563,104,10602,-532,563,129,11272,6847,563,110,12446,5957,563,18,12500,-7151,563,-10,12980,6502,563,62,13119,1008,563,-7,16068,-3272,563,1,17377,5479,563,103,18757,-2370,563,167,19673,-3586,563,5,20430,-6169,563,49,20526,2250,563,101,22259,8251,563,67,22410,4963,563,53,23888,-2627,563,14,24191,989,563,20,24815,552,563,-4,25638,-89,563,10,26273,3116,563,96,27711,-3900,563,14,27755,-1873,563,106,28562,-2485,563,123,28624,3174,563,155,29833,-311,563,23,30689,3844,563,7,31614,550,563,165,32075,-2267,563,164,32681,269,563,1,35181,-5848,563,98,35366,3350,563,104,1141,7499,564,8,1627,1495,564,42,3091,2594,564,54,3284,857,564,57,3916,1245,564,52,4660,1319,564,109,6460,2158,564,28,6585,1678,564,31,7279,4874,564,101,8009,6265,564,173,8112,-1698,564,0,10527,-2522,564,-16,10906,-4677,564,144,11333,-1941,564,112,11570,-2635,564,99,13549,-48,564,116,14589,2997,564,11,15273,-842,564,130,17320,-4044,564,158,17381,-4737,564,168,17432,-7590,564,36,19647,4527,564,114,19863,1133,564,151,22490,3927,564,34,23206,-1672,564,155,23509,-7345,564,-4,25118,-4084,564,-9,25503,-5460,564,19,27641,803,564,88,28356,2791,564,136,29401,-2472,564,19,29518,-62,564,12,30597,-4242,564,20,31795,5999,564,11,32160,-3783,564,119,33751,3257,564,-3,34924,-6200,564,52,3320,-239,565,55,3942,-340,565,102,5752,4497,565,78,7476,-1638,565,45,8429,-8047,565,60,9020,-5122,565,21,9108,-3217,565,-19,10333,-1903,565,28,11175,-2309,565,-13,12031,488,565,1,14660,179,565,34,16357,-1376,565,83,19159,954,565,99,19211,-2760,565,95,20146,-7063,565,-2,20230,1082,565,105,22466,-2766,565,26,22546,-8323,565,96,22620,-8304,565,127,23002,5196,565,12,23045,-4832,565,64,23079,-6066,565,49,23441,6928,565,137,26142,6005,565,2,26335,1926,565,51,27744,7755,565,119,28882,2123,565,12,28911,1454,565,-2,30008,-3370,565,50,30358,-5245,565,150,33029,826,565,144,35031,-2699,565,82,404,-3145,566,135,1111,4786,566,-11,2437,-8477,566,94,3217,5842,566,60,5629,2484,566,-6,5650,4568,566,-8,5800,653,566,5,7035,4830,566,0,7079,-3077,566,139,8030,2957,566,6,10166,-1011,566,-5,11402,-1449,566,-7,11413,4618,566,156,12229,-4868,566,-10,12237,-1625,566,-15,12239,-5609,566,20,12959,5340,566,96,14230,-2075,566,159,15477,-6468,566,4,15507,-4770,566,167,16280,5658,566,113,18296,2587,566,140,18584,-2484,566,115,20880,-5216,566,-7,24745,-1455,566,82,25807,-3951,566,4,26296,2841,566,0,29174,-2974,566,-1,29426,-1823,566,124,30810,-985,566,69,31287,2825,566,62,32463,577,566,27,32554,129,566,145,33971,-3308,566,4,34502,-2516,566,125,35225,-6311,566,-14,35441,-1306,566,102,201,-3353,567,112,761,-4821,567,37,1758,4208,567,60,3387,-6775,567,131,4688,-7899,567,30,5315,-5038,567,110,6044,1e3,567,1,6450,-8021,567,84,6853,557,567,6,7768,4696,567,45,8338,1854,567,-2,8375,-601,567,-23,9124,542,567,105,9502,1465,567,158,12608,-8091,567,102,12623,-2315,567,7,13015,-4519,567,166,13314,3247,567,22,14660,1181,567,149,15876,865,567,6,16613,-4768,567,26,22026,-3613,567,-8,22710,2630,567,124,24307,-2842,567,1,24595,6170,567,96,24706,-5860,567,1,27248,312,567,49,27835,-3873,567,-6,28419,5781,567,116,29432,1646,567,101,30110,-71,567,130,31291,-6243,567,20,31734,-7317,567,59,32114,2617,567,32,117,6717,568,105,3266,1950,568,164,5250,-7835,568,93,5558,1970,568,-2,7320,4259,568,12,8038,-42,568,-12,10261,1341,568,133,10300,2360,568,147,10718,-7050,568,44,11458,-4860,568,68,12802,-5321,568,58,13440,1558,568,21,14425,-2530,568,112,15070,2195,568,-18,17761,-6265,568,23,18690,5571,568,158,18743,2090,568,9,18959,185,568,159,20665,5443,568,-4,22138,72,568,-2,22233,-2425,568,127,22242,4872,568,50,22960,2057,568,97,25970,2882,568,98,26341,1632,568,100,26762,-5361,568,-10,28097,3193,568,36,28350,-2136,568,121,29766,4060,568,-6,29979,2310,568,35,30642,2141,568,92,30975,3033,568,109,31049,4172,568,-11,31396,4742,568,41,32050,4939,568,110,34193,-1406,568,-2,34528,-5095,568,141,34694,4930,568,45,34743,5933,568,32,34768,1759,568,133,35410,210,568,45,810,696,569,-1,1501,4471,569,-1,2336,5833,569,144,2404,-2991,569,34,2904,3725,569,106,4490,-2527,569,43,6422,6185,569,-12,8093,-16,569,-21,8178,3021,569,18,9799,-5875,569,-6,10534,7081,569,134,10743,-2523,569,-16,11417,-1970,569,-16,11418,-4883,569,-4,11808,-1485,569,37,16649,-2729,569,-7,18403,4066,569,159,20042,209,569,5,20173,-4150,569,148,20315,-2869,569,4,21133,-7680,569,124,24212,853,569,158,25524,2263,569,133,26044,5342,569,146,26100,-6286,569,-15,26368,-3258,569,5,26710,2057,569,94,26998,4550,569,156,27748,-4722,569,126,28168,-1012,569,58,28403,1811,569,109,28532,2629,569,-9,30049,-1364,569,8,30530,6398,569,156,30968,1332,569,151,31512,1933,569,159,31650,-3013,569,105,32586,3828,569,-1,32841,1967,569,1,33139,2896,569,-5,62,849,570,32,158,-4908,570,52,1193,-1806,570,130,1870,-97,570,43,2545,-6079,570,126,2551,-3683,570,-1,2804,5079,570,-7,2964,4920,570,100,5028,368,570,96,5860,-4036,570,60,6270,-882,570,106,8972,1281,570,87,9224,250,570,7,9432,510,570,61,9966,3939,570,137,9993,-3047,570,113,10987,-1640,570,35,11221,4818,570,-9,11812,-5437,570,-15,13151,-205,570,110,13380,-5497,570,48,15109,-2429,570,30,15294,-5806,570,-12,16481,-3374,570,37,16720,2466,570,8,18924,1709,570,144,19274,-5279,570,13,19691,-5346,570,-6,20388,-540,570,95,20846,5373,570,-3,22081,-2500,570,1,22799,-4874,570,14,24148,-7240,570,117,26103,2296,570,23,29195,-5433,570,141,29235,-4345,570,21,29866,-823,570,-8,30290,6208,570,53,30385,3373,570,93,31420,-2630,570,51,32100,2427,570,31,32371,-2008,570,42,32800,5580,570,-8,33807,7623,570,2,35764,-1440,570,149,27,-4881,571,91,338,4104,571,33,1694,-979,571,45,4814,-5732,571,242,5189,-3568,571,128,6283,552,571,36,6848,-674,571,-13,7378,-1674,571,95,7383,-1642,571,87,7632,-2615,571,117,8415,-606,571,-21,9024,4790,571,-1,9245,-2277,571,45,9910,-1866,571,85,10864,1212,571,101,12548,-1759,571,105,12788,2408,571,33,13183,-4616,571,55,14871,-5024,571,1,15115,5389,571,51,15913,-1223,571,53,16733,3631,571,140,17415,-3357,571,102,18438,2894,571,16,18634,-3519,571,-7,19223,1412,571,2,19282,-6033,571,34,20830,1793,571,85,22545,-14,571,151,23189,-6453,571,165,23682,1412,571,9,27239,399,571,36,27580,-1201,571,1,27699,619,571,-3,27798,-4351,571,132,28216,-6508,571,27,29155,-1505,571,1,29358,5124,571,48,29901,1663,571,90,30490,6226,571,-4,32130,-975,571,21,32854,-428,571,119,628,5305,572,-6,751,-396,572,155,1044,-5650,572,13,3326,1528,572,155,3891,3731,572,139,4031,-70,572,51,4967,-1856,572,38,5209,3381,572,5,5632,-4736,572,96,6428,5786,572,111,6551,1408,572,32,6700,2162,572,27,7127,-2128,572,148,8680,1449,572,8,9154,-6604,572,-2,9264,-2715,572,107,9931,-3699,572,-11,10242,3261,572,130,10869,-4685,572,-11,12887,-798,572,0,13334,6196,572,31,13421,4563,572,113,13799,-1975,572,98,14212,819,572,105,14556,6924,572,113,14767,-4693,572,109,14857,-4528,572,-11,18251,581,572,35,18379,7020,572,118,20425,2461,572,159,21416,-6659,572,-9,22094,4046,572,140,22430,1639,572,95,22437,-2142,572,102,23066,6334,572,132,23097,-1237,572,104,24182,-3676,572,30,24387,1881,572,113,26199,-5230,572,117,26328,4124,572,109,27048,-2278,572,-3,27146,3223,572,118,29134,-1390,572,137,33368,4295,572,1,33842,5662,572,97,34022,1455,572,72,34380,-499,572,88,34420,-4797,572,23,35939,-8217,572,106,1341,-6287,573,157,4136,-6370,573,93,6612,3413,573,-5,7033,2862,573,2,8085,-3968,573,163,8584,-1856,573,-1,9816,-3203,573,-18,10507,1608,573,164,11493,-3814,573,-12,12261,2551,573,83,12482,6251,573,89,13727,-1833,573,0,14426,1644,573,122,15554,4123,573,53,16374,3403,573,103,17149,5585,573,99,17539,3175,573,44,17742,3493,573,47,18555,-6831,573,104,20420,-2650,573,22,20517,1996,573,2,20795,-6940,573,170,23888,4257,573,-10,24088,7679,573,5,25266,2981,573,163,25610,-5771,573,-10,26584,2433,573,68,28120,3759,573,28,28582,-3825,573,33,29186,5232,573,0,30088,1603,573,-9,30091,2990,573,75,30382,-2703,573,88,30676,4938,573,34,31894,-5326,573,19,32405,-2617,573,23,32560,4108,573,6,33897,3963,573,-16,34394,3635,573,-5,35605,-6440,573,139,424,6153,574,90,1210,528,574,89,3868,-786,574,139,3904,-3004,574,102,4059,2001,574,-2,4740,2908,574,12,5200,-1129,574,110,5568,5997,574,174,6694,-6252,574,100,7569,-2280,574,119,8415,5443,574,167,9174,-2181,574,158,9716,-3237,574,-16,10260,-3171,574,9,10383,2538,574,57,10696,747,574,118,11032,4523,574,34,11908,-6053,574,155,12640,210,574,153,13122,-3715,574,-14,13600,5428,574,3,14060,-4605,574,90,14309,-1940,574,14,15451,6511,574,16,16045,6844,574,132,16096,-6425,574,1,16838,-5962,574,-11,17242,1541,574,137,18815,-1386,574,38,20174,7864,574,77,20500,-4995,574,150,20870,-6765,574,149,21813,5540,574,153,21867,4937,574,156,21918,-4021,574,-11,21955,4364,574,148,22162,-4744,574,7,22915,-6090,574,-6,23273,6421,574,98,23778,-5506,574,2,23974,-6504,574,-7,24291,2349,574,152,25043,118,574,34,25159,-5850,574,-10,25504,-2499,574,41,25990,8014,574,150,26454,-1093,574,123,26973,-3686,574,92,27004,8e3,574,52,27156,-475,574,97,27749,-5752,574,99,27841,-1485,574,4,27939,6253,574,-4,29967,-6916,574,22,32474,5749,574,20,32872,5661,574,66,33187,1948,574,33,35617,-7879,574,111,35682,-1191,574,107,2343,-703,575,64,2544,-1132,575,44,3450,5790,575,118,4529,-766,575,104,6275,3359,575,141,7403,5287,575,11,7862,-3598,575,101,8328,-3514,575,109,9243,2311,575,19,9714,3049,575,78,10012,7800,575,149,10208,-132,575,29,10232,-227,575,-10,10321,838,575,27,10684,-2384,575,-12,10785,2686,575,13,10899,2790,575,161,11234,-1033,575,162,12700,-3511,575,-15,13380,-1824,575,133,14269,-3189,575,7,14990,2965,575,106,16841,-5323,575,131,18222,-4433,575,24,19334,-6033,575,30,19374,4720,575,145,20128,2385,575,9,22705,-4058,575,-11,22758,-2633,575,105,22858,-7008,575,327,24190,-1275,575,2,24611,5521,575,0,26113,1630,575,7,26600,5380,575,2,29718,1182,575,55,30010,-6695,575,103,31035,-3160,575,155,31065,8253,575,0,31714,-6393,575,118,31756,5356,575,-11,31987,4951,575,-12,32203,3223,575,33,33130,2667,575,125,33428,-539,575,88,33455,6280,575,126,35106,-5189,575,161,35178,4291,575,-1,2495,-5620,576,88,2896,2358,576,119,4076,5511,576,-11,4395,1833,576,145,5248,-4263,576,21,5315,937,576,-7,5648,2455,576,-4,5841,4865,576,104,6517,613,576,91,6816,-321,576,-12,7214,-1633,576,54,8381,-3308,576,112,9301,1979,576,-7,9492,-3440,576,-8,9643,-4818,576,-6,9716,-1747,576,112,9960,2898,576,0,11495,-3826,576,-7,11820,-543,576,41,12868,3642,576,5,13730,-1236,576,94,15799,-4507,576,-19,17359,306,576,48,18868,-4467,576,68,19232,2755,576,5,19814,1156,576,150,20024,-4688,576,111,20114,-516,576,42,20966,2170,576,0,22199,-2665,576,-1,22233,4612,576,48,22737,-6708,576,68,23457,4680,576,35,23902,-6048,576,9,24511,-5514,576,97,24781,2220,576,161,25558,2551,576,102,25970,-4413,576,-5,26078,-5653,576,99,26108,-6067,576,-7,26438,2431,576,11,26917,-2807,576,21,27535,-1886,576,67,27777,1693,576,5,27940,-31,576,7,28091,-6455,576,97,29160,1302,576,46,29322,-5319,576,30,29816,-5497,576,92,29853,-857,576,166,30460,5540,576,12,30832,-8096,576,112,31509,-5127,576,48,32110,-4101,576,-4,33309,6329,576,165,33611,-1353,576,97,33666,439,576,52,33791,-8597,576,102,34480,1173,576,29,35821,-900,576,117,373,-957,577,-8,635,194,577,86,1714,5826,577,-2,6616,3396,577,40,7215,-567,577,63,8201,1724,577,163,8248,179,577,-19,10259,-1708,577,144,10828,-1125,577,151,11114,2764,577,37,11506,3834,577,165,11971,-6082,577,-8,12300,-4664,577,63,12356,-3549,577,102,14136,-6195,577,14,14372,7221,577,53,15320,461,577,118,16084,475,577,117,16831,-4437,577,166,17241,-2446,577,7,18335,-3893,577,-14,19888,4086,577,20,20795,-4690,577,-15,21e3,-2501,577,48,22686,-4909,577,92,23399,5463,577,5,24909,-232,577,83,25016,422,577,0,26099,885,577,125,26831,610,577,43,27786,-1080,577,38,31663,3118,577,55,32324,4998,577,-4,32476,2027,577,31,34874,-4111,577,116,35022,3818,577,47,35736,108,577,17,35784,931,577,166,108,-1653,578,108,333,-8499,578,171,911,6033,578,29,2583,6055,578,-1,2717,3269,578,57,2822,-1693,578,26,3924,-3458,578,65,4114,1531,578,-2,4806,2726,578,-11,5112,3354,578,0,5797,3436,578,-4,6524,-8158,578,36,6801,5391,578,12,6954,1603,578,31,7102,-850,578,-8,8043,843,578,-11,8150,-1970,578,44,8672,952,578,89,9290,4871,578,10,9308,3269,578,165,9606,-6028,578,0,9882,89,578,0,10271,-54,578,40,10557,1534,578,114,10641,919,578,151,10891,798,578,154,11227,-3146,578,-18,11365,-2701,578,105,11468,-3650,578,-15,11730,-6028,578,43,11742,-6620,578,-4,12034,5905,578,42,13345,-6035,578,-9,13789,-4658,578,-22,15337,-5176,578,14,18131,7691,578,103,18748,-5652,578,157,18900,-3987,578,0,19779,-4223,578,52,22152,1513,578,134,22360,-1190,578,98,23753,-5321,578,-8,23888,-6018,578,36,23934,-3619,578,110,24334,-5554,578,37,25374,-4115,578,13,26270,8697,578,24,26532,-4692,578,0,26790,-6016,578,101,27963,-2350,578,-2,28666,2425,578,10,30848,4669,578,-14,31370,-1792,578,112,32181,-2120,578,144,32789,1983,578,-10,33266,1162,578,162,33629,-7043,578,40,35869,11,578,147,519,3291,579,160,2293,-3028,579,107,3394,2578,579,44,3902,689,579,92,4005,-945,579,52,4895,5714,579,64,5340,3990,579,14,5650,6720,579,35,6839,-6282,579,103,7396,1504,579,-8,7445,2395,579,111,7454,2505,579,2,8369,-7374,579,172,8751,987,579,88,9152,-2976,579,4,9475,-2093,579,-15,10027,50,579,-9,11128,-1375,579,43,11136,-2522,579,-10,11197,-1156,579,58,11547,1348,579,167,12897,-5097,579,-13,13148,-7950,579,160,13320,-3872,579,151,13989,-1583,579,129,14043,5670,579,151,14780,-5943,579,135,15753,3893,579,9,16093,5720,579,-4,16747,-3237,579,3,16851,806,579,113,18594,-3891,579,-6,19491,-381,579,20,19730,1002,579,102,20504,-6458,579,40,23445,-2314,579,107,24083,3663,579,59,24706,-3718,579,110,25489,-6927,579,-10,27196,2610,579,13,27880,1820,579,1,28831,-2591,579,139,29225,195,579,9,29870,3700,579,77,31014,-1612,579,100,32382,-398,579,111,33046,5288,579,-11,33196,2170,579,-8,33603,-484,579,-3,33729,2676,579,125,34342,4475,579,28,34600,-4148,579,107,54,2708,580,69,128,6131,580,-7,1144,-4755,580,64,1365,1919,580,-2,1779,3772,580,-9,3940,6575,580,156,4195,8145,580,130,4452,2067,580,42,5843,5798,580,18,6290,-2036,580,17,7708,-867,580,-6,8235,-345,580,115,9136,-3551,580,3,10376,-2040,580,5,10678,-4089,580,-16,10855,-390,580,159,11072,5528,580,-8,11124,5189,580,161,11604,-3606,580,32,11925,1579,580,129,12509,2075,580,114,12851,-215,580,1,13468,-1613,580,52,13519,-6096,580,121,14526,-5726,580,108,14654,671,580,164,15238,-6868,580,2,15466,-5611,580,48,16258,-890,580,16,17125,1143,580,138,17170,-5316,580,52,17407,2778,580,25,18437,5319,580,133,22153,-2315,580,98,22249,2862,580,5,23548,1846,580,21,24419,2915,580,6,26365,959,580,4,28236,-4581,580,89,30020,-4511,580,30,30103,1707,580,60,33225,-1852,580,-15,33422,-904,580,116,33930,7537,580,159,34337,-1162,580,-8,1758,2546,581,147,3498,-5594,581,157,3571,4140,581,29,3915,773,581,104,4573,-4697,581,130,5272,-6649,581,-5,5715,-2090,581,160,6577,-2489,581,151,7956,7327,581,-2,8468,-4071,581,-8,8966,-4403,581,106,10147,-5241,581,155,10913,-3832,581,-13,15431,2311,581,50,16500,-4381,581,-6,19962,3410,581,137,20057,-5218,581,7,20468,-2956,581,43,20640,-2612,581,2,23807,5583,581,97,26549,7216,581,53,27430,-1737,581,157,27649,2983,581,7,29059,-25,581,109,30156,5317,581,45,30337,6064,581,148,32027,735,581,166,34681,-5069,581,49,34997,4208,581,151,35438,4443,581,-6,35987,3372,581,54,2281,7026,582,49,4452,-2361,582,133,5265,4810,582,-3,5420,59,582,89,5740,6330,582,19,7287,-3491,582,11,9177,-3431,582,-14,9677,-5800,582,128,9780,-3526,582,81,9811,3245,582,19,11730,-4686,582,-14,12728,-4416,582,-16,17078,-5678,582,0,18375,-2084,582,105,18626,5678,582,162,19931,-4398,582,19,20153,7239,582,165,20908,-4659,582,114,22715,2511,582,123,23267,-1661,582,106,23351,-4007,582,170,23457,-2102,582,108,24021,443,582,100,26118,-2144,582,94,26908,67,582,6,28e3,-779,582,154,28121,-2501,582,3,28137,550,582,4,28274,-977,582,59,28588,182,582,18,29224,2477,582,102,30509,1779,582,150,33915,-3166,582,107,34205,3742,582,102,34353,4038,582,114,35333,-7739,582,68,1051,6615,583,104,1608,6158,583,57,2754,2228,583,74,4213,1828,583,122,8429,2692,583,-7,9288,2442,583,111,9348,-374,583,91,9365,-457,583,-15,11061,-598,583,35,11357,337,583,-2,12077,-3246,583,123,12280,-4846,583,-15,13928,-1457,583,105,13968,-5156,583,47,14915,-3342,583,120,17227,6178,583,38,17899,5660,583,110,19216,6032,583,47,20849,-4713,583,-5,21680,-4613,583,31,21956,5402,583,1,22553,-2806,583,16,24605,695,583,2,24905,4661,583,104,24961,-4340,583,-5,26168,4826,583,12,26286,-8086,583,162,27196,2610,583,16,29687,3841,583,-9,30453,4073,583,7,31411,5073,583,34,31554,5667,583,-6,31806,-4027,583,45,31955,-452,583,-13,33083,1139,583,-5,33668,7879,583,17,34749,-4286,583,48,258,-525,584,97,268,-1258,584,100,2088,-3095,584,161,2943,2780,584,158,3229,-4352,584,120,3822,3454,584,108,3958,-3019,584,48,4548,-996,584,109,4936,-4775,584,123,6251,8663,584,39,7233,3259,584,25,7471,-8247,584,93,7698,2170,584,17,10792,-2088,584,-4,10867,2489,584,155,11329,-2471,584,16,15417,2537,584,121,15978,3791,584,60,17409,-6105,584,-10,19035,-4615,584,148,19407,5410,584,20,19857,-7845,584,104,19868,-4896,584,106,21437,1526,584,168,21782,-6772,584,101,22847,-2619,584,114,23464,5042,584,85,23942,-2098,584,1,25044,-3315,584,65,25361,-4248,584,63,26328,-4117,584,4,26808,-3442,584,113,27153,-832,584,18,27981,-4791,584,23,28370,4886,584,45,29046,-1831,584,106,29162,1989,584,156,29209,293,584,0,30311,-1262,584,48,32225,2218,584,137,32888,6532,584,-4,33972,1952,584,92,34154,4455,584,36,4075,5353,585,113,5972,-547,585,100,6518,-759,585,-12,6957,2068,585,-2,10413,4627,585,-8,10811,2413,585,40,13569,730,585,110,13853,-4415,585,-11,13874,-3760,585,83,14911,893,585,113,16235,-5932,585,1,16243,-985,585,107,17792,-3083,585,55,18336,1026,585,26,20537,6482,585,7,22366,-3330,585,143,22716,-4287,585,-12,23438,5451,585,110,23691,5538,585,25,27972,-2105,585,67,28802,4986,585,67,29099,4339,585,92,33925,-4059,585,6,34518,301,585,134,34836,1107,585,100,35813,-1425,585,125,429,4795,586,-8,1204,7267,586,101,2705,1696,586,-4,3325,-2100,586,101,4292,4684,586,90,5462,-739,586,98,6536,-10,586,132,7084,4997,586,1,7569,-421,586,121,8177,-4094,586,24,8290,-4593,586,135,9362,1791,586,25,9770,5816,586,93,10564,1667,586,166,10952,-4399,586,-12,11236,-755,586,49,11888,886,586,37,12360,-4583,586,-18,13251,-2946,586,95,13936,-7473,586,-2,14259,-1558,586,119,14289,-3571,586,129,14959,7288,586,116,15280,3740,586,128,16505,-1408,586,150,18878,2188,586,124,18976,-3042,586,121,21466,-1872,586,1,21837,-5268,586,109,21838,-5500,586,48,22257,2391,586,58,23601,252,586,68,23749,-4891,586,7,24218,-2369,586,2,24282,-4112,586,27,25183,4224,586,150,25336,-2042,586,69,26073,-5801,586,108,26990,-482,586,156,27277,-4136,586,30,27282,-7589,586,125,27314,-7367,586,46,28749,-4189,586,-8,29594,4177,586,160,30451,-2181,586,100,30636,-2866,586,110,31232,-2578,586,-7,34326,1684,586,113,35375,7164,586,168,35742,3643,586,81,65,6610,587,107,1905,7174,587,204,1995,-51,587,64,3074,-1531,587,97,6687,1121,587,5,8450,754,587,-6,8747,-2297,587,6,8888,-462,587,117,9666,-151,587,7,9941,5686,587,1,10246,1620,587,-14,10951,4088,587,18,11027,-2589,587,160,11250,-5265,587,101,11654,-3793,587,-11,12021,-5415,587,-13,12023,2539,587,102,14268,3366,587,103,16206,-3169,587,3,17139,-3775,587,150,19169,-3332,587,133,19254,3752,587,17,20843,-5337,587,1,21475,-2582,587,52,21678,-6582,587,150,23866,-2524,587,-6,25832,-6720,587,107,26429,7246,587,102,26618,-4273,587,16,27740,2387,587,-10,29995,-996,587,60,30400,4558,587,45,30593,3748,587,-17,31267,-1254,587,108,32027,-456,587,91,33341,2861,587,117,466,3152,588,-1,786,3358,588,113,984,2125,588,85,1393,-735,588,152,2448,-8297,588,62,3650,-1534,588,12,3763,2524,588,41,4541,-2809,588,79,6151,6868,588,154,6442,-6326,588,-6,6866,2896,588,-5,7794,104,588,66,8556,-2237,588,8,9136,-1024,588,37,9379,-2027,588,132,9429,-3725,588,14,9632,-95,588,56,9751,4669,588,145,9808,486,588,100,10013,7175,588,122,10091,393,588,-5,10423,4671,588,109,12346,5645,588,102,12571,-2635,588,38,12823,3802,588,111,13448,-4857,588,106,14260,-5836,588,168,15526,6875,588,24,16488,-1635,588,160,16917,4948,588,110,18804,-7300,588,108,18920,-583,588,7,19183,6278,588,22,20083,-492,588,143,20157,4603,588,99,20656,4109,588,21,21888,-4152,588,-8,22472,-1114,588,127,22530,-3806,588,125,22779,-8479,588,-3,22961,-46,588,151,25499,-2509,588,161,26806,-3480,588,-11,27819,2362,588,149,27823,-7397,588,99,28711,5243,588,109,28885,3053,588,167,29805,-1905,588,98,30044,2480,588,-13,31660,7143,588,39,32577,-1440,588,26,33411,5722,588,95,33811,3978,588,17,33851,-157,588,98,34009,-3066,588,130,34744,-2809,588,131,510,3094,589,-10,920,1523,589,-15,1011,-5945,589,56,2898,3728,589,160,2990,2106,589,103,3004,310,589,61,3552,-1766,589,123,3665,-2004,589,125,3720,2993,589,59,4219,2519,589,-3,4492,4103,589,145,4683,6406,589,-2,6020,1819,589,32,6200,1734,589,150,7783,-249,589,46,8921,1152,589,111,8960,184,589,22,11414,586,589,60,11614,-3794,589,-11,11760,-5051,589,109,12511,5774,589,42,12573,-5212,589,2,12744,6730,589,97,12843,476,589,107,13173,1211,589,12,13529,-6868,589,163,13535,3225,589,9,15578,3391,589,15,15951,-5726,589,-13,16741,4321,589,156,17308,-6696,589,114,17875,-6328,589,21,18066,-6919,589,-8,18107,2146,589,25,19345,-6038,589,20,19374,-4415,589,63,20054,515,589,11,20779,3466,589,164,21342,-85,589,49,22216,-3663,589,137,23156,-6831,589,100,23714,2816,589,61,24295,4237,589,146,24562,-4391,589,112,25035,-6830,589,-8,25913,121,589,2,26436,-5006,589,111,27097,-2436,589,3,28162,-96,589,13,28222,1933,589,2,28451,3827,589,-9,28587,-6876,589,55,29284,2662,589,92,29354,-4003,589,11,29467,5497,589,48,29642,761,589,18,30736,5607,589,-5,30958,-8129,589,169,31442,-1603,589,18,31984,3824,589,51,34276,8537,589,134,34865,7423,589,-1,35529,-1168,589,98,35549,725,589,10,106,6229,590,27,1018,-435,590,109,1105,-3842,590,114,1231,-2414,590,94,2357,3724,590,-7,2370,1846,590,154,3573,-5109,590,21,6133,2201,590,62,6710,1474,590,33,7820,-606,590,96,8875,3170,590,14,8984,4992,590,119,9126,4298,590,36,10411,996,590,-8,10856,-995,590,153,10984,274,590,107,11168,-3414,590,-15,11302,-888,590,54,11680,-2252,590,-18,12041,-3728,590,15,13027,-4892,590,-19,13413,4020,590,38,14213,-6670,590,1,14540,3128,590,158,14843,596,590,166,15796,3238,590,11,16428,-5076,590,17,16973,165,590,104,17716,1428,590,30,18467,-79,590,17,19835,-5070,590,-1,20912,105,590,22,21956,1830,590,110,22177,-3829,590,134,22406,1445,590,-3,22802,1898,590,141,23196,6067,590,144,24153,-2361,590,-7,26180,-5063,590,6,27696,-2982,590,52,29608,6934,590,7,30025,856,590,153,30733,3645,590,41,34754,-4059,590,157,2711,369,591,97,3363,-4117,591,97,3828,-3465,591,106,3924,3873,591,50,4548,2646,591,14,4998,2707,591,86,5317,3546,591,-8,5654,680,591,99,5661,-2934,591,11,5716,23,591,122,6547,5651,591,11,6559,2082,591,166,6910,6426,591,-1,7546,72,591,127,9379,1385,591,-23,10425,3368,591,88,10805,-2594,591,-17,10995,714,591,54,12252,5825,591,137,12896,662,591,53,12982,5271,591,117,14220,-6227,591,110,14288,-3187,591,26,15253,-841,591,3,15344,-4035,591,120,15814,-4462,591,92,16338,6985,591,101,16393,74,591,43,16401,619,591,126,18309,-6295,591,25,18549,-5637,591,153,19091,-158,591,85,19327,-5495,591,131,19745,1685,591,145,19751,3850,591,29,19820,-6623,591,5,19855,-5868,591,108,20435,-4643,591,-11,20566,7806,591,100,20829,2865,591,20,21814,2226,591,39,22219,-6659,591,-11,22315,-6381,591,66,22485,457,591,162,22536,6020,591,11,24115,-3786,591,41,24359,-3301,591,102,25239,1326,591,2,25350,-5791,591,159,25591,1361,591,1,25596,-3815,591,41,25974,-3499,591,108,26073,-3722,591,108,26815,131,591,157,28168,5299,591,-10,28400,-2317,591,-2,28470,1391,591,25,28866,-4519,591,90,29007,5765,591,163,29127,-2931,591,128,29756,-4756,591,168,29803,4793,591,-17,30300,2648,591,-11,30438,6685,591,60,30965,2368,591,95,31109,5649,591,164,31154,-2151,591,7,31637,7813,591,-6,34259,4195,591,6,34376,3708,591,40,34761,4354,591,45,35354,-125,591,30,1207,730,592,110,1590,6107,592,51,2109,-691,592,41,2127,-6437,592,156,2260,-2621,592,133,2772,1104,592,30,4256,-3584,592,90,4793,8147,592,15,4811,-4442,592,44,7560,-3177,592,117,8170,3439,592,14,8352,-147,592,154,8874,1975,592,-14,9755,-1008,592,137,9769,-2777,592,-16,10135,-3179,592,49,10164,859,592,-17,11506,-1966,592,116,12513,2402,592,-4,12573,-754,592,164,12841,-3885,592,-11,12927,966,592,8,13316,-4836,592,-15,13839,-4734,592,-5,14336,-2286,592,2,16217,-196,592,161,19228,8342,592,2,19796,-6994,592,42,20367,-1321,592,2,20560,8275,592,99,20658,3850,592,95,20687,-5025,592,28,20982,-5037,592,96,22505,-7716,592,105,24811,6082,592,4,25040,2692,592,40,29984,4577,592,19,31411,4920,592,105,31893,7701,592,153,32880,-6189,592,39,33588,-719,592,100,34049,1452,592,111,34917,-4449,592,105,195,-2251,593,14,829,5490,593,104,1793,-225,593,140,4339,-3844,593,44,4340,-2238,593,104,4518,1087,593,159,4835,4818,593,97,4951,-2880,593,34,5159,-2732,593,93,5269,619,593,95,5839,-4689,593,122,6017,-3049,593,4,7744,2803,593,31,8261,1536,593,10,8527,34,593,31,8663,5612,593,16,8808,-5716,593,66,9117,-4508,593,49,9239,2219,593,163,9882,999,593,151,10588,2934,593,60,10939,5213,593,126,11420,5576,593,112,11447,4877,593,22,11524,2302,593,156,11667,6546,593,118,13897,7295,593,18,15050,-6042,593,26,15586,-407,593,-5,15625,-5858,593,32,16382,-6052,593,107,17179,-1236,593,49,17892,-2848,593,150,19413,-7219,593,112,19577,-7148,593,0,21086,-5621,593,121,21485,-3700,593,8,22018,1353,593,24,23412,1612,593,35,23609,-4182,593,-1,24052,5292,593,150,24225,345,593,147,24230,638,593,99,24480,4904,593,137,24977,-3722,593,-4,25720,-3040,593,28,25980,-5969,593,139,26216,-5517,593,111,26690,-1473,593,1,26908,-1581,593,2,27799,-100,593,17,27948,-2140,593,19,28244,3281,593,-15,28599,-5102,593,124,28642,-1566,593,-1,28794,3128,593,-6,29569,3243,593,12,31561,-3853,593,111,31595,5329,593,100,32145,3667,593,3,33296,1604,593,95,34040,4155,593,100,34102,3947,593,149,35756,-997,593,113,35823,-316,593,107,343,-2602,594,155,758,5998,594,0,889,-51,594,44,1124,-4268,594,30,2461,-3653,594,105,2716,3795,594,98,2773,-5021,594,15,3290,-183,594,97,4299,6889,594,70,5047,4907,594,47,6226,1340,594,5,6627,-6124,594,153,6838,7253,594,31,8116,3114,594,3,9942,6148,594,90,10293,-3623,594,18,10684,3401,594,151,10811,-3654,594,-14,11173,2026,594,34,11731,-3524,594,-5,12584,1833,594,18,12716,1421,594,20,13961,3536,594,18,17263,4317,594,52,17320,-783,594,138,17445,-6762,594,101,18504,-2218,594,82,21600,824,594,7,23664,5547,594,140,25412,-5228,594,-7,25791,-4887,594,179,26169,3470,594,-2,26440,-1557,594,36,26789,-4077,594,157,27160,-3602,594,62,30747,-1858,594,6,31636,596,594,54,32622,6246,594,31,33077,-7612,594,40,34008,5385,594,95,34538,-471,594,99,1573,4135,595,16,1819,-3786,595,28,2398,1743,595,26,4121,6782,595,14,5361,2446,595,12,5728,4396,595,28,6433,-647,595,108,6506,4181,595,96,6716,-1946,595,122,6767,-3565,595,100,7508,3939,595,42,8665,117,595,77,8803,-904,595,10,8906,-2284,595,111,9919,-1332,595,156,10510,-841,595,-7,10874,-4143,595,-15,10893,-1058,595,117,11221,-3185,595,-16,11263,-5440,595,159,11540,362,595,-3,12460,-1263,595,75,12647,-6460,595,97,12887,-2684,595,39,13414,-1671,595,154,13720,2663,595,65,13721,3388,595,59,14323,-1352,595,150,14737,-3719,595,125,14846,-5115,595,-15,15413,2350,595,66,16127,6741,595,238,16277,-309,595,148,16362,-6183,595,174,16590,0,595,122,17368,1680,595,-16,17518,-5397,595,167,17982,3317,595,115,18124,-6097,595,169,18160,-6571,595,61,18242,190,595,112,18630,-1161,595,4,19125,3928,595,56,19744,-1033,595,149,20891,-8267,595,141,23499,-5991,595,51,23548,-7608,595,-3,23875,-1938,595,-1,24427,-6794,595,16,25343,-4305,595,164,25515,-3593,595,116,25824,-3244,595,7,25890,-3859,595,58,26927,7,595,11,27733,-8023,595,117,28673,-4830,595,-2,30007,-3770,595,99,30569,4103,595,163,31467,-1448,595,24,33744,-2711,595,36,35371,-1525,595,135,35479,7529,595,12,35665,6678,595,-5,35741,2884,595,19,35933,-6296,595,10,537,-7743,596,140,2774,5193,596,42,3095,-34,596,85,3316,2417,596,137,5140,-6934,596,42,7221,7594,596,28,7971,-1813,596,57,8466,-657,596,-22,8755,442,596,136,8810,1987,596,55,10474,360,596,106,10561,1776,596,152,10582,914,596,13,10681,-5197,596,100,10884,-5250,596,110,12118,-5059,596,121,12158,2264,596,165,12530,-5797,596,-9,12648,-1493,596,17,12958,3280,596,111,13305,4531,596,123,13315,2833,596,87,13938,4682,596,6,14437,-3610,596,112,14487,6727,596,153,15975,-5882,596,169,17362,-3283,596,81,18798,-6351,596,26,20428,-4414,596,94,20573,-4140,596,102,20592,-4207,596,-7,21022,-6627,596,35,21240,-5150,596,-5,21746,83,596,16,22897,-4807,596,21,25117,-5315,596,123,27380,-2039,596,-2,27382,6876,596,106,28577,-1925,596,116,30500,1355,596,30,30736,8109,596,94,31414,4492,596,2,32401,4537,596,134,32600,-1475,596,22,32613,1477,596,59,32972,6270,596,164,33475,-1330,596,108,34985,-1808,596,153,1463,6635,597,-1,1764,245,597,149,1853,1613,597,-8,2085,2047,597,168,2541,3005,597,101,3065,1348,597,158,4406,838,597,48,4766,1187,597,-6,4944,3928,597,6,5475,-563,597,92,5829,1733,597,35,6624,1904,597,38,7046,3828,597,59,7320,2790,597,37,7685,-1249,597,61,8427,1104,597,159,8572,-680,597,45,8715,-409,597,64,8763,202,597,95,8912,951,597,-4,9403,-1662,597,-17,12624,-4277,597,-16,14931,5742,597,90,15462,-4167,597,-6,16046,-7978,597,-7,19529,1712,597,97,20155,-119,597,18,20668,2570,597,52,20744,6149,597,97,22664,-3092,597,-8,23382,5392,597,118,24475,-1487,597,148,25960,3881,597,101,26538,631,597,127,26623,-5755,597,91,27263,5429,597,94,29503,-2343,597,104,30201,-68,597,102,31001,4346,597,119,31833,-3642,597,97,31972,1120,597,161,32121,8052,597,95,32306,-3394,597,5,33115,-2682,597,-17,33303,2495,597,150,33890,-2399,597,98,34568,-2087,597,95,34687,2113,597,26,157,5844,598,69,1185,674,598,94,2158,4346,598,52,2492,1641,598,112,4039,-1455,598,43,4915,3218,598,99,5265,-4738,598,12,5341,5497,598,11,7089,-879,598,65,7371,47,598,-12,7985,-2737,598,-2,8483,2922,598,14,9043,4896,598,144,11146,-577,598,90,11193,-2286,598,-9,11976,-4522,598,-14,12744,-4633,598,-13,13304,4200,598,125,13881,3463,598,84,15266,-4172,598,124,15820,-5867,598,29,16202,-5992,598,27,17586,-3719,598,145,19685,-5986,598,44,20568,3499,598,86,21034,889,598,9,22753,-3879,598,87,22853,3179,598,155,23706,1379,598,127,25511,-4865,598,88,25658,-3723,598,8,25706,-1761,598,101,25883,-1458,598,110,26191,-2972,598,1,26223,-3678,598,111,27121,-3590,598,116,27294,3345,598,5,28501,-6665,598,98,29280,-6843,598,164,29422,1127,598,88,29527,1382,598,-8,31502,752,598,28,32550,3551,598,250,33264,-427,598,98,34020,-5742,598,145,34960,4177,598,22,35484,7400,598,89,207,-882,599,103,681,-2555,599,102,1067,-6026,599,132,1456,3395,599,100,1601,5250,599,145,3452,5752,599,104,3572,-7365,599,109,4053,-3838,599,92,5882,-1210,599,32,7157,1873,599,122,7169,4031,599,93,7908,3431,599,20,8083,-842,599,-4,8270,4146,599,111,8488,-356,599,29,8868,97,599,133,9382,-1848,599,106,9387,-491,599,10,9995,1298,599,6,10835,-2267,599,148,11051,18,599,-7,11499,-3758,599,-4,12038,1646,599,-2,14102,-6165,599,106,14545,-5521,599,-12,16343,-7072,599,-2,16489,3609,599,160,16982,-6458,599,47,19079,-5618,599,-7,19299,-3968,599,-10,19515,-337,599,112,21595,-5318,599,110,21780,-3887,599,106,23066,6205,599,-3,25078,7751,599,43,25125,-2851,599,10,25332,4742,599,133,25385,-6327,599,6,25892,2374,599,134,26285,-5692,599,-4,26966,-2876,599,-8,27422,-301,599,89,27565,1203,599,6,28242,-591,599,157,28372,3397,599,92,29545,5053,599,64,30082,1850,599,142,30977,1584,599,-14,31051,-7618,599,45,31286,-563,599,46,31368,7593,599,95,32073,-932,599,152,34065,-4721,599,58,34284,-2954,599,91,35192,2517,599,-7,35460,-7687,599,91,35498,968,599,21,997,-4480,600,114,3072,6490,600,3,3284,-1005,600,42,3769,26,600,17,3823,1503,600,57,6457,-2072,600,160,6588,2098,600,3,7662,6117,600,138,8669,1582,600,-6,9415,-3926,600,16,9565,1257,600,32,10633,2264,600,-3,10739,-1623,600,4,11023,-2696,600,-17,12313,-4626,600,-11,12517,7241,600,154,13259,-4209,600,-11,15486,4840,600,102,15686,-6570,600,9,15687,4160,600,17,18275,8171,600,162,18749,-4174,600,152,18969,-1825,600,31,19358,-1165,600,7,19470,7547,600,103,19659,2115,600,39,20020,-5580,600,24,20470,-5762,600,114,20573,-5677,600,-10,20760,550,600,90,20914,-5470,600,78,21808,2668,600,23,22335,1915,600,84,23525,1602,600,91,23788,-4706,600,115,24089,-3200,600,47,25632,70,600,58,25952,1732,600,2,26534,5182,600,107,26848,-3475,600,-6,27997,5220,600,-7,28672,-1623,600,-2,29342,4926,600,155,29695,2538,600,99,29726,-1087,600,123,31931,5580,600,145,32657,-928,600,163,33003,672,600,-11,33694,3184,600,144];var _d=173.1446326846693,ei=14959787069098932e-8;var Se=.017453292519943295,ld=.26179938779914946,qi=57.29577951308232,vd=3.819718634205488;var Z4=365.24217,cd=new Date("2000-01-01T12:00:00Z"),Si=2*Math.PI,Xi=3600*(180/Math.PI),ar=484813681109536e-20,yd=10800*60,J4=2*yd,hd=7292115e-11,K4=yd/Math.PI,Q4=-.17-5*Math.log10(K4);var j4=24*3600,g7=j4*1e3;var tm=695700,x7=tm/ei,il=.996647180302104,em=il*il,sl=6378.1366,nm=sl/ei,_7=sl*il,im=6371,sm=88,v7=im+sm,rm=1738.1,y7=rm/ei;var am=1736,M7=am/ei,S7=34/60,Eh=81.30056,Th=.0002959122082855911;var om=8887692390113509e-25;var rh=2825345909524226e-22,ah=8459715185680659e-23,oh=1292024916781969e-23,lh=1524358900784276e-23;var b7=om/Eh;function rl(i){if(i!==!0&&i!==!1)throw console.trace(),`Value is not boolean: ${i}`;return i}function Xe(i){if(!Number.isFinite(i))throw console.trace(),`Value is not a finite number: ${i}`;return i}function rr(i){return i-Math.floor(i)}function lm(i,t){let e=i.x*i.x+i.y*i.y+i.z*i.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let n=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(n)<1e-8)throw"AngleBetween: second vector is too short.";let s=(i.x*t.x+i.y*t.y+i.z*t.z)/Math.sqrt(e*n);return s<=-1?180:s>=1?0:qi*Math.acos(s)}var Ht;(function(i){i.Sun="Sun",i.Moon="Moon",i.Mercury="Mercury",i.Venus="Venus",i.Earth="Earth",i.Mars="Mars",i.Jupiter="Jupiter",i.Saturn="Saturn",i.Uranus="Uranus",i.Neptune="Neptune",i.Pluto="Pluto",i.SSB="SSB",i.EMB="EMB",i.Star1="Star1",i.Star2="Star2",i.Star3="Star3",i.Star4="Star4",i.Star5="Star5",i.Star6="Star6",i.Star7="Star7",i.Star8="Star8"})(Ht||(Ht={}));var cm=[Ht.Star1,Ht.Star2,Ht.Star3,Ht.Star4,Ht.Star5,Ht.Star6,Ht.Star7,Ht.Star8],hm=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function um(i){let t=cm.indexOf(i);return t>=0?hm[t]:null}function Ah(i){let t=um(i);return t&&t.dist>0?t:null}var Pn;(function(i){i[i.From2000=0]="From2000",i[i.Into2000=1]="Into2000"})(Pn||(Pn={}));var wi={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function dm(i){var t,e,n,s,r,a,o;let l=2e3+(i-14)/Z4;return l<-500?(t=(l-1820)/100,-20+32*t*t):l<500?(t=l/100,e=t*t,n=t*e,s=e*e,r=e*n,a=n*n,10583.6-1014.41*t+33.78311*e-5.952053*n-.1798452*s+.022174192*r+.0090316521*a):l<1600?(t=(l-1e3)/100,e=t*t,n=t*e,s=e*e,r=e*n,a=n*n,1574.2-556.01*t+71.23472*e+.319781*n-.8503463*s-.005050998*r+.0083572073*a):l<1700?(t=l-1600,e=t*t,n=t*e,120-.9808*t-.01532*e+n/7129):l<1800?(t=l-1700,e=t*t,n=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*n-s/1174e3):l<1860?(t=l-1800,e=t*t,n=t*e,s=e*e,r=e*n,a=n*n,o=n*s,13.72-.332447*t+.0068612*e+.0041116*n-37436e-8*s+121272e-10*r-1699e-10*a+875e-12*o):l<1900?(t=l-1860,e=t*t,n=t*e,s=e*e,r=e*n,7.62+.5737*t-.251754*e+.01680668*n-.0004473624*s+r/233174):l<1920?(t=l-1900,e=t*t,n=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*n-197e-6*s):l<1941?(t=l-1920,e=t*t,n=t*e,21.2+.84493*t-.0761*e+.0020936*n):l<1961?(t=l-1950,e=t*t,n=t*e,29.07+.407*t-e/233+n/2547):l<1986?(t=l-1975,e=t*t,n=t*e,45.45+1.067*t-e/260-n/718):l<2005?(t=l-2e3,e=t*t,n=t*e,s=e*e,r=e*n,63.86+.3345*t-.060374*e+.0017275*n+651814e-9*s+2373599e-11*r):l<2050?(t=l-2e3,62.92+.32217*t+.005589*t*t):l<2150?(t=(l-1820)/100,-20+32*t*t-.5628*(2150-l)):(t=(l-1820)/100,-20+32*t*t)}var fm=dm;function ud(i){return i+fm(i)/86400}var al=class i{constructor(t){if(t instanceof i){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-cd.getTime())/e,this.tt=ud(this.ut);return}if(Number.isFinite(t)){this.date=new Date(cd.getTime()+t*e),this.ut=t,this.tt=ud(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new i(t);for(;;){let n=t-e.tt;if(Math.abs(n)<1e-12)return e;e=e.AddDays(n)}}toString(){return this.date.toISOString()}AddDays(t){return new i(this.ut+t)}};function yn(i){return i instanceof al?i:new al(i)}function pm(i){function t(d){return d%J4*ar}let e=i.tt/36525,n=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4),o=Math.sin(a),l=Math.cos(a),c=(-172064161-174666*e)*o+33386*l,h=(92052331+9086*e)*l+15377*o,u=2*(s-r+a);return o=Math.sin(u),l=Math.cos(u),c+=(-13170906-1675*e)*o-13696*l,h+=(5730336-3015*e)*l-4587*o,u=2*(s+a),o=Math.sin(u),l=Math.cos(u),c+=(-2276413-234*e)*o+2796*l,h+=(978459-485*e)*l+1374*o,u=2*a,o=Math.sin(u),l=Math.cos(u),c+=(2074554+207*e)*o-698*l,h+=(-897492+470*e)*l-291*o,o=Math.sin(n),l=Math.cos(n),c+=(1475877-3633*e)*o+11817*l,h+=(73871-184*e)*l-1924*o,{dpsi:-135e-6+c*1e-7,deps:388e-6+h*1e-7}}function Md(i){var t=i.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var j0;function Rh(i){if(!j0||Math.abs(j0.tt-i.tt)>1e-6){let t=pm(i),e=Md(i),n=e+t.deps/3600;j0={tt:i.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*Se)/15,mobl:e,tobl:n}}return j0}function mm(i,t){let e=i*Se,n=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*n-t[2]*s,t[1]*s+t[2]*n]}function gm(i,t){return mm(Md(i),t)}var xm=0;function _m(i){++xm;let t=i.tt/36525;function e(V,$){let Q=[],at;for(at=0;at<=$-V;++at)Q.push(0);return{min:V,array:Q}}function n(V,$,Q,at){let ct=[];for(let st=0;st<=$-V;++st)ct.push(e(Q,at));return{min:V,array:ct}}function s(V,$,Q){let at=V.array[$-V.min];return at.array[Q-at.min]}function r(V,$,Q,at){let ct=V.array[$-V.min];ct.array[Q-ct.min]=at}let a,o,l,c,h,u,d,f,p,_,m,g,v,M,y,E,w,x,b,R,A,D,P,O=n(-6,6,1,4),I=n(-6,6,1,4);function W(V,$){return s(O,V,$)}function Y(V,$){return s(I,V,$)}function H(V,$,Q){return r(O,V,$,Q)}function tt(V,$,Q){return r(I,V,$,Q)}function k(V,$,Q,at,ct){ct(V*Q-$*at,$*Q+V*at)}function B(V){return Math.sin(Si*V)}d=t*t,p=0,P=0,m=0,g=3422.7;var z=B(.19833+.05611*t),K=B(.27869+.04508*t),ht=B(.16827-.36903*t),X=B(.34734-5.37261*t),ut=B(.10498-5.37899*t),mt=B(.42681-.41855*t),yt=B(.14943-5.37511*t);for(x=.84*z+.31*K+14.27*ht+7.26*X+.28*ut+.24*mt,b=2.94*z+.31*K+14.27*ht+9.34*X+1.12*ut+.83*mt,R=-6.4*z-1.89*mt,A=.21*z+.31*K+14.27*ht-88.7*X-15.3*ut+.24*mt-1.86*yt,D=x-R,f=-3332e-9*B(.59734-5.37261*t)-539e-9*B(.35498-5.37899*t)-64e-9*B(.39943-5.37511*t),v=Si*rr(.60643382+1336.85522467*t-313e-8*d)+x/Xi,M=Si*rr(.37489701+1325.55240982*t+2565e-8*d)+b/Xi,y=Si*rr(.99312619+99.99735956*t-44e-8*d)+R/Xi,E=Si*rr(.25909118+1342.2278298*t-892e-8*d)+A/Xi,w=Si*rr(.82736186+1236.85308708*t-397e-8*d)+D/Xi,h=1;h<=4;++h){switch(h){case 1:l=M,o=4,c=1.000002208;break;case 2:l=y,o=3,c=.997504612-.002495388*t;break;case 3:l=E,o=4,c=1.000002708+139.978*f;break;case 4:l=w,o=6,c=1;break;default:throw`Internal error: I = ${h}`}for(H(0,h,1),H(1,h,Math.cos(l)*c),tt(0,h,0),tt(1,h,Math.sin(l)*c),u=2;u<=o;++u)k(W(u-1,h),Y(u-1,h),W(1,h),Y(1,h),(V,$)=>(H(u,h,V),tt(u,h,$)));for(u=1;u<=o;++u)H(-u,h,W(u,h)),tt(-u,h,-Y(u,h))}function lt(V,$,Q,at){for(var ct={x:1,y:0},st=[0,V,$,Q,at],wt=1;wt<=4;++wt)st[wt]!==0&&k(ct.x,ct.y,W(st[wt],wt),Y(st[wt],wt),(Bt,Ut)=>(ct.x=Bt,ct.y=Ut));return ct}function G(V,$,Q,at,ct,st,wt,Bt){var Ut=lt(ct,st,wt,Bt);p+=V*Ut.y,P+=$*Ut.y,m+=Q*Ut.x,g+=at*Ut.x}G(13.902,14.06,-.001,.2607,0,0,0,4),G(.403,-4.01,.394,.0023,0,0,0,3),G(2369.912,2373.36,.601,28.2333,0,0,0,2),G(-125.154,-112.79,-.725,-.9781,0,0,0,1),G(1.979,6.98,-.445,.0433,1,0,0,4),G(191.953,192.72,.029,3.0861,1,0,0,2),G(-8.466,-13.51,.455,-.1093,1,0,0,1),G(22639.5,22609.07,.079,186.5398,1,0,0,0),G(18.609,3.59,-.094,.0118,1,0,0,-1),G(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),G(3.215,5.44,.192,-.0386,1,0,0,-3),G(-38.428,-38.64,.001,.6008,1,0,0,-4),G(-.393,-1.43,-.092,.0086,1,0,0,-6),G(-.289,-1.59,.123,-.0053,0,1,0,4),G(-24.42,-25.1,.04,-.3,0,1,0,2),G(18.023,17.93,.007,.1494,0,1,0,1),G(-668.146,-126.98,-1.302,-.3997,0,1,0,0),G(.56,.32,-.001,-.0037,0,1,0,-1),G(-165.145,-165.06,.054,1.9178,0,1,0,-2),G(-1.877,-6.46,-.416,.0339,0,1,0,-4),G(.213,1.02,-.074,.0054,2,0,0,4),G(14.387,14.78,-.017,.2833,2,0,0,2),G(-.586,-1.2,.054,-.01,2,0,0,1),G(769.016,767.96,.107,10.1657,2,0,0,0),G(1.75,2.01,-.018,.0155,2,0,0,-1),G(-211.656,-152.53,5.679,-.3039,2,0,0,-2),G(1.225,.91,-.03,-.0088,2,0,0,-3),G(-30.773,-34.07,-.308,.3722,2,0,0,-4),G(-.57,-1.4,-.074,.0109,2,0,0,-6),G(-2.921,-11.75,.787,-.0484,1,1,0,2),G(1.267,1.52,-.022,.0164,1,1,0,1),G(-109.673,-115.18,.461,-.949,1,1,0,0),G(-205.962,-182.36,2.056,1.4437,1,1,0,-2),G(.233,.36,.012,-.0025,1,1,0,-3),G(-4.391,-9.66,-.471,.0673,1,1,0,-4),G(.283,1.53,-.111,.006,1,-1,0,4),G(14.577,31.7,-1.54,.2302,1,-1,0,2),G(147.687,138.76,.679,1.1528,1,-1,0,0),G(-1.089,.55,.021,0,1,-1,0,-1),G(28.475,23.59,-.443,-.2257,1,-1,0,-2),G(-.276,-.38,-.006,-.0036,1,-1,0,-3),G(.636,2.27,.146,-.0102,1,-1,0,-4),G(-.189,-1.68,.131,-.0028,0,2,0,2),G(-7.486,-.66,-.037,-.0086,0,2,0,0),G(-8.096,-16.35,-.74,.0918,0,2,0,-2),G(-5.741,-.04,0,-9e-4,0,0,2,2),G(.255,0,0,0,0,0,2,1),G(-411.608,-.2,0,-.0124,0,0,2,0),G(.584,.84,0,.0071,0,0,2,-1),G(-55.173,-52.14,0,-.1052,0,0,2,-2),G(.254,.25,0,-.0017,0,0,2,-3),G(.025,-1.67,0,.0031,0,0,2,-4),G(1.06,2.96,-.166,.0243,3,0,0,2),G(36.124,50.64,-1.3,.6215,3,0,0,0),G(-13.193,-16.4,.258,-.1187,3,0,0,-2),G(-1.187,-.74,.042,.0074,3,0,0,-4),G(-.293,-.31,-.002,.0046,3,0,0,-6),G(-.29,-1.45,.116,-.0051,2,1,0,2),G(-7.649,-10.56,.259,-.1038,2,1,0,0),G(-8.627,-7.59,.078,-.0192,2,1,0,-2),G(-2.74,-2.54,.022,.0324,2,1,0,-4),G(1.181,3.32,-.212,.0213,2,-1,0,2),G(9.703,11.67,-.151,.1268,2,-1,0,0),G(-.352,-.37,.001,-.0028,2,-1,0,-1),G(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),G(.36,.2,-.012,-.0043,2,-1,0,-4),G(-1.167,-1.25,.008,-.0106,1,2,0,0),G(-7.412,-6.12,.117,.0484,1,2,0,-2),G(-.311,-.65,-.032,.0044,1,2,0,-4),G(.757,1.82,-.105,.0112,1,-2,0,2),G(2.58,2.32,.027,.0196,1,-2,0,0),G(2.533,2.4,-.014,-.0212,1,-2,0,-2),G(-.344,-.57,-.025,.0036,0,3,0,-2),G(-.992,-.02,0,0,1,0,2,2),G(-45.099,-.02,0,-.001,1,0,2,0),G(-.179,-9.52,0,-.0833,1,0,2,-2),G(-.301,-.33,0,.0014,1,0,2,-4),G(-6.382,-3.37,0,-.0481,1,0,-2,2),G(39.528,85.13,0,-.7136,1,0,-2,0),G(9.366,.71,0,-.0112,1,0,-2,-2),G(.202,.02,0,0,1,0,-2,-4),G(.415,.1,0,.0013,0,1,2,0),G(-2.152,-2.26,0,-.0066,0,1,2,-2),G(-1.44,-1.3,0,.0014,0,1,-2,2),G(.384,-.04,0,0,0,1,-2,-2),G(1.938,3.6,-.145,.0401,4,0,0,0),G(-.952,-1.58,.052,-.013,4,0,0,-2),G(-.551,-.94,.032,-.0097,3,1,0,0),G(-.482,-.57,.005,-.0045,3,1,0,-2),G(.681,.96,-.026,.0115,3,-1,0,0),G(-.297,-.27,.002,-9e-4,2,2,0,-2),G(.254,.21,-.003,0,2,-2,0,-2),G(-.25,-.22,.004,.0014,1,3,0,-2),G(-3.996,0,0,4e-4,2,0,2,0),G(.557,-.75,0,-.009,2,0,2,-2),G(-.459,-.38,0,-.0053,2,0,-2,2),G(-1.298,.74,0,4e-4,2,0,-2,0),G(.538,1.14,0,-.0141,2,0,-2,-2),G(.263,.02,0,0,1,1,2,0),G(.426,.07,0,-6e-4,1,1,-2,-2),G(-.304,.03,0,3e-4,1,-1,2,0),G(-.372,-.19,0,-.0027,1,-1,-2,2),G(.418,0,0,0,0,0,4,0),G(-.33,-.04,0,0,3,0,2,0);function Nt(V,$,Q,at,ct){return V*lt($,Q,at,ct).y}_=0,_+=Nt(-526.069,0,0,1,-2),_+=Nt(-3.352,0,0,1,-4),_+=Nt(44.297,1,0,1,-2),_+=Nt(-6,1,0,1,-4),_+=Nt(20.599,-1,0,1,0),_+=Nt(-30.598,-1,0,1,-2),_+=Nt(-24.649,-2,0,1,0),_+=Nt(-2,-2,0,1,-2),_+=Nt(-22.571,0,1,1,-2),_+=Nt(10.985,0,-1,1,-2),p+=.82*B(.7736-62.5512*t)+.31*B(.0466-125.1025*t)+.35*B(.5785-25.1042*t)+.66*B(.4591+1335.8075*t)+.64*B(.313-91.568*t)+1.14*B(.148+1331.2898*t)+.21*B(.5918+1056.5859*t)+.44*B(.5784+1322.8595*t)+.24*B(.2275-5.7374*t)+.28*B(.2965+2.6929*t)+.33*B(.3132+6.3368*t),a=E+P/Xi;let Ct=(1.000002708+139.978*f)*(18518.511+1.189+m)*Math.sin(a)-6.24*Math.sin(3*a)+_;return{geo_eclip_lon:Si*rr((v+p/Xi)/Si),geo_eclip_lat:Math.PI/(180*3600)*Ct,distance_au:Xi*nm/(.999953253*g)}}function Sd(i,t){return[i.rot[0][0]*t[0]+i.rot[1][0]*t[1]+i.rot[2][0]*t[2],i.rot[0][1]*t[0]+i.rot[1][1]*t[1]+i.rot[2][1]*t[2],i.rot[0][2]*t[0]+i.rot[1][2]*t[1]+i.rot[2][2]*t[2]]}function ol(i,t,e){let n=vm(t,e);return Sd(n,i)}function vm(i,t){let e=i.tt/36525,n=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+n,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;n*=ar,s*=ar,r*=ar,a*=ar;let o=Math.sin(n),l=Math.cos(n),c=Math.sin(-s),h=Math.cos(-s),u=Math.sin(-r),d=Math.cos(-r),f=Math.sin(a),p=Math.cos(a),_=p*h-c*f*d,m=p*c*l+f*d*h*l-o*f*u,g=p*c*o+f*d*h*o+l*f*u,v=-f*h-c*p*d,M=-f*c*l+p*d*h*l-o*p*u,y=-f*c*o+p*d*h*o+l*p*u,E=c*u,w=-u*h*l-o*d,x=-u*h*o+d*l;if(t===Pn.Into2000)return new xs([[_,m,g],[v,M,y],[E,w,x]]);if(t===Pn.From2000)return new xs([[_,v,E],[m,M,w],[g,y,x]]);throw"Invalid precess direction"}function ym(i){let t=.779057273264+.00273781191135448*i.ut,e=i.ut%1,n=360*((t+e)%1);return n<0&&(n+=360),n}var tl;function Ch(i){if(!tl||tl.tt!==i.tt){let t=i.tt/36525,e=15*Rh(i).ee,n=ym(i),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+n)%360/15;r<0&&(r+=24),tl={tt:i.tt,st:r}}return tl.st}function bd(i){let t=yn(i);return Ch(t)}function Mm(i,t){let e=i.latitude*Se,n=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,il*n),a=em*r,o=i.height/1e3,l=sl*r+o,c=sl*a+o,h=(15*t+i.longitude)*Se,u=Math.sin(h),d=Math.cos(h);return{pos:[l*s*d/ei,l*s*u/ei,c*n/ei],vel:[-hd*l*s*u*86400/ei,hd*l*s*d*86400/ei,0]}}function ch(i,t,e){let n=Sm(t,e);return Sd(n,i)}function Sm(i,t){let e=Rh(i),n=e.mobl*Se,s=e.tobl*Se,r=e.dpsi*ar,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r),d=h,f=-u*a,p=-u*o,_=u*l,m=h*a*l+o*c,g=h*o*l-a*c,v=u*c,M=h*a*c-o*l,y=h*o*c+a*l;if(t===Pn.From2000)return new xs([[d,_,v],[f,m,M],[p,g,y]]);if(t===Pn.Into2000)return new xs([[d,f,p],[_,m,g],[v,M,y]]);throw"Invalid precess direction"}function wd(i,t,e){return e===Pn.Into2000?ol(ch(i,t,e),t,e):ch(ol(i,t,e),t,e)}function bm(i,t){let e=Ch(i),n=Mm(t,e).pos;return wd(n,i,Pn.Into2000)}var Le=class{constructor(t,e,n,s){this.x=t,this.y=e,this.z=n,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},ni=class{constructor(t,e,n,s,r,a,o){this.x=t,this.y=e,this.z=n,this.vx=s,this.vy=r,this.vz=a,this.t=o}},hh=class{constructor(t,e,n){this.lat=Xe(t),this.lon=Xe(e),this.dist=Xe(n)}},ll=class{constructor(t,e,n,s){this.ra=Xe(t),this.dec=Xe(e),this.dist=Xe(n),this.vec=s}};var xs=class{constructor(t){this.rot=t}};var uh=class{constructor(t,e,n,s){this.azimuth=Xe(t),this.altitude=Xe(e),this.ra=Xe(n),this.dec=Xe(s)}},dh=class{constructor(t,e,n){this.vec=t,this.elat=Xe(e),this.elon=Xe(n)}};function wm(i,t){return new Le(i[0],i[1],i[2],t)}function dd(i,t){let e=wm(i,t),n=e.x*e.x+e.y*e.y,s=Math.sqrt(n+e.z*e.z);if(n===0){if(e.z===0)throw"Indeterminate sky coordinates";return new ll(0,e.z<0?-90:90,s,e)}let r=vd*Math.atan2(e.y,e.x);r<0&&(r+=24);let a=qi*Math.atan2(i[2],Math.sqrt(n));return new ll(r,a,s,e)}function ih(i,t){let e=i*Se,n=Math.cos(e),s=Math.sin(e);return[n*t[0]+s*t[1],n*t[1]-s*t[0],t[2]]}function Ed(i,t,e,n,s){let r=yn(i);Ph(t),Xe(e),Xe(n);let a=Math.sin(t.latitude*Se),o=Math.cos(t.latitude*Se),l=Math.sin(t.longitude*Se),c=Math.cos(t.longitude*Se),h=Math.sin(n*Se),u=Math.cos(n*Se),d=Math.sin(e*ld),f=Math.cos(e*ld),p=[o*c,o*l,a],_=[-a*c,-a*l,o],m=[l,-c,0],g=-15*Ch(r),v=ih(g,p),M=ih(g,_),y=ih(g,m),E=[u*f,u*d,h],w=E[0]*v[0]+E[1]*v[1]+E[2]*v[2],x=E[0]*M[0]+E[1]*M[1]+E[2]*M[2],b=E[0]*y[0]+E[1]*y[1]+E[2]*y[2],R=Math.hypot(x,b),A;R>0?(A=-qi*Math.atan2(b,x),A<0&&(A+=360)):A=0;let D=qi*Math.atan2(R,w),P=e,O=n;if(s){let I=D,W=Vm(s,90-D);if(D-=W,W>0&&D>3e-4){let Y=Math.sin(D*Se),H=Math.cos(D*Se),tt=Math.sin(I*Se),k=Math.cos(I*Se),B=[];for(let z=0;z<3;++z)B.push((E[z]-k*v[z])/tt*Y+v[z]*H);R=Math.hypot(B[0],B[1]),R>0?(P=vd*Math.atan2(B[1],B[0]),P<0&&(P+=24)):P=0,O=qi*Math.atan2(B[2],R)}}return new uh(A,90-D,P,O)}function Ph(i){if(!(i instanceof Ua))throw`Not an instance of the Observer class: ${i}`;if(Xe(i.latitude),Xe(i.longitude),Xe(i.height),i.latitude<-90||i.latitude>90)throw`Latitude ${i.latitude} is out of range. Must be -90..+90.`;return i}var Ua=class{constructor(t,e,n){this.latitude=t,this.longitude=e,this.height=n,Ph(this)}};function Td(i,t,e,n,s){Ph(e),rl(n),rl(s);let r=yn(t),a=bm(r,e),o=bh(i,r,s),l=[o.x-a[0],o.y-a[1],o.z-a[2]];if(!n)return dd(l,r);let c=wd(l,r,Pn.From2000);return dd(c,r)}function Em(i,t,e){let n=i.x,s=i.y*t+i.z*e,r=-i.y*e+i.z*t,a=Math.hypot(n,s),o=0;a>0&&(o=qi*Math.atan2(s,n),o<0&&(o+=360));let l=qi*Math.atan2(r,a),c=new Le(n,s,r,i.t);return new dh(c,l,o)}function fh(i){let t=Rh(i.t),e=[i.x,i.y,i.z],n=ol(e,i.t,Pn.From2000),[s,r,a]=ch(n,i.t,Pn.From2000),o=new Le(s,r,a,i.t),l=t.tobl*Se;return Em(o,Math.cos(l),Math.sin(l))}function cr(i){let t=yn(i),e=_m(t),n=e.distance_au*Math.cos(e.geo_eclip_lat),s=[n*Math.cos(e.geo_eclip_lon),n*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=gm(t,s),a=ol(r,t,Pn.Into2000);return new Le(a[0],a[1],a[2],t)}function Ad(i){let t=yn(i),e=1e-5,n=t.AddDays(-e),s=t.AddDays(+e),r=cr(n),a=cr(s);return new ni((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2,(a.x-r.x)/(2*e),(a.y-r.y)/(2*e),(a.z-r.z)/(2*e),t)}function Tm(i){let t=yn(i),e=Ad(t),n=1+Eh;return new ni(e.x/n,e.y/n,e.z/n,e.vx/n,e.vy/n,e.vz/n,t)}function lr(i,t,e){let n=1,s=0;for(let r of i){let a=0;for(let[l,c,h]of r)a+=l*Math.cos(c+t*h);let o=n*a;e&&(o%=Si),s+=o,n*=t}return s}function sh(i,t){let e=1,n=0,s=0,r=0;for(let a of i){let o=0,l=0;for(let[c,h,u]of a){let d=h+t*u;o+=c*u*Math.sin(d),r>0&&(l+=c*Math.cos(d))}s+=r*n*l-e*o,n=e,e*=t,++r}return s}var La=365250,ph=0,mh=1,gh=2;function xh(i){return new Ei(i[0]+44036e-11*i[1]-190919e-12*i[2],-479966e-12*i[0]+.917482137087*i[1]-.397776982902*i[2],.397776982902*i[1]+.917482137087*i[2])}function Rd(i,t,e){let n=e*Math.cos(t),s=Math.cos(i),r=Math.sin(i);return[n*s,n*r,e*Math.sin(t)]}function Na(i,t){let e=t.tt/La,n=lr(i[ph],e,!0),s=lr(i[mh],e,!1),r=lr(i[gh],e,!1),a=Rd(n,s,r);return xh(a).ToAstroVector(t)}function _h(i,t){let e=t/La,n=lr(i[ph],e,!0),s=lr(i[mh],e,!1),r=lr(i[gh],e,!1),a=sh(i[ph],e),o=sh(i[mh],e),l=sh(i[gh],e),c=Math.cos(n),h=Math.sin(n),u=Math.cos(s),d=Math.sin(s),f=+(l*u*c)-r*d*c*o-r*u*h*a,p=+(l*u*h)-r*d*h*o+r*u*c*a,_=+(l*d)+r*u*o,m=Rd(n,s,r),g=[f/La,p/La,_/La],v=xh(m),M=xh(g);return new hr(t,v,M)}function el(i,t,e,n){let s=n/(n+Th),r=Na(wi[e],t);i.x+=s*r.x,i.y+=s*r.y,i.z+=s*r.z}function Am(i){let t=new Le(0,0,0,i);return el(t,i,Ht.Jupiter,rh),el(t,i,Ht.Saturn,ah),el(t,i,Ht.Uranus,oh),el(t,i,Ht.Neptune,lh),t}var vh=51,Rm=29200,or=146,bi=201,ms=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],Ei=class i{constructor(t,e,n){this.x=t,this.y=e,this.z=n}clone(){return new i(this.x,this.y,this.z)}ToAstroVector(t){return new Le(this.x,this.y,this.z,t)}static zero(){return new i(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new i(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new i(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new i(t*this.x,t*this.y,t*this.z)}div(t){return new i(this.x/t,this.y/t,this.z/t)}mean(t){return new i((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new i(-this.x,-this.y,-this.z)}},hr=class i{constructor(t,e,n){this.tt=t,this.r=e,this.v=n}clone(){return new i(this.tt,this.r,this.v)}sub(t){return new i(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};function Cm(i){let[t,[e,n,s],[r,a,o]]=i;return new hr(t,new Ei(e,n,s),new Ei(r,a,o))}function nl(i,t,e,n){let s=n/(n+Th),r=_h(wi[e],t);return i.r.incr(r.r.mul(s)),i.v.incr(r.v.mul(s)),r}function Da(i,t,e){let n=e.sub(i),s=n.quadrature();return n.mul(t/(s*Math.sqrt(s)))}var ur=class{constructor(t){let e=new hr(t,new Ei(0,0,0),new Ei(0,0,0));this.Jupiter=nl(e,t,Ht.Jupiter,rh),this.Saturn=nl(e,t,Ht.Saturn,ah),this.Uranus=nl(e,t,Ht.Uranus,oh),this.Neptune=nl(e,t,Ht.Neptune,lh),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new hr(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Da(t,Th,this.Sun.r);return e.incr(Da(t,rh,this.Jupiter.r)),e.incr(Da(t,ah,this.Saturn.r)),e.incr(Da(t,oh,this.Uranus.r)),e.incr(Da(t,lh,this.Neptune.r)),e}},cl=class i{constructor(t,e,n,s){this.tt=t,this.r=e,this.v=n,this.a=s}clone(){return new i(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},hl=class{constructor(t,e){this.bary=t,this.grav=e}};function ul(i,t,e,n){return new Ei(t.x+i*(e.x+i*n.x/2),t.y+i*(e.y+i*n.y/2),t.z+i*(e.z+i*n.z/2))}function fd(i,t,e){return new Ei(t.x+i*e.x,t.y+i*e.y,t.z+i*e.z)}function yh(i,t){let e=i-t.tt,n=new ur(i),s=ul(e,t.r,t.v,t.a),r=n.Acceleration(s).mean(t.a),a=ul(e,t.r,t.v,r),o=t.v.add(r.mul(e)),l=n.Acceleration(a),c=new cl(i,a,o,l);return new hl(n,c)}var Pm=[];function Cd(i,t){let e=Math.floor(i);return e<0?0:e>=t?t-1:e}function Mh(i){let t=Cm(i),e=new ur(t.tt),n=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(n),a=new cl(t.tt,n,s,r);return new hl(e,a)}function Im(i,t){let e=ms[0][0];if(t<e||t>ms[vh-1][0])return null;let n=Cd((t-e)/Rm,vh-1);if(!i[n]){let r=i[n]=[];r[0]=Mh(ms[n]).grav,r[bi-1]=Mh(ms[n+1]).grav;let a,o=r[0].tt;for(a=1;a<bi-1;++a)r[a]=yh(o+=or,r[a-1]).grav;o=r[bi-1].tt;var s=[];for(s[bi-1]=r[bi-1],a=bi-2;a>0;--a)s[a]=yh(o-=or,s[a+1]).grav;for(a=bi-2;a>0;--a){let l=a/(bi-1);r[a].r=r[a].r.mul(1-l).add(s[a].r.mul(l)),r[a].v=r[a].v.mul(1-l).add(s[a].v.mul(l)),r[a].a=r[a].a.mul(1-l).add(s[a].a.mul(l))}}return i[n]}function pd(i,t,e){let n=Mh(i),s=Math.ceil((t-n.grav.tt)/e);for(let r=0;r<s;++r)n=yh(r+1===s?t:n.grav.tt+e,n.grav);return n}function Pd(i,t){let e,n,s,r=Im(Pm,i.tt);if(r){let a=Cd((i.tt-r[0].tt)/or,bi-1),o=r[a],l=r[a+1],c=o.a.mean(l.a),h=ul(i.tt-o.tt,o.r,o.v,c),u=fd(i.tt-o.tt,o.v,c),d=ul(i.tt-l.tt,l.r,l.v,c),f=fd(i.tt-l.tt,l.v,c),p=(i.tt-o.tt)/or;e=h.mul(1-p).add(d.mul(p)),n=u.mul(1-p).add(f.mul(p))}else{let a;i.tt<ms[0][0]?a=pd(ms[0],i.tt,-or):a=pd(ms[vh-1],i.tt,+or),e=a.grav.r,n=a.grav.v,s=a.bary}return t&&(s||(s=new ur(i.tt)),e=e.sub(s.Sun.r),n=n.sub(s.Sun.v)),new ni(e.x,e.y,e.z,n.x,n.y,n.z,i)}var w7=new xs([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]);function gs(i,t){var e=yn(t);if(i in wi)return Na(wi[i],e);if(i===Ht.Pluto){let a=Pd(e,!0);return new Le(a.x,a.y,a.z,e)}if(i===Ht.Sun)return new Le(0,0,0,e);if(i===Ht.Moon){var n=Na(wi.Earth,e),s=cr(e);return new Le(n.x+s.x,n.y+s.y,n.z+s.z,e)}if(i===Ht.EMB){let a=Na(wi.Earth,e),o=cr(e),l=1+Eh;return new Le(a.x+o.x/l,a.y+o.y/l,a.z+o.z/l,e)}if(i===Ht.SSB)return Am(e);let r=Ah(i);if(r){let a=new hh(r.dec,15*r.ra,r.dist);return Gm(a,e)}throw`HelioVector: Unknown body "${i}"`}function Dm(i,t){let e=t,n=0;for(let s=0;s<10;++s){let r=i(e),a=r.Length()/_d;if(a>1)throw"Object is too distant for light-travel solver.";let o=t.AddDays(-a);if(n=Math.abs(o.tt-e.tt),n<1e-9)return r;e=o}throw`Light-travel time solver did not converge: dt = ${n}`}var Sh=class{constructor(t,e,n,s){this.observerBody=t,this.targetBody=e,this.aberration=n,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=gs(this.observerBody,t));let e=gs(this.targetBody,t);return new Le(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};function Lm(i,t,e,n){rl(n);let s=yn(i);if(Ah(e)){let o=gs(e,s);if(n){let c=Um(t,s),h=new Le(o.x-c.x,o.y-c.y,o.z-c.z,s),u=_d/h.Length();return new Le(h.x+c.vx/u,h.y+c.vy/u,h.z+c.vz/u,s)}let l=gs(t,s);return new Le(o.x-l.x,o.y-l.y,o.z-l.z,s)}let r;n?r=new Le(0,0,0,s):r=gs(t,s);let a=new Sh(t,e,n,r);return Dm(o=>a.Position(o),s)}function bh(i,t,e){rl(e);let n=yn(t);switch(i){case Ht.Earth:return new Le(0,0,0,n);case Ht.Moon:return cr(n);default:let s=Lm(n,Ht.Earth,i,e);return s.t=n,s}}function Nm(i,t){return new ni(i.r.x,i.r.y,i.r.z,i.v.x,i.v.y,i.v.z,t)}function Um(i,t){let e=yn(t);switch(i){case Ht.Sun:return new ni(0,0,0,0,0,0,e);case Ht.SSB:let n=new ur(e.tt);return new ni(-n.Sun.r.x,-n.Sun.r.y,-n.Sun.r.z,-n.Sun.v.x,-n.Sun.v.y,-n.Sun.v.z,e);case Ht.Mercury:case Ht.Venus:case Ht.Earth:case Ht.Mars:case Ht.Jupiter:case Ht.Saturn:case Ht.Uranus:case Ht.Neptune:let s=_h(wi[i],e.tt);return Nm(s,e);case Ht.Pluto:return Pd(e,!0);case Ht.Moon:case Ht.EMB:let r=_h(wi.Earth,e.tt),a=i==Ht.Moon?Ad(e):Tm(e);return new ni(a.x+r.r.x,a.y+r.r.y,a.z+r.r.z,a.vx+r.v.x,a.vy+r.v.y,a.vz+r.v.z,e);default:if(Ah(i)){let o=gs(i,e);return new ni(o.x,o.y,o.z,0,0,0,e)}throw`HelioState: Unsupported body "${i}"`}}function Om(i){for(;i<0;)i+=360;for(;i>=360;)i-=360;return i}function Fm(i,t,e){if(i===Ht.Earth||t===Ht.Earth)throw"The Earth does not have a longitude as seen from itself.";let n=yn(e),s=bh(i,n,!1),r=fh(s),a=bh(t,n,!1),o=fh(a);return Om(r.elon-o.elon)}function Bm(i,t,e,n){let s,r=0,a=0,o=0;switch(i){case Ht.Mercury:s=-.6,r=4.98,a=-4.88,o=3.02;break;case Ht.Venus:t<163.6?(s=-4.47,r=1.03,a=.57,o=.13):(s=.98,r=-1.02);break;case Ht.Mars:s=-1.52,r=1.6;break;case Ht.Jupiter:s=-9.4,r=.5;break;case Ht.Uranus:s=-7.19,r=.25;break;case Ht.Neptune:s=-6.87;break;case Ht.Pluto:s=-1,r=4;break;default:throw`VisualMagnitude: unsupported body ${i}`}let l=t/100,c=s+l*(r+l*(a+l*o));return c+=5*Math.log10(e*n),c}function zm(i,t,e,n,s){let r=fh(n),a=Se*28.06,o=Se*(169.51+382e-7*s.tt),l=Se*r.elat,c=Se*r.elon,h=Math.asin(Math.sin(l)*Math.cos(a)-Math.cos(l)*Math.sin(a)*Math.sin(c-o)),u=Math.sin(Math.abs(h)),d=-9+.044*i;return d+=u*(-2.6+1.2*u),d+=5*Math.log10(t*e),{mag:d,ring_tilt:qi*h}}function km(i,t,e){let n=i*Se,s=n*n,r=s*s,a=-12.717+1.49*Math.abs(n)+.0431*r,o=385000.6/ei,l=e/o;return a+=5*Math.log10(t*l),a}var wh=class{constructor(t,e,n,s,r,a,o,l){this.time=t,this.mag=e,this.phase_angle=n,this.helio_dist=s,this.geo_dist=r,this.gc=a,this.hc=o,this.ring_tilt=l,this.phase_fraction=(1+Math.cos(Se*n))/2}};function Ih(i,t){if(i===Ht.Earth)throw"The illumination of the Earth is not defined.";let e=yn(t),n=Na(wi.Earth,e),s,r,a,o;i===Ht.Sun?(a=new Le(-n.x,-n.y,-n.z,e),r=new Le(0,0,0,e),s=0):(i===Ht.Moon?(a=cr(e),r=new Le(n.x+a.x,n.y+a.y,n.z+a.z,e)):(r=gs(i,t),a=new Le(r.x-n.x,r.y-n.y,r.z-n.z,e)),s=lm(a,r));let l=a.Length(),c=r.Length(),h;if(i===Ht.Sun)o=Q4+5*Math.log10(l);else if(i===Ht.Moon)o=km(s,c,l);else if(i===Ht.Saturn){let u=zm(s,c,l,a,e);o=u.mag,h=u.ring_tilt}else o=Bm(i,s,c,l);return new wh(e,o,s,c,l,a,r,h)}function Id(i){return Fm(Ht.Moon,Ht.Sun,i)}var md;(function(i){i[i.Pericenter=0]="Pericenter",i[i.Apocenter=1]="Apocenter"})(md||(md={}));function Gm(i,t){t=yn(t);let e=i.lat*Se,n=i.lon*Se,s=i.dist*Math.cos(e);return new Le(s*Math.cos(n),s*Math.sin(n),i.dist*Math.sin(e),t)}function Vm(i,t){let e;if(Xe(t),t<-90||t>90)return 0;if(i==="normal"||i==="jplhor"){let n=t;n<-1&&(n=-1),e=1.02/Math.tan((n+10.3/(n+5.11))*Se)/60,i==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!i)e=0;else throw`Invalid refraction option: ${i}`;return e}var gd;(function(i){i.Penumbral="penumbral",i.Partial="partial",i.Annular="annular",i.Total="total"})(gd||(gd={}));var xd;(function(i){i[i.Invalid=0]="Invalid",i[i.Ascending=1]="Ascending",i[i.Descending=-1]="Descending"})(xd||(xd={}));var Dd=new Ua(Vn.lat,Vn.lon,Vn.elev),Wm=(i,t)=>{let e=i*Hn,n=t*Hn;return[Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e)]};function Dh(i,t){let e=Td(i,t,Dd,!0,!0),n=Ed(t,Dd,e.ra,e.dec,"normal");return{name:i,alt:n.altitude,az:n.azimuth,dir:Wm(n.altitude,n.azimuth)}}function Ld(i){let t=Dh("Sun",i),e=Dh("Moon",i);e.illum=Ih("Moon",i).phase_fraction,e.phase=Id(i);let n=["Mercury","Venus","Mars","Jupiter","Saturn"].map(a=>{let o=Dh(a,i);return o.mag=Ih(a,i).mag,o}),r=((bd(i)+Vn.lon/15)%24+24)%24;return{sun:t,moon:e,planets:n,lst:r}}function Nd(i,t){let e=i*15*Hn,n=Vn.lat*Hn,s=Math.sin(e),r=Math.cos(e),a=Math.sin(n),o=Math.cos(n);return t.set(-s,r,0,o*r,o*s,a,a*r,a*s,-o),t}function Ud(i){return["\u65B0\u6708","\u7709\u6708","\u4E0A\u5F26\u6708","\u76C8\u51F8\u6708","\u6EFF\u6708","\u8667\u51F8\u6708","\u4E0B\u5F26\u6708","\u6B98\u6708"][Math.round((i%360+360)%360/45)%8]}var Od=`
uniform float cloudScale; uniform float cloudSpeed; uniform float cloudCoverage; uniform float cloudDensity; uniform float cloudElevation; uniform float time;
vec2 gradient( vec2 i ) { vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yzx + 33.33 ); return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0; }
float noise( vec2 p ) { vec2 i = floor( p ); vec2 f = fract( p ); vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
  float a = dot( gradient( i ), f ); float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) ); float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) ); float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
  return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; }
float fbm( vec2 p, float drift ) { float r = 0.0; float amp = 1.0; for ( int i = 0; i < 4; i ++ ) { r += amp * noise( p ); amp *= 0.5; p = p * 2.0 + drift; } return r; }
float cloudAlphaAt( vec3 direction ) {
  if ( direction.y <= 0.0 || cloudCoverage <= 0.0 ) return 0.0;
  float elevation = mix( 1.0, 0.1, cloudElevation ); vec2 cloudUV = direction.xz / ( direction.y * elevation ); cloudUV *= cloudScale; cloudUV += time * cloudSpeed;
  float evolve = time * cloudSpeed * 300.0; float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );
  float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5; float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 ); float threshold = 1.0 - cov;
  float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y ); float depth = max( 0.0, cloudNoise - threshold );
  return ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade; }
`;function Oa(i,t,e){if(!i.includes(t))throw new Error("Sky shader patch target not found: "+t.slice(0,60));return i.replace(t,e)}function Xm(i){let t=Jt((i+.4)/2.4,0,1);if(t<.35){let n=t/.35;return[Kt(.62,1,n),Kt(.74,1,n),1]}let e=(t-.35)/.65;return[1,Kt(1,.68,e),Kt(1,.42,e)]}var dl=class{constructor(t,e,n){this.scene=t,this.renderer=e,this.preset=n,this.root=new Ee,this.root.name="sky",t.add(this.root);let s=this.sky=new Ia;s.scale.setScalar(1e3),s.frustumCulled=!1,s.renderOrder=-10;let r=s.material.fragmentShader;r=Oa(r,"uniform float time;",`uniform float time;
 uniform float uNight; uniform vec3 uNightColor; uniform vec3 uMoonDir; uniform float uMoonLight; uniform float uCloudTint;`),r=Oa(r,"vec3 cloudColor = skyAmbient + sunColor * shade;","vec3 cloudColor = ( skyAmbient + sunColor * shade ) * uCloudTint;"),s.material.vertexShader=Oa(s.material.vertexShader,"const float cutoffAngle = 1.6110731556870734;","const float cutoffAngle = 1.66;"),r=Oa(r,"vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );",`vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );
 texColor += uNight * uNightColor * ( 0.30 + 0.70 * pow( 1.0 - max( direction.y, 0.0 ), 4.0 ) );
 texColor += uMoonLight * vec3( 0.55, 0.65, 0.9 ) * ( pow( max( dot( direction, uMoonDir ), 0.0 ), 600.0 ) * 0.05 + pow( max( dot( direction, uMoonDir ), 0.0 ), 24.0 ) * 0.004 );`),r=Oa(r,"cloudColor *= max( dayFactor, 0.03 );","cloudColor = cloudColor * max( dayFactor, 0.03 ) + uNight * shade * ( uNightColor * 2.2 + uMoonLight * vec3( 0.010, 0.012, 0.018 ) );"),s.material.fragmentShader=r,Object.assign(s.material.uniforms,{uNight:{value:0},uNightColor:{value:new zt(.006,.008,.014)},uMoonDir:{value:new F(0,1,0)},uMoonLight:{value:0},uCloudTint:{value:1}});let a=this.U=s.material.uniforms;a.cloudElevation.value=.5,a.cloudScale.value=2e-4,this.root.add(s);let o={cloudScale:a.cloudScale,cloudSpeed:a.cloudSpeed,cloudCoverage:a.cloudCoverage,cloudDensity:a.cloudDensity,cloudElevation:a.cloudElevation,time:a.time},l=Math.min(n.stars,sr.length/4),c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l),d=new Float32Array(l);for(let y=0;y<l;y++){let E=sr[y*4]/100*Hn,w=sr[y*4+1]/100*Hn;c[y*3]=Math.cos(w)*Math.cos(E),c[y*3+1]=Math.cos(w)*Math.sin(E),c[y*3+2]=Math.sin(w),u[y]=sr[y*4+2]/100;let x=Xm(sr[y*4+3]/100);h.set(x,y*3),d[y]=y*.61803398875%1}let f=`
      attribute float aMag; attribute float aSeed; attribute vec3 aColor; uniform mat3 uMat; uniform float uNight; uniform float uTwinkle; uniform float uPx; uniform float uHaze;
      varying vec3 vCol; varying float vA; ${Od}
      void main() { vec3 dir = normalize( uMat * position ); vec4 mv = viewMatrix * vec4( dir, 0.0 ); gl_Position = projectionMatrix * vec4( mv.xyz * 500.0, 1.0 ); gl_Position.z = gl_Position.w * 0.99995;
        float flux = pow( 10.0, -0.4 * aMag ); float ext = smoothstep( -0.01, 0.22 + uHaze * 0.3, dir.y );
        float tw = 1.0 - uTwinkle * ( 1.0 - smoothstep( 0.1, 0.9, dir.y ) * 0.7 ) * ( 0.5 + 0.5 * sin( time * ( 5.0 + aSeed * 9.0 ) + aSeed * 180.0 ) ) * 0.45;
        vA = uNight * ext * ( 1.0 - cloudAlphaAt( dir ) ) * tw * clamp( pow( flux, 0.42 ) * 2.4, 0.0, 2.6 ) * ( 1.0 - uHaze * 0.6 ); vCol = aColor;
        gl_PointSize = uPx * clamp( 1.3 + 3.2 * pow( flux, 0.3 ), 1.2, 6.5 ); }`,p=`varying vec3 vCol; varying float vA; void main() { float d = length( gl_PointCoord - 0.5 ); float a = smoothstep( 0.5, 0.08, d ); gl_FragColor = vec4( vCol * vA * a, 1.0 );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,_=(y,E)=>{let w=new me({uniforms:{...o,uMat:{value:E},uNight:{value:0},uTwinkle:{value:1},uPx:{value:1},uHaze:{value:0}},vertexShader:f,fragmentShader:p,blending:mi,depthWrite:!1,transparent:!0}),x=new Dr(y,w);return x.frustumCulled=!1,x.renderOrder=-9,this.root.add(x),x},m=new _e;m.setAttribute("position",new Te(c,3)),m.setAttribute("aColor",new Te(h,3)),m.setAttribute("aMag",new Te(u,1)),m.setAttribute("aSeed",new Te(d,1)),this.starMat3=new Yt,this.stars=_(m,this.starMat3);let g=new _e;g.setAttribute("position",new Te(new Float32Array(15),3)),g.setAttribute("aColor",new Te(new Float32Array([1,.9,.8,1,1,.92,1,.6,.4,1,.95,.85,1,.92,.75]),3)),g.setAttribute("aMag",new Te(new Float32Array(5),1)),g.setAttribute("aSeed",new Te(new Float32Array(5),1)),this.planets=_(g,new Yt),this.planets.material.uniforms.uTwinkle.value=.15;let v=`varying vec2 vUv; varying float vCloud; uniform vec3 uDirW; ${Od} void main() { vUv = uv * 2.0 - 1.0; vCloud = cloudAlphaAt( normalize( uDirW ) ); vec4 mv = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mv; gl_Position.z = gl_Position.w * 0.9999; }`,M=`varying vec2 vUv; varying float vCloud; uniform vec3 uSunV; uniform float uVis;
      float h( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
      float vn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + vec2( 1, 1 ) ), f.x ), f.y ); }
      void main() { float r2 = dot( vUv, vUv ); if ( r2 > 1.0 ) discard; vec3 n = vec3( vUv, sqrt( 1.0 - r2 ) ); float lit = smoothstep( -0.02, 0.10, dot( n, normalize( uSunV ) ) );
        float maria = vn( vUv * 2.2 + 3.1 ) * 0.6 + vn( vUv * 5.0 ) * 0.4; float alb = mix( 0.42, 0.95, smoothstep( 0.35, 0.7, maria ) ); float limb = mix( 0.75, 1.0, sqrt( 1.0 - r2 ) );
        vec3 c = vec3( 1.0, 0.97, 0.9 ) * alb * limb * ( lit * 2.6 + 0.012 ); float edge = smoothstep( 1.0, 0.94, r2 ); gl_FragColor = vec4( c * uVis * ( 1.0 - vCloud * 0.92 ), edge );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`;if(this.moon=new ve(new pi(1,1),new me({uniforms:{...o,uDirW:{value:new F(0,1,0)},uSunV:{value:new F(0,0,1)},uVis:{value:1}},vertexShader:v,fragmentShader:M,transparent:!0,depthWrite:!1})),this.moon.frustumCulled=!1,this.moon.renderOrder=-8,this.root.add(this.moon),this.sun=new Zr(16777215,3),this.sun.name="sun-moon-light",t.add(this.sun),t.add(this.sun.target),n.shadows){let y=this.sun.shadow;this.sun.castShadow=!0,y.mapSize.setScalar(n.shadowSize);let E=n.shadowRange;Object.assign(y.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:420}),y.camera.updateProjectionMatrix(),y.bias=-5e-4,y.normalBias=.05}this.hemi=new Xr(12572927,5722175,1),t.add(this.hemi),t.fog=new Cr(13161696,2e-4),this.pmrem=new js(e),this.envScene=new ns,this.envSky=new ve(s.geometry,s.material),this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),this.envRT=null,this.envTimer=0,this.envSunY=99,this.astro=null,this.astroTimer=0,this.exposure=.5,this.env={night:0,day:1,wet:0,sunAlt:45,moonAlt:0,lightDir:new F(.3,1,.2).normalize(),sunDir:new F(0,1,0),moonDir:new F(0,1,0),moonIllum:.5,moonPhase:0},this._v=new F,this._c1=new zt,this._c2=new zt}update(t,e,n,s,r,a){if(this.astroTimer-=s,!this.astro||this.astroTimer<=0||a){this.astro=Ld(t),this.astroTimer=4,Nd(this.astro.lst,this.starMat3);let z=this.planets.geometry.attributes.position,K=this.planets.geometry.attributes.aMag;this.astro.planets.forEach((ht,X)=>{z.setXYZ(X,ht.dir[0],ht.dir[1],ht.dir[2]),K.setX(X,Math.max(ht.mag,-4.6))}),z.needsUpdate=K.needsUpdate=!0}let o=this.astro,l=this.U,c=this.env,h=o.sun.alt,u=o.moon.alt;c.sunDir.fromArray(o.sun.dir),c.moonDir.fromArray(o.moon.dir),c.sunAlt=h,c.moonAlt=u,c.moonIllum=o.moon.illum,c.moonPhase=o.moon.phase;let d=Ue(-6,6,h),f=1-Ue(-13,-3,h);c.day=d,c.night=f;let p=Jt(e.cloud,0,1),_=Ue(.35,.95,p)*(.55+.45*Jt(e.rainRate/2,0,1)),m=Jt((e.pm25-12)/80,0,1);c.wet=e.wet,c.cover=p,c.haze=m,this.root.position.copy(n.position),l.sunPosition.value.copy(c.sunDir),l.turbidity.value=Kt(2.2,9,m)+p*2,l.rayleigh.value=Kt(1.1,2.6,Ue(14,-2,h)),l.mieCoefficient.value=Kt(.004,.012,m),l.mieDirectionalG.value=.8,l.cloudCoverage.value=p<.03?0:Kt(.12,1.4,Math.pow(p,.8)),l.cloudDensity.value=Kt(.35,1,p),l.uCloudTint.value=Kt(1,.42,Jt(e.rainRate/6,0,1)*p)*Kt(1,.8,Ue(.7,1,p)),l.cloudSpeed.value=12e-6+e.wind*4e-6,l.time.value+=s,l.uNight.value=f,l.uNightColor.value.setRGB(.01+m*.012+p*.008,.013+m*.01+p*.008,.024+p*.006);let g=Ue(-2,6,u),v=o.moon.illum*g;l.uMoonDir.value.copy(c.moonDir),l.uMoonLight.value=v*(f*.9+.1);let M=this.renderer.getPixelRatio()*(this.renderer.domElement.height/900);for(let z of[this.stars,this.planets]){let K=z.material.uniforms;K.uNight.value=Math.pow(f,1.5)*(1-v*.35),K.uPx.value=Jt(M,.8,3),K.uHaze.value=m}this.moon.position.copy(c.moonDir).multiplyScalar(480),this.moon.quaternion.copy(n.quaternion),this.moon.scale.setScalar(480*Math.tan(.52*Hn)*1.5),this.moon.visible=u>-1.5,this.moon.material.uniforms.uDirW.value.copy(c.moonDir),this.moon.material.uniforms.uSunV.value.copy(c.sunDir).transformDirection(n.matrixWorldInverse),this.moon.material.uniforms.uVis.value=Kt(.35,1,f)*Ue(-1.5,3,u);let y=Math.max(h,.5),E=1/(Math.sin(y*Hn)+.15*Math.pow(y+3.885,-1.253)),w=Math.exp(-E*(.06+.05*m)),x=Math.exp(-E*(.1+.05*m)),b=Math.exp(-E*(.21+.06*m)),R=8.5*Ue(-1.2,4,h)*(1-.92*_)*(w+x+b)/2.3,A=.55*v*f*(1-.85*_),D=R>=A,P=this.sun;if(D){let z=Math.max(w,x,b)||1;P.color.setRGB(w/z,x/z,b/z),P.intensity=R,c.lightDir.copy(c.sunDir)}else P.color.setRGB(.62,.72,1),P.intensity=A,c.lightDir.copy(c.moonDir);c.lightDir.y<.06&&(c.lightDir.y=.06,c.lightDir.normalize());let I=2*(this.preset.shadowRange||80)/(this.preset.shadowSize||1024),W=Math.round(r.x/I)*I,Y=Math.round(r.z/I)*I;P.target.position.set(W,0,Y),P.position.set(W,0,Y).addScaledVector(c.lightDir,200),P.target.updateMatrixWorld(),P.castShadow=!!this.preset.shadows&&P.intensity>.012;let H=Ue(10,0,h)*d;this._c1.setRGB(Kt(.55,.95,H),Kt(.7,.66,H),Kt(1,.62,H)),this._c2.setRGB(.1,.13,.22),this.hemi.color.copy(this._c2).lerp(this._c1,d),this.hemi.groundColor.setRGB(Kt(.05,.36,d),Kt(.05,.33,d),Kt(.06,.28,d)),this.hemi.intensity=Kt(.55+v*.25+m*.1,.4,d)*(1+_*1.2*d);let tt=Math.max(90,Math.min(e.visibility,16e3/(1+e.rainRate*1.2))*(1-m*.35));this.scene.fog.density=Pe(this.scene.fog.density,2/tt,1.5,s),this._c1.setRGB(Kt(.7,.93,H),Kt(.79,.62,H),Kt(.9,.48,H)).multiplyScalar(Kt(1,.72,_)),this._c2.setRGB(.01+m*.012,.012+m*.01,.02),this.scene.fog.color.copy(this._c2).lerp(this._c1,d);let k=Math.max(.004,1-Math.exp(-(1.66-(90-h)*Hn)/1.5)),B=Math.min(2,(.3+_*.1)*Math.pow(.45/k,.62));if(this.exposure=Pe(this.exposure,Kt(B,1.6,f),a?1e3:1.2,s),this.renderer.toneMappingExposure=this.exposure,this.envTimer-=s,this.preset.env&&(this.envTimer<=0||Math.abs(c.sunDir.y-this.envSunY)>.03||a)){this.envTimer=this.preset.envEvery,this.envSunY=c.sunDir.y,l.showSunDisc.value=0,this.envSky.position.set(0,0,0);let z=this.pmrem.fromScene(this.envScene,0,.1,5e3);l.showSunDisc.value=1,this.scene.environment=z.texture,this.envRT&&this.envRT.dispose(),this.envRT=z}return this.scene.environmentIntensity=Kt(1.6,.5,d),c}};var qm=`https://api.open-meteo.com/v1/forecast?latitude=${Vn.lat}&longitude=${Vn.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,surface_pressure&wind_speed_unit=ms&timezone=Asia%2FTaipei`,Ym=`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${Vn.lat}&longitude=${Vn.lon}&current=pm2_5,pm10,us_aqi&timezone=Asia%2FTaipei`,Lh={clear:{cloud:.05,rainRate:0,visibility:2e4,wind:1.5,code:0},cloudy:{cloud:.7,rainRate:0,visibility:12e3,wind:3,code:3},overcast:{cloud:1,rainRate:0,visibility:8e3,wind:3,code:3},rain:{cloud:1,rainRate:4,visibility:5e3,wind:5,code:63},storm:{cloud:1,rainRate:14,visibility:2500,wind:11,code:95},fog:{cloud:.6,rainRate:0,visibility:220,wind:.5,code:45}},pl=i=>i===0?"\u6674":i<=2?"\u6674\u6642\u591A\u96F2":i===3?"\u9670":i<=48?"\u9727":i<=57?"\u6BDB\u6BDB\u96E8":i<=67?"\u96E8":i<=77?"\u96EA":i<=82?"\u9663\u96E8":i<=86?"\u9663\u96EA":"\u96F7\u96E8";async function Fd(i,t=7e3){let e=new AbortController,n=setTimeout(()=>e.abort(),t);try{let s=await fetch(i,{signal:e.signal});if(!s.ok)throw new Error("HTTP "+s.status);return await s.json()}finally{clearTimeout(n)}}var fl=class{constructor(){this.state={cloud:.2,rainRate:0,visibility:14e3,wind:2,windDir:30,gust:3,temp:22,feels:22,rh:70,code:1,pm25:15,aqi:50,wet:0,live:!1,time:null},this.override=null,this.timer=0,this.lastError=null}setOverride(t){this.override=Lh[t]?t:null,this.override?(Object.assign(this.state,Lh[this.override]),Lh[this.override].rainRate>0&&(this.state.wet=1)):this.timer=0}async refresh(){try{let e=(await Fd(qm)).current;this.override||Object.assign(this.state,{cloud:e.cloud_cover/100,rainRate:(e.precipitation||0)*(3600/(e.interval||900)),visibility:e.visibility??14e3,wind:e.wind_speed_10m,windDir:e.wind_direction_10m,gust:e.wind_gusts_10m,code:e.weather_code}),Object.assign(this.state,{temp:e.temperature_2m,feels:e.apparent_temperature,rh:e.relative_humidity_2m,live:!0,time:e.time}),this.state.rainRate>.2&&!this._seen&&(this.state.wet=1),this._seen=!0,this.lastError=null}catch(t){this.lastError=String(t&&t.message||t)}try{let t=await Fd(Ym);Object.assign(this.state,{pm25:t.current.pm2_5??15,aqi:t.current.us_aqi??50})}catch{}}update(t,e){this.timer-=t,this.timer<=0&&(this.timer=600,this.refresh());let n=this.state,s=n.rainRate>.1?1:0;return n.wet=Pe(n.wet,s,s?.02+n.rainRate*.01:(e?.004:.0015)*(1+n.wind*.2),t),n.wet=Jt(n.wet,0,1),n}};var ml=class{constructor(t,e){this.count=e;let n=new Float32Array(e*6),s=new Float32Array(e*2);for(let a=0;a<e;a++){let o=Math.random()*44,l=Math.random()*26,c=Math.random()*44;n.set([o,l,c,o,l,c],a*6),s[a*2]=0,s[a*2+1]=1}let r=new _e;r.setAttribute("position",new Te(n,3)),r.setAttribute("aEnd",new Te(s,1)),this.mat=new me({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new F},uVel:{value:new F(0,-9,0)},uAlpha:{value:.3}},vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
        void main() { vec3 box = vec3( 44.0, 26.0, 44.0 ); vec3 p = position + uVel * uTime; p = mod( p - uCam, box ) - box * 0.5 + uCam; p += normalize( uVel ) * aEnd * 0.55; vA = 1.0 - aEnd * 0.6; vec4 mv = viewMatrix * vec4( p, 1.0 ); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform float uAlpha; varying float vA; void main() { gl_FragColor = vec4( vec3( 0.78, 0.82, 0.88 ), uAlpha * vA ); }"}),this.lines=new is(r,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.renderOrder=5,t.add(this.lines)}update(t,e,n,s){let r=Math.min(1,n.rainRate/8);if(this.lines.visible=r>.01,!this.lines.visible)return;this.mat.uniforms.uTime.value+=t,this.mat.uniforms.uCam.value.copy(e.position);let a=(270-n.windDir)*Math.PI/180;this.mat.uniforms.uVel.value.set(Math.cos(a)*n.wind*.6,-9.5,-Math.sin(a)*n.wind*.6),this.mat.uniforms.uAlpha.value=(.18+.22*r)*(1-s*.45),this.lines.geometry.setDrawRange(0,Math.max(2,Math.floor(this.count*(.25+.75*r))*2))}};var $m=`
class SingleEngine extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [
    { name: 'rpm', defaultValue: 0, minValue: 0, maxValue: 12000, automationRate: 'k-rate' },
    { name: 'load', defaultValue: 0, minValue: -1, maxValue: 1, automationRate: 'k-rate' },
    { name: 'on', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' } ]; }
  constructor() { super(); this.ph = 0; this.rpm = 0; this.load = 0; this.onS = 0; this.amp = 1; this.pop = 0; this.w = 0.2;
    this.dl = new Float32Array(4096); this.di = 0; this.lpf = 0; this.m1 = 0; this.m2 = 0; this.i1 = 0; this.i2 = 0; this.hp = 0; this.hpx = 0; this.b1 = 0; this.b2 = 0; this.tk = 0;
    this.D = Math.round(sampleRate * 2 * 0.95 / 343); }
  process(inputs, outputs, p) {
    const out = outputs[0], L = out[0], R = out[1], n = L.length; const rpmT = p.rpm[0], loadT = p.load[0], onT = p.on[0];
    for (let i = 0; i < n; i++) {
      this.rpm += (rpmT - this.rpm) * 0.002; this.load += (loadT - this.load) * 0.004; this.onS += (onT - this.onS) * 0.0008;
      const rpm = this.rpm, load = Math.max(0, this.load), over = Math.max(0, -this.load);
      this.ph += rpm / 120 / sampleRate;
      if (this.ph >= 1) { this.ph -= 1; const rough = rpm < 2200 ? 0.22 : 0.08; this.amp = 1 + (Math.random() - 0.5) * (rough + 0.12 * (1 - load)); this.w = 0.17 + 0.09 * load + (Math.random() - 0.5) * 0.02;
        this.pop = (over > 0.15 && rpm > 3800 && Math.random() < 0.16) ? 0.5 + Math.random() * 0.7 : 0; }
      const c = this.ph, noise = Math.random() * 2 - 1; let src = 0;
      if (c < this.w) { const t = c / this.w; const ex = Math.sin(Math.PI * Math.pow(t, 0.5)) * (1 - t) * 2.4; src = ex * (0.26 + 0.74 * load) * this.amp * (1 + noise * (0.1 + 0.3 * load)); }
      if (this.pop > 0 && c < 0.1) src += noise * this.pop * (1 - c / 0.1) * 0.9;
      const dly = this.dl[(this.di - this.D + 4096) & 4095]; this.lpf += (dly - this.lpf) * 0.42; const x = src - 0.6 * this.lpf; this.dl[this.di] = x; this.di = (this.di + 1) & 4095;
      const fc = 240 + 1700 * load + rpm * 0.17; const a = 1 - Math.exp(-6.2832 * fc / sampleRate); this.m1 += (x - this.m1) * a; this.m2 += (this.m1 - this.m2) * a; let y = this.m2 * 1.15;
      // body thump (resonant low band ~105 Hz)
      const bw = 6.2832 * 105 / sampleRate; this.b1 += bw * (x * 0.5 - this.b2 - 0.5 * this.b1); this.b2 += bw * this.b1; y += this.b2 * 0.7;
      // intake noise (second half of the cycle), band-limited
      if (c > 0.5 && c < 0.76) { const t = (c - 0.5) / 0.26; const g = Math.sin(Math.PI * t) * load; this.i1 += (noise * g - this.i1) * 0.22; } else this.i1 *= 0.9; this.i2 += (this.i1 - this.i2) * 0.5; y += (this.i1 - this.i2) * 0.55;
      // valve-train tick, twice per cycle, clearer at idle
      const tick = (c < 0.012 || (c > 0.5 && c < 0.512)) ? noise * 0.07 * (1.15 - load) : 0; this.tk += (tick - this.tk) * 0.6; y += tick - this.tk;
      const o = y - this.hpx + 0.995 * this.hp; this.hpx = y; this.hp = o; const s = Math.tanh(o * 1.5) * 0.55 * this.onS * Math.min(1, rpm / 700);
      L[i] = s; if (R) R[i] = s;
    }
    return true;
  }
}
registerProcessor('single-engine', SingleEngine);
`;function Bd(i,t,e){let n=i.sampleRate*t|0,s=i.createBuffer(1,n,i.sampleRate),r=s.getChannelData(0),a=0;for(let o=0;o<n;o++){let l=Math.random()*2-1;e?(a=(a+.02*l)/1.02,r[o]=a*3.5):r[o]=l}return s}var gl=class{constructor(t){this.settings=t,this.ctx=null,this.ready=!1,this.engine=null,this.fallback=null,this.birdT=2,this.hornOn=!1}async unlock(){if(this.ctx){if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=(f,p)=>{let _=e.createGain();return _.gain.value=f,_.connect(p),_};this.master=n(1,e.destination);let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=4,s.connect(this.master),this.busEngine=n(.9,s),this.busAmb=n(.8,s),this.busUI=n(.6,s);let r=e.createBiquadFilter();r.type="lowshelf",r.frequency.value=140,r.gain.value=5,r.connect(this.busEngine);let a=e.createDelay(.3);a.delayTime.value=.085;let o=e.createGain();o.gain.value=.14,r.connect(a),a.connect(o),o.connect(this.busEngine);try{let f=URL.createObjectURL(new Blob([$m],{type:"application/javascript"}));await e.audioWorklet.addModule(f),URL.revokeObjectURL(f),this.engine=new AudioWorkletNode(e,"single-engine",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]}),this.engine.connect(r)}catch{let p=e.createOscillator();p.type="sawtooth";let _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=400;let m=e.createGain();m.gain.value=0,p.connect(_),_.connect(m),m.connect(r),p.start(),this.fallback={o:p,f:_,g:m}}let l=Bd(e,3,!1),c=Bd(e,4,!0),h=f=>{let p=e.createBufferSource();return p.buffer=f,p.loop=!0,p.start(),p},u=(f,p,_,m)=>{let g=h(f),v=e.createBiquadFilter();v.type=p,v.frequency.value=_,v.Q.value=m;let M=e.createGain();return M.gain.value=0,g.connect(v),v.connect(M),M.connect(this.busAmb),{f:v,g:M}};this.wind=u(l,"bandpass",500,.5),this.rain=u(l,"highpass",1700,.3),this.rainLow=u(c,"lowpass",900,.3),this.hum=u(c,"lowpass",170,.4),this.tyre=u(l,"bandpass",900,.8),this.crickets=[4250,4720].map((f,p)=>{let _=e.createOscillator();_.frequency.value=f;let m=e.createGain();m.gain.value=0;let g=e.createOscillator();g.type="square",g.frequency.value=26+p*5;let v=e.createGain();v.gain.value=.5;let M=e.createOscillator();M.type="square",M.frequency.value=1.3+p*.37;let y=e.createGain();y.gain.value=.5;let E=e.createGain();E.gain.value=0;let w=e.createGain();w.gain.value=0;let x=e.createStereoPanner?e.createStereoPanner():null;return g.connect(v),v.connect(m.gain),M.connect(y),y.connect(E.gain),_.connect(m),m.connect(E),E.connect(w),x?(x.pan.value=p?.6:-.5,w.connect(x),x.connect(this.busAmb)):w.connect(this.busAmb),_.start(),g.start(),M.start(),{out:w,lfo:g}}),this.horn=e.createGain(),this.horn.gain.value=0;let d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=900,d.Q.value=.7,this.horn.connect(d),d.connect(this.busEngine),[410,505].forEach(f=>{let p=e.createOscillator();p.type="square",p.frequency.value=f,p.connect(this.horn),p.start()}),this.ready=!0,this.applyVolumes()}applyVolumes(){if(!this.ready)return;let t=this.settings,e=this.ctx.currentTime;this.master.gain.setTargetAtTime(t.volMaster,e,.05),this.busEngine.gain.setTargetAtTime(t.volEngine*.95,e,.05),this.busAmb.gain.setTargetAtTime(t.volAmbient*(t.sensory?.5:.85),e,.05)}updateEngine(t,e,n,s,r){if(!this.ready)return;let a=this.ctx.currentTime;if(this.engine){let o=this.engine.parameters;o.get("rpm").setTargetAtTime(e,a,.02),o.get("load").setTargetAtTime(n,a,.03),o.get("on").setTargetAtTime(t?1:0,a,.05)}else this.fallback&&(this.fallback.o.frequency.setTargetAtTime(Math.max(8,e/120)*2,a,.03),this.fallback.f.frequency.setTargetAtTime(300+1500*Math.max(0,n)+e*.15,a,.05),this.fallback.g.gain.setTargetAtTime(t?.12+.3*Math.max(0,n):0,a,.05));this.airspeed=s,this.tyre.g.gain.setTargetAtTime(Jt(r,0,1)*.25+Jt(s/30,0,1)*.03,a,.08),this.tyre.f.frequency.setTargetAtTime(700+s*30,a,.1)}setHorn(t){!this.ready||t===this.hornOn||(this.hornOn=t,this.horn.gain.setTargetAtTime(t?this.settings.sensory?.05:.12:0,this.ctx.currentTime,.012))}updateAmbient(t,e,n,s){if(!this.ready)return;let r=this.ctx.currentTime,a=this.airspeed||0,o=Jt(n.wind/14,0,1)*.18+Jt(a/28,0,1)**2*.5;this.wind.g.gain.setTargetAtTime(o,r,.3),this.wind.f.frequency.setTargetAtTime(380+n.wind*28+a*26,r,.3);let l=Jt(n.rainRate/10,0,1);this.rain.g.gain.setTargetAtTime(l?.05+l*.3:0,r,.6),this.rainLow.g.gain.setTargetAtTime(l?.08+l*.4:0,r,.6);let c=Math.max(Ue(6,8,s)*(1-Ue(9,10.5,s)),Ue(16.5,18,s)*(1-Ue(19,20.5,s)));this.hum.g.gain.setTargetAtTime(Kt(.05,.22,e.day)*(.6+.4*c),r,1.5);let h=e.night*Ue(13,20,n.temp)*(1-l)*(1-Jt(a/14,0,1)*.7);if(this.crickets.forEach((u,d)=>{u.out.gain.setTargetAtTime(h*.016,r,1.2),u.lfo.frequency.setTargetAtTime(Jt(14+(n.temp-12)*1.5,10,46)+d*5,r,2)}),this.birdT-=t,this.birdT<=0){this.birdT=1.2+Math.random()*(e.day>.5?4.5:30);let u=e.day*(1-l)*(s<9?1:.55)*(1-Jt(a/12,0,1));u>.05&&this.chirp(u)}}chirp(t){let e=this.ctx,n=e.currentTime+.02,s=1+(Math.random()*3|0),r=2600+Math.random()*1800,a=e.createStereoPanner?e.createStereoPanner():null;a&&(a.pan.value=Math.random()*1.6-.8,a.connect(this.busAmb));for(let o=0;o<s;o++){let l=e.createOscillator(),c=e.createGain(),h=n+o*(.09+Math.random()*.05);l.frequency.setValueAtTime(r,h),l.frequency.exponentialRampToValueAtTime(r*(1.25+Math.random()*.4),h+.035),l.frequency.exponentialRampToValueAtTime(r*.9,h+.08),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(.03*t,h+.012),c.gain.exponentialRampToValueAtTime(5e-4,h+.085),l.connect(c),c.connect(a||this.busAmb),l.start(h),l.stop(h+.1)}}ui(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createGain(),a={ok:[660,990],soft:[440,520],done:[523,784]}[t]||[600,700];s.type="sine",s.frequency.setValueAtTime(a[0],n),s.frequency.setValueAtTime(a[1],n+.09),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.12,n+.01),r.gain.exponentialRampToValueAtTime(.001,n+.28),s.connect(r),r.connect(this.busUI),s.start(n),s.stop(n+.3)}speak(t,e){if(!(!this.settings.voice||!("speechSynthesis"in window)))try{let n=new SpeechSynthesisUtterance(t);n.lang="zh-TW";let s=speechSynthesis.getVoices().find(r=>/zh[-_]TW/i.test(r.lang));s&&(n.voice=s),n.pitch=e.pitch,n.rate=e.rate,n.volume=this.settings.volVoice,speechSynthesis.speak(n)}catch{}}};var kt=i=>document.getElementById(i),xl=class{constructor(t,e,n){this.input=t,this.s=e,this.hooks=n,this.mapCtx=kt("map").getContext("2d"),this.subT=0,this.toastT=0,this.menuOpen=!1,this.riding=null,kt("ver").textContent=`v${Ea}\uFF08${Xu}\uFF09`,kt("menuBtn").addEventListener("click",()=>this.openMenu()),kt("resume").addEventListener("click",()=>this.closeMenu()),kt("reset").addEventListener("click",()=>{n.reset(),this.closeMenu()});let s=(a,o)=>{let l=kt(a);l.value=e[o],l.addEventListener("input",()=>{e[o]=parseFloat(l.value),n.settingsChanged()})},r=(a,o)=>{let l=kt(a);l.checked=!!e[o],l.addEventListener("change",()=>{e[o]=l.checked,n.settingsChanged()})};s("vMaster","volMaster"),s("vEngine","volEngine"),s("vAmbient","volAmbient"),r("oVoice","voice"),r("oSensory","sensory"),r("oAuto","autoShift"),kt("oTier").value=e.tier,kt("oTier").addEventListener("change",()=>{e.tier=kt("oTier").value,n.settingsChanged()}),kt("mq").addEventListener("change",()=>n.quality(kt("mq").value)),kt("qsel").addEventListener("change",()=>n.quality(kt("qsel").value)),this._touch()}_touch(){let t=this.input.touch,e=kt("stick"),n=kt("knob"),s=null,r=l=>{let c=e.getBoundingClientRect(),h=l.clientX-(c.left+c.width/2),u=l.clientY-(c.top+c.height/2),d=Math.hypot(h,u),f=c.width*.36;d>f&&(h*=f/d,u*=f/d),n.style.transform=`translate(${h}px,${u}px)`,t.mx=h/f,t.my=-u/f};e.addEventListener("pointerdown",l=>{s=l.pointerId,e.setPointerCapture(s),r(l),this.input.usingTouch=!0}),e.addEventListener("pointermove",l=>{l.pointerId===s&&r(l)});let a=l=>{l.pointerId===s&&(s=null,n.style.transform="",t.mx=0,t.my=0)};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a);let o=(l,c,h)=>{l.addEventListener("pointerdown",d=>{l.setPointerCapture(d.pointerId),l.classList.add("act"),c(),d.preventDefault()});let u=()=>{l.classList.remove("act"),h()};l.addEventListener("pointerup",u),l.addEventListener("pointercancel",u)};o(kt("tGas"),()=>t.throttle=1,()=>t.throttle=0),o(kt("tBrk"),()=>t.brake=1,()=>t.brake=0),o(kt("tHorn"),()=>t.horn=!0,()=>t.horn=!1),o(kt("tUse"),()=>this.input.press("interact"),()=>{}),o(kt("tSw"),()=>this.input.press("switch"),()=>{}),o(kt("tCall"),()=>this.input.press("call"),()=>{})}setLoading(t,e){kt("loadbar").style.width=Math.round(t*100)+"%",e&&(kt("load").firstElementChild.textContent=e)}hideLoading(){kt("load").style.display="none"}showTitle(t,e,n){kt("title").classList.add("on"),kt("qsel").value=e,kt("mq").value=e;let s={desktop:"\u684C\u6A5F",tablet:"\u5E73\u677F",phone:"\u624B\u6A5F"}[t.form];kt("devline").textContent=`${s}\uFF5C${t.gpu.replace(/ANGLE \(|\)$/g,"").slice(0,46)}\uFF5C\u5EFA\u8B70\u300C${{low:"\u7701\u96FB",medium:"\u6A19\u6E96",high:"\u9AD8",ultra:"\u6975\u81F4"}[t.recommended]}\u300D`,kt("start").addEventListener("click",()=>{kt("title").classList.remove("on"),n()},{once:!0})}setNow(t){kt("nowline").textContent=t}showHud(t){kt("hud").classList.add("on"),t&&kt("touch").classList.add("on")}openMenu(){this.menuOpen||(this.menuOpen=!0,kt("menu").classList.add("on"),kt("diag").textContent=this.hooks.diag(),this.hooks.pause(!0))}closeMenu(){this.menuOpen=!1,kt("menu").classList.remove("on"),this.hooks.pause(!1)}subtitle(t,e,n=4){let s=kt("sub");s.innerHTML="";let r=document.createElement("b");r.textContent=t,s.append(r,document.createTextNode(e)),s.style.opacity=1,this.subT=n}toast(t,e=3.5){let n=kt("toast");n.textContent=t,n.style.opacity=1,this.toastT=e}update(t,e){this.subT>0&&(this.subT-=t)<=0&&(kt("sub").style.opacity=0),this.toastT>0&&(this.toastT-=t)<=0&&(kt("toast").style.opacity=0),kt("clock").textContent=e.clock,kt("wx").textContent=e.wxLine,kt("astro").textContent=e.astroLine;let n=kt("live");n.textContent=e.live?"\u5373\u6642":"\u96E2\u7DDA",n.classList.toggle("off",!e.live),kt("bondText").textContent=e.bondText,kt("bondBar").style.width=Math.round(e.bondFrac*100)+"%";let s=kt("obj");e.objective?(s.style.display="block",s.textContent=e.objective):s.style.display="none";let r=kt("prompt");e.prompt?(r.style.display="block",r.textContent=e.prompt):r.style.display="none",kt("dash").classList.toggle("on",e.riding),e.riding&&(kt("spd").textContent=Math.round(e.speed),kt("gear").textContent=e.gear,kt("rpmBar").style.width=Jt(e.rpm/e.redline,0,1)*100+"%",kt("rpmText").textContent=Math.round(e.rpm/50)*50+" rpm"+(e.auto?"\u30FB\u81EA\u6392\u8F14\u52A9":"\u30FB\u624B\u52D5")),e.riding!==this.riding&&(this.riding=e.riding,kt("tUse").textContent=e.riding?"\u4E0B\u8ECA":"\u4E0A\u8ECA",kt("tGas").style.display=kt("tBrk").style.display=kt("tHorn").style.display=e.riding?"":"none")}drawMap(t,e,n,s,r,a){let o=this.mapCtx,l=264,c=l/2,h=l/2,u=.92;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,l,l),o.save(),o.beginPath(),o.arc(c,h,c,0,7),o.clip(),o.fillStyle="rgba(18,24,30,0.92)",o.fillRect(0,0,l,l);let d=Math.cos(n),f=Math.sin(n),p=-d*u,_=f*u,m=-f*u,g=-d*u;o.setTransform(p,m,_,g,c-(p*t+_*e),h-(m*t+g*e));let v=E=>{o.beginPath(),o.moveTo(E[0].x,E[0].z);for(let w=1;w<E.length;w++)o.lineTo(E[w].x,E[w].z)},M=E=>{for(let w of E)if(Math.abs(w.x-t)<190&&Math.abs(w.z-e)<190)return!0;return!1};o.lineCap="round",o.lineJoin="round";for(let E of ir)M(E.pts)&&(v(E.pts),E.kind.startsWith("water")?(o.strokeStyle="#2f6f8f",o.lineWidth=E.kind==="water:canal"?9:3,o.setLineDash([])):(o.strokeStyle="#8c8f94",o.lineWidth=2.2,o.setLineDash([6,5])),o.stroke());if(o.setLineDash([]),a){o.fillStyle="rgba(150,158,168,0.35)";for(let E of a.near(t,e,150))E.pts.length<4&&E.maxX-E.minX<1.2||(v(E.pts),o.closePath(),o.fill())}for(let E of fs)M(E.pts)&&(v(E.pts),o.strokeStyle=E.name==="\u5927\u767C\u8DEF"||E.name==="\u5927\u767C\u6A4B"?"#f1f3f5":E.cls==="tertiary"?"#d5c79a":"#9aa3ad",o.lineWidth=Math.max(2.4,E.width*.8),o.stroke());if(Qc&&(v(Qc.pts),o.closePath(),o.strokeStyle="rgba(255,179,71,0.55)",o.lineWidth=1.6,o.setLineDash([5,5]),o.stroke(),o.setLineDash([])),r&&(o.fillStyle="#ffb347",o.beginPath(),o.arc(r.x,r.z,6,0,7),o.fill(),o.strokeStyle="#1a1205",o.lineWidth=1.5,o.stroke()),s&&(o.fillStyle="#ff7f8e",o.beginPath(),o.arc(s.x,s.z,4.2,0,7),o.fill()),o.setTransform(1,0,0,1,0,0),r){let E=r.x-t,w=r.z-e,x=E*f+w*d,b=E*d-w*f,R=Math.hypot(x,b)*u;if(R>c-10){let A=(c-10)/R;o.fillStyle="#ffb347",o.beginPath(),o.arc(c-b*u*A,h-x*u*A,6,0,7),o.fill()}}o.fillStyle="#fff",o.beginPath(),o.moveTo(c,h-10),o.lineTo(c+7,h+8),o.lineTo(c,h+4),o.lineTo(c-7,h+8),o.closePath(),o.fill(),o.restore(),o.fillStyle="rgba(255,255,255,0.8)",o.font="600 20px sans-serif",o.textAlign="center";let y=c-18;o.fillText("\u5317",c-f*y,h+d*y+7)}};var Ti=(i,t=.8,e=0)=>new re({color:i,roughness:t,metalness:e}),_l={lucas:{name:"Lucas",height:1.76,skin:14263678,hair:1775380,top:3099243,bottom:3882306,shoe:2105636,helmet:2830134,hairStyle:"short",voice:{pitch:.85,rate:1}},lucia:{name:"Lucia",height:1.64,skin:14856332,hair:2759186,top:13129276,bottom:2568778,shoe:15328991,helmet:15327952,hairStyle:"ponytail",voice:{pitch:1.2,rate:1.02}}};function zd(i){let t=_l[i],e=t.height/1.72,n=new Ee;n.name=t.name;let s=Ti(t.skin,.65),r=Ti(t.top,.85),a=Ti(t.bottom,.9),o=Ti(t.shoe,.7),l=Ti(t.hair,.6),c=Ti(t.helmet,.3,.1),h=Ti(1382428,.15,.6),u=(ht,X,ut,mt=0,yt=0,lt=0)=>{let G=new ve(ht,X);return G.position.set(mt,yt,lt),G.castShadow=!0,ut.add(G),G},d=(ht,X,ut,mt)=>{let yt=new Ee;return yt.position.set(X,ut,mt),ht.add(yt),yt},f=.86*e,p=.43*e,_=.43*e,m=.56*e,g=.29*e,v=.27*e,M=d(n,0,f,0),y=d(M,0,0,0);u(new fi(.15*e,.12*e,4,10),a,M,0,.02*e,0).scale.set(1.05,1,.75),u(new fi(.155*e,m-.26*e,4,12),r,y,0,m*.52,0).scale.set(1.08,1,.72);let E=d(y,0,m,0);u(new Tn(.045*e,.05*e,.08*e,8),s,E,0,.03*e,0);let w=d(E,0,.16*e,0);u(new un(.105*e,16,12),s,w).scale.set(.92,1.08,1);let x=u(new un(.112*e,16,12,0,Math.PI*2,0,Math.PI*.55),l,w,0,.012*e,-.008*e);x.scale.set(.95,1.08,1.04);let b=null;t.hairStyle==="ponytail"&&(b=d(w,0,.03*e,-.1*e),u(new fi(.035*e,.2*e,4,8),l,b,0,-.1*e,-.02*e).rotation.x=.35),u(new un(.012*e,6,6),Ti(1710618),w,.036*e,.012*e,.092*e),u(new un(.012*e,6,6),Ti(1710618),w,-.036*e,.012*e,.092*e);let R=new Ee;w.add(R),u(new un(.135*e,18,14,0,Math.PI*2,0,Math.PI*.62),c,R,0,.012*e,-.005*e),u(new un(.137*e,18,8,-Math.PI*.32+Math.PI/2,Math.PI*.64,Math.PI*.36,Math.PI*.2),h,R,0,.012*e,-.003*e),R.visible=!1;let A=(ht,X,ut,mt,yt,lt,G,Nt,Ct,V,$,Q)=>{let at=d(ht,X,ut,0);u(new fi(lt,mt-lt*2,4,8),Nt,at,0,-mt/2,0);let ct=d(at,0,-mt,0);return u(new fi(G,yt-G*2,4,8),Ct,ct,0,-yt/2,0),u(V,$,ct,Q[0],-yt+Q[1],Q[2]),[at,ct]},[D,P]=A(y,.205*e,m-.06*e,g,v,.048*e,.04*e,r,s,new un(.045*e,8,8),s,[0,-.02*e,0]),[O,I]=A(y,-.205*e,m-.06*e,g,v,.048*e,.04*e,r,s,new un(.045*e,8,8),s,[0,-.02*e,0]),[W,Y]=A(M,.092*e,0,p,_,.075*e,.058*e,a,a,new cn(.095*e,.07*e,.25*e),o,[0,0,.06*e]),[H,tt]=A(M,-.092*e,0,p,_,.075*e,.058*e,a,a,new cn(.095*e,.07*e,.25*e),o,[0,0,.06*e]),k={phase:0,pose:"foot",blend:0},B={hipsY:f,torsoX:0,armL:0,armR:0,foreL:0,foreR:0,legL:0,legR:0,shinL:0,shinR:0,headX:0,armZ:.06},z={...B};function K(ht,X,ut,mt={}){if(k.pose=X,R.visible=X!=="foot",x.visible=!R.visible,X==="foot"){let lt=ut>2.6;k.phase+=ht*(lt?9.5:3.2+ut*1.9)*(ut>.05?1:0);let G=Math.min(1,ut/(lt?4.4:1.6))*(lt?1:.62),Nt=Math.sin(k.phase),Ct=Math.cos(k.phase);z.hipsY=f-.012*e+Math.abs(Ct)*.03*G*e-(lt?.03*e:0),z.torsoX=lt?.2:.03+(ut>.05?.03:Math.sin(performance.now()*.0016)*.008),z.legL=Nt*.62*G,z.legR=-Nt*.62*G,z.shinL=Math.max(0,-Ct)*1.15*G+(lt?.25*G:0),z.shinR=Math.max(0,Ct)*1.15*G+(lt?.25*G:0),z.armL=-Nt*.55*G,z.armR=Nt*.55*G,z.foreL=-(lt?1.25:.18)*Math.max(G,.2),z.foreR=z.foreL,z.headX=0,z.armZ=.07}else X==="rider"?(z.hipsY=0,z.torsoX=.16+(mt.tuck||0)*.25,z.legL=z.legR=-1.42,z.shinL=z.shinR=1.5,z.armL=z.armR=-1.02,z.foreL=z.foreR=-.42,z.headX=-.1,z.armZ=.16):(z.hipsY=0,z.torsoX=.1,z.legL=z.legR=-1.36,z.shinL=z.shinR=1.42,z.armL=z.armR=-.72,z.foreL=z.foreR=-.6,z.headX=-.05,z.armZ=-.02);let yt=X==="foot"?16:10;for(let lt in B)B[lt]=Pe(B[lt],z[lt],yt,ht);X==="foot"?M.position.y=B.hipsY:M.position.y=0,y.rotation.x=B.torsoX,W.rotation.x=B.legL,H.rotation.x=B.legR,Y.rotation.x=B.shinL,tt.rotation.x=B.shinR,D.rotation.x=B.armL,O.rotation.x=B.armR,D.rotation.z=B.armZ,O.rotation.z=-B.armZ,P.rotation.x=B.foreL,I.rotation.x=B.foreR,w.rotation.x=B.headX,b&&(b.rotation.x=.2+Math.min(.6,ut*.04)+Math.sin(k.phase*2)*.05)}return{key:i,name:t.name,cfg:t,root:n,animate:K,k:e}}var Je={mass:109,riderMass:68,pillionMass:56,wheelbase:1.245,rake:26.5*Math.PI/180,wheelR:.288,cgHeight:.6,primary:3.35,gears:[2.5,1.55,1.15,.923],final:2.571,eff:.9,idle:1400,redline:9300,engineInertia:.018,clutchStart:1900,clutchFull:3300,clutchMax:22,torque:[[1e3,5.2],[1500,6.6],[2500,8.4],[3500,9.6],[5e3,10.4],[6500,9.9],[7500,9.04],[8500,7.6],[9500,5.4]],cdA:.55,crr:.02,brakeFront:7.2,brakeRear:3.2};function Zm(i){let t=Je.torque;if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<=t[e][0]){let n=(i-t[e-1][0])/(t[e][0]-t[e-1][0]);return Kt(t[e-1][1],t[e][1],n)}return t[t.length-1][1]}function kd(){let i=new Ee;i.name="bike",i.rotation.order="YXZ";let t=new Ee;i.add(t);let e=new Xs({color:2908072,roughness:.38,metalness:.35,clearcoat:1,clearcoatRoughness:.12}),n=new Xs({color:15328470,roughness:.45,clearcoat:.6,clearcoatRoughness:.25}),s=new re({color:14211805,roughness:.12,metalness:1}),r=new re({color:8159108,roughness:.4,metalness:.9}),a=new re({color:1579291,roughness:.75,metalness:.2}),o=new re({color:1052689,roughness:.95}),l=new re({color:4863270,roughness:.7}),c=new re({color:15921902,emissive:16774106,emissiveIntensity:0,roughness:.2}),h=new re({color:5901581,emissive:16719378,emissiveIntensity:.4,roughness:.3}),u=new re({color:13138458,emissive:16747008,emissiveIntensity:0,roughness:.3}),d=(tt,k,B,z=0,K=0,ht=0,X=0,ut=0,mt=0)=>{let yt=new ve(tt,k);return yt.position.set(z,K,ht),yt.rotation.set(X,ut,mt),yt.castShadow=!0,yt.receiveShadow=!0,B.add(yt),yt},f=(tt,k,B)=>new cn(tt,k,B),p=(tt,k,B,z=14)=>new Tn(tt,k,B,z),_=Je.wheelR,m=Je.wheelbase/2;function g(){let tt=new Ee,k=new Hs(_-.045,.045,12,30);k.rotateY(Math.PI/2),d(k,o,tt);let B=new Hs(_-.085,.014,8,30);B.rotateY(Math.PI/2),d(B,s,tt);let z=p(.05,.05,.11,12);z.rotateZ(Math.PI/2),d(z,r,tt);let K=[];for(let ht=0;ht<18;ht++){let X=p(.0035,.0035,_-.13,4);X.translate(0,(_-.13)/2+.045,0),X.rotateX(ht/18*_i),X.translate(ht%2?.03:-.03,0,0),K.push(X)}return d(J0(K),s,tt),tt}let v=g();v.position.set(0,_,-m),t.add(v),d(f(.05,.05,.5),r,t,.1,_+.02,-m+.24),d(f(.05,.05,.5),r,t,-.1,_+.02,-m+.24),d(f(.03,.12,.56),a,t,.115,_+.07,-m+.3),d(p(.018,.022,.36),s,t,.13,.55,-m+.04,-.28),d(p(.018,.022,.36),s,t,-.13,.55,-m+.04,-.28),d(p(.035,.035,.62),e,t,0,.62,.13,.9),d(p(.035,.035,.5),e,t,0,.5,-.2,1.45),d(f(.2,.2,.3),r,t,0,.35,.04),d(p(.085,.085,.2,12),r,t,0,.36,.26,Math.PI/2),d(f(.24,.05,.16),a,t,0,.23,.02),d(p(.016,.016,.34,8),s,t,-.07,.3,.2,1.2),d(p(.017,.017,.5,8),s,t,-.15,.27,-.14,Math.PI/2-.05);let M=d(p(.05,.058,.5,14),s,t,-.17,.33,-.56,Math.PI/2-.16);d(f(.012,.07,.3),a,t,-.225,.34,-.55,-.16),d(f(.4,.5,.04),e,t,0,.62,.3,-.22),d(f(.08,.5,.12),e,t,.2,.6,.25,-.22,.5),d(f(.08,.5,.12),e,t,-.2,.6,.25,-.22,-.5),d(f(.3,.1,.5),e,t,0,.66,-.3),d(f(.24,.16,.34),n,t,0,.56,-.24),d(f(.2,.05,.56),e,t,0,.62,-.72,.1),d(f(.28,.07,.46),l,t,0,.765,-.2),d(f(.26,.05,.3),l,t,0,.77,-.6),d(f(.3,.015,.34),r,t,0,.74,-.62),d(f(.16,.035,.03),h,t,0,.66,-.99);let y=[d(f(.05,.035,.035),u,t,.13,.65,-.95),d(f(.05,.035,.035),u,t,-.13,.65,-.95)];d(f(.06,.02,.1),a,t,.16,.3,.02),d(f(.06,.02,.1),a,t,-.16,.3,.02);let E=.87,w=(E-_)/Math.cos(Je.rake),x=m-Math.sin(Je.rake)*w,b=new Ee;b.position.set(0,E,x),b.rotation.x=-Je.rake,t.add(b);let R=new Ee;b.add(R),d(p(.018,.018,w,8),s,R,.085,-w/2,0),d(p(.018,.018,w,8),s,R,-.085,-w/2,0),d(p(.024,.024,.26,8),e,R,.085,-w+.2,0),d(p(.024,.024,.26,8),e,R,-.085,-w+.2,0);let A=g();A.position.set(0,-w,0),R.add(A),d(p(.11,.11,.006,20),r,R,.05,-w,0,0,0,Math.PI/2),d(f(.13,.03,.5),e,R,0,-w+_+.05,0,0),d(f(.2,.2,.1),e,R,0,.02,.05);let D=p(.012,.012,.64,8);D.rotateZ(Math.PI/2),d(D,s,R,0,.16,-.02);let P=p(.017,.017,.11,8);P.rotateZ(Math.PI/2),d(P,o,R,.29,.16,-.02),d(P,o,R,-.29,.16,-.02),d(p(.004,.004,.16,5),a,R,.24,.24,-.02,0,0,-.2),d(p(.004,.004,.16,5),a,R,-.24,.24,-.02,0,0,.2),d(f(.09,.055,.012),a,R,.26,.33,-.02),d(f(.09,.055,.012),a,R,-.26,.33,-.02),d(p(.075,.065,.07,18),e,R,0,.03,.13,Math.PI/2+Je.rake);let O=d(p(.062,.062,.012,18),c,R,0,.046,.163,Math.PI/2+Je.rake),I=[d(f(.045,.03,.03),u,R,.15,.03,.1),d(f(.045,.03,.03),u,R,-.15,.03,.1)],W=new Yr(16773336,0,70,.55,.6,1.6);W.position.set(0,.05,.18);let Y=new Ce;Y.position.set(0,-.9,9),R.add(W,Y),W.target=Y;let H={rider:new Ee,pillion:new Ee};return H.rider.position.set(0,.8,-.2),H.pillion.position.set(0,.8,-.6),t.add(H.rider,H.pillion),{root:i,body:t,steer:R,front:A,rear:v,seats:H,beam:W,mats:{headM:c,tailM:h,amber:u},exhaustTip:M}}var vl=class{constructor(){this.x=0,this.z=0,this.heading=0,this.v=0,this.lean=0,this.leanVel=0,this.steer=0,this.pitch=0,this.accel=0,this.rpm=Je.idle,this.gear=0,this.throttle=0,this.engineOn=!1,this.shiftT=0,this.auto=!0,this.locked=!1,this.load=0,this.slide=0,this.impact=0,this.offroad=0,this.wheelSpin=0,this.odo=0,this.mu=.95,this.payload=0,this.brakeIn=0}get speedKmh(){return Math.abs(this.v)*3.6}get ratio(){return Je.primary*Je.gears[this.gear]*Je.final}shift(t){let e=Jt(this.gear+t,0,Je.gears.length-1);return e!==this.gear&&this.shiftT<=0?(this.gear=e,this.shiftT=.26,this.locked=!1,!0):!1}step(t,e,n,s){let r=Je,a=r.mass+r.riderMass+this.payload,o=a+6,l=9.81;this.throttle=Pe(this.throttle,this.engineOn?Jt(e.throttle,0,1):0,14,t),this.brakeIn=Pe(this.brakeIn,Jt(e.brake,0,1),18,t),this.offroad=Pe(this.offroad,n.onRoad?0:1,6,t),this.mu=Kt(Kt(.95,.62,n.wet),.55,this.offroad);let c=this.throttle;if(this.shiftT=Math.max(0,this.shiftT-t),this.auto&&this.shiftT<=0&&this.engineOn){let K=Kt(4300,7700,c),ht=Kt(2300,3500,c);this.rpm>K&&this.gear<r.gears.length-1&&this.locked?this.shift(1):this.gear>0&&this.locked&&(this.rpm<ht||c>.92&&this.rpm<4400)?this.shift(-1):this.gear>0&&Math.abs(this.v)<1.2&&this.shift(-1)}let h=0,u=this.rpm*_i/60;if(this.engineOn){let K=this.shiftT>0?.25:1;h=Zm(this.rpm)*(.04+.96*c)*K-(1-c)*(.9+this.rpm*42e-5)-.25,this.rpm<r.idle+80&&(h+=(r.idle+80-this.rpm)*.012),this.rpm>r.redline&&(h=Math.min(h,-2))}else h=-(.6+this.rpm*.002);let d=r.wheelR,f=this.ratio,p=this.v/d*f,_=this.shiftT>0?0:r.clutchMax*Math.pow(Ue(r.clutchStart,r.clutchFull,this.rpm),2),m=.5*1.2*r.cdA*this.v*Math.abs(this.v),g=Kt(r.crr,.085,this.offroad),v=Math.abs(this.v)>.05?g*a*l*Math.sign(this.v):0,y=Math.min(this.brakeIn*(r.brakeFront+r.brakeRear),this.mu*l*.96)*a*(Math.abs(this.v)>.02?Math.sign(this.v):0),E=m+v+y,w,x=f*r.eff/d,b=r.engineInertia*f*f/(d*d);if(this.locked){w=(h*x-E)/(o+b);let K=h-r.engineInertia*w*f/d;(Math.abs(K)>_+.01||p*60/_i<r.clutchStart*.9)&&(this.locked=!1)}if(this.locked)this.load=Jt(h/10.4,-.4,1);else{let K=u-p,ht=_*Math.tanh(K/6),X=u+(h-ht)/r.engineInertia*t;w=(ht*x-E)/o;let ut=X-(this.v+w*t)/d*f;this.rpm=Math.max(300,X*60/_i),_>Math.abs(h)*1.1+.5&&(K*ut<=0||Math.abs(ut)<6)&&this.rpm>r.clutchStart&&(this.locked=!0),this.load=Jt(ht/10.4,-.4,1)}let R=this.v+w*t;(this.v>0&&R<0&&c<.05||this.v<0&&R>0)&&(R=0),Math.abs(R)<.02&&c<.02&&(R=0),this.accel=Pe(this.accel,(R-this.v)/t,12,t),this.v=Jt(R,-1.5,40),this.locked&&(this.rpm=Math.max(300,this.v/d*f*60/_i)),!this.engineOn&&this.rpm<320&&!this.locked&&(this.rpm=0);let A=Math.abs(this.v);this.steer=Pe(this.steer,Jt(e.steer,-1,1),9,t);let D=Ue(1.5,5.5,A),P=Math.atan(this.mu)*.9,O=this.steer*P*Kt(.5,1,Ue(3,13,A))*D;this.leanVel+=((O-this.lean)*36-this.leanVel*9.2)*t,this.lean+=this.leanVel*t;let I=0;A>.3&&(I+=D*l*Math.tan(this.lean)/Math.max(A,2.2));let W=this.steer*.62*(1-D);I+=this.v*Math.tan(W)/r.wheelbase*(this.v>=0,1);let Y=A*Math.abs(I),H=this.mu*l;this.slide=Pe(this.slide,Y>H?1:0,8,t),Y>H&&(I*=H/Y,this.v*=1-.6*t),this.heading-=I*t*(this.v>=0?1:-1),this.visualSteer=-(W+this.lean*.12*D),this.pitch=Pe(this.pitch,Jt(-this.accel*.011,-.05,.085),9,t);let tt=Math.sin(this.heading),k=Math.cos(this.heading),B=this.x+tt*this.v*t,z=this.z+k*this.v*t;if(this.impact=Math.max(0,this.impact-t*3),s){let K=s.resolveCircle(B,z,.42);if(K.hit){let ht=-(tt*K.nx+k*K.nz)*this.v;ht>.4&&(this.impact=Math.min(1,ht/8),this.v*=Math.max(0,1-Math.min(1,ht/3)*.85)),B=K.x,z=K.z}}this.odo+=Math.hypot(B-this.x,z-this.z),this.x=B,this.z=z,this.wheelSpin+=this.v/d*t}};var dr=[[0,"\u521D\u8B58"],[12,"\u670B\u53CB"],[35,"\u5925\u4F34"],[70,"\u77E5\u5DF1"],[120,"\u5FC3\u52D5"],[190,"\u4F34\u4FB6"]],Mn={start:[["lucia","\u5230\u4E86\uFF0C\u9019\u88E1\u5C31\u662F\u5927\u767C\u8DEF\u3002"],["lucas","\u8ECA\u505C\u5728\u8DEF\u908A\uFF0C\u6211\u5011\u6CBF\u8DEF\u9A0E\u904E\u53BB\u770B\u770B\u3002"]],mount:[["lucas","\u5B89\u5168\u5E3D\u6234\u597D\u4E86\u55CE\uFF1F"],["lucia","\u597D\u4E86\uFF0C\u51FA\u767C\u5427\u3002"]],bridge:[["lucia","\u904E\u5927\u767C\u6A4B\u4E86\uFF0C\u4E0B\u9762\u662F\u74E6\u78D8\u6EAA\u3002"]],night:[["lucia","\u665A\u4E0A\u7684\u5927\u767C\u8DEF\u597D\u5B89\u975C\uFF0C\u661F\u661F\u4E5F\u770B\u5F97\u5230\u3002"]],rain:[["lucas","\u4E0B\u96E8\u4E86\uFF0C\u8DEF\u9762\u6ED1\uFF0C\u6211\u9A0E\u6162\u4E00\u9EDE\u3002"]],done:[["lucia","\u5F48\u6B63\u8DEF\u53E3\u5230\u4E86\uFF0C\u9019\u4E00\u8D9F\u5F88\u8212\u670D\u3002"],["lucas","\u4E0B\u6B21\u63DB\u59B3\u9A0E\uFF0C\u6211\u5750\u5F8C\u9762\u3002"]],level:[["lucia","\u8DDF\u4F60\u4E00\u8D77\u901B\uFF0C\u611F\u89BA\u8D8A\u4F86\u8D8A\u81EA\u5728\u4E86\u3002"],["lucas","\u6211\u4E5F\u662F\u3002"]],talk:[[["lucas","\u9019\u9644\u8FD1\u5DE5\u5EE0\u4E0D\u5C11\uFF0C\u767D\u5929\u61C9\u8A72\u5F88\u71B1\u9B27\u3002"],["lucia","\u55EF\uFF0C\u6A5F\u8ECA\u884C\u8DDF\u9435\u5DE5\u5EE0\u7684\u8072\u97F3\uFF0C\u6211\u5F9E\u5C0F\u807D\u5230\u5927\u3002"]],[["lucia","\u4F60\u807D\uFF0C\u9435\u8DEF\u90A3\u908A\u6709\u706B\u8ECA\u8981\u4F86\u4E86\u55CE\uFF1F"],["lucas","\u6D77\u7DDA\u7684\u8ECA\uFF0C\u7B49\u4E00\u4E0B\u53BB\u5E73\u4EA4\u9053\u90A3\u908A\u770B\u770B\u3002"]],[["lucas","\u809A\u5B50\u6709\u9EDE\u9913\uFF0C\u665A\u9EDE\u53BB\u5403\u9EDE\u6771\u897F\uFF1F"],["lucia","\u597D\u554A\uFF0C\u6211\u77E5\u9053\u4E00\u5BB6\u828B\u982D\u9165\u3002"]],[["lucia","\u4ECA\u5929\u7684\u96F2\u5F88\u597D\u770B\u3002"],["lucas","\u98A8\u4E5F\u525B\u597D\uFF0C\u9069\u5408\u9A0E\u8ECA\u3002"]]],come:[["lucia","\u4F86\u4E86\u4F86\u4E86\uFF0C\u7B49\u6211\u4E00\u4E0B\u3002"]],comeL:[["lucas","\u597D\uFF0C\u6211\u99AC\u4E0A\u904E\u53BB\u3002"]],stay:[["lucia","\u597D\uFF0C\u6211\u5728\u9019\u88E1\u7B49\u4F60\u3002"]],stayL:[["lucas","\u597D\uFF0C\u6211\u5728\u9019\u908A\u7B49\u3002"]]},yl=[{s:120,name:"\u7B2C\u4E00\u6BB5"},{s:262,name:"\u5927\u767C\u6A4B"},{s:470,name:"\u5DE5\u5EE0\u5340"},{s:Ra-12,name:"\u5F48\u6B63\u8DEF\u53E3"}],Ml=i=>i==="lucas"?"lucia":"lucas",Fa=i=>({x:Math.sin(i),z:Math.cos(i)}),Sl=i=>({x:Math.cos(i),z:-Math.sin(i)}),bl=class{constructor({scene:t,camera:e,world:n,input:s,audio:r,ui:a,settings:o}){Object.assign(this,{scene:t,camera:e,world:n,input:s,audio:r,ui:a,settings:o}),this.chars={};for(let d of["lucas","lucia"]){let f=zd(d);f.st={x:0,z:0,heading:0,speed:0,mode:"foot",follow:!0},t.add(f.root),this.chars[d]=f}this.bikeObj=kd(),t.add(this.bikeObj.root),this.bike=new vl,this.active="lucas",this.riderKey=null,this.pillionKey=null,this.pendingPillion=0,this.lightsManual=null,this.onRoadT=0,this.onRoad=!0,this.cam={yaw:0,pitch:.28,dist:4.4,fov:58},this.t=0,this.queue=[],this.queueT=0,this.flags={},this.talkCd=0,this.saveT=0,this.shake=0;let l=vi.get($c,null)||{};this.bond={points:l.bond||0},this.mission={step:l.missionDone?-1:0,started:!1};let c=new ui({color:16757575,transparent:!0,opacity:.28,side:xn,depthWrite:!1,blending:mi,fog:!1});this.beacon=new Ee;let h=new ve(new Tn(2.4,2.4,16,28,1,!0),c);h.position.y=8;let u=new ve(new Vr(2.2,2.9,40),new ui({color:16757575,transparent:!0,opacity:.8,side:xn,depthWrite:!1,fog:!1}));u.rotation.x=-Math.PI/2,u.position.y=.08,this.beacon.add(h,u),this.beacon.visible=!1,t.add(this.beacon),this.spawn()}spawn(){let t=yi(ps,46),e=Math.atan2(t.dx,t.dz),n={x:-t.dz,z:t.dx},s=this.bike;Object.assign(s,{x:t.x+n.x*3.7,z:t.z+n.z*3.7,heading:e,v:0,lean:0,leanVel:0,rpm:0,gear:0,engineOn:!1,locked:!1}),this.riderKey&&this.dismount();let r=this.chars.lucas.st,a=this.chars.lucia.st;Object.assign(r,{x:s.x+n.x*1-t.dx*.4,z:s.z+n.z*1-t.dz*.4,heading:e+.5,speed:0,mode:"foot"}),Object.assign(a,{x:s.x+n.x*1.3+t.dx*1.5,z:s.z+n.z*1.3+t.dz*1.5,heading:e+Math.PI-.4,speed:0,mode:"foot",follow:!0}),this.cam.yaw=e+.6,this.cam.pitch=.22}get activeChar(){return this.chars[this.active]}get partnerChar(){return this.chars[Ml(this.active)]}posOf(t){return t.st.mode==="foot"?{x:t.st.x,z:t.st.z}:{x:this.bike.x,z:this.bike.z}}get riding(){return this.riderKey===this.active}get focus(){let t=this.posOf(this.activeChar);return this._f?this._f.set(t.x,0,t.z):this._f=new F(t.x,0,t.z)}level(){let t=0;for(let n=0;n<dr.length;n++)this.bond.points>=dr[n][0]&&(t=n);let e=dr[t+1];return{i:t,name:dr[t][1],frac:e?(this.bond.points-dr[t][0])/(e[0]-dr[t][0]):1}}addBond(t){let e=this.level().i;this.bond.points+=t;let n=this.level();n.i>e&&(this.ui.toast(`Lucas \u8207 Lucia \u7684\u95DC\u4FC2\u63D0\u5347\u70BA\u300C${n.name}\u300D`,5),this.audio.ui("done"),this.say(Mn.level))}say(t){for(let e of t)this.queue.push(e)}seat(t,e){let n=this.chars[t];n.st.mode=e,this.bikeObj.seats[e].add(n.root),n.root.position.set(0,0,0),n.root.rotation.set(0,0,0)}unseat(t,e){let n=this.chars[t],s=this.bike,r=Sl(s.heading),a=Fa(s.heading),o=this.world.colliders.resolveCircle(s.x+r.x*.8*e-a.x*(e<0?.5:0),s.z+r.z*.8*e-a.z*(e<0?.5:0),.32);this.scene.add(n.root),Object.assign(n.st,{x:o.x,z:o.z,heading:s.heading,speed:0,mode:"foot"})}mount(){let t=this.active,e=Ml(t);this.riderKey&&this.riderKey!==t&&(this.seat(this.riderKey,"pillion"),this.pillionKey=this.riderKey),this.seat(t,"rider"),this.riderKey=t,this.bike.engineOn=!0,this.audio.ui("ok"),!this.pillionKey&&this.chars[e].st.mode==="foot"&&this.chars[e].st.follow&&(this.pendingPillion=.7),this.flags.mounted||(this.flags.mounted=!0,this.say(Mn.mount),this.mission.step===0&&(this.mission.started=!0))}dismount(){this.riderKey&&this.unseat(this.riderKey,1),this.pillionKey&&this.unseat(this.pillionKey,-1),this.riderKey=this.pillionKey=null,this.bike.engineOn=!1,this.pendingPillion=0}switchChar(){let t=this.bike;if(this.riderKey&&Math.abs(t.v)>1){this.ui.toast("\u505C\u8ECA\u5F8C\u624D\u80FD\u5207\u63DB");return}if(this.riding&&this.pillionKey){let s=this.riderKey,r=this.pillionKey;this.seat(r,"rider"),this.seat(s,"pillion"),this.riderKey=r,this.pillionKey=s}if(this.active=Ml(this.active),this.audio.ui("soft"),this.ui.toast(`\u5207\u63DB\u70BA ${this.activeChar.name}`,2),this.activeChar.st.mode==="pillion"){let s=this.riderKey;this.seat(this.active,"rider"),this.seat(s,"pillion"),this.riderKey=this.active,this.pillionKey=s}let e=this.posOf(this.activeChar),n=this.activeChar.st.mode==="foot"?this.activeChar.st.heading:t.heading;this.cam.yaw=n}callPartner(){let t=this.activeChar,e=this.partnerChar;if(e.st.mode!=="foot")return;let n=this.posOf(t),s=Math.hypot(e.st.x-n.x,e.st.z-n.z);if(s<6&&t.st.mode==="foot"&&e.st.follow){e.st.follow=!1,this.say(e.key==="lucia"?Mn.stay:Mn.stayL);return}if(e.st.follow=!0,this.say(e.key==="lucia"?Mn.come:Mn.comeL),s>38){let r=t.st.mode==="foot"?t.st.heading:this.bike.heading,a=Fa(r),o=Sl(r),l=this.world.colliders.resolveCircle(n.x-a.x*3+o.x*1.2,n.z-a.z*3+o.z*1.2,.32);e.st.x=l.x,e.st.z=l.z,this.ui.toast(`${e.name} \u8D95\u5230\u4E86`,2.5)}}update(t,e,n,s){this.input.take("switch")&&this.switchChar(),this.t+=t;let r=this.input.read(),a=this.bike,o=this.world,l=this.activeChar,c=this.partnerChar;this.input.take("interact")&&(this.riding?Math.abs(a.v)<.8?this.dismount():this.ui.toast("\u5148\u505C\u8ECA\u518D\u4E0B\u8ECA"):l.st.mode==="foot"&&Math.hypot(l.st.x-a.x,l.st.z-a.z)<2.6&&this.mount()),this.input.take("call")&&this.callPartner(),this.input.take("light")&&(this.lightsManual=!this.lightsOn),this.input.take("auto")&&(this.settings.autoShift=!this.settings.autoShift,this.ui.toast(this.settings.autoShift?"\u81EA\u52D5\u63DB\u6A94\uFF1A\u958B":"\u81EA\u52D5\u63DB\u6A94\uFF1A\u95DC\uFF08Z \u9000\u6A94\uFF0FX \u9032\u6A94\uFF09")),a.auto=this.settings.autoShift,this.riding?(this.input.take("shiftUp")&&a.shift(1),this.input.take("shiftDown")&&a.shift(-1)):(this.input.take("shiftUp"),this.input.take("shiftDown"));let h=this.riderKey&&this.pillionKey||Math.hypot(this.posOf(l).x-this.posOf(c).x,this.posOf(l).z-this.posOf(c).z)<12;if(this.talkCd-=t,this.input.take("talk")&&h&&!this.queue.length&&(this.say(Mn.talk[Math.random()*Mn.talk.length|0]),this.talkCd<=0&&(this.addBond(.8),this.talkCd=45)),this.onRoadT-=t,this.onRoadT<=0){this.onRoadT=.15;let P=Wi(a.x,a.z,16);this.onRoad=!!P&&P.d<P.road.width/2+.9}a.payload=this.pillionKey?Je.pillionMass:0;let u=this.riding?{throttle:r.throttle,brake:r.brake,steer:r.mx}:{throttle:0,brake:(this.riderKey,1),steer:0},d=Math.max(1,Math.ceil(t/(1/120))),f=t/d;for(let P=0;P<d;P++)a.step(f,u,{wet:e.wet,onRoad:this.onRoad},o.colliders);a.x=Jt(a.x,fn.minX,fn.maxX),a.z=Jt(a.z,fn.minZ,fn.maxZ),a.impact>.25&&!this.settings.sensory&&(this.shake=Math.max(this.shake,a.impact));let p=this.bikeObj;p.root.position.set(a.x,0,a.z);let _=this.riderKey?0:-.17;p.root.rotation.set(0,a.heading,this.riderKey?a.lean:Pe(p.root.rotation.z,_,6,t)),p.body.rotation.x=a.pitch,p.steer.rotation.y=this.riderKey?a.visualSteer||0:Pe(p.steer.rotation.y,.45,6,t),p.front.rotation.x=p.rear.rotation.x=a.wheelSpin;let m=e.night>.3||n.rainRate>.5;if(this.lightsOn=!!this.riderKey&&(this.lightsManual==null?m:this.lightsManual),p.beam.intensity=this.lightsOn?1400:0,p.mats.headM.emissiveIntensity=this.lightsOn?4:0,p.mats.tailM.emissiveIntensity=this.riding&&r.brake>.1?4:this.lightsOn?1:.25,this.audio.updateEngine(a.engineOn,a.rpm,a.load,Math.abs(a.v),a.slide),this.audio.setHorn(this.riding&&r.horn),this.pendingPillion>0&&(this.pendingPillion-=t)<=0&&this.riderKey&&!this.pillionKey){let P=Ml(this.riderKey),O=this.chars[P];O.st.mode==="foot"&&Math.hypot(O.st.x-a.x,O.st.z-a.z)<7&&Math.abs(a.v)<1&&(this.seat(P,"pillion"),this.pillionKey=P)}if(l.st.mode==="foot"){let P=Fa(this.cam.yaw),O=Sl(this.cam.yaw),I=P.x*r.my-O.x*r.mx,W=P.z*r.my-O.z*r.mx,Y=Math.hypot(I,W);if(Y>.05){let H=(r.run?4.5:1.75)*Math.min(1,Y);I/=Y,W/=Y,l.st.heading+=nr(l.st.heading,Math.atan2(I,W))*Math.min(1,t*12),l.st.speed=Pe(l.st.speed,H,10,t);let tt=o.colliders.resolveCircle(l.st.x+I*l.st.speed*t,l.st.z+W*l.st.speed*t,.32);l.st.x=Jt(tt.x,fn.minX,fn.maxX),l.st.z=Jt(tt.z,fn.minZ,fn.maxZ)}else l.st.speed=Pe(l.st.speed,0,12,t)}if(c.st.mode==="foot"){let P=this.posOf(l),O=c.st.x,I=c.st.z,W=!1,Y=1.1;if(c.st.follow)if(l.st.mode==="foot"){let B=Fa(l.st.heading),z=Sl(l.st.heading);O=P.x-B.x*1.2+z.x*.8,I=P.z-B.z*1.2+z.z*.8,W=!0,Y=.5}else Math.abs(a.v)<1.5&&(O=a.x,I=a.z,W=!0,Y=1.6);let H=O-c.st.x,tt=I-c.st.z,k=Math.hypot(H,tt);if(W&&k>Y){let B=Jt(k*1.5,.9,4.7);c.st.speed=Pe(c.st.speed,B,8,t),c.st.heading+=nr(c.st.heading,Math.atan2(H,tt))*Math.min(1,t*10);let z=o.colliders.resolveCircle(c.st.x+H/k*c.st.speed*t,c.st.z+tt/k*c.st.speed*t,.32);c.st.x=z.x,c.st.z=z.z}else c.st.speed=Pe(c.st.speed,0,10,t),k<3&&(c.st.heading+=nr(c.st.heading,Math.atan2(P.x-c.st.x,P.z-c.st.z))*Math.min(1,t*3)),W&&l.st.mode!=="foot"&&this.riderKey&&!this.pillionKey&&Math.abs(a.v)<1&&(this.seat(c.key,"pillion"),this.pillionKey=c.key)}for(let P of[l,c])P.st.mode==="foot"&&(P.root.position.set(P.st.x,0,P.st.z),P.root.rotation.set(0,P.st.heading,0)),P.animate(t,P.st.mode,P.st.mode==="foot"?P.st.speed:Math.abs(a.v),{tuck:Ue(12,24,Math.abs(a.v))});if(h){let P=this.riderKey&&this.pillionKey?Math.abs(a.v)>3:l.st.speed>.5;this.addBond((this.riderKey&&this.pillionKey?P?2:.6:P?1:.4)*t/60)}let g=this.mission,v=null;if(g.step>=0&&g.started){let P=yl[g.step],O=yi(ps,P.s);v=O,this.beacon.visible=!0,this.beacon.position.set(O.x,0,O.z),this.beacon.children[0].material.opacity=.2+.1*Math.sin(this.t*2.2);let I=this.posOf(l);Math.hypot(I.x-O.x,I.z-O.z)<9&&(this.audio.ui("ok"),P.name==="\u5927\u767C\u6A4B"&&this.say(Mn.bridge),g.step++,g.step>=yl.length&&(g.step=-1,this.beacon.visible=!1,this.ui.toast("\u4EFB\u52D9\u5B8C\u6210\uFF1A\u719F\u6089\u5927\u767C\u8DEF",5),this.audio.ui("done"),this.addBond(10),this.say(Mn.done),this.save()))}else this.beacon.visible=!1;if(!this.flags.start&&this.t>1.5&&(this.flags.start=!0,this.say(Mn.start)),h&&e.night>.8&&!this.flags.night&&this.t>20&&(this.flags.night=!0,this.say(Mn.night)),h&&n.rainRate>.5&&!this.flags.rain&&this.t>8&&(this.flags.rain=!0,this.say(Mn.rain)),this.queueT-=t,this.queue.length&&this.queueT<=0){let[P,O]=this.queue.shift();this.ui.subtitle(_l[P].name,O,3.6),this.audio.speak(O,_l[P].voice),this.queueT=3.8}this.saveT+=t,this.saveT>12&&(this.saveT=0,this.save()),this.updateCamera(t,r);let M=this.posOf(l),y=l.st.mode==="foot"&&Math.hypot(l.st.x-a.x,l.st.z-a.z)<2.6,E=this.input.usingTouch,w="";y?w=E?"\u9EDE\u300C\u4E0A\u8ECA\u300D\u9A0E\u8ECA":"\u6309 F \u4E0A\u8ECA":this.riding&&Math.abs(a.v)<.8?w=E?"\u6CB9\u9580\u51FA\u767C\u30FB\u9EDE\u300C\u4E0B\u8ECA\u300D\u96E2\u958B":"W \u6CB9\u9580\u51FA\u767C\u30FBF \u4E0B\u8ECA\u30FBTab \u63DB\u4EBA\u9A0E":l.st.mode==="foot"&&c.st.mode==="foot"&&Math.hypot(l.st.x-c.st.x,l.st.z-c.st.z)<3&&!this.queue.length&&this.t>12&&(w=E?"":"\u6309 E \u804A\u5929");let x=this.level(),b=new Date(s.getTime()+8*36e5),R=String(b.getUTCHours()).padStart(2,"0"),A=String(b.getUTCMinutes()).padStart(2,"0"),D="";return g.step===0&&!g.started?D="\u8D70\u5230\u6A5F\u8ECA\u65C1\uFF0C\u9A0E\u4E0A\u8ECA":g.step>=0&&(D=`\u6CBF\u5927\u767C\u8DEF\u5F80\u5317\uFF0C\u524D\u5F80\u300C${yl[g.step].name}\u300D\uFF08${g.step+1}\uFF0F${yl.length}\uFF09`),{clock:`${R}:${A}`,wxLine:`${Math.round(n.temp)}\xB0C ${pl(n.code)}\u30FB\u6FD5\u5EA6 ${Math.round(n.rh)}%\u30FB\u98A8 ${n.wind.toFixed(1)} m/s`,astroLine:`PM2.5 ${Math.round(n.pm25)}\u30FB${Ud(e.moonPhase)}\uFF08${Math.round(e.moonIllum*100)}%\uFF09`,live:n.live,bondText:`Lucas \u2665 Lucia\u3000${x.name}`,bondFrac:x.frac,objective:D,prompt:w,riding:this.riding,speed:a.speedKmh,gear:a.gear+1,rpm:a.rpm,redline:Je.redline,auto:a.auto,marker:v,partner:this.posOf(c),pos:M,heading:l.st.mode==="foot"?this.cam.yaw:a.heading}}updateCamera(t,e){let n=this.cam,s=this.camera,r=this.bike,a=this.activeChar,o=this.input.look,l=.0042,c=this.settings.sensory;n.dist=Jt(n.dist+this.input.zoom*.5,2.2,9);let h=performance.now()-this.input.lastLook>1600,u,d,f,p=0,_=58;if(this.riding){n.yaw-=o.dx*l,n.pitch=Jt(n.pitch+o.dy*l,-.05,.9);let w=Math.abs(r.v);(h||w>6)&&(n.yaw+=nr(n.yaw,r.heading)*Math.min(1,t*(h?3.2:1.2)),n.pitch=Pe(n.pitch,.2,2,t)),u=r.x,d=1.25,f=r.z,c||(p=r.lean*.28,_=58+Math.min(13,w*.5))}else{let w=a.st.mode==="foot"?a.st:r;n.yaw-=o.dx*l,n.pitch=Jt(n.pitch+o.dy*l,-.25,1.25),h&&a.st.mode==="foot"&&a.st.speed>.8&&(n.yaw+=nr(n.yaw,a.st.heading)*Math.min(1,t*.9)),u=w.x,d=1.45*(a.k||1),f=w.z}let m=n.dist+(this.riding?Math.abs(r.v)*.05:0),g=Fa(n.yaw),v=u-g.x*m*Math.cos(n.pitch),M=Math.max(.35,d+m*Math.sin(n.pitch)),y=f-g.z*m*Math.cos(n.pitch),E=1-Math.exp(-t*14);s.position.x+=(v-s.position.x)*E,s.position.y+=(M-s.position.y)*E,s.position.z+=(y-s.position.z)*E,this.shake>.01&&(s.position.x+=(Math.random()-.5)*.12*this.shake,s.position.y+=(Math.random()-.5)*.12*this.shake,this.shake*=Math.exp(-t*7)),s.lookAt(u+g.x*(this.riding?2:0),d,f+g.z*(this.riding?2:0)),p&&s.rotateZ(-p),n.fov=Pe(n.fov,_,3,t),Math.abs(s.fov-n.fov)>.05&&(s.fov=n.fov,s.updateProjectionMatrix())}snapCamera(){for(let t=0;t<30;t++)this.updateCamera(.1,{})}save(){vi.set($c,{bond:Math.round(this.bond.points*100)/100,missionDone:this.mission.step===-1,savedAt:Date.now()})}};var Yi=window.__game={ready:!1,version:Ea,errors:[]};addEventListener("error",i=>Yi.errors.push(String(i.message)));addEventListener("unhandledrejection",i=>Yi.errors.push("rejection: "+String(i.reason&&i.reason.message||i.reason)));async function Jm(){let i=document.getElementById("c"),t=$u(),{preset:e,auto:n}=Ju(t,Vi("q")),s=Object.assign({volMaster:.8,volEngine:.8,volAmbient:.7,volVoice:.9,voice:!0,sensory:!1,autoShift:!0,tier:qu},vi.get("dajia.settings",{})),r=new B0({canvas:i,antialias:!e.post&&e.msaa>0,powerPreference:"high-performance",preserveDrawingBuffer:Vi("shot")==="1"});r.toneMapping=ls,r.toneMappingExposure=.5,r.shadowMap.enabled=!!e.shadows,r.shadowMap.type=$o;let a=new ns,o=new Ye(58,innerWidth/innerHeight,.3,e.far);a.add(o);let l=new $0(i);r.info.autoReset=!1;let c=matchMedia("(pointer: coarse)").matches;l.usingTouch=c;let h=document.getElementById("touch");addEventListener("pointerdown",K=>{K.pointerType==="touch"&&!l.usingTouch&&(l.usingTouch=!0,f&&h.classList.add("on"))},!0),addEventListener("keydown",()=>{l.usingTouch&&(l.usingTouch=!1,h.classList.remove("on"))});let u=new gl(s),d=!1,f=!1,p=null,_=new xl(l,s,{settingsChanged:()=>{vi.set("dajia.settings",s),u.applyVolumes()},quality:K=>{Zc(K,!0),location.reload()},reset:()=>p&&p.spawn(),pause:K=>{d=K,u.ctx&&(K?u.ctx.suspend():u.ctx.resume())},diag:()=>`v${Ea}\uFF5C${t.gpu}\uFF5C${e.label}\uFF5C\u89E3\u6790\u5EA6\u500D\u7387 ${b?b.scale.toFixed(2):"-"}\uFF5C${Math.round(O.fps)} fps\uFF5C\u7E6A\u88FD ${O.calls} \u6B21\uFF0F${Math.round(O.tris/1e3)}k \u9762\uFF5C\u5929\u6C23${M.state.live?"\u5373\u6642":"\u96E2\u7DDA\u9810\u8A2D"}${M.lastError?"\uFF08"+M.lastError+"\uFF09":""}`});_.setLoading(.2,"\u92EA\u8A2D\u5927\u767C\u8DEF\u2026"),await new Promise(K=>setTimeout(K,0));let m=Ku(Math.min(e.aniso,r.capabilities.getMaxAnisotropy()));_.setLoading(.45,"\u84CB\u623F\u5B50\u3001\u7ACB\u96FB\u7DDA\u687F\u2026"),await new Promise(K=>setTimeout(K,0));let g=od(a,m,e);_.setLoading(.7,"\u5C0D\u6642\uFF1A\u65E5\u6708\u661F\u8FB0\u8207\u5929\u6C23\u2026"),await new Promise(K=>setTimeout(K,0));let v=new dl(a,r,e),M=new fl,y=new ml(a,e.rain);Vi("wx")&&M.setOverride(Vi("wx")),p=new bl({scene:a,camera:o,world:g,input:l,audio:u,ui:_,settings:s});let E=[];for(let K=0;K<e.lights;K++){let ht=new $r(16765600,0,36,2);a.add(ht),E.push(ht)}let w=0,x=null;if(e.post){let K=new Re(innerWidth,innerHeight,{type:Ne,samples:e.msaa});if(x=new H0(r,K),x.addPass(new W0(a,o)),e.gtao){let ht=new ba(a,o,innerWidth,innerHeight);ht.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1.2,scale:1.1,samples:12}),x.addPass(ht)}e.bloom&&x.addPass(new er(new It(innerWidth,innerHeight),.22,.55,1)),x.addPass(new Y0)}let b=new Z0(r,e,K=>{x&&x.setPixelRatio(K)});x&&x.setPixelRatio(b.scale);let R=()=>{let K=innerWidth,ht=innerHeight;r.setSize(K,ht,!1),x&&x.setSize(K,ht),o.aspect=K/ht,o.updateProjectionMatrix()};addEventListener("resize",R),R(),document.addEventListener("visibilitychange",()=>{u.ctx&&(document.hidden||d?u.ctx.suspend():u.ctx.resume())});let A=0;if(Vi("t")){let K=Date.parse(Vi("t"));isNaN(K)||(A=K-Date.now())}let D=()=>new Date(Date.now()+A),P=!0,O={fps:60,calls:0,tris:0,frames:0,ms:16},I={n:0,sum:0,done:!1},W=async()=>{await u.unlock(),f=!0,_.showHud(l.usingTouch),p.snapCamera()};_.showTitle(t,e.key,W),_.hideLoading();let Y=()=>{let K=M.state,ht=D(),X=new Date(ht.getTime()+8*36e5);_.setNow(`${String(X.getUTCHours()).padStart(2,"0")}:${String(X.getUTCMinutes()).padStart(2,"0")}\u30FB${Math.round(K.temp)}\xB0C ${pl(K.code)}\u30FB\u6FD5\u5EA6 ${Math.round(K.rh)}%\u30FBPM2.5 ${Math.round(K.pm25)}${K.live?"\uFF08\u5373\u6642\uFF09":"\uFF08\u96E2\u7DDA\u9810\u8A2D\u503C\uFF09"}`)};M.refresh().then(Y),Y(),M.timer=600;let H=performance.now(),tt=0,k=null,B=p.focus.clone();function z(K){requestAnimationFrame(z);let ht=K-H;H=K;let X=Jt(ht/1e3,.001,.05);O.ms+=(ht-O.ms)*.05,O.fps=1e3/O.ms,O.frames++;let ut=D(),mt=new Date(ut.getTime()+8*36e5),yt=mt.getUTCHours()+mt.getUTCMinutes()/60;if(d)l.take("pause")&&_.closeMenu();else{let lt=M.update(X,v.env.day>.5);if(f)k=p.update(X,v.env,lt,ut);else{let Nt=K*6e-5+.6;o.position.set(B.x+Math.cos(Nt)*15,4.2,B.z+Math.sin(Nt)*15),o.lookAt(B.x,1.2,B.z),p.update(1e-4,v.env,lt,ut),o.position.set(B.x+Math.cos(Nt)*15,4.2,B.z+Math.sin(Nt)*15),o.lookAt(B.x,1.2,B.z)}let G=v.update(ut,lt,o,X,p.focus,P);if(P=!1,g.update(X,G),y.update(X,o,lt,G.night),w-=X,w<=0){w=.4;let Nt=p.focus,Ct=g.lamps.map(V=>({l:V,d:(V.x-Nt.x)**2+(V.z-Nt.z)**2})).sort((V,$)=>V.d-$.d);E.forEach((V,$)=>{let Q=Ct[$];Q&&G.night>.25?(V.position.set(Q.l.x,Q.l.y,Q.l.z),V.intensity=420):V.intensity=0})}u.updateAmbient(X,G,lt,yt),f&&k&&(_.update(X,k),tt-=X,tt<=0&&(tt=.12,_.drawMap(k.pos.x,k.pos.z,k.heading,k.partner,k.marker,g.colliders)),l.take("pause")&&_.openMenu())}if(l.endFrame(),r.info.reset(),x?x.render(X):r.render(a,o),O.calls=r.info.render.calls,O.tris=r.info.render.triangles,f&&!d&&b.update(ht),!I.done&&O.frames>25&&(I.n++,I.sum+=ht,I.n>=70)){I.done=!0;let lt=Zu(t,I.sum/I.n);Yi.benchmark={avgMs:I.sum/I.n,recommended:lt};let G=null;try{G=sessionStorage.getItem("dajia.bench")}catch{}if(n&&!f&&!G&&Hi[lt]&&Object.keys(Hi).indexOf(lt)<Object.keys(Hi).indexOf(e.key)){try{sessionStorage.setItem("dajia.bench","1")}catch{}Zc(lt,!1),location.reload()}}Yi.ready=!0}requestAnimationFrame(z),Object.assign(Yi,{dev:t,preset:e.key,stats:O,game:p,sky:v,weather:M,world:g,settings:s,start:async()=>{document.getElementById("title").classList.remove("on"),await W()},setTime:K=>{A=Date.parse(K)-Date.now(),P=!0},setWeather:K=>{M.setOverride(K),P=!0},mount:()=>{let K=p.bike,ht=p.activeChar;ht.st.x=K.x+.8,ht.st.z=K.z,l.press("interact")},drive:(K,ht=0,X=0)=>{l.touch.throttle=K,l.touch.mx=ht,l.touch.brake=X},info:()=>({fps:O.fps,calls:O.calls,tris:O.tris,speed:p.bike.speedKmh,rpm:p.bike.rpm,gear:p.bike.gear+1,pos:[p.bike.x,p.bike.z],bond:p.bond.points,mission:p.mission.step,sunAlt:v.env.sunAlt,moonAlt:v.env.moonAlt,night:v.env.night,houses:g.houses,lamps:g.lamps.length,wx:M.state,errors:Yi.errors})}),Vi("autostart")==="1"&&Yi.start()}Jm().catch(i=>{Yi.errors.push("boot: "+(i&&i.stack||i));let t=document.getElementById("load");t&&(t.style.display="flex",t.firstElementChild.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+(i&&i.message||i)),console.error(i)});
