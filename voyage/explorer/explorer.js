var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tg=0,md=1,ng=2;var tp=1,ig=2,Ii=3,ss=0,tn=1,zt=2;var es=0,Lr=1,Nt=2,gd=3,yd=4,sg=5,As=100,rg=101,ag=102,xd=103,vd=104,og=200,lg=201,cg=202,hg=203,Eh=204,Mh=205,ug=206,dg=207,fg=208,pg=209,mg=210,gg=211,yg=212,xg=213,vg=214,_g=0,bg=1,Eg=2,ll=3,Mg=4,wg=5,Sg=6,Tg=7,uu=0,Ag=1,Rg=2,ts=0,Cg=1,Pg=2,Lg=3,Hl=4,Ig=5,Dg=6;var np=300,Ur=301,Or=302,wh=303,Sh=304,Vl=306,Th=1e3,si=1001,Ah=1002,_n=1003,_d=1004;var zc=1005;var Gn=1006,Ng=1007;var Sa=1008;var ns=1009,Ug=1010,Og=1011,du=1012,ip=1013,Ji=1014,Ki=1015,Ta=1016,sp=1017,rp=1018,Cs=1020,Fg=1021,ri=1023,Bg=1024,kg=1025,Ps=1026,Fr=1027,zg=1028,ap=1029,Hg=1030,op=1031,lp=1033,Hc=33776,Vc=33777,Gc=33778,Wc=33779,bd=35840,Ed=35841,Md=35842,wd=35843,cp=36196,Sd=37492,Td=37496,Ad=37808,Rd=37809,Cd=37810,Pd=37811,Ld=37812,Id=37813,Dd=37814,Nd=37815,Ud=37816,Od=37817,Fd=37818,Bd=37819,kd=37820,zd=37821,$c=36492,Hd=36494,Vd=36495,Vg=36283,Gd=36284,Wd=36285,$d=36286;var cl=2300,hl=2301,Xc=2302,Xd=2400,qd=2401,Yd=2402;var hp=3e3,Ls=3001,Gg=3200,Wg=3201,fu=0,$g=1,Wn="",Mt="srgb",Ni="srgb-linear",pu="display-p3",Gl="display-p3-linear",ul="linear",Et="srgb",dl="rec709",fl="p3";var or=7680;var jd=519,Xg=512,qg=513,Yg=514,up=515,jg=516,Zg=517,Jg=518,Kg=519,Rh=35044;var Zd="300 es",Ch=1035,Di=2e3,pl=2001,mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,Ir=Math.PI/180,Aa=180/Math.PI;function pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function mu(n,e){return(n%e+e)%e}function Qg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function e0(n,e,t){return n!==e?(t-n)/(e-n):0}function _a(n,e,t){return(1-t)*n+t*e}function t0(n,e,t,i){return _a(n,e,1-Math.exp(-t*i))}function n0(n,e=1){return e-Math.abs(mu(n,e*2)-e)}function i0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function s0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function r0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function a0(n,e){return n+Math.random()*(e-n)}function o0(n){return n*(.5-Math.random())}function l0(n){n!==void 0&&(Jd=n);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c0(n){return n*Ir}function h0(n){return n*Aa}function Ph(n){return(n&n-1)===0&&n!==0}function u0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ml(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sn={DEG2RAD:Ir,RAD2DEG:Aa,generateUUID:pi,clamp:kt,euclideanModulo:mu,mapLinear:Qg,inverseLerp:e0,lerp:_a,damp:t0,pingpong:n0,smoothstep:i0,smootherstep:s0,randInt:r0,randFloat:a0,randFloatSpread:o0,seededRandom:l0,degToRad:c0,radToDeg:h0,isPowerOfTwo:Ph,ceilPowerOfTwo:u0,floorPowerOfTwo:ml,setQuaternionFromProperEuler:d0,normalize:mt,denormalize:fi},ie=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=s[0],p=s[3],m=s[6],_=s[1],v=s[4],x=s[7],b=s[2],S=s[5],P=s[8];return r[0]=a*y+o*_+l*b,r[3]=a*p+o*v+l*S,r[6]=a*m+o*x+l*P,r[1]=c*y+h*_+d*b,r[4]=c*p+h*v+d*S,r[7]=c*m+h*x+d*P,r[2]=u*y+f*_+g*b,r[5]=u*p+f*v+g*S,r[8]=u*m+f*x+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new rt;function dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f0(){let n=gl("canvas");return n.style.display="block",n}var Kd={};function ba(n){n in Kd||(Kd[n]=!0,console.warn(n))}var Qd=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ef=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),To={[Ni]:{transfer:ul,primaries:dl,toReference:n=>n,fromReference:n=>n},[Mt]:{transfer:Et,primaries:dl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Gl]:{transfer:ul,primaries:fl,toReference:n=>n.applyMatrix3(ef),fromReference:n=>n.applyMatrix3(Qd)},[pu]:{transfer:Et,primaries:fl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ef),fromReference:n=>n.applyMatrix3(Qd).convertLinearToSRGB()}},p0=new Set([Ni,Gl]),gt={enabled:!0,_workingColorSpace:Ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!p0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=To[e].toReference,s=To[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return To[n].primaries},getTransfer:function(n){return n===Wn?ul:To[n].transfer}};function Dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,yl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{lr===void 0&&(lr=gl("canvas")),lr.width=e.width,lr.height=e.height;let i=lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Dr(t[i]/255)*255):t[i]=Dr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,xl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=pi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,$n=class n extends mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=si,s=si,r=Gn,a=Sa,o=ri,l=ns,c=n.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=pi(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ls?Mt:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Th:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Th:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Ls:hp}set encoding(e){ba("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ls?Mt:Wn}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=np;$n.DEFAULT_ANISOTROPY=1;var Kt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,b=(m+1)/2,S=(h+u)/4,P=(d+y)/4,O=(g+p)/4;return v>x&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=P/i):x>b?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=O/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=P/r,s=O/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lh=class extends mi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(ba("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ls?Mt:Wn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new $n(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vl=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ih=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let p=1-o,m=l*u+c*f+h*g+d*y,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let b=Math.sqrt(v),S=Math.atan2(b,m*_);p=Math.sin(p*S)/b,o=Math.sin(o*S)/b}let x=o*_;if(l=l*p+u*x,c=c*p+f*x,h=h*p+g*x,d=d*p+y*x,p===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new T,tf=new bn,hn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Ro.subVectors(this.max,ua),cr.subVectors(e.a,ua),hr.subVectors(e.b,ua),ur.subVectors(e.c,ua),Xi.subVectors(hr,cr),qi.subVectors(ur,hr),Es.subVectors(cr,ur);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-Es.z,Es.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,Es.z,0,-Es.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-Es.y,Es.x,0];return!Jc(t,cr,hr,ur,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,cr,hr,ur,Ro))?!1:(Co.crossVectors(Xi,qi),t=[Co.x,Co.y,Co.z],Jc(t,cr,hr,ur,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new T,new T,new T,new T,new T,new T,new T,new T],ei=new T,Ao=new hn,cr=new T,hr=new T,ur=new T,Xi=new T,qi=new T,Es=new T,ua=new T,Ro=new T,Co=new T,Ms=new T;function Jc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var y0=new hn,da=new T,Kc=new T,Oi=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Kc)),this.expandByPoint(da.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new T,Qc=new T,Po=new T,Yi=new T,eh=new T,Lo=new T,th=new T,rs=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qc.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Po),o=Yi.dot(this.direction),l=-Yi.dot(Po),c=Yi.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Qc).addScaledVector(Po,u),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){eh.subVectors(t,e),Lo.subVectors(i,e),th.crossVectors(eh,Lo);let a=this.direction.dot(th),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let l=o*this.direction.dot(Lo.crossVectors(Yi,Lo));if(l<0)return null;let c=o*this.direction.dot(eh.cross(Yi));if(c<0||l+c>a)return null;let h=-o*Yi.dot(th);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,p)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x0,e,v0)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ji.crossVectors(i,In),ji.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ji.crossVectors(i,In)),ji.normalize(),Io.crossVectors(In,ji),s[0]=ji.x,s[4]=Io.x,s[8]=In.x,s[1]=ji.y,s[5]=Io.y,s[9]=In.y,s[2]=ji.z,s[6]=Io.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],p=i[10],m=i[14],_=i[3],v=i[7],x=i[11],b=i[15],S=s[0],P=s[4],O=s[8],E=s[12],R=s[1],N=s[5],$=s[9],ee=s[13],U=s[2],G=s[6],q=s[10],ne=s[14],Q=s[3],K=s[7],se=s[11],oe=s[15];return r[0]=a*S+o*R+l*U+c*Q,r[4]=a*P+o*N+l*G+c*K,r[8]=a*O+o*$+l*q+c*se,r[12]=a*E+o*ee+l*ne+c*oe,r[1]=h*S+d*R+u*U+f*Q,r[5]=h*P+d*N+u*G+f*K,r[9]=h*O+d*$+u*q+f*se,r[13]=h*E+d*ee+u*ne+f*oe,r[2]=g*S+y*R+p*U+m*Q,r[6]=g*P+y*N+p*G+m*K,r[10]=g*O+y*$+p*q+m*se,r[14]=g*E+y*ee+p*ne+m*oe,r[3]=_*S+v*R+x*U+b*Q,r[7]=_*P+v*N+x*G+b*K,r[11]=_*O+v*$+x*q+b*se,r[15]=_*E+v*ee+x*ne+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+y*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+p*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+m*(-s*o*h-t*l*d+t*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],_=d*p*c-y*u*c+y*l*f-o*p*f-d*l*m+o*u*m,v=g*u*c-h*p*c-g*l*f+a*p*f+h*l*m-a*u*m,x=h*y*c-g*d*c+g*o*f-a*y*f-h*o*m+a*d*m,b=g*d*l-h*y*l-g*o*u+a*y*u+h*o*p-a*d*p,S=t*_+i*v+s*x+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=_*P,e[1]=(y*u*r-d*p*r-y*s*f+i*p*f+d*s*m-i*u*m)*P,e[2]=(o*p*r-y*l*r+y*s*c-i*p*c-o*s*m+i*l*m)*P,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*P,e[4]=v*P,e[5]=(h*p*r-g*u*r+g*s*f-t*p*f-h*s*m+t*u*m)*P,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*P,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*P,e[8]=x*P,e[9]=(g*d*r-h*y*r-g*i*f+t*y*f+h*i*m-t*d*m)*P,e[10]=(a*y*r-g*o*r+g*i*c-t*y*c-a*i*m+t*o*m)*P,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*P,e[12]=b*P,e[13]=(h*y*s-g*d*s+g*i*u-t*y*u-h*i*p+t*d*p)*P,e[14]=(g*o*s-a*y*s-g*i*l+t*y*l+a*i*p-t*o*p)*P,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*u+t*o*u)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,p=a*d,m=o*d,_=l*c,v=l*h,x=l*d,b=i.x,S=i.y,P=i.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+v)*P,s[9]=(p-_)*P,s[10]=(1-(u+y))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,h=1/a,d=1/o;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Di){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,g;if(o===Di)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pl)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Di){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),u=(t+e)*c,f=(i+s)*h,g,y;if(o===Di)g=(a+r)*d,y=-2*d;else if(o===pl)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},dr=new T,ti=new at,x0=new T(0,0,0),v0=new T(1,1,1),ji=new T,Io=new T,In=new T,nf=new at,sf=new bn,Br=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Br.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_0=0,rf=new T,fr=new bn,Ci=new at,Do=new T,fa=new T,b0=new T,E0=new bn,af=new T(1,0,0),of=new T(0,1,0),lf=new T(0,0,1),M0={type:"added"},w0={type:"removed"},Bt=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new Br,i=new bn,s=new T(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new rt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(fa,Do,this.up):Ci.lookAt(Do,fa,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(Ci),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(M0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,E0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new T(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new T,Pi=new T,nh=new T,Li=new T,pr=new T,mr=new T,cf=new T,ih=new T,sh=new T,rh=new T,No=!1,Qi=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Pi.subVectors(i,t),nh.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Pi),l=ni.dot(nh),c=Pi.dot(Pi),h=Pi.dot(nh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(e,t,i,s,r,a,o,l){return No===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),No=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Pi.subVectors(e,t),ni.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ni.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return No===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),No=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;pr.subVectors(s,i),mr.subVectors(r,i),ih.subVectors(e,i);let l=pr.dot(ih),c=mr.dot(ih);if(l<=0&&c<=0)return t.copy(i);sh.subVectors(e,s);let h=pr.dot(sh),d=mr.dot(sh);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(pr,a);rh.subVectors(e,r);let f=pr.dot(rh),g=mr.dot(rh);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(mr,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return cf.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(cf,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(i).addScaledVector(pr,a).addScaledVector(mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=mu(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ah(a,r,e+1/3),this.g=ah(a,r,e),this.b=ah(a,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=fp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=Yc(e.r),this.g=Yc(e.g),this.b=Yc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return gt.fromWorkingColorSpace(cn.copy(this),e),Math.round(kt(cn.r*255,0,255))*65536+Math.round(kt(cn.g*255,0,255))*256+Math.round(kt(cn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Mt){gt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Uo);let i=_a(Zi.h,Uo.h,t),s=_a(Zi.s,Uo.s,t),r=_a(Zi.l,Uo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Se;Se.NAMES=fp;var S0=0,ai=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Lr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Mh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eh&&(i.blendSrc=this.blendSrc),this.blendDst!==Mh&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ll&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qe=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new T,Oo=new ie,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rh&&(e.usage=this.usage),e}};var _l=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var bl=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}};var T0=0,Vn=new at,oh=new Bt,gr=new T,Dn=new hn,pa=new hn,Jt=new T,ft=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?bl:_l)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Dn.min,pa.min),Dn.expandByPoint(Jt),Jt.addVectors(Dn.max,pa.max),Dn.expandByPoint(Jt)):(Dn.expandByPoint(pa.min),Dn.expandByPoint(pa.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(gr.fromBufferAttribute(e,c),Jt.add(gr)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let R=0;R<o;R++)c[R]=new T,h[R]=new T;let d=new T,u=new T,f=new T,g=new ie,y=new ie,p=new ie,m=new T,_=new T;function v(R,N,$){d.fromArray(s,R*3),u.fromArray(s,N*3),f.fromArray(s,$*3),g.fromArray(a,R*2),y.fromArray(a,N*2),p.fromArray(a,$*2),u.sub(d),f.sub(d),y.sub(g),p.sub(g);let ee=1/(y.x*p.y-p.x*y.y);isFinite(ee)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-y.y).multiplyScalar(ee),_.copy(f).multiplyScalar(y.x).addScaledVector(u,-p.x).multiplyScalar(ee),c[R].add(m),c[N].add(m),c[$].add(m),h[R].add(_),h[N].add(_),h[$].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let R=0,N=x.length;R<N;++R){let $=x[R],ee=$.start,U=$.count;for(let G=ee,q=ee+U;G<q;G+=3)v(i[G+0],i[G+1],i[G+2])}let b=new T,S=new T,P=new T,O=new T;function E(R){P.fromArray(r,R*3),O.copy(P);let N=c[R];b.copy(N),b.sub(P.multiplyScalar(P.dot(N))).normalize(),S.crossVectors(O,N);let ee=S.dot(h[R])<0?-1:1;l[R*4]=b.x,l[R*4+1]=b.y,l[R*4+2]=b.z,l[R*4+3]=ee}for(let R=0,N=x.length;R<N;++R){let $=x[R],ee=$.start,U=$.count;for(let G=ee,q=ee+U;G<q;G+=3)E(i[G+0]),E(i[G+1]),E(i[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,h=new T,d=new T;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Ft(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hf=new at,ws=new rs,Fo=new Oi,uf=new T,yr=new T,xr=new T,vr=new T,lh=new T,Bo=new T,ko=new ie,zo=new ie,Ho=new ie,df=new T,ff=new T,pf=new T,Vo=new T,Go=new T,we=class extends Bt{constructor(e=new ft,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(lh.fromBufferAttribute(d,e),a?Bo.addScaledVector(lh,h):Bo.addScaledVector(lh.sub(t),h))}t.add(Bo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Fo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Fo,uf)===null||ws.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(hf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(hf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,b=v;x<b;x+=3){let S=o.getX(x),P=o.getX(x+1),O=o.getX(x+2);s=Wo(this,m,e,i,c,h,d,S,P,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);s=Wo(this,a,e,i,c,h,d,_,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=_,b=v;x<b;x+=3){let S=x,P=x+1,O=x+2;s=Wo(this,m,e,i,c,h,d,S,P,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=p,v=p+1,x=p+2;s=Wo(this,a,e,i,c,h,d,_,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function A0(n,e,t,i,s,r,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ss,o),l===null)return null;Go.copy(o),Go.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Go);return c<t.near||c>t.far?null:{distance:c,point:Go.clone(),object:n}}function Wo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,yr),n.getVertexPosition(l,xr),n.getVertexPosition(c,vr);let h=A0(n,e,t,i,yr,xr,vr,Vo);if(h){s&&(ko.fromBufferAttribute(s,o),zo.fromBufferAttribute(s,l),Ho.fromBufferAttribute(s,c),h.uv=Qi.getInterpolation(Vo,yr,xr,vr,ko,zo,Ho,new ie)),r&&(ko.fromBufferAttribute(r,o),zo.fromBufferAttribute(r,l),Ho.fromBufferAttribute(r,c),h.uv1=Qi.getInterpolation(Vo,yr,xr,vr,ko,zo,Ho,new ie),h.uv2=h.uv1),a&&(df.fromBufferAttribute(a,o),ff.fromBufferAttribute(a,l),pf.fromBufferAttribute(a,c),h.normal=Qi.getInterpolation(Vo,yr,xr,vr,df,ff,pf,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};Qi.getNormal(yr,xr,vr,d.normal),h.face=d}return h}var Pt=class n extends ft{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function g(y,p,m,_,v,x,b,S,P,O,E){let R=x/P,N=b/O,$=x/2,ee=b/2,U=S/2,G=P+1,q=O+1,ne=0,Q=0,K=new T;for(let se=0;se<q;se++){let oe=se*N-ee;for(let be=0;be<G;be++){let Z=be*R-$;K[y]=Z*_,K[p]=oe*v,K[m]=U,c.push(K.x,K.y,K.z),K[y]=0,K[p]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),d.push(be/P),d.push(1-se/O),ne+=1}}for(let se=0;se<O;se++)for(let oe=0;oe<P;oe++){let be=u+oe+G*se,Z=u+oe+G*(se+1),re=u+(oe+1)+G*(se+1),Me=u+(oe+1)+G*se;l.push(be,Z,Me),l.push(Z,re,Me),Q+=6}o.addGroup(f,Q,E),f+=Q,u+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function kr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=kr(n[t]);for(let s in i)e[s]=i[s]}return e}function R0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pp(n){return n.getRenderTarget()===null?n.outputColorSpace:gt.workingColorSpace}var C0={clone:kr,merge:vn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},El=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},en=class extends El{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,br=1,Dh=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(_r,br,e,t);s.layers=this.layers,this.add(s);let r=new en(_r,br,e,t);r.layers=this.layers,this.add(r);let a=new en(_r,br,e,t);a.layers=this.layers,this.add(a);let o=new en(_r,br,e,t);o.layers=this.layers,this.add(o);let l=new en(_r,br,e,t);l.layers=this.layers,this.add(l);let c=new en(_r,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ml=class extends $n{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ur,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nh=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(ba("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ls?Mt:Wn),this.texture=new Ml(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:es});r.uniforms.tEquirect.value=t;let a=new we(s,r),o=t.minFilter;return t.minFilter===Sa&&(t.minFilter=Gn),new Dh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ch=new T,I0=new T,D0=new rt,ii=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ch.subVectors(i,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||D0.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Oi,$o=new T,Ca=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],y=s[10],p=s[11],m=s[12],_=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,p-f,x-m).normalize(),i[1].setComponents(l+r,u+c,p+f,x+m).normalize(),i[2].setComponents(l+a,u+h,p+g,x+_).normalize(),i[3].setComponents(l-a,u-h,p-g,x-_).normalize(),i[4].setComponents(l-o,u-d,p-y,x-v).normalize(),t===Di)i[5].setComponents(l+o,u+d,p+y,x+v).normalize();else if(t===pl)i[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function N0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,u),c.onUploadCallback();let y;if(d instanceof Float32Array)y=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=n.SHORT;else if(d instanceof Uint32Array)y=n.UNSIGNED_INT;else if(d instanceof Int32Array)y=n.INT;else if(d instanceof Int8Array)y=n.BYTE;else if(d instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,c),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];t?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var Nn=class n extends ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*u-a;for(let v=0;v<c;v++){let x=v*d-r;g.push(x,-_,0),y.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,x=_+c*(m+1),b=_+1+c*(m+1),S=_+1+c*m;f.push(v,x,S),f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sy=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ry=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ay=`vec3 transformedNormal = objectNormal;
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
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,fy=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,by=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ey=`#ifdef USE_GRADIENTMAP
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
}`,My=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ay=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Ry=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dy=`PhysicalMaterial material;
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
#endif`,Ny=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Uy=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yy=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ev=`#define NORMAL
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
}`,tv=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,fv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ke={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:F0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:z0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:$0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:ey,color_pars_fragment:ty,color_pars_vertex:ny,color_vertex:iy,common:sy,cube_uv_reflection_fragment:ry,defaultnormal_vertex:ay,displacementmap_pars_vertex:oy,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:hy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ry,envmap_vertex:yy,fog_vertex:xy,fog_pars_vertex:vy,fog_fragment:_y,fog_pars_fragment:by,gradientmap_pars_fragment:Ey,lightmap_fragment:My,lightmap_pars_fragment:wy,lights_lambert_fragment:Sy,lights_lambert_pars_fragment:Ty,lights_pars_begin:Ay,lights_toon_fragment:Cy,lights_toon_pars_fragment:Py,lights_phong_fragment:Ly,lights_phong_pars_fragment:Iy,lights_physical_fragment:Dy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Uy,lights_fragment_maps:Oy,lights_fragment_end:Fy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:zy,logdepthbuf_vertex:Hy,map_fragment:Vy,map_pars_fragment:Gy,map_particle_fragment:Wy,map_particle_pars_fragment:$y,metalnessmap_fragment:Xy,metalnessmap_pars_fragment:qy,morphcolor_vertex:Yy,morphnormal_vertex:jy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:Qy,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:yx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:bx,skinning_vertex:Ex,skinnormal_vertex:Mx,specularmap_fragment:wx,specularmap_pars_fragment:Sx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Rx,transmission_pars_fragment:Cx,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Ix,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Ox,backgroundCube_frag:Fx,cube_vert:Bx,cube_frag:kx,depth_vert:zx,depth_frag:Hx,distanceRGBA_vert:Vx,distanceRGBA_frag:Gx,equirect_vert:Wx,equirect_frag:$x,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:jx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:Qx,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv},_e={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},di={basic:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:vn([_e.common,_e.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:vn([_e.lights,_e.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Xo={r:0,b:0,g:0};function pv(n,e,t,i,s,r,a){let o=new Se(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(p,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,l):v&&v.isColor&&(y(v,1),_=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Vl)?(h===void 0&&(h=new we(new Pt(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:kr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=gt.getTransfer(v.colorSpace)!==Et,(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new we(new Nn(2,2),new An({name:"BackgroundMaterial",uniforms:kr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=gt.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,m){p.getRGB(Xo,pp(n)),i.buffers.color.setClear(Xo.r,Xo.g,Xo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(o,l)},render:g}}function mv(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function d(U,G,q,ne,Q){let K=!1;if(a){let se=y(ne,q,G);c!==se&&(c=se,f(c.object)),K=m(U,ne,q,Q),K&&_(U,ne,q,Q)}else{let se=G.wireframe===!0;(c.geometry!==ne.id||c.program!==q.id||c.wireframe!==se)&&(c.geometry=ne.id,c.program=q.id,c.wireframe=se,K=!0)}Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,O(U,G,q,ne),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,G,q){let ne=q.wireframe===!0,Q=o[U.id];Q===void 0&&(Q={},o[U.id]=Q);let K=Q[G.id];K===void 0&&(K={},Q[G.id]=K);let se=K[ne];return se===void 0&&(se=p(u()),K[ne]=se),se}function p(U){let G=[],q=[],ne=[];for(let Q=0;Q<s;Q++)G[Q]=0,q[Q]=0,ne[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:ne,object:U,attributes:{},index:null}}function m(U,G,q,ne){let Q=c.attributes,K=G.attributes,se=0,oe=q.getAttributes();for(let be in oe)if(oe[be].location>=0){let re=Q[be],Me=K[be];if(Me===void 0&&(be==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),be==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor)),re===void 0||re.attribute!==Me||Me&&re.data!==Me.data)return!0;se++}return c.attributesNum!==se||c.index!==ne}function _(U,G,q,ne){let Q={},K=G.attributes,se=0,oe=q.getAttributes();for(let be in oe)if(oe[be].location>=0){let re=K[be];re===void 0&&(be==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),be==="instanceColor"&&U.instanceColor&&(re=U.instanceColor));let Me={};Me.attribute=re,re&&re.data&&(Me.data=re.data),Q[be]=Me,se++}c.attributes=Q,c.attributesNum=se,c.index=ne}function v(){let U=c.newAttributes;for(let G=0,q=U.length;G<q;G++)U[G]=0}function x(U){b(U,0)}function b(U,G){let q=c.newAttributes,ne=c.enabledAttributes,Q=c.attributeDivisors;q[U]=1,ne[U]===0&&(n.enableVertexAttribArray(U),ne[U]=1),Q[U]!==G&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Q[U]=G)}function S(){let U=c.newAttributes,G=c.enabledAttributes;for(let q=0,ne=G.length;q<ne;q++)G[q]!==U[q]&&(n.disableVertexAttribArray(q),G[q]=0)}function P(U,G,q,ne,Q,K,se){se===!0?n.vertexAttribIPointer(U,G,q,Q,K):n.vertexAttribPointer(U,G,q,ne,Q,K)}function O(U,G,q,ne){if(i.isWebGL2===!1&&(U.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Q=ne.attributes,K=q.getAttributes(),se=G.defaultAttributeValues;for(let oe in K){let be=K[oe];if(be.location>=0){let Z=Q[oe];if(Z===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let re=Z.normalized,Me=Z.itemSize,Pe=t.get(Z);if(Pe===void 0)continue;let Te=Pe.buffer,ke=Pe.type,He=Pe.bytesPerElement,w=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||Z.gpuType===ip);if(Z.isInterleavedBufferAttribute){let k=Z.data,C=k.stride,H=Z.offset;if(k.isInstancedInterleavedBuffer){for(let B=0;B<be.locationSize;B++)b(be.location+B,k.meshPerAttribute);U.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let B=0;B<be.locationSize;B++)x(be.location+B);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let B=0;B<be.locationSize;B++)P(be.location+B,Me/be.locationSize,ke,re,C*He,(H+Me/be.locationSize*B)*He,w)}else{if(Z.isInstancedBufferAttribute){for(let k=0;k<be.locationSize;k++)b(be.location+k,Z.meshPerAttribute);U.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let k=0;k<be.locationSize;k++)x(be.location+k);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let k=0;k<be.locationSize;k++)P(be.location+k,Me/be.locationSize,ke,re,Me*He,Me/be.locationSize*k*He,w)}}else if(se!==void 0){let re=se[oe];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(be.location,re);break;case 3:n.vertexAttrib3fv(be.location,re);break;case 4:n.vertexAttrib4fv(be.location,re);break;default:n.vertexAttrib1fv(be.location,re)}}}}S()}function E(){$();for(let U in o){let G=o[U];for(let q in G){let ne=G[q];for(let Q in ne)g(ne[Q].object),delete ne[Q];delete G[q]}delete o[U]}}function R(U){if(o[U.id]===void 0)return;let G=o[U.id];for(let q in G){let ne=G[q];for(let Q in ne)g(ne[Q].object),delete ne[Q];delete G[q]}delete o[U.id]}function N(U){for(let G in o){let q=o[G];if(q[U.id]===void 0)continue;let ne=q[U.id];for(let Q in ne)g(ne[Q].object),delete ne[Q];delete q[U.id]}}function $(){ee(),h=!0,c!==l&&(c=l,f(c.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:$,resetDefaultState:ee,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function gv(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),t.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function yv(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,x=a||e.has("OES_texture_float"),b=v&&x,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:b,maxSamples:S}}function xv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ii,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,v=_*4,x=m.clippingState||null;l.value=x,x=h(g,u,v,f);for(let b=0;b!==v;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=f;v!==y;++v,x+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function vv(n){let e=new WeakMap;function t(a,o){return o===wh?a.mapping=Ur:o===Sh&&(a.mapping=Or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===wh||o===Sh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nh(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var wl=class extends El{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rr=4,mf=[.125,.215,.35,.446,.526,.582],Rs=20,hh=new wl,gf=new Se,uh=null,dh=0,fh=0,Ts=(1+Math.sqrt(5))/2,Er=1/Ts,yf=[new T(1,1,1),new T(-1,1,1),new T(1,1,-1),new T(-1,1,-1),new T(0,Ts,Er),new T(0,Ts,-Er),new T(Er,0,Ts),new T(-Er,0,Ts),new T(Ts,Er,0),new T(-Ts,Er,0)],Sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,dh,fh),e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ur||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Ta,format:ri,colorSpace:Ni,depthBuffer:!1},s=xf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(r)),this._blurMaterial=bv(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,i,s){let o=new en(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(gf),h.toneMapping=ts,h.autoClear=!1;let f=new qe({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new we(new Pt,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(gf),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;qo(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ur||e.mapping===Or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yf[(s-1)%yf.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new we(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):Rs;p>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rs}`);let m=[],_=0;for(let P=0;P<Rs;++P){let O=P/y,E=Math.exp(-O*O/2);m.push(E),P===0?_+=E:P<p&&(_+=2*E)}for(let P=0;P<m.length;P++)m[P]=m[P]/_;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;let x=this._sizeLods[s],b=3*x*(s>v-Rr?s-v+Rr:0),S=4*(this._cubeSize-x);qo(t,b,S,3*x,2*x),l.setRenderTarget(t),l.render(d,hh)}};function _v(n){let e=[],t=[],i=[],s=n,r=n-Rr+1+mf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Rr?l=mf[a-n+Rr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,p=2,m=1,_=new Float32Array(y*g*f),v=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let S=0;S<f;S++){let P=S%3*2/3-1,O=S>2?0:-1,E=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];_.set(E,y*g*S),v.set(u,p*g*S);let R=[S,S,S,S,S,S];x.set(R,m*g*S)}let b=new ft;b.setAttribute("position",new Ft(_,y)),b.setAttribute("uv",new Ft(v,p)),b.setAttribute("faceIndex",new Ft(x,m)),e.push(b),s>Rr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xf(n,e,t){let i=new Ui(n,e,t);return i.texture.mapping=Vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bv(n,e,t){let i=new Float32Array(Rs),s=new T(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gu(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function vf(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function _f(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function Ev(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===wh||l===Sh,h=l===Ur||l===Or;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new Sl(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Sl(n));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let v=0,x=_.length;v<x;v+=3){let b=_[v+0],S=_[v+1],P=_[v+2];u.push(b,S,S,P,P,b)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let b=v+0,S=v+1,P=v+2;u.push(b,S,S,P,P,b)}}else return;let p=new(dp(u)?bl:_l)(u,1);p.version=y;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Sv(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,o,f*l),t.update(g,r,1)}function d(f,g,y){if(y===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,f*l,y),t.update(g,r,y)}function u(f,g,y){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,f,0,y);let m=0;for(let _=0;_<y;_++)m+=g[_];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Tv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Av(n,e){return n[0]-e[0]}function Rv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Cv(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Kt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let U=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let _=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],O=0;_===!0&&(O=1),v===!0&&(O=2),x===!0&&(O=3);let E=h.attributes.position.count*O,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let N=new Float32Array(E*R*4*g),$=new vl(N,E,R,g);$.type=Ki,$.needsUpdate=!0;let ee=O*4;for(let G=0;G<g;G++){let q=b[G],ne=S[G],Q=P[G],K=E*R*4*G;for(let se=0;se<q.count;se++){let oe=se*ee;_===!0&&(a.fromBufferAttribute(q,se),N[K+oe+0]=a.x,N[K+oe+1]=a.y,N[K+oe+2]=a.z,N[K+oe+3]=0),v===!0&&(a.fromBufferAttribute(ne,se),N[K+oe+4]=a.x,N[K+oe+5]=a.y,N[K+oe+6]=a.z,N[K+oe+7]=0),x===!0&&(a.fromBufferAttribute(Q,se),N[K+oe+8]=a.x,N[K+oe+9]=a.y,N[K+oe+10]=a.z,N[K+oe+11]=Q.itemSize===4?a.w:1)}}y={count:g,texture:$,size:new ie(E,R)},r.set(h,y),h.addEventListener("dispose",U)}let p=0;for(let _=0;_<u.length;_++)p+=u[_];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let f=u===void 0?0:u.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];i[h.id]=g}for(let v=0;v<f;v++){let x=g[v];x[0]=v,x[1]=u[v]}g.sort(Rv);for(let v=0;v<8;v++)v<f&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Av);let y=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let x=o[v],b=x[0],S=x[1];b!==Number.MAX_SAFE_INTEGER&&S?(y&&h.getAttribute("morphTarget"+v)!==y[b]&&h.setAttribute("morphTarget"+v,y[b]),p&&h.getAttribute("morphNormal"+v)!==p[b]&&h.setAttribute("morphNormal"+v,p[b]),s[v]=S,m+=S):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let _=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",_),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Pv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Tl=class extends $n{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ps,h!==Ps&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ps&&(i=Ji),i===void 0&&h===Fr&&(i=Cs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gp=new $n,yp=new Tl(1,1);yp.compareFunction=up;var xp=new vl,vp=new Ih,_p=new Ml,bf=[],Ef=[],Mf=new Float32Array(16),wf=new Float32Array(9),Sf=new Float32Array(4);function Vr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wl(n,e){let t=Ef[e];t===void 0&&(t=new Int32Array(e),Ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),Vt(t,i)}}function Ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),Vt(t,i)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),Vt(t,i)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?yp:gp;t.setTexture2D(e||r,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vp,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||_p,s)}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xp,s)}function Zv(n){switch(n){case 5126:return Lv;case 35664:return Iv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Ov;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Gv;case 36295:return Wv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return jv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function Kv(n,e){let t=Vr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qv(n,e){let t=Vr(e,this.size,3);n.uniform3fv(this.addr,t)}function e_(n,e){let t=Vr(e,this.size,4);n.uniform4fv(this.addr,t)}function t_(n,e){let t=Vr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n_(n,e){let t=Vr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i_(n,e){let t=Vr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s_(n,e){n.uniform1iv(this.addr,e)}function r_(n,e){n.uniform2iv(this.addr,e)}function a_(n,e){n.uniform3iv(this.addr,e)}function o_(n,e){n.uniform4iv(this.addr,e)}function l_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function h_(n,e){n.uniform3uiv(this.addr,e)}function u_(n,e){n.uniform4uiv(this.addr,e)}function d_(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||gp,r[a])}function f_(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function p_(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||_p,r[a])}function m_(n,e,t){let i=this.cache,s=e.length,r=Wl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xp,r[a])}function g_(n){switch(n){case 5126:return Jv;case 35664:return Kv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Tf(n,e){n.seq.push(e),n.map[e.id]=e}function y_(n,e,t){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(t,c===void 0?new Uh(o,n,e):new Oh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Fh(o),Tf(t,d)),t=d}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);y_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Af(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x_=37297,v_=0;function __(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function b_(n){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(n),i;switch(e===t?i="":e===fl&&t===dl?i="LinearDisplayP3ToLinearSRGB":e===dl&&t===fl&&(i="LinearSRGBToLinearDisplayP3"),n){case Ni:case Gl:return[i,"LinearTransferOETF"];case Mt:case pu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+__(n.getShaderSource(e),a)}else return s}function E_(n,e){let t=b_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function M_(n,e){let t;switch(e){case Cg:t="Linear";break;case Pg:t="Reinhard";break;case Lg:t="OptimizedCineon";break;case Hl:t="ACESFilmic";break;case Dg:t="AgX";break;case Ig:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function w_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cr).join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cr).join(`
`)}function T_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cr(n){return n!==""}function Cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(R_,P_)}var C_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function P_(n,e){let t=Ke[e];if(t===void 0){let i=C_.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(n){return n.replace(L_,I_)}function I_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ig?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ur:case Or:e="ENVMAP_TYPE_CUBE";break;case Vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Or&&(e="ENVMAP_MODE_REFRACTION"),e}function O_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ag:e="ENVMAP_BLENDING_MIX";break;case Rg:e="ENVMAP_BLENDING_ADD";break}return e}function F_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function B_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=D_(t),c=N_(t),h=U_(t),d=O_(t),u=F_(t),f=t.isWebGL2?"":w_(t),g=S_(t),y=T_(r),p=s.createProgram(),m,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cr).join(`
`),m.length>0&&(m+=`
`),_=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Cr).join(`
`),_.length>0&&(_+=`
`)):(m=[If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),_=[f,If(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ts?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Bh(a),a=Cf(a,t),a=Pf(a,t),o=Bh(o),o=Cf(o,t),o=Pf(o,t),a=Lf(a),o=Lf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=v+m+a,b=v+_+o,S=Af(s,s.VERTEX_SHADER,x),P=Af(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,P),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function O($){if(n.debug.checkShaderErrors){let ee=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(S).trim(),G=s.getShaderInfoLog(P).trim(),q=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,P);else{let Q=Rf(s,S,"vertex"),K=Rf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+Q+`
`+K)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(U===""||G==="")&&(ne=!1);ne&&($.diagnostics={runnable:q,programLog:ee,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:_}})}s.deleteShader(S),s.deleteShader(P),E=new Nr(s,p),R=A_(s,p)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,x_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=P,this}var k_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zh(e),t.set(e,i)),i}},zh=class{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}};function z_(n,e,t,i,s,r,a){let o=new Ra,l=new kh,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return E===0?"uv":`uv${E}`}function p(E,R,N,$,ee){let U=$.fog,G=ee.geometry,q=E.isMeshStandardMaterial?$.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),Q=ne&&ne.mapping===Vl?ne.image.height:null,K=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=se!==void 0?se.length:0,be=0;G.morphAttributes.position!==void 0&&(be=1),G.morphAttributes.normal!==void 0&&(be=2),G.morphAttributes.color!==void 0&&(be=3);let Z,re,Me,Pe;if(K){let gn=di[K];Z=gn.vertexShader,re=gn.fragmentShader}else Z=E.vertexShader,re=E.fragmentShader,l.update(E),Me=l.getVertexShaderID(E),Pe=l.getFragmentShaderID(E);let Te=n.getRenderTarget(),ke=ee.isInstancedMesh===!0,He=ee.isBatchedMesh===!0,w=!!E.map,k=!!E.matcap,C=!!ne,H=!!E.aoMap,B=!!E.lightMap,X=!!E.bumpMap,z=!!E.normalMap,me=!!E.displacementMap,de=!!E.emissiveMap,A=!!E.metalnessMap,M=!!E.roughnessMap,V=E.anisotropy>0,ue=E.clearcoat>0,le=E.iridescence>0,ae=E.sheen>0,Ue=E.transmission>0,Ee=V&&!!E.anisotropyMap,Ae=ue&&!!E.clearcoatMap,Ve=ue&&!!E.clearcoatNormalMap,je=ue&&!!E.clearcoatRoughnessMap,ce=le&&!!E.iridescenceMap,nt=le&&!!E.iridescenceThicknessMap,D=ae&&!!E.sheenColorMap,he=ae&&!!E.sheenRoughnessMap,ve=!!E.specularMap,pe=!!E.specularColorMap,Oe=!!E.specularIntensityMap,it=Ue&&!!E.transmissionMap,ot=Ue&&!!E.thicknessMap,Qe=!!E.gradientMap,xe=!!E.alphaMap,F=E.alphaTest>0,ge=!!E.alphaHash,ye=!!E.extensions,Ge=!!G.attributes.uv1,Fe=!!G.attributes.uv2,ut=!!G.attributes.uv3,dt=ts;return E.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(dt=n.toneMapping),{isWebGL2:h,shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:Z,fragmentShader:re,defines:E.defines,customVertexShaderID:Me,customFragmentShaderID:Pe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:He,instancing:ke,instancingColor:ke&&ee.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ni,map:w,matcap:k,envMap:C,envMapMode:C&&ne.mapping,envMapCubeUVHeight:Q,aoMap:H,lightMap:B,bumpMap:X,normalMap:z,displacementMap:u&&me,emissiveMap:de,normalMapObjectSpace:z&&E.normalMapType===$g,normalMapTangentSpace:z&&E.normalMapType===fu,metalnessMap:A,roughnessMap:M,anisotropy:V,anisotropyMap:Ee,clearcoat:ue,clearcoatMap:Ae,clearcoatNormalMap:Ve,clearcoatRoughnessMap:je,iridescence:le,iridescenceMap:ce,iridescenceThicknessMap:nt,sheen:ae,sheenColorMap:D,sheenRoughnessMap:he,specularMap:ve,specularColorMap:pe,specularIntensityMap:Oe,transmission:Ue,transmissionMap:it,thicknessMap:ot,gradientMap:Qe,opaque:E.transparent===!1&&E.blending===Lr,alphaMap:xe,alphaTest:F,alphaHash:ge,combine:E.combine,mapUv:w&&y(E.map.channel),aoMapUv:H&&y(E.aoMap.channel),lightMapUv:B&&y(E.lightMap.channel),bumpMapUv:X&&y(E.bumpMap.channel),normalMapUv:z&&y(E.normalMap.channel),displacementMapUv:me&&y(E.displacementMap.channel),emissiveMapUv:de&&y(E.emissiveMap.channel),metalnessMapUv:A&&y(E.metalnessMap.channel),roughnessMapUv:M&&y(E.roughnessMap.channel),anisotropyMapUv:Ee&&y(E.anisotropyMap.channel),clearcoatMapUv:Ae&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:D&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:he&&y(E.sheenRoughnessMap.channel),specularMapUv:ve&&y(E.specularMap.channel),specularColorMapUv:pe&&y(E.specularColorMap.channel),specularIntensityMapUv:Oe&&y(E.specularIntensityMap.channel),transmissionMapUv:it&&y(E.transmissionMap.channel),thicknessMapUv:ot&&y(E.thicknessMap.channel),alphaMapUv:xe&&y(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(z||V),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:Fe,vertexUv3s:ut,pointsUvs:ee.isPoints===!0&&!!G.attributes.uv&&(w||xe),fog:!!U,useFog:E.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ee.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:be,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:w&&E.map.isVideoTexture===!0&&gt.getTransfer(E.map.colorSpace)===Et,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===zt,flipSided:E.side===tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:ye&&E.extensions.derivatives===!0,extensionFragDepth:ye&&E.extensions.fragDepth===!0,extensionDrawBuffers:ye&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)R.push(N),R.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(_(R,E),v(R,E),R.push(n.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function _(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapCubeUVHeight),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.morphAttributeCount),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function v(E,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),E.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function x(E){let R=g[E.type],N;if(R){let $=di[R];N=C0.clone($.uniforms)}else N=E.uniforms;return N}function b(E,R){let N;for(let $=0,ee=c.length;$<ee;$++){let U=c[$];if(U.cacheKey===R){N=U,++N.usedTimes;break}}return N===void 0&&(N=new B_(n,R,E,r),c.push(N)),N}function S(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),E.destroy()}}function P(E){l.remove(E)}function O(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:O}}function H_(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,f,g,y,p){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:p},n[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=y,m.group=p),e++,m}function o(d,u,f,g,y,p){let m=a(d,u,f,g,y,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(d,u,f,g,y,p){let m=a(d,u,f,g,y,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||V_),i.length>1&&i.sort(u||Df),s.length>1&&s.sort(u||Df)}function h(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function G_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Nf,n.set(i,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Se};break;case"SpotLight":t={position:new T,direction:new T,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function $_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X_=0;function q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n,e){let t=new W_,i=$_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new T);let r=new T,a=new at,o=new at;function l(h,d){let u=0,f=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let y=0,p=0,m=0,_=0,v=0,x=0,b=0,S=0,P=0,O=0,E=0;h.sort(q_);let R=d===!0?Math.PI:1;for(let $=0,ee=h.length;$<ee;$++){let U=h[$],G=U.color,q=U.intensity,ne=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=G.r*q*R,f+=G.g*q*R,g+=G.b*q*R;else if(U.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(U.sh.coefficients[K],q);E++}else if(U.isDirectionalLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity*R),U.castShadow){let se=U.shadow,oe=i.get(U);oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,s.directionalShadow[y]=oe,s.directionalShadowMap[y]=Q,s.directionalShadowMatrix[y]=U.shadow.matrix,x++}s.directional[y]=K,y++}else if(U.isSpotLight){let K=t.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(G).multiplyScalar(q*R),K.distance=ne,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,s.spot[m]=K;let se=U.shadow;if(U.map&&(s.spotLightMap[P]=U.map,P++,se.updateMatrices(U),U.castShadow&&O++),s.spotLightMatrix[m]=se.matrix,U.castShadow){let oe=i.get(U);oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,s.spotShadow[m]=oe,s.spotShadowMap[m]=Q,S++}m++}else if(U.isRectAreaLight){let K=t.get(U);K.color.copy(G).multiplyScalar(q),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),s.rectArea[_]=K,_++}else if(U.isPointLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity*R),K.distance=U.distance,K.decay=U.decay,U.castShadow){let se=U.shadow,oe=i.get(U);oe.shadowBias=se.bias,oe.shadowNormalBias=se.normalBias,oe.shadowRadius=se.radius,oe.shadowMapSize=se.mapSize,oe.shadowCameraNear=se.camera.near,oe.shadowCameraFar=se.camera.far,s.pointShadow[p]=oe,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=U.shadow.matrix,b++}s.point[p]=K,p++}else if(U.isHemisphereLight){let K=t.get(U);K.skyColor.copy(U.color).multiplyScalar(q*R),K.groundColor.copy(U.groundColor).multiplyScalar(q*R),s.hemi[v]=K,v++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==y||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==_||N.hemiLength!==v||N.numDirectionalShadows!==x||N.numPointShadows!==b||N.numSpotShadows!==S||N.numSpotMaps!==P||N.numLightProbes!==E)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+P-O,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=E,N.directionalLength=y,N.pointLength=p,N.spotLength=m,N.rectAreaLength=_,N.hemiLength=v,N.numDirectionalShadows=x,N.numPointShadows=b,N.numSpotShadows=S,N.numSpotMaps=P,N.numLightProbes=E,s.version=X_++)}function c(h,d){let u=0,f=0,g=0,y=0,p=0,m=d.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let x=h[_];if(x.isDirectionalLight){let b=s.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=s.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let b=s.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),a.copy(x.matrixWorld),a.premultiply(m),o.extractRotation(a),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let b=s.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let b=s.hemi[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Uf(n,e){let t=new Y_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j_(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Uf(n,e),t.set(r,[l])):a>=o.length?(l=new Uf(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Hh=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vh=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(n,e,t){let i=new Ca,s=new ie,r=new ie,a=new Kt,o=new Hh({depthPacking:Wg}),l=new Vh,c={},h=t.maxTextureSize,d={[ss]:tn,[tn]:ss,[zt]:zt},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new we(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tp;let m=this.type;this.render=function(S,P,O){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let E=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),$=n.state;$.setBlending(es),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let ee=m!==Ii&&this.type===Ii,U=m===Ii&&this.type!==Ii;for(let G=0,q=S.length;G<q;G++){let ne=S[G],Q=ne.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let K=Q.getFrameExtents();if(s.multiply(K),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,Q.mapSize.y=r.y)),Q.map===null||ee===!0||U===!0){let oe=this.type!==Ii?{minFilter:_n,magFilter:_n}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ui(s.x,s.y,oe),Q.map.texture.name=ne.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let se=Q.getViewportCount();for(let oe=0;oe<se;oe++){let be=Q.getViewport(oe);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),$.viewport(a),Q.updateMatrices(ne,oe),i=Q.getFrustum(),x(P,O,Q.camera,ne,this.type)}Q.isPointLightShadow!==!0&&this.type===Ii&&_(Q,O),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(E,R,N)};function _(S,P){let O=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ui(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(P,null,O,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(P,null,O,f,y,null)}function v(S,P,O,E){let R=null,N=O.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=O.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=R.uuid,ee=P.uuid,U=c[$];U===void 0&&(U={},c[$]=U);let G=U[ee];G===void 0&&(G=R.clone(),U[ee]=G,P.addEventListener("dispose",b)),R=G}if(R.visible=P.visible,R.wireframe=P.wireframe,E===Ii?R.side=P.shadowSide!==null?P.shadowSide:P.side:R.side=P.shadowSide!==null?P.shadowSide:d[P.side],R.alphaMap=P.alphaMap,R.alphaTest=P.alphaTest,R.map=P.map,R.clipShadows=P.clipShadows,R.clippingPlanes=P.clippingPlanes,R.clipIntersection=P.clipIntersection,R.displacementMap=P.displacementMap,R.displacementScale=P.displacementScale,R.displacementBias=P.displacementBias,R.wireframeLinewidth=P.wireframeLinewidth,R.linewidth=P.linewidth,O.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let $=n.properties.get(R);$.light=O}return R}function x(S,P,O,E,R){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ii)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld);let ee=e.update(S),U=S.material;if(Array.isArray(U)){let G=ee.groups;for(let q=0,ne=G.length;q<ne;q++){let Q=G[q],K=U[Q.materialIndex];if(K&&K.visible){let se=v(S,K,E,R);S.onBeforeShadow(n,S,P,O,ee,se,Q),n.renderBufferDirect(O,null,ee,se,S,Q),S.onAfterShadow(n,S,P,O,ee,se,Q)}}}else if(U.visible){let G=v(S,U,E,R);S.onBeforeShadow(n,S,P,O,ee,G,null),n.renderBufferDirect(O,null,ee,G,S,null),S.onAfterShadow(n,S,P,O,ee,G,null)}}let $=S.children;for(let ee=0,U=$.length;ee<U;ee++)x($[ee],P,O,E,R)}function b(S){S.target.removeEventListener("dispose",b);for(let O in c){let E=c[O],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Q_(n,e,t){let i=t.isWebGL2;function s(){let F=!1,ge=new Kt,ye=null,Ge=new Kt(0,0,0,0);return{setMask:function(Fe){ye!==Fe&&!F&&(n.colorMask(Fe,Fe,Fe,Fe),ye=Fe)},setLocked:function(Fe){F=Fe},setClear:function(Fe,ut,dt,jt,gn){gn===!0&&(Fe*=jt,ut*=jt,dt*=jt),ge.set(Fe,ut,dt,jt),Ge.equals(ge)===!1&&(n.clearColor(Fe,ut,dt,jt),Ge.copy(ge))},reset:function(){F=!1,ye=null,Ge.set(-1,0,0,0)}}}function r(){let F=!1,ge=null,ye=null,Ge=null;return{setTest:function(Fe){Fe?He(n.DEPTH_TEST):w(n.DEPTH_TEST)},setMask:function(Fe){ge!==Fe&&!F&&(n.depthMask(Fe),ge=Fe)},setFunc:function(Fe){if(ye!==Fe){switch(Fe){case _g:n.depthFunc(n.NEVER);break;case bg:n.depthFunc(n.ALWAYS);break;case Eg:n.depthFunc(n.LESS);break;case ll:n.depthFunc(n.LEQUAL);break;case Mg:n.depthFunc(n.EQUAL);break;case wg:n.depthFunc(n.GEQUAL);break;case Sg:n.depthFunc(n.GREATER);break;case Tg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Fe}},setLocked:function(Fe){F=Fe},setClear:function(Fe){Ge!==Fe&&(n.clearDepth(Fe),Ge=Fe)},reset:function(){F=!1,ge=null,ye=null,Ge=null}}}function a(){let F=!1,ge=null,ye=null,Ge=null,Fe=null,ut=null,dt=null,jt=null,gn=null;return{setTest:function(xt){F||(xt?He(n.STENCIL_TEST):w(n.STENCIL_TEST))},setMask:function(xt){ge!==xt&&!F&&(n.stencilMask(xt),ge=xt)},setFunc:function(xt,yn,ui){(ye!==xt||Ge!==yn||Fe!==ui)&&(n.stencilFunc(xt,yn,ui),ye=xt,Ge=yn,Fe=ui)},setOp:function(xt,yn,ui){(ut!==xt||dt!==yn||jt!==ui)&&(n.stencilOp(xt,yn,ui),ut=xt,dt=yn,jt=ui)},setLocked:function(xt){F=xt},setClear:function(xt){gn!==xt&&(n.clearStencil(xt),gn=xt)},reset:function(){F=!1,ge=null,ye=null,Ge=null,Fe=null,ut=null,dt=null,jt=null,gn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,y=[],p=null,m=!1,_=null,v=null,x=null,b=null,S=null,P=null,O=null,E=new Se(0,0,0),R=0,N=!1,$=null,ee=null,U=null,G=null,q=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,K=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(se)[1]),Q=K>=1):se.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Q=K>=2);let oe=null,be={},Z=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),Me=new Kt().fromArray(Z),Pe=new Kt().fromArray(re);function Te(F,ge,ye,Ge){let Fe=new Uint8Array(4),ut=n.createTexture();n.bindTexture(F,ut),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<ye;dt++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(ge,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(ge+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return ut}let ke={};ke[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(n.DEPTH_TEST),l.setFunc(ll),de(!1),A(md),He(n.CULL_FACE),z(es);function He(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function w(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function k(F,ge){return f[F]!==ge?(n.bindFramebuffer(F,ge),f[F]=ge,i&&(F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge)),!0):!1}function C(F,ge){let ye=y,Ge=!1;if(F)if(ye=g.get(ge),ye===void 0&&(ye=[],g.set(ge,ye)),F.isWebGLMultipleRenderTargets){let Fe=F.texture;if(ye.length!==Fe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,dt=Fe.length;ut<dt;ut++)ye[ut]=n.COLOR_ATTACHMENT0+ut;ye.length=Fe.length,Ge=!0}}else ye[0]!==n.COLOR_ATTACHMENT0&&(ye[0]=n.COLOR_ATTACHMENT0,Ge=!0);else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ge=!0);Ge&&(t.isWebGL2?n.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function H(F){return p!==F?(n.useProgram(F),p=F,!0):!1}let B={[As]:n.FUNC_ADD,[rg]:n.FUNC_SUBTRACT,[ag]:n.FUNC_REVERSE_SUBTRACT};if(i)B[xd]=n.MIN,B[vd]=n.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(B[xd]=F.MIN_EXT,B[vd]=F.MAX_EXT)}let X={[og]:n.ZERO,[lg]:n.ONE,[cg]:n.SRC_COLOR,[Eh]:n.SRC_ALPHA,[mg]:n.SRC_ALPHA_SATURATE,[fg]:n.DST_COLOR,[ug]:n.DST_ALPHA,[hg]:n.ONE_MINUS_SRC_COLOR,[Mh]:n.ONE_MINUS_SRC_ALPHA,[pg]:n.ONE_MINUS_DST_COLOR,[dg]:n.ONE_MINUS_DST_ALPHA,[gg]:n.CONSTANT_COLOR,[yg]:n.ONE_MINUS_CONSTANT_COLOR,[xg]:n.CONSTANT_ALPHA,[vg]:n.ONE_MINUS_CONSTANT_ALPHA};function z(F,ge,ye,Ge,Fe,ut,dt,jt,gn,xt){if(F===es){m===!0&&(w(n.BLEND),m=!1);return}if(m===!1&&(He(n.BLEND),m=!0),F!==sg){if(F!==_||xt!==N){if((v!==As||S!==As)&&(n.blendEquation(n.FUNC_ADD),v=As,S=As),xt)switch(F){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nt:n.blendFunc(n.ONE,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,b=null,P=null,O=null,E.set(0,0,0),R=0,_=F,N=xt}return}Fe=Fe||ge,ut=ut||ye,dt=dt||Ge,(ge!==v||Fe!==S)&&(n.blendEquationSeparate(B[ge],B[Fe]),v=ge,S=Fe),(ye!==x||Ge!==b||ut!==P||dt!==O)&&(n.blendFuncSeparate(X[ye],X[Ge],X[ut],X[dt]),x=ye,b=Ge,P=ut,O=dt),(jt.equals(E)===!1||gn!==R)&&(n.blendColor(jt.r,jt.g,jt.b,gn),E.copy(jt),R=gn),_=F,N=!1}function me(F,ge){F.side===zt?w(n.CULL_FACE):He(n.CULL_FACE);let ye=F.side===tn;ge&&(ye=!ye),de(ye),F.blending===Lr&&F.transparent===!1?z(es):z(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),o.setMask(F.colorWrite);let Ge=F.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),V(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):w(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(F){$!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),$=F)}function A(F){F!==tg?(He(n.CULL_FACE),F!==ee&&(F===md?n.cullFace(n.BACK):F===ng?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):w(n.CULL_FACE),ee=F}function M(F){F!==U&&(Q&&n.lineWidth(F),U=F)}function V(F,ge,ye){F?(He(n.POLYGON_OFFSET_FILL),(G!==ge||q!==ye)&&(n.polygonOffset(ge,ye),G=ge,q=ye)):w(n.POLYGON_OFFSET_FILL)}function ue(F){F?He(n.SCISSOR_TEST):w(n.SCISSOR_TEST)}function le(F){F===void 0&&(F=n.TEXTURE0+ne-1),oe!==F&&(n.activeTexture(F),oe=F)}function ae(F,ge,ye){ye===void 0&&(oe===null?ye=n.TEXTURE0+ne-1:ye=oe);let Ge=be[ye];Ge===void 0&&(Ge={type:void 0,texture:void 0},be[ye]=Ge),(Ge.type!==F||Ge.texture!==ge)&&(oe!==ye&&(n.activeTexture(ye),oe=ye),n.bindTexture(F,ge||ke[F]),Ge.type=F,Ge.texture=ge)}function Ue(){let F=be[oe];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function je(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function D(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(F){Me.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Me.copy(F))}function it(F){Pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Pe.copy(F))}function ot(F,ge){let ye=d.get(ge);ye===void 0&&(ye=new WeakMap,d.set(ge,ye));let Ge=ye.get(F);Ge===void 0&&(Ge=n.getUniformBlockIndex(ge,F.name),ye.set(F,Ge))}function Qe(F,ge){let Ge=d.get(ge).get(F);h.get(ge)!==Ge&&(n.uniformBlockBinding(ge,Ge,F.__bindingPointIndex),h.set(ge,Ge))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,be={},f={},g=new WeakMap,y=[],p=null,m=!1,_=null,v=null,x=null,b=null,S=null,P=null,O=null,E=new Se(0,0,0),R=0,N=!1,$=null,ee=null,U=null,G=null,q=null,Me.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:He,disable:w,bindFramebuffer:k,drawBuffers:C,useProgram:H,setBlending:z,setMaterial:me,setFlipSided:de,setCullFace:A,setLineWidth:M,setPolygonOffset:V,setScissorTest:ue,activeTexture:le,bindTexture:ae,unbindTexture:Ue,compressedTexImage2D:Ee,compressedTexImage3D:Ae,texImage2D:ve,texImage3D:pe,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:D,texStorage3D:he,texSubImage2D:Ve,texSubImage3D:je,compressedTexSubImage2D:ce,compressedTexSubImage3D:nt,scissor:Oe,viewport:it,reset:xe}}function eb(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):gl("canvas")}function y(A,M,V,ue){let le=1;if((A.width>ue||A.height>ue)&&(le=ue/Math.max(A.width,A.height)),le<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ae=M?ml:Math.floor,Ue=ae(le*A.width),Ee=ae(le*A.height);d===void 0&&(d=g(Ue,Ee));let Ae=V?g(Ue,Ee):d;return Ae.width=Ue,Ae.height=Ee,Ae.getContext("2d").drawImage(A,0,0,Ue,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ue+"x"+Ee+")."),Ae}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return Ph(A.width)&&Ph(A.height)}function m(A){return o?!1:A.wrapS!==si||A.wrapT!==si||A.minFilter!==_n&&A.minFilter!==Gn}function _(A,M){return A.generateMipmaps&&M&&A.minFilter!==_n&&A.minFilter!==Gn}function v(A){n.generateMipmap(A)}function x(A,M,V,ue,le=!1){if(o===!1)return M;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae=M;if(M===n.RED&&(V===n.FLOAT&&(ae=n.R32F),V===n.HALF_FLOAT&&(ae=n.R16F),V===n.UNSIGNED_BYTE&&(ae=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ae=n.R8UI),V===n.UNSIGNED_SHORT&&(ae=n.R16UI),V===n.UNSIGNED_INT&&(ae=n.R32UI),V===n.BYTE&&(ae=n.R8I),V===n.SHORT&&(ae=n.R16I),V===n.INT&&(ae=n.R32I)),M===n.RG&&(V===n.FLOAT&&(ae=n.RG32F),V===n.HALF_FLOAT&&(ae=n.RG16F),V===n.UNSIGNED_BYTE&&(ae=n.RG8)),M===n.RGBA){let Ue=le?ul:gt.getTransfer(ue);V===n.FLOAT&&(ae=n.RGBA32F),V===n.HALF_FLOAT&&(ae=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ae=Ue===Et?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(A,M,V){return _(A,V)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function S(A){return A===_n||A===_d||A===zc?n.NEAREST:n.LINEAR}function P(A){let M=A.target;M.removeEventListener("dispose",P),E(M),M.isVideoTexture&&h.delete(M)}function O(A){let M=A.target;M.removeEventListener("dispose",O),N(M)}function E(A){let M=i.get(A);if(M.__webglInit===void 0)return;let V=A.source,ue=u.get(V);if(ue){let le=ue[M.__cacheKey];le.usedTimes--,le.usedTimes===0&&R(A),Object.keys(ue).length===0&&u.delete(V)}i.remove(A)}function R(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let V=A.source,ue=u.get(V);delete ue[M.__cacheKey],a.memory.textures--}function N(A){let M=A.texture,V=i.get(A),ue=i.get(M);if(ue.__webglTexture!==void 0&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(V.__webglFramebuffer[le]))for(let ae=0;ae<V.__webglFramebuffer[le].length;ae++)n.deleteFramebuffer(V.__webglFramebuffer[le][ae]);else n.deleteFramebuffer(V.__webglFramebuffer[le]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[le])}else{if(Array.isArray(V.__webglFramebuffer))for(let le=0;le<V.__webglFramebuffer.length;le++)n.deleteFramebuffer(V.__webglFramebuffer[le]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let le=0;le<V.__webglColorRenderbuffer.length;le++)V.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[le]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let le=0,ae=M.length;le<ae;le++){let Ue=i.get(M[le]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),a.memory.textures--),i.remove(M[le])}i.remove(M),i.remove(A)}let $=0;function ee(){$=0}function U(){let A=$;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function G(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function q(A,M){let V=i.get(A);if(A.isVideoTexture&&me(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let ue=A.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(V,A,M);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function ne(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Me(V,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function Q(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Me(V,A,M);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function K(A,M){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Pe(V,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let se={[Th]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Ah]:n.MIRRORED_REPEAT},oe={[_n]:n.NEAREST,[_d]:n.NEAREST_MIPMAP_NEAREST,[zc]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Ng]:n.LINEAR_MIPMAP_NEAREST,[Sa]:n.LINEAR_MIPMAP_LINEAR},be={[Xg]:n.NEVER,[Kg]:n.ALWAYS,[qg]:n.LESS,[up]:n.LEQUAL,[Yg]:n.EQUAL,[Jg]:n.GEQUAL,[jg]:n.GREATER,[Zg]:n.NOTEQUAL};function Z(A,M,V){if(V?(n.texParameteri(A,n.TEXTURE_WRAP_S,se[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,se[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,se[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[M.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==si||M.wrapT!==si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,S(M.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,S(M.minFilter)),M.minFilter!==_n&&M.minFilter!==Gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ue=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===_n||M.minFilter!==zc&&M.minFilter!==Sa||M.type===Ki&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===Ta&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(A,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function re(A,M){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",P));let ue=M.source,le=u.get(ue);le===void 0&&(le={},u.set(ue,le));let ae=G(M);if(ae!==A.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),le[ae].usedTimes++;let Ue=le[A.__cacheKey];Ue!==void 0&&(le[A.__cacheKey].usedTimes--,Ue.usedTimes===0&&R(M)),A.__cacheKey=ae,A.__webglTexture=le[ae].texture}return V}function Me(A,M,V){let ue=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=n.TEXTURE_3D);let le=re(A,M),ae=M.source;t.bindTexture(ue,A.__webglTexture,n.TEXTURE0+V);let Ue=i.get(ae);if(ae.version!==Ue.__version||le===!0){t.activeTexture(n.TEXTURE0+V);let Ee=gt.getPrimaries(gt.workingColorSpace),Ae=M.colorSpace===Wn?null:gt.getPrimaries(M.colorSpace),Ve=M.colorSpace===Wn||Ee===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let je=m(M)&&p(M.image)===!1,ce=y(M.image,je,!1,s.maxTextureSize);ce=de(M,ce);let nt=p(ce)||o,D=r.convert(M.format,M.colorSpace),he=r.convert(M.type),ve=x(M.internalFormat,D,he,M.colorSpace,M.isVideoTexture);Z(ue,M,nt);let pe,Oe=M.mipmaps,it=o&&M.isVideoTexture!==!0&&ve!==cp,ot=Ue.__version===void 0||le===!0,Qe=b(M,ce,nt);if(M.isDepthTexture)ve=n.DEPTH_COMPONENT,o?M.type===Ki?ve=n.DEPTH_COMPONENT32F:M.type===Ji?ve=n.DEPTH_COMPONENT24:M.type===Cs?ve=n.DEPTH24_STENCIL8:ve=n.DEPTH_COMPONENT16:M.type===Ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ps&&ve===n.DEPTH_COMPONENT&&M.type!==du&&M.type!==Ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ji,he=r.convert(M.type)),M.format===Fr&&ve===n.DEPTH_COMPONENT&&(ve=n.DEPTH_STENCIL,M.type!==Cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Cs,he=r.convert(M.type))),ot&&(it?t.texStorage2D(n.TEXTURE_2D,1,ve,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,ve,ce.width,ce.height,0,D,he,null));else if(M.isDataTexture)if(Oe.length>0&&nt){it&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,Oe[0].width,Oe[0].height);for(let xe=0,F=Oe.length;xe<F;xe++)pe=Oe[xe],it?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,pe.width,pe.height,D,he,pe.data):t.texImage2D(n.TEXTURE_2D,xe,ve,pe.width,pe.height,0,D,he,pe.data);M.generateMipmaps=!1}else it?(ot&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,ce.width,ce.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce.width,ce.height,D,he,ce.data)):t.texImage2D(n.TEXTURE_2D,0,ve,ce.width,ce.height,0,D,he,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ve,Oe[0].width,Oe[0].height,ce.depth);for(let xe=0,F=Oe.length;xe<F;xe++)pe=Oe[xe],M.format!==ri?D!==null?it?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,pe.width,pe.height,ce.depth,D,pe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,ve,pe.width,pe.height,ce.depth,0,pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,pe.width,pe.height,ce.depth,D,he,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,ve,pe.width,pe.height,ce.depth,0,D,he,pe.data)}else{it&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,Oe[0].width,Oe[0].height);for(let xe=0,F=Oe.length;xe<F;xe++)pe=Oe[xe],M.format!==ri?D!==null?it?t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,pe.width,pe.height,D,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,ve,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,pe.width,pe.height,D,he,pe.data):t.texImage2D(n.TEXTURE_2D,xe,ve,pe.width,pe.height,0,D,he,pe.data)}else if(M.isDataArrayTexture)it?(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ve,ce.width,ce.height,ce.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,D,he,ce.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,ce.width,ce.height,ce.depth,0,D,he,ce.data);else if(M.isData3DTexture)it?(ot&&t.texStorage3D(n.TEXTURE_3D,Qe,ve,ce.width,ce.height,ce.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,D,he,ce.data)):t.texImage3D(n.TEXTURE_3D,0,ve,ce.width,ce.height,ce.depth,0,D,he,ce.data);else if(M.isFramebufferTexture){if(ot)if(it)t.texStorage2D(n.TEXTURE_2D,Qe,ve,ce.width,ce.height);else{let xe=ce.width,F=ce.height;for(let ge=0;ge<Qe;ge++)t.texImage2D(n.TEXTURE_2D,ge,ve,xe,F,0,D,he,null),xe>>=1,F>>=1}}else if(Oe.length>0&&nt){it&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,Oe[0].width,Oe[0].height);for(let xe=0,F=Oe.length;xe<F;xe++)pe=Oe[xe],it?t.texSubImage2D(n.TEXTURE_2D,xe,0,0,D,he,pe):t.texImage2D(n.TEXTURE_2D,xe,ve,D,he,pe);M.generateMipmaps=!1}else it?(ot&&t.texStorage2D(n.TEXTURE_2D,Qe,ve,ce.width,ce.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,D,he,ce)):t.texImage2D(n.TEXTURE_2D,0,ve,D,he,ce);_(M,nt)&&v(ue),Ue.__version=ae.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Pe(A,M,V){if(M.image.length!==6)return;let ue=re(A,M),le=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let ae=i.get(le);if(le.version!==ae.__version||ue===!0){t.activeTexture(n.TEXTURE0+V);let Ue=gt.getPrimaries(gt.workingColorSpace),Ee=M.colorSpace===Wn?null:gt.getPrimaries(M.colorSpace),Ae=M.colorSpace===Wn||Ue===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ve=M.isCompressedTexture||M.image[0].isCompressedTexture,je=M.image[0]&&M.image[0].isDataTexture,ce=[];for(let xe=0;xe<6;xe++)!Ve&&!je?ce[xe]=y(M.image[xe],!1,!0,s.maxCubemapSize):ce[xe]=je?M.image[xe].image:M.image[xe],ce[xe]=de(M,ce[xe]);let nt=ce[0],D=p(nt)||o,he=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),pe=x(M.internalFormat,he,ve,M.colorSpace),Oe=o&&M.isVideoTexture!==!0,it=ae.__version===void 0||ue===!0,ot=b(M,nt,D);Z(n.TEXTURE_CUBE_MAP,M,D);let Qe;if(Ve){Oe&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,pe,nt.width,nt.height);for(let xe=0;xe<6;xe++){Qe=ce[xe].mipmaps;for(let F=0;F<Qe.length;F++){let ge=Qe[F];M.format!==ri?he!==null?Oe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F,0,0,ge.width,ge.height,he,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F,pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F,0,0,ge.width,ge.height,he,ve,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F,pe,ge.width,ge.height,0,he,ve,ge.data)}}}else{Qe=M.mipmaps,Oe&&it&&(Qe.length>0&&ot++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,pe,ce[0].width,ce[0].height));for(let xe=0;xe<6;xe++)if(je){Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ce[xe].width,ce[xe].height,he,ve,ce[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ce[xe].width,ce[xe].height,0,he,ve,ce[xe].data);for(let F=0;F<Qe.length;F++){let ye=Qe[F].image[xe].image;Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F+1,0,0,ye.width,ye.height,he,ve,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F+1,pe,ye.width,ye.height,0,he,ve,ye.data)}}else{Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,ve,ce[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,he,ve,ce[xe]);for(let F=0;F<Qe.length;F++){let ge=Qe[F];Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F+1,0,0,he,ve,ge.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,F+1,pe,he,ve,ge.image[xe])}}}_(M,D)&&v(n.TEXTURE_CUBE_MAP),ae.__version=le.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Te(A,M,V,ue,le,ae){let Ue=r.convert(V.format,V.colorSpace),Ee=r.convert(V.type),Ae=x(V.internalFormat,Ue,Ee,V.colorSpace);if(!i.get(M).__hasExternalTextures){let je=Math.max(1,M.width>>ae),ce=Math.max(1,M.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Ae,je,ce,M.depth,0,Ue,Ee,null):t.texImage2D(le,ae,Ae,je,ce,0,Ue,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),z(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,le,i.get(V).__webglTexture,0,X(M)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,le,i.get(V).__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(A,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let ue=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||z(M)){let le=M.depthTexture;le&&le.isDepthTexture&&(le.type===Ki?ue=n.DEPTH_COMPONENT32F:le.type===Ji&&(ue=n.DEPTH_COMPONENT24));let ae=X(M);z(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,ue,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ue,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,ue,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let ue=X(M);V&&z(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,M.width,M.height):z(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let ue=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let le=0;le<ue.length;le++){let ae=ue[le],Ue=r.convert(ae.format,ae.colorSpace),Ee=r.convert(ae.type),Ae=x(ae.internalFormat,Ue,Ee,ae.colorSpace),Ve=X(M);V&&z(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ae,M.width,M.height):z(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,Ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let ue=i.get(M.depthTexture).__webglTexture,le=X(M);if(M.depthTexture.format===Ps)z(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(M.depthTexture.format===Fr)z(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function w(A){let M=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");He(M.__webglFramebuffer,A)}else if(V){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]=n.createRenderbuffer(),ke(M.__webglDepthbuffer[ue],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),ke(M.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(A,M,V){let ue=i.get(A);M!==void 0&&Te(ue.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&w(A)}function C(A){let M=A.texture,V=i.get(A),ue=i.get(M);A.addEventListener("dispose",O),A.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=M.version,a.memory.textures++);let le=A.isWebGLCubeRenderTarget===!0,ae=A.isWebGLMultipleRenderTargets===!0,Ue=p(A)||o;if(le){V.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(o&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[Ee]=[];for(let Ae=0;Ae<M.mipmaps.length;Ae++)V.__webglFramebuffer[Ee][Ae]=n.createFramebuffer()}else V.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)V.__webglFramebuffer[Ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ae)if(s.drawBuffers){let Ee=A.texture;for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++){let je=i.get(Ee[Ae]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&z(A)===!1){let Ee=ae?M:[M];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ae=0;Ae<Ee.length;Ae++){let Ve=Ee[Ae];V.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae]);let je=r.convert(Ve.format,Ve.colorSpace),ce=r.convert(Ve.type),nt=x(Ve.internalFormat,je,ce,Ve.colorSpace,A.isXRRenderTarget===!0),D=X(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,D,nt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Z(n.TEXTURE_CUBE_MAP,M,Ue);for(let Ee=0;Ee<6;Ee++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)Te(V.__webglFramebuffer[Ee][Ae],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ae);else Te(V.__webglFramebuffer[Ee],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);_(M,Ue)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let Ee=A.texture;for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++){let je=Ee[Ae],ce=i.get(je);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture),Z(n.TEXTURE_2D,je,Ue),Te(V.__webglFramebuffer,A,je,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),_(je,Ue)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?Ee=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ee,ue.__webglTexture),Z(Ee,M,Ue),o&&M.mipmaps&&M.mipmaps.length>0)for(let Ae=0;Ae<M.mipmaps.length;Ae++)Te(V.__webglFramebuffer[Ae],A,M,n.COLOR_ATTACHMENT0,Ee,Ae);else Te(V.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,Ee,0);_(M,Ue)&&v(Ee),t.unbindTexture()}A.depthBuffer&&w(A)}function H(A){let M=p(A)||o,V=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ue=0,le=V.length;ue<le;ue++){let ae=V[ue];if(_(ae,M)){let Ue=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ee=i.get(ae).__webglTexture;t.bindTexture(Ue,Ee),v(Ue),t.unbindTexture()}}}function B(A){if(o&&A.samples>0&&z(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],V=A.width,ue=A.height,le=n.COLOR_BUFFER_BIT,ae=[],Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),Ae=A.isWebGLMultipleRenderTargets===!0;if(Ae)for(let Ve=0;Ve<M.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ve=0;Ve<M.length;Ve++){ae.push(n.COLOR_ATTACHMENT0+Ve),A.depthBuffer&&ae.push(Ue);let je=Ee.__ignoreDepthValues!==void 0?Ee.__ignoreDepthValues:!1;if(je===!1&&(A.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),Ae&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ve]),je===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ue]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ue])),Ae){let ce=i.get(M[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,V,ue,0,0,V,ue,le,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Ve=0;Ve<M.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ve]);let je=i.get(M[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}}function X(A){return Math.min(s.maxSamples,A.samples)}function z(A){let M=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function de(A,M){let V=A.colorSpace,ue=A.format,le=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Ch||V!==Ni&&V!==Wn&&(gt.getTransfer(V)===Et?o===!1?e.has("EXT_sRGB")===!0&&ue===ri?(A.format=Ch,A.minFilter=Gn,A.generateMipmaps=!1):M=yl.sRGBToLinear(M):(ue!==ri||le!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}this.allocateTextureUnit=U,this.resetTextureUnits=ee,this.setTexture2D=q,this.setTexture2DArray=ne,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=k,this.setupRenderTarget=C,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=w,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=z}function tb(n,e,t){let i=t.isWebGL2;function s(r,a=Wn){let o,l=gt.getTransfer(a);if(r===ns)return n.UNSIGNED_BYTE;if(r===sp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===rp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Ug)return n.BYTE;if(r===Og)return n.SHORT;if(r===du)return n.UNSIGNED_SHORT;if(r===ip)return n.INT;if(r===Ji)return n.UNSIGNED_INT;if(r===Ki)return n.FLOAT;if(r===Ta)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Fg)return n.ALPHA;if(r===ri)return n.RGBA;if(r===Bg)return n.LUMINANCE;if(r===kg)return n.LUMINANCE_ALPHA;if(r===Ps)return n.DEPTH_COMPONENT;if(r===Fr)return n.DEPTH_STENCIL;if(r===Ch)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===zg)return n.RED;if(r===ap)return n.RED_INTEGER;if(r===Hg)return n.RG;if(r===op)return n.RG_INTEGER;if(r===lp)return n.RGBA_INTEGER;if(r===Hc||r===Vc||r===Gc||r===Wc)if(l===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Hc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Hc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bd||r===Ed||r===Md||r===wd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===bd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ed)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Md)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Sd||r===Td)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Sd)return l===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Td)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ad||r===Rd||r===Cd||r===Pd||r===Ld||r===Id||r===Dd||r===Nd||r===Ud||r===Od||r===Fd||r===Bd||r===kd||r===zd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ad)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ld)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Id)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ud)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Od)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zd)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$c||r===Hd||r===Vd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===$c)return l===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vg||r===Gd||r===Wd||r===$d)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$d)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Cs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Gh=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nb={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wh=class extends mi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=t.getContextAttributes(),p=null,m=null,_=[],v=[],x=new ie,b=null,S=new en;S.layers.enable(1),S.viewport=new Kt;let P=new en;P.layers.enable(2),P.viewport=new Kt;let O=[S,P],E=new Gh;E.layers.enable(1),E.layers.enable(2);let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=_[Z];return re===void 0&&(re=new Ea,_[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=_[Z];return re===void 0&&(re=new Ea,_[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=_[Z];return re===void 0&&(re=new Ea,_[Z]=re),re.getHandSpace()};function $(Z){let re=v.indexOf(Z.inputSource);if(re===-1)return;let Me=_[re];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ee(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<_.length;Z++){let re=v[Z];re!==null&&(v[Z]=null,_[Z].disconnect(re))}R=null,N=null,e.setRenderTarget(p),f=null,u=null,d=null,s=null,m=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Ui(f.framebufferWidth,f.framebufferHeight,{format:ri,type:ns,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let re=null,Me=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?Fr:Ps,Me=y.stencil?Cs:Ji);let Te={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new Ui(u.textureWidth,u.textureHeight,{format:ri,type:ns,depthTexture:new Tl(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let ke=e.properties.get(m);ke.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Z){for(let re=0;re<Z.removed.length;re++){let Me=Z.removed[re],Pe=v.indexOf(Me);Pe>=0&&(v[Pe]=null,_[Pe].disconnect(Me))}for(let re=0;re<Z.added.length;re++){let Me=Z.added[re],Pe=v.indexOf(Me);if(Pe===-1){for(let ke=0;ke<_.length;ke++)if(ke>=v.length){v.push(Me),Pe=ke;break}else if(v[ke]===null){v[ke]=Me,Pe=ke;break}if(Pe===-1)break}let Te=_[Pe];Te&&Te.connect(Me)}}let G=new T,q=new T;function ne(Z,re,Me){G.setFromMatrixPosition(re.matrixWorld),q.setFromMatrixPosition(Me.matrixWorld);let Pe=G.distanceTo(q),Te=re.projectionMatrix.elements,ke=Me.projectionMatrix.elements,He=Te[14]/(Te[10]-1),w=Te[14]/(Te[10]+1),k=(Te[9]+1)/Te[5],C=(Te[9]-1)/Te[5],H=(Te[8]-1)/Te[0],B=(ke[8]+1)/ke[0],X=He*H,z=He*B,me=Pe/(-H+B),de=me*-H;re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(de),Z.translateZ(me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let A=He+me,M=w+me,V=X-de,ue=z+(Pe-de),le=k*w/M*A,ae=C*w/M*A;Z.projectionMatrix.makePerspective(V,ue,le,ae,A,M),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function Q(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;E.near=P.near=S.near=Z.near,E.far=P.far=S.far=Z.far,(R!==E.near||N!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,N=E.far);let re=Z.parent,Me=E.cameras;Q(E,re);for(let Pe=0;Pe<Me.length;Pe++)Q(Me[Pe],re);Me.length===2?ne(E,S,P):E.projectionMatrix.copy(S.projectionMatrix),K(Z,E,re)};function K(Z,re,Me){Me===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Aa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)};let se=null;function oe(Z,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let Pe=!1;Me.length!==E.cameras.length&&(E.cameras.length=0,Pe=!0);for(let Te=0;Te<Me.length;Te++){let ke=Me[Te],He=null;if(f!==null)He=f.getViewport(ke);else{let k=d.getViewSubImage(u,ke);He=k.viewport,Te===0&&(e.setRenderTargetTextures(m,k.colorTexture,u.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(m))}let w=O[Te];w===void 0&&(w=new en,w.layers.enable(Te),w.viewport=new Kt,O[Te]=w),w.matrix.fromArray(ke.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(ke.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(He.x,He.y,He.width,He.height),Te===0&&(E.matrix.copy(w.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Pe===!0&&E.cameras.push(w)}}for(let Me=0;Me<_.length;Me++){let Pe=v[Me],Te=_[Me];Pe!==null&&Te!==void 0&&Te.update(Pe,re,c||a)}se&&se(Z,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let be=new mp;be.setAnimationLoop(oe),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}};function ib(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,pp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sb(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let x=v.program;i.uniformBlockBinding(_,x)}function c(_,v){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",p));let b=v.program;i.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let v=d();_.__bindingPointIndex=v;let x=n.createBuffer(),b=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=s[_.id],x=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,P=x.length;S<P;S++){let O=Array.isArray(x[S])?x[S]:[x[S]];for(let E=0,R=O.length;E<R;E++){let N=O[E];if(f(N,S,E,b)===!0){let $=N.__offset,ee=Array.isArray(N.value)?N.value:[N.value],U=0;for(let G=0;G<ee.length;G++){let q=ee[G],ne=y(q);typeof q=="number"||typeof q=="boolean"?(N.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,$+U,N.__data)):q.isMatrix3?(N.__data[0]=q.elements[0],N.__data[1]=q.elements[1],N.__data[2]=q.elements[2],N.__data[3]=0,N.__data[4]=q.elements[3],N.__data[5]=q.elements[4],N.__data[6]=q.elements[5],N.__data[7]=0,N.__data[8]=q.elements[6],N.__data[9]=q.elements[7],N.__data[10]=q.elements[8],N.__data[11]=0):(q.toArray(N.__data,U),U+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,x,b){let S=_.value,P=v+"_"+x;if(b[P]===void 0)return typeof S=="number"||typeof S=="boolean"?b[P]=S:b[P]=S.clone(),!0;{let O=b[P];if(typeof S=="number"||typeof S=="boolean"){if(O!==S)return b[P]=S,!0}else if(O.equals(S)===!1)return O.copy(S),!0}return!1}function g(_){let v=_.uniforms,x=0,b=16;for(let P=0,O=v.length;P<O;P++){let E=Array.isArray(v[P])?v[P]:[v[P]];for(let R=0,N=E.length;R<N;R++){let $=E[R],ee=Array.isArray($.value)?$.value:[$.value];for(let U=0,G=ee.length;U<G;U++){let q=ee[U],ne=y(q),Q=x%b;Q!==0&&b-Q<ne.boundary&&(x+=b-Q),$.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=x,x+=ne.storage}}}let S=x%b;return S>0&&(x+=b-S),_.__size=x,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var zr=class{constructor(e={}){let{canvas:t=f0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=ts,this.toneMappingExposure=1;let v=this,x=!1,b=0,S=0,P=null,O=-1,E=null,R=new Kt,N=new Kt,$=null,ee=new Se(0),U=0,G=t.width,q=t.height,ne=1,Q=null,K=null,se=new Kt(0,0,G,q),oe=new Kt(0,0,G,q),be=!1,Z=new Ca,re=!1,Me=!1,Pe=null,Te=new at,ke=new ie,He=new T,w={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function k(){return P===null?ne:1}let C=i;function H(L,W){for(let j=0;j<L.length;j++){let J=L[j],Y=t.getContext(J,W);if(Y!==null)return Y}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",ge,!1),C===null){let W=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&W.shift(),C=H(W,L),C===null)throw H(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let B,X,z,me,de,A,M,V,ue,le,ae,Ue,Ee,Ae,Ve,je,ce,nt,D,he,ve,pe,Oe,it;function ot(){B=new Mv(C),X=new yv(C,B,e),B.init(X),pe=new tb(C,B,X),z=new Q_(C,B,X),me=new Tv(C),de=new H_,A=new eb(C,B,z,de,X,pe,me),M=new vv(v),V=new Ev(v),ue=new N0(C,X),Oe=new mv(C,B,ue,X),le=new wv(C,ue,me,Oe),ae=new Pv(C,le,ue,me),D=new Cv(C,X,A),je=new xv(de),Ue=new z_(v,M,V,B,X,Oe,je),Ee=new ib(v,de),Ae=new G_,Ve=new j_(B,X),nt=new pv(v,M,V,z,ae,u,l),ce=new K_(v,ae,X),it=new sb(C,me,X,z),he=new gv(C,B,me,X),ve=new Sv(C,B,me,X),me.programs=Ue.programs,v.capabilities=X,v.extensions=B,v.properties=de,v.renderLists=Ae,v.shadowMap=ce,v.state=z,v.info=me}ot();let Qe=new Wh(v,C);this.xr=Qe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=B.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=B.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(L){L!==void 0&&(ne=L,this.setSize(G,q,!1))},this.getSize=function(L){return L.set(G,q)},this.setSize=function(L,W,j=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=L,q=W,t.width=Math.floor(L*ne),t.height=Math.floor(W*ne),j===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(G*ne,q*ne).floor()},this.setDrawingBufferSize=function(L,W,j){G=L,q=W,ne=j,t.width=Math.floor(L*j),t.height=Math.floor(W*j),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(se)},this.setViewport=function(L,W,j,J){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,W,j,J),z.viewport(R.copy(se).multiplyScalar(ne).floor())},this.getScissor=function(L){return L.copy(oe)},this.setScissor=function(L,W,j,J){L.isVector4?oe.set(L.x,L.y,L.z,L.w):oe.set(L,W,j,J),z.scissor(N.copy(oe).multiplyScalar(ne).floor())},this.getScissorTest=function(){return be},this.setScissorTest=function(L){z.setScissorTest(be=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){K=L},this.getClearColor=function(L){return L.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(L=!0,W=!0,j=!0){let J=0;if(L){let Y=!1;if(P!==null){let Re=P.texture.format;Y=Re===lp||Re===op||Re===ap}if(Y){let Re=P.texture.type,Be=Re===ns||Re===Ji||Re===du||Re===Cs||Re===sp||Re===rp,Xe=nt.getClearColor(),Ye=nt.getClearAlpha(),et=Xe.r,Ze=Xe.g,Je=Xe.b;Be?(f[0]=et,f[1]=Ze,f[2]=Je,f[3]=Ye,C.clearBufferuiv(C.COLOR,0,f)):(g[0]=et,g[1]=Ze,g[2]=Je,g[3]=Ye,C.clearBufferiv(C.COLOR,0,g))}else J|=C.COLOR_BUFFER_BIT}W&&(J|=C.DEPTH_BUFFER_BIT),j&&(J|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ae.dispose(),Ve.dispose(),de.dispose(),M.dispose(),V.dispose(),ae.dispose(),Oe.dispose(),it.dispose(),Ue.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",gn),Qe.removeEventListener("sessionend",xt),Pe&&(Pe.dispose(),Pe=null),yn.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let L=me.autoReset,W=ce.enabled,j=ce.autoUpdate,J=ce.needsUpdate,Y=ce.type;ot(),me.autoReset=L,ce.enabled=W,ce.autoUpdate=j,ce.needsUpdate=J,ce.type=Y}function ge(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ye(L){let W=L.target;W.removeEventListener("dispose",ye),Ge(W)}function Ge(L){Fe(L),de.remove(L)}function Fe(L){let W=de.get(L).programs;W!==void 0&&(W.forEach(function(j){Ue.releaseProgram(j)}),L.isShaderMaterial&&Ue.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,j,J,Y,Re){W===null&&(W=w);let Be=Y.isMesh&&Y.matrixWorld.determinant()<0,Xe=Jm(L,W,j,J,Y);z.setMaterial(J,Be);let Ye=j.index,et=1;if(J.wireframe===!0){if(Ye=le.getWireframeAttribute(j),Ye===void 0)return;et=2}let Ze=j.drawRange,Je=j.attributes.position,Dt=Ze.start*et,Ln=(Ze.start+Ze.count)*et;Re!==null&&(Dt=Math.max(Dt,Re.start*et),Ln=Math.min(Ln,(Re.start+Re.count)*et)),Ye!==null?(Dt=Math.max(Dt,0),Ln=Math.min(Ln,Ye.count)):Je!=null&&(Dt=Math.max(Dt,0),Ln=Math.min(Ln,Je.count));let Zt=Ln-Dt;if(Zt<0||Zt===1/0)return;Oe.setup(Y,J,Xe,j,Ye);let Ti,St=he;if(Ye!==null&&(Ti=ue.get(Ye),St=ve,St.setIndex(Ti)),Y.isMesh)J.wireframe===!0?(z.setLineWidth(J.wireframeLinewidth*k()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(Y.isLine){let st=J.linewidth;st===void 0&&(st=1),z.setLineWidth(st*k()),Y.isLineSegments?St.setMode(C.LINES):Y.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else Y.isPoints?St.setMode(C.POINTS):Y.isSprite&&St.setMode(C.TRIANGLES);if(Y.isBatchedMesh)St.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)St.renderInstances(Dt,Zt,Y.count);else if(j.isInstancedBufferGeometry){let st=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Oc=Math.min(j.instanceCount,st);St.renderInstances(Dt,Zt,Oc)}else St.render(Dt,Zt)};function ut(L,W,j){L.transparent===!0&&L.side===zt&&L.forceSinglePass===!1?(L.side=tn,L.needsUpdate=!0,So(L,W,j),L.side=ss,L.needsUpdate=!0,So(L,W,j),L.side=zt):So(L,W,j)}this.compile=function(L,W,j=null){j===null&&(j=L),p=Ve.get(j),p.init(),_.push(p),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),L!==j&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(v._useLegacyLights);let J=new Set;return L.traverse(function(Y){let Re=Y.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let Xe=Re[Be];ut(Xe,j,Y),J.add(Xe)}else ut(Re,j,Y),J.add(Re)}),_.pop(),p=null,J},this.compileAsync=function(L,W,j=null){let J=this.compile(L,W,j);return new Promise(Y=>{function Re(){if(J.forEach(function(Be){de.get(Be).currentProgram.isReady()&&J.delete(Be)}),J.size===0){Y(L);return}setTimeout(Re,10)}B.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let dt=null;function jt(L){dt&&dt(L)}function gn(){yn.stop()}function xt(){yn.start()}let yn=new mp;yn.setAnimationLoop(jt),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(L){dt=L,Qe.setAnimationLoop(L),L===null?yn.stop():yn.start()},Qe.addEventListener("sessionstart",gn),Qe.addEventListener("sessionend",xt),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(W),W=Qe.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,W,P),p=Ve.get(L,_.length),p.init(),_.push(p),Te.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(Te),Me=this.localClippingEnabled,re=je.init(this.clippingPlanes,Me),y=Ae.get(L,m.length),y.init(),m.push(y),ui(L,W,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(Q,K),this.info.render.frame++,re===!0&&je.beginShadows();let j=p.state.shadowsArray;if(ce.render(j,L,W),re===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(y,L),p.setupLights(v._useLegacyLights),W.isArrayCamera){let J=W.cameras;for(let Y=0,Re=J.length;Y<Re;Y++){let Be=J[Y];cd(y,L,Be,Be.viewport)}}else cd(y,L,W);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),L.isScene===!0&&L.onAfterRender(v,L,W),Oe.resetDefaultState(),O=-1,E=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ui(L,W,j,J){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Z.intersectsSprite(L)){J&&He.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Te);let Be=ae.update(L),Xe=L.material;Xe.visible&&y.push(L,Be,Xe,j,He.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Z.intersectsObject(L))){let Be=ae.update(L),Xe=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),He.copy(L.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),He.copy(Be.boundingSphere.center)),He.applyMatrix4(L.matrixWorld).applyMatrix4(Te)),Array.isArray(Xe)){let Ye=Be.groups;for(let et=0,Ze=Ye.length;et<Ze;et++){let Je=Ye[et],Dt=Xe[Je.materialIndex];Dt&&Dt.visible&&y.push(L,Be,Dt,j,He.z,Je)}}else Xe.visible&&y.push(L,Be,Xe,j,He.z,null)}}let Re=L.children;for(let Be=0,Xe=Re.length;Be<Xe;Be++)ui(Re[Be],W,j,J)}function cd(L,W,j,J){let Y=L.opaque,Re=L.transmissive,Be=L.transparent;p.setupLightsView(j),re===!0&&je.setGlobalState(v.clippingPlanes,j),Re.length>0&&Zm(Y,Re,W,j),J&&z.viewport(R.copy(J)),Y.length>0&&wo(Y,W,j),Re.length>0&&wo(Re,W,j),Be.length>0&&wo(Be,W,j),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Zm(L,W,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let Re=X.isWebGL2;Pe===null&&(Pe=new Ui(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")?Ta:ns,minFilter:Sa,samples:Re?4:0})),v.getDrawingBufferSize(ke),Re?Pe.setSize(ke.x,ke.y):Pe.setSize(ml(ke.x),ml(ke.y));let Be=v.getRenderTarget();v.setRenderTarget(Pe),v.getClearColor(ee),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Xe=v.toneMapping;v.toneMapping=ts,wo(L,j,J),A.updateMultisampleRenderTarget(Pe),A.updateRenderTargetMipmap(Pe);let Ye=!1;for(let et=0,Ze=W.length;et<Ze;et++){let Je=W[et],Dt=Je.object,Ln=Je.geometry,Zt=Je.material,Ti=Je.group;if(Zt.side===zt&&Dt.layers.test(J.layers)){let St=Zt.side;Zt.side=tn,Zt.needsUpdate=!0,hd(Dt,j,J,Ln,Zt,Ti),Zt.side=St,Zt.needsUpdate=!0,Ye=!0}}Ye===!0&&(A.updateMultisampleRenderTarget(Pe),A.updateRenderTargetMipmap(Pe)),v.setRenderTarget(Be),v.setClearColor(ee,U),v.toneMapping=Xe}function wo(L,W,j){let J=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,Re=L.length;Y<Re;Y++){let Be=L[Y],Xe=Be.object,Ye=Be.geometry,et=J===null?Be.material:J,Ze=Be.group;Xe.layers.test(j.layers)&&hd(Xe,W,j,Ye,et,Ze)}}function hd(L,W,j,J,Y,Re){L.onBeforeRender(v,W,j,J,Y,Re),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(v,W,j,J,L,Re),Y.transparent===!0&&Y.side===zt&&Y.forceSinglePass===!1?(Y.side=tn,Y.needsUpdate=!0,v.renderBufferDirect(j,W,J,Y,L,Re),Y.side=ss,Y.needsUpdate=!0,v.renderBufferDirect(j,W,J,Y,L,Re),Y.side=zt):v.renderBufferDirect(j,W,J,Y,L,Re),L.onAfterRender(v,W,j,J,Y,Re)}function So(L,W,j){W.isScene!==!0&&(W=w);let J=de.get(L),Y=p.state.lights,Re=p.state.shadowsArray,Be=Y.state.version,Xe=Ue.getParameters(L,Y.state,Re,W,j),Ye=Ue.getProgramCacheKey(Xe),et=J.programs;J.environment=L.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(L.isMeshStandardMaterial?V:M).get(L.envMap||J.environment),et===void 0&&(L.addEventListener("dispose",ye),et=new Map,J.programs=et);let Ze=et.get(Ye);if(Ze!==void 0){if(J.currentProgram===Ze&&J.lightsStateVersion===Be)return dd(L,Xe),Ze}else Xe.uniforms=Ue.getUniforms(L),L.onBuild(j,Xe,v),L.onBeforeCompile(Xe,v),Ze=Ue.acquireProgram(Xe,Ye),et.set(Ye,Ze),J.uniforms=Xe.uniforms;let Je=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=je.uniform),dd(L,Xe),J.needsLights=Qm(L),J.lightsStateVersion=Be,J.needsLights&&(Je.ambientLightColor.value=Y.state.ambient,Je.lightProbe.value=Y.state.probe,Je.directionalLights.value=Y.state.directional,Je.directionalLightShadows.value=Y.state.directionalShadow,Je.spotLights.value=Y.state.spot,Je.spotLightShadows.value=Y.state.spotShadow,Je.rectAreaLights.value=Y.state.rectArea,Je.ltc_1.value=Y.state.rectAreaLTC1,Je.ltc_2.value=Y.state.rectAreaLTC2,Je.pointLights.value=Y.state.point,Je.pointLightShadows.value=Y.state.pointShadow,Je.hemisphereLights.value=Y.state.hemi,Je.directionalShadowMap.value=Y.state.directionalShadowMap,Je.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Je.spotShadowMap.value=Y.state.spotShadowMap,Je.spotLightMatrix.value=Y.state.spotLightMatrix,Je.spotLightMap.value=Y.state.spotLightMap,Je.pointShadowMap.value=Y.state.pointShadowMap,Je.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=Ze,J.uniformsList=null,Ze}function ud(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function dd(L,W){let j=de.get(L);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Jm(L,W,j,J,Y){W.isScene!==!0&&(W=w),A.resetTextureUnits();let Re=W.fog,Be=J.isMeshStandardMaterial?W.environment:null,Xe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ni,Ye=(J.isMeshStandardMaterial?V:M).get(J.envMap||Be),et=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ze=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Je=!!j.morphAttributes.position,Dt=!!j.morphAttributes.normal,Ln=!!j.morphAttributes.color,Zt=ts;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Zt=v.toneMapping);let Ti=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,St=Ti!==void 0?Ti.length:0,st=de.get(J),Oc=p.state.lights;if(re===!0&&(Me===!0||L!==E)){let Hn=L===E&&J.id===O;je.setState(J,L,Hn)}let Ct=!1;J.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Oc.state.version||st.outputColorSpace!==Xe||Y.isBatchedMesh&&st.batching===!1||!Y.isBatchedMesh&&st.batching===!0||Y.isInstancedMesh&&st.instancing===!1||!Y.isInstancedMesh&&st.instancing===!0||Y.isSkinnedMesh&&st.skinning===!1||!Y.isSkinnedMesh&&st.skinning===!0||Y.isInstancedMesh&&st.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&st.instancingColor===!1&&Y.instanceColor!==null||st.envMap!==Ye||J.fog===!0&&st.fog!==Re||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==je.numPlanes||st.numIntersection!==je.numIntersection)||st.vertexAlphas!==et||st.vertexTangents!==Ze||st.morphTargets!==Je||st.morphNormals!==Dt||st.morphColors!==Ln||st.toneMapping!==Zt||X.isWebGL2===!0&&st.morphTargetsCount!==St)&&(Ct=!0):(Ct=!0,st.__version=J.version);let _s=st.currentProgram;Ct===!0&&(_s=So(J,W,Y));let fd=!1,ha=!1,Fc=!1,on=_s.getUniforms(),bs=st.uniforms;if(z.useProgram(_s.program)&&(fd=!0,ha=!0,Fc=!0),J.id!==O&&(O=J.id,ha=!0),fd||E!==L){on.setValue(C,"projectionMatrix",L.projectionMatrix),on.setValue(C,"viewMatrix",L.matrixWorldInverse);let Hn=on.map.cameraPosition;Hn!==void 0&&Hn.setValue(C,He.setFromMatrixPosition(L.matrixWorld)),X.logarithmicDepthBuffer&&on.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&on.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,ha=!0,Fc=!0)}if(Y.isSkinnedMesh){on.setOptional(C,Y,"bindMatrix"),on.setOptional(C,Y,"bindMatrixInverse");let Hn=Y.skeleton;Hn&&(X.floatVertexTextures?(Hn.boneTexture===null&&Hn.computeBoneTexture(),on.setValue(C,"boneTexture",Hn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(on.setOptional(C,Y,"batchingTexture"),on.setValue(C,"batchingTexture",Y._matricesTexture,A));let Bc=j.morphAttributes;if((Bc.position!==void 0||Bc.normal!==void 0||Bc.color!==void 0&&X.isWebGL2===!0)&&D.update(Y,j,_s),(ha||st.receiveShadow!==Y.receiveShadow)&&(st.receiveShadow=Y.receiveShadow,on.setValue(C,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bs.envMap.value=Ye,bs.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ha&&(on.setValue(C,"toneMappingExposure",v.toneMappingExposure),st.needsLights&&Km(bs,Fc),Re&&J.fog===!0&&Ee.refreshFogUniforms(bs,Re),Ee.refreshMaterialUniforms(bs,J,ne,q,Pe),Nr.upload(C,ud(st),bs,A)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Nr.upload(C,ud(st),bs,A),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&on.setValue(C,"center",Y.center),on.setValue(C,"modelViewMatrix",Y.modelViewMatrix),on.setValue(C,"normalMatrix",Y.normalMatrix),on.setValue(C,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Hn=J.uniformsGroups;for(let kc=0,eg=Hn.length;kc<eg;kc++)if(X.isWebGL2){let pd=Hn[kc];it.update(pd,_s),it.bind(pd,_s)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return _s}function Km(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Qm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,W,j){de.get(L.texture).__webglTexture=W,de.get(L.depthTexture).__webglTexture=j;let J=de.get(L);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,W){let j=de.get(L);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,j=0){P=L,b=W,S=j;let J=!0,Y=null,Re=!1,Be=!1;if(L){let Ye=de.get(L);Ye.__useDefaultFramebuffer!==void 0?(z.bindFramebuffer(C.FRAMEBUFFER,null),J=!1):Ye.__webglFramebuffer===void 0?A.setupRenderTarget(L):Ye.__hasExternalTextures&&A.rebindTextures(L,de.get(L.texture).__webglTexture,de.get(L.depthTexture).__webglTexture);let et=L.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Be=!0);let Ze=de.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?Y=Ze[W][j]:Y=Ze[W],Re=!0):X.isWebGL2&&L.samples>0&&A.useMultisampledRTT(L)===!1?Y=de.get(L).__webglMultisampledFramebuffer:Array.isArray(Ze)?Y=Ze[j]:Y=Ze,R.copy(L.viewport),N.copy(L.scissor),$=L.scissorTest}else R.copy(se).multiplyScalar(ne).floor(),N.copy(oe).multiplyScalar(ne).floor(),$=be;if(z.bindFramebuffer(C.FRAMEBUFFER,Y)&&X.drawBuffers&&J&&z.drawBuffers(L,Y),z.viewport(R),z.scissor(N),z.setScissorTest($),Re){let Ye=de.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ye.__webglTexture,j)}else if(Be){let Ye=de.get(L.texture),et=W||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ye.__webglTexture,j||0,et)}O=-1},this.readRenderTargetPixels=function(L,W,j,J,Y,Re,Be){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=de.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Xe=Xe[Be]),Xe){z.bindFramebuffer(C.FRAMEBUFFER,Xe);try{let Ye=L.texture,et=Ye.format,Ze=Ye.type;if(et!==ri&&pe.convert(et)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Je=Ze===Ta&&(B.has("EXT_color_buffer_half_float")||X.isWebGL2&&B.has("EXT_color_buffer_float"));if(Ze!==ns&&pe.convert(Ze)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ze===Ki&&(X.isWebGL2||B.has("OES_texture_float")||B.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-J&&j>=0&&j<=L.height-Y&&C.readPixels(W,j,J,Y,pe.convert(et),pe.convert(Ze),Re)}finally{let Ye=P!==null?de.get(P).__webglFramebuffer:null;z.bindFramebuffer(C.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(L,W,j=0){let J=Math.pow(2,-j),Y=Math.floor(W.image.width*J),Re=Math.floor(W.image.height*J);A.setTexture2D(W,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,L.x,L.y,Y,Re),z.unbindTexture()},this.copyTextureToTexture=function(L,W,j,J=0){let Y=W.image.width,Re=W.image.height,Be=pe.convert(j.format),Xe=pe.convert(j.type);A.setTexture2D(j,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,j.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,j.unpackAlignment),W.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,J,L.x,L.y,Y,Re,Be,Xe,W.image.data):W.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,J,L.x,L.y,W.mipmaps[0].width,W.mipmaps[0].height,Be,W.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,J,L.x,L.y,Be,Xe,W.image),J===0&&j.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(L,W,j,J,Y=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Re=L.max.x-L.min.x+1,Be=L.max.y-L.min.y+1,Xe=L.max.z-L.min.z+1,Ye=pe.convert(J.format),et=pe.convert(J.type),Ze;if(J.isData3DTexture)A.setTexture3D(J,0),Ze=C.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)A.setTexture2DArray(J,0),Ze=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,J.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,J.unpackAlignment);let Je=C.getParameter(C.UNPACK_ROW_LENGTH),Dt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ln=C.getParameter(C.UNPACK_SKIP_PIXELS),Zt=C.getParameter(C.UNPACK_SKIP_ROWS),Ti=C.getParameter(C.UNPACK_SKIP_IMAGES),St=j.isCompressedTexture?j.mipmaps[Y]:j.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,St.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,L.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,L.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,L.min.z),j.isDataTexture||j.isData3DTexture?C.texSubImage3D(Ze,Y,W.x,W.y,W.z,Re,Be,Xe,Ye,et,St.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(Ze,Y,W.x,W.y,W.z,Re,Be,Xe,Ye,St.data)):C.texSubImage3D(Ze,Y,W.x,W.y,W.z,Re,Be,Xe,Ye,et,St),C.pixelStorei(C.UNPACK_ROW_LENGTH,Je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ln),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ti),Y===0&&J.generateMipmaps&&C.generateMipmap(Ze),z.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?A.setTextureCube(L,0):L.isData3DTexture?A.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?A.setTexture2DArray(L,0):A.setTexture2D(L,0),z.unbindTexture()},this.resetState=function(){b=0,S=0,P=null,z.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===pu?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===Gl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Ls:hp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ls?Mt:Ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},$h=class extends zr{};$h.prototype.isWebGL1Renderer=!0;var gi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Xh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new T,Al=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pa=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,ma=new T,wr=new T,Sr=new T,Tr=new ie,ga=new ie,bp=new at,Yo=new T,ya=new T,jo=new T,Of=new ie,mh=new ie,Ff=new ie,Rl=class extends Bt{constructor(e=new Pa){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xh(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Al(i,3,0,!1)),Mr.setAttribute("uv",new Al(i,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Sr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Zo(Yo.set(-.5,-.5,0),Sr,a,wr,s,r),Zo(ya.set(.5,-.5,0),Sr,a,wr,s,r),Zo(jo.set(.5,.5,0),Sr,a,wr,s,r),Of.set(0,0),mh.set(1,0),Ff.set(1,1);let o=e.ray.intersectTriangle(Yo,ya,jo,!1,ma);if(o===null&&(Zo(ya.set(-.5,.5,0),Sr,a,wr,s,r),mh.set(0,1),o=e.ray.intersectTriangle(Yo,jo,ya,!1,ma),o===null))return;let l=e.ray.origin.distanceTo(ma);l<e.near||l>e.far||t.push({distance:l,point:ma.clone(),uv:Qi.getInterpolation(ma,Yo,ya,jo,Of,mh,Ff,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zo(n,e,t,i,s,r){Tr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ga.x=r*Tr.x-s*Tr.y,ga.y=s*Tr.x+r*Tr.y):ga.copy(Tr),n.copy(e),n.x+=ga.x,n.y+=ga.y,n.applyMatrix4(bp)}var Cl=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new at,Bf=new at,Jo=[],kf=new hn,rb=new at,xa=new we,va=new Oi,Fi=class extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),kf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),va.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Bf.multiplyMatrices(i,Ar),xa.matrixWorld=Bf,xa.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=r,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oi=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zf=new T,Hf=new T,Vf=new at,gh=new rs,Ko=new Oi,La=class extends Bt{constructor(e=new ft,t=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)zf.fromBufferAttribute(t,s-1),Hf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=zf.distanceTo(Hf);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Vf.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new T,h=new T,d=new T,u=new T,f=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let v=m,x=_-1;v<x;v+=f){let b=g.getX(v),S=g.getX(v+1);if(c.fromBufferAttribute(p,b),h.fromBufferAttribute(p,S),gh.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(u);O<e.near||O>e.far||t.push({distance:O,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=m,x=_-1;v<x;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),gh.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(u);S<e.near||S>e.far||t.push({distance:S,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Gf=new T,Wf=new T,as=class extends La{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Wf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gf.distanceTo(Wf);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$f=new at,qh=new rs,Qo=new Oi,el=new T,Is=class extends Bt{constructor(e=new ft,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;$f.copy(s).invert(),qh.copy(e.ray).applyMatrix4($f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let p=c.getX(g);el.fromBufferAttribute(d,p),Xf(el,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)el.fromBufferAttribute(d,g),Xf(el,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(n,e,t,i,s,r,a){let o=qh.distanceSqToPoint(n);if(o<t){let l=new T;qh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Xn=class extends $n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ie:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,s=[],r=[],a=[],o=new T,l=new at;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(kt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ia=class extends qn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ie,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yh=class extends Ia{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var tl=new T,yh=new yu,xh=new yu,vh=new yu,Da=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new T){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(tl.subVectors(s[0],s[1]).add(s[0]),c=tl);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),yh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),xh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),vh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(yh.calc(l),xh.calc(l),vh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ab(n,e){let t=1-n;return t*t*e}function ob(n,e){return 2*(1-n)*n*e}function lb(n,e){return n*n*e}function Ma(n,e,t,i){return ab(n,e)+ob(n,t)+lb(n,i)}function cb(n,e){let t=1-n;return t*t*t*e}function hb(n,e){let t=1-n;return 3*t*t*n*e}function ub(n,e){return 3*(1-n)*n*n*e}function db(n,e){return n*n*n*e}function wa(n,e,t,i,s){return cb(n,e)+hb(n,t)+ub(n,i)+db(n,s)}var Pl=class extends qn{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends qn{constructor(e=new T,t=new T,i=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new T){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y),wa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends qn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends qn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends qn{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ma(e,s.x,r.x,a.x),Ma(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rn=class extends qn{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ma(e,s.x,r.x,a.x),Ma(e,s.y,r.y,a.y),Ma(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(qf(o,l.x,c.x,h.x,d.x),qf(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Yh,CatmullRomCurve3:Da,CubicBezierCurve:Pl,CubicBezierCurve3:jh,EllipseCurve:Ia,LineCurve:Ll,LineCurve3:Na,QuadraticBezierCurve:Il,QuadraticBezierCurve3:Rn,SplineCurve:Dl}),Ua=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nl[s.type]().fromJSON(s))}return this}},Ul=class extends Ua{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ll(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Il(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Pl(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Dl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ia(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ds=class n extends ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new T,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class n extends ft{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=i/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function _(){let x=new T,b=new T,S=0,P=(t-e)/i;for(let O=0;O<=r;O++){let E=[],R=O/r,N=R*(t-e)+e;for(let $=0;$<=s;$++){let ee=$/s,U=ee*l+o,G=Math.sin(U),q=Math.cos(U);b.x=N*G,b.y=-R*i+p,b.z=N*q,d.push(b.x,b.y,b.z),x.set(G,P,q).normalize(),u.push(x.x,x.y,x.z),f.push(ee,1-R),E.push(g++)}y.push(E)}for(let O=0;O<s;O++)for(let E=0;E<r;E++){let R=y[E][O],N=y[E+1][O],$=y[E+1][O+1],ee=y[E][O+1];h.push(R,N,ee),h.push(N,$,ee),S+=6}c.addGroup(m,S,0),m+=S}function v(x){let b=g,S=new ie,P=new T,O=0,E=x===!0?e:t,R=x===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let N=g;for(let $=0;$<=s;$++){let U=$/s*l+o,G=Math.cos(U),q=Math.sin(U);P.x=E*q,P.y=p*R,P.z=E*G,d.push(P.x,P.y,P.z),u.push(0,R,0),S.x=G*.5+.5,S.y=q*.5*R+.5,f.push(S.x,S.y),g++}for(let $=0;$<s;$++){let ee=b+$,U=N+$;x===!0?h.push(U,U+1,ee):h.push(U+1,U,ee),O+=3}c.addGroup(m,O,x===!0?1:2),m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ol=class n extends Yn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fl=class n extends ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new T,x=new T,b=new T;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],x),f(t[S+2],b),l(v,x,b,_)}function l(_,v,x,b){let S=b+1,P=[];for(let O=0;O<=S;O++){P[O]=[];let E=_.clone().lerp(x,O/S),R=v.clone().lerp(x,O/S),N=S-O;for(let $=0;$<=N;$++)$===0&&O===S?P[O][$]=E:P[O][$]=E.clone().lerp(R,$/N)}for(let O=0;O<S;O++)for(let E=0;E<2*(S-O)-1;E++){let R=Math.floor(E/2);E%2===0?(u(P[O][R+1]),u(P[O+1][R]),u(P[O][R])):(u(P[O][R+1]),u(P[O+1][R+1]),u(P[O+1][R]))}}function c(_){let v=new T;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(_),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let _=new T;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let x=p(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;a.push(x,1-b)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let v=a[_+0],x=a[_+2],b=a[_+4],S=Math.max(v,x,b),P=Math.min(v,x,b);S>.9&&P<.1&&(v<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){let x=_*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let _=new T,v=new T,x=new T,b=new T,S=new ie,P=new ie,O=new ie;for(let E=0,R=0;E<r.length;E+=9,R+=6){_.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),S.set(a[R+0],a[R+1]),P.set(a[R+2],a[R+3]),O.set(a[R+4],a[R+5]),b.copy(_).add(v).add(x).divideScalar(3);let N=p(b);y(S,R+0,_,N),y(P,R+2,v,N),y(O,R+4,x,N)}}function y(_,v,x,b){b<0&&_.x===1&&(a[v]=_.x-1),x.x===0&&x.z===0&&(a[v]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var nl=new T,il=new T,_h=new T,sl=new Qi,Oa=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ir*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=sl;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),sl.getNormal(_h),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let v=(_+1)%3,x=d[_],b=d[v],S=sl[h[_]],P=sl[h[v]],O=`${x}_${b}`,E=`${b}_${x}`;E in u&&u[E]?(_h.dot(u[E].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(P.x,P.y,P.z)),u[E]=null):O in u||(u[O]={index0:c[_],index1:c[v],normal:_h.clone()})}}for(let g in u)if(u[g]){let{index0:y,index1:p}=u[g];nl.fromBufferAttribute(o,y),il.fromBufferAttribute(o,p),f.push(nl.x,nl.y,nl.z),f.push(il.x,il.y,il.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ns=class extends Ul{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ul().fromJSON(s))}return this}},fb={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ep(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(i&&(r=xb(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Fa(r,a,t,o,l,f,0),a}};function Ep(n,e,t,i,s){let r,a;if(s===Cb(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Yf(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Yf(r,n[r],n[r+1],a);return a&&$l(a,a.next)&&(ka(a),a=a.next),a}function Us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($l(t,t.next)||Tt(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Mb(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?mb(n,i,s,r):pb(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ka(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=gb(Us(n),e,t),Fa(n,e,t,i,s,r,2)):a===2&&yb(n,e,t,i,s,r):Fa(Us(n),e,t,i,s,r,1);break}}}function pb(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Pr(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=o>l?o>c?o:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,m=Zh(f,g,e,t,i),_=Zh(y,p,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Pr(o,h,l,d,c,u,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Pr(o,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Pr(o,h,l,d,c,u,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Pr(o,h,l,d,c,u,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!$l(s,r)&&Mp(s,i,i.next,r)&&Ba(s,r)&&Ba(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),ka(i),ka(i.next),i=n=r),i=i.next}while(i!==n);return Us(i)}function yb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tb(a,o)){let l=wp(a,o);a=Us(a,a.next),l=Us(l,l.next),Fa(a,e,t,i,s,r,0),Fa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xb(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ep(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Sb(c));for(s.sort(vb),r=0;r<s.length;r++)t=_b(s[r],t);return t}function vb(n,e){return n.x-e.x}function _b(n,e){let t=bb(n,e);if(!t)return e;let i=wp(t,n);return Us(i,i.next),Us(t,t.next)}function bb(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Pr(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Ba(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&Eb(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function Eb(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function Mb(n,e,t,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wb(s)}function wb(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Zh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Sb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Tb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ab(n,e)&&(Ba(n,e)&&Ba(e,n)&&Rb(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||$l(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $l(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let s=al(Tt(n,e,t)),r=al(Tt(n,e,i)),a=al(Tt(t,i,n)),o=al(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&rl(n,t,e)||r===0&&rl(n,i,e)||a===0&&rl(t,n,i)||o===0&&rl(t,e,i))}function rl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function al(n){return n>0?1:n<0?-1:0}function Ab(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ba(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function Rb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wp(n,e){let t=new Jh(n.i,n.x,n.y),i=new Jh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Yf(n,e,t,i){let s=new Jh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cb(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var is=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];jf(e),Zf(i,e);let a=e.length;t.forEach(jf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zf(i,t[l]);let o=fb.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Os=class n extends ft{constructor(e=new Ns([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Pb,v,x=!1,b,S,P,O;m&&(v=m.getSpacedPoints(h),x=!0,u=!1,b=m.computeFrenetFrames(h,!1),S=new T,P=new T,O=new T),u||(p=0,f=0,g=0,y=0);let E=o.extractPoints(c),R=E.shape,N=E.holes;if(!is.isClockWise(R)){R=R.reverse();for(let C=0,H=N.length;C<H;C++){let B=N[C];is.isClockWise(B)&&(N[C]=B.reverse())}}let ee=is.triangulateShape(R,N),U=R;for(let C=0,H=N.length;C<H;C++){let B=N[C];R=R.concat(B)}function G(C,H,B){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(H,B)}let q=R.length,ne=ee.length;function Q(C,H,B){let X,z,me,de=C.x-H.x,A=C.y-H.y,M=B.x-C.x,V=B.y-C.y,ue=de*de+A*A,le=de*V-A*M;if(Math.abs(le)>Number.EPSILON){let ae=Math.sqrt(ue),Ue=Math.sqrt(M*M+V*V),Ee=H.x-A/ae,Ae=H.y+de/ae,Ve=B.x-V/Ue,je=B.y+M/Ue,ce=((Ve-Ee)*V-(je-Ae)*M)/(de*V-A*M);X=Ee+de*ce-C.x,z=Ae+A*ce-C.y;let nt=X*X+z*z;if(nt<=2)return new ie(X,z);me=Math.sqrt(nt/2)}else{let ae=!1;de>Number.EPSILON?M>Number.EPSILON&&(ae=!0):de<-Number.EPSILON?M<-Number.EPSILON&&(ae=!0):Math.sign(A)===Math.sign(V)&&(ae=!0),ae?(X=-A,z=de,me=Math.sqrt(ue)):(X=de,z=A,me=Math.sqrt(ue/2))}return new ie(X/me,z/me)}let K=[];for(let C=0,H=U.length,B=H-1,X=C+1;C<H;C++,B++,X++)B===H&&(B=0),X===H&&(X=0),K[C]=Q(U[C],U[B],U[X]);let se=[],oe,be=K.concat();for(let C=0,H=N.length;C<H;C++){let B=N[C];oe=[];for(let X=0,z=B.length,me=z-1,de=X+1;X<z;X++,me++,de++)me===z&&(me=0),de===z&&(de=0),oe[X]=Q(B[X],B[me],B[de]);se.push(oe),be=be.concat(oe)}for(let C=0;C<p;C++){let H=C/p,B=f*Math.cos(H*Math.PI/2),X=g*Math.sin(H*Math.PI/2)+y;for(let z=0,me=U.length;z<me;z++){let de=G(U[z],K[z],X);Te(de.x,de.y,-B)}for(let z=0,me=N.length;z<me;z++){let de=N[z];oe=se[z];for(let A=0,M=de.length;A<M;A++){let V=G(de[A],oe[A],X);Te(V.x,V.y,-B)}}}let Z=g+y;for(let C=0;C<q;C++){let H=u?G(R[C],be[C],Z):R[C];x?(P.copy(b.normals[0]).multiplyScalar(H.x),S.copy(b.binormals[0]).multiplyScalar(H.y),O.copy(v[0]).add(P).add(S),Te(O.x,O.y,O.z)):Te(H.x,H.y,0)}for(let C=1;C<=h;C++)for(let H=0;H<q;H++){let B=u?G(R[H],be[H],Z):R[H];x?(P.copy(b.normals[C]).multiplyScalar(B.x),S.copy(b.binormals[C]).multiplyScalar(B.y),O.copy(v[C]).add(P).add(S),Te(O.x,O.y,O.z)):Te(B.x,B.y,d/h*C)}for(let C=p-1;C>=0;C--){let H=C/p,B=f*Math.cos(H*Math.PI/2),X=g*Math.sin(H*Math.PI/2)+y;for(let z=0,me=U.length;z<me;z++){let de=G(U[z],K[z],X);Te(de.x,de.y,d+B)}for(let z=0,me=N.length;z<me;z++){let de=N[z];oe=se[z];for(let A=0,M=de.length;A<M;A++){let V=G(de[A],oe[A],X);x?Te(V.x,V.y+v[h-1].y,v[h-1].x+B):Te(V.x,V.y,d+B)}}}re(),Me();function re(){let C=s.length/3;if(u){let H=0,B=q*H;for(let X=0;X<ne;X++){let z=ee[X];ke(z[2]+B,z[1]+B,z[0]+B)}H=h+p*2,B=q*H;for(let X=0;X<ne;X++){let z=ee[X];ke(z[0]+B,z[1]+B,z[2]+B)}}else{for(let H=0;H<ne;H++){let B=ee[H];ke(B[2],B[1],B[0])}for(let H=0;H<ne;H++){let B=ee[H];ke(B[0]+q*h,B[1]+q*h,B[2]+q*h)}}i.addGroup(C,s.length/3-C,0)}function Me(){let C=s.length/3,H=0;Pe(U,H),H+=U.length;for(let B=0,X=N.length;B<X;B++){let z=N[B];Pe(z,H),H+=z.length}i.addGroup(C,s.length/3-C,1)}function Pe(C,H){let B=C.length;for(;--B>=0;){let X=B,z=B-1;z<0&&(z=C.length-1);for(let me=0,de=h+p*2;me<de;me++){let A=q*me,M=q*(me+1),V=H+X+A,ue=H+z+A,le=H+z+M,ae=H+X+M;He(V,ue,le,ae)}}}function Te(C,H,B){l.push(C),l.push(H),l.push(B)}function ke(C,H,B){w(C),w(H),w(B);let X=s.length/3,z=_.generateTopUV(i,s,X-3,X-2,X-1);k(z[0]),k(z[1]),k(z[2])}function He(C,H,B,X){w(C),w(H),w(X),w(H),w(B),w(X);let z=s.length/3,me=_.generateSideWallUV(i,s,z-6,z-3,z-2,z-1);k(me[0]),k(me[1]),k(me[3]),k(me[1]),k(me[2]),k(me[3])}function w(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function k(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Lb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nl[s.type]().fromJSON(s)),new n(i,e.options)}},Pb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-d),new ie(u,1-g),new ie(y,1-m)]:[new ie(o,1-l),new ie(h,1-d),new ie(f,1-g),new ie(p,1-m)]}};function Lb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var za=class n extends Fl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ha=class n extends Fl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fs=class n extends ft{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new T,g=new ie;for(let y=0;y<=s;y++){for(let p=0;p<=i;p++){let m=r+p/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let p=y*(i+1);for(let m=0;m<i;m++){let _=m+p,v=_,x=_+i+1,b=_+i+2,S=_+1;o.push(v,x,S),o.push(x,b,S)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bl=class n extends ft{constructor(e=new Ns([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;is.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];is.isClockWise(_)===!0&&(g[p]=_.reverse())}let y=is.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=y.length;p<m;p++){let _=y[p],v=_[0]+d,x=_[1]+d,b=_[2]+d;i.push(v,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ib(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Ib(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var li=class n extends ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new T,u=new T,f=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let _=[],v=m/i,x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let S=b/t;d.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(S+x,1-v),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=h[m][_+1],x=h[m][_],b=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&f.push(v,x,S),(m!==i-1||l<Math.PI)&&f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(y,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ls=class n extends ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new T,d=new T,u=new T;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,_=(s+1)*f+g;a.push(y,p,_),a.push(p,m,_)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var En=class n extends ft{constructor(e=new Rn(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,l=new T,c=new ie,h=new T,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function y(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),m()}function p(v){h=e.getPointAt(v/t,h);let x=a.normals[v],b=a.binormals[v];for(let S=0;S<=s;S++){let P=S/s*Math.PI*2,O=Math.sin(P),E=-Math.cos(P);l.x=E*x.x+O*b.x,l.y=E*x.y+O*b.y,l.z=E*x.z+O*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let b=(s+1)*(v-1)+(x-1),S=(s+1)*v+(x-1),P=(s+1)*v+x,O=(s+1)*(v-1)+x;g.push(b,S,O),g.push(S,P,O)}}function _(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bi=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Va=class extends Bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nn=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends oi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ol(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Db(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kh=class extends Hr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qd:r=e,o=2*t-i;break;case Yd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:a=e,l=2*i-t;break;case Yd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,v=(-1-f)*p+(1.5+f)*y+.5*g,x=f*p-f*y;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+_*a[c+b]+v*a[l+b]+x*a[d+b];return r}},Qh=class extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},eu=class extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cl:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Db(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=hl;var Bs=class extends ci{};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=cl;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends ci{};tu.prototype.ValueTypeName="color";var nu=class extends ci{};nu.prototype.ValueTypeName="number";var iu=class extends Hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends ci{InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.DefaultInterpolation=hl;Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ci{};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=cl;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends ci{};su.prototype.ValueTypeName="vector";var ru=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Nb=new ru,au=class{constructor(e){this.manager=e!==void 0?e:Nb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xa=class extends $a{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bh=new at,Jf=new T,Kf=new T,ou=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var lu=class extends ou{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},kl=class extends $a{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var zl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qf(){return(typeof performance>"u"?Date:performance).now()}var xu="\\[\\]\\.:\\/",Ub=new RegExp("["+xu+"]","g"),vu="[^"+xu+"]",Ob="[^"+xu.replace("\\.","")+"]",Fb=/((?:WC+[\/:])*)/.source.replace("WC",vu),Bb=/(WCOD+)?/.source.replace("WCOD",Ob),kb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),zb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),Hb=new RegExp("^"+Fb+Bb+kb+zb+"$"),Vb=["material","materials","bones","map"],cu=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ub,"")}static parseTrackName(e){let t=Hb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=cu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aM=new Float32Array(1);var qa=class{constructor(e,t,i=0,s=1/0){this.ray=new rs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(ep),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,i,t);return i.sort(ep),i}};function ep(n,e){return n.distance-e.distance}function hu(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)hu(s[r],e,t,!0)}}var Ya=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Sp={type:"change"},_u={type:"start"},Tp={type:"end"},Xl=new rs,Ap=new ii,Wb=Math.cos(70*sn.DEG2RAD),ql=class extends mi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",ae),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ae),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Sp),i.update(),r=s.NONE},this.update=(function(){let D=new T,he=new bn().setFromUnitVectors(e.up,new T(0,1,0)),ve=he.clone().invert(),pe=new T,Oe=new bn,it=new T,ot=2*Math.PI;return function(xe=null){let F=i.object.position;D.copy(F).sub(i.target),D.applyQuaternion(he),o.setFromVector3(D),i.autoRotate&&r===s.NONE&&N(E(xe)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let ge=i.minAzimuthAngle,ye=i.maxAzimuthAngle;isFinite(ge)&&isFinite(ye)&&(ge<-Math.PI?ge+=ot:ge>Math.PI&&(ge-=ot),ye<-Math.PI?ye+=ot:ye>Math.PI&&(ye-=ot),ge<=ye?o.theta=Math.max(ge,Math.min(ye,o.theta)):o.theta=o.theta>(ge+ye)/2?Math.max(ge,o.theta):Math.min(ye,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&S||i.object.isOrthographicCamera?o.radius=K(o.radius):o.radius=K(o.radius*c),D.setFromSpherical(o),D.applyQuaternion(ve),F.copy(i.target).add(D),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Ge=!1;if(i.zoomToCursor&&S){let Fe=null;if(i.object.isPerspectiveCamera){let ut=D.length();Fe=K(ut*c);let dt=ut-Fe;i.object.position.addScaledVector(x,dt),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let ut=new T(b.x,b.y,0);ut.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Ge=!0;let dt=new T(b.x,b.y,0);dt.unproject(i.object),i.object.position.sub(dt).add(ut),i.object.updateMatrixWorld(),Fe=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Fe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Fe).add(i.object.position):(Xl.origin.copy(i.object.position),Xl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Xl.direction))<Wb?e.lookAt(i.target):(Ap.setFromNormalAndCoplanarPoint(i.object.up,i.target),Xl.intersectPlane(Ap,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Ge=!0);return c=1,S=!1,Ge||pe.distanceToSquared(i.object.position)>a||8*(1-Oe.dot(i.object.quaternion))>a||it.distanceToSquared(i.target)>0?(i.dispatchEvent(Sp),pe.copy(i.object.position),Oe.copy(i.object.quaternion),it.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Ae),i.domElement.removeEventListener("pointerdown",de),i.domElement.removeEventListener("pointercancel",M),i.domElement.removeEventListener("wheel",le),i.domElement.removeEventListener("pointermove",A),i.domElement.removeEventListener("pointerup",M),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",ae),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new Ya,l=new Ya,c=1,h=new T,d=new ie,u=new ie,f=new ie,g=new ie,y=new ie,p=new ie,m=new ie,_=new ie,v=new ie,x=new T,b=new ie,S=!1,P=[],O={};function E(D){return D!==null?2*Math.PI/60*i.autoRotateSpeed*D:2*Math.PI/60/60*i.autoRotateSpeed}function R(D){let he=Math.abs(D)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*he)}function N(D){l.theta-=D}function $(D){l.phi-=D}let ee=(function(){let D=new T;return function(ve,pe){D.setFromMatrixColumn(pe,0),D.multiplyScalar(-ve),h.add(D)}})(),U=(function(){let D=new T;return function(ve,pe){i.screenSpacePanning===!0?D.setFromMatrixColumn(pe,1):(D.setFromMatrixColumn(pe,0),D.crossVectors(i.object.up,D)),D.multiplyScalar(ve),h.add(D)}})(),G=(function(){let D=new T;return function(ve,pe){let Oe=i.domElement;if(i.object.isPerspectiveCamera){let it=i.object.position;D.copy(it).sub(i.target);let ot=D.length();ot*=Math.tan(i.object.fov/2*Math.PI/180),ee(2*ve*ot/Oe.clientHeight,i.object.matrix),U(2*pe*ot/Oe.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(ee(ve*(i.object.right-i.object.left)/i.object.zoom/Oe.clientWidth,i.object.matrix),U(pe*(i.object.top-i.object.bottom)/i.object.zoom/Oe.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function q(D){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function ne(D){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Q(D,he){if(!i.zoomToCursor)return;S=!0;let ve=i.domElement.getBoundingClientRect(),pe=D-ve.left,Oe=he-ve.top,it=ve.width,ot=ve.height;b.x=pe/it*2-1,b.y=-(Oe/ot)*2+1,x.set(b.x,b.y,1).unproject(i.object).sub(i.object.position).normalize()}function K(D){return Math.max(i.minDistance,Math.min(i.maxDistance,D))}function se(D){d.set(D.clientX,D.clientY)}function oe(D){Q(D.clientX,D.clientX),m.set(D.clientX,D.clientY)}function be(D){g.set(D.clientX,D.clientY)}function Z(D){u.set(D.clientX,D.clientY),f.subVectors(u,d).multiplyScalar(i.rotateSpeed);let he=i.domElement;N(2*Math.PI*f.x/he.clientHeight),$(2*Math.PI*f.y/he.clientHeight),d.copy(u),i.update()}function re(D){_.set(D.clientX,D.clientY),v.subVectors(_,m),v.y>0?q(R(v.y)):v.y<0&&ne(R(v.y)),m.copy(_),i.update()}function Me(D){y.set(D.clientX,D.clientY),p.subVectors(y,g).multiplyScalar(i.panSpeed),G(p.x,p.y),g.copy(y),i.update()}function Pe(D){Q(D.clientX,D.clientY),D.deltaY<0?ne(R(D.deltaY)):D.deltaY>0&&q(R(D.deltaY)),i.update()}function Te(D){let he=!1;switch(D.code){case i.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?$(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(0,i.keyPanSpeed),he=!0;break;case i.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?$(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(0,-i.keyPanSpeed),he=!0;break;case i.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?N(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(i.keyPanSpeed,0),he=!0;break;case i.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?N(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(-i.keyPanSpeed,0),he=!0;break}he&&(D.preventDefault(),i.update())}function ke(D){if(P.length===1)d.set(D.pageX,D.pageY);else{let he=nt(D),ve=.5*(D.pageX+he.x),pe=.5*(D.pageY+he.y);d.set(ve,pe)}}function He(D){if(P.length===1)g.set(D.pageX,D.pageY);else{let he=nt(D),ve=.5*(D.pageX+he.x),pe=.5*(D.pageY+he.y);g.set(ve,pe)}}function w(D){let he=nt(D),ve=D.pageX-he.x,pe=D.pageY-he.y,Oe=Math.sqrt(ve*ve+pe*pe);m.set(0,Oe)}function k(D){i.enableZoom&&w(D),i.enablePan&&He(D)}function C(D){i.enableZoom&&w(D),i.enableRotate&&ke(D)}function H(D){if(P.length==1)u.set(D.pageX,D.pageY);else{let ve=nt(D),pe=.5*(D.pageX+ve.x),Oe=.5*(D.pageY+ve.y);u.set(pe,Oe)}f.subVectors(u,d).multiplyScalar(i.rotateSpeed);let he=i.domElement;N(2*Math.PI*f.x/he.clientHeight),$(2*Math.PI*f.y/he.clientHeight),d.copy(u)}function B(D){if(P.length===1)y.set(D.pageX,D.pageY);else{let he=nt(D),ve=.5*(D.pageX+he.x),pe=.5*(D.pageY+he.y);y.set(ve,pe)}p.subVectors(y,g).multiplyScalar(i.panSpeed),G(p.x,p.y),g.copy(y)}function X(D){let he=nt(D),ve=D.pageX-he.x,pe=D.pageY-he.y,Oe=Math.sqrt(ve*ve+pe*pe);_.set(0,Oe),v.set(0,Math.pow(_.y/m.y,i.zoomSpeed)),q(v.y),m.copy(_);let it=(D.pageX+he.x)*.5,ot=(D.pageY+he.y)*.5;Q(it,ot)}function z(D){i.enableZoom&&X(D),i.enablePan&&B(D)}function me(D){i.enableZoom&&X(D),i.enableRotate&&H(D)}function de(D){i.enabled!==!1&&(P.length===0&&(i.domElement.setPointerCapture(D.pointerId),i.domElement.addEventListener("pointermove",A),i.domElement.addEventListener("pointerup",M)),Ve(D),D.pointerType==="touch"?Ue(D):V(D))}function A(D){i.enabled!==!1&&(D.pointerType==="touch"?Ee(D):ue(D))}function M(D){je(D),P.length===0&&(i.domElement.releasePointerCapture(D.pointerId),i.domElement.removeEventListener("pointermove",A),i.domElement.removeEventListener("pointerup",M)),i.dispatchEvent(Tp),r=s.NONE}function V(D){let he;switch(D.button){case 0:he=i.mouseButtons.LEFT;break;case 1:he=i.mouseButtons.MIDDLE;break;case 2:he=i.mouseButtons.RIGHT;break;default:he=-1}switch(he){case Hs.DOLLY:if(i.enableZoom===!1)return;oe(D),r=s.DOLLY;break;case Hs.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(i.enablePan===!1)return;be(D),r=s.PAN}else{if(i.enableRotate===!1)return;se(D),r=s.ROTATE}break;case Hs.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(i.enableRotate===!1)return;se(D),r=s.ROTATE}else{if(i.enablePan===!1)return;be(D),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(_u)}function ue(D){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;Z(D);break;case s.DOLLY:if(i.enableZoom===!1)return;re(D);break;case s.PAN:if(i.enablePan===!1)return;Me(D);break}}function le(D){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(D.preventDefault(),i.dispatchEvent(_u),Pe(D),i.dispatchEvent(Tp))}function ae(D){i.enabled===!1||i.enablePan===!1||Te(D)}function Ue(D){switch(ce(D),P.length){case 1:switch(i.touches.ONE){case Vs.ROTATE:if(i.enableRotate===!1)return;ke(D),r=s.TOUCH_ROTATE;break;case Vs.PAN:if(i.enablePan===!1)return;He(D),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case Vs.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;k(D),r=s.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;C(D),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(_u)}function Ee(D){switch(ce(D),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;H(D),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;B(D),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;z(D),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;me(D),i.update();break;default:r=s.NONE}}function Ae(D){i.enabled!==!1&&D.preventDefault()}function Ve(D){P.push(D.pointerId)}function je(D){delete O[D.pointerId];for(let he=0;he<P.length;he++)if(P[he]==D.pointerId){P.splice(he,1);return}}function ce(D){let he=O[D.pointerId];he===void 0&&(he=new ie,O[D.pointerId]=he),he.set(D.pageX,D.pageY)}function nt(D){let he=D.pointerId===P[0]?P[1]:P[0];return O[he]}i.domElement.addEventListener("contextmenu",Ae),i.domElement.addEventListener("pointerdown",de),i.domElement.addEventListener("pointercancel",M),i.domElement.addEventListener("wheel",le,{passive:!1}),this.update()}};var ja=class extends Bt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ie(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}},Gr=new T,Rp=new at,Cp=new at,Pp=new T,Lp=new T,Yl=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(f,g){f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Rp.copy(g.matrixWorldInverse),Cp.multiplyMatrices(g.projectionMatrix,Rp),c(f,f,g),u(f)},this.setSize=function(f,g){i=f,s=g,r=i/2,a=s/2,l.style.width=f+"px",l.style.height=g+"px"};function c(f,g,y){if(f.isCSS2DObject){Gr.setFromMatrixPosition(f.matrixWorld),Gr.applyMatrix4(Cp);let p=f.visible===!0&&Gr.z>=-1&&Gr.z<=1&&f.layers.test(y.layers)===!0;if(f.element.style.display=p===!0?"":"none",p===!0){f.onBeforeRender(t,g,y);let _=f.element;_.style.transform="translate("+-100*f.center.x+"%,"+-100*f.center.y+"%)translate("+(Gr.x*r+r)+"px,"+(-Gr.y*a+a)+"px)",_.parentNode!==l&&l.appendChild(_),f.onAfterRender(t,g,y)}let m={distanceToCameraSquared:h(y,f)};o.objects.set(f,m)}for(let p=0,m=f.children.length;p<m;p++)c(f.children[p],g,y)}function h(f,g){return Pp.setFromMatrixPosition(f.matrixWorld),Lp.setFromMatrixPosition(g.matrixWorld),Pp.distanceToSquared(Lp)}function d(f){let g=[];return f.traverse(function(y){y.isCSS2DObject&&g.push(y)}),g}function u(f){let g=d(f).sort(function(p,m){if(p.renderOrder!==m.renderOrder)return m.renderOrder-p.renderOrder;let _=o.objects.get(p).distanceToCameraSquared,v=o.objects.get(m).distanceToCameraSquared;return _-v}),y=g.length;for(let p=0,m=g.length;p<m;p++)g[p].element.style.zIndex=y-p}}};var $b="?v="+(document.documentElement.dataset.v||"1"),Ip=document.getElementById("data"),Ie=Ip?JSON.parse(Ip.textContent):await(async()=>{let n=s=>fetch(s+$b).then(r=>{if(!r.ok)throw new Error(s);return r.json()}),[e,t,i]=await Promise.all([n("components.json"),n("netsec.json"),n("world.json")]);return e.netsec=t.netsec,e.world=i,e})(),Bn=innerWidth<900,Xb=matchMedia("(prefers-reduced-motion: reduce)").matches,Ce=Ie.nodes,Ne=Ie.apps,ht=Ie.sites,Mi={};Ie.clusters.forEach(n=>Mi[n.id]=n);var Uu=Ie.meta.base,mn=Ie.meta.now,Zn=Object.assign({org:"Organisation",estate:"Estate",baseLabel:"Baseline snapshot",baseNote:"Earliest evidenced estate snapshot",nowLabel:"Current catalogue",nowNote:"Current authoritative source",commissionNote:"Commissioning dates from source status column"},Ie.meta),Zr=Ie.meta.hub||Ie.HO||Object.keys(Ie.sites)[0],Jn={AE:"United Arab Emirates",KW:"Kuwait",QA:"Qatar",SA:"Saudi Arabia",OM:"Oman",BH:"Bahrain",IE:"Ireland",SG:"Singapore",IN:"India",NL:"Netherlands",US:"United States",DE:"Germany",GB:"United Kingdom"},vi=[[1,"Place","#7F8DFF"],[2,"Equipment","#8FA4FF"],[3,"Compute","#6CC4FF"],[4,"Data","#5CDCC9"],[5,"Integration","#B9A4FF"],[6,"Applications","#FF94B6"],[7,"Business","#FFB454"]],Hp={frame:"Power server",chassis:"Blade enclosure",phost:"Physical equipment",host:"Device",lpar:"AIX partition",vm:"Virtual server",cloud_resource:"Cloud server",serverless:"Function",database:"Data store",middleware:"Integration service",queue:"Event or message service",cloud_service:"Platform service"},mo={release:"Stop",retain:"Keep",tbc:"To decide",migrate:"Move",gone:"Gone"};Ce.forEach(n=>{let e=ht[n.site];n.country=Jn[e.country]||e.country||"\u2014",n.siteName=e.name,n.layerName="L"+n.L+" "+vi[n.L-1][1],n.typeLabel=Hp[n.t]||n.t,n.decLabel=mo[n.dec]||n.dec,n.trN=n.tr?n.tr:"No change planned";let t=(n.env||"").toLowerCase();n.envN=t?/dr|standby/.test(t)?"DR":/prod|prd/.test(t)&&!/non|pre|pp/.test(t)?"Prod":/uat/.test(t)?"UAT":/dev/.test(t)?"Dev":/test|sit/.test(t)?"Test / SIT":/pre|ppd/.test(t)?"Pre-prod":/non/.test(t)?"Non-prod":n.env.slice(0,18):"Unspecified",n.critN=/very/i.test(n.crit||"")?"Very critical":/non/i.test(n.crit||"")?"Non-critical":/crit/i.test(n.crit||"")?"Critical":/med/i.test(n.crit||"")?"Medium":"Unspecified",n.bizN=n.biz||"Unspecified",n.appNames=(n.apps||[]).map(s=>Ne[s].n);let i=n.host!=null?Ce[n.host]:null;i&&(n.grp=i.grp,n.biz||(n.bizN=i.bizN))});function Ou(n){return n?Mi[n]?Mi[n].name:n[0]==="A"?Ne[+n.slice(1)].n:n.replace(/^U:/,"")+" (unmapped)":""}Ce.forEach(n=>{if(!n.tr){let e=(n.apps||[]).map(t=>Ne[t].tr).filter(Boolean).sort();e.length&&(n.trN=e[0]+" (with its application)")}});Ce.forEach(n=>{n.grpName=n.L>=3&&n.L<=5?Ou(n.grp):"Hardware"});Ne.forEach((n,e)=>{n.i=e,n.nodes=[],n.ph=/^\[.*\]$/.test(n.n.trim())});Ce.forEach(n=>{n.apps&&(n.apps=n.apps.filter(e=>!Ne[e].ph))});Ce.forEach(n=>n.appNames=(n.apps||[]).map(e=>Ne[e].n));Ce.forEach(n=>{n.L===3&&n.grp&&n.grp[0]==="A"&&Ne[+n.grp.slice(1)].ph&&(n.grp=n.apps.length?"A"+n.apps[0]:"U:"+(n.appc&&!/^\[/.test(n.appc)?n.appc:n.role||"Unmapped").slice(0,40))});Ce.forEach(n=>{n.host!=null&&(n.grp=Ce[n.host].grp)});Ce.forEach(n=>{n.grpName=n.L>=3&&n.L<=5?Ou(n.grp):"Hardware"});Ce.forEach(n=>(n.apps||[]).forEach(e=>Ne[e].nodes.push(n.i)));var Jr=864e5,Cn=n=>Date.parse(n+"T00:00:00Z"),qt=mn,nc=Cn("2023-10-01"),ic=Cn("2028-12-31");function Vp(n,e){return n.born>e?"future":n.died&&n.died<=e?"gone":n.died&&Cn(n.died)-Cn(e)<=120*Jr?"ending":"live"}function go(n,e){return n.died&&n.died<=e?"gone":n.died&&Cn(n.died)-Cn(e)<=120*Jr?"ending":"live"}var Lt=n=>new Date(Cn(n)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),gc=n=>new Date(n).toISOString().slice(0,10),yt=[];yt.push({d:Uu,title:Zn.baseLabel,kind:"base",note:Zn.baseNote});var sc={};Ce.forEach(n=>{if(n.born>Uu&&n.born<mn){let e=n.born;sc[e]=(sc[e]||0)+1}});Object.keys(sc).sort().forEach(n=>yt.push({d:n,title:sc[n]+" new components",kind:"src",note:Zn.commissionNote}));Ie.miles.forEach(n=>{n.d<mn&&n.st==="sourced"&&yt.push({d:n.d,title:n.tx.split("\u2014")[0].trim(),kind:"src",note:n.tx})});yt.push({d:mn,title:Zn.nowLabel,kind:"now",note:Zn.nowNote});var rc={};Ie.miles.forEach(n=>{n.d>mn&&(rc[n.d]=rc[n.d]||[]).push(n)});Object.keys(rc).sort().forEach(n=>{let e=rc[n];yt.push({d:n,title:e.map(t=>t.tx.split(";")[0]).join(" \xB7 ").slice(0,120),kind:e.some(t=>t.st==="sourced")?"src":"prop",note:e.map(t=>t.tx).join(" | ")})});Ce.forEach(n=>{n.died&&n.died>mn&&!yt.find(e=>e.d===n.died)&&yt.push({d:n.died,title:"Old equipment stops",kind:"prop",note:n.dsrc})});yt.sort((n,e)=>n.d<e.d?-1:1);for(let n=yt.length-1;n>0;n--)yt[n].d===yt[n-1].d&&(yt[n-1].title+=" \xB7 "+yt[n].title,yt[n].kind==="now"&&(yt[n-1].kind="now"),yt.splice(n,1));function qb(n,e){let t={live:0,phys:0,virt:0,cloud:0,db:0,ending:0,gone:0,born:0,died:0,apps:0,appsGone:0,lpar:0,frames:0};return Ce.forEach(i=>{let s=Vp(i,n);i.L<=3?((s==="live"||s==="ending")&&(t.live++,i.L===2?t.phys++:i.t==="cloud_resource"?t.cloud++:t.virt++,i.t==="lpar"&&t.lpar++,i.t==="frame"&&t.frames++),s==="ending"&&t.ending++,e&&(i.born>e&&i.born<=n&&t.born++,i.died&&i.died>e&&i.died<=n&&t.died++)):i.L===4&&(s==="live"||s==="ending")&&t.db++}),Ne.forEach(i=>{if(!i.nodes.length&&!i.died)return;go(i,n)!=="gone"?t.apps++:t.appsGone++}),t}var yc=[["layerName","Layer"],["bizN","Business"],["decLabel","Decision"],["tstate","Status on this date"],["envN","Environment"],["typeLabel","Type"],["siteName","Site"],["trN","Change step"],["grpName","Application"]],Yb={live:"In use",ending:"Stops in 120 days",gone:"Stopped",future:"Planned"},Un={};yc.forEach(([n])=>Un[n]=new Set);var ac="";function Gp(){Ce.forEach(n=>{n._st=Vp(n,qt),n.tstate=Yb[n._st]})}Gp();var xc=n=>{for(let[e]of yc)if(Un[e].size&&!Un[e].has(n[e]))return!1;if(ac){let e=(n.n+" "+(n.ip||"")+" "+(n.appc||"")+" "+n.appNames.join(" ")+" "+(n.os||"")+" "+(n.model||"")+" "+(n.sn||"")+" "+n.grpName+" "+(n.cl||"")+" "+n.siteName+" "+(n.ver||"")).toLowerCase();for(let t of ac.split(/\s+/))if(t&&!e.includes(t))return!1}return!0},us=Ce.map(xc),Fu=!0,ze={orange:16751211,gold:16767392,teal:5232322,blue:7128319,purple:11770879,red:16739198,green:8118432,amber:16757844,pink:16749750,grey:11121894,dim:4867472};Ie.BU&&(Ie.BU={"Shops and online":"#FF9A6B",Logistics:"#4FD6C2","Finance and treasury":"#6CC4FF",People:"#B39BFF","Electric vehicles":"#8BE08A","AI and data":"#FFB454","Group technology":"#FF94B6"});var ao={dec:{label:"Decision",key:n=>n.decLabel,map:{Keep:ze.green,Move:ze.blue,Stop:ze.red}},time:{label:"Status at date",key:n=>n.tstate,map:{"In use":ze.teal,"Stops in 120 days":ze.amber,Stopped:ze.red,Planned:ze.dim}},layer:{label:"Layer",key:n=>n.layerName,map:Object.fromEntries(vi.map(n=>["L"+n[0]+" "+n[1],parseInt(n[2].slice(1),16)]))},env:{label:"Environment",key:n=>n.envN,map:{Prod:ze.orange,DR:ze.purple,UAT:ze.green,Dev:ze.blue}},biz:{label:"Business",key:n=>n.bizN,map:Object.fromEntries(Object.entries(Ie.BU||{}).map(([n,e])=>[n,parseInt(e.slice(1),16)]).concat([["Unspecified",8358560]]))}},vc="biz",qs=n=>{let e=ao[vc];return e.map[e.key(n)]??ze.grey},ms=n=>"#"+n.toString(16).padStart(6,"0"),Wp=n=>({release:ze.red,retain:ze.green,migrate:ze.blue})[n.dec]??ze.gold,jb=document.getElementById("stage"),Xt=new zr({antialias:!0,powerPreference:"high-performance"});Xt.setPixelRatio(Math.min(devicePixelRatio,Bn?1.4:1.75));Xt.setSize(innerWidth,innerHeight);Xt.toneMapping=Hl;Xt.toneMappingExposure=1.12;Xt.shadowMap.enabled=!0;jb.appendChild(Xt.domElement);var Bu=new Yl({element:document.getElementById("labels")});Bu.setSize(innerWidth,innerHeight);var We=new en(45,innerWidth/innerHeight,.05,6e3),De=new ql(We,Xt.domElement);De.enableDamping=!0;De.dampingFactor=.07;De.zoomToCursor=!0;var $t={scene:new gi,camera:We},Qt={},oc={render(){Xt.render($t.scene,$t.camera)},setSize(){}};addEventListener("resize",()=>{We.aspect=innerWidth/innerHeight,We.updateProjectionMatrix(),Xt.setSize(innerWidth,innerHeight),oc.setSize(innerWidth,innerHeight),Bu.setSize(innerWidth,innerHeight),window.tmResize&&tmResize()});var Zb=new zl,pt=0,Ys=[];function Pn(n,e,t){Ys.push({t0:pt,dur:n,fn:e,done:t})}var an=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Gt(n,e,t,i){let s=document.createElement("div");s.className="lbl "+e,s.innerHTML=n;let r=new ja(s);return r.position.copy(i||new T),t.add(r),r}var yo=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Xn(n)})(),Kn=class{constructor(e,t){this.paths=[],this.geo=new ft,this.size=t,this.scene=e}add(e,t,i=3,s=.25,r=1,a=null){for(let o=0;o<i;o++)this.paths.push({curve:e,c:new Se(t),t:Math.random(),sp:s*(.7+Math.random()*.6)/r,dim:!1,tag:a})}build(){let e=Math.max(1,this.paths.length);this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.geo.setAttribute("position",new Ft(this.pos,3)),this.geo.setAttribute("color",new Ft(this.col,3)),this.pts=new Is(this.geo,new os({size:this.size,map:yo,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Nt,toneMapped:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}update(e){let t=new T;this.paths.forEach((i,s)=>{i.t=(i.t+e*i.sp)%1,i.curve.getPointAt(i.t,t),this.pos[s*3]=t.x,this.pos[s*3+1]=t.y,this.pos[s*3+2]=t.z;let r=i.dim?0:2.2;this.col[s*3]=i.c.r*r,this.col[s*3+1]=i.c.g*r,this.col[s*3+2]=i.c.b*r}),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},I=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);Ce.forEach(n=>{n.make="Unspecified"});var Ql=(()=>{function n(x){let b=Math.sin(x*127.1+11.7)*43758.5453;return b-Math.floor(b)}var e=new Se,t=new at,i=new bn,s=new Br,r=new T,a=new T(1,1,1);function o(){this.p=[],this.c=[],this.n=[]}o.prototype.add=function(x,b,S,P,O,E,R){x.index&&(x=x.toNonIndexed()),R=R||[0,0,0],i.setFromEuler(s.set(R[0],R[1],R[2])),x.applyMatrix4(t.compose(r.set(S,P,O),i,a)),x.computeVertexNormals();var N=x.attributes.position.array,$=x.attributes.normal.array,ee,U=E||1;for(e.setHex(b),ee=0;ee<N.length;ee++)this.p.push(N[ee]),this.n.push($[ee]);for(ee=0;ee<N.length/3;ee++)this.c.push(e.r*U,e.g*U,e.b*U);return x.dispose(),this},o.prototype.box=function(x,b,S,P,O,E,R,N,$){return this.add(new Pt(x,b,S),P,O||0,(E||0)+b/2,R||0,N,$)},o.prototype.cyl=function(x,b,S,P,O,E,R,N,$,ee){return this.add(new Yn(x,b,S,P),O,E||0,(R||0)+S/2,N||0,$,ee)},o.prototype.ball=function(x,b,S,P,O,E,R){return this.add(new za(x,R===void 0?2:R),b,S||0,P,O||0,E)},o.prototype.tor=function(x,b,S,P,O,E,R,N){return this.add(new ls(x,b,8,28),S,P||0,O,E||0,R,N)},o.prototype.geo=function(){var x=new ft;return x.setAttribute("position",new $e(this.p,3)),x.setAttribute("normal",new $e(this.n,3)),x.setAttribute("color",new $e(this.c,3)),x};var l=16642268,c=13220056,h=2894443,d=1776978,u=16757844,f=16744299,g=5232322,y=7112447,p=Math.PI;function m(x,b,S,P,O,E,R,N,$){for(var ee=0;ee<O;ee++)for(var U=0;U<E;U++){var G=n(ee*7+U*13+$)>.3;x.box(b/E*.55,S/O*.5,.04,G?N:4867472,(U-(E-1)/2)*b/E,R+ee*S/O+S/O*.22,P/2+.02,G?1.9:1)}}var _={globe:function(x){x.cyl(.9,1.1,.3,20,h).ball(1,3891158,0,1.55,0,1.1,1).tor(1.35,.05,g,0,1.55,0,2.2,[p/2.4,.3,0]).tor(1.35,.05,u,0,1.55,0,2,[p/1.7,-.4,0])},mast:function(x){x.cyl(1,1.1,.3,6,h).cyl(.1,.3,3,6,l,0,.3).ball(.2,f,0,3.5,0,2.6,1),[.7,1.4,2.1].forEach(function(b,S){x.box(1.5-S*.35,.09,.09,c,0,.6+b)}),x.tor(.55,.05,g,0,3,0,2,[p/2,0,0]).tor(.95,.04,g,0,3,0,1.6,[p/2,0,0])},bridge:function(x){x.box(3.2,.16,.8,l,0,1).box(.26,2.5,.9,h,-1).box(.26,2.5,.9,h,1);for(var b=-4;b<5;b++)x.box(.05,.8-Math.cos(b/4*p)*.35,.05,c,b*.37,1.1);x.box(3.2,.08,.16,g,0,1.17,0,2.2)},cells:function(x){[[0,0],[.95,.55],[-.95,.55],[.95,-.55],[-.95,-.55],[0,1.1],[0,-1.1]].forEach(function(b,S){var P=.5+n(S)*.9;x.cyl(.5,.5,P,6,S?h:4869048,b[0],0,b[1]).cyl(.36,.36,.07,6,S%2?g:y,b[0],P,b[1],2)})},key:function(x){x.cyl(1,1.1,.3,20,h).tor(.55,.16,u,0,2.5,0,1.3).box(.26,1.6,.22,u,0,.45,0,1.2).box(.5,.2,.2,u,.3,.6,0,1.2).box(.4,.2,.2,u,.25,1,0,1.2)},shield:function(x){x.cyl(1,1.1,.3,20,h);var b=new Ns;b.moveTo(-.95,1),b.lineTo(0,1.25),b.lineTo(.95,1),b.quadraticCurveTo(.95,-.5,0,-1.2),b.quadraticCurveTo(-.95,-.5,-.95,1),x.add(new Os(b,{depth:.24,bevelEnabled:!1,curveSegments:8}),11770879,0,1.75,-.12,1.1),x.ball(.32,l,0,1.85,.16,2.4,1)},vault:function(x){x.box(2.2,2,1.7,3882900).box(1.9,1.7,.1,c,0,.15,.86).tor(.5,.09,u,0,1,.98,1.7).box(.9,.1,.1,u,0,.95,1,1.6).box(.1,.9,.1,u,0,.55,1,1.6)},lock:function(x){x.cyl(1,1.1,.3,20,h).box(1.5,1.2,.7,l,0,.4).tor(.48,.12,c,0,1.65,0,1).cyl(.16,.16,.1,12,f,0,1,.36,1.8,[p/2,0,0])},rack:function(x){[-.85,0,.85].forEach(function(b,S){x.box(.72,2.3,1.2,d,b);for(var P=0;P<6;P++)x.box(.52,.1,.04,n(P+S*9)>.35?g:u,b,.25+P*.34,.61,2.2)}),x.box(2.7,.12,1.4,4869048,0,2.3)},gpu:function(x){[-.6,.6].forEach(function(b,S){x.box(1.05,2.6-S*.5,1.3,d,b);for(var P=0;P<5-S;P++)x.box(.8,.24,.04,P%2?16744360:11770879,b,.22+P*.47,.66,2.2)}),x.cyl(.35,.35,.1,16,u,-.6,2.6,0,2)},stream:function(x){for(var b=0;b<3;b++)x.cyl(.26,.26,3,12,[g,y,11770879][b],0,.35+b*.62-1.5+.3,(b-1)*.5,1.25,[0,0,p/2]);x.box(.25,2.3,1.8,h,-1.35).box(.25,2.3,1.8,h,1.35)},edge:function(x){x.box(1.9,.8,1.3,3882900).box(1.5,.1,.05,g,0,.35,.67,2.2).cyl(.05,.05,1.2,6,l,-.7,.8).cyl(.05,.05,1.2,6,l,.7,.8).ball(.13,f,-.7,2.05,0,2.4,1).ball(.13,f,.7,2.05,0,2.4,1)},drum:function(x){for(var b=0;b<3;b++)x.cyl(1.05,1.05,.58,28,b%2?4869048:3882900,0,b*.74).cyl(1.07,1.07,.08,28,4633855,0,b*.74+.56,0,2)},lake:function(x){x.cyl(1.6,1.4,.5,26,15124896).cyl(1.38,1.38,.08,26,3117024,0,.48,0,1.5).tor(.6,.04,l,.2,.6,.1,1.6,[p/2,0,0]).tor(1,.04,l,.1,.6,.1,1.3,[p/2,0,0]).cyl(.08,.08,1.5,8,g,.2,.5,.1,2)},crystal:function(x){x.cyl(1,1.15,.3,6,h),[[0,0,1.15],[.6,.3,.6],[-.55,.35,.7],[.1,-.6,.55]].forEach(function(b,S){x.add(new Ha(b[2]*.72).scale(.72,1.5,.72),[11770879,16744360,g,u][S],b[0],.3+b[2],b[1],1.5)})},disc:function(x){x.cyl(1.25,1.35,.26,30,h);for(var b=0;b<4;b++)x.cyl(1.05-b*.1,1.05-b*.1,.24,30,[g,3844252,g,l][b],0,.4+b*.42,0,b===3?1.6:1.15)},ring:function(x){x.cyl(1.1,1.25,.28,24,h).tor(1,.17,11770879,0,1.6,0,1.25).tor(.66,.05,l,0,1.6,0,2.2).ball(.26,u,0,1.6,0,2.6,1).box(1,.22,.3,c,-1.35,1.49).box(1,.22,.3,c,1.35,1.49)},app:function(x){x.box(2.2,1.9,1.7,16173522).box(2.3,.34,1.8,16744360,0,1.9,0,1.15),[-.8,-.5,-.2].forEach(function(b){x.ball(.09,l,b,2.07,.93,1.8,1)}),m(x,1.9,1.5,1.7,3,4,.2,u,3)},core:function(x){x.box(2.5,.4,2.1,h).box(2.1,1.5,1.7,16173522,0,.4).box(1.5,.9,1.2,l,0,1.9),m(x,1.8,1.2,1.7,3,5,.55,u,5),x.box(1.5,.1,1.24,16744360,0,2.72,0,2)},agent:function(x){x.cyl(1.1,1.25,.35,24,h).ball(.78,16744360,0,1.7,0,1.4).tor(1.25,.06,u,0,1.7,0,2.2,[p/2.3,0,.2]).ball(.2,l,1.2,1.85,.3,2.6,1).ball(.17,g,-1.1,1.5,.5,2.6,1).ball(.15,11770879,.1,1.9,-1.2,2.6,1)},phone:function(x){x.cyl(1,1.1,.2,20,h).box(1.25,2.5,.2,d,0,.2,0,1,[-.18,0,0]).box(1.08,2.2,.04,16763296,0,.36,.12,1.3,[-.18,0,0]),[[-.27,1.75],[.27,1.75],[-.27,1.2],[.27,1.2]].forEach(function(b,S){x.box(.4,.4,.06,[f,g,y,u][S],b[0],b[1],.32-b[1]*.16,1.5,[-.18,0,0])})},laptop:function(x){x.box(2.6,.16,1.7,c,0,0,.3).box(2.6,1.7,.12,d,0,.14,-.55,1,[-.16,0,0]).box(2.35,1.45,.04,16763296,0,.26,-.47,1.35,[-.16,0,0]).box(.9,.5,.06,f,-.5,.9,-.5,1.5,[-.16,0,0]).box(.7,.5,.06,g,.55,.9,-.5,1.4,[-.16,0,0])},till:function(x){x.box(2,.8,1.4,5980044).box(1.5,1,.14,d,0,.9,-.1,1,[-.35,0,0]).box(1.3,.8,.04,g,0,1,.02,1.5,[-.35,0,0]).box(.6,.1,.7,l,.9,.8,.3).box(.4,.6,.02,l,-.6,.8,.55,1.2,[-.3,0,0])},gate:function(x){x.box(.5,2.4,.7,l,-1.1).box(.5,2.4,.7,l,1.1).box(3,.45,.8,16751211,0,2.4,0,1.15).box(1.6,2.2,.06,16763296,0,.05,0,.9).box(1.5,.1,.1,g,0,1.1,.1,2.2)},chat:function(x){x.cyl(1,1.1,.25,20,h).add(new za(1,2).scale(1.25,.9,.7),l,0,1.75,0,1.1).add(new Ol(.3,.7,4),l,-.6,.85,0,1.1,[p,0,-.4]),[-.5,0,.5].forEach(function(b,S){x.ball(.15,[f,u,g][S],b,1.75,.68,2,1)})},cap:function(x){x.cyl(1.35,1.5,.4,6,6966671).cyl(1.05,1.05,.5,6,16764815,0,.4,0,1.1).cyl(.62,.62,.5,6,u,0,.9,0,1.35).add(new Ha(.42),l,0,2.1,0,2)},hq:function(x){x.box(2.4,.4,2,6966671).box(1.3,3.6,1.2,l,-.3,.4).box(.9,2.3,1.1,c,.8,.4);for(var b=0;b<7;b++)x.box(1.1,.16,.04,u,-.3,.7+b*.46,.62,1.9);x.cyl(.04,.04,.9,6,l,-.3,4)},shop:function(x){x.box(2.7,1.8,1.7,l).box(2.9,.28,2,f,0,1.75,0,1.15).box(1,1,.05,u,-.7,.3,.87,1.9).box(1,1,.05,u,.7,.3,.87,1.9).box(1.6,.4,.1,u,0,2.1,.8,1.7)},barn:function(x){x.box(3,1.3,2,c).add(new Yn(1.02,1.02,3,16,1,!1,0,p),15306603,0,1.3,0,1,[0,0,p/2]),[-.95,0,.95].forEach(function(b){x.box(.66,.9,.05,5980044,b,.05,1.02).box(.66,.07,.07,g,b,1,1.02,2)})},office:function(x){x.box(2,2.6,1.5,14923721),m(x,1.8,2.3,1.5,5,4,.15,u,8),x.box(2.15,.16,1.65,l,0,2.6)},plant:function(x){x.box(2.8,1.2,1.8,c),[-.9,0,.9].forEach(function(b){x.add(new Yn(.55,.55,1.8,3),15306603,b,1.4,0,1,[p/2,0,0])}),x.cyl(.18,.24,2.4,10,l,1.1,.8,-.6).box(1.1,.3,.5,g,-.6,.05,1.25,1.4).box(.6,.25,.46,l,-.6,.35,1.25)},dome:function(x){x.cyl(1.3,1.4,.5,24,6966671).add(new li(1.15,20,10,0,p*2,0,p/2),10467071,0,.5,0,1.1).cyl(.05,.05,1,6,l,0,1.6).ball(.14,g,0,2.65,0,2.6,1)},crane:function(x){x.box(2.6,.3,1.9,6966671).box(1.2,.9,1.2,l,.4,.3).box(1.2,.07,1.22,u,.4,1.2,0,1.8).box(.8,.6,.8,u,.4,1.9,0,1.3).box(.2,3.4,.2,u,-.9,.3).box(2.3,.16,.16,u,.05,3.6).cyl(.02,.02,1.1,4,l,.4,2.5)}};_.cloud=x=>{x.cyl(1.25,1.4,.3,28,h).ball(.72,l,0,1.35,0,1.05,2).ball(.52,l,-.75,1.15,0,1.05,2).ball(.56,l,.75,1.18,0,1.05,2).ball(.4,c,.3,1.05,.5,1.05,2).tor(1.3,.05,g,0,.32,0,2.2,[p/2,0,0])},_.server=x=>{x.box(2.4,.95,1.8,d).box(2.5,.14,1.9,4869048,0,.95);for(let b=0;b<4;b++)x.box(.4,.5,.05,b%2?g:u,-.85+b*.56,.2,.92,2.2)},_.people=x=>{x.cyl(1.3,1.45,.26,28,h),[[-.62,.2,8211504,g],[.62,.2,16767418,16749750],[0,-.45,13011548,u]].forEach(b=>x.cyl(.2,.42,1.05,14,b[3],b[0],.26,b[1],1.05).ball(.33,b[2],b[0],1.62,b[1],1.1,2))},_.policy=x=>{x.cyl(1,1.1,.3,20,h).box(1.5,1.9,.16,l,0,.4,0,1,[-.12,0,0]),[0,1,2].forEach(b=>x.box(1,.12,.06,[f,g,y][b],0,1.7-b*.42,.02+b*.05,1.5,[-.12,0,0]))},_.siren=x=>{x.cyl(1.3,1.5,.5,28,h).cyl(.95,1.05,.4,28,c,0,.5).add(new li(.8,22,12,0,p*2,0,p/2),f,0,.9,0,1.5).tor(1.5,.06,f,0,.6,0,2.2,[p/2,0,0]).tor(1.12,.05,u,0,1.5,0,2,[p/2,0,0])},_.idring=x=>{x.cyl(1.2,1.35,.3,28,h).tor(1.3,.13,u,0,1.9,0,1.5).tor(.42,.14,u,0,2.3,0,1.3).box(.22,1.15,.2,u,0,.95,0,1.3).box(.42,.17,.18,u,.25,1.05,0,1.3).box(.34,.17,.18,u,.21,1.4,0,1.3)},_.wall=x=>{for(let b=0;b<4;b++)for(let S=0;S<4;S++)x.box(.62,.4,.5,(S+b)%3?16751211:16756874,-1.02+S*.68+(b%2?.16:-.08),b*.45,0,1.05);x.box(3,.1,.6,u,0,1.82,0,2)};let v={};return{Kit:o,MODEL:_,geo:x=>{if(!v[x]){let b=new o;_[x](b),v[x]=b.geo()}return v[x]},make:x=>{let b=new o;return x(b),b.geo()}}})();function Yr(n,e=1,t={}){let i=new we(Ql.geo(n).clone(),new nn(Object.assign({vertexColors:!0},t)));return i.scale.setScalar(e),i}var lc={"Mobile app":"phone","Web shop":"laptop","Store tills":"till","Partner portal":"gate","Staff copilot":"chat","Commerce platform":"app",ERP:"core","HR and payroll":"office","Payments ledger":"vault","AI agent hub":"agent","Customer and loyalty":"app","Warehouse system":"barn","Data and analytics platform":"lake","Fraud detection":"shield","Treasury settlement":"vault","Vehicle assembly control":"plant","Old finance archive":"drum","Fleet and routes":"crane","E-invoicing gateway":"stream","Service desk":"chat","Vehicle design library":"crystal"},Jb={"Shops and online":"shop",Logistics:"barn","Finance and treasury":"hq",People:"people","Electric vehicles":"plant","AI and data":"crystal","Group technology":"dome"},Kb={dc:"hq",dr:"vault",store:"shop",warehouse:"barn",office:"office",plant:"plant",cloud:"cloud"},Qb={SAAS:"cells"},$p=n=>Qb[n.id]||Kb[n.kind]||"office",eE={frame:"gpu",chassis:"rack",phost:"rack",host:"edge",lpar:"cells",vm:"server",cloud_resource:"cloud",serverless:"crystal",database:"drum",middleware:"ring",queue:"stream",cloud_service:"ring"},Xp=n=>({app:lc[n.n]||(n.id==="x:bank"?"vault":n.id==="x:tax"?"office":"app"),chip:lc[n.n]||"app",data:n.id==="cl:lake"?"lake":"drum",service:n.id==="cl:kafka"?"stream":n.id==="g:oai"?"crystal":"ring",gateway:"gate",firewall:"wall",circuit:"bridge",sase:"dome",site:"hq",directory:"key",control:n.layer==="D"?"lock":n.layer==="I"?"key":n.layer==="R"?"mast":"shield",sign:"policy",identity:"idring",siem:"siren",internet:"globe",users:"people"})[n.k]||"app",Za={},cs=null;function qp(n){if(Za[n]!==void 0)return Za[n];try{cs||(cs=new zr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),cs.setSize(176,176,!1),cs.toneMapping=Hl,cs.toneMappingExposure=1.12,cs.setClearColor(0,0));let e=new gi;ku(e);let t=Yr(n),i=new hn().setFromObject(t),s=i.getCenter(new T),r=i.getSize(new T);t.position.sub(s),t.rotation.y=0;let a=new vt;a.add(t),a.rotation.y=-.5,e.add(a);let o=new en(26,1,.1,60),l=Math.max(r.x,r.y,r.z*.9)*2.75;o.position.set(0,l*.42,l*.92),o.lookAt(0,0,0),cs.render(e,o),Za[n]=cs.domElement.toDataURL("image/png")}catch{Za[n]=""}return Za[n]}var na=(n,e="")=>{let t=qp(n);return t?`<img class="mpic ${e}" src="${t}" alt="" width="88" height="88">`:""};function ku(n){n.add(new Xa(13620991,3811960,1.7));let e=new zs(16768176,2.6);e.position.set(-30,60,40),n.add(e);let t=new zs(9403391,1.6);return t.position.set(40,10,-40),n.add(t),e}var zu=(()=>{let n=document.createElement("canvas");n.width=1024,n.height=640;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,640);t.addColorStop(0,"#0c1240"),t.addColorStop(.4,"#1f2164"),t.addColorStop(.72,"#332a78"),t.addColorStop(1,"#151546"),e.fillStyle=t,e.fillRect(0,0,1024,640),[[560,330,430,"rgba(106,74,190,.55)"],[860,560,360,"rgba(170,84,150,.28)"],[180,140,330,"rgba(60,84,200,.30)"]].forEach(([s,r,a,o])=>{t=e.createRadialGradient(s,r,0,s,r,a),t.addColorStop(0,o),t.addColorStop(1,"rgba(20,20,80,0)"),e.fillStyle=t,e.fillRect(0,0,1024,640)});let i=new Xn(n);return i.colorSpace=Mt,i})();function Yp(n,e,t,i){let s=new Float32Array(i*3),r=new Float32Array(i*3),a=new Se;for(let c=0;c<i;c++){let h=new T().randomDirection().multiplyScalar(e*(.6+Math.random()*.6));s.set([h.x,Math.abs(h.y)*.9-e*.2,h.z],c*3),a.setHex([16757844,9413887,16749750,16777215][c%4]),r.set([a.r,a.g,a.b],c*3)}let o=new ft;o.setAttribute("position",new Ft(s,3)),o.setAttribute("color",new Ft(r,3));let l=new Is(o,new os({size:3.4*Math.min(devicePixelRatio,1.75),sizeAttenuation:!1,map:yo,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:Nt,fog:!1}));return n.add(l),l}var jp={t:{value:0}};function Zp(n,e,t,i,s){let r=new we(new Ds(64,72),new An({transparent:!0,depthWrite:!1,blending:Nt,uniforms:jp,vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t;varying vec2 v;void main(){float r=length(v),f=fract(r*.085-t*.12),l=pow(f,14.)+.25*pow(fract(r*.34),24.);float a=l*smoothstep(64.,10.,r)*smoothstep(2.,12.,r);gl_FragColor=vec4(mix(vec3(.42,.52,1.),vec3(1.,.55,.6),r/64.),a*.6);}"}));return r.rotation.x=-Math.PI/2,r.scale.setScalar(s/64),r.position.set(e,t,i),n.add(r),r}var tE=(()=>{let n=[],e=[];for(let i=0;i<=40;i++)if(n.push(i/40,-1,i/40,1),i<40){let s=i*2;e.push(s,s+1,s+2,s+1,s+3,s+2)}let t=new ft;return t.setAttribute("k",new $e(n,2)),t.setAttribute("position",new $e(new Float32Array(n.length/2*3),3)),t.setIndex(e),t})(),Jp={value:0},nE="uniform vec3 a,b,c0,c1;uniform float w;attribute vec2 k;varying vec2 v;vec3 bz(float t){float s=1.-t;return s*s*s*a+3.*s*s*t*c0+3.*s*t*t*c1+t*t*t*b;}void main(){v=k;vec4 p=viewMatrix*vec4(bz(k.x),1.),q=viewMatrix*vec4(bz(k.x+.012),1.);vec2 d=normalize(q.xy-p.xy+1e-5);p.xy+=vec2(-d.y,d.x)*k.y*w;gl_Position=projectionMatrix*p;}",iE="uniform vec3 ca,cb;uniform float o,t,h,s,g;varying vec2 v;void main(){float e=abs(v.y),core=smoothstep(.2,.0,e),halo=pow(1.-e,3.);if(v.x>g)discard;float f=fract(v.x*1.5-t*s+h),p=pow(f,16.),head=smoothstep(.985,1.,f);vec3 c=mix(ca,cb,v.x);float al=core*.75+halo*.2+p*(core*1.8+halo*1.1);gl_FragColor=vec4(c*(.9+p*1.4)+head*.0,al*o);}";function Gs(n,e,t,i,s,r,a){let o={a:{value:n.clone()},b:{value:e.clone()},c0:{value:n.clone().lerp(e,.3)},c1:{value:n.clone().lerp(e,.7)},w:{value:s},ca:{value:new Se(t)},cb:{value:new Se(i)},o:{value:r},t:Jp,h:{value:Math.random()},s:{value:.18+Math.random()*.1},g:{value:1.01}};o.c0.value.y+=a||0,o.c1.value.y+=a||0;let l=new An({uniforms:o,vertexShader:nE,fragmentShader:iE,transparent:!0,depthWrite:!1,side:zt,blending:Nt});l.opacity=r;let c=new we(tE.clone(),l);return c.frustumCulled=!1,c.renderOrder=5,c.raycast=()=>{},c.onBeforeRender=()=>{o.o.value=l.opacity},c}function Ka(n,e,t){let i=new Ns,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function sE(n,e,t,i){let s=n>30?14:44,r=document.createElement("canvas");r.width=Math.min(2048,Math.round(n*s*2)),r.height=Math.max(32,Math.round(r.width*e/n));let a=r.getContext("2d"),o=r.width/n,l=a.createRadialGradient(r.width/2,r.height/2,0,r.width/2,r.height/2,r.width*.55);l.addColorStop(0,t+"66"),l.addColorStop(1,t+"14"),a.fillStyle=l,a.fillRect(0,0,r.width,r.height),a.strokeStyle=t,a.globalAlpha=.2,a.lineWidth=1.5;for(let h=i;h<n;h+=i)a.beginPath(),a.moveTo(h*o,0),a.lineTo(h*o,r.height),a.stroke();for(let h=i;h<e;h+=i)a.beginPath(),a.moveTo(0,h*o),a.lineTo(r.width,h*o),a.stroke();let c=new Xn(r);return c.colorSpace=Mt,c.anisotropy=8,c}function Au(n,e,t,i={}){let s=new vt,r=i.th||.1,a=Math.min(i.q||.45,n*.2,e*.2),o=new Se(t),l=i.op??.8,c=new we(new Os(Ka(n,e,a),{depth:r,bevelEnabled:!1,curveSegments:8}).rotateX(-Math.PI/2).translate(0,-r,0),new qe({color:new Se(1382223).lerp(o,i.mix??.13),transparent:!0,opacity:l,toneMapped:!1,depthWrite:l>.7})),h=new we(new Bl(Ka(n-.02,e-.02,a),8).rotateX(-Math.PI/2).translate(0,.004,0),new qe({map:sE(n,e,"#"+o.getHexString(),i.cell||.5),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));{let f=h.geometry.attributes.position,g=h.geometry.attributes.uv;for(let y=0;y<f.count;y++)g.setXY(y,f.getX(y)/n+.5,.5-f.getZ(y)/e)}let d=Ka(n+(i.rim||.07),e+(i.rim||.07),a+.03);d.holes.push(Ka(n-.02,e-.02,a));let u=new we(new Os(d,{depth:r*.6,bevelEnabled:!1,curveSegments:8}).rotateX(-Math.PI/2).translate(0,-r*.75,0),new qe({color:o,transparent:!0,toneMapped:!1}));return c.raycast=h.raycast=u.raycast=()=>{},h.renderOrder=1,s.add(c,h,u),s.userData={slab:c,top:h,rim:u},s}var _t=100,It=new gi;It.background=zu;var Qn=(n,e,t=_t)=>{let i=(90-n)*Math.PI/180,s=(e+180)*Math.PI/180;return new T(-t*Math.sin(i)*Math.cos(s),t*Math.cos(i),t*Math.sin(i)*Math.sin(s))};{let e=new Float32Array(5400);for(let i=0;i<1800;i++){let s=new T().randomDirection().multiplyScalar(1400+Math.random()*1600);e.set([s.x,s.y,s.z],i*3)}let t=new ft;t.setAttribute("position",new Ft(e,3)),It.add(new Is(t,new os({size:9,color:13223167,map:yo,transparent:!0,opacity:.7,depthWrite:!1})))}It.add(new Xa(13620991,3811960,1.6));var Kp=new zs(16768176,2.1);Kp.position.set(-300,260,300);It.add(Kp);var Qp=new zs(9403391,1.5);Qp.position.set(300,60,-200);It.add(Qp);var xo=document.createElement("canvas");xo.width=4096;xo.height=2048;var At=xo.getContext("2d");{let n=At.createLinearGradient(0,0,0,2048);n.addColorStop(0,"#2b3068"),n.addColorStop(.35,"#333a78"),n.addColorStop(.6,"#3b3a78"),n.addColorStop(1,"#2b3068"),At.fillStyle=n,At.fillRect(0,0,4096,2048),At.strokeStyle="rgba(120,160,220,.08)",At.lineWidth=1.5;for(let s=-180;s<=180;s+=15){let r=(s+180)/360*4096;At.beginPath(),At.moveTo(r,0),At.lineTo(r,2048),At.stroke()}for(let s=-75;s<=75;s+=15){let r=(90-s)/180*2048;At.beginPath(),At.moveTo(0,r),At.lineTo(4096,r),At.stroke()}let e=([s,r])=>[(s+180)/360*4096,(90-r)/180*2048];At.beginPath(),Ie.world.forEach(([s,r])=>r.forEach(a=>a.forEach(o=>{let l=null;o.forEach((c,h)=>{let[d,u]=e(c);h===0||Math.abs(d-l)>2e3?At.moveTo(d,u):At.lineTo(d,u),l=d})})));let i=At.createLinearGradient(0,0,0,2048);i.addColorStop(0,"#5a5fc4"),i.addColorStop(.25,"#6a63cc"),i.addColorStop(.38,"#7f68c6"),i.addColorStop(.5,"#9a6fb8"),i.addColorStop(.62,"#a874a8"),i.addColorStop(1,"#5a5fc4"),At.fillStyle=i,At.fill("evenodd"),em=At.getImageData(0,0,4096,2048).data,At.strokeStyle="rgba(38,34,110,.55)",At.lineWidth=1.6,At.stroke()}var em,Hu=new Xn(xo);Hu.colorSpace=Mt;Hu.anisotropy=8;var _c=document.createElement("canvas");_c.width=2048;_c.height=1024;{let n=_c.getContext("2d");n.drawImage(xo,0,0,2048,1024),n.globalCompositeOperation="multiply",n.fillStyle="#8f9ce0",n.fillRect(0,0,2048,1024)}var tm=new we(new li(_t,160,120),new nn({map:Hu,emissive:16777215,emissiveMap:new Xn(_c),emissiveIntensity:.05}));It.add(tm);It.add(new we(new li(_t*1.12,96,64),new An({transparent:!0,side:tn,blending:Nt,depthWrite:!1,vertexShader:"varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vP=mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vN;varying vec3 vP;void main(){float d=-dot(vN,normalize(-vP));float i=pow(clamp(d*2.2,0.,1.),4.0);gl_FragColor=vec4(mix(vec3(0.62,0.5,1.0),vec3(1.0,0.55,0.7),0.35)*i*0.5,1.);}"})));{let n=[];for(let t=-84;t<=84;t+=.9){let i=.9/Math.max(.2,Math.cos(t*Math.PI/180));for(let s=-180;s<180;s+=i){let r=(s+180)/360*4096|0,o=(((90-t)/180*2048|0)*4096+r)*4;if(em[o]>70){let l=Qn(t,s,_t+.25);n.push(l.x,l.y,l.z)}}}let e=new ft;e.setAttribute("position",new $e(n,3)),It.add(new Is(e,new os({size:.5,color:16773592,map:yo,transparent:!0,opacity:.55,depthWrite:!1,blending:Nt})))}var nm=new vt;It.add(nm);var im=new vt;It.add(im);var js=new Kn(It,1.4),sm={dc:ze.amber,dr:ze.purple,store:ze.orange,warehouse:ze.teal,office:ze.pink,plant:ze.green,cloud:ze.blue},gs={},rE=new Fs(.6,.75,48);Object.values(ht).forEach(n=>{let e=Qn(n.lat,n.lon,1),t=Qn(n.lat,n.lon,_t+.05),i=new vt;i.position.copy(t),i.lookAt(t.clone().multiplyScalar(2)),nm.add(i);let s=sm[n.kind]||ze.blue,r=new we(new Yn(.09,.09,1,10,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new qe({color:s,transparent:!0,opacity:.85,toneMapped:!1}));i.add(r);let a=new Rl(new Pa({map:yo,color:s,transparent:!0,depthWrite:!1,blending:Nt,toneMapped:!1}));i.add(a);let o=[0,1,2].map(u=>{let f=new we(rE,new qe({color:s,transparent:!0,side:zt,depthWrite:!1,toneMapped:!1}));return f.userData.ph=u/3,i.add(f),f}),l=new we(new li(1,8,8),new qe({visible:!1}));l.userData.site=n.id,i.add(l);let c=new vt;{let u=new we(new Yn(1.75,1.9,.3,36),new nn({color:3422106}));u.position.y=-.15;let f=new we(new ls(1.8,.09,8,44).rotateX(Math.PI/2),new qe({color:s,toneMapped:!1}));c.add(u,f,Yr($p(n))),c.rotation.x=.72}let h=new vt;h.add(c),i.add(h),r.visible=!1;let d=Gt(`${I(Bn?n.short:n.name)}<em>0</em>`,"site",i,new T(0,0,1));d.center.set(...{DXB1:[-.06,.9],AUH1:[-.06,-.35],MEC1:[1.06,-.7],RUH1:[1.06,.6],LON1:[1.06,1.1],FRA1:[1.06,-.5],EUC1:[-.06,.9],SAAS:[.6,2.1],SIN1:[.5,1.4]}[n.id]||[.5,.5]),d.element.addEventListener("click",()=>Tn(n.id)),gs[n.id]={off:{DXB1:[-3.5,2.6],AUH1:[-3.2,-4.4],MEC1:[4.2,-2.6],EUC1:[-4.6,3.4],FRA1:[-1.2,-3.6],LON1:[3.6,.2],SAAS:[2.4,6.4]}[n.id],st:n,g:i,mo:c,spin:h,beam:r,head:a,rings:o,hit:l,lb:d,n:e,col:s,count:0,h:1}});var bu=Qn(ht[Zr].lat,ht[Ie.HO||Zr].lon,_t),rm=[];Object.values(ht).forEach(n=>{if(n.id===Zr)return;let e=Qn(n.lat,n.lon,_t),t=bu.distanceTo(e);if(t<.05)return;let i=bu.clone().add(e).multiplyScalar(.5).normalize().multiplyScalar(_t+Math.max(1.2,t*.32)),s=new Rn(bu.clone().multiplyScalar(1.002),i,e.clone().multiplyScalar(1.002)),r=sm[n.kind]||ze.gold,a=n.kind==="dr"||n.kind==="cloud"?.05:.022,o=new we(new En(s,48,a,6),new qe({color:r,transparent:!0,opacity:.55,toneMapped:!1,blending:Nt,depthWrite:!1}));im.add(o);let l=js.paths.length;js.add(s,r,n.kind==="dr"||n.kind==="cloud"?6:2,.4,Math.max(.4,t/10)),rm.push({st:n,line:o,pk:l,n:js.paths.length-l})});js.build();function Vu(){let n={};Ce.forEach((e,t)=>{us[t]&&e.L<=3&&(e._st==="live"||e._st==="ending")&&(n[e.site]=(n[e.site]||0)+1)}),Object.values(gs).forEach(e=>{e.count=n[e.st.id]||0,e.lb.element.querySelector("em").textContent=e.count;let t=e.count>0;e.beam.material.opacity=t?.9:.12,e.head.material.opacity=t?.5:.1,e.rings.forEach(i=>i.visible=t),e.h=t?1.2+Math.log2(e.count+1)*1.6:.6}),rm.forEach(e=>{let t=(n[e.st.id]||0)>0;e.line.material.opacity=t?.55:.04;for(let i=0;i<e.n;i++)js.paths[e.pk+i].dim=!t})}var Ru=null;function aE(n){let e=We.position.length(),t=sn.clamp((e-_t)/140,.03,1.6),i=We.position.clone().normalize();Object.values(gs).forEach(s=>{{let o=Ru===s?1.25:1,l=t*1.5*(s.count>0?1:.6);s.mk=(s.mk||1)+(o-(s.mk||1))*Math.min(1,n*8),s.spin.scale.setScalar(l*s.mk),s.spin.position.set((s.off?s.off[0]:0)*t,(s.off?s.off[1]:0)*t,1.5*t)}s.head.position.set(0,0,.2*t),s.head.scale.setScalar(t*9),s.rings.forEach(o=>{let l=(pt*.6+o.userData.ph)%1;o.scale.setScalar(t*(2.4+l*4)),o.material.opacity=(1-l)*.55}),s.hit.scale.setScalar(t*2.6),s.hit.position.set(s.spin.position.x,s.spin.position.y,t*1.6);let r=s.n.dot(i),a=!0;s.lb.visible=r>.25&&a,s.lb.position.set(s.spin.position.x,s.spin.position.y,t*2)}),js.update(n),js.pts.material.size=sn.clamp((e-_t)/50,.25,1.6),Sn.pk.pts&&ra&&(Sn.pk.update(n),Sn.pk.pts.material.size=sn.clamp((e-_t)/44,.3,1.9))}function Gu(n,e,t,i=1.6){let s=Qn(n,e,_t+t),r=We.position.clone(),a=r.length(),o=s.length(),l=r.clone().normalize(),c=s.clone().normalize();De.autoRotate=!1,Pn(i,h=>{let d=an(h),u=l.clone().lerp(c,d).normalize();We.position.copy(u.multiplyScalar(sn.lerp(a,o,d))),De.target.set(0,0,0)})}function oE(n){let e=Object.values(ht).filter(i=>i.country===n);if(!e.length)return null;let t=new T;return e.forEach(i=>t.add(Qn(i.lat,i.lon,1))),t.normalize(),{lat:90-Math.acos(t.y)*180/Math.PI,lon:(Math.atan2(t.z,-t.x)*180/Math.PI-180+540)%360-180,spread:e.length}}var Eu={};function rr(n,e,t,i){if(Eu[n])return Eu[n];let s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d");i(r,e,t);let a=new Xn(s);return a.colorSpace=Mt,a.anisotropy=8,Eu[n]=a}var jl={Unspecified:["#1b1d52","#4fd6c2","SERVER"]};function lE(n,e,t,i,s,r=3){n.fillStyle="#050607";for(let a=t+r;a<t+s-r;a+=r*2.2)for(let o=e+r+(a/(r*2.2)%2?r:0);o<e+i-r;o+=r*2.4)n.beginPath(),n.arc(o,a,r*.8,0,7),n.fill()}function Dp(n,e){let t={"1u":1,"2u":2,tower:4,s824:4}[n]||2;return rr("f"+n+e,1024,Math.round(1024*t*.0445/.48),(i,s,r)=>{let a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,"#2f3288"),a.addColorStop(1,"#1b1d52"),i.fillStyle=a,i.fillRect(0,0,s,r);let o=n==="1u"?8:6,l=s*.66/o;for(let c=0;c<o;c++)i.fillStyle="#12143f",i.beginPath(),i.roundRect(46+c*l,r*.16,l-16,r*.68,10),i.fill(),i.fillStyle=["#4fd6c2","#ffb454","#6c86ff","#ff94b6"][(c*7+t)%4],i.beginPath(),i.roundRect(60+c*l,r*.62,l-44,Math.max(6,r*.1),4),i.fill();i.fillStyle="#fdf0dc",i.beginPath(),i.roundRect(s*.74,r*.2,s*.2,r*.6,12),i.fill(),i.fillStyle="#4fd6c2",i.beginPath(),i.arc(s*.79,r*.5,r*.14,0,7),i.fill(),i.fillStyle="#ffb454",i.beginPath(),i.arc(s*.87,r*.5,r*.14,0,7),i.fill()})}function Np(){return rr("flex",1024,10*.0445/.48*1024|0,(n,e,t)=>{n.fillStyle="#1b1d52",n.fillRect(0,0,e,t);let i=(e-60)/7;for(let s=0;s<2;s++)for(let r=0;r<7;r++){let a=30+r*i,o=20+s*(t-40)/2,l=(t-40)/2-12;n.fillStyle=(r+s)%2?"#343896":"#2b2e80",n.beginPath(),n.roundRect(a+5,o+5,i-10,l,14),n.fill();for(let c=0;c<4;c++)n.fillStyle=["#4fd6c2","#ffb454","#ff94b6","#6c86ff"][(c+r+s)%4],n.beginPath(),n.roundRect(a+22,o+30+c*l*.21,i-44,14,6),n.fill()}})}function cE(){return rr("sw",1024,95,(n,e,t)=>{n.fillStyle="#2b2e80",n.fillRect(0,0,e,t);for(let i=0;i<24;i++)n.fillStyle=i%5?"#4fd6c2":"#ffb454",n.beginPath(),n.roundRect(50+i*32,34,20,28,5),n.fill();n.fillStyle="#fdf0dc",n.beginPath(),n.roundRect(e-150,22,110,50,10),n.fill()})}function hE(){return rr("pp",1024,95,(n,e,t)=>{n.fillStyle="#34379a",n.fillRect(0,0,e,t);for(let i=0;i<24;i++)n.fillStyle=["#6c86ff","#ff9a6b","#ffd9a0","#4fd6c2"][i%4],n.beginPath(),n.roundRect(60+i*38,32,24,30,6),n.fill()})}function uE(n){return rr("pl"+n,256,64,(e,t,i)=>{e.fillStyle="#fdf0dc",e.fillRect(0,0,t,i),e.fillStyle="#ffb454",e.fillRect(0,0,10,i),e.fillStyle="#23153a",e.font="bold 28px Archivo, Arial",e.fillText(n.slice(0,14),18,42)})}var Ws=.6,yi=1.1,un=2.05,jn=.0445,Wr=.12,Mn={rack:new nn({color:4869048}),post:new nn({color:16642268}),body:new nn({color:3882900}),ghost:new Bi({color:4867472,metalness:.4,roughness:.8,transparent:!0,opacity:.18}),glass:new Va({color:7315416,metalness:0,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1}),wall:new Bi({color:14275787,roughness:.92}),tray:new Bi({color:7169104,metalness:.8,roughness:.4})};function dE(n,e,t,i,s,r){let a=(d,u,f,g,y,p,m)=>{let _=new we(new Pt(d,u,f),new nn({color:g}));return _.position.set(y,p,m),_.castShadow=_.receiveShadow=!0,n.add(_),_};a(.45,.8,.7,3882900,e+i/2-.5,.4,t-s/2+.6);let o=a(1,.3,.22,16642268,e,r-.45,t-s/2+.12),l=new we(new Nn(.9,.06),new qe({color:5219327,transparent:!0,opacity:.35}));l.position.set(e,r-.58,t-s/2+.235),n.add(l);for(let d=0;d<5;d++)a(.5,.35,.4,15124896,e-i/2+.4+d%3*.52,.18+Math.floor(d/3)*.36,t+s/2-.35);a(1.2,.04,.6,6966671,e+i/2-.75,.75,t+s/2-.4),a(.5,.32,.04,1776978,e+i/2-.75,.95,t+s/2-.62),a(.9,2.1,.05,16751211,e-i/2+.03,1.05,t).rotation.y=Math.PI/2;let c=a(.6,.65,.45,4869048,e+i/2-.35,1.7,t+.3),h=new we(new Nn(.8,.2),new qe({map:rr("sign",512,128,(d,u,f)=>{d.fillStyle="#fdf0dc",d.fillRect(0,0,u,f),d.fillStyle="#23153a",d.font="bold 44px Archivo, Arial",d.fillText("SERVER ROOM",40,64),d.fillStyle="#4a3a86",d.font="24px Archivo, Arial",d.fillText("Authorised personnel only",40,104)})}));h.position.set(e,r-.9,t-s/2+.02),n.add(h)}function fE(n,e){let t=new vt,[i,s]=jl[e.make]||jl.Unspecified,r=new Bi({map:rr("tw"+e.make,256,512,(c,h,d)=>{c.fillStyle=i,c.fillRect(0,0,h,d),lE(c,20,d*.45,h-40,d*.5,4),c.fillStyle="#202329";for(let u=0;u<4;u++)c.fillRect(30,30+u*34,h-60,26);c.fillStyle=s,c.fillRect(20,d*.38,h-40,6),c.fillStyle="#ddd",c.font="bold 28px Arial",c.fillText((jl[e.make]||jl.Unspecified)[2],30,d*.34)}),metalness:.5,roughness:.4}),a=new we(new Pt(.2,.44,.55),[Mn.body,Mn.body,Mn.body,Mn.body,r,Mn.body]);a.position.y=.22,a.castShadow=!0,a.userData={rec:e,mats:a.material},t.add(a),n.pick.push(a),n.meshes.push(a),t.updateMatrixWorld(),t.userData.ledLater={s:e};let o=new we(new Pt(.01,.01,.004),new qe({color:new Se(3924874).multiplyScalar(3),toneMapped:!1}));o.position.set(.06,.4,.277),t.add(o);let l=new we(new Pt(.006,.3,.004),new qe({toneMapped:!1}));return l.position.set(-.09,.22,.277),l.userData.bar=e,t.add(l),n.towerBars=(n.towerBars||[]).concat(l),t}function Qa(n){let e=(n.model||"").toLowerCase();return n.t==="frame"?"s824":/tower/.test(e)?"tower":/1u/.test(e)?"1u":"2u"}var am={"1u":1,"2u":2,tower:4,s824:4},te=null,cc={dc:1.95,small:1.75};function pE(n,e){let t=[],i=(u,f,g,y,p={})=>{let m={key:u,label:f,cat:g,slots:y,...p};return t.push(m),m},s=n.filter(u=>u.L===2);s.filter(u=>u.t==="frame"&&Qa(u)==="s824").forEach(u=>i("F"+u.i,u.n,"frame",[],{frame:u}));let r=s.filter(u=>u.t==="chassis"||u.t==="frame"&&!Qa(u)==="s824");for(let u=0;u<r.length;u+=3)i("CH"+u,"Blade enclosures","virt",r.slice(u,u+3).map(f=>({r:f,form:"chassis"})));let a=s.filter(u=>u.t==="phost"),o=e?a.filter(u=>Qa(u)==="tower"):[],l=a.filter(u=>!o.includes(u)),c={};l.forEach(u=>{let f=/firewall|router/i.test(u.n)?"Network and firewalls":/storage|backup|vault/i.test(u.n)?"Storage and backup":/key safe/i.test(u.n)?"Key safes":"Servers";(c[f]=c[f]||[]).push(u)}),Object.entries(c).forEach(([u,f])=>{let g=null,y=0;f.forEach(p=>{let m=Qa(p),_=am[m]||2;(!g||y+_>36)&&(g=i("P"+u+t.length,u,"rack",[]),y=0),g.slots.push({r:p,form:m}),y+=_})});let h=n.filter(u=>u.L===3&&u.par==null&&u.t!=="cloud_resource").length,d=Math.min(e?1:8,Math.ceil(h/45));for(let u=0;u<d;u++)i("V"+u,"Devices at this site","farm",[]);return{racks:t,towers:o}}function om(n){let e=ht[n],t=Ce.filter(w=>w.site===n),i=e.kind==="cloud",s=t.filter(w=>w.L<=3).length>60||e.kind==="dc"||e.kind==="dr",r=new gi;r.background=zu;let a={scene:r,id:n,st:e,list:t,pick:[],meshes:[],leds:[],ledsMeta:[],bars:[],packets:new Kn(r,.07),linkPk:null,rackPos:{},isCloud:i,big:s,layerObjs:{},labelsByLayer:{},gap:s?cc.dc:cc.small,anchors:{},groups:[],appObjs:[],buObjs:[],dbRecs:[],mwRecs:[]};for(let w=1;w<=7;w++)a.layerObjs[w]=new vt,r.add(a.layerObjs[w]);let o=i?{racks:[],towers:[]}:pE(t,!s),l=o.racks,c=s?Math.min(12,Math.max(6,Math.ceil(Math.sqrt(l.length*2.2)))):Math.max(3,Math.min(6,l.length+1)),h=rn.hw,d=Ws+(h-1)*.7;a.PX=d;let u=Math.max(1,Math.ceil(Math.max(1,l.length)/c)),f=[],g=0;for(let w=0;w<u;w++)f.push(g),g+=yi+(w%2===0?1.4:1.2)*h;let y={};t.filter(w=>w.L===3).forEach(w=>(y[w.grp]=y[w.grp]||[]).push(w));let p=t.filter(w=>(w.L===4||w.L===5)&&w.host==null);p.forEach(w=>{let k=w.grp||"U:"+(w.appNames[0]||"Shared services");w.grp=k,y[k]||(y[k]=[])});let m=Object.keys(y),_=Math.ceil(Math.sqrt(m.length))*1.6,v=c*d/2-d/2,x=(f[0]+f[u-1])/2,b=Math.max(c*d+(s?6:3.2),_+2,s?10:6),S=Math.max(g+(s?5:3),_+2,s?7.5:5);o.towers.length&&(S+=Math.ceil(o.towers.length/8)*.7+.6,x+=.35),a.W=b,a.D=S,a.cx=v,a.cz=x;let P=a.layerObjs[1];{let w=Au(b+.6,S+.6,vi[0][2],{op:.94,th:.16,mix:.16});w.position.set(v,0,x),P.add(w)}if(Zp(r,v,-.9,x,Math.max(b,S)*3.4),Yp(r,Math.max(b,S)*7,Math.max(b,S)*.09,420),i)[["cloud",0,-.05,.72],["cells",-.3,.16,.42],["cells",.3,.16,.42],["drum",-.28,-.24,.4],["gpu",.28,-.24,.42]].forEach(([w,k,C,H])=>{let B=Yr(w,H);B.position.set(v+k*b,.02,x+C*S),P.add(B)}),Gt("The provider runs the buildings and the equipment","layer",P,new T(v+b*.1,.2,x-S*.5));else{let w=new qe({color:5922e3,transparent:!0,opacity:.16,side:zt,depthWrite:!1}),k=s?2.9:2.6,C=1.15;[[0,-S/2,0,b],[-b/2,0,Math.PI/2,S]].forEach(([H,B,X,z])=>{let me=new we(new Nn(z,C),w);me.position.set(v+H,C/2,x+B),me.rotation.y=X,P.add(me);let de=new we(new Pt(z,.04,.04),new qe({color:9413887,toneMapped:!1}));de.position.set(v+H,C,x+B),de.rotation.y=X,P.add(de)}),s||dE(P,v,x,b,S,k)}ku(r);let O=a.layerObjs[2],E=[];for(let w=0;w<u;w++)for(let k=0;k<c;k++)E.push([w,k]);let R=[];l.forEach((w,k)=>{let[C,H]=E[k],B=new vt,X=C%2===0?1:-1;B.position.set(H*d,0,f[C]),B.rotation.y=X>0?0:Math.PI,O.add(B),B.updateMatrixWorld(),yE(a,B,w);let z=new T(H*d,un,f[C]);a.rackPos[w.key]=z,w.cat==="farm"&&R.push(z),w.frame&&(a.anchors[w.frame.i]=z),w.slots.forEach(de=>{de.r&&(a.anchors[de.r.i]=z)});let me=Gt(I(w.label),w.cat==="frame"?"frame":"rack",B,new T(0,un+.16,0));(a.labelsByLayer[2]=a.labelsByLayer[2]||[]).push(me)}),o.towers.forEach((w,k)=>{let C=fE(a,w),H=Math.min(8,o.towers.length);C.position.set(v+(k%8-(H-1)/2)*.3*h,0,(f[u-1]||0)+yi/2+1+Math.floor(k/8)*.7*h),O.add(C),a.anchors[w.i]=C.position.clone().setY(.45)}),o.towers.length&&(a.labelsByLayer[2]=a.labelsByLayer[2]||[]).push(Gt("Back-office tower servers \xB7 "+o.towers.length,"rack",O,new T(v,.75,(f[u-1]||0)+yi/2+1)));let N=m.map(w=>{let k=y[w],C=0,H=0,B=0;return k.forEach(X=>{let z=X.par!=null?a.anchors[X.par]:null;z&&(C+=z.x,H+=z.z,B++)}),{key:w,name:Ou(w),nodes:k,ax:B?C/B:v,az:B?H/B:x,hasPar:B>0}}).sort((w,k)=>w.ax-k.ax||k.nodes.length-w.nodes.length);N.forEach(w=>w.fam=xE(w));{let w={};N.forEach(C=>{(w[C.fam]=w[C.fam]||[]).push(C)});let k=Object.keys(w).sort((C,H)=>{let B=X=>w[X].reduce((z,me)=>z+me.ax,0)/w[X].length;return B(C)-B(H)});N.sort((C,H)=>k.indexOf(C.fam)-k.indexOf(H.fam)||H.nodes.length-C.nodes.length)}let $=Math.max(1,Math.ceil(Math.sqrt(N.length*(b/S)))),ee=Math.ceil(N.length/$),U=(b-1.2)/$,G=(S-1.2)/Math.max(1,ee);N.forEach((w,k)=>{let C=k%$,H=Math.floor(k/$);w.x=v-b/2+.6+U*(C+.5),w.z=x-S/2+.6+G*(H+.5),w.cell=Math.min(U,G)}),a.groups=N,N.forEach((w,k)=>{w.down=[];let C=new Set;w.nodes.forEach(H=>{let B=H.par!=null?a.anchors[H.par]:null;if(!B&&R.length&&(B=R[k%R.length]),B){let X=B.x.toFixed(2)+B.z.toFixed(2);C.has(X)||(C.add(X),w.down.push(B))}})});let q=[],ne=[];N.forEach(w=>{w.i0=q.length,w.e=0,w.et=0;let k=w.nodes.length,C=Math.min(.2,w.cell*.8/Math.max(2,Math.ceil(Math.sqrt(k)))),H=Math.ceil(Math.sqrt(k));w.nodes.slice().sort((B,X)=>B.t<X.t?-1:1).forEach((B,X)=>{q.push(B),ne.push(new T(w.x+(X%H-(H-1)/2)*C,0,w.z+(Math.floor(X/H)-(Math.ceil(k/H)-1)/2)*C))}),w.sp=C,w.rad=Math.max(.25,C*H*.75)});{let w={};N.forEach(k=>{(w[k.fam]=w[k.fam]||[]).push(k)}),a.fams=Object.entries(w).map(([k,C])=>{let H=0,B=0;C.forEach(A=>{H+=A.x,B+=A.z}),H/=C.length,B/=C.length;let X=0;C.forEach(A=>X=Math.max(X,Math.hypot(A.x-H,A.z-B)+A.cell*.45));let z={name:k,gs:C,x:H,z:B,r:X,size:C.reduce((A,M)=>A+M.nodes.length,0)},me=C.reduce((A,M)=>A+Math.max(.5,M.rad*2+.4),0);z.R2=Math.max(1.1,me/(2*Math.PI));let de=0;return C.slice().sort((A,M)=>M.nodes.length-A.nodes.length).forEach(A=>{let M=Math.max(.5,A.rad*2+.4),V=(de+M/2)/me*Math.PI*2;de+=M,A.fx2=H+Math.cos(V)*(C.length>1?z.R2:0),A.fz2=B+Math.sin(V)*(C.length>1?z.R2:0)}),C.forEach(A=>{A.f=z,A.fe=0,A.fet=0}),z}).sort((k,C)=>C.size-k.size)}N.forEach(w=>{w.i1=w.i0+w.nodes.length,w.size=w.nodes.length}),a.comp={recs:q,pos:ne,home:ne.map(w=>w.clone()),grp:[]},N.forEach(w=>{for(let k=w.i0;k<w.i1;k++)a.comp.grp[k]=w}),N.forEach(w=>{let k=[];for(let X=w.i0;X<w.i1;X++)k.push(X);k.sort((X,z)=>q[X].t+q[X].n<q[z].t+q[z].n?-1:1),w.exp=[];let C=0,H=0,B=.42;for(;H<k.length;){let X=Math.max(6,Math.floor(2*Math.PI*B/.26));for(let z=0;z<X&&H<k.length;z++,H++){let me=z/Math.min(X,k.length-H+z)*Math.PI*2+C*.3;w.exp[k[H]-w.i0]=new T(w.x+Math.cos(me)*B,.55+C*.08,w.z+Math.sin(me)*B)}C++,B+=.3}w.expR=B}),N.forEach(w=>{w.dbs=[],w.mws=[],w.nodes.forEach(k=>{(k.dbs||[]).forEach(C=>w.dbs.push(Ce[C])),(k.mw||[]).forEach(C=>w.mws.push(Ce[C]))}),p.forEach(k=>{k.grp===w.key&&(k.L===4?w.dbs:w.mws).push(k)})});let Q=[],K=[],se=[],oe=[];N.forEach(w=>{let k=w.dbs.length;w.dbs.forEach((H,B)=>{let X=B/k*Math.PI*2,z=k<2?0:Math.min(w.cell*.42,.2+k*.05);Q.push(H),K.push(new T(w.x+Math.cos(X)*z,0,w.z+Math.sin(X)*z))});let C=w.mws.length;w.mws.forEach((H,B)=>{let X=B/C*Math.PI*2,z=C<2?0:.3;se.push(H),oe.push(new T(w.x+Math.cos(X)*z,0,w.z+Math.sin(X)*z))})}),a.db={recs:Q,pos:K},a.mw={recs:se,pos:oe};let be={};N.forEach(w=>{let k=new Set;w.nodes.forEach(C=>(C.apps||[]).forEach(H=>k.add(H))),w.dbs.forEach(C=>(C.apps||[]).forEach(H=>k.add(H))),w.apps=[...k],k.forEach(C=>{(be[C]=be[C]||[]).push(w)})});let Z=Object.entries(be).map(([w,k])=>{let C=Ne[+w],H=0,B=0;return k.forEach(X=>{H+=X.x,B+=X.z}),{A:C,gs:k,x:H/k.length,z:B/k.length}});for(let w=0;w<60;w++)for(let k=0;k<Z.length;k++)for(let C=k+1;C<Z.length;C++){let H=Z[k],B=Z[C],X=B.x-H.x,z=B.z-H.z,me=Math.hypot(X,z)||.01,de=s?.95:.8;if(me<de){let A=(de-me)/2;X/=me,z/=me,H.x-=X*A,H.z-=z*A,B.x+=X*A,B.z+=z*A}}Z.forEach(w=>{w.x=sn.clamp(w.x,v-b/2+.4,v+b/2-.4),w.z=sn.clamp(w.z,x-S/2+.4,x+S/2-.4)}),a.apps=Z;let re={};Z.forEach(w=>{let k=w.A.bu[0]||"Shared by everyone";(re[k]=re[k]||[]).push(w)}),a.bus=Object.entries(re).map(([w,k])=>{let C=0,H=0;return k.forEach(B=>{C+=B.x,H+=B.z}),{name:w,as:k,x:C/k.length,z:H/k.length}});for(let w=0;w<40;w++)for(let k=0;k<a.bus.length;k++)for(let C=k+1;C<a.bus.length;C++){let H=a.bus[k],B=a.bus[C],X=B.x-H.x,z=B.z-H.z,me=Math.hypot(X,z)||.01;if(me<2.2){let de=(2.2-me)/2;X/=me,z/=me,H.x-=X*de,H.z-=z*de,B.x+=X*de,B.z+=z*de}}if(q.length){let w=new Fi(Ql.make(C=>{C.box(.15,.2,.15,16774890,0,-.08,0,1).box(.17,.03,.17,16777215,0,.12,0,1.3),[0,1,2].forEach(H=>C.box(.1,.022,.01,16777215,0,-.045+H*.05,.077,2.4).box(.1,.022,.01,16777215,0,-.045+H*.05,-.077,2.4))}),new nn({vertexColors:!0}),q.length);w.userData.recs=q,w.frustumCulled=!1,a.layerObjs[3].add(w),a.compMesh=w,a.pick.push(w);let k=new Fi(new Pt(.136,.136,.136),new qe({visible:!1}),q.length);k.frustumCulled=!1,a.layerObjs[3].add(k),a.compEdge=k}if(Q.length){let w=new Fi(Ql.make(k=>{for(let C=0;C<3;C++)k.cyl(.15,.15,.085,24,C%2?16773592:16777215,0,C*.108,0,1).cyl(.153,.153,.018,24,16777215,0,C*.108+.086,0,2.2)}),new nn({vertexColors:!0}),Q.length);w.userData.recs=Q,w.frustumCulled=!1,a.layerObjs[4].add(w),a.dbMesh=w,a.pick.push(w)}if(se.length){let w=new Fi(Ql.make(k=>k.cyl(.15,.18,.05,22,7304408,0,0).tor(.15,.032,16777215,0,.23,0,1.2).tor(.09,.01,16777215,0,.23,0,2.4).ball(.045,16777215,0,.23,0,2.4,1)),new nn({vertexColors:!0}),se.length);w.userData.recs=se,w.frustumCulled=!1,a.layerObjs[5].add(w),a.mwMesh=w,a.pick.push(w)}N.forEach(w=>{let C=!!Mi[w.key]?ze.orange:w.key[0]==="U"?ze.grey:ze.blue;w.disc=new we(new Ds(w.rad+.06,40).rotateX(-Math.PI/2),new qe({color:C,transparent:!0,opacity:.16,blending:Nt,depthWrite:!1,toneMapped:!1})),w.ring=new we(new Fs(w.rad+.04,w.rad+.08,48).rotateX(-Math.PI/2),new qe({color:C,transparent:!0,opacity:.75,side:zt,toneMapped:!1})),w.disc.userData.group=w,a.layerObjs[3].add(w.disc,w.ring),a.pick.push(w.disc),w.lbl=Gt(I(w.name.length>46?w.name.slice(0,44)+"\u2026":w.name)+" \xB7 "+w.nodes.length,"grp",a.layerObjs[3],new T),w.lbl.element.addEventListener("click",()=>tr(w)),w.lbl.userData.hideFn=()=>w.hide,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.lbl)}),a.fams.forEach(w=>{w.gs.length<2||(w.ring=new we(new Fs(w.r,w.r+.05,96).rotateX(-Math.PI/2),new qe({color:ze.gold,transparent:!0,opacity:.55,side:zt,toneMapped:!1,depthWrite:!1})),w.floor=new we(new Ds(w.r,64).rotateX(-Math.PI/2),new qe({color:ze.gold,transparent:!0,opacity:.05,depthWrite:!1,blending:Nt})),w.floor.userData.fam=w,a.layerObjs[3].add(w.ring,w.floor),a.pick.push(w.floor),w.lbl=Gt(`\u25C6 ${I(w.name)} <span style="opacity:.75">\xB7 ${w.gs.length} groups \xB7 ${w.size}</span>`,"fam",a.layerObjs[3],new T),w.lbl.element.addEventListener("click",()=>ar(w)),w.lbl.userData.hideFn=()=>!0,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.lbl))});let Me=Math.max(1,...N.map(w=>w.size)),Pe=w=>{let k=Math.min(1,Math.log2(w+1)/Math.log2(Me+1));return new Se().setHSL(.5-.39*k,.85,.6)};N.forEach(w=>{if(w.size<3)return;let k=Pe(w.size);w.dome=new we(new li(w.rad+.1,40,20,0,Math.PI*2,0,Math.PI/2),new Va({color:k,emissive:k,emissiveIntensity:.25,transparent:!0,opacity:.1,roughness:.1,metalness:0,clearcoat:1,side:zt,depthWrite:!1})),w.dome.userData.group=w,a.layerObjs[3].add(w.dome),a.pick.push(w.dome),w.badge=Gt(`<b>${w.size}</b>`,"badge",a.layerObjs[3],new T),w.badge.element.style.background=`#${k.getHexString()}`,w.badge.element.addEventListener("click",()=>tr(w)),w.badge.userData.hideFn=()=>w.hide,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.badge)});{let w=document.createElement("canvas");w.width=w.height=1024;let k=w.getContext("2d");k.globalCompositeOperation="lighter",N.forEach(H=>{let B=(H.x-(v-b/2))/b*1024,X=(H.z-(x-S/2))/S*1024,z=(Math.sqrt(H.size)*.42+.3)/Math.max(b,S)*1024*1.6,me=Pe(H.size),de=k.createRadialGradient(B,X,0,B,X,z);de.addColorStop(0,`rgba(${me.r*255|0},${me.g*255|0},${me.b*255|0},${Math.min(.9,.25+H.size/Me*.7)})`),de.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=de,k.fillRect(B-z,X-z,z*2,z*2)});let C=new Xn(w);C.colorSpace=Mt,a.heat=new we(new Nn(b,S).rotateX(-Math.PI/2),new qe({map:C,transparent:!0,blending:Nt,depthWrite:!1,opacity:.85,toneMapped:!1})),a.heat.position.set(v,0,x),a.layerObjs[3].add(a.heat)}a.hot=N.filter(w=>!1).sort((w,k)=>k.size-w.size).slice(0,6),a.hot.forEach((w,k)=>{let C=Pe(w.size);w.beacon=new we(new Yn(.04,.16,1,16,1,!0),new qe({color:C,transparent:!0,opacity:.35,blending:Nt,depthWrite:!1,toneMapped:!1,side:zt})),a.layerObjs[3].add(w.beacon),w.rank=k+1}),Z.forEach(w=>{let k=Wp(w.A),C=Yr(lc[w.A.n]||"app",s?.31:.27,{transparent:!0});C.userData.app=w.A,a.layerObjs[6].add(C),a.pick.push(C),w.mesh=C;let H=new we(new Fs(.5,.55,40).rotateX(-Math.PI/2),new qe({color:k,toneMapped:!1,transparent:!0,opacity:.8,side:zt}));a.layerObjs[6].add(H),w.halo=H,w.lbl=Gt(I(w.A.n.slice(0,34)),"app",a.layerObjs[6],new T),w.lbl.element.addEventListener("click",B=>{ys(w.A),bi("a:"+w.A.i,B.shiftKey)}),w.lbl.userData.hideFn=()=>!w.mesh.visible,(a.labelsByLayer[6]=a.labelsByLayer[6]||[]).push(w.lbl)}),a.bus.forEach(w=>{let k=Yr(Jb[w.name]||"cap",s?.38:.33);k.userData.bu=w,a.layerObjs[7].add(k),a.pick.push(k),w.mesh=k,w.lbl=Gt(I(w.name),"bu",a.layerObjs[7],new T),w.lbl.userData.hideFn=()=>!w.mesh.visible,(a.labelsByLayer[7]=a.labelsByLayer[7]||[]).push(w.lbl)}),a.planes={};for(let w=3;w<=7;w++){let k=parseInt(vi[w-1][2].slice(1),16),C=Au(b+.5,S+.5,vi[w-1][2],{op:.52,th:.1}),H=new vt;C.position.set(v,0,x),H.position.set(v,0,x),a.layerObjs[w].add(C,H);let B=Gt(vi[w-1][1],"layer",a.layerObjs[w],new T(v-b/2-.2,0,x));B.element.style.color=vi[w-1][2],a.planes[w]={pl:C,edge:H,lb:B}}a.planes[2]={lb:Gt("Equipment","layer",a.layerObjs[2],new T(v-b/2-.2,un*.55,x))},a.planes[1]={lb:Gt("Place","layer",a.layerObjs[1],new T(v-b/2-.2,.05,x))};let Te=new Fi(new Pt(.008,.008,.004),new qe({toneMapped:!1}),Math.max(1,a.leds.length)),ke=new at;a.leds.forEach((w,k)=>{ke.makeTranslation(w.x,w.y,w.z),Te.setMatrixAt(k,ke),Te.setColorAt(k,new Se(0))}),Te.frustumCulled=!1,O.add(Te),a.ledMesh=Te;let He=new Fi(new Pt(1,1,1),new qe({toneMapped:!1}),Math.max(1,a.bars.length));return a.bars.forEach((w,k)=>{He.setMatrixAt(k,w.m),He.setColorAt(k,new Se(0))}),He.frustumCulled=!1,O.add(He),a.barMesh=He,a.linkGroup=new vt,r.add(a.linkGroup),a.center=new T(v,un,x),vE(a),$u(a,!0),a}var Ut=(n,e)=>e<=1?0:e===2?un:un+.6+(e-3)*n.gap*(n.big?1.2:1);function Wu(n){let e=new at,t=Ut(n,3),i=Ut(n,4),s=Ut(n,5),r=Ut(n,6),a=Ut(n,7);for(let o=3;o<=7;o++){let l=n.planes[o];l.pl.position.y=Ut(n,o)-(o===3?.15:o===5||o===4?.02:0),l.edge.position.y=Ut(n,o)-.02,l.lb.position.y=Ut(n,o)}n.groups.forEach(o=>{o.disc.position.set(o.x,t-.08,o.z),o.ring.position.set(o.x,t-.08,o.z),o.lbl.position.set(o.x,t+Math.max(.2,Math.ceil(o.nodes.length/Math.ceil(Math.sqrt(o.nodes.length))**2)*.15)+.12,o.z)}),n.y3=t,(n.fams||[]).forEach(o=>{o.ring&&(o.ring.position.set(o.x,t-.13,o.z),o.floor.position.set(o.x,t-.14,o.z),o.lbl.position.set(o.x,t+.05,o.z+o.r))}),n.heat&&(n.heat.position.y=t-.11),n.groups.forEach(o=>{if(o.dome&&(o.dome.position.set(o.x,t-.08,o.z),o.badge.position.set(o.x+o.rad*.8,t+o.rad*.7,o.z)),o.beacon){let l=Ut(n,7)+1.2;o.beacon.scale.y=l-t,o.beacon.position.set(o.x,(l+t)/2,o.z)}}),n.compMesh&&(n.comp.pos.forEach((o,l)=>{o.y=t,e.makeTranslation(o.x,o.y,o.z),n.compMesh.setMatrixAt(l,e),n.compEdge.setMatrixAt(l,e)}),n.compMesh.instanceMatrix.needsUpdate=!0,n.compEdge.instanceMatrix.needsUpdate=!0),n.dbMesh&&(n.db.pos.forEach((o,l)=>{o.y=i,e.makeTranslation(o.x,o.y,o.z),n.dbMesh.setMatrixAt(l,e)}),n.dbMesh.instanceMatrix.needsUpdate=!0),n.mwMesh&&(n.mw.pos.forEach((o,l)=>{o.y=s,e.makeTranslation(o.x,o.y,o.z),n.mwMesh.setMatrixAt(l,e)}),n.mwMesh.instanceMatrix.needsUpdate=!0),n.apps.forEach(o=>{o.mesh.position.set(o.x,r,o.z),o.halo.position.set(o.x,r+.02,o.z),o.lbl.position.set(o.x,r+(n.big?1.05:.92),o.z)}),n.bus.forEach(o=>{o.mesh.position.set(o.x,a,o.z),o.lbl.position.set(o.x,a+(n.big?1.75:1.5),o.z)}),mE(n)}function mE(n){gE(n),CE(n)}function gE(n){n.linkGroup.traverse(h=>{h.geometry&&h.geometry.dispose()}),n.linkGroup.clear(),n.linkPk&&n.linkPk.pts&&(n.scene.remove(n.linkPk.pts),n.linkPk.geo.dispose());let e=new Kn(n.scene,.07);n.linkPk=e;let t=Ut(n,3),i=Ut(n,6),s=Ut(n,7),r=Ut(n,4),a=Ut(n,5),o={s:[[],[]],a:[[],[]],b:[[],[]]},l=o.s,c=(h,d,u)=>{l[0].push(h.x,h.y,h.z,d.x,d.y,d.z);let f=new Se(u);l[1].push(f.r,f.g,f.b,f.r,f.g,f.b)};n.groups.forEach(h=>{let d=new T(h.x,t-.1,h.z);h.down.forEach(u=>{let f=new Da([d,new T(h.x,(t+un)/2,h.z),new T(u.x,un+.25,u.z),u.clone()]);n.linkGroup.add(Gs(d,u,ze.blue,Mi[h.key]?ze.orange:ze.purple,.075,.8,0)),e.add(f,Mi[h.key]?ze.orange:ze.teal,1,.9,f.getLength()/2,{g:h})}),h.dbs.length&&n.linkGroup.add(Gs(new T(h.x,t+.1,h.z),new T(h.x,r-.08,h.z),ze.blue,ze.teal,.09,.9,0)),h.mws.length&&n.linkGroup.add(Gs(new T(h.x,t+.1,h.z),new T(h.x,a-.05,h.z),ze.teal,ze.purple,.08,.7,0))}),l=o.a,n.apps.forEach(h=>h.gs.forEach(d=>{let u=new Na(new T(d.x,t+.12,d.z),new T(h.x,i-.05,h.z));n.linkGroup.add(Gs(u.v1,u.v2,ze.purple,ze.pink,.07,.45,0)),Math.random()<.5&&e.add(u,Wp(h.A),1,.5,u.getLength()/2,{a:h})})),n.flowArcs=[],(Ie.flows||[]).forEach(([h,d,u])=>{let f=n.apps.find(v=>v.A.i===h),g=n.apps.find(v=>v.A.i===d);if(!f||!g||f===g)return;let y=new T(f.x,i+.04,f.z),p=new T(g.x,i+.04,g.z),m=y.clone().lerp(p,.5);m.y+=Math.max(.35,y.distanceTo(p)*.3);let _=new Rn(y,m,p);n.linkGroup.add(Gs(y,p,ze.amber,ze.pink,.1,1.1,Math.max(.7,y.distanceTo(p)*.36))),e.add(_,ze.amber,2,.7,_.getLength()/2,{a:f})}),l=o.b,n.bus.forEach(h=>h.as.forEach(d=>{n.linkGroup.add(Gs(new T(d.x,i+.75,d.z),new T(h.x,s-.1,h.z),ze.pink,ze.amber,.08,.75,.1))})),[[o.s,.4],[o.a,.1],[o.b,.22]].forEach(([h,d])=>{let u=new ft;u.setAttribute("position",new $e(h[0],3)),u.setAttribute("color",new $e(h[1],3)),n.linkGroup.add(new as(u,new oi({vertexColors:!0,transparent:!0,opacity:d,depthWrite:!1})))}),e.build(),n.lblCache=null}function yE(n,e,t){let i=new vt;e.add(i);let s=new Pt(.02,un,yi);[-1,1].forEach(y=>{let p=new we(s,Mn.rack);p.position.set(y*(Ws/2-.01),un/2,0),p.castShadow=p.receiveShadow=!0,i.add(p)});let r=new we(new Pt(Ws,.04,yi),Mn.rack);r.position.y=un,i.add(r);let a=new we(new Pt(Ws,.1,yi),Mn.rack);a.position.y=.05,i.add(a),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([y,p])=>{let m=new we(new Pt(.03,un-.1,.03),Mn.post);m.position.set(y*(Ws/2-.045),un/2,p*(yi/2-.05)),i.add(m)});let o=new we(new Nn(Ws-.04,un-.1),new nn({color:2829952}));o.position.set(0,un/2,-yi/2+.02),i.add(o);let l=new we(new Nn(.36,.09),new qe({map:uE(t.frame?t.frame.n.slice(0,14):t.cat==="farm"?"DEVICES":t.label.slice(0,12)),toneMapped:!1}));l.position.set(0,un-.07,yi/2+.002),i.add(l);let c=yi/2-.04,h=new at().compose(e.position,e.quaternion,new T(1,1,1)),d=(y,p,m,_,v,x)=>{n.leds.push(new T(y,p,c+.012).applyMatrix4(h)),n.ledsMeta.push({col:new Se(m),rate:_,ph:Math.random()*10,r:v,kind:x})},u=(y,p,m)=>{let _=new at().compose(new T(-Ws/2+.035,y,c+.01).applyMatrix4(h),e.quaternion,new T(.008,p*.8,.004));n.bars.push({m:_,r:m})},f=(y,p,m,_,v)=>{let x=new we(new Pt(.48,y,p),[Mn.body,Mn.body,Mn.body,Mn.body,new nn({map:m,emissive:16777215,emissiveMap:m,emissiveIntensity:.28}),Mn.body]);return x.position.set(0,_,c-p/2),x.castShadow=!0,e.add(x),v&&(x.userData={rec:v,mats:x.material},n.pick.push(x),n.meshes.push(x)),x};if(t.cat==="frame"){let y=t.frame,p=Qa(y);{let m=4*jn-.003,_=Wr+10*jn+m/2;f(m,.82,Dp("s824","Unspecified"),_,y),d(.2,_,3924874,0,y,"pwr"),d(.21,_,5219327,9,y,"act"),u(_,m,y)}return}if([[40,cE()],[41,hE()]].forEach(([y,p])=>{let m=Wr+y*jn;if(f(jn-.003,.4,p,m,null),y===40)for(let _=0;_<6;_++)d(-.18+_*.05,m,3924874,10+Math.random()*20,null,"act")}),t.cat==="farm"){for(let y=0;y<3;y++){let p=10*jn-.003,m=Wr+(2+y*11)*jn+p/2;f(p,.86,Np(),m,null);for(let _=0;_<10;_++)d(-.2+_*.045,m-p*.38,_%2?5219327:3924874,_%2?6+Math.random()*12:0,null,"act")}return}let g=1;if(t.slots.forEach(y=>{let p=y.r;if(y.form==="chassis"){let x=10*jn-.003,b=Wr+g*jn+x/2;f(x,.86,Np(),b,p);for(let S=0;S<7;S++)d(-.2+S*.06,b-x*.38,S%2?5219327:3924874,S%2?8+Math.random()*12:0,p,"act");u(b,x,p),g+=11;return}let m=am[y.form]||2,_=m*jn-.003,v=Wr+g*jn+_/2;f(_,.82,Dp(y.form,p.make),v,p),d(.205,v+_*.25,3924874,0,p,"pwr"),d(.215,v+_*.25,5219327,6+Math.random()*10,p,"act"),/very/i.test(p.crit)&&d(.225,v+_*.25,16726862,2,p,"crit"),u(v,_,p),g+=m}),g<38){let y=(38-g)*jn,p=new we(new Nn(.48,y),new nn({color:2303334}));p.position.set(0,Wr+g*jn+y/2,c+.001),e.add(p)}}function xE(n){if(Ie.families){let t=(Mi[n.key]?Mi[n.key].name:"")+" "+n.name;for(let[i,s]of Ie.families)if(new RegExp(i,"i").test(t))return s}let e=n.name.replace(/\s*\((APP\d+|unmapped)\)\s*/gi,"").split(/\s+[-–]\s+|-(?=[A-Z])/)[0].trim();return e.length>2?e:n.name}var rn={hw:1,grp:1,node:1,lbl:1};function vE(n){n.groups.forEach(e=>{e.x0=e.x,e.z0=e.z,e.fx20=e.fx2,e.fz20=e.fz2,e.rad0=e.rad,e.expR0=e.expR,e.exp0=e.exp.map(t=>t.clone())}),n.comp.home0=n.comp.home.map(e=>e.clone()),n.db.pos0=n.db.pos.map(e=>e.clone()),n.mw.pos0=n.mw.pos.map(e=>e.clone()),n.db.g=n.db.recs.map(e=>n.groups.find(t=>t.dbs.includes(e))),n.mw.g=n.mw.recs.map(e=>n.groups.find(t=>t.mws.includes(e))),n.apps.forEach(e=>{e.x0=e.x,e.z0=e.z}),n.bus.forEach(e=>{e.x0=e.x,e.z0=e.z}),(n.fams||[]).forEach(e=>{e.x0=e.x,e.z0=e.z,e.r0=e.r,e.R20=e.R2})}function $u(n,e){let t=rn.grp,i=rn.node,s=n.cx,r=n.cz,a=(o,l)=>l+(o-l)*t;(n.fams||[]).forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r),o.R2=o.R20*Math.max(i,.8)*Math.sqrt(t),o.r=o.r0*t}),n.groups.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r);let l=o.f;if(l){let c=o.fx20-l.x0,h=o.fz20-l.z0,d=l.R20?l.R2/l.R20:1;o.fx2=l.x+c*d,o.fz2=l.z+h*d}o.rad=o.rad0*i,o.expR=o.expR0*i;for(let c=o.i0;c<o.i1;c++){let h=n.comp.home0[c];n.comp.home[c].set(o.x+(h.x-o.x0)*i,h.y,o.z+(h.z-o.z0)*i)}o.exp0.forEach((c,h)=>o.exp[h].set(o.x+(c.x-o.x0)*i,c.y,o.z+(c.z-o.z0)*i))}),[[n.db,1],[n.mw,1]].forEach(([o])=>o.recs.forEach((l,c)=>{let h=o.g[c],d=o.pos0[c];h&&o.pos[c].set(h.x+(d.x-h.x0)*i,0,h.z+(d.z-h.z0)*i)})),n.comp.recs.forEach((o,l)=>n.comp.pos[l].copy(n.comp.home[l])),n.apps.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r)}),n.bus.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r)});for(let o=3;o<=7;o++){let l=n.planes[o];l.pl.scale.set(Math.max(1,t),1,Math.max(1,t)),l.edge.scale.set(Math.max(1,t),1,Math.max(1,t)),l.lb.position.x=s-n.W/2*Math.max(1,t)-.2}n.heat&&n.heat.scale.set(t,1,t),n.groups.forEach(o=>{o.disc.scale.setScalar(1)}),Wu(n),e||(fn(),ia(),n.trace&&(Cc(n),vo(n)))}var bc={1:!0,2:!0,3:!0,4:!0,5:!0,6:!0,7:!0},Qs=!0;function xi(n){let e=_E(n);return e===0?0:te&&te.trace?te.trace.nodes.has(n.i)?e:Fn?0:2:e===3&&te&&te.focusSet&&!te.focusSet.has(n.i)?2:e}function _E(n){let e=n._st;return e==="future"?0:e==="gone"?Fu?1:0:us[n.i]?3:2}function fn(){if(!te)return;let n=te;Dc();let e=new Se;n.meshes.forEach(i=>{let s=i.userData.rec,r=xi(s);i.visible=r>0,i.material=r===3?i.userData.mats:Mn.ghost});let t=(i,s,r)=>{i&&(s.forEach((a,o)=>{let l=xi(a);e.set(qs(a)),e.multiplyScalar(l===3?r:l===2?.2:l===1?.12:0),l===1&&e.setRGB(.25,.12,.12),i.setColorAt(o,e)}),i.instanceColor&&(i.instanceColor.needsUpdate=!0))};t(n.compMesh,n.comp.recs,1.15),t(n.dbMesh,n.db.recs,1.1),t(n.mwMesh,n.mw.recs,1.2);{let i=new at,s=new bn,r=new T;[[n.dbMesh,n.db],[n.mwMesh,n.mw]].forEach(([a,o])=>{a&&(o.recs.forEach((l,c)=>{r.setScalar(xi(l)===0?0:1),i.compose(o.pos[c],s,r),a.setMatrixAt(c,i)}),a.instanceMatrix.needsUpdate=!0)})}n.bars.forEach((i,s)=>{let r=xi(i.r);e.set(qs(i.r)).multiplyScalar(r===3?2.4:r?.05:0),n.barMesh.setColorAt(s,e)}),n.barMesh.instanceColor&&(n.barMesh.instanceColor.needsUpdate=!0),(n.towerBars||[]).forEach(i=>{let s=i.userData.bar;i.material.color.set(qs(s)).multiplyScalar(xi(s)===3?2.4:.05)}),n.groups.forEach(i=>{let s=i.nodes.some(o=>xi(o)===3),r=i.nodes.some(o=>xi(o)>0),a=n.trace&&Fn&&!r;[i.disc,i.ring,i.dome].forEach(o=>{o&&(o.visible=!a)}),i.beacon&&(i.beacon.visible=!n.trace),i.hide=a,i.disc.material.opacity=s?.18:.03,i.ring.material.opacity=s?.75:r?.15:.04,i.lbl.element.style.opacity=s?1:.3,i.on=s}),n.apps.forEach(i=>{let s=go(i.A,qt),r=!n.trace||n.trace.apps.has(i.A.i),a=(n.trace?r:i.gs.some(l=>l.on))&&(!n.focusApps||n.focusApps.has(i.A.i)),o=s==="gone";i.mesh.visible=(!o||Fu)&&(r||!Fn),i.halo.visible=i.mesh.visible,i.mesh.material.opacity=o?.35:a?1:.4,i.mesh.material.transparent=o||!a,i.mesh.material.emissiveIntensity=o?.05:a?.6:.1,i.mesh.material.color.set(o?9063002:a?16777215:6974120),i.lbl.element.style.opacity=o?.35:a?1:.3,i.lbl.element.style.textDecoration=o?"line-through":"",i.on=a&&!o,i.ending=s==="ending"}),n.bus.forEach(i=>{let s=!n.trace||n.trace.bus.has(i.name),r=i.as.some(a=>a.on)&&s;i.mesh.visible=s||!Fn,i.lbl.visible=i.mesh.visible,i.mesh.material.color.set(r?16777215:5592474),i.lbl.element.style.opacity=r?1:.3}),(n.fams||[]).forEach(i=>{if(i.ring){let s=!!(n.trace&&Fn);i.ring.visible=i.floor.visible=!s}}),n.heat&&(n.heat.visible=!(n.trace&&Fn)),n.linkGroup.visible=Qs&&!n.trace,n.linkPk&&n.linkPk.pts&&(n.linkPk.pts.visible=Qs&&!n.trace),n.linkPk&&n.linkPk.paths.forEach(i=>{i.dim=i.tag&&(i.tag.g&&!i.tag.g.on||i.tag.a&&!i.tag.a.on)})}function ia(){if(te){Dc();for(let n=1;n<=7;n++)te.layerObjs[n].visible=bc[n];te.linkGroup.visible=Qs,te.linkPk&&te.linkPk.pts&&(te.linkPk.pts.visible=Qs)}}function Cu(n,e=1){let t=(innerWidth-Xu())/innerHeight,i=Ut(n,7)+2.1,s=Math.max(n.W,n.D)*1.25,r=Math.max(i*1.82,s/Math.max(.45,Math.min(t,1.6))*1.15)*e,a=new T(n.cx,i*(Bn?.47:.45),n.cz),o=new T(.5,.4,.92).normalize();return{t:a,c:a.clone().add(o.multiplyScalar(r))}}function Xu(){return Bn||innerWidth<900||document.body.classList.contains("noright")?0:390}var Zl=0;function Xr(n){let e=document.body.classList.contains(bt?"netmin":"noleft")&&!bt?document.body.classList.contains("touring")?410:te?285:0:innerWidth<900||zn?0:te?600:document.body.classList.contains("touring")?410:330,t=zn?0:Xu(),i=innerWidth<900?0:(t-e)/2;Zl+=(i-Zl)*Math.min(1,n*5);let s=innerWidth<900&&document.body.dataset.sheet==="details"?innerHeight*.24:0;Xr.y=(Xr.y||0)+(s-(Xr.y||0))*Math.min(1,n*6),Math.abs(Zl)<.5&&Xr.y<.5?We.clearViewOffset():We.setViewOffset(innerWidth,innerHeight,Zl,Xr.y,innerWidth,innerHeight)}var ct="globe",wi=document.getElementById("fade"),On=null,wn=null;function Tn(n){if(ct==="trans")return;if(ct==="net"){Um(n);return}if(ct==="site"){Pu(n);return}let e=gs[n];ct="trans",De.autoRotate=!1,_o();let t=We.position.clone(),i=t.clone().normalize(),s=e.n.clone(),r=t.length();Pn(1.5,a=>{let o=an(a);We.position.copy(i.clone().lerp(s,o).normalize().multiplyScalar(sn.lerp(r,_t+3,o))),De.target.copy(e.n.clone().multiplyScalar(_t*o*.98))},()=>Pu(n))}function Pu(n){ct="trans",_o(),wi.style.opacity=1,setTimeout(()=>{Ec(It),te&&Mc(),te=om(n),fn(),ia(),$t.scene=te.scene,Qt.strength=.55,Qt.threshold=.8,Qt.radius=.4,Xt.toneMappingExposure=1.12;let e=te;De.minDistance=.4,De.maxDistance=Math.max(e.W,e.D)*6,De.maxPolarAngle=Math.PI*.495,De.autoRotate=!1,On=Jn[e.st.country]||e.st.country,wn=null;let t=Cu(e),i=Cu(e,1.7);We.position.copy(i.c),De.target.copy(t.t);let s=We.position.clone(),r=t.c;if(Pn(2,a=>We.position.lerpVectors(s,r,an(a)),()=>{ct="site"}),sa(),wi.style.opacity=0,Yt(),Ac(),vs(),zi(),document.getElementById("layerctl").style.display="block",no){let a=no;no=null,setTimeout(()=>Vi(a),2100)}},600)}function Ec(n){n.traverse(e=>{e.isCSS2DObject&&(e.element.style.display="none")})}function qu(n){n.traverse(e=>{e.isCSS2DObject&&(e.element.style.display="")})}function Mc(){te.scene.traverse(n=>{n.isCSS2DObject&&n.element.remove(),n.geometry&&n.geometry.dispose()}),te=null}function er(n){if(ct!=="trans"){if(ct==="globe"){n&&n();return}if(ct==="net"){la(n);return}ct="trans",wi.style.opacity=1,setTimeout(()=>{let e=te.id;Mc(),qu(It),$t.scene=It,Qt.strength=.8,Qt.threshold=.45,Qt.radius=.4,Xt.toneMappingExposure=1.12,De.minDistance=_t+1.5,De.maxDistance=900,De.maxPolarAngle=Math.PI,De.target.set(0,0,0),We.position.copy(gs[e].n.clone().multiplyScalar(_t+25)),wn=null,Pn(1.3,t=>We.position.copy(gs[e].n.clone().multiplyScalar(_t+25+an(t)*70)),()=>{ct="globe",n&&n()}),sa(),wi.style.opacity=0,Yt(),Ac(),document.getElementById("layerctl").style.display="none",vs(),zi()},600)}}function Yu(n){er(()=>{let t=oE(n);t&&(On=Jn[n]||n,Gu(t.lat,t.lon,n==="AE"?18:n==="SA"?60:30),Yt())})}function wc(){if(ct==="net"){OE();return}if(ct==="site"){if(te.trace){Pc();return}if(SE())return;wn?(wn=null,ju(),Yt()):er()}else On&&(On=null,Kr(),Yt())}function Kr(){Gu(33,42,Bn?300:165,1.4),setTimeout(()=>De.autoRotate=ki,1500)}function ju(){let n=te,e=We.position.clone(),t=De.target.clone(),i=Cu(n),s=i.c,r=i.t;Pn(1.1,a=>{let o=an(a);We.position.lerpVectors(e,s,o),De.target.lerpVectors(t,r,o)}),n.focus=null}function Sc(n){let e=te;if(!e)return;let t=new T(e.cx,Ut(e,4),e.cz),i=Math.max(e.W,e.D),s=n==="top"?new T(e.cx+.01,Ut(e,7)+i*1.1,e.cz+.01):n==="front"?new T(e.cx,Ut(e,4),e.cz+i*1.25):n==="side"?new T(e.cx+i*1.25,Ut(e,4),e.cz):new T(e.cx+e.W*.8,Ut(e,7)+2,e.cz+e.D*.9),r=We.position.clone(),a=De.target.clone();Pn(1,o=>{let l=an(o);We.position.lerpVectors(r,s,l),De.target.lerpVectors(a,t,l)})}function oo(n){let e=We.position.clone().sub(De.target),t=e.length()*n;t=sn.clamp(t,De.minDistance,De.maxDistance);let i=We.position.clone(),s=De.target.clone().add(e.setLength(t));Pn(.45,r=>We.position.lerpVectors(i,s,an(r)))}function sa(){let n=document.getElementById("title");if(bt){n.innerHTML=$E();return}if(!te){n.innerHTML=`<div class="s">${I(Zn.org)} \xB7 ${I(Zn.estate)} \xB7 ${Lt(qt)}</div><div class="t">Nine sites, one organisation</div>`;return}let e=te.st;n.innerHTML=`<div class="s">${I(e.city)} \xB7 ${I(Jn[e.country]||e.country)} \xB7 ${e.kind==="cloud"?"Cloud region":te.big?"Data centre":"On-site equipment"} \xB7 ${Lt(qt)}${e.conf==="low"||e.acc==="assumed",""}</div><div class="t">${I(e.name)}</div>`}function Yt(){if(bt)return Mo();let n=document.getElementById("crumbs"),e=['<a data-c="globe">Globe</a>'],t=te?te.st.country:On?Object.keys(Jn).find(s=>Jn[s]===On)||On:null;t&&e.push(`<span class="sep">\u203A</span><a data-c="country" data-cc="${t}">${I(Jn[t]||t)}</a>`);let i=wn||te&&te.famOpen;te&&e.push(`<span class="sep">\u203A</span>${i?`<a data-c="site">${I(te.st.name)}</a>`:`<b>${I(te.st.name)}</b>`}`),te&&te.famOpen&&e.push(`<span class="sep">\u203A</span>${wn?`<a data-c="fam">\u25C6 ${I(te.famOpen.name)}</a>`:`<b>\u25C6 ${I(te.famOpen.name)}</b>`}`),wn&&e.push(`<span class="sep">\u203A</span><b>${I(wn)}</b>`),e.push('<button class="ghost" id="upBtn" title="Back up one level (Backspace)" style="margin-inline-start:8px">Back</button>'),n.innerHTML=e.join(""),n.querySelectorAll("a").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.c;if(r==="globe")er(()=>{On=null,Kr(),Yt()});else if(r==="country")Yu(s.dataset.cc);else if(r==="site")wn=null,Rc(),Yt();else if(r==="fam"){let a=te.famOpen;te.groups.forEach(o=>{o.et&&Wi(o)}),ar(a)}})),document.getElementById("upBtn").addEventListener("click",wc),document.getElementById("upBtn").style.display=te||On?"":"none"}var no=null;function lm(n){let e=te;if(!e)return null;let t=e.meshes.find(s=>s.userData.rec===n);if(t){let s=new T;return t.getWorldPosition(s),{p:s,m:t}}let i=e.comp.recs.indexOf(n);return i>=0?{p:e.comp.pos[i].clone()}:(i=e.db.recs.indexOf(n),i>=0?{p:e.db.pos[i].clone()}:(i=e.mw.recs.indexOf(n),i>=0?{p:e.mw.pos[i].clone()}:null))}function cm(n,e,t=1.6){let i=We.position.clone(),s=De.target.clone(),r;if(e){let a=new T(0,0,1).applyQuaternion(e.parent.quaternion);r=n.clone().add(a.multiplyScalar(1.5)).add(new T(.4,.35,0))}else{let a=i.clone().sub(n).setY(0).normalize();r=n.clone().add(new T(a.x*t,.7,a.z*t))}Pn(1.2,a=>{let o=an(a);We.position.lerpVectors(i,r,o),De.target.lerpVectors(s,n,o)})}function Vi(n){if(!te||te.id!==n.site){if(ct==="trans")return;no=n,Tn(n.site);return}Tc(n);let e=lm(n);e&&(te.focus={p:e.p},wn=n.n,Yt(),cm(e.p,e.m))}var hs=new we(new Pt(.24,.24,.24),new qe({color:new Se(ze.orange).multiplyScalar(2.5),wireframe:!0,toneMapped:!1,transparent:!0})),bE=(n,e,t,i)=>`<div class="tl"><div><em>${Lt(n)}</em><span>${I(e||"")}</span></div>${t?`<div><em>${Lt(t)}</em><span>${I(i||"")}</span></div>`:"<div><em>\u2014</em><span>No stop date</span></div>"}</div>`;function Tc(n){let e=ht[n.site],t=n.host!=null?Ce[n.host]:null,i=[["Layer",n.layerName],["Component",n.typeLabel],["Status at "+Lt(qt),n.tstate],["Decision",n.decLabel+(n.tr?" \xB7 tranche "+n.tr:"")],["Site",e.name+" ("+(Jn[e.country]||e.country)+")"],["Location evidence",n.sev||""],["Application group",n.grpName],["Shared cluster",n.cl?n.cl+" \xB7 "+Mi[n.cl].name:""],["Application (sheet)",n.appc],["Business",n.bizN],["Environment",n.env],["Criticality",n.crit],["Model",n.model],["Serial",n.sn],["vCPU / cores",n.cpu],["RAM (GB)",n.ram],["OS",n.os],["Version",n.ver],["Size (MB)",n.size],["Runs on",t?t.n:""],["In live server list",n.live===!0?"Yes":n.live===!1?"No":""]],s="";if(n.apps&&n.apps.length&&(s+=`<div class="rel"><b>Applications</b><br>${n.apps.map(r=>`<span class="tag" data-app="${r}">${I(Ne[r].n)}${Ne[r].code?" \xB7 "+Ne[r].code:""}</span>`).join("")}</div>`),n.dbs&&n.dbs.length&&(s+=`<div class="rel"><b>Databases (L4)</b><br>${n.dbs.map(r=>`<span class="tag" data-n="${r}">${I(Ce[r].n)}</span>`).join("")}</div>`),n.mw&&n.mw.length&&(s+=`<div class="rel"><b>Integration (L5)</b><br>${n.mw.map(r=>`<span class="tag" data-n="${r}">${I(Ce[r].n)}</span>`).join("")}</div>`),n.L===2){let r=Ce.filter(a=>a.par===n.i);r.length&&(s+=`<div class="rel"><b>Hosted partitions / VMs (${r.length})</b><br>${r.slice(0,40).map(a=>`<span class="tag" data-n="${a.i}">${I(a.n)}</span>`).join("")}</div>`)}n.par!=null&&(s+=`<div class="rel"><b>Hardware</b> <span class="tag" data-n="${n.par}">${I(Ce[n.par].n)}</span></div>`),n.rel&&n.rel.length&&(s+=`<div class="rel"><b>Release conditions</b><br>${n.rel.map(r=>"\u2022 "+I(r)).join("<br>")}</div>`),Rt(`${na(eE[n.t]||"server")}<div class="nm">${I(n.n)}</div><div class="ip">${I(n.ip||"\u2014")}</div><span class="tag" style="background:${ms(qs(n))}33;color:${ms(qs(n))}">${I(ao[vc].key(n))}</span>${km("n",n.i)}${n.ctl?`<p class="nsm">${Hi(n.ctl)} ${I(Ei[n.ctl][0])} control</p>`:""}${bE(n.born,n.bsrc,n.died,n.dsrc)}<table>${i.filter(r=>r[1]).map(r=>`<tr><td>${r[0]}</td><td>${I(r[1])}</td></tr>`).join("")}</table>${s}`)}function ys(n){let e=n.nodes.map(s=>Ce[s]),t=go(n,qt),i=[["Layer","L6 Application"],["App ID",n.code],["Decision",(mo[n.dec]||n.dec)+(n.tr?" \xB7 tranche "+n.tr:"")],["Status at "+Lt(qt),t==="gone"?"Switched off (proposed)":t==="ending"?"Switch-off within 120 days":"Running"],["Business units",n.bu.join(", ")],["Criticality",n.crit],["Hosting",n.host],["Vendor",n.vend],["Programme scope",n.sap+(n.rel?" \xB7 release "+n.rel:"")]];Rt(eM(n))}function hm(n){let e=Mi[n.key];Rt(`<div class="nm">${I(n.name)}</div><div class="ip">${n.nodes.length} compute \xB7 ${n.dbs.length} data \xB7 ${n.mws.length} integration</div>${e?`<div class="tl"><div><em>${e.rd?Lt(e.rd):"TBC"}</em><span>${I(e.rdt||"")}</span></div></div><p style="font-size:11.3px;color:#c9d3e3">${I(e.cond)}</p>`:""}<div class="rel"><b>Applications above (L6)</b><br>${n.apps.map(t=>`<span class="tag" data-app="${t}">${I(Ne[t].n)}</span>`).join("")||"\u2014"}</div><div class="rel"><b>Compute (L3)</b><br>${n.nodes.map(t=>`<span class="tag" data-n="${t.i}">${I(t.n)}</span>`).join("")}</div>`)}function Rt(n){let e=document.getElementById("inspector");e.innerHTML=n,e.scrollTop=0,sM(e),e.querySelectorAll("[data-n]").forEach(t=>t.addEventListener("click",()=>Vi(Ce[+t.dataset.n]))),e.querySelectorAll("[data-app]").forEach(t=>t.addEventListener("click",()=>{let i=Ne[+t.dataset.app];te&&te.apps.find(s=>s.A===i)?pm(i):ys(i)}))}function Ac(){let n=document.getElementById("list"),e=Ce.filter((t,i)=>us[i]&&t._st!=="future"&&(!te||t.site===te.id)).sort((t,i)=>t.L-i.L||(t.n<i.n?-1:1));document.getElementById("lc").textContent=e.length+"",n.innerHTML=e.slice(0,400).map(t=>`<div class="it" data-i="${t.i}"><span class="d" style="background:${ms(qs(t))}"></span><div><b style="${t._st==="gone"?"text-decoration:line-through;opacity:.6":""}">${I(t.n)}</b><small>L${t.L} \xB7 ${I(t.typeLabel)} \xB7 ${I(t.appNames[0]||t.appc||"")} \xB7 ${I(t.siteName.slice(0,30))}</small></div><code>${I((t.ip||"").split(",")[0])}</code></div>`).join("")+(e.length>400?`<div class="it"><small>+${e.length-400} more \u2014 refine the filters</small></div>`:"")}document.getElementById("list").addEventListener("click",n=>{let e=n.target.closest(".it[data-i]");e&&Vi(Ce[+e.dataset.i])});function um(){let n=Ce.filter((i,s)=>us[s]&&(i._st==="live"||i._st==="ending")),e=n.filter(i=>i.L<=3),t=(i,s)=>document.getElementById(i).textContent=s.toLocaleString("en-GB");t("kT",e.length),t("kP",e.filter(i=>i.L===2).length),t("kV",e.filter(i=>i.L===3&&i.t!=="cloud_resource").length),t("kC",e.filter(i=>i.t==="cloud_resource").length),t("kD",n.filter(i=>i.L===4).length),t("kA",Ne.filter(i=>i.nodes.length&&go(i,qt)!=="gone"&&i.nodes.some(s=>us[s])).length),t("kE",Ce.filter((i,s)=>us[s]&&i._st==="ending"&&i.L<=3).length),t("kS",new Set(e.map(i=>i.site)).size)}function EE(){let n=document.getElementById("facets");n.innerHTML="",yc.forEach(([e,t])=>{let i={},s=Un[e];Un[e]=new Set,Ce.forEach(l=>{l._st!=="future"&&xc(l)&&(i[l[e]]=(i[l[e]]||0)+1)}),Un[e]=s;let r=[...new Set(Ce.map(l=>l[e]))].sort((l,c)=>(i[c]||0)-(i[l]||0)),a=document.createElement("div");a.className="facet",a.innerHTML=`<h4>${t}${Un[e].size?'<a data-clr="'+e+'">clear</a>':""}</h4>`;let o=document.createElement("div");o.className="chips",r.slice(0,e==="grpName"?45:e==="siteName"?60:30).forEach(l=>{let c=document.createElement("span");c.className="chip"+(Un[e].has(l)?" on":"")+(i[l]?"":" zero");let h={decLabel:"dec",tstate:"time",layerName:"layer",envN:"env",bizN:"biz"}[e],d=h&&ao[h].map[l]!=null?ao[h]:null;c.innerHTML=(d?`<span class="sw" style="background:${ms(d.map[l])}"></span>`:"")+I(l||"\u2014")+`<i>${i[l]||0}</i>`,c.addEventListener("click",()=>{Un[e].has(l)?Un[e].delete(l):Un[e].add(l),Gi()}),o.appendChild(c)}),a.appendChild(o),n.appendChild(a)}),n.querySelectorAll("[data-clr]").forEach(e=>e.addEventListener("click",()=>{Un[e.dataset.clr].clear(),Gi()}))}function dm(){let n=ao[vc];document.getElementById("legend").innerHTML=Object.entries(n.map).filter(([e])=>e!=="Unspecified").map(([e,t])=>`<span><i style="background:${ms(t)}"></i>${e}</span>`).join("")}function Gi(){us=Ce.map(xc),um(),EE(),Ac(),Vu(),fn()}function fm(n){let e=new Set;return n.forEach(t=>{t.nodes.forEach(i=>{e.add(i.i),i.par!=null&&e.add(i.par),(i.dbs||[]).forEach(s=>e.add(s)),(i.mw||[]).forEach(s=>e.add(s))})}),e}function ME(n){(n.nodeLbls||[]).forEach(e=>{e.element.remove(),e.parent&&e.parent.remove(e)}),n.nodeLbls=null}function Zu(n,e=!0){let t=te;n.et=1;let i=()=>n.fet?n.fx2:n.x,s=()=>n.fet?n.fz2:n.z;if(n.nodeLbls||(n.nodeLbls=[],n.nodes.slice(0,90).forEach((r,a)=>{let o=Gt(`${I(r.n)}<small>${I((r.ip||"").split(",")[0])}</small>`,"node",t.layerObjs[3],new T);o.element.style.borderColor=ms(qs(r)),o.element.addEventListener("click",()=>Vi(r)),o.userData.k=a,n.nodeLbls.push(o)})),e){let r=We.position.clone(),a=De.target.clone(),o=new T(i(),t.y3+.6+(n.fet?1:0),s()),l=Math.max(2.2,n.expR*2.4),c=r.clone().sub(o).setY(0).normalize(),h=o.clone().add(new T(c.x*l,l*.75,c.z*l));Pn(1.2,d=>{let u=an(d);We.position.lerpVectors(r,h,u),De.target.lerpVectors(a,o,u)})}}function Wi(n){n.et=0,ME(n)}function io(n,e,t){let i=te;if(i.focusSet=n?fm(n):null,e&&i.focusSet&&e.forEach(()=>{}),i.focusApps=e?new Set(e):null,n){let s=new Set;n.forEach(r=>r.apps.forEach(a=>s.add(a))),e||(i.focusApps=s)}wn=t||null,Yt(),fn(),vs()}function tr(n){let e=te;if(e){if(n.et){Wi(n),e.expanded=e.groups.filter(t=>t.et),e.expanded.length?io(e.expanded,null,e.expanded[e.expanded.length-1].name.slice(0,40)):(e.expanded=null,io(null,null,null));return}e.multi||e.groups.forEach(t=>{t.et&&t!==n&&Wi(t)}),e.famOpen&&!e.famOpen.gs.includes(n)&&(e.groups.forEach(t=>t.fet=0),e.famOpen=null),Zu(n),e.expanded=e.groups.filter(t=>t.et),io(e.expanded,null,n.name.slice(0,40)),hm(n)}}function Rc(){let n=te;n&&(n.groups.forEach(e=>{e.et&&Wi(e),e.fet=0}),n.famOpen=null,n.focusApps=null,n.expanded=null,n.focusApp=null,io(null,null,null),ju())}function pm(n){let e=te;if(ys(n),!e)return;let t=e.apps.find(f=>f.A===n);if(!t)return;e.groups.forEach(f=>{f.et&&Wi(f)}),e.focusApp=n;let i=t.gs;i.reduce((f,g)=>f+g.size,0)<=120&&i.forEach(f=>Zu(f,!1)),e.expanded=i.filter(f=>f.et),e.focusSet=new Set,n.nodes.forEach(f=>{let g=Ce[f];g.site===e.id&&(e.focusSet.add(f),g.par!=null&&e.focusSet.add(g.par),(g.dbs||[]).forEach(y=>e.focusSet.add(y)),(g.mw||[]).forEach(y=>e.focusSet.add(y)),g.host!=null&&e.focusSet.add(g.host))}),e.focusApps=new Set([n.i]),wn=n.n.slice(0,40),Yt(),fn(),vs();let r=new hn;i.forEach(f=>r.expandByPoint(new T(f.x,e.y3,f.z))),r.expandByPoint(t.mesh.position);let a=r.getCenter(new T),o=r.getSize(new T).length(),l=We.position.clone(),c=De.target.clone(),h=Math.max(5.5,o*1.5),d=l.clone().sub(a).setY(0).normalize(),u=a.clone().add(new T(d.x*h,h*.6,d.z*h));Pn(1.3,f=>{let g=an(f);We.position.lerpVectors(l,u,g),De.target.lerpVectors(c,a,g)})}var fM=new T;function wE(n,e){let t=n.y3,i=Math.min(1,e*5),s=[];n.groups.forEach(a=>{a.e+=Math.abs(a.e-a.et)>.001?(a.et-a.e)*i:a.et-a.e,a.fe+=Math.abs(a.fe-a.fet)>.001?(a.fet-a.fe)*i:a.fet-a.fe;let o=an(Math.min(1,Math.max(0,a.e))),l=an(Math.min(1,Math.max(0,a.fe))),c=sn.lerp(a.x,a.fx2,l),h=sn.lerp(a.z,a.fz2,l),d=l*1;a.cxg=c,a.czg=h,a.lift=d;for(let u=a.i0;u<a.i1;u++){let f=n.comp.home[u],g=a.exp[u-a.i0],y=sn.lerp(f.x-a.x,g.x-a.x,o),p=sn.lerp(f.z-a.z,g.z-a.z,o);n.comp.pos[u].set(c+y,t+d+g.y*o,h+p)}if(a.dome){let f=(a.rad+.1)/((a.rad0??a.rad)+.1)*(1+o*(a.expR/(a.rad+.1)-1));a.dome.scale.set(f,1+o*.4,f),a.dome.position.set(c,t-.08+d,h),a.dome.material.opacity=(a.on===!1?.03:.1)*(1-o*.6),a.dome.material.emissiveIntensity=.25+.3*Math.abs(Math.sin(pt*1.6+a.i0)),a.badge.position.set(c+a.rad*.8*(1+o),t+d+a.rad*.7,h)}a.beacon&&(a.beacon.position.x=c,a.beacon.position.z=h,a.beacon.material.opacity=(a.on===!1?.05:.22+.18*Math.abs(Math.sin(pt*2+a.rank)))*(n.focusSet?.15:1)*(1-o*.8));{let f=(a.rad+.06)/((a.rad0??a.rad)+.06)*(1+o*(a.expR/(a.rad+.06)-1));a.ring.scale.set(f,1,f),a.disc.scale.set(f,1,f),a.ring.position.set(c,t-.08+d,h),a.disc.position.set(c,t-.08+d,h)}a.nodeLbls&&a.nodeLbls.forEach(u=>{let f=n.comp.pos[a.i0+u.userData.k];u.position.set(f.x,f.y+.12,f.z),u.element.style.opacity=o>.6?1:0}),a.lbl.position.set(c,t+d+.3+o*.75,h),l>.02&&s.push(c,t+d-.1,h,a.f.x,t-.12,a.f.z)}),(n.fams||[]).forEach(a=>{if(!a.ring)return;let o=a.gs[0].fe,c=a.r/(a.r0||a.r)*(1+an(Math.min(1,Math.max(0,o)))*((a.R2+.6)/a.r-1));a.ring.scale.set(c,1,c),a.floor.scale.set(c,1,c),a.ring.material.opacity=.55+o*.35*Math.abs(Math.sin(pt*2)),a.lbl.position.set(a.x,n.y3+.05+o*1.9,a.z+a.r*c*(1-o*.9))}),n.tether||(n.tether=new as(new ft,new oi({color:ze.gold,transparent:!0,opacity:.6,toneMapped:!1})),n.layerObjs[3].add(n.tether)),n.tether.geometry.setAttribute("position",new $e(s,3)),n.tether.geometry.computeBoundingSphere&&s.length&&n.tether.geometry.computeBoundingSphere();let r=n.groups.some(a=>a.fe>.02||a.e>.02);n.linkGroup&&n.linkGroup.children.forEach(a=>{a.material.opacity=a.userData.op0??(a.userData.op0=a.material.opacity),a.material.opacity=a.userData.op0*(r?.25:1)}),n.heat&&(n.heat.material.opacity=n.focusSet?.12:.3)}function vs(){let n=document.getElementById("hotspots");if(!te){n.style.display="none";return}let e=te;n.style.display="block";let t=e.fams.slice(0,12),i=Math.max(1,t[0]?t[0].size:1),s={lpar:"#A77BFF",vm:"#36D1C4",cloud_resource:"#9fd4ff",host:"#7F8AA0"},r=a=>{let o={};return a.forEach(l=>o[l.t]=(o[l.t]||0)+1),Object.entries(o).map(([l,c])=>`<i style="width:${c/i*100}%;background:${s[l]||"#C9A46A"}" title="${Hp[l]}: ${c}"></i>`).join("")};n.innerHTML=`<h5 id="hsHead">Busiest groups <span>${e.fams.length} families \xB7 ${e.groups.length} groups</span></h5>`+t.map((a,o)=>{let l=a.gs.some(h=>h.et),c=a.gs.flatMap(h=>h.nodes);return`<div class="hs${l?" on":""}" data-f="${o}"><div class="hn"><b>${a.gs.length>1?"\u25B8 ":""}${I(a.name.length>30?a.name.slice(0,29)+"\u2026":a.name)}</b><em>${a.size}</em></div><div class="hb">${r(c)}</div><small>${a.gs.length} group${a.gs.length>1?"s":""} \xB7 ${a.gs.reduce((h,d)=>h+d.dbs.length,0)} DB \xB7 ${new Set(a.gs.flatMap(h=>h.apps)).size} apps</small>
  ${l&&a.gs.length>1?`<div class="sub">${a.gs.map(h=>`<div class="sg${h.et?" on":""}" data-g="${e.groups.indexOf(h)}"><span>${I(h.name.slice(0,30))}</span><em>${h.size}</em></div>`).join("")}</div>`:""}</div>`}).join("")+'<div class="hsf">Select a group to open it. <a id="hsNone">collapse all</a></div>',document.getElementById("hsHead").addEventListener("click",()=>n.classList.toggle("min")),n.querySelectorAll(".hs").forEach(a=>a.addEventListener("click",o=>{let l=o.target.closest(".sg");if(l){o.stopPropagation();let h=e.groups[+l.dataset.g];e.groups.forEach(d=>{d.et&&d!==h&&Wi(d)}),Zu(h),e.expanded=[h],io([h],null,h.name.slice(0,40)),hm(h);return}let c=t[+a.dataset.f];c.gs.length===1?tr(c.gs[0]):ar(c)})),document.getElementById("hsNone").addEventListener("click",Rc)}function ar(n){let e=te;if(e.groups.forEach(c=>{c.et&&Wi(c),c.fet=n.gs.includes(c)&&n.gs.length>1?1:0}),e.famOpen=n,n.gs.length===1){tr(n.gs[0]);return}e.expanded=null,e.focusSet=fm(n.gs);let t=new Set;n.gs.forEach(c=>c.apps.forEach(h=>t.add(h))),e.focusApps=t,wn=null,Yt(),fn(),vs(),Rt(`<div class="nm">${I(n.name)}</div><div class="ip">${n.gs.length} groups \xB7 ${n.size} compute \xB7 ${n.gs.reduce((c,h)=>c+h.dbs.length,0)} databases</div><div class="rel"><b>Groups in this congregation</b><br>${n.gs.map(c=>`<span class="tag" data-g="${e.groups.indexOf(c)}">${I(c.name)} \xB7 ${c.size}</span>`).join("")}</div><div class="rel"><b>Applications (L6)</b><br>${[...t].map(c=>`<span class="tag" data-app="${c}">${I(Ne[c].n)}</span>`).join("")}</div>`),document.querySelectorAll("#inspector [data-g]").forEach(c=>c.addEventListener("click",()=>tr(e.groups[+c.dataset.g])));let i=new T(n.x,e.y3+1,n.z),s=Math.max(4,n.R2*2.4+2.5),r=We.position.clone(),a=De.target.clone(),o=r.clone().sub(i).setY(0).normalize(),l=i.clone().add(new T(o.x*s,s*.8,o.z*s));Pn(1.3,c=>{let h=an(c);We.position.lerpVectors(r,l,h),De.target.lerpVectors(a,i,h)})}function SE(){let n=te,e=n.groups.filter(t=>t.et);return e.length&&n.famOpen?(e.forEach(Wi),n.expanded=null,ar(n.famOpen),!0):e.length||n.famOpen||n.focusApps?(Rc(),!0):!1}var lo=1,Fn=!0;function mm(n){let e=new Map,t=(r,a)=>{e.has(r)||e.set(r,new Set),e.has(a)||e.set(a,new Set),e.get(r).add(a),e.get(a).add(r)},i=new Set(n.list.map(r=>r.i)),s=new Set(n.apps.map(r=>r.A.i));n.list.forEach(r=>{let a="n:"+r.i;e.has(a)||e.set(a,new Set),r.par!=null&&i.has(r.par)&&t(a,"n:"+r.par),(r.dbs||[]).forEach(o=>t(a,"n:"+o)),(r.mw||[]).forEach(o=>t(a,"n:"+o)),r.host!=null&&i.has(r.host)&&t(a,"n:"+r.host),(r.apps||[]).forEach(o=>{s.has(o)&&t(a,"a:"+o)})}),n.apps.forEach(r=>{t("a:"+r.A.i,"b:"+(r.A.bu[0]||"Shared by everyone"))}),(Ie.flows||[]).forEach(([r,a])=>{s.has(r)&&s.has(a)&&t("a:"+r,"a:"+a)}),n.adj=e}var co=n=>n[0]==="a"?6:n[0]==="b"?7:Ce[+n.slice(2)].L;function Cc(n){let e=n.trace,t=new Map,i=e.sel.slice();i.forEach(r=>t.set(r,0));for(let r=1;r<=lo;r++){let a=[];i.forEach(o=>(n.adj.get(o)||[]).forEach(l=>{t.has(l)||(t.set(l,r),a.push(l))})),i=a}let s=r=>{(n.adj.get(r)||[]).forEach(a=>{if(t.has(a))return;let o=co(r),l=co(a);(r[0]==="n"&&(l===2&&o===3||l>=6)||r[0]==="a"&&a[0]==="b"||o>=4&&o<=5&&l===3)&&(t.set(a,99),s(a))})};[...t.keys()].forEach(s),e.set=t,e.nodes=new Set,e.apps=new Set,e.bus=new Set,t.forEach((r,a)=>{a[0]==="n"?e.nodes.add(+a.slice(2)):a[0]==="a"?e.apps.add(+a.slice(2)):e.bus.add(a.slice(2))})}function so(n,e){if(e[0]==="a"){let s=n.apps.find(r=>r.A.i===+e.slice(2));return s?s.mesh.position.clone():null}if(e[0]==="b"){let s=n.bus.find(r=>r.name===e.slice(2));return s?s.mesh.position.clone():null}let t=Ce[+e.slice(2)],i=lm(t);return i?i.p:null}function vo(n){n.traceGroup&&(n.traceGroup.traverse(i=>{i.geometry&&i.geometry.dispose()}),n.scene.remove(n.traceGroup)),n.tracePk&&n.tracePk.pts&&n.scene.remove(n.tracePk.pts),n.traceGroup=new vt,n.scene.add(n.traceGroup);let e=new Kn(n.scene,.09);if(n.tracePk=e,!n.trace)return;let t=new Set;n.trace.set.forEach((i,s)=>{(n.adj.get(s)||[]).forEach(r=>{if(!n.trace.set.has(r))return;let a=s<r?s+"|"+r:r+"|"+s;if(t.has(a))return;t.add(a);let o=so(n,s),l=so(n,r);if(!o||!l)return;let c=Math.max(co(s),co(r)),h=parseInt(vi[c-1][2].slice(1),16),d=o.clone().lerp(l,.5);d.y+=.15;let u=new Rn(o,d,l);n.traceGroup.add(Gs(o,l,h,ze.amber,.085,.5,.1)),e.add(u,h,2,.8,u.getLength()/2)})}),n.trace.sel.forEach(i=>{let s=so(n,i);if(!s)return;let r=new we(new ls(.2,.02,10,40).rotateX(Math.PI/2),new qe({color:new Se(ze.orange).multiplyScalar(2.5),toneMapped:!1}));r.position.copy(s),r.userData.spin=1,n.traceGroup.add(r)}),e.build()}function bi(n,e){let t=te;if(!t)return;t.adj||mm(t),t.groups.some(s=>s.e>.01||s.fe>.01)&&(t.groups.forEach(s=>{s.et&&Wi(s),s.et=0,s.e=0,s.fet=0,s.fe=0}),t.famOpen=null,t.focusSet=null,t.focusApps=null),(!t.trace||!e)&&(t.trace={sel:[]});let i=t.trace.sel.indexOf(n);if(e&&i>=0?t.trace.sel.splice(i,1):i<0&&t.trace.sel.push(n),!t.trace.sel.length){Pc();return}Cc(t),setTimeout(()=>{vo(t)},60),fn(),zi(),wn="Trace \xB7 "+Lu(t.trace.sel[0]).slice(0,30)+(t.trace.sel.length>1?" +"+(t.trace.sel.length-1):""),Yt(),gm(t)}function Pc(){let n=te;n&&(n.trace=null,wn=null,Yt(),vo(n),fn(),zi(),vs())}function gm(n){let e=new hn;if(n.trace.set.forEach((l,c)=>{let h=so(n,c);h&&e.expandByPoint(h)}),e.isEmpty())return;let t=e.getCenter(new T),i=Math.max(2.5,e.getSize(new T).length())*(Bn?1.5:1),s=We.position.clone(),r=De.target.clone(),a=s.clone().sub(t).setY(0).normalize();isFinite(a.x)||a.set(1,0,1).normalize();let o=t.clone().add(new T(a.x*i*1.25,i*.5,a.z*i*1.25));Pn(1.2,l=>{let c=an(l);We.position.lerpVectors(s,o,c),De.target.lerpVectors(r,t,c)})}var Lu=n=>n[0]==="a"?Ne[+n.slice(2)].n:n[0]==="b"?n.slice(2):Ce[+n.slice(2)].n;function zi(){let n=document.getElementById("trace"),e=te;if(!e||!e.trace){n.style.display="none",document.getElementById("hotspots").style.visibility="";return}document.getElementById("hotspots").style.visibility="hidden",n.style.display="block";let t=e.trace,i={1:[e.st.name]};t.set.forEach((r,a)=>{let o=co(a);(i[o]=i[o]||[]).push(a)});let s=new Set;t.apps.forEach(r=>Ne[r].nodes.forEach(a=>{Ce[a].site!==e.id&&s.add(Ce[a].site)})),n.innerHTML=`<h5>End-to-end trace <a id="trClear">clear \u2715</a></h5><div class="trsel">${t.sel.map(r=>`<span class="tag on" data-k="${I(r)}">${I(Lu(r).slice(0,30))} \u2715</span>`).join("")}</div>
 <div class="trrow"><span>Depth</span>${[1,2,3,4].map(r=>`<button class="ghost${r===lo?" on":""}" data-d="${r}">${r}</button>`).join("")}<span style="margin-inline-start:8px">Mode</span><button class="ghost${Fn?" on":""}" id="trIso">Isolate</button><button class="ghost${Fn?"":" on"}" id="trHi">Highlight</button></div>
 ${vi.slice().reverse().map(([r,a,o])=>{let l=r===1?[]:i[r]||[];return`<div class="trl"><i style="background:${o}"></i><b>L${r} ${a}</b><em>${r===1?"1 site":l.length}</em><div>${r===1?`<span class="tag">${I(e.st.name)}</span>${s.size?`<span class="tag" title="Same applications also run at other sites">+${s.size} other site${s.size>1?"s":""}</span>`:""}`:l.slice(0,14).map(c=>`<span class="tag" data-k="${I(c)}">${I(Lu(c).slice(0,26))}</span>`).join("")+(l.length>14?`<span class="tag">+${l.length-14}</span>`:"")}</div></div>`}).join("")}
 <div class="hsf">Click any component to trace it \xB7 Shift+click to add more \xB7 Esc to clear</div>`,n.querySelector("#trClear").onclick=Pc,n.querySelectorAll("[data-d]").forEach(r=>r.onclick=()=>{lo=+r.dataset.d,Cc(e),vo(e),fn(),zi(),gm(e)}),n.querySelector("#trIso").onclick=()=>{Fn=!0,fn(),zi()},n.querySelector("#trHi").onclick=()=>{Fn=!1,fn(),zi()},n.querySelectorAll(".trsel [data-k]").forEach(r=>r.onclick=()=>bi(r.dataset.k,!0)),n.querySelectorAll(".trl [data-k]").forEach(r=>r.onclick=a=>{let o=r.dataset.k;if(a.shiftKey)return bi(o,!0);o[0]==="n"?Tc(Ce[+o.slice(2)]):o[0]==="a"&&ys(Ne[+o.slice(2)]);let l=so(e,o);l&&cm(l,null,1.8)})}var $i=document.getElementById("tbRange");$i.min=nc;$i.max=ic;$i.step=Jr;$i.value=Cn(qt);var Jl=n=>(Cn(n)-nc)/(ic-nc)*100;{let n=document.getElementById("ticks");yt.forEach(i=>{let s=document.createElement("div");s.className="tick "+i.kind,s.style.left=Jl(i.d)+"%",s.dataset.t=Lt(i.d)+" \u2014 "+i.title.slice(0,70),s.addEventListener("click",()=>hi(i.d)),n.appendChild(s)});let e=document.getElementById("futureBand");e.style.left=Jl(mn)+"%",e.style.width=100-Jl(mn)+"%";let t=document.getElementById("yrs");for(let i=2024;i<=2028;i++){let s=document.createElement("span");s.style.left=Jl(i+"-01-01")+"%",s.textContent=i,t.appendChild(s)}}function ym(n){return n<mn?n<=Uu?Zn.baseLabel:"History":n===mn?"Today":"Plan"}function hi(n,e){qt=n,$i.value=Cn(n),document.getElementById("tbD").textContent=Lt(n),document.getElementById("tbP").textContent=ym(n),Gp(),e?(us=Ce.map(xc),um(),Vu(),fn()):Gi(),sa()}var Up=null;$i.addEventListener("input",()=>{clearTimeout(Up);let n=gc(+$i.value);document.getElementById("tbD").textContent=Lt(n),Up=setTimeout(()=>hi(n,!0),40)});$i.addEventListener("change",()=>hi(gc(+$i.value)));document.getElementById("nowBtn").addEventListener("click",()=>hi(mn));var $r=null;document.getElementById("playBtn").addEventListener("click",n=>{if($r){clearInterval($r),$r=null,n.target.textContent="Play",Gi();return}n.target.textContent="Pause";let e=Cn(qt);e>=ic-Jr&&(e=nc),$r=setInterval(()=>{if(e+=12*Jr,e>=ic){clearInterval($r),$r=null,n.target.textContent="Play",Gi();return}hi(gc(e),!0)},70)});var xm=document.getElementById("tm"),Lc=new gi,ds=new en(42,innerWidth/innerHeight,.1,4e3);ds.position.set(0,-2,25);ds.lookAt(0,9,-60);{let n=document.createElement("canvas");n.width=2048,n.height=1024;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,1024);t.addColorStop(0,"#0c1240"),t.addColorStop(.35,"#25266f"),t.addColorStop(.55,"#4a3486"),t.addColorStop(.75,"#7a4a8e"),t.addColorStop(1,"#151546"),e.fillStyle=t,e.fillRect(0,0,2048,1024);for(let r=0;r<900;r++)e.fillStyle=["#ffb454","#8fa4ff","#ff94b6","#ffffff"][r%4],e.globalAlpha=Math.random()*.7,e.fillRect(Math.random()*2048,Math.random()*640,1.5,1.5);e.globalAlpha=1;let i=new Xn(n);i.colorSpace=Mt;let s=new we(new li(1500,64,32),new qe({map:i,side:tn,toneMapped:!1}));s.rotation.y=-Math.PI/2,Lc.add(s)}Lc.add(new kl(16777215,1));var Op=15,Fp=9.4,ho=[],vm=["server","rack","cells","cloud","drum","app","gpu","edge"],_m={};vm.forEach(n=>{let e=qp(n);if(e){let t=new Image;t.onload=()=>{_m[n]=t,typeof ho<"u"&&ho.forEach(i=>i.tex=null)},t.src=e}});function TE(n){let e=yt[n],t=n>0?yt[n-1].d:null,i=qb(e.d,t),s=document.createElement("canvas");s.width=1600,s.height=1e3;let r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,1e3);a.addColorStop(0,"#34379a"),a.addColorStop(.5,"#25266f"),a.addColorStop(1,"#1b1d52"),r.fillStyle=a,r.fillRect(0,0,1600,1e3),r.fillStyle="#1b1d52",r.fillRect(0,0,1600,96),r.fillStyle=e.kind==="prop"?"#ff94b6":e.kind==="now"?"#ffb454":e.kind==="base"?"#fff1d8":"#8fa4ff",r.fillRect(0,96,1600,8),[[40,"#ff7f6b"],[78,"#ffb454"],[116,"#4fd6c2"]].forEach(([g,y])=>{r.fillStyle=y,r.beginPath(),r.arc(g,48,13,0,7),r.fill()}),r.fillStyle="#e9dfcf",r.font="600 30px Archivo, Arial",r.fillText((Zn.org+" \xB7 "+Zn.estate+" \xB7 7-layer view").slice(0,70),170,58),r.fillStyle="#fff",r.font="600 92px Archivo, Arial",r.fillText(Lt(e.d),60,215);let o={base:("FIRST RECORD \xB7 "+Zn.baseLabel).toUpperCase().slice(0,40),src:"HISTORY",now:"TODAY",prop:"PLAN"}[e.kind];r.font="700 26px Archivo, Arial";let l=r.measureText(o).width+36;r.fillStyle=e.kind==="prop"?"rgba(255,176,32,.2)":e.kind==="now"?"rgba(242,107,33,.25)":"rgba(61,139,255,.2)",r.fillRect(60,240,l,46),r.fillStyle=e.kind==="prop"?"#FFB020":e.kind==="now"?"#ffb48a":"#9cc4ff",r.fillText(o,78,273),r.fillStyle="#d6e0ef",r.font="32px Archivo, Arial";let c=e.title.split(" "),h="",d=345;for(let g of c)r.measureText(h+g).width>1450&&(r.fillText(h,60,d),d+=40,h=""),h+=g+" ";r.fillText(h,60,d),[["Servers and devices",i.live,"#36D1C4"],["Equipment",i.phys,"#FF8A5C"],["Virtual",i.virt,"#36D1C4"],["Cloud",i.cloud,"#9fd4ff"],["Data stores",i.db,"#5AA2FF"],["Applications",i.apps,"#E9C99A"],["Power servers",i.frames,"#FF8A5C"],["AIX partitions",i.lpar,"#B79BFF"]].forEach(([g,y,p],m)=>{let _=60+m%4*370,v=480+Math.floor(m/4)*170;r.fillStyle="rgba(16,18,70,.72)",r.beginPath(),r.roundRect(_,v,340,145,22),r.fill();let x=_m[vm[m]];x?r.drawImage(x,_+212,v+8,128,128):(r.fillStyle=p,r.fillRect(_+20,v+20,30,6)),r.fillStyle="#fdf6ec",r.font="600 64px Archivo, Arial",r.fillText(y.toLocaleString("en-GB"),_+28,v+80),r.fillStyle="#d9d5ff",r.font="600 20px Archivo, Arial",r.fillText(g,_+28,v+120)}),r.font="600 30px Archivo, Arial",r.fillStyle="#3BE38A",r.fillText("+ "+i.born+" new",60,870),r.fillStyle="#FF6B7E",r.fillText("\u2212 "+i.died+" stopped",470,870),r.fillStyle="#FFB020",r.fillText(i.ending+" stop in 120 days",900,870),r.fillStyle="#9aa8c0",r.fillText(i.appsGone+" applications stopped",1290,870),r.fillStyle="#7f8ea8",r.font="22px Archivo, Arial",r.fillText((e.note||"").slice(0,130),60,940);let f=new Xn(s);return f.colorSpace=Mt,f.anisotropy=8,f}yt.forEach((n,e)=>{let t=new we(new Nn(Op,Fp),new qe({transparent:!1,color:16777215,toneMapped:!1}));t.userData.i=e,Lc.add(t);let i=new as(new Oa(new Nn(Op,Fp)),new oi({color:n.kind==="prop"?16749750:n.kind==="now"?16757844:9413887,transparent:!0}));t.add(i),ho.push({m:t,fr:i,tex:null})});var kn=0,hc=0,zn=!1,bm=null;function Ju(){ho.forEach((e,t)=>{let i=hc-t,s=i>-1.2&&i<14;if(e.m.visible=s,!!s){if(e.tex||(e.tex=TE(t),e.m.material.map=e.tex,e.m.material.needsUpdate=!0),i>=0){e.m.position.set(0,i*4+1.2,-i*9);let r=i>10?Math.max(0,1-(i-10)/3):1;e.m.material.transparent=r<1,e.m.material.opacity=r,e.m.material.color.setScalar(Math.max(.35,1-i*.06)),e.m.scale.setScalar(1)}else e.m.position.set(0,1.2+i*3,-i*-14),e.m.material.transparent=!0,e.m.material.opacity=Math.max(0,1+i*1.6),e.m.material.color.setScalar(1),e.m.scale.setScalar(1-i*.1);e.fr.material.opacity=e.m.material.opacity*(Math.abs(i)<.3?1:.6),e.m.renderOrder=-Math.round(i*10)}}),document.querySelectorAll("#tmRuler .r").forEach((e,t)=>e.classList.toggle("sel",t===kn));let n=yt[kn];document.getElementById("tmDate").textContent=Lt(n.d),document.getElementById("tmInfo").textContent=(n.kind==="prop"?"Plan: ":n.kind==="now"?"Today: ":n.kind==="base"?"First record: ":"History: ")+n.title.slice(0,110),document.getElementById("tmRestore").textContent="Open "+Lt(n.d)}{let n=document.getElementById("tmRuler");yt.forEach((e,t)=>{let i=document.createElement("div");i.className="r "+(e.kind==="prop"?"prop":e.kind==="now"?"now":""),i.textContent=e.kind==="now"?"Now \xB7 "+Lt(e.d):new Date(Cn(e.d)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),i.title=e.title,i.addEventListener("click",()=>xs(t)),i.addEventListener("mouseenter",()=>{Math.abs(t-kn)<=2}),n.appendChild(i)})}function xs(n){kn=sn.clamp(n,0,yt.length-1),Ju()}function Ic(){zn=!0,document.body.classList.add("tmopen"),De.autoRotate=!1,xm.classList.add("show"),bm={scene:$t.scene,cam:$t.camera},$t.scene=Lc,$t.camera=ds,ds.aspect=innerWidth/innerHeight,ds.updateProjectionMatrix(),Qt.strength=.12,Qt.threshold=.95;let n=yt.findIndex(e=>e.d>=qt);n<0&&(n=yt.length-1),yt[n].d>qt&&n>0&&n--,kn=n,hc=n+3,Ju(),document.getElementById("labels").style.visibility="hidden"}function Qr(n){zn&&(zn=!1,document.body.classList.remove("tmopen"),De.autoRotate=ki&&ct==="globe",xm.classList.remove("show"),$t.scene=bm.scene,$t.camera=We,document.getElementById("labels").style.visibility="",$t.scene===It?(Qt.strength=.8,Qt.threshold=.45):(Qt.strength=.55,Qt.threshold=.8),n&&hi(yt[kn].d))}window.tmResize=()=>{ds.aspect=innerWidth/innerHeight,ds.updateProjectionMatrix()};document.getElementById("tmBtn").addEventListener("click",Ic);document.getElementById("tmCancel").addEventListener("click",()=>Qr(!1));document.getElementById("tmRestore").addEventListener("click",()=>Qr(!0));document.getElementById("tmUp").addEventListener("click",()=>xs(kn-1));document.getElementById("tmDown").addEventListener("click",()=>xs(kn+1));document.getElementById("tmCanvas").addEventListener("wheel",n=>{n.preventDefault(),xs(kn+(n.deltaY>0?-1:1))},{passive:!1});document.getElementById("tmCanvas").addEventListener("click",n=>{let e=new ie(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),t=new qa;t.setFromCamera(e,ds);let i=t.intersectObjects(ho.filter(s=>s.m.visible).map(s=>s.m))[0];if(i){let s=i.object.userData.i;s===kn?Qr(!0):xs(s)}});var ki=!Xb;document.getElementById("zIn").addEventListener("click",()=>oo(.72));document.getElementById("zOut").addEventListener("click",()=>oo(1.38));document.getElementById("spinBtn").addEventListener("click",n=>{ki=!ki,De.autoRotate=ki&&!zn,n.target.classList.toggle("on",ki),n.currentTarget.setAttribute("aria-pressed",ki)});document.getElementById("resetBtn").addEventListener("click",()=>{if(bt)return td();te?ju():(On=null,Yt(),Kr())});{let n=document.getElementById("gccBtn"),e=ht[Zr].country;n.title="Globe: zoom to "+(Jn[e]||e)+" \xB7 Site: top view"}document.getElementById("gccBtn").addEventListener("click",()=>{if(bt)return nd("top");if(te)return Sc("top");Yu(ht[Zr].country)});document.getElementById("worldBtn").addEventListener("click",()=>{if(bt)return nd("iso");if(te)return Sc("iso");er(()=>{On=null,Yt(),Gu(30,30,320,1.4)})});document.getElementById("upBtn2").addEventListener("click",wc);["front","side"].forEach(n=>document.getElementById(n+"Btn").addEventListener("click",()=>bt?nd(n):te&&Sc(n)));document.getElementById("q").addEventListener("input",n=>{ac=n.target.value.trim().toLowerCase(),Gi()});document.getElementById("scheme").addEventListener("change",n=>{vc=n.target.value,dm(),Gi()});document.getElementById("reset").addEventListener("click",()=>{yc.forEach(([n])=>Un[n].clear()),ac="",document.getElementById("q").value="",Gi()});document.getElementById("sites").innerHTML='<option value="">Fly to a site\u2026</option>'+Object.values(ht).sort((n,e)=>(n.country+n.name).localeCompare(e.country+e.name)).map(n=>`<option value="${n.id}">${I(Jn[n.country]||n.country)} \xB7 ${I(n.name)} (${Ce.filter(e=>e.site===n.id&&e.L<=3).length})</option>`).join("");document.getElementById("sites").addEventListener("change",n=>{if(n.target.value){let e=n.target.value;n.target.value="",Tn(e)}});{let n=document.getElementById("layerList");n.innerHTML=vi.slice().reverse().map(([e,t,i])=>`<label><input type="checkbox" data-l="${e}" checked>${na(["hq","rack","server","drum","ring","app","shop"][e-1],"s")}<span style="color:${i}">${t}</span></label>`).join(""),n.querySelectorAll("input").forEach(e=>e.addEventListener("change",()=>{bc[+e.dataset.l]=e.checked,ia()}))}function Em(){let n=te;if(!n||ct!=="site")return;let e=We.position.clone(),t=De.target.clone(),i=n.trace?n.trace.sel.slice():null,s=n.famOpen?n.famOpen.name:null,r=n.gap;wi.style.opacity=.6,setTimeout(()=>{if(Mc(),te=om(n.id),te.gap=r,Wu(te),$t.scene=te.scene,fn(),ia(),We.position.copy(e),De.target.copy(t),De.maxDistance=Math.max(te.W,te.D)*2.6,s){let a=te.fams.find(o=>o.name===s);a&&ar(a)}i&&(mm(te),te.trace={sel:i},Cc(te),vo(te),fn(),zi()),vs(),wi.style.opacity=0},40)}function Iu(n,e,t){rn[n]=e,document.getElementById("sp_"+n+"_v").textContent=e.toFixed(2)+"\xD7",te&&(n==="hw"?t||Em():n!=="lbl"&&$u(te))}["hw","grp","node","lbl"].forEach(n=>{let e=document.getElementById("sp_"+n);e.addEventListener("input",()=>Iu(n,+e.value,!0)),e.addEventListener("change",()=>Iu(n,+e.value,!1))});var ea=n=>{let e=n.hw!==rn.hw;Object.entries(n).forEach(([t,i])=>{rn[t]=i,document.getElementById("sp_"+t).value=i,document.getElementById("sp_"+t+"_v").textContent=i.toFixed(2)+"\xD7"}),te&&(e?Em():$u(te))};document.getElementById("spDeclutter").addEventListener("click",()=>ea({hw:1.6,grp:1.8,node:1.6,lbl:.7}));document.getElementById("spCompact").addEventListener("click",()=>ea({hw:1,grp:.8,node:.85,lbl:1}));document.getElementById("spReset").addEventListener("click",()=>ea({hw:1,grp:1,node:1,lbl:1}));addEventListener("keydown",n=>{n.target.tagName==="INPUT"&&n.target.type!=="range"||zn||!te||(n.key==="]"?ea({hw:rn.hw,grp:Math.min(3,rn.grp+.2),node:Math.min(3,rn.node+.15),lbl:rn.lbl}):n.key==="["&&ea({hw:rn.hw,grp:Math.max(.6,rn.grp-.2),node:Math.max(.6,rn.node-.15),lbl:rn.lbl}))});document.getElementById("gap").addEventListener("input",n=>{te&&(te.gap=(te.big?cc.dc:cc.small)*+n.target.value,Wu(te),fn(),ia())});document.getElementById("lcHead").addEventListener("click",()=>{let n=document.getElementById("layerctl").classList.toggle("open");document.getElementById("hotspots").classList.toggle("min",n)});document.getElementById("linksChk").addEventListener("change",n=>{Qs=n.target.checked,ia()});document.getElementById("ghostChk").addEventListener("change",n=>{Fu=n.target.checked,fn(),Vu()});var qr=new qa,Bp=new ie,eo=document.getElementById("tip"),ec=null;function _o(){eo.style.display="none"}function Mm(n){if(Bp.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),qr.setFromCamera(Bp,We),ct==="net")return qE();if(ct==="globe"){let e=qr.intersectObjects(Object.values(gs).map(s=>s.hit))[0],t=qr.intersectObject(tm)[0];if(e&&(!t||e.distance<t.distance+.5))return{site:e.object.userData.site};let i=ra?qr.intersectObjects(Sn.hit)[0]:null;return i&&(!t||i.distance<t.distance)?{gflow:i.object.userData.gflow}:null}if(ct==="site"&&te){let e=te.pick.filter(i=>{let s=i;for(;s;){if(s.visible===!1)return!1;s=s.parent}return!0}),t=qr.intersectObjects(e,!1);for(let i of t){let s=i.object;if(s.isInstancedMesh){let r=s.userData.recs[i.instanceId];if(xi(r)===0)continue;return{rec:r}}if(s.userData.rec){if(!s.visible)continue;return{rec:s.userData.rec}}if(s.userData.app)return{app:s.userData.app};if(s.userData.bu)return{bu:s.userData.bu};if(s.userData.gate)return{gate:s.userData.gate};if(s.userData.group)return{group:s.userData.group};if(s.userData.fam)return{fam:s.userData.fam}}}return null}Xt.domElement.addEventListener("pointermove",n=>{if(zn)return;let e=Mm(n);if(Ru=null,!e){_o(),Xt.domElement.style.cursor="";return}Xt.domElement.style.cursor="pointer";let t="";if(e.net)t=XE(e.net);else if(e.gflow)t=RE(e.gflow);else if(e.gate)t=PE(e.gate);else if(e.site){let i=gs[e.site];Ru=i;let s=Ce.filter(r=>r.site===e.site&&r.L<=3);t=`<b>${I(i.st.name)}</b><br>${I(i.st.city)} \xB7 ${I(Jn[i.st.country]||i.st.country)}<br>${i.count} live of ${s.length} servers at ${Lt(qt)}<br><span style="color:#ffb48a">Click to enter ${i.st.kind==="cloud"?"the cloud region":"the 7-layer view"}</span>`}else if(e.rec){let i=e.rec;t=`<b>${I(i.n)}</b> <code>${I(i.ip||"")}</code><br>L${i.L} \xB7 ${I(i.typeLabel)} \xB7 ${I(i.tstate)}<br>${I(i.appNames.slice(0,3).join(", ")||i.appc||"")}<br>${I(i.os||i.ver||i.model||"")}<br>${I(i.decLabel)}${i.died?" \xB7 ends "+Lt(i.died):""}`}else if(e.app){let i=e.app;t=`<b>${I(i.n)}</b> ${I(i.code)}<br>L6 Application \xB7 ${I(mo[i.dec]||i.dec)}${i.tr?" \xB7 "+i.tr:""}${i.died?"<br>Switch-off "+Lt(i.died)+" (proposed)":""}<br>${i.nodes.length} hosts`}else e.bu?t=`<b>${I(e.bu.name)}</b><br>L7 Business \xB7 ${e.bu.as.length} applications here`:e.fam?t=`<b>\u25C6 ${I(e.fam.name)}</b><br>${e.fam.gs.length} groups \xB7 ${e.fam.size} compute<br><span style="color:#ffb48a">Click to expand the whole congregation</span>`:e.group&&(t=`<b>${I(e.group.name)}</b><br>${e.group.size} compute \xB7 ${e.group.dbs.length} databases \xB7 ${e.group.apps.length} applications<br><span style="color:#ffb48a">Click to ${e.group.et?"collapse":"expand"} this congregation</span>`);eo.innerHTML=t,eo.style.display="block",eo.style.left=Math.min(n.clientX+16,innerWidth-330)+"px",eo.style.top=n.clientY+14+"px"});Xt.domElement.addEventListener("pointerdown",n=>ec=[n.clientX,n.clientY]);Xt.domElement.addEventListener("pointerup",n=>{if(zn||!ec||Math.hypot(n.clientX-ec[0],n.clientY-ec[1])>5)return;let e=Mm(n);if(!e){ct==="net"&&Le&&(Le.sel||Le.path)&&Eo();return}e.site||pn("details"),e.net?YE(e.net):e.gflow?wm(e.gflow):e.gate?Sm(e.gate):e.site?Tn(e.site):e.rec?te&&e.rec.site===te.id?(Tc(e.rec),bi("n:"+e.rec.i,n.shiftKey)):Vi(e.rec):e.app?(ys(e.app),bi("a:"+e.app.i,n.shiftKey)):e.group?tr(e.group):e.fam?ar(e.fam):e.bu&&(bi("b:"+e.bu.name,n.shiftKey),Rt(`<div class="nm">${I(e.bu.name)}</div><div class="ip">L7 Business \xB7 ${e.bu.as.length} applications at this site</div><div class="rel">${e.bu.as.map(t=>`<span class="tag" data-app="${t.A.i}">${I(t.A.n)}</span>`).join("")}</div>`))});addEventListener("keydown",n=>{if(!(/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(n.target.tagName)&&n.target.type!=="range"&&n.key!=="Escape")&&!document.querySelector("dialog[open]")){if(zn){n.key==="ArrowUp"?(xs(kn-1),n.preventDefault()):n.key==="ArrowDown"?(xs(kn+1),n.preventDefault()):n.key==="Enter"?Qr(!0):n.key==="Escape"&&Qr(!1);return}n.key==="Escape"||n.key==="Backspace"?(wc(),n.preventDefault()):n.key==="+"||n.key==="="?oo(.72):n.key==="-"?oo(1.38):n.key===" "?(document.getElementById("spinBtn").click(),n.preventDefault()):n.key.toLowerCase()==="t"&&!bt&&Ic()}});var Si=(()=>{let n=Ne.map(()=>({}));return Ce.forEach(e=>(e.apps||[]).forEach(t=>{n[t][e.site]=(n[t][e.site]||0)+(e.L===3||e.L===4?2:1)})),n.map(e=>{let t=null,i=-1;for(let[s,r]of Object.entries(e))(r>i||r===i&&s===Zr)&&(t=s,i=r);return t})})(),Xs=16757844,AE=6085833,ra=!0,uo=n=>String(n||"").replace(/^\[|\]$/g,"").replace(/'/g,"").trim(),Sn={group:new vt,pk:new Kn(It,1.15),pairs:[],hit:[]};It.add(Sn.group);{let n={};(Ie.flows||[]).forEach((e,t)=>{let i=Si[e[0]],s=Si[e[1]];if(!i||!s||i===s||!ht[i]||!ht[s])return;let r=i<s?i+"|"+s:s+"|"+i,a=n[r]||(n[r]={a:i<s?i:s,b:i<s?s:i,ab:[],ba:[]});(i===a.a?a.ab:a.ba).push(t)}),Object.values(n).forEach(e=>{let t=ht[e.a],i=ht[e.b],s=Qn(t.lat,t.lon,_t),r=Qn(i.lat,i.lon,_t),a=s.distanceTo(r);if(a<.12)return;let o=s.clone().add(r).multiplyScalar(.5).normalize().multiplyScalar(_t+Math.max(1.6,a*.48)),l=new Rn(s.clone().multiplyScalar(1.003),o,r.clone().multiplyScalar(1.003)),c=e.ab.length+e.ba.length,h=Math.min(.16,.03+.016*Math.log2(1+c))*Math.min(1,.35+a/25),d=new we(new En(l,64,h,6),new qe({color:new Se(Xs).multiplyScalar(1.3),transparent:!0,opacity:.7,toneMapped:!1,blending:Nt,depthWrite:!1})),u=new we(new En(l,32,Math.max(.35,Math.min(2.2,a*.05)),5),new qe({visible:!1}));u.userData.gflow=e,Sn.group.add(d,u),Sn.hit.push(u),e.line=d,e.d=a;let f=Math.max(.35,a/12);e.ab.length&&Sn.pk.add(l,Xs,Math.min(7,1+Math.ceil(e.ab.length/2)),.3,f),e.ba.length&&Sn.pk.add({getPointAt:(g,y)=>l.getPointAt(1-g,y)},Xs,Math.min(7,1+Math.ceil(e.ba.length/2)),.3,f),Sn.pairs.push(e)})}Sn.pk.build();function uc(n){return n.map(e=>{let t=Ie.flows[e],i=uo(t[2]);return`<div class="nfl" data-flow="${e}"><b>${I(Ne[t[0]].n)}</b> \u2192 <b>${I(Ne[t[1]].n)}</b>${i?`<small>${I(i.slice(0,150))}</small>`:""}</div>`}).join("")}function RE(n){let e=ht[n.a],t=ht[n.b],i=[...n.ab,...n.ba];return`<b>Data flows</b><br>${I(e.name)} ${I(t.name)}<br>${n.ab.length} one way \xB7 ${n.ba.length} the other<br><span style="color:#c9d3e3">${i.slice(0,4).map(s=>I(Ne[Ie.flows[s][0]].n)+" \u2192 "+I(Ne[Ie.flows[s][1]].n)).join("<br>")}${i.length>4?"<br>\u2026":""}</span><br><span style="color:#ffb48a">Click to list every flow</span>`}function wm(n){let e=ht[n.a],t=ht[n.b];Rt(`<div class="nm">Data flows</div><div class="ip">${I(e.name)} ${I(t.name)}</div><p class="nsm">${n.ab.length+n.ba.length} application integrations cross between these sites. Packets move in the direction of each flow; each application is placed where most of its servers run in the catalogue.</p><div class="rel"><b>${I(e.name)} \u2192 ${I(t.name)} (${n.ab.length})</b></div>${uc(n.ab)}<div class="rel"><b>${I(t.name)} \u2192 ${I(e.name)} (${n.ba.length})</b></div>${uc(n.ba)}<div class="row" style="margin-top:10px"><button class="ghost" data-site="${n.a}">Open ${I(e.name.slice(0,24))}</button><button class="ghost" data-site="${n.b}">Open ${I(t.name.slice(0,24))}</button></div>`),document.querySelectorAll("#inspector [data-site]").forEach(i=>i.onclick=()=>Tn(i.dataset.site))}function CE(n){n.gateGroup&&(n.gateGroup.traverse(u=>{u.geometry&&u.geometry.dispose()}),n.scene.remove(n.gateGroup)),(n.gateLbls||[]).forEach(u=>{u.element.remove(),u.parent&&u.parent.remove(u)}),n.gatePk&&n.gatePk.pts&&(n.scene.remove(n.gatePk.pts),n.gatePk.geo.dispose()),n.pick=n.pick.filter(u=>!u.userData.gate),n.gateGroup=new vt,n.scene.add(n.gateGroup),n.gateLbls=[],n.gates=[];let e=new Kn(n.scene,.085);n.gatePk=e;let t=Ut(n,6),i={};(Ie.flows||[]).forEach(([u,f],g)=>{let y=n.apps.find(v=>v.A.i===u),p=n.apps.find(v=>v.A.i===f);if(!!y==!!p)return;let m=y?Si[f]:Si[u];if(!m||m===n.id||!ht[m])return;let _=i[m]||(i[m]={site:m,out:[],inn:[]});(y?_.out:_.inn).push({fi:g,a:y||p})});let s=Object.keys(i);if(!s.length){e.build();return}let r=n.st,a=u=>{let f=ht[u],g=r.lat*Math.PI/180,y=f.lat*Math.PI/180,p=(f.lon-r.lon)*Math.PI/180,m=Math.sin(p)*Math.cos(y),_=Math.cos(g)*Math.sin(y)-Math.sin(g)*Math.cos(y)*Math.cos(p);return Math.hypot(_,m)<2e-4?null:Math.atan2(m,_)},o=s.map(u=>({o:u,a:a(u)})),l=0;o.forEach(u=>{u.a==null&&(u.a=2.6+l++*.55)}),o.sort((u,f)=>u.a-f.a);for(let u=0;u<40&&o.length>1;u++)for(let f=0;f<o.length;f++){let g=(f+1)%o.length,y=o[g].a-o[f].a;g===0&&(y+=Math.PI*2);let p=Math.min(.42,Math.PI*2/o.length*.9);y<p&&(o[f].a-=(p-y)/2,o[g].a+=(p-y)/2)}let c=Math.max(1,rn.grp),h=n.W/2*c+.9,d=n.D/2*c+.9;o.forEach(({o:u,a:f})=>{let g=i[u],y=new T(n.cx+Math.sin(f)*h,t+.4,n.cz-Math.cos(f)*d),p=new we(new ls(.26,.025,10,48),new qe({color:new Se(Xs).multiplyScalar(1.05),toneMapped:!1,transparent:!0,opacity:.95}));p.position.copy(y),p.lookAt(n.cx,y.y,n.cz),p.userData.gate=g;let m=new we(new Ds(.25,40),new qe({color:Xs,transparent:!0,opacity:.1,side:zt,depthWrite:!1,blending:Nt,toneMapped:!1}));m.position.copy(y),m.lookAt(n.cx,y.y,n.cz),m.userData.gate=g,n.gateGroup.add(p,m),n.pick.push(p,m),g.pos=y,g.ring=p;let _=ht[u],v=Gt(`${I(_.name)}<em>${g.out.length?"\u2197 "+g.out.length:""}${g.out.length&&g.inn.length?" \xB7 ":""}${g.inn.length?"\u2199 "+g.inn.length:""}</em>`,"gate",n.scene,y.clone().add(new T(0,.5,0)));v.element.title="Data flows with "+_.name+". Click to open that site",v.element.addEventListener("click",()=>Tn(u)),n.gateLbls.push(v);let x=[];[...g.out.map(S=>[S,1]),...g.inn.map(S=>[S,-1])].forEach(([S,P])=>{let O=new T(S.a.x,t+.05,S.a.z),E=O.clone().lerp(y,.5);E.y+=.8+O.distanceTo(y)*.06;let R=new Rn(O,E,y),N=R.getPoints(20);for(let $=0;$<N.length-1;$++)x.push(N[$].x,N[$].y,N[$].z,N[$+1].x,N[$+1].y,N[$+1].z);e.add(P>0?R:{getPointAt:($,ee)=>R.getPointAt(1-$,ee)},P>0?Xs:AE,1,.55,R.getLength()/3,{a:S.a})});let b=new ft;b.setAttribute("position",new $e(x,3)),n.gateGroup.add(new as(b,new oi({color:Xs,transparent:!0,opacity:.5,toneMapped:!1,blending:Nt,depthWrite:!1}))),n.gates.push(g)}),e.build(),Dc()}function Dc(){let n=te;if(!n||!n.gateGroup)return;let e=ra&&Qs&&bc[6]&&!n.trace;n.gateGroup.visible=e,n.gatePk&&n.gatePk.pts&&(n.gatePk.pts.visible=e),(n.gateLbls||[]).forEach(t=>t.visible=e),n.gatePk&&n.gatePk.paths.forEach(t=>{t.dim=!!(t.tag&&t.tag.a&&n.focusApps&&!n.focusApps.has(t.tag.a.A.i))})}function PE(n){let e=ht[n.site];return`<b>Data flows with ${I(e.name)}</b><br>\u2197 ${n.out.length} leaving this site \xB7 \u2199 ${n.inn.length} arriving<br><span style="color:#c9d3e3">${[...n.out,...n.inn].slice(0,4).map(t=>I(Ne[Ie.flows[t.fi][0]].n)+" \u2192 "+I(Ne[Ie.flows[t.fi][1]].n)).join("<br>")}</span><br><span style="color:#ffb48a">Click to list them \xB7 click the label to fly there</span>`}function Sm(n){let e=ht[n.site];Rt(`${na($p(e))}<div class="nm">Data flows with ${I(e.name)}</div><div class="ip">${I(te?te.st.name:"")} ${I(e.name)}</div><p class="nsm">Gold packets leave this site; blue packets arrive. The gate sits in the compass direction of the other site.</p><div class="rel"><b>Leaving (${n.out.length})</b></div>${uc(n.out.map(t=>t.fi))}<div class="rel"><b>Arriving (${n.inn.length})</b></div>${uc(n.inn.map(t=>t.fi))}<div class="row" style="margin-top:10px"><button class="ghost" data-site="${n.site}">Open ${I(e.name.slice(0,28))}</button></div>`),document.querySelectorAll("#inspector [data-site]").forEach(t=>t.onclick=()=>Tn(t.dataset.site))}function Ku(n){ra=n,Sn.group.visible=n,Sn.pk.pts&&(Sn.pk.pts.visible=n),Dc(),Le&&(Le.show.flows=n,fc(),ZE());let e=document.getElementById("flowBtn");e&&e.classList.toggle("on",n)}var fe=Ie.netsec||null,Le=null,bt=!1;document.querySelectorAll(".opts button").forEach((n,e)=>n.insertAdjacentHTML("afterbegin",na(["globe","app","stream","shield"][e]||"app")));var Tm=document.getElementById("inspector").innerHTML,Wt={current:"In use",proposed:"Planned",confirm:"To confirm",validate:"To check"};var LE={sdwan:12897535,expressroute:7112447,peering:7128319,ztna:16744299,dx:16757844,interconnect:11770879,internet:16773592,egress:8118432,hubroute:16767392,nsg:9413887,lan:12166399},Am={sdwan:"SD-WAN / LAN",expressroute:"Private circuit",peering:"Network peering",ztna:"ZTNA",dx:"Cloud private link",interconnect:"Cloud interconnect",internet:"Internet breakout",egress:"Egress allow-list",hubroute:"Routed via the hub",nsg:"Zone NSGs",lan:"Application to database"},IE={workloads:9413887,identity:16757844,network:16751211,data:6085833,detect:16749750},Ei={I:["Identity and access","#FFB454"],N:["Network","#FF9A6B"],D:["Data protection","#5CDCC9"],R:["Detect and respond","#FF94B6"]},Rm={app:"Application",chip:"Catalogue application",data:"Data store",service:"Platform / integration service",gateway:"Network gateway",firewall:"Firewall",circuit:"Private circuit",sase:"SASE cloud",users:"User population",site:"Sites",directory:"Identity service",control:"Security control",sign:"Policy",identity:"Identity provider",siem:"SIEM + SOAR",internet:"Internet"},kp=new Set(["app","data","service","chip"]),Hi=n=>`<i class="nb" data-b="${n}" style="--bc:${Ei[n][1]}" title="${I(Ei[n][0])}">${n}</i>`,fs=n=>n&&n!=="current"?`<i class="nst ${n}">${Wt[n]||n}</i>`:"";function Mu(n,e,t,i,s){let r=document.createElement("div");r.className="anc "+(s||"");let a=document.createElement("div");a.className="lbl "+e,a.innerHTML=n,r.appendChild(a);let o=new ja(r);return o.position.copy(i),t.add(o),o.inner=a,o}function wu(n,e,t){return new An({uniforms:{c:{value:new Se(n)},op:{value:t},dash:{value:e==="current"||e==="validate"?0:1},t:{value:0},L:{value:10},k:{value:1}},transparent:!0,depthWrite:!1,blending:Nt,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float op,dash,t,L,k;varying vec2 vU;void main(){if(dash>.5){float f=fract(vU.x*L*1.4-t*1.3);if(f>.56)discard;}float e=.55+.45*sin(vU.y*6.2832);gl_FragColor=vec4(c*(.75+.65*e)*k,op);}"})}function Cm(n,e){let t=new Ua;for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],a=s.clone().lerp(r,.5);a.y=Math.max(s.y,r.y)+e+s.distanceTo(r)*.045,t.add(new Rn(s.clone(),a,r.clone()))}return t}function DE(){return"other"}function dc(n){let e=Le&&Le.zones[n]?Le.zones[n].z:null;for(;e&&e.parent;)e=Le.zones[e.parent].z;return e?e.id:n||"\u2014"}function NE(n){let e=new vt,t=Xp(n),i={siem:1.15,identity:1.2,sase:1.2,internet:1.15,site:.85,firewall:.8,gateway:.75}[n.k]||(n.k==="chip"?.45:n.k==="control"?.55:n.k==="circuit"?.7:.68),s=n.fy!=null?-1:0,r=Yr(t,i);r.position.y=.06+s,r.rotation.y=.35,e.add(r);let a=new hn().setFromObject(r),o=i*1.75,l=n.layer?Ei[n.layer][1]:n.st==="current"?"#8fa4ff":"#ffb454",c=new we(new Yn(o,o*1.06,.1,36),new nn({color:3422106}));c.position.y=.02+s;let h=new we(new ls(o*1.01,.04,8,44).rotateX(Math.PI/2),new qe({color:l,toneMapped:!1}));return h.position.y=.08+s,e.add(c,h),(n.st==="proposed"||n.st==="confirm")&&(r.material.opacity=n.st==="proposed"?.6:.82),e.traverse(d=>{d.isMesh&&(d.material.transparent=!0,d.userData.op0=d.material.opacity)}),e.userData.h=a.max.y,e}function UE(){let n={scene:new gi,pick:[],comps:{},zones:{},links:[],flowObjs:[],logs:[],ids:[],slabs:[],lbls:[],appComp:{},sel:null,hl:null,path:null,show:{zones:!0,links:!0,flows:ra,logs:!0,ids:!0,stacks:!0,badges:!0,proposed:!0,chips:!0},flowMode:"all"},e=n.scene;Le=n,e.background=zu,ku(e);let t=new T(...fe.center);Zp(e,t.x,-2.2,t.z,150),Yp(e,260,3,420);let i={"#9CA3AF":"#fff1d8","#A9B4CC":"#8fa4ff","#FF8A5C":"#ff9a6b","#5AA2FF":"#6cc4ff","#36D1C4":"#5cdcc9","#FFC247":"#ffb454","#B79BFF":"#b9a4ff","#7BE08A":"#8be08a","#FF6B7E":"#ff94b6","#FF5468":"#ff94b6"};fe.zones.forEach(l=>{l.c=i[(l.c||"").toUpperCase()]||l.c;let[c,h,d,u]=l.r,f=d-c,g=u-h,y=l.parent?.34:.14,p=new Se(l.c),m=new vt,_=Au(f,g,l.c,{op:l.parent?.9:.93,th:l.parent?.16:.4,mix:l.parent?.26:.13,q:l.parent?.7:1.1,rim:l.parent?.12:.22,cell:1});_.position.set(c+f/2,y,h+g/2),m.add(_);let v=new we(new Pt(f,.12,g),new qe({visible:!1}));v.position.set(c+f/2,y-.06,h+g/2),v.userData.nz=l,m.add(v);let x=[[c,h],[d,h],[d,u],[c,u],[c,h]].map(([O,E])=>new T(O,y+.01,E)),b=l.st!=="current",S=new La(new ft().setFromPoints(x),b?new Ga({color:p.clone().multiplyScalar(1.3),dashSize:.8,gapSize:.5,transparent:!0,opacity:.95}):new oi({color:p.clone().multiplyScalar(1.3),transparent:!0,opacity:.95}));b&&(S.computeLineDistances(),S.position.y=.03,m.add(S)),e.add(m),n.pick.push(v);let P=Mu(`<b>${I(l.n)}</b>${l.sub?`<small>${I(l.sub)}</small>`:""}${fs(l.st)}${(l.badges||[]).map(Hi).join("")}`,"nz"+(l.parent?" sub":""),e,new T(c+.2,y+.05,h+.2),"tl");P.inner.style.setProperty("--zc",l.c),P.inner.addEventListener("click",O=>{O.stopPropagation(),lt("z",l.id)}),n.lbls.push({o:P,kind:l.parent?"subzone":"zone",z:l,wp:P.position.clone()}),(l.tags||[]).forEach((O,E)=>{let R=Mu(I(O.t),"ntag",e,new T(d-.25,y+.05,h+.3+E*1.05),"tr");R.inner.addEventListener("click",N=>{N.stopPropagation(),lt("c",O.ref)}),n.lbls.push({o:R,kind:"tag",z:l,wp:R.position.clone()})}),n.zones[l.id]={z:l,g:m,slab:v,ln:S,y}});let s=l=>{let c=l.zone?n.zones[l.zone]:null,h=l.fy!=null?l.fy:c?c.y:0,d=new T(l.at[0],h,l.at[1]),u=NE(l);u.position.copy(d),e.add(u);let f=u.userData.h;if(u.traverse(y=>{y.isMesh&&(y.userData.nc=l,n.pick.push(y))}),l._g=u,l._p=d,l._top=d.clone().setY(h+f),l._anchor=d.clone().setY(h+Math.min(f,.55)+.12),l.fy!=null){let y=new we(new Yn(.04,.04,l.fy,8),new qe({color:l.k==="siem"?16749750:16757844,transparent:!0,opacity:.4,toneMapped:!1}));y.position.set(d.x,l.fy/2,d.z),e.add(y),l._beam=y}let g=Gt(`<b>${I(l.n)}</b>${l.sub?`<small>${I(l.sub)}</small>`:""}${fs(l.st)}${(l.badges||[]).map(Hi).join("")}`,"nc"+(l.k==="sign"?" sign":"")+(l.big?" big":"")+(l.chip?" chip":""),e,l._top.clone().add(new T(0,l.k==="siem"?.5:.32,0)));g.element.addEventListener("click",y=>{y.stopPropagation();let p=y.target.closest(".nb");if(p)return FE(l,p.dataset.b);lt("c",l.id)}),l._lb=g,n.lbls.push({o:g,kind:l.chip?"chip":"comp",c:l,wp:g.position.clone()}),(l.tags||[]).forEach((y,p)=>{let m=Gt(I(y.t),"ntag",e,l._p.clone().add(new T(0,.15,1+p*.5)));m.element.addEventListener("click",_=>{_.stopPropagation(),lt("c",y.ref)}),n.lbls.push({o:m,kind:"ctag",c:l,wp:m.position.clone()})}),n.comps[l.id]=l};fe.comps.forEach(s),fe.comps.forEach(l=>(l.apps||[]).forEach(c=>{n.appComp[c]==null&&(n.appComp[c]=l.id)}));{let l={};Ne.forEach((c,h)=>{if(n.appComp[h]!=null||c.ph)return;let d=Si[h];if(!d)return;let u=fe.siteZones[d]||fe.siteZones["*"];!u||!n.zones[u]||(l[u]=l[u]||[]).push(h)}),Object.entries(l).forEach(([c,h])=>{let d=n.zones[c].z,u=d.chips||[d.r[0]+.5,d.r[3]-1.4,d.r[2]-.5,d.r[3]-.3],f=u[2]-u[0],g=u[3]-u[1],y=Math.max(1,Math.min(h.length,Math.floor(f/1.1))),p=Math.ceil(h.length/y);h.forEach((m,_)=>{let v=Ne[m],x={id:"chip:"+m,n:v.n,sub:(v.code?v.code+" \xB7 ":"")+"catalogue application",zone:c,k:"chip",p:DE(v),st:"current",apps:[m],see:[],nodes:[],badges:[],tags:[],chip:!0,note:"The source does not draw this application; it is shown where the catalogue runs it.",slides:"\u2014",at:[u[0]+(_%y+.5)*f/y,u[1]+(Math.floor(_/y)+.5)*g/p]};s(x),n.appComp[m]=x.id,n.chips=(n.chips||[]).concat([x])})})}n.lpk=new Kn(e,.42),fe.links.forEach(l=>{let c=l.path.map(b=>n.comps[b]._anchor),h=Cm(c,.8),d=LE[l.k]||10134706,f=l.k==="expressroute"||l.k==="dx"||l.k==="interconnect"?.09:l.k==="lan"||l.k==="nsg"?.035:.06,g=h.getLength(),y=wu(d,l.st,l.st==="current"?.95:.8);y.uniforms.L.value=g;let p=new we(new En(h,Math.max(24,Math.round(g*3)),f,8),y);e.add(p);let m=new we(new En(h,Math.max(12,Math.round(g)),.34,5),new qe({visible:!1}));m.userData.nl=l,e.add(m),n.pick.push(m);let _={l,curve:h,mesh:p,hit:m,L:g,col:d};n.links.push(_),l._o=_;let v=Math.max(1,Math.round(g/5)),x=l.st==="current"?.9:.6;if(n.lpk.add(h,d,v,x,g/4,{l:_}),l.bi&&n.lpk.add({getPointAt:(b,S)=>h.getPointAt(1-b,S)},d,v,x,g/4,{l:_}),l.lbl){let b=h.getPointAt(.5),S=Gt(`${I(l.n)}${fs(l.st)}`,"nl",e,b.clone().add(new T(0,.4,0)));S.element.addEventListener("click",P=>{P.stopPropagation(),lt("l",l.id)}),_.lb=S,n.lbls.push({o:S,kind:"link",l,wp:S.position.clone()})}}),n.lpk.build(),n.fpk=new Kn(e,.34);let r={};(Ie.flows||[]).forEach((l,c)=>{let h=n.appComp[l[0]],d=n.appComp[l[1]];if(!h||!d||h===d)return;let u=n.comps[h],f=n.comps[d];if(!kp.has(u.k)||!kp.has(f.k))return;let g=dc(u.zone),y=dc(f.zone),p=g!==y,m=h<d?h+"|"+d:d+"|"+h,_=r[m]=(r[m]||0)+1,v=u._top.clone().add(new T(0,.04,0)),x=f._top.clone().add(new T(0,.04,0)),b=v.distanceTo(x),S=v.clone().lerp(x,.5);if(S.y=Math.max(v.y,x.y)+(p?2.4+b*.17:1+b*.13)+(_-1)*.35,_>1){let ee=new T(x.z-v.z,0,v.x-x.x).normalize().multiplyScalar((_%2?1:-1)*Math.ceil((_-1)/2)*.5);S.add(ee)}let P=new Rn(v,S,x),O=/deck arrow/i.test(l[2]||""),E=O?16769162:p?16757844:6085833,R=new we(new En(P,40,O?.075:.03,6),new qe({color:new Se(E).multiplyScalar(O?1.9:1.25),transparent:!0,opacity:O?.95:.42,toneMapped:!1,blending:Nt,depthWrite:!1}));e.add(R);let N=new we(new En(P,16,.22,5),new qe({visible:!1}));e.add(N),n.pick.push(N);let $={fi:c,f:l,A:u,B:f,ca:h,cb:d,za:g,zb:y,cross:p,curve:P,mesh:R,hit:N,deck:O,col:E,op0:R.material.opacity};N.userData.nf=$,n.flowObjs.push($),n.fpk.add(P,E,O?5:1,.5,P.getLength()/4,{f:$})}),n.fpk.build(),n.gpk=new Kn(e,.3);let a=n.comps[fe.siem],o=n.comps[fe.idp];return(fe.logs||[]).forEach(l=>{let c=n.comps[l.fr];if(!c||!a)return;let h=c._top.clone(),d=a._p.clone().add(new T(0,-.85,0)),u=h.clone().lerp(d,.5);u.y=Math.max(h.y,d.y)*.75+2;let f=new Rn(h,u,d),g=f.getLength(),y=wu(16749750,l.st,.7);y.uniforms.L.value=g;let p=new we(new En(f,56,.032,6),y);e.add(p);let m=new we(new En(f,20,.22,5),new qe({visible:!1}));m.userData.nlog=l,e.add(m),n.pick.push(m);let _={x:l,curve:f,mesh:p,hit:m,A:c,kind:"log"};n.logs.push(_),n.gpk.add(f,16749750,2,.45,g/4,{g:_})}),(fe.idlinks||[]).forEach(l=>{let c=n.comps[l.to];if(!c||!o)return;let h=o._p.clone().add(new T(0,-.3,0)),d=c._top.clone(),u=h.clone().lerp(d,.5);u.y=Math.max(h.y,d.y)+1.5;let f=new Rn(h,u,d),g=f.getLength(),y=wu(16757844,l.st,.75);y.uniforms.L.value=g;let p=new we(new En(f,56,.035,6),y);e.add(p);let m=new we(new En(f,20,.22,5),new qe({visible:!1}));m.userData.nid=l,e.add(m),n.pick.push(m);let _={x:l,curve:f,mesh:p,hit:m,B:c,kind:"id"};n.ids.push(_),n.gpk.add(f,16765286,2,.45,g/4,{g:_})}),n.gpk.build(),n.stacks=[],(fe.cols||[]).forEach(l=>{let c=new vt;c.position.set(l.at[0],0,l.at[1]),e.add(c),fe.rows.forEach((d,u)=>{let f=fe.matrix[l.id][d.id],g=f.st==="current",y=new Se(IE[d.id]),p=new we(new Os(Ka(2.5,1.5,.28),{depth:.36,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,-.18,0),new Bi({color:g?y:new Se(14260890),emissive:g?y:new Se(9062986),emissiveIntensity:g?.55:.35,transparent:!0,opacity:g?.92:.55,roughness:.4,metalness:.2}));p.position.y=.3+u*.52,c.add(p),p.userData.op0=p.material.opacity;let m=new as(new Oa(p.geometry,40),g?new oi({color:y.clone().multiplyScalar(1.6),toneMapped:!1}):new Ga({color:16756912,dashSize:.18,gapSize:.12}));g||m.computeLineDistances(),m.position.copy(p.position),c.add(m);let _=l.id+"|"+d.id;p.userData.ns={col:l,r:d,cell:f,key:_},n.pick.push(p);let v=Mu(`${d.b?Hi(d.b):'<i class="nb" style="--bc:#6E8FCB">W</i>'} ${I(f.t)}`,"nslab"+(g?"":" tbc"),c,new T(1.38,.3+u*.52,0),"l");v.inner.addEventListener("click",b=>{b.stopPropagation(),lt("s",_)});let x=new T(l.at[0]+1.38,.3+u*.52,l.at[1]);n.slabs.push({m:p,edge:m,col:l,r:d,cell:f,key:_,lb:v}),n.lbls.push({o:v,kind:"slab",key:_,wp:x})});let h=Gt(`<b>${I(l.n)}</b><small>Security stack${l.st==="current"?"":" \xB7 to confirm"}</small>`,"nstack",c,new T(0,.3+fe.rows.length*.52+.45,0));n.lbls.push({o:h,kind:"stackhead",col:l,wp:new T(l.at[0],3.4,l.at[1])}),n.stacks.push({col:l,g:c,hd:h})}),n}function Kl(n){return n==="proposed"}function fc(){let n=Le;if(!n)return;let e=n.show;Object.values(n.zones).forEach(t=>{t.g.visible=e.zones}),Object.values(n.comps).forEach(t=>{let i=(e.chips||!t.chip)&&(e.proposed||!Kl(t.st));t._g.visible=i,t._beam&&(t._beam.visible=i)}),n.links.forEach(t=>{let i=e.links&&(e.proposed||!Kl(t.l.st));t.mesh.visible=t.hit.visible=i,t.lb&&(t.lb.visible=i)}),n.flowObjs.forEach(t=>{let i=e.flows&&n.flowMode!=="none"&&(n.flowMode==="all"||t.cross)&&t.A._g.visible&&t.B._g.visible;t.mesh.visible=t.hit.visible=i}),n.logs.forEach(t=>{let i=e.logs&&(e.proposed||!Kl(t.x.st));t.mesh.visible=t.hit.visible=i}),n.ids.forEach(t=>{let i=e.ids&&(e.proposed||!Kl(t.x.st));t.mesh.visible=t.hit.visible=i}),n.stacks.forEach(t=>t.g.visible=e.stacks),document.getElementById("labels").classList.toggle("nobadges",!e.badges),bo()}function bo(){let n=Le;if(!n)return;let e=n.hl,t=(i,s)=>!e||i.has(s);Object.values(n.comps).forEach(i=>{let s=t(e&&e.comps,i.id);i._g.traverse(r=>{r.isMesh&&r.material&&(r.material.opacity=(r.userData.op0??1)*(s?1:.13),r.material.transparent=!0)}),i._dim=!s,i._lb.element.classList.toggle("dim",!s),i._lb.element.classList.toggle("hl",!!e&&s)}),n.links.forEach(i=>{let s=t(e&&e.links,i.l.id);i.mesh.material.uniforms.op.value=s?e?1:i.l.st==="current"?.95:.8:.06,i.mesh.material.uniforms.k.value=e&&s?1.7:1,i.dim=!s,i.lb&&i.lb.element.classList.toggle("dim",!s)}),n.flowObjs.forEach(i=>{let s=t(e&&e.flows,i);i.mesh.material.opacity=s?e?.95:i.op0:.025,i.dim=!s}),n.logs.forEach(i=>{let s=t(e&&e.logs,i);i.mesh.material.uniforms.op.value=s?e?1:.7:.05,i.dim=!s}),n.ids.forEach(i=>{let s=t(e&&e.ids,i);i.mesh.material.uniforms.op.value=s?e?1:.75:.05,i.dim=!s}),n.slabs.forEach(i=>{let s=t(e&&e.slabs,i.key);i.m.material.opacity=i.m.userData.op0*(s?1:.25),i.m.material.emissiveIntensity=(i.cell.st==="current"?.55:.35)*(e&&s?1.9:1),i.lb.inner.classList.toggle("hl",!!e&&s),i.lb.inner.classList.toggle("dim",!s)}),[n.lpk,n.fpk,n.gpk].forEach(i=>i&&i.paths.forEach(s=>{let r=s.tag||{};s.dim=!!(r.l&&r.l.dim||r.f&&(r.f.dim||!r.f.mesh.visible)||r.g&&(r.g.dim||!r.g.mesh.visible)||r.l&&!r.l.mesh.visible)})),document.querySelectorAll("#netpanel [data-cell]").forEach(i=>i.classList.toggle("on",!!e&&e.slabs.has(i.dataset.cell))),document.querySelectorAll("#netpanel .nli[data-l]").forEach(i=>i.classList.toggle("on",!!e&&e.links.has(i.dataset.l)))}function Pm(n,e){let t=Le,i={comps:new Set,links:new Set,flows:new Set,logs:new Set,ids:new Set,slabs:new Set},s=a=>fe.cols.forEach(o=>fe.rows.forEach(l=>{fe.matrix[o.id][l.id].comps.includes(a)&&i.slabs.add(o.id+"|"+l.id)})),r=(a,o)=>{let l=fe.routes[a+"|"+o]||fe.routes[o+"|"+a];return l&&l.links.forEach(c=>{i.links.add(c);let h=t.links.find(d=>d.l.id===c);h&&h.l.path.forEach(d=>i.comps.add(d))}),l};if(n==="c"){if(!t.comps[e])return null;i.comps.add(e),t.links.forEach(o=>{o.l.path.includes(e)&&(i.links.add(o.l.id),o.l.path.forEach(l=>i.comps.add(l)))}),t.flowObjs.forEach(o=>{(o.ca===e||o.cb===e)&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb))}),t.logs.forEach(o=>{(o.x.fr===e||e===fe.siem)&&(i.logs.add(o),i.comps.add(o.x.fr),i.comps.add(fe.siem))}),t.ids.forEach(o=>{(o.x.to===e||e===fe.idp)&&(i.ids.add(o),i.comps.add(o.x.to),i.comps.add(fe.idp))}),s(e)}else if(n==="l"){let a=t.links.find(o=>o.l.id===e);if(!a)return null;i.links.add(e),a.l.path.forEach(o=>i.comps.add(o)),t.flowObjs.forEach(o=>{let l=fe.routes[o.za+"|"+o.zb]||fe.routes[o.zb+"|"+o.za];l&&l.links.includes(e)&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb))})}else if(n==="f"){let a=t.flowObjs.find(o=>o.fi===e);if(!a)return null;i.flows.add(a),i.comps.add(a.ca),i.comps.add(a.cb),a.cross&&r(a.za,a.zb)}else if(n==="pair"){let[a,o]=e.split("|");t.flowObjs.forEach(l=>{(l.za===a&&l.zb===o||l.za===o&&l.zb===a)&&(i.flows.add(l),i.comps.add(l.ca),i.comps.add(l.cb))}),a!==o&&r(a,o)}else if(n==="obj"){t.flowObjs.forEach(o=>{o.f[3]&&o.f[3].o===e&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb),o.cross&&r(o.za,o.zb))});let a=t.appComp[Ie.objects[e].sor];a&&i.comps.add(a)}else if(n==="std")fe.standards.find(a=>a.id===e).comps.forEach(a=>i.comps.add(a)),t.links.forEach(a=>{let o=a.l.path;i.comps.has(o[0])&&i.comps.has(o[o.length-1])&&i.links.add(a.l.id)});else if(n==="s"){let[a,o]=e.split("|"),l=fe.matrix[a][o];i.slabs.add(e),l.comps.forEach(c=>i.comps.add(c)),o==="detect"&&t.logs.forEach(c=>{l.comps.includes(c.x.fr)&&(i.logs.add(c),i.comps.add(fe.siem))}),o==="identity"&&t.ids.forEach(c=>{l.comps.includes(c.x.to)&&(i.ids.add(c),i.comps.add(fe.idp))}),o==="network"&&t.links.forEach(c=>{c.l.path.some(h=>l.comps.includes(h))&&i.links.add(c.l.id)})}else if(n==="z"){let a=l=>{let c=l.zone;for(;c;){if(c===e)return!0;c=t.zones[c]?t.zones[c].z.parent:null}return!1};Object.values(t.comps).forEach(l=>{a(l)&&i.comps.add(l.id)}),t.flowObjs.forEach(l=>{(i.comps.has(l.ca)||i.comps.has(l.cb))&&i.flows.add(l)}),t.links.forEach(l=>{l.l.path.some(c=>i.comps.has(c))&&i.links.add(l.l.id)}),t.logs.forEach(l=>{i.comps.has(l.x.fr)&&i.logs.add(l)}),t.ids.forEach(l=>{i.comps.has(l.x.to)&&i.ids.add(l)});let o=t.zones[e].z;o.col&&fe.rows.forEach(l=>i.slabs.add(o.col+"|"+l.id))}else if(n==="g"||n==="i"){let a=(n==="g"?t.logs:t.ids).find(o=>(n==="g"?o.x.fr:o.x.to)===e);if(!a)return null;(n==="g"?i.logs:i.ids).add(a),i.comps.add(e),i.comps.add(n==="g"?fe.siem:fe.idp)}return i}function lt(n,e,t={}){let i=Le;if(!i)return;document.body.classList.remove("noright"),aa();let s=Pm(n,e);s&&(i.sel={type:n,id:e},i.hl=s,bo(),HE(n,e),Mo(),t.noFly||id(s))}function Eo(){let n=Le;n&&(aa(),n.sel=null,n.hl=null,bo(),Lm(),Mo(),document.querySelectorAll("#netpanel .npath").forEach(e=>e.classList.remove("on")))}function OE(){if(Le&&(Le.sel||Le.path))return Eo();la()}function FE(n,e){let t=Le;lt("c",n.id,{noFly:!0});let i=n.zone?(t.zones[dc(n.zone)]||{}).z:null,s=i&&i.col,r=fe.rows.find(a=>a.b===e);s&&r?lt("s",s+"|"+r.id,{noFly:!0}):Rt(`<div class="nm">${I(Ei[e][0])}</div><div class="ip">${e} \xB7 control layer</div><p class="nsm">${I(n.n)} carries the ${I(Ei[e][0])} badge.</p>`)}function to(n){return`<table>${n.filter(e=>e[1]).map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("")}</table>`}function Su(n){let e=fe.cols.find(t=>t.id===n);return e?`<div class="rel"><b>Security controls \xB7 ${I(e.n)}</b></div><table class="nmini">${fe.rows.map(t=>{let i=fe.matrix[n][t.id];return`<tr class="${i.st==="current"?"":"tbc"}" data-cell="${n}|${t.id}"><td>${t.b?Hi(t.b):""} ${I(t.n)}</td><td><b>${I(i.t)}</b><br>${I(i.d)}${i.st!=="current"?" "+fs(i.st):""}</td></tr>`}).join("")}</table>`:""}function BE(n){let e=[...n.apps||[],...n.see||[]];return e.length?`<div class="rel"><b>Catalogue applications</b><br>${[...new Set(e)].map(t=>`<span class="tag" data-app="${t}">${I(Ne[t].n)}${Ne[t].code?" \xB7 "+Ne[t].code:""}</span>`).join("")}</div>`:""}function kE(n,e){return n.map(t=>{let i=t.ca===e,s=uo(t.f[2]);return`<div class="nfl" data-fi="${t.fi}">${i?"\u2192":"\u2190"} <b>${I(Ne[t.f[i?1:0]].n)}</b><em>${I(_i(i?t.zb:t.za))}</em>${s?`<small>${I(s.slice(0,130))}</small>`:""}</div>`}).join("")}function _i(n){return Le&&Le.zones[n]?Le.zones[n].z.n:n}function zE(n){for(let e of n.nodes||[])if(Ce[e])return Ce[e];for(let e of[...n.apps||[],...n.see||[]]){let t=Si[e],i=Ne[e].nodes.map(s=>Ce[s]).filter(s=>s.site===t).sort((s,r)=>Math.abs(s.L-3)-Math.abs(r.L-3));if(i.length)return i[0]}return null}function HE(n,e){let t=Le;if(n==="obj")return Rt(Vm(e)),jr();if(n==="std")return Rt(tM(e)),jr();if(n==="c"){let i=t.comps[e],s=dc(i.zone),r=t.zones[s]?t.zones[s].z:null,a=r&&r.col,o=t.flowObjs.filter(f=>f.ca===e||f.cb===e),l=t.links.filter(f=>f.l.path.includes(e)),c=zE(i),h=t.logs.filter(f=>f.x.fr===e),d=t.ids.filter(f=>f.x.to===e);Rt(`${na(Xp(i))}<div class="nm">${I(i.n)}</div><div class="ip">${I(i.sub||"")}</div><div><span class="nchip ${i.st}">${Wt[i.st]||"Current"}</span><span class="nchip">${I(Rm[i.k]||i.k)}</span>${(i.badges||[]).map(f=>`<span class="nchip">${Hi(f)} ${I(Ei[f][0])}</span>`).join("")}${i.layer?`<span class="nchip">${Hi(i.layer)} ${I(Ei[i.layer][0])}</span>`:""}</div>
   ${to([["Environment",I(r?r.n:"Cross-cutting")+(i.zone&&i.zone!==s?" \xB7 "+I(t.zones[i.zone].z.n):"")],["Source",I(i.slides||"")],["Status",(Wt[i.st]||"Current")+(i.st==="proposed"?" \u2014 not yet in place":i.st==="confirm"?" \u2014 marked to confirm in the source":"")]])}
   ${i.note?`<p class="nsm">${I(i.note)}</p>`:""}${i.cat?`<p class="nsm"><b>Catalogue:</b> ${I(i.cat.replace(/^Catalogue:\s*/,""))}</p>`:""}
   ${(i.tags||[]).length?`<div class="rel"><b>Security tools tagged here</b><br>${i.tags.map(f=>`<span class="tag" data-nc="${f.ref}">${I(f.t)}</span>`).join("")}</div>`:""}
   ${l.length?`<div class="rel"><b>Network links (${l.length})</b><br>${l.map(f=>`<span class="tag" data-nl="${f.l.id}">${I(f.l.n)}${f.l.st!=="current"?" \xB7 "+Wt[f.l.st]:""}</span>`).join("")}</div>`:""}
   ${h.length?`<div class="rel"><b>Detect & respond</b><br>${h.map(f=>`<span class="tag" data-nc="${fe.siem}">${I(f.x.n)}${f.x.st!=="current"?" \xB7 "+Wt[f.x.st]:""}</span>`).join("")}</div>`:""}
   ${d.length?`<div class="rel"><b>Identity</b><br>${d.map(f=>`<span class="tag" data-nc="${fe.idp}">${I(f.x.n)}${f.x.st!=="current"?" \xB7 "+Wt[f.x.st]:""}</span>`).join("")}</div>`:""}
   ${e===fe.siem?`<div class="rel"><b>Log sources (${t.logs.length})</b></div>${t.logs.map(f=>`<div class="nfl" data-nc="${f.x.fr}"><b>${I(t.comps[f.x.fr].n)}</b> ${fs(f.x.st)}<small>${I(f.x.n)}</small></div>`).join("")}`:""}
   ${e===fe.idp?`<div class="rel"><b>Federation (${t.ids.length})</b></div>${t.ids.map(f=>`<div class="nfl" data-nc="${f.x.to}"><b>${I(t.comps[f.x.to].n)}</b> ${fs(f.x.st)}<small>${I(f.x.n)}</small></div>`).join("")}`:""}
   ${o.length?`<div class="rel"><b>Application data flows (${o.length})</b></div>${kE(o,e)}`:""}
   ${a?Su(a):""}${BE(i)}
   ${c?`<div class="row" style="margin-top:10px"><button class="ghost" id="nOpen">Open in the 7-layer view \xB7 ${I(ht[c.site].name.slice(0,26))}</button></div>`:""}`);let u=document.getElementById("nOpen");u&&(u.onclick=()=>Um(c.site,c))}else if(n==="l"){let s=t.links.find(a=>a.l.id===e).l,r=t.flowObjs.filter(a=>{let o=fe.routes[a.za+"|"+a.zb]||fe.routes[a.zb+"|"+a.za];return o&&o.links.includes(e)});Rt(`<div class="nm">${I(s.n)}</div><div class="ip">${I(Am[s.k]||s.k)}</div><div><span class="nchip ${s.st}">${Wt[s.st]}</span><span class="nchip">${s.bi?"Two-way":"One-way"}</span></div>
   <div class="rel"><b>Path</b><br>${s.path.map(a=>`<span class="tag" data-nc="${a}">${I(t.comps[a].n)}</span>`).join(" \u2192 ")}</div>${to([["Source",I(s.slides)]])}
   ${s.note?`<p class="nsm">${I(s.note)}</p>`:""}${s.cat?`<p class="nsm"><b>Catalogue:</b> ${I(s.cat)}</p>`:""}
   ${r.length?`<div class="rel"><b>Data that uses this link (${r.length})</b></div>${r.slice(0,40).map(a=>`<div class="nfl" data-fi="${a.fi}"><b>${I(Ne[a.f[0]].n)}</b> \u2192 <b>${I(Ne[a.f[1]].n)}</b><small>${I(_i(a.za))} \u2192 ${I(_i(a.zb))}</small></div>`).join("")}`:""}
   <p class="nsm">The moving lights show the direction.</p>`)}else if(n==="f")Rt(Hm(e));else if(n==="s"){let[i,s]=e.split("|"),r=fe.cols.find(l=>l.id===i),a=fe.rows.find(l=>l.id===s),o=fe.matrix[i][s];Rt(`<div class="nm">${I(o.t)}</div><div class="ip">${I(r.n)} \xB7 ${I(a.n)}</div><div><span class="nchip ${o.st}">${Wt[o.st]}</span>${a.b?`<span class="nchip">${Hi(a.b)} ${I(Ei[a.b][0])}</span>`:""}</div><p class="nsm" style="font-size:12px;color:#e8edf5">${I(o.d)}</p><p class="nsm">${I(a.q)}.</p>
   <div class="rel"><b>Where it applies in 3D</b><br>${o.comps.map(l=>`<span class="tag" data-nc="${l}">${I(t.comps[l]?t.comps[l].n:l)}</span>`).join("")}</div>${Su(i)}`)}else if(n==="z"){let i=t.zones[e].z,s=t.hl,r=[...s.flows],a=r.filter(o=>s.comps.has(o.ca)&&s.comps.has(o.cb)).length;Rt(`<div class="nm">${I(i.n)}</div><div class="ip">${I(i.sub||"")}</div><div><span class="nchip ${i.st}">${Wt[i.st]}</span></div>${i.note?`<p class="nsm">${I(i.note)}</p>`:""}${to([["Components",s.comps.size],["Application flows",`${r.length} (${a} within, ${r.length-a} crossing)`],["Network links",s.links.size],["Source",I(i.slides||"")]])}${i.col?Su(i.col):""}`)}else if(n==="pair"){let[i,s]=e.split("|"),r=Le.hl,a=i!==s?fe.routes[i+"|"+s]||fe.routes[s+"|"+i]:null;Rt(`<div class="nm">${I(_i(i))} \u21C4 ${I(_i(s))}</div><div class="ip">${r.flows.size} application data flows</div>${i!==s?`<p class="nsm">${a?`<span class="nchip ${a.st}">${Wt[a.st]}</span> ${I(a.t)}`:"No path is on record between these zones."}</p>`:""}${[...r.flows].map(o=>`<div class="nfl" data-fi="${o.fi}"><b>${I(Ne[o.f[0]].n)}</b> \u2192 <b>${I(Ne[o.f[1]].n)}</b>${uo(o.f[2])?`<small>${I(uo(o.f[2]).slice(0,120))}</small>`:""}</div>`).join("")}`)}else if(n==="g"||n==="i"){let i=(n==="g"?t.logs:t.ids).find(s=>(n==="g"?s.x.fr:s.x.to)===e);Rt(`<div class="nm">${I(i.x.n)}</div><div class="ip">${n==="g"?"Security log stream \u2192 the SIEM":"Identity federation from the identity provider"}</div><div><span class="nchip ${i.x.st}">${Wt[i.x.st]}</span></div>${to([["Component",`<span class="tag" data-nc="${e}">${I(t.comps[e].n)}</span>`],["Source",I(i.x.slides)]])}`)}jr()}function jr(){let n=document.getElementById("inspector");n.querySelectorAll("[data-nc]").forEach(e=>e.onclick=()=>lt("c",e.dataset.nc)),n.querySelectorAll("[data-nl]").forEach(e=>e.onclick=()=>lt("l",e.dataset.nl)),n.querySelectorAll("[data-fi]").forEach(e=>e.onclick=()=>lt("f",+e.dataset.fi)),n.querySelectorAll("tr[data-cell]").forEach(e=>e.onclick=()=>lt("s",e.dataset.cell))}function Lm(){let n=Le,e=n.links.filter(r=>r.l.st==="current").length,t=n.flowObjs.filter(r=>r.cross).length,i=fe.cols.length*fe.rows.length,s=fe.cols.reduce((r,a)=>r+fe.rows.filter(o=>fe.matrix[a.id][o.id].st!=="current").length,0);Rt(`<div class="nm">Follow each connection</div><p class="nsm big">Each platform is a zone. Each tube is a network path. The arcs are business data that moves between applications.</p><ul class="nhelp"><li><b>Select anything</b> to see what connects to it, and what protects it.</li><li><b>Red lines</b> take security events to one team. <b>Gold lines</b> are sign-ins.</li><li><b>Stacks</b> beside each zone show five controls: work, identity, network, data and response.</li></ul>
  ${to([["Zones",fe.zones.filter(r=>!r.parent).length],["Components",Object.keys(n.comps).length],["Network links",n.links.length+" ("+e+" in use, "+(n.links.length-e)+" planned)"],["Application data flows",n.flowObjs.length+" \xB7 "+t+" go between zones"],["Controls",i-s+" in use \xB7 "+s+" planned or to confirm"]])}
  <p class="nsm">Play a journey from the list to follow it, step by step.</p>`),jr()}function VE(n){let e=Le;Rt(`<div class="nm">${I(n.n)}</div><div class="ip">Journey</div>${n.note?`<p class="nsm">${I(n.note)}</p>`:""}
 ${n.mode==="logs"?`<ol class="nsteps">${e.logs.map(t=>`<li data-nc="${t.x.fr}"><b>${I(e.comps[t.x.fr].n)}</b> ${fs(t.x.st)}<br>${I(t.x.n)}</li>`).join("")}</ol>`:n.mode==="ids"?`<ol class="nsteps">${e.ids.map(t=>`<li data-nc="${t.x.to}"><b>${I(e.comps[t.x.to].n)}</b> ${fs(t.x.st)}<br>${I(t.x.n)}</li>`).join("")}</ol>`:`<ol class="nsteps">${n.steps.map((t,i)=>`<li data-step="${i}" data-nc="${t.c}"><b>${I(e.comps[t.c].n)}</b><br>${I(t.t)}</li>`).join("")}</ol>`}
 ${n.links.length?`<div class="rel"><b>Links used</b><br>${n.links.map(t=>`<span class="tag" data-nl="${t}">${I(e.links.find(i=>i.l.id===t).l.n)}</span>`).join("")}</div>`:""}<p class="nsm">Esc or click empty space to stop.</p>`),jr()}function aa(){let n=Le;if(!n||!n.path)return;let e=n.path;[e.tube,e.comet].forEach(t=>{t&&(n.scene.remove(t),t.geometry.dispose())}),e.trail&&e.trail.pts&&(n.scene.remove(e.trail.pts),e.trail.geo.dispose()),e.cap&&(e.cap.element.remove(),n.scene.remove(e.cap)),n.path=null,document.querySelectorAll("#netpanel .npath").forEach(t=>t.classList.remove("on"))}function oa(n){let e=Le;if(!e)return;document.body.classList.remove("noright");let t=fe.paths.find(y=>y.id===n);if(!t)return;aa(),e.sel={type:"p",id:n},document.querySelectorAll("#netpanel .npath").forEach(y=>y.classList.toggle("on",y.dataset.p===n));let i={comps:new Set,links:new Set(t.links),flows:new Set,logs:new Set,ids:new Set,slabs:new Set};if(t.mode==="logs"?(e.logs.forEach(y=>{i.logs.add(y),i.comps.add(y.x.fr)}),i.comps.add(fe.siem),fe.cols.forEach(y=>i.slabs.add(y.id+"|detect"))):t.mode==="ids"?(e.ids.forEach(y=>{i.ids.add(y),i.comps.add(y.x.to)}),i.comps.add(fe.idp),fe.cols.forEach(y=>i.slabs.add(y.id+"|identity"))):t.steps.forEach(y=>i.comps.add(y.c)),e.hl=i,bo(),VE(t),Mo(),t.mode){id(i);return}let s=t.steps.map(y=>e.comps[y.c]._anchor.clone().add(new T(0,.3,0))),r=Cm(s,1.4),a=[0],o=0;r.curves.forEach(y=>{o+=y.getLength(),a.push(o)});let l=o,c=t.st==="current"?16765286:t.st==="proposed"?16753691:16751266,h=new we(new En(r,Math.max(40,Math.round(l*4)),.13,8),new qe({color:new Se(c).multiplyScalar(1.6),transparent:!0,opacity:.55,toneMapped:!1,blending:Nt,depthWrite:!1}));h.geometry.setDrawRange(0,0);let d=new we(new li(.34,24,16),new qe({color:new Se(16777215).multiplyScalar(3),toneMapped:!1}));e.scene.add(h,d);let u=new Kn(e.scene,.95);for(let y=0;y<16;y++)u.paths.push({curve:r,c:new Se(c),t:0,sp:0,dim:!1,tag:null});u.build();let f=Gt("","ncap",e.scene,new T);e.path={p:t,curve:r,tube:h,comet:d,trail:u,cap:f,u:0,dur:Math.max(8,l/5),stepU:a.map(y=>y/l),step:-1,hold:0,count:h.geometry.index?h.geometry.index.count:0};let g=new hn;s.forEach(y=>g.expandByPoint(y)),Dm(g)}function GE(n){let e=Le,t=e.path;if(t.hold>0){t.hold-=n,t.hold<=0&&(t.u=0,t.step=-1);return}t.u+=n/t.dur,t.u>=1&&(t.u=1,t.hold=2.2);let i=t.u;t.comet.position.copy(t.curve.getPointAt(Math.min(i,1))),t.tube.geometry.setDrawRange(0,Math.floor(t.count*i/6)*6),t.trail.paths.forEach((r,a)=>{r.t=Math.max(0,i-a*.006)}),t.trail.paths.forEach((r,a)=>{let o=t.curve.getPointAt(r.t);t.trail.pos[a*3]=o.x,t.trail.pos[a*3+1]=o.y,t.trail.pos[a*3+2]=o.z;let l=2.2*(1-a/16);t.trail.col[a*3]=r.c.r*l,t.trail.col[a*3+1]=r.c.g*l,t.trail.col[a*3+2]=r.c.b*l}),t.trail.geo.attributes.position.needsUpdate=!0,t.trail.geo.attributes.color.needsUpdate=!0;let s=0;for(let r=0;r<t.stepU.length;r++)t.stepU[r]<=i+.002&&(s=r);if(s!==t.step){t.step=s;let r=t.p.steps[s],a=e.comps[r.c];t.cap.position.copy(a._top).add(new T(0,2.1,0)),t.cap.element.innerHTML=`<b>${s+1}. ${I(a.n)}</b>${I(r.t)}`,document.querySelectorAll("#inspector .nsteps li").forEach((o,l)=>o.classList.toggle("on",l===s)),a._g.scale.setScalar(1.25),setTimeout(()=>{a._g&&a._g.scale.setScalar(1)},500)}}function Qu(n,e,t=1.2){let i=We.position.clone(),s=De.target.clone();Pn(t,r=>{let a=an(r);We.position.lerpVectors(i,n,a),De.target.lerpVectors(s,e,a)})}function Im(){return innerWidth<900?innerWidth:innerWidth-330-Xu()}function ed(){let n=new T(...fe.center),e=Math.min(330,Math.max(104/(.83*Math.min(Im()/innerHeight,2)),84));return new T(n.x,e*.8,n.z+e*.6)}function td(){Qu(ed(),new T(...fe.center),1.4)}function nd(n){let e=new T(...fe.center);Qu(n==="top"?new T(e.x+.01,118,e.z+.01):n==="front"?new T(e.x,20,e.z+96):n==="side"?new T(e.x+104,24,e.z):ed(),e)}function Dm(n){let e=n.getCenter(new T),t=Math.max(9,n.getSize(new T).length())*Math.max(1,Math.min(2.6,1.5*innerHeight/Im()+.1)),i=We.position.clone().sub(De.target);i.y=0,i.lengthSq()<1e-6&&i.set(0,0,1),i.normalize(),Qu(e.clone().add(i.multiplyScalar(t*.78)).add(new T(0,t*.66,0)),e)}function id(n){let e=Le,t=new hn;n.comps.forEach(i=>{let s=e.comps[i];s&&s._g.visible&&t.expandByPoint(s._top)}),t.isEmpty()||Dm(t)}var pM=new T;function WE(n){let e=Le;if(!e)return;let t=We.position;e.links.forEach(r=>{r.mesh.material.uniforms.t.value=pt}),e.logs.forEach(r=>{r.mesh.material.uniforms.t.value=pt}),e.ids.forEach(r=>{r.mesh.material.uniforms.t.value=pt}),Object.values(e.comps).forEach(r=>r._g.children.forEach(a=>{if(a.userData.spin&&(a.rotation.y=pt*.8*a.userData.spin),a.userData.pulse){let o=1+.18*Math.sin(pt*4);a.scale.setScalar(o)}})),e.lpk.pts&&e.lpk.update(n),e.fpk.pts&&(e.fpk.pts.visible=e.show.flows&&e.flowMode!=="none",e.fpk.update(n)),e.gpk.pts&&e.gpk.update(n),e.path&&!e.path.p.mode&&GE(n);let i=e.hl,s=rn.lbl;e.lbls.forEach(r=>{let a=r.o,o=!0,l=t.distanceTo(r.wp);switch(r.kind){case"zone":o=e.show.zones;break;case"subzone":o=e.show.zones&&l<100*s;break;case"tag":o=e.show.zones&&e.show.badges&&l<52*s;break;case"comp":o=r.c._g.visible&&(i&&i.comps.has(r.c.id)||(r.c.big?l<400:l<74*s)),i&&!i.comps.has(r.c.id)&&l>30*s&&(o=!1);break;case"chip":o=r.c._g.visible&&(i&&i.comps.has(r.c.id)||l<17*s);break;case"ctag":o=r.c._g.visible&&e.show.badges&&l<40*s;break;case"link":o=r.l._o.mesh.visible&&(i&&i.links.has(r.l.id)||!i&&l<70*s);break;case"slab":o=e.show.stacks&&(i&&i.slabs.has(r.key)||l<30*s);break;case"stackhead":o=e.show.stacks&&l<90*s;break}a.visible=o}),e.path&&e.path.cap&&(e.path.cap.visible=!0)}function Nc(){!fe||ct==="trans"||zn||bt||(ct="trans",_o(),De.autoRotate=!1,wi.style.opacity=1,setTimeout(()=>{if(Ys.length=0,te&&Mc(),Ec(It),Le?qu(Le.scene):(UE(),jE()),bt=!0,document.body.classList.add("netmode"),$t.scene=Le.scene,Qt.strength=.5,Qt.threshold=.72,Qt.radius=.45,Xt.toneMappingExposure=1,De.minDistance=2.5,De.maxDistance=340,De.maxPolarAngle=Math.PI*.49,De.target.set(...fe.center),!Bn&&!Le.sel&&document.body.classList.add("noright"),We.position.copy(ed()).multiplyScalar(1.35),fc(),ct="net",td(),sa(),Mo(),Le.sel){let n=Le.sel;Le.sel=null,n.type==="p"?oa(n.id):lt(n.type,n.id,{noFly:!0})}else Lm();wi.style.opacity=0,sd()},600))}function la(n){!bt||ct==="trans"||(ct="trans",_o(),wi.style.opacity=1,setTimeout(()=>{Ys.length=0,aa(),Ec(Le.scene),bt=!1,document.body.classList.remove("netmode"),qu(It),$t.scene=It,Qt.strength=.8,Qt.threshold=.45,Qt.radius=.4,Xt.toneMappingExposure=1.12,De.minDistance=_t+1.5,De.maxDistance=900,De.maxPolarAngle=Math.PI,De.target.set(0,0,0),We.position.copy(Qn(33,42,_t+(Bn?300:165))),ct="globe",De.autoRotate=ki,document.getElementById("inspector").innerHTML=Tm,sa(),Yt(),Ac(),vs(),zi(),document.getElementById("layerctl").style.display="none",wi.style.opacity=0,sd(),n&&n()},600))}var Nm=new gi;Nm.background=new Se(527654);function Um(n,e){ct==="trans"||!bt||(Ys.length=0,aa(),$t.scene=Nm,Ec(Le.scene),bt=!1,document.body.classList.remove("netmode"),document.getElementById("inspector").innerHTML=Tm,sd(),no=e||null,Pu(n))}function sd(){let n=document.getElementById("vEst"),e=document.getElementById("vNet");n&&n.classList.toggle("on",!bt),e&&e.classList.toggle("on",bt)}function $E(){return`<div class="s">${I(Zn.org)} \xB7 ${I(fe.sub)}</div><div class="t">${I(fe.title)}</div>`}function Mo(){let n=document.getElementById("crumbs"),e=Le,t="";if(e&&e.sel){let s=e.sel,r=s.type==="c"?e.comps[s.id].n:s.type==="l"?e.links.find(a=>a.l.id===s.id).l.n:s.type==="f"?Ne[Ie.flows[s.id][0]].n+" \u2192 "+Ne[Ie.flows[s.id][1]].n:s.type==="s"?fe.matrix[s.id.split("|")[0]][s.id.split("|")[1]].t:s.type==="z"?e.zones[s.id].z.n:s.type==="pair"?s.id.split("|").map(_i).join(" \u21C4 "):s.type==="obj"?Ie.objects[s.id].n:s.type==="std"?fe.standards.find(a=>a.id===s.id).n:s.type==="p"?fe.paths.find(a=>a.id===s.id).n:s.id;t=`<span class="sep">\u203A</span><b>${I(String(r).slice(0,46))}</b>`}n.innerHTML=`<a data-c="globe">Globe</a><span class="sep">\u203A</span>${t?'<a data-c="net">':"<b>"}${I(fe.title)}${t?"</a>":"</b>"}${t}<button class="ghost" id="upBtn" title="Back (Esc)" style="margin-inline-start:8px">Back</button>`,n.querySelector('[data-c="globe"]').onclick=()=>la(()=>{On=null,Kr(),Yt()});let i=n.querySelector('[data-c="net"]');i&&(i.onclick=Eo),document.getElementById("upBtn").onclick=wc}function XE(n){let e=Le;if(n.t==="c"){let t=e.comps[n.id];return`<b>${I(t.n)}</b>${t.sub?"<br>"+I(t.sub):""}<br>${I(Rm[t.k]||t.k)} \xB7 ${Wt[t.st]||"Current"}${(t.badges||[]).length?"<br>"+t.badges.map(i=>I(Ei[i][0])).join(" \xB7 "):""}${t.note?'<br><span style="color:#c9d3e3">'+I(t.note.slice(0,140))+"</span>":""}`}if(n.t==="l"){let t=e.links.find(i=>i.l.id===n.id).l;return`<b>${I(t.n)}</b><br>${I(Am[t.k]||t.k)} \xB7 ${Wt[t.st]}<br><span style="color:#c9d3e3">${I((t.note||"").slice(0,140))}</span>`}if(n.t==="f"){let t=e.flowObjs.find(i=>i.fi===n.fi);return`<b>${I(Ne[t.f[0]].n)} \u2192 ${I(Ne[t.f[1]].n)}</b><br>${I(_i(t.za))}${t.cross?" \u2192 "+I(_i(t.zb)):" (within)"}<br><span style="color:#c9d3e3">${I(uo(t.f[2]).slice(0,120))}</span>`}if(n.t==="s"){let[t,i]=n.id.split("|"),s=fe.matrix[t][i];return`<b>${I(s.t)}</b><br>${I(fe.cols.find(r=>r.id===t).n)} \xB7 ${I(fe.rows.find(r=>r.id===i).n)}<br><span style="color:#c9d3e3">${I(s.d)}</span><br>${s.st==="current"?"Current":Wt[s.st]}`}if(n.t==="g"||n.t==="i")return`<b>${I(n.x.n)}</b><br>${n.t==="g"?"Log stream \u2192 the SIEM":"Identity federation"} \xB7 ${Wt[n.x.st]}`;if(n.t==="z"){let t=e.zones[n.id].z;return`<b>${I(t.n)}</b><br>${I(t.sub||"")}<br>${Wt[t.st]}`}return""}function qE(){let n=Le;if(!n)return null;let e=n.pick.filter(a=>{let o=a;for(;o;){if(o.visible===!1)return!1;o=o.parent}return!0}),t=qr.intersectObjects(e,!1);if(!t.length)return null;let i=t[0].distance,s=null;for(let a of t){if(a.distance>i+8)break;let o=a.object.userData,l=o.nc?o.nc._dim&&n.hl?5:0:o.ns?1:o.nl?2:o.nlog||o.nid?3:o.nf?o.nf.dim&&n.hl?7:4:o.nz?6:9;l<9&&(!s||l<s.pr)&&(s={pr:l,u:o})}if(!s)return null;let r=s.u;return{net:r.nc?{t:"c",id:r.nc.id}:r.ns?{t:"s",id:r.ns.key}:r.nl?{t:"l",id:r.nl.id}:r.nlog?{t:"g",id:r.nlog.fr,x:r.nlog}:r.nid?{t:"i",id:r.nid.to,x:r.nid}:r.nf?{t:"f",fi:r.nf.fi}:{t:"z",id:r.nz.id}}}function YE(n){pn("details"),n.t==="f"?lt("f",n.fi):lt(n.t,n.id)}function jE(){let n=document.getElementById("netpanel");if(!n||!Le)return;let e=Le,t={};e.flowObjs.forEach(a=>{let o=a.za<a.zb?a.za+"|"+a.zb:a.zb+"|"+a.za;t[o]=(t[o]||0)+1});let i=Object.entries(t).sort((a,o)=>o[1]-a[1]),s=[["zones","Zones"],["links","Network links"],["flows","Data flows"],["logs","Security logs"],["ids","Sign-in links"],["stacks","Control stacks"],["badges","Badges"],["proposed","Planned items"],["chips","Other applications"]];n.innerHTML=`<header><h3 id="npHead" title="Show or hide this panel">${I(fe.title)} <span class="npt">\u25BE</span></h3><div class="nsub">${I(fe.sub)}</div><div class="nleg"><span><i class="ls cur"></i>In use</span><span><i class="ls prop"></i>Planned</span><span><i class="ls tbc"></i>To confirm</span><span><i class="ls flw"></i>Data</span><span><i class="ls log"></i>Logs</span><span><i class="ls idf"></i>Sign-in</span></div></header>
 <div class="nbody"><section><h5>Journeys <span>press to play</span></h5>${fe.paths.map(a=>`<button class="ghost npath" data-p="${a.id}">${I(a.n)}<small>${I(a.note)}</small></button>`).join("")}</section>
 <section><h5>Follow the business data</h5><div class="chips">${Ie.objects.map((a,o)=>`<button type="button" class="chip" data-ob="${o}"><i class="cl ${rd(a)}"></i>${I(a.n)}</button>`).join("")}</div></section>
 <section><h5>Rules and standards</h5><div class="chips">${fe.standards.map(a=>`<button type="button" class="chip" data-sd="${a.id}">${I(a.n)}</button>`).join("")}</div></section>
 <section><h5>Control matrix <span>select a cell</span></h5><table class="nmx"><tr><th style="background:transparent"></th>${fe.cols.map(a=>`<th style="background:${a.c}">${I(a.n)}</th>`).join("")}</tr>${fe.rows.map(a=>`<tr><td class="rh">${a.b?Hi(a.b):""} ${I(a.n)}</td>${fe.cols.map(o=>{let l=fe.matrix[o.id][a.id];return`<td class="${l.st==="current"?"":"tbc"}" data-cell="${o.id}|${a.id}" title="${I(l.t+": "+l.d)}">${I(l.t)}</td>`}).join("")}</tr>`).join("")}</table><p class="nsm">Light: in use. Pink: planned or to confirm.</p></section>
 <section><h5>Network connectivity </h5>${e.links.map(a=>`<div class="nli" data-l="${a.l.id}"><i style="background:${a.l.st==="current"?ms(a.col):`repeating-linear-gradient(90deg,${ms(a.col)} 0 4px,transparent 4px 7px)`}"></i><span>${I(a.l.n)}</span><em>${Wt[a.l.st]}</em></div>`).join("")}</section>
 <section><h5>Data flows between environments</h5>${i.map(([a,o])=>{let[l,c]=a.split("|");return`<div class="nli" data-pair="${a}"><i style="background:${l===c?"#7FE0D6":"#FFC857"}"></i><span>${I(_i(l))}${l===c?" (within)":" \u21C4 "+I(_i(c))}</span><em>${o}</em></div>`}).join("")}</section>
 <section><h5>Show</h5><div class="chips">${s.map(([a,o])=>`<span class="chip${e.show[a]?" on":""}" data-t="${a}">${o}</span>`).join("")}</div>
  <div class="row"><select id="nfMode"><option value="all">All application data flows</option><option value="cross">Only flows that cross environments</option><option value="none">Hide application data flows</option></select></div></section>
 <section><h5>Design rules</h5><ul class="nrules">${fe.rules.map(a=>`<li>${I(a)}</li>`).join("")}</ul>${fe.notes.map(a=>`<p class="nsm">${I(a)}</p>`).join("")}</section></div>`,n.querySelectorAll("[data-ob]").forEach(a=>a.onclick=()=>lt("obj",+a.dataset.ob)),n.querySelectorAll("[data-sd]").forEach(a=>a.onclick=()=>lt("std",a.dataset.sd)),n.querySelector("#npHead").onclick=()=>n.classList.toggle("min"),n.querySelectorAll("[data-t]").forEach(a=>a.onclick=()=>{let o=a.dataset.t;if(o==="flows")return Ku(!e.show.flows);e.show[o]=!e.show[o],a.classList.toggle("on",e.show[o]),fc()});let r=n.querySelector("#nfMode");r.value=e.flowMode,r.onchange=()=>{e.flowMode=r.value,fc()},n.querySelectorAll(".npath").forEach(a=>a.onclick=()=>oa(a.dataset.p)),n.querySelectorAll("[data-cell]").forEach(a=>a.onclick=()=>lt("s",a.dataset.cell)),n.querySelectorAll(".nli[data-l]").forEach(a=>a.onclick=()=>lt("l",a.dataset.l)),n.querySelectorAll(".nli[data-pair]").forEach(a=>a.onclick=()=>lt("pair",a.dataset.pair))}function ZE(){let n=document.getElementById("netpanel");!n||!Le||n.querySelectorAll("[data-t]").forEach(e=>e.classList.toggle("on",!!Le.show[e.dataset.t]))}{let n=document.getElementById("views"),e=document.getElementById("vEst"),t=document.getElementById("vNet");fe&&n&&e&&t&&(n.style.display="flex",t.addEventListener("click",Nc),e.addEventListener("click",()=>{bt&&la()}))}{let n=document.getElementById("flowBtn");n&&n.addEventListener("click",()=>Ku(!ra))}function Om(){requestAnimationFrame(Om);let n=Math.min(Zb.getDelta(),.25);pt+=n,Jp.value=pt,jp.t.value=pt;let e=Math.min(n,.05);for(let t=Ys.length-1;t>=0;t--){let i=Ys[t],s=Math.min(1,(pt-i.t0)/i.dur);i.fn(s),s>=1&&(Ys.splice(t,1),i.done&&i.done())}if(zn){hc+=(kn-hc)*Math.min(1,e*6),Ju(),oc.render();return}if(!window.__hold){if($t.scene===It)aE(e);else if(Le&&$t.scene===Le.scene)WE(e);else if(te){let t=te,i=new Se;if(t.ledsMeta.forEach((r,a)=>{let o=r.r?xi(r.r):3,l=r.rate?Math.sin(pt*r.rate+r.ph)>.2?3:.25:2.2;r.kind==="crit"&&(l=1.5+1.5*Math.sin(pt*4)),r.r&&r.r._st==="ending"&&(l=Math.sin(pt*6)>0?3:.1),i.copy(r.r&&r.r._st==="ending"?new Se(ze.amber):r.col).multiplyScalar(o===3?l:.03),t.ledMesh.setColorAt(a,i)}),t.ledMesh.instanceColor&&(t.ledMesh.instanceColor.needsUpdate=!0),wE(t,e),t.compMesh){let r=new at,a=new bn,o=new T,l=new T(0,1,0);t.comp.recs.forEach((c,h)=>{let d=xi(c),u=c._st==="ending",f=d===0?0:d===3?u?1+.35*Math.abs(Math.sin(pt*5)):1+.1*Math.sin(pt*3+h*.7):.6;o.setScalar(f),a.setFromAxisAngle(l,.4+Math.sin(pt*.5+h)*.25),r.compose(t.comp.pos[h],a,o),t.compMesh.setMatrixAt(h,r),t.compEdge.setMatrixAt(h,r)}),t.compMesh.instanceMatrix.needsUpdate=!0,t.compEdge.instanceMatrix.needsUpdate=!0}if(t.groups.forEach((r,a)=>{r.disc.material.opacity=r.on?.13+.06*Math.sin(pt*2+a):.03}),t.apps.forEach((r,a)=>{r.mesh.rotation.y=.35+Math.sin(pt*.5+a)*.3,r.ending?(r.halo.material.color.set(ze.amber),r.halo.scale.setScalar(1+.25*Math.abs(Math.sin(pt*4)))):r.halo.scale.setScalar(1)}),t.bus.forEach((r,a)=>{r.mesh.rotation.y=.35+Math.sin(pt*.45+a)*.3}),t.linkPk&&t.linkPk.pts&&Qs&&t.linkPk.update(e),t.gatePk&&t.gatePk.pts&&t.gatePk.pts.visible&&(t.gatePk.update(e),(t.gates||[]).forEach((r,a)=>{r.ring&&r.ring.scale.setScalar(1+.12*Math.sin(pt*3+a))})),t.tracePk&&t.tracePk.pts&&t.tracePk.update(e),t.traceGroup&&t.traceGroup.children.forEach(r=>{r.userData.spin&&(r.rotation.y=pt*2,r.scale.setScalar(1+.15*Math.sin(pt*5)))}),!t.lblCache){t.lblCache=[];for(let r=1;r<=7;r++)(t.labelsByLayer[r]||[]).forEach(a=>t.lblCache.push([a,r])),t.lblCache.push([t.planes[r].lb,r,1])}let s=new T;if(t.lblCache.forEach(([r,a,o])=>{if(!bc[a]){r.visible=!1;return}if(o){r.visible=!0;return}if(t.trace&&Fn&&r.userData.hideFn&&r.userData.hideFn()){r.visible=!1;return}r.getWorldPosition(s);let l=s.distanceTo(We.position),c=(a===2?t.big?7:10:a===3?26:a===6?40:60)*rn.lbl;r.visible=l<c,r.element.style.opacity=r.element.style.opacity||1}),t.focus){hs.parent||t.scene.add(hs),hs.position.copy(t.focus.p);let r=1+.15*Math.sin(pt*6);hs.scale.setScalar(r),hs.material.opacity=.6+.4*Math.sin(pt*6)}else hs.parent&&hs.parent.remove(hs)}Xr(n),De.update(),oc.render(),Bu.render($t.scene,We),++JE%7===0&&QE()}}var JE=0,KE=[["ncap",0],["layer",1],["big",2],["hl",2],["site",2],["nz",4],["app",3],["bu",3],["nstack",5],["nl",7],["gate",6],["fam",6],["grp",5],["nc",6],["nslab",7],["frame",7],["rack",8],["node",7]];function QE(){let n=[];document.querySelectorAll("#labels .lbl").forEach(t=>{let i=t.parentNode.classList.contains("anc")?t.parentNode:t;if(i.style.display==="none"||t.classList.contains("badge"))return;let s=t.getBoundingClientRect();if(s.right<0||s.left>innerWidth||s.bottom<0||s.top>innerHeight)return;let r=9;for(let[a,o]of KE)if(t.classList.contains(a)){r=o;break}t.classList.contains("sub")&&(r=7),(t.classList.contains("dim")||+t.style.opacity<.5)&&(r+=10),n.push([r,+i.style.zIndex||0,s,t])}),n.sort((t,i)=>t[0]-i[0]||i[1]-t[1]);let e=[];n.forEach(([t,,i,s])=>{let r=e.some(a=>i.left<a.right+3&&i.right>a.left-3&&i.top<a.bottom+1&&i.bottom>a.top-1);s.classList.toggle("col",r),r||e.push(i)})}$t.scene=It;We.position.copy(Qn(38,10,_t+(Bn?620:440)));De.target.set(0,0,0);De.minDistance=_t+1.5;De.maxDistance=900;De.autoRotateSpeed=.35;document.getElementById("tbD").textContent=Lt(qt);document.getElementById("tbP").textContent=ym(qt);sa();dm();Yt();Gi();Om();document.getElementById("loading").classList.add("off");setTimeout(()=>document.getElementById("loading").remove(),900);{let n=Qn(33,42,_t+(Bn?300:165)),e=We.position.clone(),t=e.length();Pn(4,i=>{let s=an(i);We.position.copy(e.clone().normalize().lerp(n.clone().normalize(),s).normalize().multiplyScalar(sn.lerp(t,_t+(Bn?300:165),s)))},()=>{De.autoRotate=ki})}var tt=n=>document.getElementById(n),rd=n=>/Personal|Card/.test(n.cls)?"c3":/Restricted/.test(n.cls)?"c4":/Confidential/.test(n.cls)?"c2":"c1",Fm=n=>`${Ne[n[0]].n} to ${Ne[n[1]].n}`,zp=n=>ht[Si[n]]?ht[Si[n]].name:"",ps=n=>`<button type="button" class="tag" data-app="${n}">${I(Ne[n].n)}</button>`,Bm=n=>`<button type="button" class="tag" data-obj="${n}"><i class="cl ${rd(Ie.objects[n])}"></i>${I(Ie.objects[n].n)}</button>`,km=(n,e)=>`<p class="act"><button type="button" class="hot" data-impact="${n}:${e}">What if this stops?</button></p>`,ad=n=>`<table>${n.filter(e=>e[1]!==""&&e[1]!=null).map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("")}</table>`,zm=(n,e)=>{let t=Ie.flows[n],i=t[0]===e;return`<button type="button" class="nfl" data-flow="${n}"><b>${e==null?I(Fm(t)):(i?"To ":"From ")+I(Ne[t[i?1:0]].n)}</b><small>${I(t[2])} \xB7 ${I(t[3].pat)} \xB7 ${I(t[3].sla)}</small></button>`};function eM(n){let e=Ie.flows.map((r,a)=>a).filter(r=>Ie.flows[r][0]===n.i||Ie.flows[r][1]===n.i),t=go(n,qt),i=[...new Set([...e.map(r=>Ie.flows[r][3].o),...Ie.objects.map((r,a)=>r.sor===n.i?a:-1).filter(r=>r>=0)])],s={};return n.nodes.forEach(r=>{let a=Ce[r].site;(s[a]=s[a]||[]).push(Ce[r])}),`${na(lc[n.n]||"app")}<div class="nm">${I(n.n)}</div><p class="lead">${I(n.desc)}</p><div class="stat"><div><b>${I(n.rto)}</b><span>to recover</span></div><div><b>${I(n.rpo)}</b><span>of data at risk</span></div><div><b>${e.length}</b><span>interfaces</span></div></div>${km("a",n.i)}
 ${ad([["Business",I(n.bu.join(", "))],["Used by",I(n.users)],["Owner",I(n.owner)],["Importance",I(n.crit)],["Runs on",I(n.host)],["Built with",I(n.vend)],["Decision",I(mo[n.dec])+(n.died?", "+Lt(n.died):"")],["On this date",t==="gone"?"Stopped":t==="ending"?"Stops soon":"In use"],["Code",I(n.code)]])}
 <h4>Interfaces</h4>${e.map(r=>zm(r,n.i)).join("")}<h4>Business data</h4>${i.map(Bm).join("")}
 <h4>Where it runs</h4>${Object.entries(s).map(([r,a])=>`<details class="run"><summary>${I(ht[r].name)} <em>${a.length}</em></summary>${a.map(o=>`<button type="button" class="tag" data-n="${o.i}">${I(o.n)}</button>`).join("")}</details>`).join("")}<p class="act"><button type="button" class="ghost" data-sec="${n.i}">See its security</button></p>`}function Hm(n){let e=Ie.flows[n],t=e[3],i=Ie.objects[t.o],s="";if(Le){let r=Le.flowObjs.find(a=>a.fi===n);if(r){let a=r.cross?fe.routes[r.za+"|"+r.zb]||fe.routes[r.zb+"|"+r.za]:null;s=r.cross?a?`<h4>Network path</h4><p class="nsm">${I(a.t)}</p>${a.links.map(o=>`<button type="button" class="tag" data-nl="${o}">${I(Le.links.find(l=>l.l.id===o).l.n)}</button>`).join("")}`:"":'<h4>Network path</h4><p class="nsm">It stays inside one zone.</p>'}}return`<div class="nm">${I(e[2])}</div><p class="lead">${ps(e[0])}<span class="to">to</span>${ps(e[1])}</p><div class="stat"><div><b>${I(t.sla)}</b><span>time limit</span></div><div><b class="sm">${I(t.vol)}</b><span>volume</span></div></div>
 ${ad([["Number",t.id],["Pattern",I(t.pat)],["Protocol",I(t.pro)],["Through",I(t.mid)],["From",I(zp(e[0]))],["To",I(zp(e[1]))]])}
 <h4>What it carries</h4>${Bm(t.o)}<p class="nsm">${I(i.desc)} <b>${I(i.cls)}.</b></p>
 <h4>What protects it</h4><ol class="chk"><li><b>Who</b>${I(t.auth)}</li><li><b>Encryption</b>${I(t.enc)}</li>${t.chk.map(r=>`<li><b>Check</b>${I(r)}</li>`).join("")}<li><b>Rules</b>${I(i.rules.join(", "))}</li></ol>${s}
 ${bt?"":`<p class="act"><button type="button" class="ghost" data-netflow="${n}">See the network path in 3D</button></p>`}`}function Vm(n){let e=Ie.objects[n],t=Ie.flows.map((s,r)=>r).filter(s=>Ie.flows[s][3].o===n),i=new Set;return t.forEach(s=>{i.add(Ie.flows[s][1])}),i.delete(e.sor),`<div class="nm">${I(e.n)}</div><p class="lead">${I(e.desc)}</p><p><span class="cls ${rd(e)}">${I(e.cls)}</span></p>${ad([["Owner",I(e.own)],["The master is in",ps(e.sor)],["Records",I(e.rec)],["Kept for",I(e.keep)],["Rules",I(e.rules.join(", "))]])}<h4>Who uses it</h4>${[...i].map(ps).join("")||'<p class="nsm">Only its own system.</p>'}<h4>How it moves (${t.length})</h4>${t.map(s=>zm(s)).join("")||'<p class="nsm">It does not leave its system.</p>'}${bt?"":`<p class="act"><button type="button" class="ghost" data-netobj="${n}">Follow it in 3D</button></p>`}`}function tM(n){let e=fe.standards.find(s=>s.id===n),t=e.comps.map(s=>Le.comps[s]),i=t.filter(s=>s.st!=="current").length;return`<div class="nm">${I(e.n)}</div><p class="lead">${I(e.d)}</p><div class="stat"><div><b>${t.length}</b><span>components in scope</span></div><div><b>${i}</b><span>planned</span></div></div><h4>Where it applies</h4>${t.map(s=>`<button type="button" class="nfl" data-nc="${s.id}"><b>${I(s.n)}</b><small>${I(s.sub)}${s.st!=="current"?" \xB7 "+Wt[s.st]:""}</small></button>`).join("")}`}function nM(){let n=Ie.miles.filter(e=>e.d>mn);return`<div class="nm">The plan</div><p class="lead">Three steps. Each one has a date, and a way back.</p><ol class="ripple plan">${Ie.tranches.map(e=>`<li><b>${I(e.name.replace(/^Step \d: /,"").replace(/^./,t=>t.toUpperCase()))}</b><p class="nsm">${Lt(e.s)} to ${Lt(e.e)}</p>${Ne.filter(t=>t.tr===e.id).map(t=>ps(t.i)).join("")}</li>`).join("")}</ol><h4>On this path</h4>${n.map(e=>`<p class="nsm"><b>${Lt(e.d)}</b><br>${I(e.tx)}</p>`).join("")}`}function iM(n,e){let t=new Map,i=[],s=0,r="",a="";if(n==="a")i=[e],r=Ne[e].n;else{let c=Ce[e];r=c.n,a=ht[c.site].name;let h=c.L===2?Ce.filter(f=>f.par===e):[c],d=new Set;h.forEach(f=>f.apps.forEach(g=>d.add(g))),i=[...d];let u=f=>f._st==="live"||f._st==="ending";s=c.L===2?Ce.filter(f=>f.i!==e&&f.L===2&&f.site===c.site&&f.t===c.t&&f.appc===c.appc&&u(f)).length:Ce.filter(f=>f.i!==e&&f.L===c.L&&u(f)&&f.site===c.site&&f.apps.some(g=>c.apps.includes(g))&&f.env===c.env&&(f.appc===c.appc||/second copy|cluster copy/.test(f.n)||/second copy|cluster copy/.test(c.n))).length}i.forEach(c=>t.set(c,0));let o=i;for(let c=1;c<=2;c++){let h=[];o.forEach(d=>Ie.flows.forEach(u=>{u[0]===d&&!t.has(u[1])&&u[3].pat!=="File"&&(t.set(u[1],c),h.push(u[1]))})),o=h}let l=[...new Set(i.flatMap(c=>Ne[c].nodes.map(h=>Ce[h]).filter(h=>h.envN==="DR").map(h=>h.site)))];return{hit:t,first:i,alt:s,label:r,where:a,dr:l}}function od(n,e){let t=iM(n,e),i=l=>[...t.hit].filter(c=>c[1]===l).map(c=>c[0]),s=[...new Set([...t.hit.keys()].flatMap(l=>Ne[l].bu))],r=n==="n"&&t.alt>0,a=i(1),o=i(2);if(Rt(`<p class="kick">What if this stops?</p><div class="nm">${I(t.label)}</div>${t.where?`<p class="lead">${I(t.where)}</p>`:""}
 <div class="verdict ${r?"ok":t.first.length?"bad":"ok"}"><b>${t.first.length?r?"The service continues":"The service stops":"No application stops"}</b><p>${t.first.length?r?`${t.alt} more like it ${t.alt>1?"take":"takes"} the work at the same site.`:t.dr.length?`It starts again in ${t.dr.map(l=>I(ht[l].name)).join(" and ")}. Time to recover: ${I(Ne[t.first[0]].rto)}.`:`Time to recover: ${I(Ne[t.first[0]].rto)}.`:"This item protects or connects other items. A second one takes over."}</p></div>
 ${t.first.length?`<ol class="ripple"><li><b>${r?"Watched closely":"Stops now"}</b>${t.first.map(ps).join("")}</li>${a.length?`<li><b>${r?"No effect expected":"Feels it next"}</b>${a.map(ps).join("")}</li>`:""}${o.length&&!r?`<li><b>Feels it later</b>${o.map(ps).join("")}</li>`:""}</ol><h4>${r?"Business areas that depend on it":"Business areas to call"}</h4><p>${s.map(l=>`<span class="tag" style="--c:${Ie.BU[l]||"#fff"}"><i class="cl" style="background:var(--c)"></i>${I(l)}</span>`).join("")}</p>`:""}
 <p class="nsm">The answer comes from the links in the example data: who runs on what, and who sends data to whom.</p><p class="act"><button type="button" class="ghost" data-back="${n}:${e}">Back to the details</button></p>`),pn("details"),te){let l=(n==="a"?"a:":"n:")+e;(n==="a"?te.apps.some(h=>h.A.i===e):Ce[e].site===te.id)&&(Fn=!1,lo=2,bi(l))}else if(bt&&n==="a"&&Le.appComp[e]!=null){let l=Le.appComp[e],c=Pm("c",l);[...t.hit.keys()].forEach(h=>Le.appComp[h]&&c.comps.add(Le.appComp[h])),aa(),Le.hl=c,bo(),id(c)}}function Gm(n){bt?lt("f",n):(Rt(Hm(n)),pn("details"))}function fo(n){let e=Ne[n],t=Si[n];pn("details");let i=()=>{let s=setInterval(()=>{ct==="site"&&te&&te.id===t&&(clearInterval(s),ys(e),te.apps.some(r=>r.A===e)&&bi("a:"+n))},120);setTimeout(()=>clearInterval(s),9e3)};if(te&&te.id===t){ys(e),bi("a:"+n);return}Tn(t),i()}function dn(n){let e=()=>{let t=setInterval(()=>{ct==="net"&&(clearInterval(t),setTimeout(n,60))},100);setTimeout(()=>clearInterval(t),9e3)};if(bt){n();return}Nc(),e()}function sM(n){let e=(t,i)=>n.querySelectorAll(t).forEach(s=>s.addEventListener("click",()=>i(s)));e("[data-flow]",t=>Gm(+t.dataset.flow)),e("[data-obj]",t=>{let i=+t.dataset.obj;bt?lt("obj",i):Rt(Vm(i))}),e("[data-impact]",t=>{let[i,s]=t.dataset.impact.split(":");od(i,+s)}),e("[data-back]",t=>{let[i,s]=t.dataset.back.split(":");i==="a"?ys(Ne[+s]):Tc(Ce[+s])}),e("[data-netflow]",t=>dn(()=>lt("f",+t.dataset.netflow))),e("[data-netobj]",t=>dn(()=>lt("obj",+t.dataset.netobj))),e("[data-sec]",t=>dn(()=>lt("c",Le.appComp[+t.dataset.sec]))),bt&&Le&&jr()}function pn(n){if(!Bn&&innerWidth>=900){n==="details"&&document.body.classList.remove("noright");return}document.body.dataset.sheet=n||"",document.querySelectorAll("#dock button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.sheet===n&&!!n))}document.querySelectorAll("#dock [data-sheet]").forEach(n=>n.addEventListener("click",()=>pn(document.body.dataset.sheet===n.dataset.sheet?"":n.dataset.sheet)));document.querySelectorAll("[data-close]").forEach(n=>n.addEventListener("click",()=>{pn(""),document.body.classList.toggle(n.dataset.close)}));tt("showL").addEventListener("click",()=>document.body.classList.remove("noleft"));tt("showR").addEventListener("click",()=>document.body.classList.remove("noright"));["vEst","vNet","tmBtn"].forEach(n=>tt(n).addEventListener("click",()=>pn("")));var ta={apps:["Applications",["Name","Business","Decision","Runs on","Recover in","Interfaces"],()=>Ne.map((n,e)=>({k:e,c:[n.n,n.bu[0],mo[n.dec],n.host,n.rto,Ie.flows.filter(t=>t[0]===e||t[1]===e).length]})),n=>fo(n)],nodes:["Servers and devices",["Name","Site","Layer","Type","Size","Used for"],()=>Ce.filter(n=>n.L<=3).map(n=>({k:n.i,c:[n.n,n.siteName,n.layerName,n.typeLabel,n.cpu?`${n.cpu} CPU, ${n.ram} GB`:n.size||n.model,n.appNames[0]||n.role]})),n=>Vi(Ce[n])],data:["Data stores",["Name","Site","Size","Application","Purpose"],()=>Ce.filter(n=>n.L===4).map(n=>({k:n.i,c:[n.n,n.siteName,n.size,n.appNames[0]||"",n.role]})),n=>Vi(Ce[n])],flows:["Interfaces",["Number","From","To","Carries","Pattern","Time limit","Volume"],()=>Ie.flows.map((n,e)=>({k:e,c:[n[3].id,Ne[n[0]].n,Ne[n[1]].n,Ie.objects[n[3].o].n,n[3].pat,n[3].sla,n[3].vol]})),n=>dn(()=>{lt("f",n),pn("details")})],objs:["Business data",["Name","Class","Owner","Master","Records","Kept for"],()=>Ie.objects.map((n,e)=>({k:e,c:[n.n,n.cls,n.own,Ne[n.sor].n,n.rec,n.keep]})),n=>dn(()=>{lt("obj",n),pn("details")})],ctl:["Security controls",["Control","Zone","Question","What it does","Status"],()=>fe.cols.flatMap(n=>fe.rows.map(e=>{let t=fe.matrix[n.id][e.id];return{k:n.id+"|"+e.id,c:[t.t,n.n,e.q,t.d,Wt[t.st]]}})),n=>dn(()=>{lt("s",n),pn("details")})],sites:["Sites",["Name","City","Country","People","Components"],()=>Object.values(ht).map(n=>({k:n.id,c:[n.name,n.city,Jn[n.country]||n.country,n.people||"",Ce.filter(e=>e.site===n.id).length]})),n=>Tn(n)]},nr="apps",Wm="",ir=0,Zs=1,po=tt("cat");function $m(){let n=Wm.toLowerCase().split(/\s+/).filter(Boolean),e=t=>typeof t=="number"?t:null;return ta[nr][2]().filter(t=>{let i=t.c.join(" ").toLowerCase();return n.every(s=>i.includes(s))}).sort((t,i)=>{let s=t.c[ir],r=i.c[ir];return Zs*(e(s)!=null&&e(r)!=null?s-r:String(s).localeCompare(String(r),"en",{numeric:!0}))})}function Uc(){let n=ta[nr],e=$m();tt("catTabs").innerHTML=Object.entries(ta).map(([t,i])=>`<button type="button" role="tab" aria-selected="${t===nr}" data-k="${t}">${i[0]}<i>${i[2]().length}</i></button>`).join(""),tt("catBody").innerHTML=`<table><thead><tr>${n[1].map((t,i)=>`<th scope="col" aria-sort="${i===ir?Zs>0?"ascending":"descending":"none"}"><button type="button" data-s="${i}">${t}</button></th>`).join("")}</tr></thead><tbody>${e.map((t,i)=>`<tr data-r="${I(t.k)}">${t.c.map((s,r)=>r?`<td>${I(s)}</td>`:`<th scope="row"><button type="button">${I(s)}</button></th>`).join("")}</tr>`).join("")}</tbody></table>${e.length?"":'<p class="none">Nothing matches. Try a shorter word.</p>'}`,tt("catN").textContent=e.length+(e.length===1?" row":" rows")}function ld(n){n&&(nr=n),ir=0,Zs=1,Uc(),po.open||po.showModal()}tt("catTabs").addEventListener("click",n=>{let e=n.target.closest("[data-k]");e&&(nr=e.dataset.k,ir=0,Zs=1,Uc(),tt("catBody").scrollTop=0,tt("catTabs").querySelector("[aria-selected=true]").focus())});tt("catBody").addEventListener("click",n=>{let e=n.target.closest("[data-s]");if(e){let s=+e.dataset.s;s===ir?Zs=-Zs:(ir=s,Zs=1),Uc(),tt("catBody").querySelector(`[data-s="${s}"]`).focus();return}let t=n.target.closest("tr[data-r]");if(!t)return;let i=t.dataset.r;po.close(),pn("details"),ta[nr][3](/^\d+$/.test(i)?+i:i)});tt("catQ").addEventListener("input",n=>{Wm=n.target.value,Uc()});tt("catX").addEventListener("click",()=>po.close());tt("catCsv").addEventListener("click",()=>{let n=ta[nr],e=s=>'"'+String(s).replace(/"/g,'""')+'"',t="\uFEFF"+[n[1],...$m().map(s=>s.c)].map(s=>s.map(e).join(",")).join(`\r
`)+`\r
"OmniCorp is an invented company. All values are examples."\r
`,i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:"text/csv"})),i.download="OmniCorp "+n[0]+".csv",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)});document.querySelectorAll("[data-cat]").forEach(n=>n.addEventListener("click",()=>ld(n.dataset.cat||null)));var Tu=[...Object.values(ht).map(n=>["Site",n.name,n.city,()=>Tn(n.id)]),...Ne.map((n,e)=>["Application",n.n,n.desc,()=>fo(e)]),...Ie.objects.map((n,e)=>["Business data",n.n,n.cls,()=>dn(()=>lt("obj",e))]),...fe.paths.map(n=>["Journey",n.n,n.note,()=>dn(()=>oa(n.id))]),...fe.standards.map(n=>["Rule",n.n,n.d,()=>dn(()=>lt("std",n.id))]),...fe.comps.map(n=>["Security",n.n,n.sub,()=>dn(()=>lt("c",n.id))]),...Ie.flows.map((n,e)=>["Interface",n[2],Fm(n),()=>dn(()=>lt("f",e))]),...Ce.map(n=>["Component",n.n,n.siteName+", "+n.role,()=>Vi(n)])],pc=tt("find"),sr=tt("findQ"),mc=tt("findL"),Js=[],$s=0;function Xm(){let n=sr.value.trim().toLowerCase();Js=n?Tu.map((e,t)=>{let i=e[1].toLowerCase(),s=(e[0]+" "+e[1]+" "+e[2]).toLowerCase();return[n.split(/\s+/).every(r=>s.includes(r))?(i.startsWith(n)?0:i.includes(n)?1:2)+t/1e5:9,e]}).filter(e=>e[0]<9).sort((e,t)=>e[0]-t[0]).slice(0,30).map(e=>e[1]):[...Tu.filter(e=>e[0]==="Journey"),...Tu.filter(e=>e[0]==="Site")].slice(0,14),$s=0,mc.innerHTML=Js.map((e,t)=>`<li id="fo${t}" role="option" aria-selected="${t===0}"><b>${I(e[1])}</b><span>${I(e[0])} \xB7 ${I(e[2])}</span></li>`).join("")||'<li class="none">Nothing matches. Try \u201Cpayment\u201D, \u201CLondon\u201D or \u201Crobot\u201D.</li>',sr.setAttribute("aria-activedescendant",Js.length?"fo0":"")}function qm(n){let e=Js[n];e&&(pc.close(),pn("details"),e[3]())}function Ym(){sr.value="",Xm(),pc.open||pc.showModal(),sr.focus()}document.querySelectorAll("[data-find]").forEach(n=>n.addEventListener("click",Ym));sr.addEventListener("input",Xm);mc.addEventListener("click",n=>{let e=n.target.closest("li[id]");e&&qm(+e.id.slice(2))});sr.addEventListener("keydown",n=>{if(n.key==="Enter"){n.preventDefault(),qm($s);return}let e=n.key==="ArrowDown"?1:n.key==="ArrowUp"?-1:0;!e||!Js.length||(n.preventDefault(),$s=($s+e+Js.length)%Js.length,[...mc.children].forEach((t,i)=>t.setAttribute("aria-selected",i===$s)),mc.children[$s].scrollIntoView({block:"nearest"}),sr.setAttribute("aria-activedescendant","fo"+$s))});addEventListener("keydown",n=>{n.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)&&!document.querySelector("dialog[open]")&&(n.preventDefault(),Ym())});[po,pc,tt("intro"),tt("talk")].forEach(n=>n.addEventListener("click",e=>{e.target===n&&n.close()}));document.querySelectorAll("[data-talk]").forEach(n=>n.addEventListener("click",()=>tt("talk").showModal()));tt("talkX").addEventListener("click",()=>tt("talk").close());var ro=n=>Ne.findIndex(e=>e.id==="app:"+n),Du=n=>Ie.objects.findIndex(e=>e.id===n),Ks=-1,Nu=[],tc=(n,e)=>Nu.push(setTimeout(e,n)),Ja=[["Nine sites, 46 interfaces","Each building is a site. Each moving point is business data on its way from one application to another.",()=>{er(()=>{On=null,Kr(),Yt()})}],["Seven layers at each site","This is the data centre in Dubai: from the floor and the servers at the bottom, up to the business at the top.",()=>Tn("DXB1")],["One selection shows the full chain","I selected the ERP. You see each server, database and service that it needs, and the people who use it.",()=>fo(ro("erp"))],["What if it stops?","The model answers in one second: what stops, who feels it next, and how long the recovery takes.",()=>{let n=()=>od("a",ro("erp"));te&&te.id==="DXB1"?n():(fo(ro("erp")),tc(5200,n))}],["Security that you can see","Each platform is a zone. The stacks show five controls for each zone. Pink means that work remains.",()=>dn(()=>{Eo(),td()})],["Follow one payment","From the phone of a customer to the ledger. Each step shows what protects it.",()=>dn(()=>oa("p:buy"))],["Follow the data","This is the customer record. You see its owner, its class, and each system that uses it.",()=>dn(()=>lt("obj",Du("cust")))],["From today to the future","The old archive stops, the ERP moves, and the UNIX servers stop. Each change has a date.",()=>{rM("FRA1"),tc(2600,()=>Rt(nM())),tc(3800,()=>{let n=Cn(mn),e=Cn("2028-04-15"),t=setInterval(()=>{if(n+=9*Jr,n>=e||Ks!==7){clearInterval(t),Ks===7&&hi("2028-04-15");return}hi(gc(n),!0)},70)})}],["Do you want this for your organisation?","I can make this map with your systems, your data and your risks. Talk to me.",()=>{hi(mn),er(()=>Kr()),tt("tourTalk").hidden=!1}]];function rM(n){bt?la(()=>Tn(n)):Tn(n)}function ca(n){Nu.forEach(clearTimeout),Nu=[],Ks===7&&n!==7&&qt!==mn&&hi(mn),Ks=n;let e=tt("tour");if(n<0||n>=Ja.length){Ks=-1,e.hidden=!0,document.body.classList.remove("touring"),Fn=!0,lo=1;return}document.body.classList.add("touring"),pn(""),e.hidden=!1;let t=Ja[n];tt("tourN").textContent=`${n+1} of ${Ja.length}`,tt("tourH").textContent=t[0],tt("tourP").textContent=t[1],tt("tourTalk").hidden=!0,tt("tourB").disabled=n===0,tt("tourF").textContent=n===Ja.length-1?"Finish":"Next",tt("tourBar").style.width=(n+1)/Ja.length*100+"%";let i=()=>{if(ct==="trans"){tc(200,i);return}t[2](),pn("")};i()}tt("tourF").addEventListener("click",()=>ca(Ks+1));tt("tourB").addEventListener("click",()=>ca(Ks-1));tt("tourX").addEventListener("click",()=>ca(-1));document.querySelectorAll("[data-tour]").forEach(n=>n.addEventListener("click",()=>{tt("intro").close(),ca(0)}));tt("introX").addEventListener("click",()=>tt("intro").close());function jm(){let n=/^#([a-z]+)(?:=([\w-]+))?$/i.exec(location.hash);if(!n)return!1;let[,e,t]=n,i={site:()=>ht[t]&&Tn(t),app:()=>ro(t)>=0&&fo(ro(t)),journey:()=>fe.paths.some(r=>r.id==="p:"+t)&&dn(()=>oa("p:"+t)),security:()=>Nc(),data:()=>Du(t)>=0&&dn(()=>lt("obj",Du(t))),catalogue:()=>ld(ta[t]?t:null),tour:()=>ca(0),time:()=>Ic()}[e];if(!i)return!1;let s=setInterval(()=>{ct!=="trans"&&(clearInterval(s),i())},100);return!0}addEventListener("hashchange",jm);jm()||tt("intro").showModal();Bn&&pn("");window.__dbg=()=>({mode:ct,site:te&&te.id,tm:zn,asOf:qt});window.__api={enterNet:Nc,leaveNet:la,netSelect:lt,netPlay:oa,netClear:Eo,getNet:()=>Le,setFlowsOn:Ku,GF:Sn,APP_SITE:Si,inspectGFlow:wm,inspectGate:Sm,spPreset:ea,setSpacing:Iu,traceSelect:bi,clearTrace:Pc,expandFamily:ar,camera:We,controls:De,siteView:Sc,toggleGroup:tr,focusAppIn:pm,collapseAll:Rc,getSite:()=>te,D:Ie,renderer:Xt,composer:oc,getMode:()=>ct,showFlow:Gm,showImpact:od,openCat:ld,tour:ca,APPS:Ne,enterSite:Tn,setAsOf:hi,openTM:Ic,closeTM:Qr,tmGo:xs,goCountry:Yu,toGlobe:er,zoomBy:oo,focusRec:Vi,NODES:Ce};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
