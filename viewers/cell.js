(()=>{var Pu=0,gc=1,Iu=2;var vc=1,Lu=2,Ni=3,Tr=0,Qt=1,Rt=2,wn=0,Fs=1,_c=2,yc=3,xc=4,Du=5,Er=100,Uu=101,Nu=102,Fu=103,Ou=104,Bu=200,zu=201,ku=202,Gu=203,Vu=204,Hu=205,Wu=206,Xu=207,ju=208,qu=209,Yu=210,Zu=211,Ju=212,Ku=213,$u=214,Ro=0,Po=1,Io=2,Os=3,Lo=4,Do=5,Uo=6,No=7,Qu=0,ed=1,td=2,tn=0,id=1,nd=2,rd=3,sd=4,ad=5,od=6,ld=7;var Mc=300,Ar=301,Hn=302,Fo=303,Oo=304,Bs=306,yn=1e3,vr=1001,za=1002,Ii=1003,cd=1004;var zs=1005;var Ht=1006,Bo=1007;var nn=1008,Sc=1008,Fi=1009,bc=1010,wc=1011,Cr=1012,zo=1013,Wn=1014,xi=1015,Rr=1016,ko=1017,Go=1018,Pr=1020,Tc=35902,hd=1021,ud=1022,zt=1023,ks=1026,Gs=1027,Vo=1028,Ho=1029,dd=1030,Ec=1031;var Ac=1033,Wo=33776,Xo=33777,jo=33778,qo=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Gc=37814,Vc=37815,Hc=37816,Wc=37817,Xc=37818,jc=37819,qc=37820,Yc=37821,Yo=36492,Zc=36494,Jc=36495,pd=36283,Kc=36284,$c=36285,Qc=36286;var is=2300,ka=2301,Oa=2302,sc=2400,ac=2401,oc=2402;var fd=3201;var md=0,gd=1,Xn="",qt="srgb",Fn="srgb-linear",ns="linear",tt="srgb";var Nn=7680;var vd=512,_d=513,yd=514,eh=515,xd=516,Md=517,Sd=518,bd=519,lc=35044,th=35048;var ih="300 es",Ki=2e3,rs=2001;var $i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,Ga=180/Math.PI;function Ir(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Dt[255&r]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[255&e]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[63&t|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[255&i]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function Zp(r,e){return(r%e+e)%e}function Rl(r,e,t){return(1-t)*r+t*e}function Xr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Gt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(u!==v||c!==d||l!==p||h!==m){let f=1-o,g=c*d+l*p+h*m+u*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,g*_);f=Math.sin(f*E)/w,o=Math.sin(o*E)/w}let x=o*_;if(c=c*f+d*x,l=l*f+p*x,h=h*f+m*x,u=u*f+v*x,f===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),d=c(i/2),p=c(n/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($h.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($h.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new A,$h=new Zt,Ne=class r{constructor(e,t,i,n,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l)}set(e,t,i,n,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=n[0],f=n[3],g=n[6],_=n[1],y=n[4],x=n[7],w=n[2],E=n[5],P=n[8];return s[0]=a*v+o*_+c*w,s[3]=a*f+o*y+c*E,s[6]=a*g+o*x+c*P,s[1]=l*v+h*_+u*w,s[4]=l*f+h*y+u*E,s[7]=l*g+h*x+u*P,s[2]=d*v+p*_+m*w,s[5]=d*f+p*y+m*E,s[8]=d*g+p*x+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(n*l-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=d*v,e[4]=(h*t-n*c)*v,e[5]=(n*s-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Ne;function nh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ss(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wd(){let r=ss("canvas");return r.style.display="block",r}var Qh={};function On(r){r in Qh||(Qh[r]=!0,console.warn(r))}function Td(r,e,t){return new Promise(function(i,n){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}},t)})}var eu=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let r={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(n,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===tt&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(n.r=gr(n.r),n.g=gr(n.g),n.b=gr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?ns:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return On("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return On("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Fn]:{primaries:e,whitePoint:i,transfer:ns,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:tt,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),r}var Ye=Jp();function Ji(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function gr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var rr,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rr===void 0&&(rr=ss("canvas")),rr.width=e.width,rr.height=e.height;let n=rr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*Ji(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ji(t[i]/255)):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ll(n[a].image)):s.push(Ll(n[a]))}else s=Ll(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ll(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Va.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $p=0,Dl=new A,Vt=class r extends $i{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ir(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yn:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yn:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=Mc,Vt.DEFAULT_ANISOTROPY=1;var st=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],v=c[2],f=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(p+1)/2,w=(g+1)/2,E=(h+d)/4,P=(u+v)/4,F=(m+f)/4;return y>x&&y>w?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=E/i,s=P/i):x>w?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=E/n,s=F/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=P/s,n=F/s),this.set(i,n,s,t),this}let _=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let n={width:e,height:t,depth:i.depth},s=new Vt(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},as=class extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),la.subVectors(this.max,jr),sr.subVectors(e.a,jr),ar.subVectors(e.b,jr),or.subVectors(e.c,jr),un.subVectors(ar,sr),dn.subVectors(or,ar),In.subVectors(sr,or);let t=[0,-un.z,un.y,0,-dn.z,dn.y,0,-In.z,In.y,un.z,0,-un.x,dn.z,0,-dn.x,In.z,0,-In.x,-un.y,un.x,0,-dn.y,dn.x,0,-In.y,In.x,0];return!!Ul(t,sr,ar,or,la)&&(t=[1,0,0,0,1,0,0,0,1],!!Ul(t,sr,ar,or,la)&&(ca.crossVectors(un,dn),t=[ca.x,ca.y,ca.z],Ul(t,sr,ar,or,la)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(gi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new A,new A,new A,new A,new A,new A,new A,new A],gi=new A,oa=new ai,sr=new A,ar=new A,or=new A,un=new A,dn=new A,In=new A,jr=new A,la=new A,ca=new A,Ln=new A;function Ul(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ln.fromArray(r,s);let o=n.x*Math.abs(Ln.x)+n.y*Math.abs(Ln.y)+n.z*Math.abs(Ln.z),c=e.dot(Ln),l=t.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qp=new ai,qr=new A,Nl=new A,oi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(qr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Nl)),this.expandByPoint(qr.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xi=new A,Fl=new A,ha=new A,pn=new A,Ol=new A,ua=new A,Bl=new A,Bn=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Fl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),pn.copy(this.origin).sub(Fl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ha),o=pn.dot(this.direction),c=-pn.dot(ha),l=pn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Fl).addScaledVector(ha,d),p}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),n=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,n=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,n=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>n?null:((o>i||i!=i)&&(i=o),(c<n||n!=n)&&(n=c),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,n,s){Ol.subVectors(t,e),ua.subVectors(i,e),Bl.crossVectors(Ol,ua);let a,o=this.direction.dot(Bl);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}pn.subVectors(this.origin,e);let c=a*this.direction.dot(ua.crossVectors(pn,ua));if(c<0)return null;let l=a*this.direction.dot(Ol.cross(pn));if(l<0||c+l>o)return null;let h=-a*pn.dot(Bl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,i,n,s,a,o,c,l,h,u,d,p,m,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,c,l,h,u,d,p,m,v,f)}set(e,t,i,n,s,a,o,c,l,h,u,d,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/lr.setFromMatrixColumn(e,0).length(),s=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,i){let n=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),fn.crossVectors(i,Xt),fn.lengthSq()===0&&(Math.abs(i.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),fn.crossVectors(i,Xt)),fn.normalize(),da.crossVectors(Xt,fn),n[0]=fn.x,n[4]=da.x,n[8]=Xt.x,n[1]=fn.y,n[5]=da.y,n[9]=Xt.y,n[2]=fn.z,n[6]=da.z,n[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],_=i[3],y=i[7],x=i[11],w=i[15],E=n[0],P=n[4],F=n[8],I=n[12],G=n[1],D=n[5],B=n[9],Y=n[13],z=n[2],Z=n[6],j=n[10],$=n[14],J=n[3],he=n[7],_e=n[11],ve=n[15];return s[0]=a*E+o*G+c*z+l*J,s[4]=a*P+o*D+c*Z+l*he,s[8]=a*F+o*B+c*j+l*_e,s[12]=a*I+o*Y+c*$+l*ve,s[1]=h*E+u*G+d*z+p*J,s[5]=h*P+u*D+d*Z+p*he,s[9]=h*F+u*B+d*j+p*_e,s[13]=h*I+u*Y+d*$+p*ve,s[2]=m*E+v*G+f*z+g*J,s[6]=m*P+v*D+f*Z+g*he,s[10]=m*F+v*B+f*j+g*_e,s[14]=m*I+v*Y+f*$+g*ve,s[3]=_*E+y*G+x*z+w*J,s[7]=_*P+y*D+x*Z+w*he,s[11]=_*F+y*B+x*j+w*_e,s[15]=_*I+y*Y+x*$+w*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-n*l*u-s*o*d+i*l*d+n*o*p-i*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-n*a*p+n*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+i*a*p+s*o*h-i*l*h)+e[15]*(-n*o*h-t*c*u+t*o*d+n*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],_=u*f*l-v*d*l+v*c*p-o*f*p-u*c*g+o*d*g,y=m*d*l-h*f*l-m*c*p+a*f*p+h*c*g-a*d*g,x=h*v*l-m*u*l+m*o*p-a*v*p-h*o*g+a*u*g,w=m*u*c-h*v*c-m*o*d+a*v*d+h*o*f-a*u*f,E=t*_+i*y+n*x+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=_*P,e[1]=(v*d*s-u*f*s-v*n*p+i*f*p+u*n*g-i*d*g)*P,e[2]=(o*f*s-v*c*s+v*n*l-i*f*l-o*n*g+i*c*g)*P,e[3]=(u*c*s-o*d*s-u*n*l+i*d*l+o*n*p-i*c*p)*P,e[4]=y*P,e[5]=(h*f*s-m*d*s+m*n*p-t*f*p-h*n*g+t*d*g)*P,e[6]=(m*c*s-a*f*s-m*n*l+t*f*l+a*n*g-t*c*g)*P,e[7]=(a*d*s-h*c*s+h*n*l-t*d*l-a*n*p+t*c*p)*P,e[8]=x*P,e[9]=(m*u*s-h*v*s-m*i*p+t*v*p+h*i*g-t*u*g)*P,e[10]=(a*v*s-m*o*s+m*i*l-t*v*l-a*i*g+t*o*g)*P,e[11]=(h*o*s-a*u*s-h*i*l+t*u*l+a*i*p-t*o*p)*P,e[12]=w*P,e[13]=(h*v*n-m*u*n+m*i*d-t*v*d-h*i*f+t*u*f)*P,e[14]=(m*o*n-a*v*n-m*i*c+t*v*c+a*i*f-t*o*f)*P,e[15]=(a*u*n-h*o*n+h*i*c-t*u*c-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,v=a*h,f=a*u,g=o*u,_=c*l,y=c*h,x=c*u,w=i.x,E=i.y,P=i.z;return n[0]=(1-(v+g))*w,n[1]=(p+x)*w,n[2]=(m-y)*w,n[3]=0,n[4]=(p-x)*E,n[5]=(1-(d+g))*E,n[6]=(f+_)*E,n[7]=0,n[8]=(m+y)*P,n[9]=(f-_)*P,n[10]=(1-(d+v))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=lr.set(n[0],n[1],n[2]).length(),a=lr.set(n[4],n[5],n[6]).length(),o=lr.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],vi.copy(this);let c=1/s,l=1/a,h=1/o;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),m,v;if(c)m=s/(a-s),v=a*s/(a-s);else if(o===Ki)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==rs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),v=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),m,v;if(c)m=1/(a-s),v=a/(a-s);else if(o===Ki)m=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==rs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),v=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new A,vi=new Fe,ef=new A(0,0,0),tf=new A(1,1,1),fn=new A,da=new A,Xt=new A,iu=new Fe,nu=new Zt,Jt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},nf=0,ru=new A,cr=new Zt,ji=new Fe,pa=new A,Yr=new A,rf=new A,sf=new Zt,su=new A(1,0,0),au=new A(0,1,0),ou=new A(0,0,1),lu={type:"added"},af={type:"removed"},hr={type:"childadded",child:null},zl={type:"childremoved",child:null},ft=class r extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new Jt,i=new Zt,n=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ne}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Yr,pa,this.up):ji.lookAt(pa,Yr,this.up),this.quaternion.setFromRotationMatrix(ji),n&&(ji.extractRotation(n.matrixWorld),cr.setFromRotationMatrix(ji),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(af),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};ft.DEFAULT_UP=new A(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new A,qi=new A,kl=new A,Yi=new A,ur=new A,dr=new A,cu=new A,Gl=new A,Vl=new A,Hl=new A,Wl=new st,Xl=new st,jl=new st,Zi=class r{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),_i.subVectors(e,t),n.cross(_i);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){_i.subVectors(n,t),qi.subVectors(i,t),kl.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(qi),c=_i.dot(kl),l=qi.dot(qi),h=qi.dot(kl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,n,s,a,o,c){return this.getBarycoord(e,t,i,n,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(e,t,i,n,s,a){return Wl.setScalar(0),Xl.setScalar(0),jl.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Wl,s.x),a.addScaledVector(Xl,s.y),a.addScaledVector(jl,s.z),a}static isFrontFacing(e,t,i,n){return _i.subVectors(i,t),qi.subVectors(e,t),_i.cross(qi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),.5*_i.cross(qi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;ur.subVectors(n,i),dr.subVectors(s,i),Gl.subVectors(e,i);let c=ur.dot(Gl),l=dr.dot(Gl);if(c<=0&&l<=0)return t.copy(i);Vl.subVectors(e,n);let h=ur.dot(Vl),u=dr.dot(Vl);if(h>=0&&u<=h)return t.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(ur,a);Hl.subVectors(e,s);let p=ur.dot(Hl),m=dr.dot(Hl);if(m>=0&&p<=m)return t.copy(s);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(dr,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return cu.subVectors(s,n),o=(u-h)/(u-h+(p-m)),t.copy(n).addScaledVector(cu,o);let g=1/(f+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},fa={h:0,s:0,l:0};function ql(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ye.workingColorSpace){if(e=Zp(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ql(a,s,e+1/3),this.g=ql(a,s,e),this.b=ql(a,s,e-1/3)}return Ye.colorSpaceToWorking(this,n),this}setStyle(e,t=qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Ed[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ye.workingToColorSpace(Ut.copy(this),e),65536*Math.round(Ge(255*Ut.r,0,255))+256*Math.round(Ge(255*Ut.g,0,255))+Math.round(Ge(255*Ut.b,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Ut.copy(this),t);let i=Ut.r,n=Ut.g,s=Ut.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=qt){Ye.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,i=Ut.g,n=Ut.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(fa);let i=Rl(mn.h,fa.h,t),n=Rl(mn.s,fa.s,t),s=Rl(mn.l,fa.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Re;Re.NAMES=Ed;var of=0,Di=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},s0=lf();function lf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[256|c]=32768,n[c]=24,n[256|c]=24):l<-14?(i[c]=1024>>-l-14,i[256|c]=1024>>-l-14|32768,n[c]=-l-1,n[256|c]=-l-1):l<=15?(i[c]=l+15<<10,i[256|c]=l+15<<10|32768,n[c]=13,n[256|c]=13):l<128?(i[c]=31744,i[256|c]=64512,n[c]=24,n[256|c]=24):(i[c]=31744,i[256|c]=64512,n[c]=13,n[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var vt=new A,ma=new ne,cf=0,yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lc,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var ls=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cs=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var we=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},hf=0,si=new Fe,Yl=new ft,pr=new A,jt=new ai,Zr=new ai,Tt=new A,$e=class r extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?cs:ls)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(jt.min,Zr.min),jt.expandByPoint(Tt),Tt.addVectors(jt.max,Zr.max),jt.expandByPoint(Tt)):(jt.expandByPoint(Zr.min),jt.expandByPoint(Zr.max))}jt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tt.fromBufferAttribute(o,l),c&&(pr.fromBufferAttribute(e,l),Tt.add(pr)),n=Math.max(n,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<i.count;F++)o[F]=new A,c[F]=new A;let l=new A,h=new A,u=new A,d=new ne,p=new ne,m=new ne,v=new A,f=new A;function g(F,I,G){l.fromBufferAttribute(i,F),h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,G),d.fromBufferAttribute(s,F),p.fromBufferAttribute(s,I),m.fromBufferAttribute(s,G),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(D),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(D),o[F].add(v),o[I].add(v),o[G].add(v),c[F].add(f),c[I].add(f),c[G].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let F=0,I=_.length;F<I;++F){let G=_[F],D=G.start;for(let B=D,Y=D+G.count;B<Y;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new A,x=new A,w=new A,E=new A;function P(F){w.fromBufferAttribute(n,F),E.copy(w);let I=o[F];y.copy(I),y.sub(w.multiplyScalar(w.dot(I))).normalize(),x.crossVectors(E,I);let G=x.dot(c[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,G)}for(let F=0,I=_.length;F<I;++F){let G=_[F],D=G.start;for(let B=D,Y=D+G.count;B<Y;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let v=0,f=c.length;v<f;v++){p=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=e(n[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(n[c]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new Fe,Dn=new Bn,ga=new oi,uu=new A,va=new A,_a=new A,ya=new A,Zl=new A,xa=new A,du=new A,Ma=new A,nt=class extends ft{constructor(e=new $e,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Zl.fromBufferAttribute(u,e),a?xa.addScaledVector(Zl,h):xa.addScaledVector(Zl.sub(t),h))}t.add(xa)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),Dn.copy(e.ray).recast(e.near),ga.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(ga,uu)===null||Dn.origin.distanceToSquared(uu)>(e.far-e.near)**2))return;hu.copy(s).invert(),Dn.copy(e.ray).applyMatrix4(hu),i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Dn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=Sa(this,g,e,i,l,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)n=Sa(this,a,e,i,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let f=d[m],g=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=Sa(this,g,e,i,l,h,u,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);m<v;m+=3)n=Sa(this,a,e,i,l,h,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function Sa(r,e,t,i,n,s,a,o,c,l){r.getVertexPosition(o,va),r.getVertexPosition(c,_a),r.getVertexPosition(l,ya);let h=(function(u,d,p,m,v,f,g,_){let y;if(y=d.side===1?m.intersectTriangle(g,f,v,!0,_):m.intersectTriangle(v,f,g,d.side===0,_),y===null)return null;Ma.copy(_),Ma.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(Ma);return x<p.near||x>p.far?null:{distance:x,point:Ma.clone(),object:u}})(r,e,t,i,va,_a,ya,du);if(h){let u=new A;Zi.getBarycoord(du,va,_a,ya,u),n&&(h.uv=Zi.getInterpolatedAttribute(n,o,c,l,u,new ne)),s&&(h.uv1=Zi.getInterpolatedAttribute(s,o,c,l,u,new ne)),a&&(h.normal=Zi.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};Zi.getNormal(va,_a,ya,d.normal),h.face=d,h.barycoord=u}return h}var zn=class r extends $e{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(v,f,g,_,y,x,w,E,P,F,I){let G=x/P,D=w/F,B=x/2,Y=w/2,z=E/2,Z=P+1,j=F+1,$=0,J=0,he=new A;for(let _e=0;_e<j;_e++){let ve=_e*D-Y;for(let Q=0;Q<Z;Q++){let ae=Q*G-B;he[v]=ae*_,he[f]=ve*y,he[g]=z,l.push(he.x,he.y,he.z),he[v]=0,he[f]=0,he[g]=E>0?1:-1,h.push(he.x,he.y,he.z),u.push(Q/P),u.push(1-_e/F),$+=1}}for(let _e=0;_e<F;_e++)for(let ve=0;ve<P;ve++){let Q=d+ve+Z*_e,ae=d+ve+Z*(_e+1),ge=d+(ve+1)+Z*(_e+1),oe=d+(ve+1)+Z*_e;c.push(Q,ae,oe),c.push(ae,ge,oe),J+=6}o.addGroup(p,J,I),p+=J,d+=$}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Nt(r){let e={};for(let t=0;t<r.length;t++){let i=jn(r[t]);for(let n in i)e[n]=i[n]}return e}function rh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Ad={clone:jn,merge:Nt},Ct=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yr=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new A,pu=new ne,fu=new ne,_t=class extends yr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ga*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ba*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ga*Math.atan(Math.tan(.5*Ba*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,pu,fu),t.subVectors(fu,pu)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ba*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,Xa=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new _t(fr,1,e,t);n.layers=this.layers,this.add(n);let s=new _t(fr,1,e,t);s.layers=this.layers,this.add(s);let a=new _t(fr,1,e,t);a.layers=this.layers,this.add(a);let o=new _t(fr,1,e,t);o.layers=this.layers,this.add(o);let c=new _t(fr,1,e,t);c.layers=this.layers,this.add(c);let l=new _t(fr,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==rs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,c),e.setRenderTarget(i,4,n),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},hs=class extends Vt{constructor(e=[],t=301,i,n,s,a,o,c,l,h){super(e,t,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new hs(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zn(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new nt(n,s),o=t.minFilter;return t.minFilter===nn&&(t.minFilter=Ht),new Xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},yi=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},us=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qi=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var a0=new A;var o0=new A,l0=new A,c0=new A,h0=new ne,u0=new ne,d0=new Fe,p0=new A,f0=new A,m0=new A,g0=new ne,v0=new ne,_0=new ne;var y0=new A,x0=new A;var M0=new A,S0=new st,b0=new st,w0=new A,T0=new Fe,E0=new A,A0=new oi,C0=new Fe,R0=new Bn;var xn=class extends Vt{constructor(e=null,t=1,i=1,n,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},P0=new Fe,I0=new Fe;var ds=class extends yt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new Fe,mu=new Fe,ba=[],gu=new ai,df=new Fe,Jr=new nt,Kr=new oi,ps=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),gu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),Kr.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,mr),mu.multiplyMatrices(i,mr),Jr.matrixWorld=mu,Jr.raycast(e,ba);for(let a=0,o=ba.length;a<o;a++){let c=ba[a];c.instanceId=s,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(n*this.count),n,this.count,Vo,xi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jl=new A,pf=new A,ff=new Ne,Ri=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Jl.subVectors(i,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ff.getNormalMatrix(e),n=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Un=new oi,mf=new ne(.5,.5),wa=new A,Mn=class{constructor(e=new Ri,t=new Ri,i=new Ri,n=new Ri,s=new Ri,a=new Ri){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],v=s[9],f=s[10],g=s[11],_=s[12],y=s[13],x=s[14],w=s[15];if(n[0].setComponents(l-a,p-h,g-m,w-_).normalize(),n[1].setComponents(l+a,p+h,g+m,w+_).normalize(),n[2].setComponents(l+o,p+u,g+v,w+y).normalize(),n[3].setComponents(l-o,p-u,g-v,w-y).normalize(),i)n[4].setComponents(c,d,f,x).normalize(),n[5].setComponents(l-c,p-d,g-f,w-x).normalize();else if(n[4].setComponents(l-c,p-d,g-f,w-x).normalize(),t===Ki)n[5].setComponents(l+c,p+d,g+f,w+x).normalize();else{if(t!==rs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(c,d,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(e){Un.center.set(0,0,0);let t=mf.distanceTo(e.center);return Un.radius=.7071067811865476+t,Un.applyMatrix4(e.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(wa.x=n.normal.x>0?e.max.x:e.min.x,wa.y=n.normal.y>0?e.max.y:e.min.y,wa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ai=new Fe,Ci=new Mn,qa=class r{constructor(){this.coordinateSystem=Ki}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ai.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,n.coordinateSystem,n.reversedDepth),Ci.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ai.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,n.coordinateSystem,n.reversedDepth),Ci.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ai.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,n.coordinateSystem,n.reversedDepth),Ci.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ai.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,n.coordinateSystem,n.reversedDepth),Ci.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(Ai.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ci.setFromProjectionMatrix(Ai,n.coordinateSystem,n.reversedDepth),Ci.containsPoint(e))return!0}return!1}clone(){return new r}};var cc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},L0=new Fe,D0=new Re(1,1,1),U0=new Mn,N0=new qa,F0=new ai,O0=new oi,B0=new A,z0=new A,k0=new A,G0=new cc,V0=new nt;var kn=class extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new A,Za=new A,vu=new Fe,$r=new Bn,Ta=new oi,Kl=new A,_u=new A,fs=class extends ft{constructor(e=new $e,t=new kn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Ya.fromBufferAttribute(t,n-1),Za.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Ya.distanceTo(Za);e.setAttribute("lineDistance",new we(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(n),Ta.radius+=s,e.ray.intersectsSphere(Ta)===!1)return;vu.copy(n).invert(),$r.copy(e.ray).applyMatrix4(vu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,v=p-1;m<v;m+=l){let f=h.getX(m),g=h.getX(m+1),_=Ea(this,e,$r,c,f,g,m);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(p-1),v=h.getX(d),f=Ea(this,e,$r,c,m,v,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p-1;m<v;m+=l){let f=Ea(this,e,$r,c,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=Ea(this,e,$r,c,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Ea(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(Ya.fromBufferAttribute(o,n),Za.fromBufferAttribute(o,s),t.distanceSqToSegment(Ya,Za,Kl,_u)>i)return;Kl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Kl);return c<e.near||c>e.far?void 0:{distance:c,point:_u.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var H0=new A,W0=new A;var ms=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ja=class extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new Fe,hc=new Bn,Aa=new oi,Ca=new A,gs=class extends ft{constructor(e=new $e,t=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(n),Aa.radius+=s,e.ray.intersectsSphere(Aa)===!1)return;yu.copy(n).invert(),hc.copy(e.ray).applyMatrix4(yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);Ca.fromBufferAttribute(h,p),xu(Ca,p,c,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Ca.fromBufferAttribute(h,u),xu(Ca,u,c,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function xu(r,e,t,i,n,s,a){let o=hc.distanceSqToPoint(r);if(o<t){let c=new A;hc.closestPointToPoint(r,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vs=class extends Vt{constructor(e,t,i=1014,n,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==ks&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ka=class r extends $e{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*i+s,v=n+1,f=new A,g=new A;for(let _=0;_<=m;_++){let y=0,x=0,w=0,E=0;if(_<=i){let I=_/i,G=I*Math.PI/2;x=-h-e*Math.cos(G),w=e*Math.sin(G),E=-e*Math.cos(G),y=I*u}else if(_<=i+s){let I=(_-i)/s;x=I*t-h,w=e,E=0,y=u+I*d}else{let I=(_-i-s)/i,G=I*Math.PI/2;x=h+e*Math.sin(G),w=e*Math.cos(G),E=e*Math.sin(G),y=u+d+I*u}let P=Math.max(0,Math.min(1,y/p)),F=0;_===0?F=.5/n:_===m&&(F=-.5/n);for(let I=0;I<=n;I++){let G=I/n,D=G*Math.PI*2,B=Math.sin(D),Y=Math.cos(D);g.x=-w*Y,g.y=x,g.z=w*B,o.push(g.x,g.y,g.z),f.set(-w*Y,E,w*B),f.normalize(),c.push(f.x,f.y,f.z),l.push(G+F,P)}if(_>0){let I=(_-1)*v;for(let G=0;G<n;G++){let D=I+G,B=I+G+1,Y=_*v+G,z=_*v+G+1;a.push(D,B,Y),a.push(B,z,Y)}}}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$a=class r extends $e{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new A,h=new ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class r extends $e{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,v=[],f=i/2,g=0;function _(y){let x=m,w=new ne,E=new A,P=0,F=y===!0?e:t,I=y===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,f*I,0),d.push(0,I,0),p.push(.5,.5),m++;let G=m;for(let D=0;D<=n;D++){let B=D/n*c+o,Y=Math.cos(B),z=Math.sin(B);E.x=F*z,E.y=f*I,E.z=F*Y,u.push(E.x,E.y,E.z),d.push(0,I,0),w.x=.5*Y+.5,w.y=.5*z*I+.5,p.push(w.x,w.y),m++}for(let D=0;D<n;D++){let B=x+D,Y=G+D;y===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),P+=3}l.addGroup(g,P,y===!0?1:2),g+=P}(function(){let y=new A,x=new A,w=0,E=(t-e)/i;for(let P=0;P<=s;P++){let F=[],I=P/s,G=I*(t-e)+e;for(let D=0;D<=n;D++){let B=D/n,Y=B*c+o,z=Math.sin(Y),Z=Math.cos(Y);x.x=G*z,x.y=-I*i+f,x.z=G*Z,u.push(x.x,x.y,x.z),y.set(z,E,Z).normalize(),d.push(y.x,y.y,y.z),p.push(B,1-I),F.push(m++)}v.push(F)}for(let P=0;P<n;P++)for(let F=0;F<s;F++){let I=v[F][P],G=v[F+1][P],D=v[F+1][P+1],B=v[F][P+1];(e>0||F!==0)&&(h.push(I,G,B),w+=3),(t>0||F!==s-1)&&(h.push(G,D,B),w+=3)}l.addGroup(g,w,0),g+=w})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class r extends en{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sn=class r extends $e{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(p,m,v,f){let g=f+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let x=p.clone().lerp(v,y/g),w=m.clone().lerp(v,y/g),E=g-y;for(let P=0;P<=E;P++)_[y][P]=P===0&&y===g?x:x.clone().lerp(w,P/E)}for(let y=0;y<g;y++)for(let x=0;x<2*(g-y)-1;x++){let w=Math.floor(x/2);x%2==0?(c(_[y][w+1]),c(_[y+1][w]),c(_[y][w])):(c(_[y][w+1]),c(_[y+1][w+1]),c(_[y+1][w]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let v=3*p;m.x=e[v+0],m.y=e[v+1],m.z=e[v+2]}function h(p,m,v,f){f<0&&p.x===1&&(a[m]=p.x-1),v.x===0&&v.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new A,v=new A,f=new A;for(let g=0;g<t.length;g+=3)l(t[g+0],m),l(t[g+1],v),l(t[g+2],f),o(m,v,f,p)})(n),(function(p){let m=new A;for(let v=0;v<s.length;v+=3)m.x=s[v+0],m.y=s[v+1],m.z=s[v+2],m.normalize().multiplyScalar(p),s[v+0]=m.x,s[v+1]=m.y,s[v+2]=m.z})(i),(function(){let p=new A;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let v=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(v,1-f)}(function(){let m=new A,v=new A,f=new A,g=new A,_=new ne,y=new ne,x=new ne;for(let w=0,E=0;w<s.length;w+=9,E+=6){m.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),f.set(s[w+6],s[w+7],s[w+8]),_.set(a[E+0],a[E+1]),y.set(a[E+2],a[E+3]),x.set(a[E+4],a[E+5]),g.copy(m).add(v).add(f).divideScalar(3);let P=u(g);h(_,E+0,m,P),h(y,E+2,v,P),h(x,E+4,f,P)}})(),(function(){for(let m=0;m<a.length;m+=6){let v=a[m+0],f=a[m+2],g=a[m+4],_=Math.max(v,f,g),y=Math.min(v,f,g);_>.9&&y<.1&&(v<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Qa=class r extends Sn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ra=new A,Pa=new A,$l=new A,Ia=new Zi,eo=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Ba*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:f,c:g}=Ia;if(v.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Ia.getNormal($l),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],w=u[y],E=Ia[h[_]],P=Ia[h[y]],F=`${x}_${w}`,I=`${w}_${x}`;I in d&&d[I]?($l.dot(d[I].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(P.x,P.y,P.z)),d[I]=null):F in d||(d[F]={index0:l[_],index1:l[y],normal:$l.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:f}=d[m];Ra.fromBufferAttribute(o,v),Pa.fromBufferAttribute(o,f),p.push(Ra.x,Ra.y,Ra.z),p.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new we(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,l=s-1;for(;c<=l;)if(n=Math.floor(c+(l-c)/2),o=i[n]-a,o<0)c=n+1;else{if(!(o>0)){l=n;break}l=n-1}if(n=l,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),c=t||(a.isVector2?new ne:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,n=[],s=[],a=[],o=new A,c=new Fe;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ge(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Ge(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Kt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends Mr{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let r=0,e=0,t=0,i=0;function n(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){n(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var La=new A,Ql=new sh,ec=new sh,tc=new sh,Sr=class extends Kt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=n[(l-1)%s]:(La.subVectors(n[0],n[1]).add(n[0]),o=La);let u=n[l%s],d=n[(l+1)%s];if(this.closed||l+2<s?c=n[(l+2)%s]:(La.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=La),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Ql.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,v,f),ec.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,v,f),tc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,v,f)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),ec.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),tc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return i.set(Ql.calc(h),ec.calc(h),tc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function es(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function ts(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ys=class extends Kt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ts(e,n.x,s.x,a.x,o.x),ts(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends Kt{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ts(e,n.x,s.x,a.x,o.x),ts(e,n.y,s.y,a.y,o.y),ts(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xs=class extends Kt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Kt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends Kt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(es(e,n.x,s.x,a.x),es(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Kt{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(es(e,n.x,s.x,a.x),es(e,n.y,s.y,a.y),es(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Mu(o,c.x,l.x,h.x,u.x),Mu(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:Sr,CubicBezierCurve:ys,CubicBezierCurve3:io,EllipseCurve:Mr,LineCurve:xs,LineCurve3:no,QuadraticBezierCurve:Ms,QuadraticBezierCurve3:Ss,SplineCurve:bs}),so=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ro[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ro[n.type]().fromJSON(n))}return this}},ws=class extends so{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xs(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Ms(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ys(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,n,s,a,o,c),this}absellipse(e,t,i,n,s,a,o,c){let l=new Mr(e,t,i,n,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends ws{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ws().fromJSON(n))}return this}};function gf(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Su(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(i&&(s=(function(h,u,d,p){let m=[];for(let v=0,f=u.length;v<f;v++){let g=Su(h,u[v]*p,v<f-1?u[v+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),m.push(wf(g))}m.sort(Mf);for(let v=0;v<m.length;v++)d=Sf(m[v],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Es(s,a,t,o,c,l,0),a}function Su(r,e,t,i,n){let s;if(n===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=bu(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=bu(a/i|0,r[a],r[a+1],s);return s&&br(s,s.next)&&(Cs(s),s=s.next),s}function Gn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!br(i,i.next)&&ht(i.prev,i,i.next)!==0)i=i.next;else{if(Cs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Es(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=uc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,v=1;do{let f,g=p;p=null;let _=null;for(m=0;g;){m++;let y=g,x=0;for(let E=0;E<v&&(x++,y=y.nextZ,y);E++);let w=v;for(;x>0||w>0&&y;)x!==0&&(w===0||!y||g.z<=y.z)?(f=g,g=g.nextZ,x--):(f=y,y=y.nextZ,w--),_?_.nextZ=f:p=f,f.prevZ=_,_=f;g=y}_.nextZ=null,v*=2}while(m>1)})(d)})(r,i,n,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?_f(r,i,n,s):vf(r))e.push(c.i,r.i,l.i),Cs(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Es(r=yf(Gn(r),e),e,t,i,n,s,2):a===2&&xf(r,e,t,i,n,s):Es(Gn(r),e,t,i,n,s,1);break}}}function vf(r){let e=r.prev,t=r,i=r.next;if(ht(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(n,s,a),u=Math.min(o,c,l),d=Math.max(n,s,a),p=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Qr(n,o,s,c,a,l,m.x,m.y)&&ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _f(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ht(n,s,a)>=0)return!1;let o=n.x,c=s.x,l=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(h,u,d),v=Math.max(o,c,l),f=Math.max(h,u,d),g=uc(p,m,e,t,i),_=uc(v,f,e,t,i),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Qr(o,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&Qr(o,h,c,u,l,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Qr(o,h,c,u,l,d,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&Qr(o,h,c,u,l,d,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function yf(r,e){let t=r;do{let i=t.prev,n=t.next.next;!br(i,n)&&Rd(i,t,t.next,n)&&As(i,n)&&As(n,i)&&(e.push(i.i,t.i,n.i),Cs(t),Cs(t.next),t=r=n),t=t.next}while(t!==r);return Gn(t)}function xf(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tf(a,o)){let c=Pd(a,o);return a=Gn(a,a.next),c=Gn(c,c.next),Es(a,e,t,i,n,s,0),void Es(c,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Mf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Sf(r,e){let t=(function(n,s){let a=s,o=n.x,c=n.y,l,h=-1/0;if(br(n,a))return a;do{if(br(n,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let v=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>h&&(h=v,l=a.x<a.next.x?a:a.next,v===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Cd(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let v=Math.abs(c-a.y)/(o-a.x);As(a,n)&&(v<m||v===m&&(a.x>l.x||a.x===l.x&&bf(l,a)))&&(l=a,m=v)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let i=Pd(t,r);return Gn(i,i.next),Gn(t,t.next)}function bf(r,e){return ht(r.prev,r,e.prev)<0&&ht(e.next,r,r.next)<0}function uc(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function wf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cd(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Qr(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Cd(r,e,t,i,n,s,a,o)}function Tf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Rd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(As(r,e)&&As(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(ht(r.prev,r,e.prev)||ht(r,e.prev,e))||br(r,e)&&ht(r.prev,r,r.next)>0&&ht(e.prev,e,e.next)>0)}function ht(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function br(r,e){return r.x===e.x&&r.y===e.y}function Rd(r,e,t,i){let n=Ua(ht(r,e,t)),s=Ua(ht(r,e,i)),a=Ua(ht(t,i,r)),o=Ua(ht(t,i,e));return n!==s&&a!==o||!(n!==0||!Da(r,t,e))||!(s!==0||!Da(r,i,e))||!(a!==0||!Da(t,r,i))||!(o!==0||!Da(t,e,i))}function Da(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ua(r){return r>0?1:r<0?-1:0}function As(r,e){return ht(r.prev,r,r.next)<0?ht(r,e,r.next)>=0&&ht(r,r.prev,e)>=0:ht(r,e,r.prev)<0||ht(r,r.next,e)<0}function Pd(r,e){let t=dc(r.i,r.x,r.y),i=dc(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function bu(r,e,t,i){let n=dc(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Cs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function dc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var pc=class{static triangulate(e,t,i=2){return gf(e,t,i)}},Pi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];wu(e),Tu(i,e);let a=e.length;t.forEach(wu);for(let c=0;c<t.length;c++)n.push(a),a+=t[c].length,Tu(i,t[c]);let o=pc.triangulate(i,n);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function wu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ao=class r extends $e{constructor(e=new Ts([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ef,y,x,w,E,P,F=!1;g&&(y=g.getSpacedPoints(h),F=!0,d=!1,x=g.computeFrenetFrames(h,!1),w=new A,E=new A,P=new A),d||(f=0,p=0,m=0,v=0);let I=o.extractPoints(l),G=I.shape,D=I.holes;if(!Pi.isClockWise(G)){G=G.reverse();for(let L=0,M=D.length;L<M;L++){let T=D[L];Pi.isClockWise(T)&&(D[L]=T.reverse())}}function B(L){let M=10000000000000001e-36,T=L[0];for(let N=1;N<=L.length;N++){let R=N%L.length,q=L[R],k=q.x-T.x,V=q.y-T.y,se=k*k+V*V,pe=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(T.x),Math.abs(T.y));se<=M*pe*pe?(L.splice(R,1),N--):T=q}}B(G),D.forEach(B);let Y=D.length,z=G;for(let L=0;L<Y;L++){let M=D[L];G=G.concat(M)}function Z(L,M,T){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(M,T)}let j=G.length;function $(L,M,T){let N,R,q,k=L.x-M.x,V=L.y-M.y,se=T.x-L.x,pe=T.y-L.y,te=k*k+V*V,ye=k*pe-V*se;if(Math.abs(ye)>Number.EPSILON){let Se=Math.sqrt(te),Ee=Math.sqrt(se*se+pe*pe),je=M.x-V/Se,Je=M.y+k/Se,Ke=((T.x-pe/Ee-je)*pe-(T.y+se/Ee-Je)*se)/(k*pe-V*se);N=je+k*Ke-L.x,R=Je+V*Ke-L.y;let fe=N*N+R*R;if(fe<=2)return new ne(N,R);q=Math.sqrt(fe/2)}else{let Se=!1;k>Number.EPSILON?se>Number.EPSILON&&(Se=!0):k<-Number.EPSILON?se<-Number.EPSILON&&(Se=!0):Math.sign(V)===Math.sign(pe)&&(Se=!0),Se?(N=-V,R=k,q=Math.sqrt(te)):(N=k,R=V,q=Math.sqrt(te/2))}return new ne(N/q,R/q)}let J=[];for(let L=0,M=z.length,T=M-1,N=L+1;L<M;L++,T++,N++)T===M&&(T=0),N===M&&(N=0),J[L]=$(z[L],z[T],z[N]);let he=[],_e,ve,Q=J.concat();for(let L=0,M=Y;L<M;L++){let T=D[L];_e=[];for(let N=0,R=T.length,q=R-1,k=N+1;N<R;N++,q++,k++)q===R&&(q=0),k===R&&(k=0),_e[N]=$(T[N],T[q],T[k]);he.push(_e),Q=Q.concat(_e)}if(f===0)ve=Pi.triangulateShape(z,D);else{let L=[],M=[];for(let T=0;T<f;T++){let N=T/f,R=p*Math.cos(N*Math.PI/2),q=m*Math.sin(N*Math.PI/2)+v;for(let k=0,V=z.length;k<V;k++){let se=Z(z[k],J[k],q);Ae(se.x,se.y,-R),N===0&&L.push(se)}for(let k=0,V=Y;k<V;k++){let se=D[k];_e=he[k];let pe=[];for(let te=0,ye=se.length;te<ye;te++){let Se=Z(se[te],_e[te],q);Ae(Se.x,Se.y,-R),N===0&&pe.push(Se)}N===0&&M.push(pe)}}ve=Pi.triangulateShape(L,M)}let ae=ve.length,ge=m+v;for(let L=0;L<j;L++){let M=d?Z(G[L],Q[L],ge):G[L];F?(E.copy(x.normals[0]).multiplyScalar(M.x),w.copy(x.binormals[0]).multiplyScalar(M.y),P.copy(y[0]).add(E).add(w),Ae(P.x,P.y,P.z)):Ae(M.x,M.y,0)}for(let L=1;L<=h;L++)for(let M=0;M<j;M++){let T=d?Z(G[M],Q[M],ge):G[M];F?(E.copy(x.normals[L]).multiplyScalar(T.x),w.copy(x.binormals[L]).multiplyScalar(T.y),P.copy(y[L]).add(E).add(w),Ae(P.x,P.y,P.z)):Ae(T.x,T.y,u/h*L)}for(let L=f-1;L>=0;L--){let M=L/f,T=p*Math.cos(M*Math.PI/2),N=m*Math.sin(M*Math.PI/2)+v;for(let R=0,q=z.length;R<q;R++){let k=Z(z[R],J[R],N);Ae(k.x,k.y,u+T)}for(let R=0,q=D.length;R<q;R++){let k=D[R];_e=he[R];for(let V=0,se=k.length;V<se;V++){let pe=Z(k[V],_e[V],N);F?Ae(pe.x,pe.y+y[h-1].y,y[h-1].x+T):Ae(pe.x,pe.y,u+T)}}}function oe(L,M){let T=L.length;for(;--T>=0;){let N=T,R=T-1;R<0&&(R=L.length-1);for(let q=0,k=h+2*f;q<k;q++){let V=j*q,se=j*(q+1);C(M+N+V,M+R+V,M+R+se,M+N+se)}}}function Ae(L,M,T){c.push(L),c.push(M),c.push(T)}function re(L,M,T){S(L),S(M),S(T);let N=n.length/3,R=_.generateTopUV(i,n,N-3,N-2,N-1);O(R[0]),O(R[1]),O(R[2])}function C(L,M,T,N){S(L),S(M),S(N),S(M),S(T),S(N);let R=n.length/3,q=_.generateSideWallUV(i,n,R-6,R-3,R-2,R-1);O(q[0]),O(q[1]),O(q[3]),O(q[1]),O(q[2]),O(q[3])}function S(L){n.push(c[3*L+0]),n.push(c[3*L+1]),n.push(c[3*L+2])}function O(L){s.push(L.x),s.push(L.y)}(function(){let L=n.length/3;if(d){let M=0,T=j*M;for(let N=0;N<ae;N++){let R=ve[N];re(R[2]+T,R[1]+T,R[0]+T)}M=h+2*f,T=j*M;for(let N=0;N<ae;N++){let R=ve[N];re(R[0]+T,R[1]+T,R[2]+T)}}else{for(let M=0;M<ae;M++){let T=ve[M];re(T[2],T[1],T[0])}for(let M=0;M<ae;M++){let T=ve[M];re(T[0]+j*h,T[1]+j*h,T[2]+j*h)}}i.addGroup(L,n.length/3-L,0)})(),(function(){let L=n.length/3,M=0;oe(z,M),M+=z.length;for(let T=0,N=D.length;T<N;T++){let R=D[T];oe(R,M),M+=R.length}i.addGroup(L,n.length/3-L,1)})()}this.setAttribute("position",new we(n,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ro[n.type]().fromJSON(n)),new r(i,e.options)}},Ef={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],l=e[3*n],h=e[3*n+1];return[new ne(s,a),new ne(o,c),new ne(l,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],v=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new ne(a,1-c),new ne(l,1-u),new ne(d,1-m),new ne(v,1-g)]:[new ne(o,1-c),new ne(h,1-u),new ne(p,1-m),new ne(f,1-g)]}},oo=class r extends Sn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},lo=class r extends $e{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Ge(n,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new A,d=new ne,p=new A,m=new A,v=new A,f=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(m)}for(let _=0;_<=t;_++){let y=i+_*h*n,x=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*w,a.push(u.x,u.y,u.z),d.x=_/t,d.y=E/(e.length-1),o.push(d.x,d.y);let P=c[3*E+0]*x,F=c[3*E+1],I=c[3*E+0]*w;l.push(P,F,I)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,w=x,E=x+e.length,P=x+e.length+1,F=x+1;s.push(w,E,F),s.push(P,F,E)}this.setIndex(s),this.setAttribute("position",new we(a,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},co=class r extends Sn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},bn=class r extends $e{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*d-a;for(let y=0;y<l;y++){let x=y*u-s;m.push(x,-_,0),v.push(0,0,1),f.push(y/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let y=_+l*g,x=_+l*(g+1),w=_+1+l*(g+1),E=_+1+l*g;p.push(y,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ho=class r extends $e{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new A,m=new ne;for(let v=0;v<=n;v++){for(let f=0;f<=i;f++){let g=s+f/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<n;v++){let f=v*(i+1);for(let g=0;g<i;g++){let _=g+f,y=_,x=_+i+1,w=_+i+2,E=_+1;o.push(y,x,E),o.push(x,w,E)}}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},uo=class r extends $e{constructor(e=new Ts([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Pi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let _=m[f];Pi.isClockWise(_)===!0&&(m[f]=_.reverse())}let v=Pi.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let _=m[f];p=p.concat(_)}for(let f=0,g=p.length;f<g;f++){let _=p[f];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,g=v.length;f<g;f++){let _=v[f],y=_[0]+u,x=_[1]+u,w=_[2]+u;i.push(y,x,w),c+=3}}this.setIndex(i),this.setAttribute("position",new we(n,3)),this.setAttribute("normal",new we(s,3)),this.setAttribute("uv",new we(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},$t=class r extends $e{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let _=[],y=g/i,x=0;g===0&&a===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(n+E*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(n+E*s)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(E+x,1-y),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],w=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&p.push(y,x,E),(g!==i-1||c<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},po=class r extends Sn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fo=class r extends $e{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let v=m/n*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(v),u.y=(e+t*Math.cos(f))*Math.sin(v),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/n),l.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let v=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,g=(n+1)*(p-1)+m,_=(n+1)*p+m;a.push(v,f,_),a.push(f,g,_)}this.setIndex(a),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mo=class r extends $e{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],c=[],l=[],h=[],u=new A,d=new A,p=new A,m=new A,v=new A,f=new A,g=new A;for(let y=0;y<=i;++y){let x=y/i*s*Math.PI*2;_(x,s,a,e,p),_(x+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let w=0;w<=n;++w){let E=w/n*Math.PI*2,P=-t*Math.cos(E),F=t*Math.sin(E);u.x=p.x+(P*g.x+F*v.x),u.y=p.y+(P*g.y+F*v.y),u.z=p.z+(P*g.z+F*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(y/i),h.push(w/n)}}for(let y=1;y<=i;y++)for(let x=1;x<=n;x++){let w=(n+1)*(y-1)+(x-1),E=(n+1)*y+(x-1),P=(n+1)*y+x,F=(n+1)*(y-1)+x;o.push(w,E,F),o.push(E,P,F)}function _(y,x,w,E,P){let F=Math.cos(y),I=Math.sin(y),G=w/x*y,D=Math.cos(G);P.x=E*(2+D)*.5*F,P.y=E*(2+D)*I*.5,P.z=E*Math.sin(G)*.5}this.setIndex(o),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},wr=class r extends $e{constructor(e=new Ss(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new ne,h=new A,u=[],d=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=a.normals[f],_=a.binormals[f];for(let y=0;y<=n;y++){let x=y/n*Math.PI*2,w=Math.sin(x),E=-Math.cos(x);c.x=E*g.x+w*_.x,c.y=E*g.y+w*_.y,c.z=E*g.z+w*_.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=n;g++)l.x=f/t,l.y=g/n,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=n;g++){let _=(n+1)*(f-1)+(g-1),y=(n+1)*f+(g-1),x=(n+1)*f+g,w=(n+1)*(f-1)+g;m.push(_,y,w),m.push(y,x,w)}})()})(),this.setIndex(m),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},go=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Eu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Eu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new we(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Eu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var X0=Object.freeze({__proto__:null,BoxGeometry:zn,CapsuleGeometry:Ka,CircleGeometry:$a,ConeGeometry:_s,CylinderGeometry:en,DodecahedronGeometry:Qa,EdgesGeometry:eo,ExtrudeGeometry:ao,IcosahedronGeometry:oo,LatheGeometry:lo,OctahedronGeometry:co,PlaneGeometry:bn,PolyhedronGeometry:Sn,RingGeometry:ho,ShapeGeometry:uo,SphereGeometry:$t,TetrahedronGeometry:po,TorusGeometry:fo,TorusKnotGeometry:mo,TubeGeometry:wr,WireframeGeometry:go});var Rs=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vo=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Af(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Vn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Vn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:s=e,o=2*t-i;break;case oc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,c=2*i-t;break;case oc:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}let l=.5*(i-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),v=m*m,f=v*m,g=-d*f+2*d*v-d*m,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*v+.5*m,x=p*f-p*v;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+_*a[l+w]+y*a[c+w]+x*a[u+w];return s}},xo=class extends Vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Mo=class extends Vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Af(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(n)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Yt.prototype.ValueTypeName="",Yt.prototype.TimeBufferType=Float32Array,Yt.prototype.ValueBufferType=Float32Array,Yt.prototype.DefaultInterpolation=ka;var vn=class extends Yt{constructor(e,t,i){super(e,t,i)}};vn.prototype.ValueTypeName="bool",vn.prototype.ValueBufferType=Array,vn.prototype.DefaultInterpolation=is,vn.prototype.InterpolantFactoryMethodLinear=void 0,vn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Yt{constructor(e,t,i,n){super(e,t,i,n)}};So.prototype.ValueTypeName="color";var bo=class extends Yt{constructor(e,t,i,n){super(e,t,i,n)}};bo.prototype.ValueTypeName="number";var wo=class extends Vn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t),l=e*o;for(let h=l+o;l!==h;l+=4)Zt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ps=class extends Yt{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion",Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends Yt{constructor(e,t,i){super(e,t,i)}};_n.prototype.ValueTypeName="string",_n.prototype.ValueBufferType=Array,_n.prototype.DefaultInterpolation=is,_n.prototype.InterpolantFactoryMethodLinear=void 0,_n.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Yt{constructor(e,t,i,n){super(e,t,i,n)}};To.prototype.ValueTypeName="vector";var Eo=class{constructor(e,t,i){let n=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,c),o===c&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new Eo,Ao=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Is{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ic=new Fe,Au=new A,Cu=new A,fc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var j0=new Fe,q0=new A,Y0=new A;var Ds=class extends yr{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends fc{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Z0=new Fe,J0=new Fe,K0=new Fe;var Co=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $0=new A,Q0=new Zt,ev=new A,tv=new A,iv=new A;var nv=new A,rv=new Zt,sv=new A,av=new A;var ah="\\[\\]\\.:\\/",Cf=new RegExp("["+ah+"]","g"),nc="[^"+ah+"]",Rf="[^"+ah.replace("\\.","")+"]",Pf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",nc)+/(WCOD+)?/.source.replace("WCOD",Rf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc)+"$"),If=["material","materials","bones","map"],rt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cf,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);If.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[n];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=class{constructor(r,e,t){let i=t||rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray],rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var lv=new Fe;var cv=new ne;var hv=new A,uv=new A,dv=new A,pv=new A,fv=new A,mv=new A,gv=new A;var vv=new A;var _v=new A,yv=new Fe,xv=new Fe;var Mv=new A,Sv=new Re,bv=new Re;var wv=new A,Tv=new A,Ev=new A;var Av=new A,Cv=new yr;var Rv=new ai;var Ru=new A,Fa,rc,Ns=class extends ft{constructor(e=new A(0,0,1),t=new A(0,0,0),i=1,n=16776960,s=.2*i,a=.2*s){super(),this.type="ArrowHelper",Fa===void 0&&(Fa=new $e,Fa.setAttribute("position",new we([0,0,0,0,1,0],3)),rc=new _s(.5,1,5,1),rc.translate(0,-.5,0)),this.position.copy(t),this.line=new fs(Fa,new kn({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new nt(rc,new Ui({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ru.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ru,t)}}setLength(e,t=.2*e,i=.2*t){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function oh(r,e,t,i){let n=(function(s){switch(s){case Fi:case bc:return{byteLength:1,components:1};case Cr:case wc:case Rr:return{byteLength:2,components:1};case ko:case Go:return{byteLength:2,components:4};case Wn:case zo:case xi:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case 1021:return r*e;case Vo:case Ho:return r*e/n.components*n.byteLength;case 1030:case 1031:return r*e*2/n.components*n.byteLength;case 1022:return r*e*3/n.components*n.byteLength;case zt:case 1033:return r*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function tp(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Df(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ue={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Oi={basic:{uniforms:Nt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Nt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Re(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Nt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Nt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Nt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Re(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Nt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Nt([ue.points,ue.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Nt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Nt([ue.common,ue.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Nt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Nt([ue.sprite,ue.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Nt([ue.common,ue.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Nt([ue.lights,ue.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Oi.physical={uniforms:Nt([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Zo={r:0,b:0,g:0},qn=new Jt,Uf=new Fe;function Nf(r,e,t,i,n,s,a){let o=new Re(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(Zo,rh(r)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,_=m(f);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let _=m(g);_&&(_.isCubeTexture||_.mapping===Bs)?(l===void 0&&(l=new nt(new zn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:jn(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),qn.copy(g.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(qn)),l.material.toneMapped=Ye.getTransfer(_.colorSpace)!==tt,u===_&&d===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new nt(new bn(2,2),new Ct({name:"BackgroundMaterial",uniforms:jn(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(_.colorSpace)!==tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),u===_&&d===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=_,d=_.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ff(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=l(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function c(g){return r.deleteVertexArray(g)}function l(g){let _=[],y=[],x=[];for(let w=0;w<t;w++)_[w]=0,y[w]=0,x[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){d(g,0)}function d(g,_){let y=s.newAttributes,x=s.enabledAttributes,w=s.attributeDivisors;y[g]=1,x[g]===0&&(r.enableVertexAttribArray(g),x[g]=1),w[g]!==_&&(r.vertexAttribDivisor(g,_),w[g]=_)}function p(){let g=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(r.disableVertexAttribArray(y),_[y]=0)}function m(g,_,y,x,w,E,P){P===!0?r.vertexAttribIPointer(g,_,y,w,E):r.vertexAttribPointer(g,_,y,x,w,E)}function v(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,_,y,x,w){let E=!1,P=(function(F,I,G){let D=G.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let Y=B[I.id];Y===void 0&&(Y={},B[I.id]=Y);let z=Y[D];return z===void 0&&(z=l(r.createVertexArray()),Y[D]=z),z})(x,y,_);s!==P&&(s=P,o(s.object)),E=(function(F,I,G,D){let B=s.attributes,Y=I.attributes,z=0,Z=G.getAttributes();for(let j in Z)if(Z[j].location>=0){let $=B[j],J=Y[j];if(J===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),$===void 0||$.attribute!==J||J&&$.data!==J.data)return!0;z++}return s.attributesNum!==z||s.index!==D})(g,x,y,w),E&&(function(F,I,G,D){let B={},Y=I.attributes,z=0,Z=G.getAttributes();for(let j in Z)if(Z[j].location>=0){let $=Y[j];$===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&($=F.instanceColor));let J={};J.attribute=$,$&&$.data&&(J.data=$.data),B[j]=J,z++}s.attributes=B,s.attributesNum=z,s.index=D})(g,x,y,w),w!==null&&e.update(w,r.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(F,I,G,D){h();let B=D.attributes,Y=G.getAttributes(),z=I.defaultAttributeValues;for(let Z in Y){let j=Y[Z];if(j.location>=0){let $=B[Z];if($===void 0&&(Z==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),Z==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),$!==void 0){let J=$.normalized,he=$.itemSize,_e=e.get($);if(_e===void 0)continue;let ve=_e.buffer,Q=_e.type,ae=_e.bytesPerElement,ge=Q===r.INT||Q===r.UNSIGNED_INT||$.gpuType===zo;if($.isInterleavedBufferAttribute){let oe=$.data,Ae=oe.stride,re=$.offset;if(oe.isInstancedInterleavedBuffer){for(let C=0;C<j.locationSize;C++)d(j.location+C,oe.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let C=0;C<j.locationSize;C++)u(j.location+C);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let C=0;C<j.locationSize;C++)m(j.location+C,he/j.locationSize,Q,J,Ae*ae,(re+he/j.locationSize*C)*ae,ge)}else{if($.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)d(j.location+oe,$.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let oe=0;oe<j.locationSize;oe++)u(j.location+oe);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let oe=0;oe<j.locationSize;oe++)m(j.location+oe,he/j.locationSize,Q,J,he*ae,he/j.locationSize*oe*ae,ge)}}else if(z!==void 0){let J=z[Z];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(j.location,J);break;case 3:r.vertexAttrib3fv(j.location,J);break;case 4:r.vertexAttrib4fv(j.location,J);break;default:r.vertexAttrib1fv(j.location,J)}}}}p()})(g,_,y,x),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let _=i[g];for(let y in _){let x=_[y];for(let w in x)c(x[w].object),delete x[w];delete _[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let y in _){let x=_[y];for(let w in x)c(x[w].object),delete x[w];delete _[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let _ in i){let y=i[_];if(y[g.id]===void 0)continue;let x=y[g.id];for(let w in x)c(x[w].object),delete x[w];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Of(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,i,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)n(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(i,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,i,1)}}}function Bf(r,e,t,i){let n;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(d){return d===zt||i.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Fi&&i.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==xi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function zf(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Ri,o=new Ne,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=c.value,p!==!0||v===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let _=0,y=d;_!==m;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!v)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,_=4*g,y=f.clippingState||null;c.value=y,y=l(p,u,_,d);for(let x=0;x!==_;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function kf(r){let e=new WeakMap;function t(n,s){return s===Fo?n.mapping=Ar:s===Oo&&(n.mapping=Hn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Fo||s===Oo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ja(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Ld=[.125,.215,.35,.446,.526,.582],Vs=20,lh=new Ds,Dd=new Re,ch=null,hh=0,uh=0,dh=!1,Zn=(1+Math.sqrt(5))/2,Lr=1/Zn,Ud=[new A(-Zn,Lr,0),new A(Zn,Lr,0),new A(-Lr,0,Zn),new A(Lr,0,Zn),new A(0,Zn,-Lr),new A(0,Zn,Lr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Gf=new A,$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=Gf}=s;ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),this._renderer.xr.enabled=dh,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===Hn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:Rr,format:zt,colorSpace:Fn,depthBuffer:!1},n=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Ld.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=Ld[d-a+4-1]:d===0&&(m=0),l.push(m);let v=1/(p-2),f=-v,g=1+v,_=[f,f,g,f,g,g,f,f,g,g,f,g],y=6,x=6,w=3,E=2,P=1,F=new Float32Array(w*x*y),I=new Float32Array(E*x*y),G=new Float32Array(P*x*y);for(let B=0;B<y;B++){let Y=B%3*2/3-1,z=B>2?0:-1,Z=[Y,z,0,Y+2/3,z,0,Y+2/3,z+1,0,Y,z,0,Y+2/3,z+1,0,Y,z+1,0];F.set(Z,w*x*B),I.set(_,E*x*B);let j=[B,B,B,B,B,B];G.set(j,P*x*B)}let D=new $e;D.setAttribute("position",new yt(F,w)),D.setAttribute("uv",new yt(I,E)),D.setAttribute("faceIndex",new yt(G,P)),o.push(D),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Vs),h=new A(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,n,s){let a=new _t(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Dd),l.toneMapping=tn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null));let d=new Ui({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),p=new nt(new zn,d),m=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,m=!0):(d.color.copy(Dd),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let _=this._cubeSize;Jo(n,g*_,f>2?_:0,_,_),l.setRenderTarget(n),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ar||e.mapping===Hn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Jo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ud[(n-s-1)%Ud.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new nt(this._lodPlanes[n],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,v=isFinite(s)?1+Math.floor(3*m):Vs;v>Vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let x=0;x<Vs;++x){let w=x/m,E=Math.exp(-w*w/2);f.push(E),x===0?g+=E:x<v&&(g+=2*E)}for(let x=0;x<f.length;x++)f[x]=f[x]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let y=this._sizeLods[n];Jo(t,3*y*(n>_-4?n-_+4:0),4*(this._cubeSize-y),3*y,2*y),c.setRenderTarget(t),c.render(h,lh)}};function Nd(r,e,t){let i=new Li(r,e,t);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Fd(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Od(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Sh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vf(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Fo||s===Oo,o=s===Ar||s===Hn;if(a||o){let c=e.get(n),l=c!==void 0?c.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==l)return t===null&&(t=new $o(r)),c=a?t.fromEquirectangular(n,c):t.fromCubemap(n,c),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),c.texture;if(c!==void 0)return c.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new $o(r)),c=a?t.fromEquirectangular(n):t.fromCubemap(n),c.texture.pmremVersion=n.pmremVersion,e.set(n,c),n.addEventListener("dispose",i),c.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Hf(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&On("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Wf(r,e,t,i){let n={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete n[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let f=0,g=v.length;f<g;f+=3){let _=v[f+0],y=v[f+1],x=v[f+2];l.push(_,y,y,x,x,_)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let _=f+0,y=f+1,x=f+2;l.push(_,y,y,x,x,_)}}}let p=new(nh(l)?cs:ls)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return n[l.id]===!0||(l.addEventListener("dispose",a),n[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Xf(r,e,t){let i,n,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(i,c,n,o*s,l),t.update(c,i,l))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(i,c,n,o*s),t.update(c,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,n,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,c,0,n,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,i,1)}}}function jf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function qf(r,e,t){let i=new WeakMap,n=new st;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=i.get(a);if(u===void 0||u.count!==h){let F=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*x*4*h),E=new as(w,y,x,h);E.type=xi,E.needsUpdate=!0;let P=4*_;for(let I=0;I<h;I++){let G=v[I],D=f[I],B=g[I],Y=y*x*4*I;for(let z=0;z<G.count;z++){let Z=z*P;d===!0&&(n.fromBufferAttribute(G,z),w[Y+Z+0]=n.x,w[Y+Z+1]=n.y,w[Y+Z+2]=n.z,w[Y+Z+3]=0),p===!0&&(n.fromBufferAttribute(D,z),w[Y+Z+4]=n.x,w[Y+Z+5]=n.y,w[Y+Z+6]=n.z,w[Y+Z+7]=0),m===!0&&(n.fromBufferAttribute(B,z),w[Y+Z+8]=n.x,w[Y+Z+9]=n.y,w[Y+Z+10]=n.z,w[Y+Z+11]=B.itemSize===4?n.w:1)}}u={count:h,texture:E,size:new ne(y,x)},i.set(a,u),a.addEventListener("dispose",F)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Yf(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,l=e.get(a,c);if(n.get(l)!==o&&(e.update(l),n.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return l},dispose:function(){n=new WeakMap}}}var ip=new Vt,Bd=new vs(1,1),np=new as,rp=new Wa,sp=new hs,zd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);function Ur(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=zd[n];if(s===void 0&&(s=new Float32Array(n),zd[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function St(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function tl(r,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Zf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2fv(this.addr,e),St(t,e)}}function Kf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;r.uniform3fv(this.addr,e),St(t,e)}}function $f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4fv(this.addr,e),St(t,e)}}function Qf(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Hd.set(i),r.uniformMatrix2fv(this.addr,!1,Hd),St(t,i)}}function em(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Vd.set(i),r.uniformMatrix3fv(this.addr,!1,Vd),St(t,i)}}function tm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Gd.set(i),r.uniformMatrix4fv(this.addr,!1,Gd),St(t,i)}}function im(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2iv(this.addr,e),St(t,e)}}function rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3iv(this.addr,e),St(t,e)}}function sm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4iv(this.addr,e),St(t,e)}}function am(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;r.uniform2uiv(this.addr,e),St(t,e)}}function lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;r.uniform3uiv(this.addr,e),St(t,e)}}function cm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;r.uniform4uiv(this.addr,e),St(t,e)}}function hm(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Bd.compareFunction=eh,s=Bd):s=ip,t.setTexture2D(e||s,n)}function um(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||rp,n)}function dm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||sp,n)}function pm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||np,n)}function fm(r,e){r.uniform1fv(this.addr,e)}function mm(r,e){let t=Ur(e,this.size,2);r.uniform2fv(this.addr,t)}function gm(r,e){let t=Ur(e,this.size,3);r.uniform3fv(this.addr,t)}function vm(r,e){let t=Ur(e,this.size,4);r.uniform4fv(this.addr,t)}function _m(r,e){let t=Ur(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ym(r,e){let t=Ur(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function xm(r,e){let t=Ur(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Mm(r,e){r.uniform1iv(this.addr,e)}function Sm(r,e){r.uniform2iv(this.addr,e)}function bm(r,e){r.uniform3iv(this.addr,e)}function wm(r,e){r.uniform4iv(this.addr,e)}function Tm(r,e){r.uniform1uiv(this.addr,e)}function Em(r,e){r.uniform2uiv(this.addr,e)}function Am(r,e){r.uniform3uiv(this.addr,e)}function Cm(r,e){r.uniform4uiv(this.addr,e)}function Rm(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||ip,s[a])}function Pm(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||rp,s[a])}function Im(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||sp,s[a])}function Lm(r,e,t){let i=this.cache,n=e.length,s=tl(t,n);Mt(i,s)||(r.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||np,s[a])}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Zf;case 35664:return Jf;case 35665:return Kf;case 35666:return $f;case 35674:return Qf;case 35675:return em;case 35676:return tm;case 5124:case 35670:return im;case 35667:case 35671:return nm;case 35668:case 35672:return rm;case 35669:case 35673:return sm;case 5125:return am;case 36294:return om;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}})(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return fm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return _m;case 35675:return ym;case 35676:return xm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}})(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Wd(r,e){r.seq.push(e),r.map[e.id]=e}function Dm(r,e,t){let i=r.name,n=i.length;for(ph.lastIndex=0;;){let s=ph.exec(i),a=ph.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===n){Wd(t,l===void 0?new fh(o,r,e):new mh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new gh(o),Wd(t,h)),t=h}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Dm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Xd(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Um=0,jd=new Ne;function qd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Nm(r,e){let t=(function(i){Ye._getMatrix(jd,Ye.workingColorSpace,i);let n=`mat3( ${jd.elements.map(s=>s.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ns:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fm(r,e){let t;switch(e){case id:t="Linear";break;case nd:t="Reinhard";break;case rd:t="Cineon";break;case sd:t="ACESFilmic";break;case od:t="AgX";break;case ld:t="Neutral";break;case ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new A;function Om(){return Ye.getLuminanceCoefficients(Ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ko.x.toFixed(4)}, ${Ko.y.toFixed(4)}, ${Ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hs(r){return r!==""}function Yd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(r){return r.replace(Bm,km)}var zm=new Map;function km(r,e){let t=Oe[e];if(t===void 0){let i=zm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return vh(t)}var Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(r){return r.replace(Gm,Vm)}function Vm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Kd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Hm(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(D){let B="SHADOWMAP_TYPE_BASIC";return D.shadowMapType===vc?B="SHADOWMAP_TYPE_PCF":D.shadowMapType===Lu?B="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===Ni&&(B="SHADOWMAP_TYPE_VSM"),B})(t),l=(function(D){let B="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case Ar:case Hn:B="ENVMAP_TYPE_CUBE";break;case Bs:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(D){let B="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===Hn&&(B="ENVMAP_MODE_REFRACTION"),B})(t),u=(function(D){let B="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case Qu:B="ENVMAP_BLENDING_MULTIPLY";break;case ed:B="ENVMAP_BLENDING_MIX";break;case td:B="ENVMAP_BLENDING_ADD"}return B})(t),d=(function(D){let B=D.envMapCubeUVHeight;if(B===null)return null;let Y=Math.log2(B)-2,z=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,Y),112)),texelHeight:z,maxMip:Y}})(t),p=(function(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)})(t),m=(function(D){let B=[];for(let Y in D){let z=D[Y];z!==!1&&B.push("#define "+Y+" "+z)}return B.join(`
`)})(s),v=n.createProgram(),f,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),g.length>0&&(g+=`
`)):(f=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tn?"#define TONE_MAPPING":"",t.toneMapping!==tn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==tn?Fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Nm("linearToOutputTexel",t.outputColorSpace),Om(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=vh(a),a=Yd(a,t),a=Zd(a,t),o=vh(o),o=Yd(o,t),o=Zd(o,t),a=Jd(a),o=Jd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+f+a,x=_+g+o,w=Xd(n,n.VERTEX_SHADER,y),E=Xd(n,n.FRAGMENT_SHADER,x);function P(D){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(v)||"",Y=n.getShaderInfoLog(w)||"",z=n.getShaderInfoLog(E)||"",Z=B.trim(),j=Y.trim(),$=z.trim(),J=!0,he=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,w,E);else{let _e=qd(n,w,"vertex"),ve=qd(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+_e+`
`+ve)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):j!==""&&$!==""||(he=!1);he&&(D.diagnostics={runnable:J,programLog:Z,vertexShader:{log:j,prefix:f},fragmentShader:{log:$,prefix:g}})}n.deleteShader(w),n.deleteShader(E),F=new Dr(n,v),I=(function(B,Y){let z={},Z=B.getProgramParameter(Y,B.ACTIVE_ATTRIBUTES);for(let j=0;j<Z;j++){let $=B.getActiveAttrib(Y,j),J=$.name,he=1;$.type===B.FLOAT_MAT2&&(he=2),$.type===B.FLOAT_MAT3&&(he=3),$.type===B.FLOAT_MAT4&&(he=4),z[J]={type:$.type,location:B.getAttribLocation(Y,J),locationSize:he}}return z})(n,v)}let F,I;n.attachShader(v,w),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return F===void 0&&P(this),F},this.getAttributes=function(){return I===void 0&&P(this),I};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=n.getProgramParameter(v,37297)),G},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}var Wm=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=Wm++,this.code=e,this.usedTimes=0}};function Xm(r,e,t,i,n,s,a){let o=new os,c=new _h,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,_,y,x){let w=y.fog,E=x.geometry,P=f.isMeshStandardMaterial?y.environment:null,F=(f.isMeshStandardMaterial?t:e).get(f.envMap||P),I=F&&F.mapping===Bs?F.image.height:null,G=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let D=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,B=D!==void 0?D.length:0,Y,z,Z,j,$=0;if(E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3),G){let Lt=Oi[G];Y=Lt.vertexShader,z=Lt.fragmentShader}else Y=f.vertexShader,z=f.fragmentShader,c.update(f),Z=c.getVertexShaderID(f),j=c.getFragmentShaderID(f);let J=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),_e=x.isInstancedMesh===!0,ve=x.isBatchedMesh===!0,Q=!!f.map,ae=!!f.matcap,ge=!!F,oe=!!f.aoMap,Ae=!!f.lightMap,re=!!f.bumpMap,C=!!f.normalMap,S=!!f.displacementMap,O=!!f.emissiveMap,L=!!f.metalnessMap,M=!!f.roughnessMap,T=f.anisotropy>0,N=f.clearcoat>0,R=f.dispersion>0,q=f.iridescence>0,k=f.sheen>0,V=f.transmission>0,se=T&&!!f.anisotropyMap,pe=N&&!!f.clearcoatMap,te=N&&!!f.clearcoatNormalMap,ye=N&&!!f.clearcoatRoughnessMap,Se=q&&!!f.iridescenceMap,Ee=q&&!!f.iridescenceThicknessMap,je=k&&!!f.sheenColorMap,Je=k&&!!f.sheenRoughnessMap,Ke=!!f.specularMap,fe=!!f.specularColorMap,Ce=!!f.specularIntensityMap,Ve=V&&!!f.transmissionMap,It=V&&!!f.thicknessMap,Me=!!f.gradientMap,Qe=!!f.alphaMap,He=f.alphaTest>0,di=!!f.alphaHash,Vi=!!f.extensions,U=tn;f.toneMapped&&(J!==null&&J.isXRRenderTarget!==!0||(U=r.toneMapping));let wt={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:Y,fragmentShader:z,defines:f.defines,customVertexShaderID:Z,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ve,batchingColor:ve&&x._colorsTexture!==null,instancing:_e,instancingColor:_e&&x.instanceColor!==null,instancingMorph:_e&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Fn,alphaToCoverage:!!f.alphaToCoverage,map:Q,matcap:ae,envMap:ge,envMapMode:ge&&F.mapping,envMapCubeUVHeight:I,aoMap:oe,lightMap:Ae,bumpMap:re,normalMap:C,displacementMap:d&&S,emissiveMap:O,normalMapObjectSpace:C&&f.normalMapType===gd,normalMapTangentSpace:C&&f.normalMapType===md,metalnessMap:L,roughnessMap:M,anisotropy:T,anisotropyMap:se,clearcoat:N,clearcoatMap:pe,clearcoatNormalMap:te,clearcoatRoughnessMap:ye,dispersion:R,iridescence:q,iridescenceMap:Se,iridescenceThicknessMap:Ee,sheen:k,sheenColorMap:je,sheenRoughnessMap:Je,specularMap:Ke,specularColorMap:fe,specularIntensityMap:Ce,transmission:V,transmissionMap:Ve,thicknessMap:It,gradientMap:Me,opaque:f.transparent===!1&&f.blending===Fs&&f.alphaToCoverage===!1,alphaMap:Qe,alphaTest:He,alphaHash:di,combine:f.combine,mapUv:Q&&v(f.map.channel),aoMapUv:oe&&v(f.aoMap.channel),lightMapUv:Ae&&v(f.lightMap.channel),bumpMapUv:re&&v(f.bumpMap.channel),normalMapUv:C&&v(f.normalMap.channel),displacementMapUv:S&&v(f.displacementMap.channel),emissiveMapUv:O&&v(f.emissiveMap.channel),metalnessMapUv:L&&v(f.metalnessMap.channel),roughnessMapUv:M&&v(f.roughnessMap.channel),anisotropyMapUv:se&&v(f.anisotropyMap.channel),clearcoatMapUv:pe&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:Je&&v(f.sheenRoughnessMap.channel),specularMapUv:Ke&&v(f.specularMap.channel),specularColorMapUv:fe&&v(f.specularColorMap.channel),specularIntensityMapUv:Ce&&v(f.specularIntensityMap.channel),transmissionMapUv:Ve&&v(f.transmissionMap.channel),thicknessMapUv:It&&v(f.thicknessMap.channel),alphaMapUv:Qe&&v(f.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(C||T),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!E.attributes.uv&&(Q||Qe),fog:!!w,useFog:f.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:x.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:$,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:U,decodeVideoTexture:Q&&f.map.isVideoTexture===!0&&Ye.getTransfer(f.map.colorSpace)===tt,decodeVideoTextureEmissive:O&&f.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(f.emissiveMap.colorSpace)===tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Rt,flipSided:f.side===Qt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Vi&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vi&&f.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)g.push(_),g.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(g,f),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],_;if(g){let y=Oi[g];_=Ad.clone(y.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,g){let _;for(let y=0,x=h.length;y<x;y++){let w=h[y];if(w.cacheKey===g){_=w,++_.usedTimes;break}}return _===void 0&&(_=new Hm(r,g,f,s),h.push(_)),_},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function jm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function qm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $d(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Qd(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.push(d):c.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?i.unshift(d):c.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||qm),i.length>1&&i.sort(o||$d),n.length>1&&n.sort(o||$d)}}}function Ym(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Qd,r.set(e,[n])):t>=i.length?(n=new Qd,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Zm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Re};break;case"SpotLight":t={position:new A,direction:new A,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new A,halfWidth:new A,halfHeight:new A}}return r[e.id]=t,t}}}var Jm=0;function Km(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function $m(r){let e=new Zm,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let n=new A,s=new Fe,a=new Fe;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let u=0,d=0,p=0,m=0,v=0,f=0,g=0,_=0,y=0,x=0,w=0;o.sort(Km);for(let P=0,F=o.length;P<F;P++){let I=o[P],G=I.color,D=I.intensity,B=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=G.r*D,l+=G.g*D,h+=G.b*D;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],D);w++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,j=t.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=Y,i.directionalShadowMatrix[u]=I.shadow.matrix,f++}i.directional[u]=z,u++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(G).multiplyScalar(D),z.distance=B,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[p]=z;let Z=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,Z.updateMatrices(I),I.castShadow&&x++),i.spotLightMatrix[p]=Z.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=Y,_++}p++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(G).multiplyScalar(D),z.halfWidth.set(.5*I.width,0,0),z.halfHeight.set(0,.5*I.height,0),i.rectArea[m]=z,m++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,j=t.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=Y,i.pointShadowMatrix[d]=I.shadow.matrix,g++}i.point[d]=z,d++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(D),z.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[v]=z,v++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=l,i.ambient[2]=h;let E=i.hash;E.directionalLength===u&&E.pointLength===d&&E.spotLength===p&&E.rectAreaLength===m&&E.hemiLength===v&&E.numDirectionalShadows===f&&E.numPointShadows===g&&E.numSpotShadows===_&&E.numSpotMaps===y&&E.numLightProbes===w||(i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=w,E.directionalLength=u,E.pointLength=d,E.spotLength=p,E.rectAreaLength=m,E.hemiLength=v,E.numDirectionalShadows=f,E.numPointShadows=g,E.numSpotShadows=_,E.numSpotMaps=y,E.numLightProbes=w,i.version=Jm++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let _=i.directional[l];_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),l++}else if(g.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let _=i.rectArea[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(m),p++}}},state:i}}function ep(r){let e=new $m(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Qm(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new ep(r),e.set(t,[s])):i>=n.length?(s=new ep(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}function eg(r,e,t){let i=new Mn,n=new ne,s=new ne,a=new st,o=new vo({depthPacking:fd}),c=new _o,l={},h=t.maxTextureSize,u={[Tr]:Qt,[Qt]:Tr,[Rt]:Rt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let g=this.type;function _(E,P){let F=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Li(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(P,null,F,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(P,null,F,p,v,null)}function y(E,P,F,I){let G=null,D=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)G=D;else if(G=F.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=G.uuid,Y=P.uuid,z=l[B];z===void 0&&(z={},l[B]=z);let Z=z[Y];Z===void 0&&(Z=G.clone(),z[Y]=Z,P.addEventListener("dispose",w)),G=Z}return G.visible=P.visible,G.wireframe=P.wireframe,G.side=I===Ni?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],G.alphaMap=P.alphaMap,G.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,G.map=P.map,G.clipShadows=P.clipShadows,G.clippingPlanes=P.clippingPlanes,G.clipIntersection=P.clipIntersection,G.displacementMap=P.displacementMap,G.displacementScale=P.displacementScale,G.displacementBias=P.displacementBias,G.wireframeLinewidth=P.wireframeLinewidth,G.linewidth=P.linewidth,F.isPointLight===!0&&G.isMeshDistanceMaterial===!0&&(r.properties.get(G).light=F),G}function x(E,P,F,I,G){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===Ni)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);let B=e.update(E),Y=E.material;if(Array.isArray(Y)){let z=B.groups;for(let Z=0,j=z.length;Z<j;Z++){let $=z[Z],J=Y[$.materialIndex];if(J&&J.visible){let he=y(E,J,I,G);E.onBeforeShadow(r,E,P,F,B,he,$),r.renderBufferDirect(F,null,B,he,E,$),E.onAfterShadow(r,E,P,F,B,he,$)}}}else if(Y.visible){let z=y(E,Y,I,G);E.onBeforeShadow(r,E,P,F,B,z,null),r.renderBufferDirect(F,null,B,z,E,null),E.onAfterShadow(r,E,P,F,B,z,null)}}let D=E.children;for(let B=0,Y=D.length;B<Y;B++)x(D[B],P,F,I,G)}function w(E){E.target.removeEventListener("dispose",w);for(let P in l){let F=l[P],I=E.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}this.render=function(E,P,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;let I=r.getRenderTarget(),G=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),B=r.state;B.setBlending(wn),B.buffers.depth.getReversed()?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Y=g!==Ni&&this.type===Ni,z=g===Ni&&this.type!==Ni;for(let Z=0,j=E.length;Z<j;Z++){let $=E[Z],J=$.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;n.copy(J.mapSize);let he=J.getFrameExtents();if(n.multiply(he),s.copy(J.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/he.x),n.x=s.x*he.x,J.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/he.y),n.y=s.y*he.y,J.mapSize.y=s.y)),J.map===null||Y===!0||z===!0){let ve=this.type!==Ni?{minFilter:Ii,magFilter:Ii}:{};J.map!==null&&J.map.dispose(),J.map=new Li(n.x,n.y,ve),J.map.texture.name=$.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();let _e=J.getViewportCount();for(let ve=0;ve<_e;ve++){let Q=J.getViewport(ve);a.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),B.viewport(a),J.updateMatrices($,ve),i=J.getFrustum(),x(P,F,J.camera,$,this.type)}J.isPointLightShadow!==!0&&this.type===Ni&&_(J,F),J.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(I,G,D)}}var tg={[Ro]:Po,[Io]:Uo,[Lo]:No,[Os]:Do,[Po]:Ro,[Uo]:Io,[No]:Lo,[Do]:Os};function ig(r,e){let t=new function(){let M=!1,T=new st,N=null,R=new st(0,0,0,0);return{setMask:function(q){N===q||M||(r.colorMask(q,q,q,q),N=q)},setLocked:function(q){M=q},setClear:function(q,k,V,se,pe){pe===!0&&(q*=se,k*=se,V*=se),T.set(q,k,V,se),R.equals(T)===!1&&(r.clearColor(q,k,V,se),R.copy(T))},reset:function(){M=!1,N=null,R.set(-1,0,0,0)}}},i=new function(){let M=!1,T=!1,N=null,R=null,q=null;return{setReversed:function(k){if(T!==k){let V=e.get("EXT_clip_control");k?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),T=k;let se=q;q=null,this.setClear(se)}},getReversed:function(){return T},setTest:function(k){k?ge(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(k){N===k||M||(r.depthMask(k),N=k)},setFunc:function(k){if(T&&(k=tg[k]),R!==k){switch(k){case Ro:r.depthFunc(r.NEVER);break;case Po:r.depthFunc(r.ALWAYS);break;case Io:r.depthFunc(r.LESS);break;case Os:r.depthFunc(r.LEQUAL);break;case Lo:r.depthFunc(r.EQUAL);break;case Do:r.depthFunc(r.GEQUAL);break;case Uo:r.depthFunc(r.GREATER);break;case No:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}R=k}},setLocked:function(k){M=k},setClear:function(k){q!==k&&(T&&(k=1-k),r.clearDepth(k),q=k)},reset:function(){M=!1,N=null,R=null,q=null,T=!1}}},n=new function(){let M=!1,T=null,N=null,R=null,q=null,k=null,V=null,se=null,pe=null;return{setTest:function(te){M||(te?ge(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(te){T===te||M||(r.stencilMask(te),T=te)},setFunc:function(te,ye,Se){N===te&&R===ye&&q===Se||(r.stencilFunc(te,ye,Se),N=te,R=ye,q=Se)},setOp:function(te,ye,Se){k===te&&V===ye&&se===Se||(r.stencilOp(te,ye,Se),k=te,V=ye,se=Se)},setLocked:function(te){M=te},setClear:function(te){pe!==te&&(r.clearStencil(te),pe=te)},reset:function(){M=!1,T=null,N=null,R=null,q=null,k=null,V=null,se=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,_=null,y=null,x=new Re(0,0,0),w=0,E=!1,P=null,F=null,I=null,G=null,D=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,z=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=z>=1):Z.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=z>=2);let j=null,$={},J=r.getParameter(r.SCISSOR_BOX),he=r.getParameter(r.VIEWPORT),_e=new st().fromArray(J),ve=new st().fromArray(he);function Q(M,T,N,R){let q=new Uint8Array(4),k=r.createTexture();r.bindTexture(M,k),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let V=0;V<N;V++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(T,0,r.RGBA,1,1,R,0,r.RGBA,r.UNSIGNED_BYTE,q):r.texImage2D(T+V,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,q);return k}let ae={};function ge(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function oe(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}ae[r.TEXTURE_2D]=Q(r.TEXTURE_2D,r.TEXTURE_2D,1),ae[r.TEXTURE_CUBE_MAP]=Q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[r.TEXTURE_2D_ARRAY]=Q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ae[r.TEXTURE_3D]=Q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),ge(r.DEPTH_TEST),i.setFunc(Os),S(!1),O(gc),ge(r.CULL_FACE),C(wn);let Ae={[Er]:r.FUNC_ADD,[Uu]:r.FUNC_SUBTRACT,[Nu]:r.FUNC_REVERSE_SUBTRACT};Ae[Fu]=r.MIN,Ae[Ou]=r.MAX;let re={[Bu]:r.ZERO,[zu]:r.ONE,[ku]:r.SRC_COLOR,[Vu]:r.SRC_ALPHA,[Yu]:r.SRC_ALPHA_SATURATE,[ju]:r.DST_COLOR,[Wu]:r.DST_ALPHA,[Gu]:r.ONE_MINUS_SRC_COLOR,[Hu]:r.ONE_MINUS_SRC_ALPHA,[qu]:r.ONE_MINUS_DST_COLOR,[Xu]:r.ONE_MINUS_DST_ALPHA,[Zu]:r.CONSTANT_COLOR,[Ju]:r.ONE_MINUS_CONSTANT_COLOR,[Ku]:r.CONSTANT_ALPHA,[$u]:r.ONE_MINUS_CONSTANT_ALPHA};function C(M,T,N,R,q,k,V,se,pe,te){if(M!==wn){if(d===!1&&(ge(r.BLEND),d=!0),M===Du)q=q||T,k=k||N,V=V||R,T===m&&q===g||(r.blendEquationSeparate(Ae[T],Ae[q]),m=T,g=q),N===v&&R===f&&k===_&&V===y||(r.blendFuncSeparate(re[N],re[R],re[k],re[V]),v=N,f=R,_=k,y=V),se.equals(x)!==!1&&pe===w||(r.blendColor(se.r,se.g,se.b,pe),x.copy(se),w=pe),p=M,E=!1;else if(M!==p||te!==E){if(m===Er&&g===Er||(r.blendEquation(r.FUNC_ADD),m=Er,g=Er),te)switch(M){case Fs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFunc(r.ONE,r.ONE);break;case yc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case Fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _c:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,f=null,_=null,y=null,x.set(0,0,0),w=0,p=M,E=te}}else d===!0&&(oe(r.BLEND),d=!1)}function S(M){P!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),P=M)}function O(M){M!==Pu?(ge(r.CULL_FACE),M!==F&&(M===gc?r.cullFace(r.BACK):M===Iu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),F=M}function L(M,T,N){M?(ge(r.POLYGON_OFFSET_FILL),G===T&&D===N||(r.polygonOffset(T,N),G=T,D=N)):oe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:ge,disable:oe,bindFramebuffer:function(M,T){return c[M]!==T&&(r.bindFramebuffer(M,T),c[M]=T,M===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=T),M===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=T),!0)},drawBuffers:function(M,T){let N=h,R=!1;if(M){N=l.get(T),N===void 0&&(N=[],l.set(T,N));let q=M.textures;if(N.length!==q.length||N[0]!==r.COLOR_ATTACHMENT0){for(let k=0,V=q.length;k<V;k++)N[k]=r.COLOR_ATTACHMENT0+k;N.length=q.length,R=!0}}else N[0]!==r.BACK&&(N[0]=r.BACK,R=!0);R&&r.drawBuffers(N)},useProgram:function(M){return u!==M&&(r.useProgram(M),u=M,!0)},setBlending:C,setMaterial:function(M,T){M.side===Rt?oe(r.CULL_FACE):ge(r.CULL_FACE);let N=M.side===Qt;T&&(N=!N),S(N),M.blending===Fs&&M.transparent===!1?C(wn):C(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let R=M.stencilWrite;n.setTest(R),R&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),L(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:O,setLineWidth:function(M){M!==I&&(Y&&r.lineWidth(M),I=M)},setPolygonOffset:L,setScissorTest:function(M){M?ge(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+B-1),j!==M&&(r.activeTexture(M),j=M)},bindTexture:function(M,T,N){N===void 0&&(N=j===null?r.TEXTURE0+B-1:j);let R=$[N];R===void 0&&(R={type:void 0,texture:void 0},$[N]=R),R.type===M&&R.texture===T||(j!==N&&(r.activeTexture(N),j=N),r.bindTexture(M,T||ae[M]),R.type=M,R.texture=T)},unbindTexture:function(){let M=$[j];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,T){let N=a.get(T);N===void 0&&(N=new WeakMap,a.set(T,N));let R=N.get(M);R===void 0&&(R=r.getUniformBlockIndex(T,M.name),N.set(M,R))},uniformBlockBinding:function(M,T){let N=a.get(T).get(M);s.get(T)!==N&&(r.uniformBlockBinding(T,N,M.__bindingPointIndex),s.set(T,N))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){_e.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),_e.copy(M))},viewport:function(M){ve.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),ve.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},j=null,$={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,v=null,f=null,g=null,_=null,y=null,x=new Re(0,0,0),w=0,E=!1,P=null,F=null,I=null,G=null,D=null,_e.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function ng(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return p?new OffscreenCanvas(C,S):ss("canvas")}function v(C,S,O){let L=1,M=re(C);if((M.width>O||M.height>O)&&(L=O/Math.max(M.width,M.height)),L<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let T=Math.floor(L*M.width),N=Math.floor(L*M.height);u===void 0&&(u=m(T,N));let R=S?m(T,N):u;return R.width=T,R.height=N,R.getContext("2d").drawImage(C,0,0,T,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+T+"x"+N+")."),R}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),C}return C}function f(C){return C.generateMipmaps}function g(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,S,O,L,M=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let T=S;if(S===r.RED&&(O===r.FLOAT&&(T=r.R32F),O===r.HALF_FLOAT&&(T=r.R16F),O===r.UNSIGNED_BYTE&&(T=r.R8)),S===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(T=r.R8UI),O===r.UNSIGNED_SHORT&&(T=r.R16UI),O===r.UNSIGNED_INT&&(T=r.R32UI),O===r.BYTE&&(T=r.R8I),O===r.SHORT&&(T=r.R16I),O===r.INT&&(T=r.R32I)),S===r.RG&&(O===r.FLOAT&&(T=r.RG32F),O===r.HALF_FLOAT&&(T=r.RG16F),O===r.UNSIGNED_BYTE&&(T=r.RG8)),S===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(T=r.RG8UI),O===r.UNSIGNED_SHORT&&(T=r.RG16UI),O===r.UNSIGNED_INT&&(T=r.RG32UI),O===r.BYTE&&(T=r.RG8I),O===r.SHORT&&(T=r.RG16I),O===r.INT&&(T=r.RG32I)),S===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(T=r.RGB8UI),O===r.UNSIGNED_SHORT&&(T=r.RGB16UI),O===r.UNSIGNED_INT&&(T=r.RGB32UI),O===r.BYTE&&(T=r.RGB8I),O===r.SHORT&&(T=r.RGB16I),O===r.INT&&(T=r.RGB32I)),S===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(T=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(T=r.RGBA16UI),O===r.UNSIGNED_INT&&(T=r.RGBA32UI),O===r.BYTE&&(T=r.RGBA8I),O===r.SHORT&&(T=r.RGBA16I),O===r.INT&&(T=r.RGBA32I)),S===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(T=r.RGB9_E5),S===r.RGBA){let N=M?ns:Ye.getTransfer(L);O===r.FLOAT&&(T=r.RGBA32F),O===r.HALF_FLOAT&&(T=r.RGBA16F),O===r.UNSIGNED_BYTE&&(T=N===tt?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(T=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(T=r.RGB5_A1)}return T!==r.R16F&&T!==r.R32F&&T!==r.RG16F&&T!==r.RG32F&&T!==r.RGBA16F&&T!==r.RGBA32F||e.get("EXT_color_buffer_float"),T}function x(C,S){let O;return C?S===null||S===Wn||S===Pr?O=r.DEPTH24_STENCIL8:S===xi?O=r.DEPTH32F_STENCIL8:S===Cr&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===Pr?O=r.DEPTH_COMPONENT24:S===xi?O=r.DEPTH_COMPONENT32F:S===Cr&&(O=r.DEPTH_COMPONENT16),O}function w(C,S){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ii&&C.minFilter!==Ht?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),(function(O){let L=i.get(O);if(L.__webglInit===void 0)return;let M=O.source,T=d.get(M);if(T){let N=T[L.__cacheKey];N.usedTimes--,N.usedTimes===0&&F(O),Object.keys(T).length===0&&d.delete(M)}i.remove(O)})(S),S.isVideoTexture&&h.delete(S)}function P(C){let S=C.target;S.removeEventListener("dispose",P),(function(O){let L=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(L.__webglFramebuffer[T]))for(let N=0;N<L.__webglFramebuffer[T].length;N++)r.deleteFramebuffer(L.__webglFramebuffer[T][N]);else r.deleteFramebuffer(L.__webglFramebuffer[T]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[T])}else{if(Array.isArray(L.__webglFramebuffer))for(let T=0;T<L.__webglFramebuffer.length;T++)r.deleteFramebuffer(L.__webglFramebuffer[T]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let T=0;T<L.__webglColorRenderbuffer.length;T++)L.__webglColorRenderbuffer[T]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[T]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let M=O.textures;for(let T=0,N=M.length;T<N;T++){let R=i.get(M[T]);R.__webglTexture&&(r.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(M[T])}i.remove(O)})(S)}function F(C){let S=i.get(C);r.deleteTexture(S.__webglTexture);let O=C.source;delete d.get(O)[S.__cacheKey],a.memory.textures--}let I=0;function G(C,S){let O=i.get(C);if(C.isVideoTexture&&(function(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())})(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let L=C.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void $(O,C,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+S)}let D={[yn]:r.REPEAT,[vr]:r.CLAMP_TO_EDGE,[za]:r.MIRRORED_REPEAT},B={[Ii]:r.NEAREST,[cd]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Ht]:r.LINEAR,[Bo]:r.LINEAR_MIPMAP_NEAREST,[nn]:r.LINEAR_MIPMAP_LINEAR},Y={[vd]:r.NEVER,[bd]:r.ALWAYS,[_d]:r.LESS,[eh]:r.LEQUAL,[yd]:r.EQUAL,[Sd]:r.GEQUAL,[xd]:r.GREATER,[Md]:r.NOTEQUAL};function z(C,S){if(S.type!==xi||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Ht&&S.magFilter!==Bo&&S.magFilter!==zs&&S.magFilter!==nn&&S.minFilter!==Ht&&S.minFilter!==Bo&&S.minFilter!==zs&&S.minFilter!==nn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,D[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,D[S.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,D[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,B[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,B[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ii||S.minFilter!==zs&&S.minFilter!==nn||S.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Z(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let L=S.source,M=d.get(L);M===void 0&&(M={},d.set(L,M));let T=(function(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()})(S);if(T!==C.__cacheKey){M[T]===void 0&&(M[T]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),M[T].usedTimes++;let N=M[C.__cacheKey];N!==void 0&&(M[C.__cacheKey].usedTimes--,N.usedTimes===0&&F(S)),C.__cacheKey=T,C.__webglTexture=M[T].texture}return O}function j(C,S,O){return Math.floor(Math.floor(C/O)/S)}function $(C,S,O){let L=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(L=r.TEXTURE_3D);let M=Z(C,S),T=S.source;t.bindTexture(L,C.__webglTexture,r.TEXTURE0+O);let N=i.get(T);if(T.version!==N.__version||M===!0){t.activeTexture(r.TEXTURE0+O);let R=Ye.getPrimaries(Ye.workingColorSpace),q=S.colorSpace===Xn?null:Ye.getPrimaries(S.colorSpace),k=S.colorSpace===Xn||R===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let V=v(S.image,!1,n.maxTextureSize);V=Ae(S,V);let se=s.convert(S.format,S.colorSpace),pe=s.convert(S.type),te,ye=y(S.internalFormat,se,pe,S.colorSpace,S.isVideoTexture);z(L,S);let Se=S.mipmaps,Ee=S.isVideoTexture!==!0,je=N.__version===void 0||M===!0,Je=T.dataReady,Ke=w(S,V);if(S.isDepthTexture)ye=x(S.format===Gs,S.type),je&&(Ee?t.texStorage2D(r.TEXTURE_2D,1,ye,V.width,V.height):t.texImage2D(r.TEXTURE_2D,0,ye,V.width,V.height,0,se,pe,null));else if(S.isDataTexture)if(Se.length>0){Ee&&je&&t.texStorage2D(r.TEXTURE_2D,Ke,ye,Se[0].width,Se[0].height);for(let fe=0,Ce=Se.length;fe<Ce;fe++)te=Se[fe],Ee?Je&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,te.width,te.height,se,pe,te.data):t.texImage2D(r.TEXTURE_2D,fe,ye,te.width,te.height,0,se,pe,te.data);S.generateMipmaps=!1}else Ee?(je&&t.texStorage2D(r.TEXTURE_2D,Ke,ye,V.width,V.height),Je&&(function(fe,Ce,Ve,It){let Me=fe.updateRanges;if(Me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Ve,It,Ce.data);else{Me.sort((U,wt)=>U.start-wt.start);let Qe=0;for(let U=1;U<Me.length;U++){let wt=Me[Qe],Lt=Me[U],lt=wt.start+wt.count,An=j(Lt.start,Ce.width,4),Cn=j(wt.start,Ce.width,4);Lt.start<=lt+1&&An===Cn&&j(Lt.start+Lt.count-1,Ce.width,4)===An?wt.count=Math.max(wt.count,Lt.start+Lt.count-wt.start):(++Qe,Me[Qe]=Lt)}Me.length=Qe+1;let He=r.getParameter(r.UNPACK_ROW_LENGTH),di=r.getParameter(r.UNPACK_SKIP_PIXELS),Vi=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ce.width);for(let U=0,wt=Me.length;U<wt;U++){let Lt=Me[U],lt=Math.floor(Lt.start/4),An=Math.ceil(Lt.count/4),Cn=lt%Ce.width,Hr=Math.floor(lt/Ce.width),na=An;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Cn),r.pixelStorei(r.UNPACK_SKIP_ROWS,Hr),t.texSubImage2D(r.TEXTURE_2D,0,Cn,Hr,na,1,Ve,It,Ce.data)}fe.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,He),r.pixelStorei(r.UNPACK_SKIP_PIXELS,di),r.pixelStorei(r.UNPACK_SKIP_ROWS,Vi)}})(S,V,se,pe)):t.texImage2D(r.TEXTURE_2D,0,ye,V.width,V.height,0,se,pe,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,ye,Se[0].width,Se[0].height,V.depth);for(let fe=0,Ce=Se.length;fe<Ce;fe++)if(te=Se[fe],S.format!==zt)if(se!==null)if(Ee){if(Je)if(S.layerUpdates.size>0){let Ve=oh(te.width,te.height,S.format,S.type);for(let It of S.layerUpdates){let Me=te.data.subarray(It*Ve/te.data.BYTES_PER_ELEMENT,(It+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,It,te.width,te.height,1,se,Me)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,V.depth,se,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,ye,te.width,te.height,V.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Je&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,te.width,te.height,V.depth,se,pe,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,ye,te.width,te.height,V.depth,0,se,pe,te.data)}else{Ee&&je&&t.texStorage2D(r.TEXTURE_2D,Ke,ye,Se[0].width,Se[0].height);for(let fe=0,Ce=Se.length;fe<Ce;fe++)te=Se[fe],S.format!==zt?se!==null?Ee?Je&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,te.width,te.height,se,te.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,ye,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Je&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,te.width,te.height,se,pe,te.data):t.texImage2D(r.TEXTURE_2D,fe,ye,te.width,te.height,0,se,pe,te.data)}else if(S.isDataArrayTexture)if(Ee){if(je&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,ye,V.width,V.height,V.depth),Je)if(S.layerUpdates.size>0){let fe=oh(V.width,V.height,S.format,S.type);for(let Ce of S.layerUpdates){let Ve=V.data.subarray(Ce*fe/V.data.BYTES_PER_ELEMENT,(Ce+1)*fe/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ce,V.width,V.height,1,se,pe,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,se,pe,V.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ye,V.width,V.height,V.depth,0,se,pe,V.data);else if(S.isData3DTexture)Ee?(je&&t.texStorage3D(r.TEXTURE_3D,Ke,ye,V.width,V.height,V.depth),Je&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,se,pe,V.data)):t.texImage3D(r.TEXTURE_3D,0,ye,V.width,V.height,V.depth,0,se,pe,V.data);else if(S.isFramebufferTexture){if(je)if(Ee)t.texStorage2D(r.TEXTURE_2D,Ke,ye,V.width,V.height);else{let fe=V.width,Ce=V.height;for(let Ve=0;Ve<Ke;Ve++)t.texImage2D(r.TEXTURE_2D,Ve,ye,fe,Ce,0,se,pe,null),fe>>=1,Ce>>=1}}else if(Se.length>0){if(Ee&&je){let fe=re(Se[0]);t.texStorage2D(r.TEXTURE_2D,Ke,ye,fe.width,fe.height)}for(let fe=0,Ce=Se.length;fe<Ce;fe++)te=Se[fe],Ee?Je&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,se,pe,te):t.texImage2D(r.TEXTURE_2D,fe,ye,se,pe,te);S.generateMipmaps=!1}else if(Ee){if(je){let fe=re(V);t.texStorage2D(r.TEXTURE_2D,Ke,ye,fe.width,fe.height)}Je&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,pe,V)}else t.texImage2D(r.TEXTURE_2D,0,ye,se,pe,V);f(S)&&g(L),N.__version=T.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,O,L,M,T){let N=s.convert(O.format,O.colorSpace),R=s.convert(O.type),q=y(O.internalFormat,N,R,O.colorSpace),k=i.get(S),V=i.get(O);if(V.__renderTarget=S,!k.__hasExternalTextures){let se=Math.max(1,S.width>>T),pe=Math.max(1,S.height>>T);M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?t.texImage3D(M,T,q,se,pe,S.depth,0,N,R,null):t.texImage2D(M,T,q,se,pe,0,N,R,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,M,V.__webglTexture,0,ge(S)):(M===r.TEXTURE_2D||M>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,M,V.__webglTexture,T),t.bindFramebuffer(r.FRAMEBUFFER,null)}function he(C,S,O){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let L=S.depthTexture,M=L&&L.isDepthTexture?L.type:null,T=x(S.stencilBuffer,M),N=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=ge(S);oe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,R,T,S.width,S.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,R,T,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,T,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,C)}else{let L=S.textures;for(let M=0;M<L.length;M++){let T=L[M],N=s.convert(T.format,T.colorSpace),R=s.convert(T.type),q=y(T.internalFormat,N,R,T.colorSpace),k=ge(S);O&&oe(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,q,S.width,S.height):oe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,q,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,q,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function _e(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=i.get(S.depthTexture);O.__renderTarget=S,O.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let L=O.__webglTexture,M=ge(S);if(S.depthTexture.format===ks)oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,L,0);else{if(S.depthTexture.format!==Gs)throw new Error("Unknown depthTexture format");oe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0,M):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,L,0)}}function ve(C){let S=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let L=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),L){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,L.removeEventListener("dispose",M)};L.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=L}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let L=C.texture.mipmaps;L&&L.length>0?_e(S.__webglFramebuffer[0],C):_e(S.__webglFramebuffer,C)}else if(O){S.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[L]),S.__webglDepthbuffer[L]===void 0)S.__webglDepthbuffer[L]=r.createRenderbuffer(),he(S.__webglDepthbuffer[L],C,!1);else{let M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=S.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,T),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,T)}}else{let L=C.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),he(S.__webglDepthbuffer,C,!1);else{let M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,T),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,T)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Q=[],ae=[];function ge(C){return Math.min(n.maxSamples,C.samples)}function oe(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(C,S){let O=C.colorSpace,L=C.format,M=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Fn&&O!==Xn&&(Ye.getTransfer(O)===tt?L===zt&&M===Fi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=function(){let C=I;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),I+=1,C},this.resetTextureUnits=function(){I=0},this.setTexture2D=G,this.setTexture2DArray=function(C,S){let O=i.get(C);C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version?$(O,C,S):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(C,S){let O=i.get(C);C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version?$(O,C,S):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(C,S){let O=i.get(C);C.version>0&&O.__version!==C.version?(function(L,M,T){if(M.image.length!==6)return;let N=Z(L,M),R=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+T);let q=i.get(R);if(R.version!==q.__version||N===!0){t.activeTexture(r.TEXTURE0+T);let k=Ye.getPrimaries(Ye.workingColorSpace),V=M.colorSpace===Xn?null:Ye.getPrimaries(M.colorSpace),se=M.colorSpace===Xn||k===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let Me=0;Me<6;Me++)ye[Me]=pe||te?te?M.image[Me].image:M.image[Me]:v(M.image[Me],!0,n.maxCubemapSize),ye[Me]=Ae(M,ye[Me]);let Se=ye[0],Ee=s.convert(M.format,M.colorSpace),je=s.convert(M.type),Je=y(M.internalFormat,Ee,je,M.colorSpace),Ke=M.isVideoTexture!==!0,fe=q.__version===void 0||N===!0,Ce=R.dataReady,Ve,It=w(M,Se);if(z(r.TEXTURE_CUBE_MAP,M),pe){Ke&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,It,Je,Se.width,Se.height);for(let Me=0;Me<6;Me++){Ve=ye[Me].mipmaps;for(let Qe=0;Qe<Ve.length;Qe++){let He=Ve[Qe];M.format!==zt?Ee!==null?Ke?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,He.width,He.height,Ee,He.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,Je,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,He.width,He.height,Ee,je,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,Je,He.width,He.height,0,Ee,je,He.data)}}}else{if(Ve=M.mipmaps,Ke&&fe){Ve.length>0&&It++;let Me=re(ye[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,It,Je,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(te){Ke?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ye[Me].width,ye[Me].height,Ee,je,ye[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Je,ye[Me].width,ye[Me].height,0,Ee,je,ye[Me].data);for(let Qe=0;Qe<Ve.length;Qe++){let He=Ve[Qe].image[Me].image;Ke?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,He.width,He.height,Ee,je,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,Je,He.width,He.height,0,Ee,je,He.data)}}else{Ke?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ee,je,ye[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Je,Ee,je,ye[Me]);for(let Qe=0;Qe<Ve.length;Qe++){let He=Ve[Qe];Ke?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,Ee,je,He.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,Je,Ee,je,He.image[Me])}}}f(M)&&g(r.TEXTURE_CUBE_MAP),q.__version=R.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version})(O,C,S):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(C,S,O){let L=i.get(C);S!==void 0&&J(L.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ve(C)},this.setupRenderTarget=function(C){let S=C.texture,O=i.get(C),L=i.get(S);C.addEventListener("dispose",P);let M=C.textures,T=C.isWebGLCubeRenderTarget===!0,N=M.length>1;if(N||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=S.version,a.memory.textures++),T){O.__webglFramebuffer=[];for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[R]=[];for(let q=0;q<S.mipmaps.length;q++)O.__webglFramebuffer[R][q]=r.createFramebuffer()}else O.__webglFramebuffer[R]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let R=0;R<S.mipmaps.length;R++)O.__webglFramebuffer[R]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(N)for(let R=0,q=M.length;R<q;R++){let k=i.get(M[R]);k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let R=0;R<M.length;R++){let q=M[R];O.__webglColorRenderbuffer[R]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[R]);let k=s.convert(q.format,q.colorSpace),V=s.convert(q.type),se=y(q.internalFormat,k,V,q.colorSpace,C.isXRRenderTarget===!0),pe=ge(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,se,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+R,r.RENDERBUFFER,O.__webglColorRenderbuffer[R])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),he(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(T){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),z(r.TEXTURE_CUBE_MAP,S);for(let R=0;R<6;R++)if(S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)J(O.__webglFramebuffer[R][q],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,q);else J(O.__webglFramebuffer[R],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);f(S)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){for(let R=0,q=M.length;R<q;R++){let k=M[R],V=i.get(k),se=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),z(se,k),J(O.__webglFramebuffer,C,k,r.COLOR_ATTACHMENT0+R,se,0),f(k)&&g(se)}t.unbindTexture()}else{let R=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(R,L.__webglTexture),z(R,S),S.mipmaps&&S.mipmaps.length>0)for(let q=0;q<S.mipmaps.length;q++)J(O.__webglFramebuffer[q],C,S,r.COLOR_ATTACHMENT0,R,q);else J(O.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,R,0);f(S)&&g(R),t.unbindTexture()}C.depthBuffer&&ve(C)},this.updateRenderTargetMipmap=function(C){let S=C.textures;for(let O=0,L=S.length;O<L;O++){let M=S[O];if(f(M)){let T=_(C),N=i.get(M).__webglTexture;t.bindTexture(T,N),g(T),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(oe(C)===!1){let S=C.textures,O=C.width,L=C.height,M=r.COLOR_BUFFER_BIT,T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=i.get(C),R=S.length>1;if(R)for(let k=0;k<S.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer);let q=C.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let k=0;k<S.length;k++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(M|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(M|=r.STENCIL_BUFFER_BIT)),R){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,N.__webglColorRenderbuffer[k]);let V=i.get(S[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,V,0)}r.blitFramebuffer(0,0,O,L,0,0,O,L,M,r.NEAREST),c===!0&&(Q.length=0,ae.length=0,Q.push(r.COLOR_ATTACHMENT0+k),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(T),ae.push(T),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ae)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),R)for(let k=0;k<S.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,N.__webglColorRenderbuffer[k]);let V=i.get(S[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,V,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=J,this.useMultisampledRTT=oe}function rg(r,e){return{convert:function(t,i=Xn){let n,s=Ye.getTransfer(i);if(t===Fi)return r.UNSIGNED_BYTE;if(t===ko)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Go)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===bc)return r.BYTE;if(t===wc)return r.SHORT;if(t===Cr)return r.UNSIGNED_SHORT;if(t===zo)return r.INT;if(t===Wn)return r.UNSIGNED_INT;if(t===xi)return r.FLOAT;if(t===Rr)return r.HALF_FLOAT;if(t===hd)return r.ALPHA;if(t===ud)return r.RGB;if(t===zt)return r.RGBA;if(t===ks)return r.DEPTH_COMPONENT;if(t===Gs)return r.DEPTH_STENCIL;if(t===Vo)return r.RED;if(t===Ho)return r.RED_INTEGER;if(t===dd)return r.RG;if(t===Ec)return r.RG_INTEGER;if(t===Ac)return r.RGBA_INTEGER;if(t===Wo||t===Xo||t===jo||t===qo)if(s===tt){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Wo)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Xo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===jo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===qo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Wo)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Xo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===jo)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===qo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Cc||t===Rc||t===Pc||t===Ic){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Cc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Rc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Pc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ic)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Lc||t===Dc||t===Uc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Lc||t===Dc)return s===tt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Uc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Nc||t===Fc||t===Oc||t===Bc||t===zc||t===kc||t===Gc||t===Vc||t===Hc||t===Wc||t===Xc||t===jc||t===qc||t===Yc){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Nc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Fc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Oc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Bc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===zc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===kc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Gc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Vc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Hc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Wc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Xc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===jc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===qc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Yc)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Yo||t===Zc||t===Jc){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Yo)return s===tt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Zc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Jc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===pd||t===Kc||t===$c||t===Qc){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Yo)return n.COMPRESSED_RED_RGTC1_EXT;if(t===Kc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===$c)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Qc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Pr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Qo=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ct({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends $i{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,v=new xh,f={},g=t.getContextAttributes(),_=null,y=null,x=[],w=[],E=new ne,P=null,F=new _t;F.viewport=new st;let I=new _t;I.viewport=new st;let G=[F,I],D=new Co,B=null,Y=null;function z(Q){let ae=w.indexOf(Q.inputSource);if(ae===-1)return;let ge=x[ae];ge!==void 0&&(ge.update(Q.inputSource,Q.frame,l||a),ge.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Z(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",Z),n.removeEventListener("inputsourceschange",j);for(let Q=0;Q<x.length;Q++){let ae=w[Q];ae!==null&&(w[Q]=null,x[Q].disconnect(ae))}B=null,Y=null,v.reset();for(let Q in f)delete f[Q];e.setRenderTarget(_),p=null,d=null,u=null,n=null,y=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function j(Q){for(let ae=0;ae<Q.removed.length;ae++){let ge=Q.removed[ae],oe=w.indexOf(ge);oe>=0&&(w[oe]=null,x[oe].disconnect(ge))}for(let ae=0;ae<Q.added.length;ae++){let ge=Q.added[ae],oe=w.indexOf(ge);if(oe===-1){for(let re=0;re<x.length;re++){if(re>=w.length){w.push(ge),oe=re;break}if(w[re]===null){w[re]=ge,oe=re;break}}if(oe===-1)break}let Ae=x[oe];Ae&&Ae.connect(ge)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=x[Q];return ae===void 0&&(ae=new xr,x[Q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=x[Q];return ae===void 0&&(ae=new xr,x[Q]=ae),ae.getGripSpace()},this.getHand=function(Q){let ae=x[Q];return ae===void 0&&(ae=new xr,x[Q]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(_=e.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",Z),n.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(n,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Gs:ks,ge=g.stencil?Pr:Wn);let Ae={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};d=u.createProjectionLayer(Ae),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Li(d.textureWidth,d.textureHeight,{format:zt,type:Fi,depthTexture:new vs(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,ae),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Li(p.framebufferWidth,p.framebufferHeight,{format:zt,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),ve.setContext(n),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let $=new A,J=new A;function he(Q,ae){ae===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ae=Q.near,ge=Q.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),D.near=I.near=F.near=ae,D.far=I.far=F.far=ge,B===D.near&&Y===D.far||(n.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,Y=D.far),D.layers.mask=6|Q.layers.mask,F.layers.mask=3&D.layers.mask,I.layers.mask=5&D.layers.mask;let oe=Q.parent,Ae=D.cameras;he(D,oe);for(let re=0;re<Ae.length;re++)he(Ae[re],oe);Ae.length===2?(function(re,C,S){$.setFromMatrixPosition(C.matrixWorld),J.setFromMatrixPosition(S.matrixWorld);let O=$.distanceTo(J),L=C.projectionMatrix.elements,M=S.projectionMatrix.elements,T=L[14]/(L[10]-1),N=L[14]/(L[10]+1),R=(L[9]+1)/L[5],q=(L[9]-1)/L[5],k=(L[8]-1)/L[0],V=(M[8]+1)/M[0],se=T*k,pe=T*V,te=O/(-k+V),ye=te*-k;if(C.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ye),re.translateZ(te),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),L[10]===-1)re.projectionMatrix.copy(C.projectionMatrix),re.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let Se=T+te,Ee=N+te,je=se-ye,Je=pe+(O-ye),Ke=R*N/Ee*Se,fe=q*N/Ee*Se;re.projectionMatrix.makePerspective(je,Je,Ke,fe,Se,Ee),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}})(D,F,I):D.projectionMatrix.copy(F.projectionMatrix),(function(re,C,S){S===null?re.matrix.copy(C.matrixWorld):(re.matrix.copy(S.matrixWorld),re.matrix.invert(),re.matrix.multiply(C.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(C.projectionMatrix),re.projectionMatrixInverse.copy(C.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=2*Ga*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)})(Q,D,oe)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(Q){return f[Q]};let _e=null,ve=new tp;ve.setAnimationLoop(function(Q,ae){if(h=ae.getViewerPose(l||a),m=ae,h!==null){let ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let oe=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,oe=!0);for(let re=0;re<ge.length;re++){let C=ge[re],S=null;if(p!==null)S=p.getViewport(C);else{let L=u.getViewSubImage(d,C);S=L.viewport,re===0&&(e.setRenderTargetTextures(y,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(y))}let O=G[re];O===void 0&&(O=new _t,O.layers.enable(re),O.viewport=new st,G[re]=O),O.matrix.fromArray(C.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(C.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(S.x,S.y,S.width,S.height),re===0&&(D.matrix.copy(O.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),oe===!0&&D.cameras.push(O)}let Ae=n.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&u){let re=u.getDepthInformation(ge[0]);re&&re.isValid&&re.texture&&v.init(re,n.renderState)}if(Ae&&Ae.includes("camera-access")&&(e.state.unbindTexture(),u))for(let re=0;re<ge.length;re++){let C=ge[re].camera;if(C){let S=f[C];S||(S=new Qo,f[C]=S);let O=u.getCameraImage(C);S.sourceTexture=O}}}for(let ge=0;ge<x.length;ge++){let oe=w[ge],Ae=x[ge];oe!==null&&Ae!==void 0&&Ae.update(oe,ae,l||a)}_e&&_e(Q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}),this.setAnimationLoop=function(Q){_e=Q},this.dispose=function(){}}},Yn=new Jt,sg=new Fe;function ag(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Qt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Qt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(n.envMap.value=o,Yn.copy(c),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),n.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Yn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,rh(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(n,s,c)):s.isMeshMatcapMaterial?(i(n,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function og(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let v=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let g=f.uniforms,_=0,y=16;for(let w=0,E=g.length;w<E;w++){let P=Array.isArray(g[w])?g[w]:[g[w]];for(let F=0,I=P.length;F<I;F++){let G=P[F],D=Array.isArray(G.value)?G.value:[G.value];for(let B=0,Y=D.length;B<Y;B++){let z=l(D[B]),Z=_%y,j=Z%z.boundary,$=Z+j;_+=j,$!==0&&y-$<z.storage&&(_+=y-$),G.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=z.storage}}}let x=_%y;x>0&&(_+=y-x),f.__size=_,f.__cache={}})(u),p=(function(f){let g=(function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let _=r.createBuffer(),y=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,_),_})(u),n[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let v=e.render.frame;s[u.id]!==v&&((function(f){let g=n[f.id],_=f.uniforms,y=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let x=0,w=_.length;x<w;x++){let E=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,F=E.length;P<F;P++){let I=E[P];if(c(I,x,P,y)===!0){let G=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],B=0;for(let Y=0;Y<D.length;Y++){let z=D[Y],Z=l(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,G+B,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,G,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var el=class{constructor(e={}){let{canvas:t=wd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=qt;let E=0,P=0,F=null,I=-1,G=null,D=new st,B=new st,Y=null,z=new Re(0),Z=0,j=t.width,$=t.height,J=1,he=null,_e=null,ve=new st(0,0,j,$),Q=new st(0,0,j,$),ae=!1,ge=new Mn,oe=!1,Ae=!1,re=new Fe,C=new A,S=new st,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function M(){return F===null?J:1}let T,N,R,q,k,V,se,pe,te,ye,Se,Ee,je,Je,Ke,fe,Ce,Ve,It,Me,Qe,He,di,Vi,U=i;function wt(b,H){return t.getContext(b,H)}try{let b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",An,!1),t.addEventListener("webglcontextrestored",Cn,!1),t.addEventListener("webglcontextcreationerror",Hr,!1),U===null){let H="webgl2";if(U=wt(H,b),U===null)throw wt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}function Lt(){T=new Hf(U),T.init(),He=new rg(U,T),N=new Bf(U,T,e,He),R=new ig(U,T),N.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),q=new jf(U),k=new jm,V=new ng(U,T,R,k,N,He,q),se=new kf(x),pe=new Vf(x),te=new Df(U),di=new Ff(U,te),ye=new Wf(U,te,q,di),Se=new Yf(U,ye,te,q),It=new qf(U,N,V),fe=new zf(k),Ee=new Xm(x,se,pe,T,N,di,fe),je=new ag(x,k),Je=new Ym,Ke=new Qm(T),Ve=new Nf(x,se,pe,R,Se,p,c),Ce=new eg(x,Se,N),Vi=new og(U,q,N,R),Me=new Of(U,T,q),Qe=new Xf(U,T,q),q.programs=Ee.programs,x.capabilities=N,x.extensions=T,x.properties=k,x.renderLists=Je,x.shadowMap=Ce,x.state=R,x.info=q}Lt();let lt=new Mh(x,U);function An(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Cn(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=q.autoReset,H=Ce.enabled,X=Ce.autoUpdate,K=Ce.needsUpdate,W=Ce.type;Lt(),q.autoReset=b,Ce.enabled=H,Ce.autoUpdate=X,Ce.needsUpdate=K,Ce.type=W}function Hr(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function na(b){let H=b.target;H.removeEventListener("dispose",na),(function(X){(function(K){let W=k.get(K).programs;W!==void 0&&(W.forEach(function(ie){Ee.releaseProgram(ie)}),K.isShaderMaterial&&Ee.releaseShaderCache(K))})(X),k.remove(X)})(H)}function Ml(b,H,X){b.transparent===!0&&b.side===Rt&&b.forceSinglePass===!1?(b.side=Qt,b.needsUpdate=!0,sa(b,H,X),b.side=Tr,b.needsUpdate=!0,sa(b,H,X),b.side=Rt):sa(b,H,X)}this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=T.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=T.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(b){b!==void 0&&(J=b,this.setSize(j,$,!1))},this.getSize=function(b){return b.set(j,$)},this.setSize=function(b,H,X=!0){lt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=b,$=H,t.width=Math.floor(b*J),t.height=Math.floor(H*J),X===!0&&(t.style.width=b+"px",t.style.height=H+"px"),this.setViewport(0,0,b,H))},this.getDrawingBufferSize=function(b){return b.set(j*J,$*J).floor()},this.setDrawingBufferSize=function(b,H,X){j=b,$=H,J=X,t.width=Math.floor(b*X),t.height=Math.floor(H*X),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,H,X,K){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,H,X,K),R.viewport(D.copy(ve).multiplyScalar(J).round())},this.getScissor=function(b){return b.copy(Q)},this.setScissor=function(b,H,X,K){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,H,X,K),R.scissor(B.copy(Q).multiplyScalar(J).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(b){R.setScissorTest(ae=b)},this.setOpaqueSort=function(b){he=b},this.setTransparentSort=function(b){_e=b},this.getClearColor=function(b){return b.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,X=!0){let K=0;if(b){let W=!1;if(F!==null){let ie=F.texture.format;W=ie===Ac||ie===Ec||ie===Ho}if(W){let ie=F.texture.type,me=ie===Fi||ie===Wn||ie===Cr||ie===Pr||ie===ko||ie===Go,xe=Ve.getClearColor(),be=Ve.getClearAlpha(),Ie=xe.r,De=xe.g,Le=xe.b;me?(m[0]=Ie,m[1]=De,m[2]=Le,m[3]=be,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ie,v[1]=De,v[2]=Le,v[3]=be,U.clearBufferiv(U.COLOR,0,v))}else K|=U.COLOR_BUFFER_BIT}H&&(K|=U.DEPTH_BUFFER_BIT),X&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",An,!1),t.removeEventListener("webglcontextrestored",Cn,!1),t.removeEventListener("webglcontextcreationerror",Hr,!1),Ve.dispose(),Je.dispose(),Ke.dispose(),k.dispose(),se.dispose(),pe.dispose(),Se.dispose(),di.dispose(),Vi.dispose(),Ee.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Gh),lt.removeEventListener("sessionend",Vh),Rn.stop()},this.renderBufferDirect=function(b,H,X,K,W,ie){H===null&&(H=O);let me=W.isMesh&&W.matrixWorld.determinant()<0,xe=(function(We,ct,At,ze,Ue){ct.isScene!==!0&&(ct=O),V.resetTextureUnits();let pi=ct.fog,wl=ze.isMeshStandardMaterial?ct.environment:null,aa=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Fn,cn=(ze.isMeshStandardMaterial?pe:se).get(ze.envMap||wl),Ti=ze.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,ir=!!At.attributes.tangent&&(!!ze.normalMap||ze.anisotropy>0),Hi=!!At.morphAttributes.position,Tl=!!At.morphAttributes.normal,nr=!!At.morphAttributes.color,Yh=tn;ze.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(Yh=x.toneMapping));let Zh=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,jp=Zh!==void 0?Zh.length:0,Xe=k.get(ze),qp=g.state.lights;if(oe===!0&&(Ae===!0||We!==G)){let ri=We===G&&ze.id===I;fe.setState(ze,We,ri)}let fi=!1;ze.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==qp.state.version||Xe.outputColorSpace!==aa||Ue.isBatchedMesh&&Xe.batching===!1?fi=!0:Ue.isBatchedMesh||Xe.batching!==!0?Ue.isBatchedMesh&&Xe.batchingColor===!0&&Ue.colorTexture===null||Ue.isBatchedMesh&&Xe.batchingColor===!1&&Ue.colorTexture!==null||Ue.isInstancedMesh&&Xe.instancing===!1?fi=!0:Ue.isInstancedMesh||Xe.instancing!==!0?Ue.isSkinnedMesh&&Xe.skinning===!1?fi=!0:Ue.isSkinnedMesh||Xe.skinning!==!0?Ue.isInstancedMesh&&Xe.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&Xe.instancingColor===!1&&Ue.instanceColor!==null||Ue.isInstancedMesh&&Xe.instancingMorph===!0&&Ue.morphTexture===null||Ue.isInstancedMesh&&Xe.instancingMorph===!1&&Ue.morphTexture!==null||Xe.envMap!==cn||ze.fog===!0&&Xe.fog!==pi?fi=!0:Xe.numClippingPlanes===void 0||Xe.numClippingPlanes===fe.numPlanes&&Xe.numIntersection===fe.numIntersection?(Xe.vertexAlphas!==Ti||Xe.vertexTangents!==ir||Xe.morphTargets!==Hi||Xe.morphNormals!==Tl||Xe.morphColors!==nr||Xe.toneMapping!==Yh||Xe.morphTargetsCount!==jp)&&(fi=!0):fi=!0:fi=!0:fi=!0:fi=!0:(fi=!0,Xe.__version=ze.version);let Pn=Xe.currentProgram;fi===!0&&(Pn=sa(ze,ct,Ue));let Jh=!1,Wr=!1,El=!1,gt=Pn.getUniforms(),hn=Xe.uniforms;if(R.useProgram(Pn.program)&&(Jh=!0,Wr=!0,El=!0),ze.id!==I&&(I=ze.id,Wr=!0),Jh||G!==We){R.buffers.depth.getReversed()&&We.reversedDepth!==!0&&(We._reversedDepth=!0,We.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",We.projectionMatrix),gt.setValue(U,"viewMatrix",We.matrixWorldInverse);let ri=gt.map.cameraPosition;ri!==void 0&&ri.setValue(U,C.setFromMatrixPosition(We.matrixWorld)),N.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(We.far+1)/Math.LN2)),(ze.isMeshPhongMaterial||ze.isMeshToonMaterial||ze.isMeshLambertMaterial||ze.isMeshBasicMaterial||ze.isMeshStandardMaterial||ze.isShaderMaterial)&&gt.setValue(U,"isOrthographic",We.isOrthographicCamera===!0),G!==We&&(G=We,Wr=!0,El=!0)}if(Ue.isSkinnedMesh){gt.setOptional(U,Ue,"bindMatrix"),gt.setOptional(U,Ue,"bindMatrixInverse");let ri=Ue.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),gt.setValue(U,"boneTexture",ri.boneTexture,V))}Ue.isBatchedMesh&&(gt.setOptional(U,Ue,"batchingTexture"),gt.setValue(U,"batchingTexture",Ue._matricesTexture,V),gt.setOptional(U,Ue,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",Ue._indirectTexture,V),gt.setOptional(U,Ue,"batchingColorTexture"),Ue._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",Ue._colorsTexture,V));let Al=At.morphAttributes;Al.position===void 0&&Al.normal===void 0&&Al.color===void 0||It.update(Ue,At,Pn),(Wr||Xe.receiveShadow!==Ue.receiveShadow)&&(Xe.receiveShadow=Ue.receiveShadow,gt.setValue(U,"receiveShadow",Ue.receiveShadow)),ze.isMeshGouraudMaterial&&ze.envMap!==null&&(hn.envMap.value=cn,hn.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),ze.isMeshStandardMaterial&&ze.envMap===null&&ct.environment!==null&&(hn.envMapIntensity.value=ct.environmentIntensity),Wr&&(gt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&(mi=El,(Ei=hn).ambientLightColor.needsUpdate=mi,Ei.lightProbe.needsUpdate=mi,Ei.directionalLights.needsUpdate=mi,Ei.directionalLightShadows.needsUpdate=mi,Ei.pointLights.needsUpdate=mi,Ei.pointLightShadows.needsUpdate=mi,Ei.spotLights.needsUpdate=mi,Ei.spotLightShadows.needsUpdate=mi,Ei.rectAreaLights.needsUpdate=mi,Ei.hemisphereLights.needsUpdate=mi),pi&&ze.fog===!0&&je.refreshFogUniforms(hn,pi),je.refreshMaterialUniforms(hn,ze,J,$,g.state.transmissionRenderTarget[We.id]),Dr.upload(U,jh(Xe),hn,V));var Ei,mi;if(ze.isShaderMaterial&&ze.uniformsNeedUpdate===!0&&(Dr.upload(U,jh(Xe),hn,V),ze.uniformsNeedUpdate=!1),ze.isSpriteMaterial&&gt.setValue(U,"center",Ue.center),gt.setValue(U,"modelViewMatrix",Ue.modelViewMatrix),gt.setValue(U,"normalMatrix",Ue.normalMatrix),gt.setValue(U,"modelMatrix",Ue.matrixWorld),ze.isShaderMaterial||ze.isRawShaderMaterial){let ri=ze.uniformsGroups;for(let Cl=0,Yp=ri.length;Cl<Yp;Cl++){let Kh=ri[Cl];Vi.update(Kh,Pn),Vi.bind(Kh,Pn)}}return Pn})(b,H,X,K,W);R.setMaterial(K,me);let be=X.index,Ie=1;if(K.wireframe===!0){if(be=ye.getWireframeAttribute(X),be===void 0)return;Ie=2}let De=X.drawRange,Le=X.attributes.position,Be=De.start*Ie,at=(De.start+De.count)*Ie;ie!==null&&(Be=Math.max(Be,ie.start*Ie),at=Math.min(at,(ie.start+ie.count)*Ie)),be!==null?(Be=Math.max(Be,0),at=Math.min(at,be.count)):Le!=null&&(Be=Math.max(Be,0),at=Math.min(at,Le.count));let ut=at-Be;if(ut<0||ut===1/0)return;let mt;di.setup(W,K,xe,X,be);let ot=Me;if(be!==null&&(mt=te.get(be),ot=Qe,ot.setIndex(mt)),W.isMesh)K.wireframe===!0?(R.setLineWidth(K.wireframeLinewidth*M()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(W.isLine){let We=K.linewidth;We===void 0&&(We=1),R.setLineWidth(We*M()),W.isLineSegments?ot.setMode(U.LINES):W.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else W.isPoints?ot.setMode(U.POINTS):W.isSprite&&ot.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)On("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(T.get("WEBGL_multi_draw"))ot.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let We=W._multiDrawStarts,ct=W._multiDrawCounts,At=W._multiDrawCount,ze=be?te.get(be).bytesPerElement:1,Ue=k.get(K).currentProgram.getUniforms();for(let pi=0;pi<At;pi++)Ue.setValue(U,"_gl_DrawID",pi),ot.render(We[pi]/ze,ct[pi])}else if(W.isInstancedMesh)ot.renderInstances(Be,ut,W.count);else if(X.isInstancedBufferGeometry){let We=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ct=Math.min(X.instanceCount,We);ot.renderInstances(Be,ut,ct)}else ot.render(Be,ut)},this.compile=function(b,H,X=null){X===null&&(X=b),g=Ke.get(X),g.init(H),y.push(g),X.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),b!==X&&b.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let K=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ie=W.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){let xe=ie[me];Ml(xe,X,W),K.add(xe)}else Ml(ie,X,W),K.add(ie)}),g=y.pop(),K},this.compileAsync=function(b,H,X=null){let K=this.compile(b,H,X);return new Promise(W=>{function ie(){K.forEach(function(me){k.get(me).currentProgram.isReady()&&K.delete(me)}),K.size!==0?setTimeout(ie,10):W(b)}T.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Sl=null;function Gh(){Rn.stop()}function Vh(){Rn.start()}let Rn=new tp;function bl(b,H,X,K){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ge.intersectsSprite(b)){K&&S.setFromMatrixPosition(b.matrixWorld).applyMatrix4(re);let ie=Se.update(b),me=b.material;me.visible&&f.push(b,ie,me,X,S.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ge.intersectsObject(b))){let ie=Se.update(b),me=b.material;if(K&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),S.copy(b.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),S.copy(ie.boundingSphere.center)),S.applyMatrix4(b.matrixWorld).applyMatrix4(re)),Array.isArray(me)){let xe=ie.groups;for(let be=0,Ie=xe.length;be<Ie;be++){let De=xe[be],Le=me[De.materialIndex];Le&&Le.visible&&f.push(b,ie,Le,X,S.z,De)}}else me.visible&&f.push(b,ie,me,X,S.z,null)}}let W=b.children;for(let ie=0,me=W.length;ie<me;ie++)bl(W[ie],H,X,K)}function Hh(b,H,X,K){let W=b.opaque,ie=b.transmissive,me=b.transparent;g.setupLightsView(X),oe===!0&&fe.setGlobalState(x.clippingPlanes,X),K&&R.viewport(D.copy(K)),W.length>0&&ra(W,H,X),ie.length>0&&ra(ie,H,X),me.length>0&&ra(me,H,X),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Wh(b,H,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[K.id]===void 0&&(g.state.transmissionRenderTarget[K.id]=new Li(1,1,{generateMipmaps:!0,type:T.has("EXT_color_buffer_half_float")||T.has("EXT_color_buffer_float")?Rr:Fi,minFilter:nn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let W=g.state.transmissionRenderTarget[K.id],ie=K.viewport||D;W.setSize(ie.z*x.transmissionResolutionScale,ie.w*x.transmissionResolutionScale);let me=x.getRenderTarget(),xe=x.getActiveCubeFace(),be=x.getActiveMipmapLevel();x.setRenderTarget(W),x.getClearColor(z),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),L&&Ve.render(X);let Ie=x.toneMapping;x.toneMapping=tn;let De=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),g.setupLightsView(K),oe===!0&&fe.setGlobalState(x.clippingPlanes,K),ra(b,X,K),V.updateMultisampleRenderTarget(W),V.updateRenderTargetMipmap(W),T.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Be=0,at=H.length;Be<at;Be++){let ut=H[Be],mt=ut.object,ot=ut.geometry,We=ut.material,ct=ut.group;if(We.side===Rt&&mt.layers.test(K.layers)){let At=We.side;We.side=Qt,We.needsUpdate=!0,Xh(mt,X,K,ot,We,ct),We.side=At,We.needsUpdate=!0,Le=!0}}Le===!0&&(V.updateMultisampleRenderTarget(W),V.updateRenderTargetMipmap(W))}x.setRenderTarget(me,xe,be),x.setClearColor(z,Z),De!==void 0&&(K.viewport=De),x.toneMapping=Ie}function ra(b,H,X){let K=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ie=b.length;W<ie;W++){let me=b[W],xe=me.object,be=me.geometry,Ie=me.group,De=me.material;De.allowOverride===!0&&K!==null&&(De=K),xe.layers.test(X.layers)&&Xh(xe,H,X,be,De,Ie)}}function Xh(b,H,X,K,W,ie){b.onBeforeRender(x,H,X,K,W,ie),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(x,H,X,K,b,ie),W.transparent===!0&&W.side===Rt&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,x.renderBufferDirect(X,H,K,W,b,ie),W.side=Tr,W.needsUpdate=!0,x.renderBufferDirect(X,H,K,W,b,ie),W.side=Rt):x.renderBufferDirect(X,H,K,W,b,ie),b.onAfterRender(x,H,X,K,W,ie)}function sa(b,H,X){H.isScene!==!0&&(H=O);let K=k.get(b),W=g.state.lights,ie=g.state.shadowsArray,me=W.state.version,xe=Ee.getParameters(b,W.state,ie,H,X),be=Ee.getProgramCacheKey(xe),Ie=K.programs;K.environment=b.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(b.isMeshStandardMaterial?pe:se).get(b.envMap||K.environment),K.envMapRotation=K.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",na),Ie=new Map,K.programs=Ie);let De=Ie.get(be);if(De!==void 0){if(K.currentProgram===De&&K.lightsStateVersion===me)return qh(b,xe),De}else xe.uniforms=Ee.getUniforms(b),b.onBeforeCompile(xe,x),De=Ee.acquireProgram(xe,be),Ie.set(be,De),K.uniforms=xe.uniforms;let Le=K.uniforms;return(b.isShaderMaterial||b.isRawShaderMaterial)&&b.clipping!==!0||(Le.clippingPlanes=fe.uniform),qh(b,xe),K.needsLights=(function(Be){return Be.isMeshLambertMaterial||Be.isMeshToonMaterial||Be.isMeshPhongMaterial||Be.isMeshStandardMaterial||Be.isShadowMaterial||Be.isShaderMaterial&&Be.lights===!0})(b),K.lightsStateVersion=me,K.needsLights&&(Le.ambientLightColor.value=W.state.ambient,Le.lightProbe.value=W.state.probe,Le.directionalLights.value=W.state.directional,Le.directionalLightShadows.value=W.state.directionalShadow,Le.spotLights.value=W.state.spot,Le.spotLightShadows.value=W.state.spotShadow,Le.rectAreaLights.value=W.state.rectArea,Le.ltc_1.value=W.state.rectAreaLTC1,Le.ltc_2.value=W.state.rectAreaLTC2,Le.pointLights.value=W.state.point,Le.pointLightShadows.value=W.state.pointShadow,Le.hemisphereLights.value=W.state.hemi,Le.directionalShadowMap.value=W.state.directionalShadowMap,Le.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Le.spotShadowMap.value=W.state.spotShadowMap,Le.spotLightMatrix.value=W.state.spotLightMatrix,Le.spotLightMap.value=W.state.spotLightMap,Le.pointShadowMap.value=W.state.pointShadowMap,Le.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=De,K.uniformsList=null,De}function jh(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Dr.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function qh(b,H){let X=k.get(b);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}Rn.setAnimationLoop(function(b){Sl&&Sl(b)}),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(b){Sl=b,lt.setAnimationLoop(b),b===null?Rn.stop():Rn.start()},lt.addEventListener("sessionstart",Gh),lt.addEventListener("sessionend",Vh),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,H,F),g=Ke.get(b,y.length),g.init(H),y.push(g),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ge.setFromProjectionMatrix(re,Ki,H.reversedDepth),Ae=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,Ae),f=Je.get(b,_.length),f.init(),_.push(f),lt.enabled===!0&&lt.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&bl(ie,H,-1/0,x.sortObjects)}bl(b,H,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(he,_e),L=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,L&&Ve.addToRenderList(f,b),this.info.render.frame++,oe===!0&&fe.beginShadows();let X=g.state.shadowsArray;Ce.render(X,b,H),oe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=f.opaque,W=f.transmissive;if(g.setupLights(),H.isArrayCamera){let ie=H.cameras;if(W.length>0)for(let me=0,xe=ie.length;me<xe;me++)Wh(K,W,b,ie[me]);L&&Ve.render(b);for(let me=0,xe=ie.length;me<xe;me++){let be=ie[me];Hh(f,b,be,be.viewport)}}else W.length>0&&Wh(K,W,b,H),L&&Ve.render(b),Hh(f,b,H);F!==null&&P===0&&(V.updateMultisampleRenderTarget(F),V.updateRenderTargetMipmap(F)),b.isScene===!0&&b.onAfterRender(x,b,H),di.resetDefaultState(),I=-1,G=null,y.pop(),y.length>0?(g=y[y.length-1],oe===!0&&fe.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),f=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(b,H,X){let K=k.get(b);K.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),k.get(b.texture).__webglTexture=H,k.get(b.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:X,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let X=k.get(b);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0};let Hp=U.createFramebuffer();this.setRenderTarget=function(b,H=0,X=0){F=b,E=H,P=X;let K=!0,W=null,ie=!1,me=!1;if(b){let xe=k.get(b);if(xe.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(U.FRAMEBUFFER,null),K=!1;else if(xe.__webglFramebuffer===void 0)V.setupRenderTarget(b);else if(xe.__hasExternalTextures)V.rebindTextures(b,k.get(b.texture).__webglTexture,k.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let De=b.depthTexture;if(xe.__boundDepthTexture!==De){if(De!==null&&k.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ie=k.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(W=Array.isArray(Ie[H])?Ie[H][X]:Ie[H],ie=!0):W=b.samples>0&&V.useMultisampledRTT(b)===!1?k.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[X]:Ie,D.copy(b.viewport),B.copy(b.scissor),Y=b.scissorTest}else D.copy(ve).multiplyScalar(J).floor(),B.copy(Q).multiplyScalar(J).floor(),Y=ae;if(X!==0&&(W=Hp),R.bindFramebuffer(U.FRAMEBUFFER,W)&&K&&R.drawBuffers(b,W),R.viewport(D),R.scissor(B),R.setScissorTest(Y),ie){let xe=k.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,xe.__webglTexture,X)}else if(me){let xe=H;for(let be=0;be<b.textures.length;be++){let Ie=k.get(b.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ie.__webglTexture,X,xe)}}else if(b!==null&&X!==0){let xe=k.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xe.__webglTexture,X)}I=-1},this.readRenderTargetPixels=function(b,H,X,K,W,ie,me,xe=0){if(!b||!b.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=k.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){R.bindFramebuffer(U.FRAMEBUFFER,be);try{let Ie=b.textures[xe],De=Ie.format,Le=Ie.type;if(!N.textureFormatReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=b.width-K&&X>=0&&X<=b.height-W&&(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe),U.readPixels(H,X,K,W,He.convert(De),He.convert(Le),ie))}finally{let Ie=F!==null?k.get(F).__webglFramebuffer:null;R.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,H,X,K,W,ie,me,xe=0){if(!b||!b.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=k.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){if(H>=0&&H<=b.width-K&&X>=0&&X<=b.height-W){R.bindFramebuffer(U.FRAMEBUFFER,be);let Ie=b.textures[xe],De=Ie.format,Le=Ie.type;if(!N.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!N.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,ie.byteLength,U.STREAM_READ),b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xe),U.readPixels(H,X,K,W,He.convert(De),He.convert(Le),0);let at=F!==null?k.get(F).__webglFramebuffer:null;R.bindFramebuffer(U.FRAMEBUFFER,at);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Td(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ie),U.deleteBuffer(Be),U.deleteSync(ut),ie}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,H=null,X=0){let K=Math.pow(2,-X),W=Math.floor(b.image.width*K),ie=Math.floor(b.image.height*K),me=H!==null?H.x:0,xe=H!==null?H.y:0;V.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,me,xe,W,ie),R.unbindTexture()};let Wp=U.createFramebuffer(),Xp=U.createFramebuffer();this.copyTextureToTexture=function(b,H,X=null,K=null,W=0,ie=null){let me,xe,be,Ie,De,Le,Be,at,ut;ie===null&&(W!==0?(On("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=W,W=0):ie=0);let mt=b.isCompressedTexture?b.mipmaps[ie]:b.image;if(X!==null)me=X.max.x-X.min.x,xe=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,De=X.min.y,Le=X.isBox3?X.min.z:0;else{let Ti=Math.pow(2,-W);me=Math.floor(mt.width*Ti),xe=Math.floor(mt.height*Ti),be=b.isDataArrayTexture?mt.depth:b.isData3DTexture?Math.floor(mt.depth*Ti):1,Ie=0,De=0,Le=0}K!==null?(Be=K.x,at=K.y,ut=K.z):(Be=0,at=0,ut=0);let ot=He.convert(H.format),We=He.convert(H.type),ct;H.isData3DTexture?(V.setTexture3D(H,0),ct=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(V.setTexture2DArray(H,0),ct=U.TEXTURE_2D_ARRAY):(V.setTexture2D(H,0),ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let At=U.getParameter(U.UNPACK_ROW_LENGTH),ze=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ue=U.getParameter(U.UNPACK_SKIP_PIXELS),pi=U.getParameter(U.UNPACK_SKIP_ROWS),wl=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),U.pixelStorei(U.UNPACK_SKIP_ROWS,De),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);let aa=b.isDataArrayTexture||b.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let Ti=k.get(b),ir=k.get(H),Hi=k.get(Ti.__renderTarget),Tl=k.get(ir.__renderTarget);R.bindFramebuffer(U.READ_FRAMEBUFFER,Hi.__webglFramebuffer),R.bindFramebuffer(U.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let nr=0;nr<be;nr++)aa&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,k.get(b).__webglTexture,W,Le+nr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,k.get(H).__webglTexture,ie,ut+nr)),U.blitFramebuffer(Ie,De,me,xe,Be,at,me,xe,U.DEPTH_BUFFER_BIT,U.NEAREST);R.bindFramebuffer(U.READ_FRAMEBUFFER,null),R.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||k.has(b)){let Ti=k.get(b),ir=k.get(H);R.bindFramebuffer(U.READ_FRAMEBUFFER,Wp),R.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xp);for(let Hi=0;Hi<be;Hi++)aa?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ti.__webglTexture,W,Le+Hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ti.__webglTexture,W),cn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ir.__webglTexture,ie,ut+Hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ir.__webglTexture,ie),W!==0?U.blitFramebuffer(Ie,De,me,xe,Be,at,me,xe,U.COLOR_BUFFER_BIT,U.NEAREST):cn?U.copyTexSubImage3D(ct,ie,Be,at,ut+Hi,Ie,De,me,xe):U.copyTexSubImage2D(ct,ie,Be,at,Ie,De,me,xe);R.bindFramebuffer(U.READ_FRAMEBUFFER,null),R.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else cn?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(ct,ie,Be,at,ut,me,xe,be,ot,We,mt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(ct,ie,Be,at,ut,me,xe,be,ot,mt.data):U.texSubImage3D(ct,ie,Be,at,ut,me,xe,be,ot,We,mt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ie,Be,at,me,xe,ot,We,mt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ie,Be,at,mt.width,mt.height,ot,mt.data):U.texSubImage2D(U.TEXTURE_2D,ie,Be,at,me,xe,ot,We,mt);U.pixelStorei(U.UNPACK_ROW_LENGTH,At),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ze),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,pi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,wl),ie===0&&H.generateMipmaps&&U.generateMipmap(ct),R.unbindTexture()},this.copyTextureToTexture3D=function(b,H,X=null,K=null,W=0){return On('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,H,X,K,W)},this.initRenderTarget=function(b){k.get(b).__webglFramebuffer===void 0&&V.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?V.setTextureCube(b,0):b.isData3DTexture?V.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?V.setTexture2DArray(b,0):V.setTexture2D(b,0),R.unbindTexture()},this.resetState=function(){E=0,P=0,F=null,R.reset(),di.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var ei=Uint8Array,Nr=Uint16Array,lg=Int32Array,ap=new ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),op=new ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cg=new ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lp=function(r,e){for(var t=new Nr(31),i=0;i<31;++i)t[i]=e+=1<<r[i-1];for(var n=new lg(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)n[s]=s-t[i]<<5|i;return{b:t,r:n}},cp=lp(ap,2),hp=cp.b,hg=cp.r;hp[28]=258,hg[258]=28;var up=lp(op,0),ug=up.b,vx=up.r,Th=new Nr(32768);for(et=0;et<32768;++et)rn=(et&43690)>>1|(et&21845)<<1,rn=(rn&52428)>>2|(rn&13107)<<2,rn=(rn&61680)>>4|(rn&3855)<<4,Th[et]=((rn&65280)>>8|(rn&255)<<8)>>1;var rn,et,Xs=(function(r,e,t){for(var i=r.length,n=0,s=new Nr(e);n<i;++n)r[n]&&++s[r[n]-1];var a=new Nr(e);for(n=1;n<e;++n)a[n]=a[n-1]+s[n-1]<<1;var o;if(t){o=new Nr(1<<e);var c=15-e;for(n=0;n<i;++n)if(r[n])for(var l=n<<4|r[n],h=e-r[n],u=a[r[n]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Th[u]>>c]=l}else for(o=new Nr(i),n=0;n<i;++n)r[n]&&(o[n]=Th[a[r[n]-1]++]>>15-r[n]);return o}),js=new ei(288);for(et=0;et<144;++et)js[et]=8;var et;for(et=144;et<256;++et)js[et]=9;var et;for(et=256;et<280;++et)js[et]=7;var et;for(et=280;et<288;++et)js[et]=8;var et,dp=new ei(32);for(et=0;et<32;++et)dp[et]=5;var et;var dg=Xs(js,9,1);var pg=Xs(dp,5,1),bh=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},Mi=function(r,e,t){var i=e/8|0;return(r[i]|r[i+1]<<8)>>(e&7)&t},wh=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},fg=function(r){return(r+7)/8|0},mg=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new ei(r.subarray(e,t))};var gg=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Si=function(r,e,t){var i=new Error(e||gg[r]);if(i.code=r,Error.captureStackTrace&&Error.captureStackTrace(i,Si),!t)throw i;return i},vg=function(r,e,t,i){var n=r.length,s=i?i.length:0;if(!n||e.f&&!e.l)return t||new ei(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new ei(n*3));var l=function(L){var M=t.length;if(L>M){var T=new ei(Math.max(M*2,L));T.set(t),t=T}},h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,v=e.m,f=e.n,g=n*8;do{if(!p){h=Mi(r,u,1);var _=Mi(r,u+1,3);if(u+=3,_)if(_==1)p=dg,m=pg,v=9,f=5;else if(_==2){var E=Mi(r,u,31)+257,P=Mi(r,u+10,15)+4,F=E+Mi(r,u+5,31)+1;u+=14;for(var I=new ei(F),G=new ei(19),D=0;D<P;++D)G[cg[D]]=Mi(r,u+D*3,7);u+=P*3;for(var B=bh(G),Y=(1<<B)-1,z=Xs(G,B,1),D=0;D<F;){var Z=z[Mi(r,u,Y)];u+=Z&15;var y=Z>>4;if(y<16)I[D++]=y;else{var j=0,$=0;for(y==16?($=3+Mi(r,u,3),u+=2,j=I[D-1]):y==17?($=3+Mi(r,u,7),u+=3):y==18&&($=11+Mi(r,u,127),u+=7);$--;)I[D++]=j}}var J=I.subarray(0,E),he=I.subarray(E);v=bh(J),f=bh(he),p=Xs(J,v,1),m=Xs(he,f,1)}else Si(1);else{var y=fg(u)+4,x=r[y-4]|r[y-3]<<8,w=y+x;if(w>n){c&&Si(0);break}o&&l(d+x),t.set(r.subarray(y,w),d),e.b=d+=x,e.p=u=w*8,e.f=h;continue}if(u>g){c&&Si(0);break}}o&&l(d+131072);for(var _e=(1<<v)-1,ve=(1<<f)-1,Q=u;;Q=u){var j=p[wh(r,u)&_e],ae=j>>4;if(u+=j&15,u>g){c&&Si(0);break}if(j||Si(2),ae<256)t[d++]=ae;else if(ae==256){Q=u,p=null;break}else{var ge=ae-254;if(ae>264){var D=ae-257,oe=ap[D];ge=Mi(r,u,(1<<oe)-1)+hp[D],u+=oe}var Ae=m[wh(r,u)&ve],re=Ae>>4;Ae||Si(3),u+=Ae&15;var he=ug[re];if(re>3){var oe=op[re];he+=wh(r,u)&(1<<oe)-1,u+=oe}if(u>g){c&&Si(0);break}o&&l(d+131072);var C=d+ge;if(d<he){var S=s-he,O=Math.min(he,C);for(S+d<0&&Si(3);d<O;++d)t[d]=i[S+d]}for(;d<C;++d)t[d]=t[d-he]}}e.l=p,e.p=Q,e.b=d,e.f=h,p&&(h=1,e.m=v,e.d=m,e.n=f)}while(!h);return d!=t.length&&a?mg(t,0,d):t.subarray(0,d)};var _g=new ei(0);var yg=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Si(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!r[t++]);return t+(e&2)},xg=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function il(r,e){var t=yg(r);return t+8>r.length&&Si(6,"invalid gzip data"),vg(r.subarray(t,-8),{i:2},e&&e.out||new ei(xg(r)),e&&e.dictionary)}var Mg=typeof TextDecoder<"u"&&new TextDecoder,Sg=0;try{Mg.decode(_g,{stream:!0}),Sg=1}catch{}var bt=(r,e,t)=>Math.max(e,Math.min(t,r)),pp=(r,e,t)=>r+(e-r)*t,xx=2*Math.PI;function li(r){return()=>(r=Math.imul(r,1664525)+1013904223|0,(r>>>0)/4294967296)}function fp(){let r=il(window.cellAssets.onion),e=new DataView(r.buffer,r.byteOffset,r.byteLength).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(r.subarray(4,e+4))),i=e+4+r.byteOffset;function n(s,a,o,c){return new c(r.buffer,i+s,o)}for(let s of t.meshes){s.indices=n(s.idx,0,s.ni,Uint16Array);let a=s.nv*3,o=null;s.frames=s.states.map(([c,l],h)=>{let u=n(c,0,a,Int16Array),d=new Int16Array(a);if(o||(o=u),h>0)for(let p=0;p<a;p++)d[p]=u[p]+o[p];else d.set(u);return[new yt(d,3,!1),new yt(n(l,0,a,Int8Array),3,!0)]})}return t.roof!=null&&(t.roof=n(t.roof,0,4576*3,Int16Array)),t}function bg(){let r=li(764211),e=256,t=new Uint8Array(e*e*4);for(let n=0;n<t.length;n++)t[n]=r()*256;let i=new xn(t,e,e,zt);return i.magFilter=Ht,i.minFilter=nn,i.generateMipmaps=!0,i.wrapS=i.wrapT=yn,i.needsUpdate=!0,i}var wg=`
attribute vec3 nextPoint, nextNormal;
varying vec3 P,N;
uniform float fac;
void main(){
 vec3 v=mix(position,nextPoint,fac)*0.0002;
 N=normalize(mat3(modelMatrix)*normalize(mix(normal,nextNormal,fac)));
 P=(modelMatrix*vec4(v,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`,Tg=`
varying vec3 P,N;
uniform vec3 tint;
uniform int part;
uniform float focus,opacity;
uniform sampler2D ns;
float satur(float x){return clamp(x,0.,1.);}
vec3 grain(vec2 uv){return texture2D(ns,uv/256.).rgb-.5;}
float mottled(vec2 uv) {
  mat2 b=mat2(.8,.6,-.6,.8);
  float outv=.64*grain(uv).x;
  uv=b*uv*2.11+3.4;
  outv+=.32*grain(uv).y;
  uv=b*uv*2.09+5.1;
  outv+=.22*grain(uv).x+.108*grain(uv*4.24).z;
  return outv;
}
float spec(vec3 refl,vec3 light,float k) {return pow(max(0.,dot(refl,normalize(light))),k);}
void main(){
 vec3 n=normalize(N); if(!gl_FrontFacing)n=-n;
 vec3 v=normalize(cameraPosition-P);
 vec2 uv=P.xy+P.z*vec2(.63,1.017);
 vec2 wuv=vec2(P.x+.375*P.y,P.z-.38*P.y);
 vec3 micro=grain(uv*79.5+P.z*26.);
 vec3 soft=grain(uv*12.+1.);
 vec3 col=tint;
 float gloss=.38,amt=.036,rough=44.,rim=.2;
 float edge=smoothstep(-1.55,.01,P.z);
 if(part<=4 || part==24){
   float k=mottled(wuv*vec2(2.8,35.)+grain(uv*4.).xy*.54);
   float f=mottled(wuv*vec2(6.,110.)+.18*sin(uv*7.));
   col+=vec3(k*.25+f*.19+micro.r*.068);
   if(part==0) col=mix(col*.64*vec3(.74,1.02,1.05),col,edge)*.90;
   amt=.14;gloss=.42;rough=52.;rim=.12;
 }else if(part==9 || part==26){
   float r=mottled(uv*1.48+grain(uv*2.).xy*.30);
   col+=r*vec3(.44,.072,.28)+micro.r*.019;
   col*=.98+.1*P.y;
   amt=.031;gloss=.72;rough=124.;rim=.49;
 }else if(part==12){
   col=mix(vec3(.19,.45,.5),vec3(.71,.95,.89),.53+.38*mottled(uv*4.6)+P.z*1.25);
   amt=.034;rough=142.;gloss=.42;rim=.3;
 }else if(part==8 || part==25){
   float k=mottled(uv*9.8)+.31*micro.x;col+=vec3(.28,.42,.35)*k;
   amt=.17;gloss=.47;rough=51.;
 }else if(part==13 || part==14) {
   float k=mottled(uv*11.7)+.47*micro.r;col+=k*vec3(.44,.31,.37);
   amt=.17;gloss=.63;rough=44.;rim=.31;
 }else if(part==5 || part==6 || part==7 || part==21){
   col+=vec3(.11,.26,.27)*mottled(uv*9.)+.033*micro.g;
   gloss=.7;rough=61.;rim=.38;amt=.061;
 }else{
   col+=micro.r*.12;gloss=.41;rough=56.;rim=.3;amt=.12;
 }
 n=normalize(n+amt*(micro*.64+soft));
 vec3 l=normalize(vec3(-.68,-.5,.86));
 float diff=dot(n,l);
 float fill=dot(n,normalize(vec3(.7,.24,.70)));
 float b=.43+.34*satur(diff)+.11*satur(fill)+.24*satur(.5+.5*n.z);
 b*=.82+.18*edge;
 float fres=pow(1.-abs(dot(n,v)),2.3);
 vec3 refl=reflect(-v,n);
 float peak=spec(refl,vec3(-.53,-.3,1.),rough*.56);
 float softBox=spec(refl,vec3(.55,.52,.79),rough*.59);
 float topFlare=spec(refl,vec3(.06,.51,1.),rough*1.8);
 float fan=spec(refl,vec3(.5,.07,1.),rough*1.3);
 vec3 highlight=vec3(1.,.91,.81)*(peak*.79+fan*.32)+vec3(.89,.98,1.)*(softBox*.61+topFlare*.6);
 col*=b;
 col+=gloss*highlight*(1.-col*.27);
 col+=mix(vec3(.47,.94,.95),vec3(1.,.91,.78),step(.7,n.z))*rim*fres;
 col=col*(1.+.115*focus)+vec3(.11,.15,.13)*focus;
 gl_FragColor=vec4(clamp(col,0.,1.),opacity);
}`;function Eg(r,e,t,i=1){let n=new Re(parseInt(e,16)).convertLinearToSRGB(),s=new Ct({vertexShader:wg,fragmentShader:Tg,uniforms:{...t,tint:{value:n},part:{value:r},focus:{value:0},opacity:{value:i}},transparent:i<1,depthWrite:i>=1,side:Rt});return s.forceSinglePass=!0,s}var nl=[-4.1,-12.2,15.9],rl=[0,-.12,-.25],mp=Math.hypot(...nl.map((r,e)=>r-rl[e])),Ag=Math.atan2(nl[0],-nl[1]+rl[1]),Cg=Math.asin((nl[2]-rl[2])/mp),Rg={wall:[0,1,2,3,4],cyto:[8,16,17,18,19,20],nuc:[13,14,15],mem:[5,6,7],tono:[10,11],gap:[12,21],sap:[9,22,23]},Fr=class{constructor(e,t){this.info=e,this.gl=t,this.scene=new Qi,this.camera=new _t(20,16/9,.1,140),this.camera.up.set(0,0,1),this.reset(),this.active=-1,this.slice="cut",this.objects=[],this.shared={fac:{value:0},ns:{value:bg()}},this.mats=e.pal.map((n,s)=>Eg(s,n,this.shared,{12:.55,24:.31,25:.26,26:.91}[s]||1));for(let n of e.meshes){let s=new $e;s.setIndex(new yt(n.indices,1));let a=0;for(let[c,l]of n.groups)s.addGroup(a,l,c),a+=l;let o=new nt(s,this.mats);o.frustumCulled=!1,o.renderOrder={2:1,15:4,16:3,17:2}[n.id]||0,o.userData.data=n,this.objects.push(o),this.scene.add(o)}let i=new Ct({transparent:!0,depthWrite:!1,side:Rt,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){vec2 d=abs((u-.5)*2.);float t=length(d*d);gl_FragColor=vec4(.0,.028,.029,.76*(1.-smoothstep(.12,1.0,t)));}"});this.shadow=new nt(new bn(13.7,5.84),i),this.shadow.position.set(.15,.04,-1.58),this.shadow.renderOrder=-1,this.scene.add(this.shadow),this.setVolume(e.vol.at(-1)),this.resize(1280,720)}reset(){this.dist=mp,this.phi=Ag,this.theta=Cg,this.mag=1,this.moveX=0,this.moveY=0,this.turn=!1,this.slice="cut",this.separate=0,this.focusName="",this.anchorLift={},this.syncCamera()}plan(){this.phi=0,this.theta=Math.PI/2-8e-4,this.moveX=this.moveY=0,this.mag=1,this.turn=!1,this.syncCamera()}setVolume(e){let t=this.info.vol,i=0;for(;i<t.length-2&&t[i+1]>e;)i++;let n=bt((e-t[i])/(t[i+1]-t[i]),0,1),s=(i+n)/12,a=Math.min(3,Math.floor(s)),o=s-a;if(this.q=pp(this.info.keys[a],this.info.keys[a+1],o),this.current=a,this.shared.fac.value=o,a!==this.active){for(let c of this.objects){let l=c.userData.data,h=c.geometry,[u,d]=l.frames[a]||l.frames[0],[p,m]=l.frames[a+1]||l.frames[0];h.setAttribute("position",u),h.setAttribute("nextPoint",p),h.setAttribute("normal",d),h.setAttribute("nextNormal",m)}this.active=a}}syncCamera(){if(!this.camera)return;let e=this.aspect||16/9,t=this.camera,i=36/57.3/Math.min(e,16/9);t.aspect=e,t.fov=2*Math.atan(i/2)*180/Math.PI,t.zoom=this.mag*(1-.16*this.separate),t.updateProjectionMatrix();let n=this.dist,s=Math.cos(this.theta),a=Math.sin(this.theta),o=Math.sin(this.phi),c=Math.cos(this.phi),l=new A(...rl);l.x+=c*this.moveX-o*a*this.moveY,l.y+=o*this.moveX+c*a*this.moveY,l.z+=this.moveY*s,l.z+=.58*this.separate,t.position.set(l.x+n*o*s,l.y-n*c*s,l.z+n*a),t.lookAt(l),t.updateMatrixWorld()}resize(e,t){this.width=e,this.height=t,this.aspect=e/t,this.syncCamera()}rotate(e,t){this.theta=bt(this.theta+t/this.width*4.8,-1.551,1.566),this.phi-=e/this.width*4.2,this.syncCamera()}translate(e,t){this.moveX=bt(this.moveX-e*12.86/(this.width*this.mag),-5.3,5.3),this.moveY=bt(this.moveY+t*12.86/(this.width*this.mag),-2.8,2.8),this.syncCamera()}zoom(e){this.mag=bt(this.mag*e,.74,4.6),this.mag<=1&&(this.moveX=this.moveY=0),this.syncCamera()}point(e){let t=this.current,i=this.shared.fac.value,n=this.info.anchors[t][e],s=this.info.anchors[t+1][e],a=new A(...n.map((c,l)=>pp(c,s[l],i)));this.separate>0&&(a.z+=this.separate*({sap:2.5,tono:2.5,nuc:1.16,cyto:1.16,mem:1.16}[e]||0));let o=a.project(this.camera);return[(o.x+1)*this.width/2,(1-o.y)*this.height/2]}closest(e){let t=this.point(e);this.translate(this.width/2-t[0],this.height/2-t[1])}render(){let e=this.slice==="whole",t=this.separate;for(let i of this.objects){let n=i.userData.data.id;i.visible=(n<15||e)&&!(n===10&&(this.q<.194||t>.01))&&!(n===2&&t>.05),i.position.z=([3,4,6,7,8,9,12,14].includes(n)?1.16:n===5?2.5:0)*t}this.mats.forEach((i,n)=>{i.uniforms.focus.value=(Rg[this.focusName]||[]).includes(n)?1:0}),this.shadow.visible=this.theta>.055,this.gl.render(this.scene,this.camera)}};var bi=1.0231714,En=-400/-1200,Eh=400/(bi*(bi-1)),sn=(r,e,t)=>Math.max(e,Math.min(t,r)),qs=(r,e,t)=>r+(e-r)*t,Tn=r=>.5-.5*Math.cos(Math.PI*sn(r,0,1)),gp=r=>-400/r,vp=r=>Eh*Math.max(0,r-1),Pg=r=>gp(r)+vp(r);function Ah(r){if(r<=-400)return-400/r;if(r>=0)return bi;let e=1+r/Eh;return .5*(e+Math.sqrt(e*e-4*-400/Eh))}var sl=r=>r>=1?.22*(bi-r)/(bi-1):.22+.78*(1-r)/(1-En),Ch=r=>r<=.22?bi-(bi-1)*r/.22:1-(r-.22)*(1-En)/.78;function ol(r,e){return r>=1?r:qs(1,e.at(-1),(1-r)/(1-En))}function _p(r,e){let t=gp(r),i=vp(r),n=t+i,s=e-n,a=Math.abs(s)<.5,o=a?0:s>0?1:-1,c=a?0:Math.max(1,Math.round(6*Math.sqrt(Math.abs(s)/1200)));return{v:r,ext:e,s:t,p:i,inside:n,sign:o,grad:s,stage:sl(r),state:r>1.000014?"turgid":r<.99985?"plasmolysed":"flaccid",inward:4+(o===1?c:0),outward:4+(o===-1?c:0)}}var Ys=24;function Ig(r){let e=sn(r,0,Ys),t=e<2||e>=14?0:-1200,i=e<2?0:e<10?1:e<14?2:e<22?3:4,n=e<=2?0:e<10?Tn((e-2)/8):e<=14?1:e<22?1-Tn((e-14)/8):0;return Math.abs(t-Pg(Ch(n)))<.5&&(n=sl(Ah(t))),{..._p(Ch(n),t),step:i,t:e}}var al=class{constructor(){this.v=En,this.ext=-1200,this.paused=!1,this.timer=0,this.demo=!1,this.move=null,this.time=0,this.flow=[0,0],this.step=2,this.end=!1,this.rate=1}get m(){return _p(this.v,this.ext)}get running(){return(this.demo||!!this.move)&&!this.paused}add(e){this.ext=sn(e,-1200,0),this.demo=!1,this.end=!1,this.paused=!1;let t=sl(this.v),i=sl(Ah(this.ext));this.move={t:0,a:t,b:i,d:Math.max(1.15,7*Math.pow(Math.abs(t-i),.7))},Math.abs(this.m.grad)<.5&&this.finish()}finish(){this.v=Ah(this.ext),this.move=null}seek(e){this.demo=!0,this.end=!1,this.move=null;let t=Ig(e);this.step=t.step,this.timer=t.t,this.v=t.v,this.ext=t.ext}play(){this.seek(0),this.paused=!1}tick(e){if(this.paused)return;let t=this.rate*e;if(this.time+=t,this.demo)this.seek(this.timer+t),this.timer>=Ys&&(this.end=!0,this.demo=!1);else if(this.move){let n=this.move;n.t=Math.min(n.t+t,n.d);let s=n.t/n.d;this.v=Ch(qs(n.a,n.b,s*(2-s))),(n.t>=n.d||Math.abs(this.m.grad)<.5)&&this.finish()}let i=this.m;this.flow[0]+=i.inward*t/4,this.flow[1]+=i.outward*t/4}};var ci=(...r)=>new A(...r),Lg=2*Math.PI,{sin:Et,cos:an,pow:Dg}=Math,Ug=(r,e)=>Math.hypot(Math.abs(r)-2.14,e-.42);function yp(r,e=.43,t=.08){return new Rs({color:r,roughness:e,metalness:t})}var on=class{constructor(e,t,i,n,s,a){this.m=new ps(t,yp(n,s,a),i),this.m.frustumCulled=!1,this.m.count=0,this.o=new ft,e.add(this.m)}add(e,t,i,n){let s=this.o;s.position.copy(e),s.scale.setScalar(typeof t=="number"?t:1),Array.isArray(t)&&s.scale.set(...t),n?s.quaternion.copy(n):s.quaternion.identity(),s.updateMatrix(),this.m.setMatrixAt(this.m.count,s.matrix),i&&this.m.setColorAt(this.m.count,new Re(i)),this.m.count++}stick(e,t,i,n){let s=new A().subVectors(t,e);this.add(e.clone().lerp(t,.5),[i,s.length(),i],n,new Zt().setFromUnitVectors(ci(0,1,0),s.normalize()))}update(){this.m.instanceMatrix.needsUpdate=!0}},ll=class{constructor(e){this.gl=e,this.scene=new Qi,this.cam=new _t(22,16/9,.1,90);let t=this.scene;t.fog=new us(600366,.019);let i=li(38623);t.add(new Ls(14680063,9673915,1.38));let n=(h,u,d,p,m)=>{let v=new Us(p,m);v.position.set(h,u,d),t.add(v)};n(-4,8,6,16772578,2.15),n(5,2,-3,12709887,3.45),n(-3,-4,1,9959142,1.09);let s=new on(t,new $t(1,14,10),840,16777215,.246,.18),a=new on(t,new en(1,1,1,6),5200,16777215,.49,.08),o=new on(t,new $t(1,6,4),5200,16777215,.43);for(let h=0;h<5;h++){let u=.84-h*.356;for(let d=-29;d<=29;d++)for(let p of[1,-1]){let m=d*.367+.155*(h%2)+(.5-i())*.046,v=u+.08*(.5-i());if(Ug(m,v)<.866)continue;let f=.052*Et(1.6*m+.3)+.019*an(3*m)+.036*(i()-.5),g=.814*p+f,_=i()<.2?8116938:i()<.5?3844253:5950142;s.add(ci(m,g,v),.158+.009*i(),_);for(let y of[-1,1]){let x=i()<.65?14062676:14788194,w=ci(m+y*.057,g-.093*p,v);for(let E=1;E<5;E++){let P=ci(m+y*.076+.03*Et(E*2.8+2*y)+.036*(i()-.5)+.054*p*(E>2?1:0),g-p*(.134+.155*E+i()*.015),v+.056*Et(E*2+y+h));a.stick(w,P,.046,x),o.add(P,.046,x),w=P}}}}let c=new on(t,new $t(1,9,7),600,16777215,.34,.13);for(let h of[-1,1]){let u=2.14*h;for(let d=0;d<10;d++){let p=-.36+(Math.PI+.72)*d/9,m=[];for(let g=0;g<=20;g++){let _=g/20,y=2.39*(_-.5),x=p+.127*Et(3.8*_+p)+.13*(_-.5),w=.43+.265*Dg(Math.abs(_-.5)*2,1.6)+.031*Et(_*9+p),E=ci(u+w*an(x),y+.038*Et(d*4+_),.42-w*Et(x));if(m.push(E),g%2===0){let P=E.clone().add(ci(.164*an(x),.004,-.164*Et(x)));c.add(P,.125+.054*i(),[8483757,10524879,6710175,12891618][i()*4|0])}}let v=[9472186,8876201,8155564,12100059,8551348][d%5],f=new nt(new wr(new Sr(m),29,.173,11,!1),yp(v,.36,.13));t.add(f);for(let g of[m.at(-1),m[0]])c.add(g,.178,v)}}let l=(h,u)=>{let d=new Ns(ci(0,u,0),ci(h,-.69*u,1.28),1.37,u<0?9437158:16762504,.18,.16);d.line.material.transparent=!0,d.line.material.opacity=.95,t.add(d)};this.floating=[];for(let h=0;h<103;h++){let u=h%2===0,d=i()*4.3-3.5,p=(u?1:-1)*(1.38+2.34*i()),m=i()*13-6.5;Math.abs(Math.abs(m)-2.14)<.77||this.floating.push({x:m,y:p,z:d,k:i()*18,sz:.39+i()*.48})}this.solutes=[];for(let h=0;h<24;h++){let u=new yi,d=h%2===0?1:-1,p=i()*11.6-5.8;Math.abs(Math.abs(p)-2.14)<1.15&&(p+=1.5*(p>0?1:-1));let m=(1.65+i()*1.46)*d,v=-i()*2.25+.03,f=d>0?14919492:13267350,g=new on(u,new $t(1,11,7),16,f,.28,.1);for(let _=0;_<2;_++){let y=_===0?6:5;for(let x=0;x<y;x++){let w=x*Lg/y;g.add(ci(_*.26-.13+.115*an(w),.11*Et(w),.053*an(3*w+_)),.092+.022*i())}}this.solutes.push({o:u,x:p,y:m,z:v,a:d,k:i()*9,i:h/24}),t.add(u)}this.o=new on(t,new $t(1,17,12),200,5228287,.18,.21),this.h=new on(t,new $t(1,13,8),400,16056063,.24,.12),this.resize(1160,652)}resize(e,t){this.width=e,this.height=t;let i=e/t,n=this.cam;n.aspect=i,n.fov=Math.atan(.201*Math.max(1,1.66/i))*360/Math.PI,n.position.set(0,2.64,16.7),n.lookAt(0,.03,0),n.updateProjectionMatrix(),n.updateMatrixWorld()}point(e,t,i=.42){let n=ci(e,t,i).project(this.cam);return[(.5+.5*n.x)*this.width,(.5-.5*n.y)*this.height]}water(e,t,i,n,s){let a=.143*s,o=ci(e,t,i);this.o.add(o,a);let c=new Jt(.4*Et(3.2*n),n*.9,2*n);for(let l of[-1,1]){let h=ci(.956*l,.74,0).multiplyScalar(a).applyEuler(c);this.h.add(h.add(o),a*.564)}}render(e,t,i){this.o.m.count=this.h.m.count=0;for(let n of this.floating){let s=n.k;this.water(n.x+.082*Et(3*e+s)+.044*an(s+5*e),n.y+.106*an(2.1*e+s),n.z+.21*Et(s+1.4*e),s+e,n.sz)}for(let{o:n,x:s,y:a,z:o,a:c,k:l,i:h}of this.solutes)n.visible=c>0?h<Math.abs(i.ext)/1200:h<.39+.57*i.stage,n.position.set(s+.089*Et(l+e*1.19),a+.088*an(l+e*1.36),o+.072*Et(2*e+l)),n.rotation.set(e*.394+l,e*.47+l,.35*Et(l+e)+l);for(let n=0;n<2;n++){let s=n===0?-1:1;for(let a=0;a<6;a++){let o=(t[n]+a+.45+n*.18)%6-3,c=s*o*1.18,l=bt((Math.abs(c)-.73)/2.6,0,1),h=s*2.14+.016*Et(5*e+a)+l*l*(.45*Et(a+e*2)+.24*an(e*3+a));this.water(h,c,.43+.025*Et(e+a)+l*.37,e+2.43*a+n,1.14-1.02*bt((Math.abs(c)-2.75)/.8,0,1))}}this.o.update(),this.h.update(),this.gl.render(this.scene,this.cam)}};var{PI:Ng,sin:ti,cos:xp,pow:Jn,floor:Ex}=Math,Rh=(r,e,t)=>r*(1-t)+e*t,Ph=Ng*2,cl=106;function Fg(){let r=document.createElement("canvas");r.width=r.height=412;let e=r.getContext("2d"),t=li(132211),i=e.createImageData(412,412),n=i.data;for(let s=0;s<n.length;s+=4){let a=t()>.5?12:244;n[s]=a,n[s+1]=a,n[s+2]=a,n[s+3]=t()*12}e.putImageData(i,0,0);for(let s=0;s<5e3;s++){let a=t()*t()*3+.15,o=t()*412,c=t()*412;e.fillStyle=t()<.58?"rgba(255,242,232,0.067)":"rgba(83,23,45,.047)",e.beginPath(),e.ellipse(o,c,a,a*.64,0,0,Ph),e.fill()}return r}var Mp=(r,e)=>cl*(e-.5)+7.2*ti(r*.009+e*.84)+5.61*ti(r*.015+e*1.375)+1.4*ti(r*.036-e*1.81)+.9*ti(r*.087+e*.48),Og=(r,e)=>[r+e*.069-7.8*ti(e*.023)+1.46*ti(e*.089),e+11.32*ti(r*.0042)];function Bg(){let r=li(99016),e=[];for(let t=-6;t<=6;t++){let i=t===0?-225:-470*r(),n=(a,o)=>{let c=r(),l=r(),h=r(),u=(a+o)/2,d=o-a,p=(r()-.5)*.45,m=r()*Ph,v=[];function f(x,w){let E=u+x*d*.5+cl*(.046*ti(2*w+t)+.068*w),P=Rh(Mp(E,t),Mp(E,t+1),(w+1)/2);return Og(E,P)}let g=52;for(let x=0;x<g;x++){let w=x*Ph/g,E=xp(w),P=ti(w),F=Jn(Math.abs(E),.45)*Math.sign(E),I=Jn(Math.abs(P),.45)*Math.sign(P),G=Jn(Math.abs(F),5.5),D=Jn(Math.abs(I),5.5);F*=.942+.043*(1-G)+.045*D+.009*ti(7*w+m),I*=.922+.037*D+.016*ti(5*w+m);let B=Jn(Math.abs(E),.93-l*.54)*Math.sign(E),Y=Jn(Math.abs(P),.94-l*.36)*Math.sign(P),z=.44+.333*l+.12*r()*.08,Z=B*z+.36*(h-.5)+.018*ti(w*5+m),j=Y*(.711+.12*h)+.078*xp(w*2+m)+p*B*.5+.013*ti(w*7+m);v.push([f(F,I),f(Z,j)])}let _=new Path2D;for(let x=0;x<=32;x++)_.lineTo(...f(-1+x/16,-1));for(let x=0;x<=12;x++)_.lineTo(...f(1,-1+x/6));for(let x=0;x<=32;x++)_.lineTo(...f(1-x/16,1));for(let x=0;x<=12;x++)_.lineTo(...f(-1,1-x/6));_.closePath();let y=f(0,0);e.push({j:t,center:u,wd:d,path:_,k:c,h:l,z:h,tilt:p,turn:m,corners:v,ctr:y,focus:t===0&&a===-225})},s=i;for(;s<=1400;){let a=t===0&&s===i?450:218+r()*288;n(s,s+a),s+=a}for(s=i;s>=-1400;){let a=246+r()*273;n(s-a,s),s-=a}}return e}var hl=class{constructor(e){this.can=e,this.cells=Bg(),this.paper=Fg(),this.zoom=1,this.focus=0,this.x=this.y=0,this.surface=document.createElement("canvas")}resize(e,t,i=1){this.w=e,this.h=t,this.r=i,this.can.width=this.surface.width=Math.round(e*i),this.can.height=this.surface.height=Math.round(t*i)}move(e,t){this.x=bt(this.x+e*this.r/this.scale,-360,360),this.y=bt(this.y+t*this.r/this.scale,-175,175)}reset(){this.zoom=1,this.focus=0,this.x=this.y=0}render(e,t=!1){let i=this.surface,n=i.getContext("2d",{alpha:!1}),s=i.width,a=i.height,o=Math.max(s/2e3,a/840,Math.min(s/1360,a/650))*this.zoom;this.scale=o,n.resetTransform(),n.fillStyle="#fbf7f4",n.fillRect(0,0,s,a),n.save(),n.translate(s/2,a/2),n.scale(o,o),n.rotate(-.071),n.translate(this.x,this.y);let c=bt((e-.15)/.85,0,1),l;for(let p of this.cells){let{j:m,center:v,wd:f,path:g,k:_,h:y,z:x,tilt:w,turn:E,corners:P,ctr:F}=p;if(Math.abs(v+this.x)>s/o/2+f*.7+100||Math.abs(m*cl+this.y)>a/o/2+202)continue;n.fillStyle="hsl("+(329+11*_)+" 48% "+(90+8*x)+"%)",n.fill(g),n.save(),n.clip(g);let I=Jn(c,.78+_*.46),G=P.map(([$,J])=>[Rh($[0],J[0],I),Rh($[1],J[1],I)]),D=new Path2D;for(let $=0;$<G.length;$++){let J=G[$],he=G[($+1)%G.length];if($===0){let _e=G.at(-1);D.moveTo((_e[0]+J[0])*.5,(_e[1]+J[1])*.5)}D.quadraticCurveTo(J[0],J[1],(J[0]+he[0])*.5,(J[1]+he[1])*.5)}D.closePath(),n.lineWidth=10,n.strokeStyle="rgba(170,117,157,.12)",n.stroke(D),n.lineWidth=5,n.strokeStyle="rgba(143,75,117,.28)",n.stroke(D),n.lineWidth=2,n.strokeStyle="rgba(76,50,63,.36)",n.stroke(D);let B=n.createLinearGradient(F[0]+w*55,F[1]-52,F[0]-w*55,F[1]+52),Y=43+x*10+y*3-c*14,z=327+12*_+11*c,Z=60+13*y+9*c;B.addColorStop(0,"hsl("+z+" "+(Z-8)+"% "+(Y+20)+"%)"),B.addColorStop(.24,"hsl("+z+" "+Z+"% "+(Y+1)+"%)"),B.addColorStop(.53,"hsl("+(z+4)+" "+Z+"% "+(Y-5)+"%)"),B.addColorStop(.82,"hsl("+z+" "+Z+"% "+(Y+2)+"%)"),B.addColorStop(1,"hsl("+z+" "+(Z-8)+"% "+(Y+19)+"%)"),n.fillStyle=B,n.fill(D),n.save(),n.clip(D),n.lineWidth=7,n.strokeStyle="rgba(255,240,244,.19)",n.stroke(D);let j=li(_*47885|0);for(let $=0;$<12;$++){let J=j()>.42?"rgba(255,182,211,.097)":"rgba(61,11,25,.08)",he=F[0]+f*(j()-.5),_e=F[1]+cl*(j()-.5),ve=12+j()*41;B=n.createRadialGradient(he,_e,.1,he,_e,ve),B.addColorStop(0,J),B.addColorStop(1,"rgba(137,59,48,0)"),n.fillStyle=B,n.fillRect(he-ve,_e-ve,2*ve,2*ve)}n.restore(),n.restore();for(let[$,J]of[[6,"rgba(255,250,246,.43)"],[3.2,"rgba(81,111,95,.18)"],[1,"rgba(84,71,63,.37)"]])n.strokeStyle=J,n.lineWidth=$,n.stroke(g);p.focus&&(l=g)}t&&l&&(n.lineWidth=5,n.strokeStyle="#462539",n.stroke(l),n.lineWidth=2.5,n.strokeStyle="#fcdd8e",n.stroke(l)),n.restore();let h=n.createRadialGradient(s*.478,a*.493,.06*s,s*.5,a*.5,Math.hypot(s,a)*.57);h.addColorStop(0,"rgba(255,255,222,.023)"),h.addColorStop(.75,"rgba(47,62,73,.06)"),h.addColorStop(1,"rgba(10,20,32,.38)"),n.fillStyle=h,n.fillRect(0,0,s,a);let u=this.can.getContext("2d");u.save(),u.fillStyle="#eae7da",u.fillRect(0,0,s,a);let d=(.86+Math.abs(this.focus)*4)*o;"filter"in u?u.filter="blur("+d+"px)":this.can.style.filter="blur("+d/this.r+"px)",u.drawImage(i,0,0),u.restore(),u.fillStyle=u.createPattern(this.paper,"repeat"),u.fillRect(0,0,s,a)}};var Sp={n:152,h:90,keys:[-1,-.8,-.6,-.4,-.2,0,.22,.45,.7,1,1.18,1.5]};var{n:Bi,h:Ih,keys:Or}=Sp;function kg(){let r=window.cellAssets.red,e=il(r),t=new Int16Array(e.buffer,e.byteOffset,e.byteLength/2),i=Bi*(Ih+1)*3,n=[];for(let s=0;s<=Or.length;s++){let a=t.subarray(i*s,i*(s+1));for(let o=0;o<=Ih;o++){let c=Bi*o*3;for(let l=3;l<Bi*3;l++)a[c+l]+=a[c+l-3]}if(s>0){let o=new Float32Array(a.length);for(let c=0;c<a.length;c++)o[c]=(a[c]+t[c])/6e3;n.push(o)}}return n}function Gg(){let r=li(875),e=new Uint8Array(256*256*4);for(let i=0;i<e.length;i++)e[i]=r()*255;let t=new xn(e,256,256,zt);return t.wrapS=t.wrapT=yn,t.magFilter=Ht,t.minFilter=Sc,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Vg(){return new Ct({side:Rt,transparent:!0,depthWrite:!0,uniforms:{seed:{value:Gg()},breakage:{value:0}},vertexShader:`
 varying vec3 vPos,vN,vMap;
 void main(){
  vPos=(modelMatrix*vec4(position,1.)).xyz;
  vN=normalize(mat3(modelMatrix)*normal);
  vMap=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
 }`,fragmentShader:`
 varying vec3 vPos,vN,vMap;
 uniform sampler2D seed;
 uniform float breakage;
 vec3 speck(vec2 v){return texture2D(seed,v/256.).rgb-.5;}
 float bright(vec3 r,vec3 lv,float p){
  return pow(clamp(dot(r,normalize(lv)),0.,1.),p);
 }
 void main(){
  vec3 v=normalize(cameraPosition-vPos);
  vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
  vec2 uv=vMap.xy+vMap.z*vec2(.604,.427);
  vec2 uv2=vMap.yz+vMap.x*vec2(.891,-.711);
  vec3 a=speck(uv*72.)+speck(uv2*51.)*.64;
  vec3 b=speck(uv2*8.4)+speck(uv*5.62);
  vec3 c=speck(uv*2.76);
  n=normalize(n+.069*a+.025*b+.017*c);
  vec3 key=normalize(vec3(-.51,-.56,1.));
  vec3 fill=normalize(vec3(.814,-.472,.16));
  float L=dot(n,key),F=dot(n,fill);
  float fres=pow(max(0.,1.-abs(dot(n,v))),2.05);
  vec3 r=reflect(-v,n);
  float spot=bright(r,vec3(-.71,-.06,1.),28.);
  float glint=bright(r,vec3(-.35,-.29,1.),118.);
  float gloss=bright(r,vec3(.26,.626,.78),57.);
  float side=bright(r,vec3(1.,.6,.21),46.);
  float warm=bright(r,vec3(-.66,.79,.23),13.);
  float back=bright(n,vec3(.44,.66,.4),1.8);
  float s=(.393+.358*L+.166*max(0.,F)+.15*back+.061*vPos.z);
  float bowl=1.-smoothstep(.05,2.25,length(vMap.xy));
  vec3 pigment=vec3(.75,.059,.095)+vec3(1.,.52,.65)*(.088*a.y+.034*b.x+.053*c.z);
  vec3 col=pigment*(s-.158*bowl);
  col+=vec3(.117,.014,.005)*pow(max(0.,.5+.5*dot(n,-key)),2.);
  col+=vec3(.32,.095,.054)*fres;
  col+=vec3(1.,.58,.47)*(.38*spot+.22*gloss)+vec3(1.,.77,.71)*.40*glint;
  col+=vec3(.84,.62,.58)*(.42*side+.14*warm);
  col+=vec3(.46,.30,.35)*bright(n,vec3(.27,.9,.8),6.)*fres;
  col+=vec3(.24,.079,.061)*pow(max(0.,L),2.4);
  col+=vec3(.177,.064,.048)*fres;
  if(!gl_FrontFacing)col*=.61;
  float fade=breakage*.845;
  col=mix(col,vec3(.86,.7,.68)*(.76+.28*L)+.29*fres,fade);
  gl_FragColor=vec4(col,clamp(1.-breakage*.84+fres*breakage*.50,0.,1.));
 }`})}function Hg(){let r=li(480),e=[],t=[],i=[];for(let o=0;o<1040;o++){let c=r()*2*Math.PI,l=Math.sqrt(r())*2.5;e.push(l*Math.cos(c)+.47,l*Math.sin(c)-.39,.34+4.2*r()),t.push(r()*.91),i.push(.024+.085*r())}let n=new $e;n.setAttribute("position",new we(e,3)),n.setAttribute("delay",new we(t,1)),n.setAttribute("radius",new we(i,1));let s=new Ct({uniforms:{breakage:{value:0},scale:{value:100}},transparent:!0,depthWrite:!1,vertexShader:`
  uniform float breakage,scale;
  attribute float delay,radius; varying float alpha;
  void main(){
   float t=clamp((breakage-delay)*1.66,0.,1.);
   float k=smoothstep(0.,.09,t);
   vec3 p=vec3(.44,0.,mix(3.10,1.19,breakage))+position*vec3(t+0.13,t+0.13,t);
   p.x+=.46*sin(delay*35.+t*6.)*t;
   p.y+=.43*sin(delay*26.+t*8.)*t;
   p.z+=.42*sin(delay*29.+t*6.)*t;
   vec4 vp=modelViewMatrix*vec4(p,1.);
   alpha=.38*k*(1.-t*t*.94);
   gl_Position=projectionMatrix*vp;
   gl_PointSize=max(1.,scale*radius*4.1*k);
  }`,fragmentShader:`
  varying float alpha;
  void main(){
   float d=length(gl_PointCoord-.5)*2.;
   gl_FragColor=vec4(.99,.12,.205,alpha*pow(max(0.,1.-d*d),2.55));
  }`}),a=new gs(n,s);return a.frustumCulled=!1,a.renderOrder=4,a}var ul=class{constructor(e){this.gl=e,this.sc=new Qi,this.cam=new _t(25,1,.1,120),this.cam.up.set(0,0,1);let t=[];for(let i=0;i<Ih;i++)for(let n=0;n<Bi;n++){let s=i*Bi+n,a=i*Bi+(n+1)%Bi;t.push(s,a,a+Bi,s,a+Bi,s+Bi)}this.states=kg(),this.g=new $e,this.g.setIndex(t),this.g.setAttribute("position",new yt(this.states[5].slice(),3).setUsage(th)),this.m=Vg(),this.model=new nt(this.g,this.m),this.model.frustumCulled=!1,this.sc.add(this.model),this.hb=Hg(),this.sc.add(this.hb),this.reset(),this.update(0),this.resize(660,600)}reset(){this.az=.36,this.el=.545,this.zoom=1,this.auto=!1}side(){this.el=.01,this.az=0,this.auto=!1}above(){this.el=Math.PI/2-.001,this.az=0,this.auto=!1}rotate(e,t){let i=Math.min(this.w,this.h);this.az-=e/i*4.5,this.el=bt(this.el+t/i*4.3,-1.568,1.568),this.auto=!1}resize(e,t){this.w=e,this.h=t;let i=this.cam;i.aspect=e/t,i.fov=Math.atan(.248*Math.max(1,t/e))*360/Math.PI,i.updateProjectionMatrix(),this.hb.material.uniforms.scale.value=this.gl.getPixelRatio()*Math.min(e,t)/10}update(e){if(e=bt(e,-1,1.5),e===this.q)return;this.q=e;let t=0;for(;t<Or.length-2&&Or[t+1]<e;)t++;let i=(e-Or[t])/(Or[t+1]-Or[t]),n=this.states[t],s=this.states[t+1],a=this.g.attributes.position;for(let c=0;c<a.array.length;c++)a.array[c]=n[c]+(s[c]-n[c])*i;a.needsUpdate=!0,this.g.computeVertexNormals();let o=bt((e-1)*2,0,1);this.m.uniforms.breakage.value=o,this.hb.visible=o>.01,this.hb.material.uniforms.breakage.value=o}render(){let e=this.cam,t=20.6*Math.cos(this.el);e.position.set(t*Math.sin(this.az),-t*Math.cos(this.az),20.6*Math.sin(this.el)),e.lookAt(0,0,this.q>1?(this.q-1)*1.35:0),e.zoom=this.zoom,e.updateProjectionMatrix(),this.gl.render(this.sc,e)}},dl=class{constructor(e,t,i){this.gl=i,this.cell=e,this.red=t,this.solo=!1,this.set(0)}set(e){this.sign=e,this.at=e===0?1:0,this.running=e!==0}reset(){this.cell.reset(),this.red.reset()}tick(e){this.running&&(this.at=bt(this.at+e/7,0,1),this.at===1&&(this.running=!1)),this.red.auto&&(this.red.az+=e*.54)}get level(){return this.sign?this.sign<0?-Tn((this.at-.057)/.836):this.at<.615?Tn((this.at-.034)/.581):1+.5*Tn((this.at-.615)/.385):0}get volume(){return this.sign<0?qs(1,En,Tn((this.at-.057)/.836)):this.sign>0?qs(1,bi,Tn((this.at-.034)/.581)):1}resize(e,t){this.width=e,this.height=t;let i=this.solo?0:Math.round(e*.508);this.split=i,this.red.resize(e-i,t),this.solo||this.cell.resize(i,t)}render(){let e=this.gl,t=this.split,i=this.width,n=this.height;e.setScissorTest(!0),this.solo||(e.setViewport(0,0,t,n),e.setScissor(0,0,t,n),this.cell.setVolume(ol(this.volume,this.cell.info.vol)),this.cell.render()),e.setViewport(t,0,i-t,n),e.setScissor(t,0,i-t,n),this.red.update(this.level),this.red.render(),e.setScissorTest(!1),e.setViewport(0,0,i,n)}};var bp=176,Lh=Math.PI*2,Zs=(r,e,t=1)=>Array.from({length:e},(i,n)=>r+n*t),Nx=new Re(9173977);function Wg(r,e,t){if(r.frames.length===1)return r.frames[0][0].array;let i=r.frames[e][0].array,n=r.frames[e+1][0].array;if(t===0)return i;if(t===1)return n;let s=new Float32Array(i.length);for(let a=0;a<s.length;a++)s[a]=i[a]+t*(n[a]-i[a]);return s}function pl(r,e,t){let i=e*5e3,n=[],s=null;function a(l,h,u,d){let p=l[h],m=u[d];if(p<i==m<i)return;let v=(i-p)/(m-p),f=(l[h+1]+(u[d+1]-l[h+1])*v)*2e-4,g=(l[h+2]+(u[d+2]-l[h+2])*v)*2e-4;n.push([f,-g])}for(let[l,h]of r)for(let u of h){let d=3*t*u;for(let p=0;p<t;p++){let m=d+3*p,v=d+3*((p+1)%t);a(l,m,l,v),s&&(a(l,m,s[0],s[1]+3*p),a(l,v,s[0],s[1]+3*p))}s=[l,d]}if(n.length<3)return[];let o=0,c=0;for(let l of n)o+=l[0],c+=l[1];o/=n.length,c/=n.length;for(let l of n)l[2]=Math.atan2(l[1]-c,l[0]-o);return n.sort((l,h)=>l[2]-h[2]),n}function Xg(r){let e=new Path2D;for(let[t,i]of r)e.lineTo(t,i);return e.closePath(),e}function jg(r){let e=0;for(let t=0;t<r.length;t++){let i=r[t],n=r[(t+1)%r.length];e+=i[0]*n[1]-i[1]*n[0]}return e*.5}var fl=class{constructor(e,t){let i=Object.fromEntries(e.info.meshes.map(h=>[h.id,h]));this.cell=e,this.canvas=t,this.mesh=i,this.x=0,this.tracking=!1,this.group=new yi,this.group.visible=!1,e.scene.add(this.group),this.active=0;let n=new $e,s=[[0,-2.18,-1.7],[0,2.18,-1.7],[0,2.18,1.72],[0,-2.18,1.72]].map(h=>new A(...h));n.setFromPoints(s),n.setIndex([0,1,2,0,2,3]);let a=new Ui({color:11927524,side:Rt,transparent:!0,opacity:.25,depthWrite:!1}),o=new nt(n,a);o.renderOrder=15,this.group.add(o);let c=new ms(n,new kn({color:13040361,transparent:!0,opacity:.97,depthTest:!1,depthWrite:!1}));c.renderOrder=16,this.group.add(c);for(let h of[.05,1.72]){let u=new nt(new en(.016,.016,4.37,8),new Ui({color:h===.05?1064247:14024687}));u.renderOrder=19,u.position.z=h,this.group.add(u)}let l=new nt(new $t(.085,13,9),new Ui({color:13762539}));l.position.set(0,-2.17,1.72),this.group.add(l)}resize(e,t,i){this.width=e,this.height=t,this.r=i,this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(t*i)}sample(e){let{current:t,shared:i,info:n}=this.cell,s=i.fac.value,a=d=>Wg(this.mesh[d],t,s),o=Zs(0,23),c=Zs(0,26),l=a(1),h=a(6),u={};for(let[d,p,m]of[["wall",1,15],["mem",3,16],["sap",5,17]])u[d]=pl([[a(p),o],[a(m),c]],e,bp);return u.inner=pl([[l,Zs(54,23,-1)],[n.roof,c]],e,bp),u.nuc=pl([[h,Zs(0,39)]],e,64),u.dot=pl([[h.subarray(7488),Zs(0,24)]],e,38),this.areas=Object.fromEntries(Object.entries(u).map(([d,p])=>[d,jg(p)])),u}nucleusX(){let{current:e,shared:t,info:i}=this.cell;return i.anchors[e].nuc[0]*(1-t.fac.value)+i.anchors[e+1].nuc[0]*t.fac.value}place(e,t=!1){this.x=bt(e,-4.9,4.9),this.tracking=t}pointer(e,t){let i=this.cell.camera,n=new A(-5,0,.1).project(i),s=new A(5,0,.1).project(i),a=(e*2/t-1-n.x)/(s.x-n.x);this.place(-5+10*a)}set(e){this.group.visible=e,e&&(this.tracking&&(this.x=this.nucleusX()),this.group.position.x=this.x)}render(e=!1){let t=this.canvas.getContext("2d"),i=this.canvas.width,n=this.canvas.height,s=this.sample(this.x),a=Object.fromEntries(Object.entries(s).map(([p,m])=>[p,Xg(m)]));t.resetTransform(),t.clearRect(0,0,i,n);let o=Math.min(i/4.73,n/4.1),c=1/o;t.translate(i*.5,n*.502),t.scale(o,o);function l(p,m){t.fillStyle=m,t.fill(p)}function h(p,m,v){t.lineWidth=v,t.strokeStyle=m,t.stroke(p)}function u(p,m,v,...f){let g=t.createRadialGradient(p,m,0,p,m,v);return f.forEach((_,y)=>g.addColorStop(y/(f.length-1),_)),g}t.save(),t.lineJoin="round",t.lineCap="round",t.shadowBlur=18,t.shadowOffsetY=8,t.shadowColor="rgba(0,16,22,.68)",l(a.wall,u(-.52,-.88,2.65,"#fff1c6","#dbbf8a","#c7ac7e")),t.shadowBlur=0,t.shadowOffsetY=0,h(a.wall,"#ffead1",Math.max(c,.016)),h(a.inner,"#719383",.055),l(a.inner,u(-.61,-.67,2.84,"#93c7c5","#4f9599","#225565")),h(a.inner,"#e3e2b2",.015),t.save(),t.clip(a.inner),l(a.mem,u(-.49,-.51,2.9,"#f8e1ac","#dcaa66","#b27245")),t.save(),t.clip(a.mem);let d=li(673);for(let p=0;p<790;p++){let m=4.2*(d()-.5),v=3.36*(d()-.5),f=.003+.013*d();t.beginPath(),t.ellipse(m,v,f,f*(1+d()*1.6),d()*Lh,0,Lh),t.fillStyle=d()>.5?"#fff3c8be":"#79412685",t.fill()}l(a.sap,u(-.52,-.56,2.18,"#ec4179","#bc1647","#760c39")),t.save(),t.clip(a.sap);for(let p=0;p<36;p++){let m=d()*3.8-1.9,v=d()*2.9-1.45,f=.052+d()*.51,g=u(m,v,f,d()<.48?"#fe9ebc24":"#59032636","#71003200");t.fillStyle=g,t.fillRect(m-f,v-f,2*f,2*f)}t.restore(),h(a.sap,"#6e1138",.054),h(a.sap,"#ffcad9",.029),l(a.nuc,u(-.1,-.19,.82,"#c9b3df","#8f76ac","#5a4b7b")),h(a.nuc,"#504469",.014),t.save(),t.clip(a.nuc);for(let p=0;p<160;p++)t.fillStyle=d()>.5?"#49306366":"#d5d4ff5c",t.beginPath(),t.arc(d()*1.25-.625,d()*.99-.32,.006+.014*d(),0,Lh),t.fill();return t.restore(),l(a.dot,"#482352"),h(a.dot,"#674a78",.01),t.restore(),h(a.mem,"#125955",Math.max(.053,c*3.3)),h(a.mem,"#55dfbc",Math.max(.027,c*1.6)),t.restore(),t.restore(),this.areas}};var qg={ery:'<path d="M4.3 8c-3.3 3.1-3 7.7.6 10.4s9.2 2 13-.7 4.7-7.4 1-10.3C15 4.2 8.4 4.2 4.3 8Z"/><path d="M2.3 12.7c1.1 2.9 5.4 4.5 9.7 3.9s7.9-2.7 9.1-5.2M7.8 10.9c2.5 2.2 5.8 1.8 8.3-.3"/>',box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',scope:'<path d="M5 21h14M8 21v-4m-4 0h10M8 4l3-2 5 8-4 2zM10.5 11l-1.2.8 1.5 2.2 1.2-.8M16 8a6.5 6.5 0 0 1-1 12.9M9.5 4l-1-1.5"/>',layers:'<path d="m3 7 9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5"/>',compare:'<path d="M12 2v20M9 5H3v14h6M15 5h6v14h-6M6 9v6M18 9v6"/>',eye:'<path d="M2 12q10-16 20 0Q12 28 2 12Z"/><circle cx="12" cy="12" r="3.1"/>',eyeoff:'<path d="M3 3l18 18M9 5q8-2 13 7l-3 3.8M15 19Q7 21 2 12l3.1-4M9 10a3 3 0 0 0 4 4"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.1a2.85 2.85 0 1 1 4.6 2.3q-1.8.9-1.8 2.3M12 17h.01"/>',info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',full:'<path d="M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5"/>',exit:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',spin:'<path d="M6 8C-2 11 2 17 11 17c12 0 14-7 5-9M8 14l3 3-3 3M13 3l-3 6h4l-3 4"/>',plane:'<path d="m3 15 9-4 9 4-9 5zM12 2v6m-3-3 3 3 3-3"/>',reset:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 .85 6"/>',move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M19 9l3 3-3 3M15 19l-3 3-3-3M5 9l-3 3 3 3"/>',target:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',play:'<path d="M5 3l15 9-15 9z" fill="currentColor"/>',pause:'<path d="M7.5 5v14M16.5 5v14" stroke-width="3.5"/>',replay:'<path d="M3 5v6h6m-6 0a9 9 0 1 1 1.4 6M10 9l5 3-5 3z"/>',drag:'<path d="M9 6l-6 6 6 6m6-12 6 6-6 6"/><path d="M3 12h18"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>'},wp=r=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+qg[r]+"</svg>",Kn={wall:["\u7D30\u80DE\u58C1","Cell wall","#e4ce98","\u4E3B\u8981\u7531\u7E96\u7DAD\u7D20\u69CB\u6210\u3002\u5916\u6DB2\u80FD\u901A\u904E\u7D30\u80DE\u58C1\u3002\u5931\u6C34\u6642\uFF0C\u7D30\u80DE\u58C1\u4ECD\u4FDD\u6301\u5927\u81F4\u76F8\u540C\u7684\u8F2A\u5ED3\u3002","A supporting wall rich in cellulose. The solution can enter this porous wall. Its outline stays nearly unchanged as the cell loses water."],sap:["\u6DB2\u6CE1","Vacuole","#fb789a","\u7D05\u7D2B\u8272\u7684\u82B1\u9752\u7D20\u6EB6\u65BC\u6DB2\u6CE1\u5167\u7684\u7D30\u80DE\u6DB2\u3002\u5931\u6C34\u6642\u6DB2\u6CE1\u7E2E\u5C0F\uFF0C\u8272\u7D20\u66F4\u96C6\u4E2D\u3002","The red-purple pigment anthocyanin is dissolved in the cell sap. Water loss reduces vacuole volume and concentrates the pigment."],nuc:["\u7D30\u80DE\u6838","Nucleus","#c5a7f7","\u7D30\u80DE\u6838\u4F4D\u65BC\u7D30\u80DE\u8CEA\u4E2D\u3002\u539F\u751F\u8CEA\u9AD4\u6536\u7E2E\u6642\uFF0C\u7D30\u80DE\u6838\u53EF\u96A8\u4E4B\u79FB\u52D5\u3002","The nucleus lies in the cytoplasm. It can shift with the protoplast as water leaves."],cyto:["\u7D30\u80DE\u8CEA","Cytoplasm","#ffcb7b","\u5927\u578B\u6DB2\u6CE1\u628A\u7D30\u80DE\u8CEA\u64E0\u5411\u5468\u908A\u3002\u5716\u4E2D\u653E\u5927\u4E86\u9019\u5C64\u7684\u539A\u5EA6\uFF0C\u4EE5\u4FBF\u5206\u8FA8\u7D30\u80DE\u5668\u3002","The large vacuole displaces cytoplasm towards the edge. This layer is enlarged to reveal organelles."],mem:["\u7D30\u80DE\u819C","Cell membrane","#6ce3c2","\u7D30\u80DE\u819C\u5177\u5DEE\u7570\u900F\u6027\u3002\u6C34\u53EF\u96D9\u5411\u7A7F\u819C\u3002\u8CEA\u58C1\u5206\u96E2\u6642\uFF0C\u7D30\u80DE\u819C\u96A8\u539F\u751F\u8CEA\u9AD4\u5411\u5167\u9000\u96E2\u7D30\u80DE\u58C1\u3002","This differentially permeable membrane allows water to pass both ways. It pulls away from the wall during plasmolysis."],tono:["\u6DB2\u6CE1\u819C","Tonoplast","#ffbccf","\u6DB2\u6CE1\u819C\u5206\u9694\u7D30\u80DE\u6DB2\u8207\u7D30\u80DE\u8CEA\u3002\u7531\u5916\u6DB2\u9032\u5165\u6DB2\u6CE1\u7684\u6C34\u6703\u5148\u5F8C\u901A\u904E\u7D30\u80DE\u819C\u548C\u6DB2\u6CE1\u819C\u3002","This membrane separates cell sap from cytoplasm. Water entering the vacuole from outside crosses both the cell membrane and the tonoplast."],gap:["\u819C\u58C1\u9593\u7684\u5916\u6DB2","External solution","#86daec","\u5916\u6DB2\u53EF\u7A7F\u904E\u7D30\u80DE\u58C1\uFF0C\u586B\u6EFF\u7D30\u80DE\u819C\u9000\u7E2E\u5F8C\u7559\u4E0B\u7684\u7A7A\u9593\u3002\u7D30\u7D72\u986F\u793A\u5C40\u90E8\u4ECD\u6709\u9023\u7E6B\u3002","External solution passes through the wall and fills the space left by the retracting protoplast. Fine strands can retain points of attachment."]},Dh=[["\u7E31\u5256\u5C0D\u7167","Oblique section","\u5148\u5C0D\u6E96\u7D30\u80DE\u58C1\uFF0C\u518D\u5DE6\u53F3\u62C9\u52D5\u6BD4\u8F03\u7DDA\u3002\u7D05\u8272\u6DB2\u6CE1\u3001\u91D1\u8272\u7D30\u80DE\u8CEA\u548C\u9752\u7DA0\u8272\u7D30\u80DE\u819C\u5404\u6709\u751A\u9EBC\u6539\u8B8A\uFF1F","Line up the cell wall. Move the divider and compare the red vacuole, amber cytoplasm and turquoise cell membrane.",0,1],["\u4FEF\u8996\u5C0D\u7167","Top view","\u5169\u5716\u7684\u653E\u5927\u7387\u76F8\u540C\u3002\u6CBF\u7740\u9577\u8EF8\u6BD4\u8F03\u539F\u751F\u8CEA\u9AD4\u7684\u9577\u5EA6\uFF0C\u518D\u89C0\u5BDF\u5169\u7AEF\u7684\u7A7A\u9699\u3002","Both views use the same scale. Compare protoplast length along the long axis and inspect the gaps at the ends.",5,4],["\u819C\u58C1\u4E4B\u9593","At the cell wall","\u5DE6\u65B9\u662F\u7E96\u7DAD\u7D20\u7D30\u80DE\u58C1\u3002\u5916\u6DB2\u7A7F\u904E\u7D30\u80DE\u58C1\uFF0C\u586B\u5165\u9752\u7DA0\u8272\u7D30\u80DE\u819C\u5916\u7684\u7A7A\u9593\u3002\u7559\u610F\u5C40\u90E8\u4ECD\u9023\u7E6B\u5169\u8005\u7684\u7D30\u7D72\u3002","At left is the cellulose wall. The space outside the turquoise membrane contains external solution. Fine strands maintain local contact with the wall.",2],["\u7D30\u80DE\u6838\u8207\u5468\u908A","The cell periphery","\u5F9E\u7D05\u8272\u7D30\u80DE\u6DB2\u5411\u5916\u627E\u51FA\u6DB2\u6CE1\u819C\u3001\u7D30\u80DE\u8CEA\u548C\u7D30\u80DE\u819C\u3002\u7D2B\u8272\u7D30\u80DE\u6838\u4F4D\u65BC\u7D30\u80DE\u8CEA\u4E2D\u3002","Trace a path from the red cell sap across the tonoplast, the cytoplasm and then the cell membrane. The violet nucleus lies within the cytoplasm.",3]],Tp=[[["\u5982\u4F55\u89C0\u5BDF","Using the model"],["\u5148\u8A66\u4E00\u6B21\u5B8C\u6574\u904E\u7A0B","Start with one cycle","\u6309\u300C\u64AD\u653E\u5B8C\u6574\u904E\u7A0B\u300D\uFF0C\u89C0\u5BDF\u540C\u4E00\u500B\u7D30\u80DE\u7531\u84B8\u993E\u6C34\u8F49\u5165\u6FC3\u8517\u7CD6\u6DB2\uFF0C\u518D\u63DB\u56DE\u84B8\u993E\u6C34\u3002\u62D6\u52D5\u6642\u9593\u8EF8\u53EF\u505C\u5728\u4EFB\u4F55\u4E00\u523B\uFF0C\u6309\u4E0B\u65B9\u7684\u79D2\u6578\u53EF\u76F4\u63A5\u505C\u5728\u4E94\u500B\u89C0\u5BDF\u6642\u523B\u3002","Play the full cycle. The cell starts in distilled water, moves into concentrated sucrose and then returns to distilled water. Scrub to pause at any instant or select an event below the timeline."],["\u540C\u4E00\u7D30\u80DE\u7684\u4E0D\u540C\u6A6B\u5207\u9762","Different sections through one cell","\u9078\u300C\u6A6B\u5207\u300D\uFF0C\u6CBF\u7D30\u80DE\u9577\u8EF8\u62D6\u52D5\u5207\u9762\uFF0C\u53F3\u65B9\u6703\u986F\u793A\u5207\u9762\u7A7F\u904E\u7684\u7D50\u69CB\u3002\u6309\u300C\u8DDF\u96A8\u7D30\u80DE\u6838\u300D\u6703\u628A\u5207\u9762\u79FB\u5230\u7D30\u80DE\u6838\u4E2D\u592E\uFF0C\u4E26\u96A8\u5B83\u79FB\u52D5\u3002","Select Cross and drag the plane along the cell. The transverse section at right shows the structures in the plane. Track nucleus keeps it centred on the moving nucleus."],["\u6539\u8B8A\u5916\u6DB2","Change the surrounding solution","\u9078\u64C7\u4E00\u7A2E\u6EB6\u6DB2\u6216\u62D6\u52D5\u6C34\u52E2\u6ED1\u687F\u3002\u5148\u6BD4\u8F03\u5916\u6DB2\u548C\u7D30\u80DE\u7684\u6C34\u52E2\uFF0C\u9810\u6E2C\u6C34\u7684\u6DE8\u79FB\u52D5\u65B9\u5411\u3002\u63DB\u6DB2\u5F8C\u53EF\u96A8\u6642\u66AB\u505C\u3001\u6539\u7528\u53E6\u4E00\u7A2E\u6EB6\u6DB2\u6216\u5207\u63DB\u8996\u89D2\u3002","Use a preset or drag the water-potential slider. Predict the net movement by comparing the two potentials. Switch views, change solution or pause at any time."],["\u4E94\u500B\u8996\u89D2","Five views","\u62D6\u66F3\u65CB\u8F49 3D \u6A21\u578B\uFF0C\u96D9\u6307\u7E2E\u653E\u6216\u6EFE\u52D5\u653E\u5927\u3002\u6309\u5E73\u79FB\u9375\u6216\u6309\u4F4F Shift \u62D6\u52D5\u3002\u9078\u64C7\u7D50\u69CB\u6A19\u7C64\u95B1\u8B80\u8AAA\u660E\u3002\u986F\u5FAE\u8996\u91CE\u53EF\u8FFD\u8E64\u4E2D\u592E\u4E00\u500B\u7D30\u80DE\u3002\u8DE8\u819C\u7279\u5BEB\u986F\u793A\u96D9\u5411\u6C34\u6D41\u3002\u7D05\u8840\u7403\u53EF\u8207\u690D\u7269\u7D30\u80DE\u4E26\u6392\u6BD4\u8F03\u3002\u524D\u5F8C\u5C0D\u7167\u4F7F\u7528\u5169\u5F35\u56FA\u5B9A\u72C0\u614B\u7684 Blender \u6E32\u67D3\u5716\u3002","Drag the 3D model to turn it. Pinch or scroll to zoom. Use Pan or Shift-drag to move. Choose a label for detail. Track a cell in the microscope or follow water through the membrane. Red cells compares two cell types. Plates shows fixed Blender renders."],["\u8AB2\u5802\u5FEB\u6377\u9375","Keyboard","H \u96B1\u85CF\u6216\u986F\u793A\u63D0\u793A\u3000\xB7\u3000R \u91CD\u8A2D\u8996\u89D2\u3000\xB7\u3000F \u5168\u87A2\u5E55\u3000\xB7\u3000\u7A7A\u767D\u9375\u66AB\u505C\u6216\u7E7C\u7E8C\u3000\xB7\u30001\u20135 \u5207\u63DB\u8996\u89D2\u3002\u9078\u53D6\u6A21\u578B\u5F8C\u53EF\u7528\u65B9\u5411\u9375\u65CB\u8F49\u3002","H hides hints. R resets the view. F toggles full screen. Space pauses or resumes. Use 1\u20135 to change views and arrow keys to turn a focused model."]],[["\u6C34\u52E2\u8207\u81A8\u58D3","Water potential and turgor"],["\u5148\u6BD4\u8F03\u6C34\u52E2","Compare water potentials","\u5728\u9019\u500B\u6A21\u578B\u4E2D\uFF0C\u6C34\u53EF\u7D93\u5177\u5DEE\u7570\u900F\u6027\u7684\u7D30\u80DE\u819C\u5411\u5169\u500B\u65B9\u5411\u79FB\u52D5\u3002\u6C34\u7531\u6C34\u52E2\u8F03\u9AD8\u7684\u4E00\u65B9\u6DE8\u79FB\u5411\u8F03\u4F4E\u7684\u4E00\u65B9\u3002\u4F8B\u5982 \u2212400 kPa \u9AD8\u65BC \u22121 200 kPa\u3002","Water crosses a differentially permeable membrane in both directions. Net movement is from higher to lower water potential. For example, \u2212400 kPa is higher than \u22121,200 kPa."],["\u7D30\u80DE\u6C34\u52E2 \u2248 \u6EB6\u8CEA\u52E2 \uFF0B \u58D3\u529B\u52E2","Cell \u03A8 \u2248 solute \u03A8 + pressure \u03A8","\u6EB6\u8CEA\u4F7F\u6C34\u52E2\u964D\u4F4E\u3002\u7D30\u80DE\u5438\u6C34\u5F8C\uFF0C\u539F\u751F\u8CEA\u9AD4\u64E0\u58D3\u7D30\u80DE\u58C1\uFF0C\u7D30\u80DE\u58C1\u7684\u53CD\u4F5C\u7528\u529B\u4EE4\u7D30\u80DE\u5167\u58D3\u529B\u4E0A\u5347\u3002\u6A21\u578B\u53EA\u8003\u616E\u6EB6\u8CEA\u52E2\u548C\u58D3\u529B\u52E2\u3002","Dissolved solutes lower water potential. As the protoplast takes up water and pushes against the wall, resistance from the wall raises the pressure inside. This model keeps the solute and pressure terms only."],["\u5E73\u8861\u6642\u4ECD\u6709\u6C34\u5206\u5B50\u7A7F\u819C","Water still crosses at equilibrium","\u5728\u84B8\u993E\u6C34\u4E2D\u9054\u5230\u5E73\u8861\u6642\uFF0C\u6B63\u58D3\u529B\u52E2\u62B5\u6D88\u8CA0\u6EB6\u8CEA\u52E2\u3002\u7D30\u80DE\u5167\u5916\u6C34\u52E2\u76F8\u7B49\uFF0C\u6C34\u5206\u5B50\u9032\u51FA\u901F\u7387\u76F8\u540C\u3002\u5169\u908A\u7684\u6EB6\u8CEA\u6FC3\u5EA6\u53EF\u4EE5\u4E0D\u540C\u3002","In distilled water, positive pressure potential balances the negative solute potential at equilibrium. The two water potentials and the two rates of movement are equal. Solute concentrations can still differ."]],[["\u6A21\u578B\u5047\u8A2D\u8207\u9650\u5236","Model assumptions and limits"],["\u4E00\u500B\u5B58\u6D3B\u7684\u7D05\u6D0B\u8525\u8868\u76AE\u7D30\u80DE","One living epidermal cell","\u5047\u8A2D\u77ED\u6642\u9593\u5167\u819C\u4FDD\u6301\u5B8C\u6574\uFF0C\u8517\u7CD6\u4E0D\u7A7F\u904E\u7D30\u80DE\u819C\uFF0C\u5916\u6DB2\u5145\u8DB3\uFF0C\u7D30\u80DE\u6709\u80FD\u529B\u5FA9\u539F\u3002\u771F\u5BE6\u7D30\u80DE\u7684\u53CD\u61C9\u548C\u81E8\u754C\u6C34\u52E2\u5404\u6709\u5DEE\u7570\u3002","During the demonstration the membranes remain intact, sucrose does not cross the cell membrane, the bath remains well mixed and the cell can recover. Real cells vary in their response and threshold."],["\u6578\u503C\u8207\u6642\u9593\u5747\u70BA\u793A\u4F8B","Illustrative values and time","\u4F8B\u5B50\u628A\u81A8\u58D3\u525B\u964D\u81F3\u96F6\u7684\u6C34\u52E2\u8A2D\u70BA \u2212400 kPa\u3002\u6642\u9593\u8EF8\u7528\u4F86\u5206\u8FA8\u5148\u5F8C\u6B21\u5E8F\u3002\u9032\u5165\u548C\u96E2\u958B\u7684\u6578\u5B57\u8868\u793A\u540C\u4E00\u6BB5\u6642\u9593\u5167\u7684\u76F8\u5C0D\u7A7F\u819C\u91CF\uFF0C\u4E0D\u662F\u5BE6\u6E2C\u5206\u5B50\u6578\u3002","The example sets the point of zero turgor at \u2212400 kPa. Time is paced for observation. The two numbers illustrate relative amounts crossing in equal intervals. They are not measured counts."],["\u653E\u5927\u8207\u5256\u9762","Scale and sections","3D \u5256\u9762\u662F\u865B\u64EC\u89C0\u5BDF\u7A97\u3002\u819C\u539A\u3001\u7D30\u7D72\u3001\u8272\u5F69\u548C\u7D30\u80DE\u5668\u7D93\u653E\u5927\u6216\u7C21\u5316\u3002\u5206\u5C64\u6A21\u5F0F\u628A\u7D50\u69CB\u79FB\u958B\u65B9\u4FBF\u8FA8\u8A8D\u3002\u986F\u5FAE\u8996\u91CE\u70BA\u6A21\u64EC\u5F71\u50CF\u3002","The section is a virtual window. Membrane thickness, strands, colours and organelles are exaggerated or simplified. Explode separates parts for inspection. The light microscopy field is simulated."],["\u8DE8\u819C\u7279\u5BEB","Membrane close-up","\u7279\u5BEB\u53EA\u986F\u793A\u7D30\u80DE\u819C\u3002\u5169\u689D\u793A\u4F8B\u8DEF\u5F91\u628A\u9032\u548C\u51FA\u5206\u958B\u756B\uFF0C\u6C34\u901A\u9053\u672C\u8EAB\u53EF\u8B93\u6C34\u96D9\u5411\u901A\u904E\u3002\u5206\u5B50\u5927\u5C0F\u3001\u904B\u52D5\u548C\u901F\u7387\u5747\u7C21\u5316\u3002\u91D1\u8272\u53CA\u7C89\u7D05\u8272\u5718\u584A\u4EE3\u8868\u6EB6\u8CEA\u3002","Only the cell membrane is shown. Two example paths separate inward and outward crossings for clarity. Individual channels work both ways. Motions, sizes and rates are simplified. Gold and pink clusters represent solutes."]],[["\u7D05\u8840\u7403\u9810\u88FD\u73BB\u7247","Prepared red cell slides"],["\u6BD4\u8F03\u4E09\u7A2E\u5916\u6DB2","Three external solutions","\u9019\u662F\u9810\u88FD\u73BB\u7247\u7684\u8AB2\u5802\u793A\u4F8B\u3002A \u7684\u6C2F\u5316\u9209\u767E\u5206\u6BD4\u70BA 0%\uFF0C\u53EF\u898B\u81A8\u8139\u53CA\u6EB6\u8840\u3002B \u70BA 0.9%\uFF0C\u5927\u81F4\u7B49\u6EF2\u3002C \u70BA 1.8%\uFF0C\u53EF\u898B\u90E8\u5206\u7D05\u8840\u7403\u76BA\u7E2E\u3002","For the textbook slides, A shows swelling and haemolysis in 0% sodium chloride. B is approximately isotonic at 0.9%. In C, 1.8% sodium chloride causes crenation in many cells."],["\u63A1\u7528\u4E0D\u540C\u7684\u53C3\u7167\u9EDE","Separate reference conditions","\u7D05\u6D0B\u8525\u548C\u7D05\u8840\u7403\u5404\u81EA\u5728\u7B49\u6EF2\u6DB2\u4E2D\u958B\u59CB\u3002\u5169\u8005\u53EF\u6709\u4E0D\u540C\u7684\u8D77\u59CB\u6C34\u52E2\u3002\u767E\u5206\u6BD4\u53EA\u7528\u65BC\u7D05\u8840\u7403\u793A\u4F8B\u3002\u5207\u63DB\u6DB2\u9AD4\u6703\u7531\u65B0\u7D30\u80DE\u958B\u59CB\uFF0C\u6642\u9593\u8EF8\u53EA\u7528\u65BC\u91CD\u770B\u5404\u968E\u6BB5\u3002","The two cell types start in separate isotonic solutions. Their initial water potentials can differ. Percentages apply to the red cell slides only. Selecting a solution starts a fresh example. Scrubbing reviews the stages."],["\u5F9E\u5074\u9762\u770B\u9AD4\u7A4D","Look from the side","\u7531\u96D9\u51F9\u5713\u76E4\u8B8A\u6210\u7403\u5F62\u6642\uFF0C\u4E2D\u592E\u539A\u5EA6\u589E\u52A0\u3002\u53EA\u770B\u4FEF\u8996\u5716\u7684\u76F4\u5F91\uFF0C\u5BB9\u6613\u8AA4\u5224\u9AD4\u7A4D\u3002\u5716\u4E2D\u7684\u819C\u7834\u53E3\u548C\u8840\u7D05\u86CB\u767D\u7D93\u653E\u5927\uFF0C\u8868\u793A\u6EB6\u8840\u6642\u7684\u91CB\u653E\u3002","As the biconcave disc rounds up, the centre thickens. Diameter in a top view alone can be misleading. The opening and haemoglobin are enlarged to illustrate release during haemolysis."]]];var ce=r=>document.getElementById(r),ki=r=>[...document.querySelectorAll(r)],Ze=(r,e)=>{let t=typeof r=="string"?ce(r):r;t.hidden===!!e&&(t.hidden=!e)},ke=(r,e)=>{let t=typeof r=="string"?ce(r):r;e=String(e),t.textContent!==e&&(t.textContent=e)},kt=(r,e,t,i)=>ce(r).addEventListener(e,t,i),qe=(r,e)=>kt(r,"click",e),ii=(r,e)=>r.setAttribute("aria-pressed",String(!!e)),Br=(r,e)=>{r.title!==e&&(r.title=e,r.setAttribute("aria-label",e))},zr=(r,e,t)=>{let i=e+"|"+t;r.dataset.last!==i&&(r.dataset.last=i,r.innerHTML=(e?wp(e):"")+(t?"<span>"+t+"</span>":""))},Js=r=>Math.round(r)===0?"0":(r<0?"\u2212":"")+Math.abs(Math.round(r)),le=(r,e)=>Qn?e:r,ni=(r,e=0)=>r[Number(Qn)+e],Ks=JSON.parse(ce("photos").textContent),zi=JSON.parse(ce("films").textContent),ui=zi.length>1;zi.unshift([0,0,Ks[0]]);zi.push([4,144,Ks[1]]);function Ep(){let r=ee.current+ee.shared.fac.value,e=1;for(;e<zi.length-1&&zi[e][0]<r;)e++;return r-zi[e-1][0]<zi[e][0]-r?zi[e-1]:zi[e]}function Ap(r,e){let t=ce(r);t.dataset.no!==String(e[1])&&(t.src=e[2],t.dataset.no=e[1])}var vl=fp(),it=new al,hi=new hl(ce("optics")),Qn=location.hash==="#en",dt=!1,de="cell",Yg="cell",wi=!0,er=!1,$s=!0,Uh=0,Te=!0,Fh=performance.now(),Cp=-1,Rp=0,Ot=null,Pp=0,Wt,ee,Qs,xt,Pe,Ip=0,Pt=!0,pt=0,Ft=0,ml=1,Bt=ce("field"),Zg=["cell","scope","flow","pair","plates"],ea=ki("[data-view]").filter(r=>r.tagName==="BUTTON"),Lp=ki("[data-slice]"),Oh=ki("[data-set]"),Bh=ki("[data-time]"),Jg=window.matchMedia("(prefers-reduced-motion: reduce)").matches,$n={};for(let[r,e]of Object.entries(Kn)){let t=document.createElement("button");t.className="chip",t.dataset.focus=r,t.style.setProperty("--tone",e[2]),t.onclick=()=>{ee.focusName=ee.focusName===r?"":r,ee.turn=!1,Te=!0},ce("labelsBox").appendChild(t);let i=document.createElementNS("http://www.w3.org/2000/svg","path"),n=document.createElementNS("http://www.w3.org/2000/svg","circle"),s=i.cloneNode();for(let[a,o]of[[s,{stroke:"#04131670","stroke-width":"3.4",fill:"none"}],[i,{stroke:"#e3f7eda3","stroke-width":"1.16",fill:"none"}],[n,{r:3.8,fill:e[2],stroke:"#0b2327","stroke-width":"1.6"}]]){for(let[c,l]of Object.entries(o))a.setAttribute(c,l);ce("lines").appendChild(a)}$n[r]={el:t,line:i,border:s,ring:n}}function Dp(){n0(Qn),document.documentElement.lang=le("zh-HK","en"),document.title=le("\u6EF2\u900F\u4F5C\u7528\u8207\u8CEA\u58C1\u5206\u96E2","Osmosis and plasmolysis")+" \xB7 Allium cepa";for(let r of ki("[data-i],[data-icon]")){let e=r.dataset.i?ni(r.dataset.i.split("|")):"";r.dataset.icon?zr(r,r.dataset.icon,e):ke(r,e)}for(let r of ki("[data-tip]"))Br(r,ni(r.dataset.tip.split("|")));for(let[r,{el:e}]of Object.entries($n))ke(e,ni(Kn[r])),Br(e,Kn[r][Qn?0:1]);Br(ce("language"),le("English","\u7E41\u9AD4\u4E2D\u6587")),ke("language",le("EN","\u7E41")),ce("language").lang=le("en","zh-HK"),!Pt&&ui&&ke("lost",le("\u9019\u90E8\u88DD\u7F6E\u672A\u555F\u7528 WebGL 2\u3002","WebGL 2 is unavailable."));for(let r of Oh)Br(r,ni(r.dataset.i.split("|"))+"   "+Js(+r.dataset.set)+" kPa");for(let r of Bh)Br(r,le("\u505C\u5728\u7B2C "+r.dataset.time+" \u79D2","Jump to "+r.dataset.time+" s")+" \xB7 "+r.querySelector("span").textContent);for(let r of[Bt,ce("gl")])r.setAttribute("aria-label",le("\u7D05\u6D0B\u8525\u8868\u76AE\u7D30\u80DE\u6A21\u578B","Red onion epidermal cell model"));!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&Ze("full",!1),ke("think",le("\u54EA\u500B\u7D50\u69CB\u7DAD\u6301\u539F\u6709\u8F2A\u5ED3\uFF1F\u6539\u8B8A\u5916\u6DB2\u5F8C\uFF0C\u54EA\u4E00\u90E8\u5206\u5148\u6536\u7E2E\uFF1F\u600E\u6A23\u5224\u65B7\u6C34\u7684\u6DE8\u79FB\u52D5\u65B9\u5411\uFF1F","Which outline stays fixed? What shrinks as the solution changes? How can you infer the direction of net movement?")),_l(),ce("modal").open&&Gr(Pp),Te=!0}function Kg(){let r=ce("gl"),e=r.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(e)try{Wt=new el({canvas:r,context:e,alpha:!0,antialias:!0}),Wt.setClearColor(0,0),ee=new Fr(vl,Wt)}catch(t){Wt=null,console.warn(t.message)}Wt||zh()}function zh(){Pt=!1,ee=ee||new Fr(vl,null);for(let r of ea)r.disabled=r.dataset.view==="pair"||r.dataset.view==="flow"||!ui&&r.dataset.view==="cell";document.body.classList.add("cpu"),ui&&(wi=!0,Ot=null,ee.reset()),de!=="plates"&&(!ui||de==="flow"||de==="pair")&&(de="scope"),ce("studio").dataset.view=de,Ze("lost",de==="scope"),Ze("gl",!1),Ze("hero",!1),Ze("return",ui),Te=!0}function Gr(r){Pp=r;let e=Tp[r];ke("modtitle",ni(e[0])),ce("modbody").innerHTML=e.slice(1).map(t=>"<h3>"+ni(t)+"</h3><p>"+ni(t,2)+"</p>").join(""),ce("modal").open||ce("modal").showModal(),ce("modal").scrollTop=0}function _l(){let r=Dh[Uh],e=r.length>5;ce("thumbs").replaceChildren();for(let[t,i]of Dh.entries()){let n=document.createElement("button");n.innerHTML='<img alt="" src="'+Ks[i[5]??i[4]]+'"><span>'+ni(i)+"</span>",ii(n,Uh===t),n.onclick=()=>{Uh=t,kr(500),_l(),Te=!0},ce("thumbs").appendChild(n)}ke("plateTitle",ni(r)),ke("plateDesc",ni(r,2)),ke("plateHead",e?le("\u540C\u4E00\u7D30\u80DE\u3000\uFF0F\u3000\u76F8\u540C\u653E\u5927\u7387","Same cell\u3000/\u3000Same scale"):le("\u5C40\u90E8\u653E\u5927\u3000\uFF0F\u3000\u8CEA\u58C1\u5206\u96E2","Detail\u3000/\u3000Plasmolysis")),ke("compareHint",e?le("\u5DE6\u53F3\u62D6\u52D5\u6BD4\u8F03\u7DDA\uFF0C\u5C0D\u6E96\u540C\u4E00\u4F4D\u7F6E\u3002","Slide the divider to compare the same position."):le("Blender \u6E32\u67D3\u5716\u3000\xB7\u3000\u7D50\u69CB\u53CA\u984F\u8272\u7D93\u653E\u5927\u6216\u7C21\u5316","Blender render\u3000\xB7\u3000Enlarged, stylised detail"));for(let t of["center","divider","shade","wipe","before","after"])Ze(t,e);ce("rightImg").src=Ks[r[5]??r[4]],e&&(ce("leftImg").src=Ks[r[4]]),e&&kr(+ce("shade").value)}function kr(r){ce("shade").value=r,ce("wipe").style.clipPath="inset(0 "+(100-.1*r)+"% 0 0)",ce("divider").style.left=r*.1+"%",ce("before").style.visibility=r<265?"hidden":"visible",ce("after").style.visibility=r>710?"hidden":"visible"}function tr(r){!Pt&&(!ui&&r==="cell"||r==="flow"||r==="pair")&&(r="scope"),de!==r&&(Yg=de),de=r,ce("studio").dataset.view=r,!Pt&&ui&&r==="cell"&&Ze("lost",!1),de==="flow"&&!Qs&&(Qs=new ll(Wt)),de==="pair"&&!Pe&&(Pe=new dl(new Fr(vl,Wt),new ul(Wt),Wt)),de==="plates"&&_l();let e=r==="plates";Ze("lab",!e&&r!=="pair"),Ze("pairPanel",r==="pair"),Ze("gallery",e),Ze("plates",e),Ze("optics",de==="scope"),Ze("lost",!Pt&&de==="scope");for(let t of ea)t.setAttribute("aria-selected",t.dataset.view===de);de!=="cell"&&(ee.focusName=""),de!=="cell"&&(ee.turn=!1),ta(),yl()}function ta(){pt=Math.max(1,Bt.clientWidth),Ft=Math.max(1,Bt.clientHeight),ml=Math.min(window.devicePixelRatio||1,2.25,2400/Math.max(pt,Ft)),ee?.resize(pt,Ft),Wt&&Pt&&(Wt.setPixelRatio(ml),Wt.setSize(pt,Ft,!1)),gl(),Pe?.resize(pt,Ft),Qs?.resize(pt,Ft),hi.resize(pt,Ft,Math.min(1.85,ml)),Te=!0}function Gi(){return de==="cell"&&ee.slice==="cross"}function gl(){let r=Gi();ce("studio").classList.toggle("crossing",r);let e=r?Math.round(pt*.54):pt;ce("gl").style.width=e+"px",Pt&&Wt.setSize(e,Ft,!1),ee.resize(e,Ft),xt?.resize(pt-e,Ft,ml)}function $g(r){if(!Pt)return;let e=ee.separate,t=r==="split"?1:0,i=ee.phi,n=ee.theta;if(ee.slice=r,ee.focusName="",ee.turn=!1,er=!1,ee.moveX=ee.moveY=0,ee.mag=1,r==="cross"){Ot=null,ee.reset(),ee.slice="cross",ee.phi=-.14,ee.theta=.93,xt.place(0),wi=!1,gl(),Te=!0;return}gl();let s=r==="split";(r==="cut"||r==="whole")&&(ee.reset(),ee.slice=r);let a=s?-.286:ee.phi,o=s?.43:ee.theta;if(wi=r==="cut",Math.abs(e-t)>.001&&!Jg){ee.separate=e,ee.phi=i,ee.theta=n;let c=Math.atan2(Math.sin(a-i),Math.cos(a-i));Ot={t:0,prev:e,target:t,phi:i,theta:n,dp:c,endT:o}}else Ot=null,ee.separate=t,ee.phi=a,ee.theta=o;ee.syncCamera(),Te=!0}function ia(){Ot&&(ee.separate=Ot.target,ee.phi=Ot.phi+Ot.dp,ee.theta=Ot.endT,ee.syncCamera(),Ot=null)}function kh(){de==="scope"?(hi.reset(),ce("focus").value=0,$s=!0):de==="pair"?Pe.reset():de==="plates"?kr(500):de==="cell"&&(Ot=null,ee.reset(),er=!1,wi=!0,gl()),Te=!0}function Vr(r){if(de==="pair"){Pe.red.zoom=sn(Pe.red.zoom*r,.74,2.8),Te=!0;return}Gi()||!Pt&&de==="cell"||(de==="cell"?(ia(),ee.zoom(r),wi=!1,ee.turn=!1):de==="scope"&&(hi.zoom=sn(hi.zoom*r,1,3.6),hi.zoom===1&&(hi.x=hi.y=0)),Te=!0)}function Qg(){let r=de==="cell"&&!Gi()&&!dt&&ee.theta>.08&&!Ot;if(Ze("annotation",r),!r)return;let e=pt<735||Ft<350,t=pt<535,i=ee.slice==="whole"?["wall","sap"]:ee.slice==="split"?["sap","mem","wall"]:["wall","sap","nuc","tono","mem","cyto","gap"];ee.q<.265&&(i=i.filter(c=>c!=="gap")),t&&i.length>6&&(i=i.filter(c=>c!=="cyto"));let n=Object.fromEntries(i.map(c=>[c,ee.point(c)]));i=i.filter(c=>n[c][0]>=8&&n[c][0]<=pt-8&&n[c][1]>17&&n[c][1]<Ft-17);let s=i.filter(c=>ee.slice==="split"?c==="sap":c==="nuc"||c==="wall"||c==="sap"),a=i.filter(c=>!s.includes(c)),o=wi||Math.abs(ee.phi)<.58&&ee.mag<=1.04;if(!o&&i.length>3&&ee.slice==="cut"){i.sort((l,h)=>n[l][1]-n[h][1]);let c=Math.ceil(i.length/2);s.splice(0,s.length,...i.slice(0,c)),a.splice(0,a.length,...i.slice(c))}for(let[c,l]of Object.entries($n))l.el.hidden=!i.includes(c),l.line.style.display=l.border.style.display=l.ring.style.display=l.el.hidden?"none":"";for(let[c,l]of[[s,!0],[a,!1]]){if(c.sort((v,f)=>n[v][0]-n[f][0]),!c.length)continue;for(let v of c){let{el:f}=$n[v];f.classList.toggle("mini",e),ii(f,ee.focusName===v),t&&Qn?ke(f,{gap:"Solution",mem:"Membrane",wall:"Cell wall",tono:"Tonoplast"}[v]||Kn[v][1]):ke(f,ni(Kn[v]))}let h=c.map(v=>$n[v].el.offsetWidth/2),u=pt<490?4:9;if(h.reduce((v,f)=>v+2*f,0)+u*(c.length-1)>pt-8){let v=c.includes("cyto")?"cyto":c[0],f=$n[v];f.el.hidden=!0,f.line.style.display=f.border.style.display=f.ring.style.display="none";let g=c.indexOf(v);c.splice(g,1),h.splice(g,1)}let p=[],m=6;for(let v=0;v<c.length;v++){let f=c[v],g=n[f][0],_={wall:.173,sap:.442,nuc:.731,gap:.128,tono:.334,mem:.555,cyto:.79}[f],y=o&&ee.slice==="cut"?pt*_*.72+g*.28:g*.66+(v+.5)*pt/c.length*.34;p[v]=Math.max(m+h[v],y),m=p[v]+h[v]+u}m=pt-6;for(let v=c.length-1;v>=0;v--)p[v]=Math.min(p[v],m-h[v]),m=p[v]-h[v]-u;for(let v=0;v<c.length;v++){let f=c[v],{el:g,ring:_,line:y,border:x}=$n[f],w=n[f],E=Math.round(p[v]),P=e?17:24,F=l?Math.max(P,Ft*.067):Ft-Math.max(P,Ft*.063);g.style.left=E+"px",g.style.top=F+"px";let I=l?1:-1,G=w[0],D=w[1],B=F+I*(e?11:14),Y=Math.min(Math.abs(D-B)*.38,Math.abs(G-E)*.84+7),z="M"+E+" "+B+" L"+G+" "+(B+I*Y)+" L"+G+" "+D;y.setAttribute("d",z),x.setAttribute("d",z),_.setAttribute("cx",G),_.setAttribute("cy",D),_.setAttribute("r",t?3:3.9)}}}function e0(r){let e=ee.focusName&&!dt?Kn[ee.focusName]:null;Ze("back",!!e),Ze("tag",!e),ce("state").parentElement.parentElement.classList.toggle("detail",!!e);let t=r.state==="turgid"?le("\u786C\u8139","Turgid"):r.state==="plasmolysed"?le("\u8CEA\u58C1\u5206\u96E2","Plasmolysed"):le("\u8EDF\u7E2E","Flaccid"),i;r.sign>0?i=le("\u5916\u6DB2\u6C34\u52E2\u8F03\u9AD8\u3002\u6C34\u6DE8\u79FB\u5165\u7D30\u80DE\uFF0C\u6DB2\u6CE1\u589E\u5927\u3002","The external water potential is higher. Water moves into the cell overall and the vacuole expands."):r.sign<0?i=r.p>.5?le("\u5916\u6DB2\u6C34\u52E2\u8F03\u4F4E\u3002\u6C34\u6DE8\u79FB\u51FA\u7D30\u80DE\uFF0C\u81A8\u58D3\u4E0B\u964D\u3002","External water potential is lower. Net water loss reduces turgor pressure."):le("\u5916\u6DB2\u6C34\u52E2\u8F03\u4F4E\u3002\u6C34\u6DE8\u79FB\u51FA\u7D30\u80DE\uFF0C\u539F\u751F\u8CEA\u9AD4\u9010\u6F38\u6536\u7E2E\u3002","External water potential is lower. Net water loss shrinks the protoplast."):r.state==="plasmolysed"?i=le("\u539F\u751F\u8CEA\u9AD4\u6536\u7E2E\uFF0C\u7D30\u80DE\u819C\u8207\u7D30\u80DE\u58C1\u5206\u96E2\u3002\u5169\u8005\u4E4B\u9593\u5145\u6EFF\u5916\u6DB2\u3002","The protoplast has shrunk. External solution fills the gap between the cell membrane and the wall."):r.state==="turgid"?i=le("\u7D30\u80DE\u819C\u7DCA\u8CBC\u7D30\u80DE\u58C1\uFF0C\u81A8\u58D3\u4F7F\u7D30\u80DE\u4FDD\u6301\u786C\u8139\u3002\u6C34\u5206\u5B50\u4ECD\u7136\u96D9\u5411\u79FB\u52D5\u3002","The protoplast presses against the wall. Turgor is maintained and water still moves in both directions."):i=le("\u81A8\u58D3\u525B\u964D\u81F3\u96F6\uFF0C\u7D30\u80DE\u819C\u4ECD\u8CBC\u8FD1\u7D30\u80DE\u58C1\u3002\u518D\u964D\u4F4E\u5916\u6DB2\u6C34\u52E2\uFF0C\u5169\u8005\u4FBF\u6703\u5206\u96E2\u3002","Turgor is zero. The membrane still lies against the wall. Lowering external water potential further leads to plasmolysis."),de==="flow"&&!r.sign&&(i=le("\u6BCF\u6BB5\u76F8\u540C\u6642\u9593\u5167\uFF0C\u9032\u51FA\u7D30\u80DE\u7684\u6C34\u91CF\u76F8\u7B49\u3002\u5716\u4E2D\u628A\u5169\u500B\u65B9\u5411\u5206\u958B\uFF0C\u6C34\u901A\u9053\u672C\u8EAB\u53EF\u96D9\u5411\u901A\u6C34\u3002","Equal amounts of water cross in both directions. The paths are drawn separately. Each channel works both ways.")),Gi()&&!r.sign&&(i=xt.areas.nuc>.001?le("\u5207\u9762\u7A7F\u904E\u7D30\u80DE\u6838\u3002\u5C07\u5207\u9762\u79FB\u5230\u4E2D\u592E\uFF0C\u89C0\u5BDF\u7D2B\u8272\u5340\u57DF\u7684\u8B8A\u5316\u3002","This plane cuts through the nucleus. Move it to the centre and watch the violet area."):le("\u5207\u9762\u6C92\u6709\u7A7F\u904E\u7D30\u80DE\u6838\u3002\u6309\u300C\u8DDF\u96A8\u7D30\u80DE\u6838\u300D\uFF0C\u6BD4\u8F03\u540C\u4E00\u7D30\u80DE\u7684\u53E6\u4E00\u500B\u5207\u9762\u3002","This plane misses the nucleus. Select Track nucleus to see another section of this same cell.")),de==="scope"&&!r.sign&&(i=r.state==="plasmolysed"?le("\u7D05\u7D2B\u8272\u5340\u57DF\u5DF2\u7E2E\u5C0F\u3002\u6BD4\u8F03\u5B83\u548C\u5916\u570D\u7D30\u80DE\u58C1\u4E4B\u9593\u7684\u8DDD\u96E2\u3002","The pigmented region has contracted. Look for the space between it and the cell wall."):le("\u542B\u8272\u7D20\u7684\u6DB2\u6CE1\u4F54\u64DA\u7D30\u80DE\u5927\u90E8\u5206\u7A7A\u9593\u3002\u7559\u610F\u6BCF\u500B\u7D30\u80DE\u7684\u5916\u8F2A\u5ED3\u3002","The pigmented vacuole occupies most of each cell. Follow the outline of the walls.")),ke("state",dt?le("\u89C0\u5BDF\u6A21\u5F0F","Observation"):e?ni(e):t),ke("tag",r.sign===0?le("\u52D5\u614B\u5E73\u8861","Balanced"):r.sign>0?le("\u5438\u6C34\u4E2D","Gaining"):le("\u5931\u6C34\u4E2D","Losing")),ke("reason",e?ni(e,3):i);let n=Js(r.ext),s=Js(r.inside);+ce("external").value!==r.ext&&(ce("external").value=r.ext),ce("external").setAttribute("aria-valuetext",n+" kPa"),ke("ext",n),ke("inside",s);let a=Math.round(r.s),o=Math.round(r.inside)-a;ke("solute",Js(a)),ke("pressure",Js(o)),ke("direction",r.sign===0?le("\u6C92\u6709\u6DE8\u79FB\u52D5","None"):r.sign>0?le("\u6DE8\u79FB\u5165","Inward"):le("\u6DE8\u79FB\u51FA","Outward")),ce("direction").style.color=r.sign<0?"var(--out)":"var(--accent)",ke("inNum",r.inward),ke("outNum",r.outward),ce("inBar").style.width=10*r.inward+"%",ce("outBar").style.width=10*r.outward+"%";for(let u of Oh)ii(u,+u.dataset.set===r.ext);let c=it.paused;for(let u of[ce("pause"),ce("freeze")])zr(u,c?"play":"pause",c?le("\u7E7C\u7E8C","Resume"):le("\u66AB\u505C\u8B8A\u5316","Freeze"));let l=it.demo;zr(ce("demo"),l&&!c?"pause":"play",l?c?le("\u7E7C\u7E8C\u793A\u7BC4","Resume cycle"):le("\u66AB\u505C\u793A\u7BC4","Pause cycle"):it.end?le("\u91CD\u64AD\u793A\u7BC4","Replay cycle"):le("\u64AD\u653E\u5B8C\u6574\u904E\u7A0B","Play full cycle"));let h=l||it.end?it.timer:0;ce("scrub").value=h,ce("scrub").style.setProperty("--amount",100*(h/Ys)+"%"),ce("scrub").setAttribute("aria-valuetext",h.toFixed(1)+" s"),ke("cycleClock",l||it.end?h.toFixed(1)+" s":"\u2014 s");for(let u of Bh){let d=l&&Math.abs(h-Number(u.dataset.time))<.024;d!==(u.getAttribute("aria-current")==="time")&&(d?u.setAttribute("aria-current","time"):u.removeAttribute("aria-current"))}ke("speed",it.rate+"\xD7")}function yl(){let r=it.m,e=ol(it.v,vl.vol);e!==Cp&&(ee.setVolume(e),Cp=e),ee.q<.265&&ee.focusName==="gap"&&(ee.focusName=""),xt?.set(Gi());let t=de==="cell"&&!Ot&&wi&&ee.slice==="cut"&&(ui||Math.abs(it.v-En)<1e-8||Math.abs(it.v-bi)<1e-8)&&!ee.turn;if(t&&Ap("heroImg",Ep()),Ze("inset",ui),de==="flow"&&ui&&Ap("miniCell",Ep()),Ze("gl",Pt&&(de==="cell"&&!t||de==="flow"||de==="pair")),Ze("hero",t),Ze("liquid",de==="flow"&&!dt),de==="cell"){if(Gi()){let n=xt.render();Ze("nucKey",n.nuc>.001),Ze("sapKey",n.sap>.001),Ze("gapKey",ee.q>.24);let s=pt<610?le("\u62D6\u52D5\u5207\u9762","Slide the plane"):le("\u6CBF\u7D30\u80DE\u9577\u8EF8\u62D6\u52D5\u5207\u9762","Slide the plane along the cell");ke("cutMsg",s),ii(ce("nucCut"),xt.tracking),ii(ce("midCut"),!xt.tracking&&Math.abs(xt.x)<.001),ce("offset").value=xt.x,ce("offset").style.setProperty("--amount",50+50*xt.x/4.9+"%"),ce("offset").setAttribute("aria-valuetext",Math.round((xt.x+4.9)*100/9.8)+"%")}t||ee.render();for(let n of Lp)ii(n,n.dataset.slice===ee.slice);ii(ce("spin"),ee.turn),ii(ce("pan"),er),Bt.classList.toggle("pan",er),ke("dragHint",Pt?pt<535?le("\u62D6\u66F3\u65CB\u8F49 \xB7 \u96D9\u6307\u7E2E\u653E","Drag to turn \xB7 Pinch to zoom"):ee.slice==="split"?le("\u5206\u5C64\u53EA\u4F9B\u8FA8\u8A8D\u7D50\u69CB\uFF0C\u9593\u8DDD\u7D93\u653E\u5927\u3002","Parts are separated for inspection."):ee.slice==="whole"?le("\u534A\u900F\u660E\u5916\u5C64\u3000\xB7\u3000\u62D6\u66F3\u65CB\u8F49","Translucent outer surfaces \xB7 Drag to rotate"):dt?le("\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u52D5\u7E2E\u653E","Drag to rotate \xB7 Scroll to zoom"):le("\u62D6\u66F3\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u52D5\u7E2E\u653E\u3000\xB7\u3000\u6309\u6A19\u7C64\u770B\u7D50\u69CB","Drag to rotate \xB7 Scroll to zoom \xB7 Select a label"):le("\u6B63\u5728\u986F\u793A\u9810\u5148\u6E32\u67D3\u7684\u5256\u9762\u3002\u8F49\u52D5\u6A21\u578B\u9700\u8981 WebGL 2\u3002","Pre-rendered section. Rotation requires WebGL 2."))}else if(de==="scope")hi.render(ee.q,$s&&!dt),ii(ce("mark"),$s&&!dt),ce("mark").disabled=dt,Bt.classList.remove("pan");else if(de==="pair")Pe.render(),t0(),Bt.classList.remove("pan");else if(de==="flow"){Qs.render(it.time,it.flow,r);for(let[n,s]of[["inArrow",-1],["outArrow",1]]){let[a,o]=Qs.point(s*3.3,0,1.14);ce(n).style.left=a+"px",ce(n).style.top=o+"px"}}Qg();let i=de==="scope"?hi.zoom:ee.mag;ke("mag",i.toFixed(1)+"\xD7"),!Pt&&ui&&ke("lost",le("\u9019\u90E8\u88DD\u7F6E\u672A\u555F\u7528 WebGL 2\uFF0C\u986F\u793A\u9810\u5148\u6E32\u67D3\u7684\u5256\u9762\u3002","No WebGL 2. Using pre-rendered frames.")),ce("minus").disabled=i<=(de==="scope"?1:.74)+.001,ce("plus").disabled=i>=(de==="scope"?3.6:4.6)-.001,document.body.classList.toggle("blind",dt),zr(ce("labels"),dt?"eyeoff":"eye",""),ii(ce("labels"),dt),ke("nucCut",dt?le("\u4F4D\u7F6E B","Plane B"):le("\u8DDF\u96A8\u7D30\u80DE\u6838","Track nucleus")),Br(ce("labels"),dt?le("\u986F\u793A\u63D0\u793A (H)","Show hints (H)"):le("\u96B1\u85CF\u63D0\u793A (H)","Hide hints (H)")),Ze("quiz",dt),de!=="plates"&&de!=="pair"&&e0(r),de==="plates"&&dt&&(ke("plateTitle",le("\u89C0\u5BDF\u4F4D\u7F6E","Compare positions")),ke("plateHead",le("\u56FA\u5B9A\u93E1\u4F4D","Fixed camera"))),Te=!1}function Up(r){let e=sn((r-Fh)/1e3,0,.125);if(Fh=r,de==="pair"&&!ce("modal").open&&!document.hidden)(Pe.running||Pe.red.auto)&&(Pe.tick(e),Te=!0);else if(de!=="plates"&&de!=="pair"&&!ce("modal").open&&!document.hidden){let t=it.running;if(it.tick(e),t&&(Te=!0),de==="flow"&&!it.paused&&(Te=!0),Ot){let i=Ot;i.t=sn(i.t+e/.65,0,1);let n=i.t*i.t*(3-2*i.t);ee.separate=i.prev+(i.target-i.prev)*n,ee.phi=i.phi+i.dp*n,ee.theta=i.theta+(i.endT-i.theta)*n,ee.syncCamera(),Te=!0,n===1&&ia()}ee.turn&&de==="cell"&&(ee.phi+=e*.37,ee.syncCamera(),Te=!0)}Te&&(r-Rp>=1e3/(de==="scope"?26:60)||!it.running||Ot)&&(yl(),Rp=r),requestAnimationFrame(Up)}function Np(r){Pe&&(Pe.set(+r),Te=!0)}function Fp(){Pe.sign!==0&&(Pe.at>=1&&(Pe.at=0),Pe.running=!Pe.running,Te=!0)}function t0(){let r=Pe.sign,e=Pe.level,t=e>1.012,i=Pe.at>=1,n=r<0,s=r>0;ke("pairState",dt?le("\u89C0\u5BDF\u6A21\u5F0F","Observation"):n?le("\u8D77\u521D\u5916\u6DB2\u6C34\u52E2\u8F03\u4F4E","Initially lower outside"):s?le("\u8D77\u521D\u5916\u6DB2\u6C34\u52E2\u8F03\u9AD8","Initially higher outside"):le("\u5167\u5916\u6C34\u52E2\u76F8\u540C","Equal potentials")),ke("pairDetail",n?le("\u8D77\u521D\u6C34\u7531\u5169\u7A2E\u7D30\u80DE\u6DE8\u79FB\u51FA\u3002\u7559\u610F\u54EA\u500B\u8F2A\u5ED3\u57FA\u672C\u4E0D\u8B8A\u3002","At first, both cells lose water. Which outer boundary keeps its shape?"):s?le("\u8D77\u521D\u6C34\u6DE8\u79FB\u5165\u5169\u7A2E\u7D30\u80DE\u3002\u6709\u7D30\u80DE\u58C1\u548C\u6C92\u6709\u7D30\u80DE\u58C1\uFF0C\u7D50\u679C\u6709\u4F55\u4E0D\u540C\uFF1F","Both cells initially gain water. What difference does a cell wall make?"):le("\u5169\u7A2E\u7D30\u80DE\u90FD\u6C92\u6709\u6C34\u7684\u6DE8\u79FB\u52D5\u3002\u6309\u300C\u5074\u8996\u300D\u770B\u6E05\u7D05\u8840\u7403\u5169\u9762\u7684\u51F9\u9677\u3002","Neither cell gains water overall. Select Side to see the two indentations of the red cell.")),ke("pairedA",n&&Pe.at>.14?le("\u8CEA\u58C1\u5206\u96E2","Plasmolysis"):s&&Pe.at>.06?le("\u786C\u8139","Turgid"):le("\u81A8\u58D3\u70BA\u96F6","Zero turgor")),ke("pairedB",n&&Pe.at>.14?le("\u76BA\u7E2E","Crenation"):t?le("\u6EB6\u8840","Haemolysis"):s&&Pe.at>.06?le("\u81A8\u8139","Swelling"):le("\u96D9\u51F9\u5713\u76E4","Biconcave disc")),ke("plantTip",n?le("\u6DB2\u6CE1\u7E2E\u5C0F\uFF0C\u7D30\u80DE\u819C\u9000\u96E2\u7D30\u80DE\u58C1\u3002\u7D30\u80DE\u58C1\u7DAD\u6301\u539F\u4F86\u7684\u5916\u5F62\u3002","The vacuole shrinks and the membrane separates from the wall. The wall retains its shape."):s?le("\u7D30\u80DE\u58C1\u62B5\u6297\u539F\u751F\u8CEA\u9AD4\u7684\u81A8\u8139\u3002\u81A8\u58D3\u4E0A\u5347\uFF0C\u7D30\u80DE\u8B8A\u5F97\u786C\u8139\u3002","The wall resists expansion. Turgor pressure builds up and the cell becomes turgid."):le("\u5728\u672C\u4F8B\u7684\u8D77\u9EDE\uFF0C\u81A8\u58D3\u70BA\u96F6\uFF0C\u7D30\u80DE\u819C\u4ECD\u8CBC\u8FD1\u7D30\u80DE\u58C1\u3002","At this starting point turgor is zero. The membrane is still against the wall.")),ke("redTip",n?le("\u7D05\u8840\u7403\u6C92\u6709\u7D30\u80DE\u58C1\u3002\u5931\u6C34\u6642\u9AD4\u7A4D\u6E1B\u5C11\uFF0C\u8868\u9762\u51FA\u73FE\u76BA\u8936\u548C\u7A81\u8D77\u3002","There is no cell wall. Volume falls and the surface becomes wrinkled or spiky."):s?le("\u7D05\u8840\u7403\u81A8\u8139\u4E26\u8DA8\u5411\u7403\u5F62\u3002\u90E8\u5206\u6703\u7834\u88C2\uFF0C\u91CB\u51FA\u8840\u7D05\u86CB\u767D\uFF0C\u5F15\u81F4\u6EB6\u8840\u3002","Red cells swell towards a sphere. Some burst and release haemoglobin. This is haemolysis."):le("\u6210\u719F\u7D05\u8840\u7403\u6C92\u6709\u7D30\u80DE\u6838\u3002\u4E2D\u592E\u51F9\u5165\uFF0C\u4ECD\u6709\u7D30\u80DE\u819C\u8986\u84CB\u3002","A mature human red cell lacks a nucleus. Its thinner centre is still covered by membrane.")),Ze("pairNotes",!dt),Ze("pairDetail",!dt),Ze("pairQuiz",dt),Ze("pairInfo",!dt);for(let c of ki("[data-bath]"))ii(c,+c.dataset.bath===r);for(let c of ki("[data-pairview]"))ii(c,c.dataset.pairview==="solo"===Pe.solo);ii(ce("pairSpin"),Pe.red.auto),ce("paired").classList.toggle("solo",Pe.solo);let a=r===0;ce("pairPlay").disabled=a,ce("pairTime").disabled=a,ce("pairRepeat").disabled=a,zr(ce("pairPlay"),a?"":Pe.running?"pause":i?"replay":"play",a?le("\u7B49\u6EF2\u72C0\u614B","Isotonic"):Pe.running?le("\u66AB\u505C\u6BD4\u8F03","Pause"):i?le("\u91CD\u64AD\u6BD4\u8F03","Replay"):le("\u7E7C\u7E8C\u6BD4\u8F03","Resume"));let o=a?0:Pe.at;ce("pairTime").value=o*1e3,ce("pairTime").style.setProperty("--amount",100*o+"%"),ke("pairClock",(o*7).toFixed(1)+" s"),ke("pairHint",pt<500?le("\u62D6\u66F3\u65CB\u8F49","Drag to turn"):Pe.solo?le("\u62D6\u66F3\u7D05\u8840\u7403\u65CB\u8F49\u3000\xB7\u3000\u6EFE\u52D5\u7E2E\u653E","Drag to rotate \xB7 Scroll to zoom"):le("\u5206\u5225\u62D6\u66F3\u5169\u500B\u7D30\u80DE\uFF0C\u53EF\u7368\u7ACB\u65CB\u8F49\u3002","Drag either cell to rotate it independently."))}for(let r of ki("[data-bath]"))r.onclick=()=>Np(r.dataset.bath);for(let r of ki("[data-pairview]"))r.onclick=()=>{Pe.solo=r.dataset.pairview==="solo",Pe.resize(pt,Ft),Te=!0};qe("pairPlay",Fp);qe("pairRepeat",()=>Np(Pe.sign));qe("pairInfo",()=>Gr(3));qe("pairSpin",()=>{Pe.red.auto=!Pe.red.auto,Te=!0});qe("pairSide",()=>{Pe.red.side(),Te=!0});qe("pairAbove",()=>{Pe.red.above(),Te=!0});qe("pairReset",()=>{Pe.reset(),Te=!0});kt("pairTime","input",r=>{Pe.running=!1,Pe.at=+r.target.value/1e3,Te=!0});function Op(){it.play(),ee.focusName="",Te=!0}function xl(){if(de==="pair")return Fp();de!=="plates"&&(it.paused=!it.paused,Te=!0,it.paused&&yl())}function Bp(r){it.add(+r),ee.focusName="",Te=!0}function zp(r){it.seek(+r),it.paused=!0,ee.focusName="",Te=!0}function i0(){Qn=!Qn,Dp()}function kp(){dt=!dt,ee.focusName="",de==="plates"&&_l(),Te=!0}for(let r of ea)r.onclick=()=>tr(r.dataset.view);for(let r of Lp)r.onclick=()=>$g(r.dataset.slice);for(let r of Oh)r.onclick=()=>Bp(r.dataset.set);for(let r of Bh)r.onclick=()=>{zp(r.dataset.time),yl()};qe("inset",()=>tr("cell"));qe("midCut",()=>{xt.place(0),Te=!0});qe("nucCut",()=>{xt.place(xt.nucleusX(),!0),Te=!0});kt("offset","input",r=>{xt.place(+r.target.value),Te=!0});qe("language",i0);qe("labels",kp);qe("components",()=>Gr(1));qe("basis",()=>Gr(2));qe("help",()=>Gr(0));qe("dismiss",()=>ce("modal").close());qe("modal",r=>{r.target===ce("modal")&&r.offsetX<0&&ce("modal").close()});qe("back",()=>{ee.focusName="",Te=!0});qe("return",()=>tr("cell"));qe("reset",kh);qe("center",()=>kr(500));qe("pan",()=>{er=!er,Te=!0});qe("spin",()=>{ia(),ee.turn=!ee.turn,wi=!1,Te=!0});qe("plan",()=>{ia(),ee.slice==="split"&&ee.reset(),ee.plan(),wi=!1,Te=!0});qe("mark",()=>{$s=!$s,Te=!0});qe("minus",()=>Vr(1/1.23));qe("plus",()=>Vr(1.23));qe("mag",()=>{Vr(1/(de==="cell"?ee.mag:hi.zoom)),ee.moveX=0,ee.moveY=0,ee.syncCamera()});qe("replay",Op);qe("demo",()=>it.demo&&it.timer<Ys?xl():Op());qe("pause",xl);qe("freeze",xl);qe("speed",()=>{it.rate=it.rate===1?.5:it.rate===.5?2:1,Te=!0});kt("external","input",r=>Bp(r.target.value));kt("focus","input",r=>{hi.focus=+r.target.value,Te=!0});kt("scrub","input",r=>zp(r.target.value));kt("shade","input",r=>kr(+r.target.value));async function Gp(){let r=document.documentElement;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(r.requestFullscreen||r.webkitRequestFullscreen).call(r)}catch{Ze("full",!1)}}qe("full",Gp);for(let r of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(r,()=>{zr(ce("full"),document.fullscreenElement||document.webkitFullscreenElement?"exit":"full",""),ta()});var ln=new Map,Vp=!1,Nh=([r,e])=>Math.hypot(r.x-e.x,r.y-e.y);kt("field","pointerdown",r=>{if(!(!Pt&&de==="cell"||de!=="cell"&&de!=="scope"&&de!=="pair"||r.target.closest("button"))){if(Bt.setPointerCapture(r.pointerId),Bt.classList.add("dragging"),ln.set(r.pointerId,{x:r.clientX,y:r.clientY}),Gi()){xt.pointer(r.clientX-Bt.getBoundingClientRect().left,ee.width),Te=!0;return}if(de==="pair"){Ip=r.clientX-Bt.getBoundingClientRect().left>=Pe.split?1:0,Pe.red.auto=!1,Te=!0;return}Vp=r.shiftKey||r.button!==0||er,ia(),ee.turn=!1,Te=!0}});kt("field","pointermove",r=>{if(!ln.has(r.pointerId))return;let e=ln.get(r.pointerId),t=r.clientX-e.x,i=r.clientY-e.y,n=[...ln.values()];if(ln.set(r.pointerId,{x:r.clientX,y:r.clientY}),Gi()){xt.pointer(r.clientX-Bt.getBoundingClientRect().left,ee.width),Te=!0;return}if(ln.size===2){let s=Nh([...ln.values()]);s>5&&Nh(n)>5&&Vr(s/Nh(n))}else de==="pair"?Ip?Pe.red.rotate(t,i):Pe.cell.rotate(t,i):de==="scope"?hi.move(t,i):de==="cell"&&(Vp&&!ee.turn?ee.translate(t,i):ee.rotate(t,i),wi=!1);Te=!0});for(let r of["lostpointercapture","pointerup","pointercancel"])kt("field",r,e=>{ln.delete(e.pointerId),ln.size||Bt.classList.remove("dragging")});kt("field","contextmenu",r=>r.preventDefault());kt("field","wheel",r=>{de!=="cell"&&de!=="scope"&&de!=="pair"||Gi()||innerWidth<=960&&!r.ctrlKey&&!r.shiftKey||(r.preventDefault(),Vr(Math.exp(-sn(r.deltaY,-120,120)*(r.ctrlKey?.016:.0025))))},{passive:!1});kt("field","dblclick",r=>{r.target.closest("button")||kh()});document.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||ce("modal").open)return;let e=r.key.toLowerCase();if(e==="h")kp();else if(e==="r")kh();else if(e==="f")Gp();else if(e==="?")Gr(0);else if(/^[1-5]$/.test(e))tr(Zg[+e-1]);else if(e==="escape"&&ee.focusName)ee.focusName="",Te=!0;else if(e===" "&&!r.target.closest("input,button"))r.preventDefault(),xl();else if(Pt&&r.target===Bt&&de==="pair"&&e.startsWith("arrow"))r.preventDefault(),Pe.red.rotate(e==="arrowleft"?-16:e==="arrowright"?16:0,e==="arrowdown"?16:e==="arrowup"?-16:0),Te=!0;else if(Pt&&r.target===Bt&&de==="cell"&&e.startsWith("arrow")){if(r.preventDefault(),Gi()){xt.place(xt.x+(e==="arrowleft"?-.14:.14)),Te=!0;return}ee.turn=!1,wi=!1,ee.rotate(e==="arrowleft"?-25:e==="arrowright"?25:0,e==="arrowdown"?22:e==="arrowup"?-22:0),Te=!0}else r.target===Bt&&(e==="="||e==="+"||e==="-")&&Vr(e==="-"?1/1.2:1.2)});kt("gl","webglcontextlost",r=>{r.preventDefault(),zh(),tr(de)});kt("gl","webglcontextrestored",()=>{if(Wt){Pt=!0,document.body.classList.remove("cpu");for(let r of ea)r.disabled=!1;Ze("lost",!1),Ze("return",!0),ta()}});Kg();xt=new fl(ee,ce("cross"));Dp();kr(500);tr(de);Ze("load",!1);new ResizeObserver(ta).observe(Bt);window.addEventListener("resize",ta);document.addEventListener("visibilitychange",()=>{Fh=performance.now(),Te=!0});requestAnimationFrame(Up);document.querySelector("#tabs").addEventListener("click",()=>window.choseView=!0);window.sceneReady();r0();function n0(r,e=""){let t=document.querySelector("a.brand"),i=[r?"en":"",e].filter(Boolean).join("-");t.href=r?"./#en":"./",t.title=r?"Return to home":"\u8FD4\u56DE\u9996\u9801",t.setAttribute("aria-label",t.title);let n=i?"#"+i:"";location.hash!==n&&history.replaceState(null,"",location.pathname+location.search+n)}function r0(){if(!window.useHD)return;let r=JSON.parse(ce("hd-index").textContent);fetch("viewers/motion.bin",{priority:"low"}).then(e=>{if(!e.ok)throw Error("HD");return e.blob()}).then(e=>{if(e.size!==r[r.length-1][3])throw Error("HD size");let t=r.map(([i,n,s,a])=>[i,n,URL.createObjectURL(e.slice(s,a,"image/webp"))]);if(zi.splice(1,0,...t),ui=!0,!Pt){for(let i of ea)i.dataset.view==="cell"&&(i.disabled=!1);Ze("return",!0),de==="scope"&&!window.choseView&&(zh(),tr("cell"))}Te=!0,document.documentElement.dataset.hd="ready"}).catch(()=>{document.documentElement.dataset.hd="lite"})}})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
