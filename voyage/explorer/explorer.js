var Fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xm=0,gd=1,qm=2;var ep=1,Ym=2,Bi=3,os=0,Gt=1,zt=2;var xi=0,Ar=1,kt=2,yd=3,xd=4,jm=5,Rs=100,Zm=101,Jm=102,vd=103,_d=104,Km=200,Qm=201,eg=202,tg=203,Eh=204,bh=205,ng=206,ig=207,sg=208,rg=209,ag=210,og=211,lg=212,cg=213,hg=214,ug=0,dg=1,fg=2,rl=3,pg=4,mg=5,gg=6,yg=7,tp=0,xg=1,vg=2,rs=0,uu=1,du=2,fu=3,Za=4,_g=5,pu=6;var np=300,Lr=301,Ir=302,Mh=303,wh=304,Ol=306,Pa=1e3,oi=1001,Sh=1002,Mn=1003,Ed=1004;var Fc=1005;var Yn=1006,Eg=1007;var La=1008;var as=1009,bg=1010,Mg=1011,mu=1012,ip=1013,ns=1014,is=1015,ci=1016,sp=1017,rp=1018,Ps=1020,wg=1021,li=1023,Sg=1024,Tg=1025,Ls=1026,Dr=1027,Ag=1028,ap=1029,Rg=1030,op=1031,lp=1033,zc=33776,kc=33777,Hc=33778,Vc=33779,bd=35840,Md=35841,wd=35842,Sd=35843,cp=36196,Td=37492,Ad=37496,Rd=37808,Cd=37809,Pd=37810,Ld=37811,Id=37812,Dd=37813,Nd=37814,Ud=37815,Od=37816,Bd=37817,Fd=37818,zd=37819,kd=37820,Hd=37821,Gc=36492,Vd=36494,Gd=36495,Cg=36283,Wd=36284,$d=36285,Xd=36286;var al=2300,ol=2301,Wc=2302,qd=2400,Yd=2401,jd=2402;var hp=3e3,Is=3001,Pg=3200,Lg=3201,up=0,Ig=1,jn="",At="srgb",ki="srgb-linear",gu="display-p3",Bl="display-p3-linear",ll="linear",vt="srgb",cl="rec709",hl="p3";var sr=7680;var Zd=519,Dg=512,Ng=513,Ug=514,dp=515,Og=516,Bg=517,Fg=518,zg=519,Th=35044;var Jd="300 es",Ah=1035,Fi=2e3,ul=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,Rr=Math.PI/180,Ia=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Ft(n,e,t){return Math.max(e,Math.min(t,n))}function yu(n,e){return(n%e+e)%e}function kg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hg(n,e,t){return n!==e?(t-n)/(e-n):0}function Sa(n,e,t){return(1-t)*n+t*e}function Vg(n,e,t,i){return Sa(n,e,1-Math.exp(-t*i))}function Gg(n,e=1){return e-Math.abs(yu(n,e*2)-e)}function Wg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qg(n,e){return n+Math.random()*(e-n)}function Yg(n){return n*(.5-Math.random())}function jg(n){n!==void 0&&(Kd=n);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(n){return n*Rr}function Jg(n){return n*Ia}function Rh(n){return(n&n-1)===0&&n!==0}function Kg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),u=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*f,l*d,o*h);break;case"YZY":n.set(l*d,o*c,l*f,o*h);break;case"ZXZ":n.set(l*f,l*d,o*c,o*h);break;case"XZX":n.set(o*c,l*g,l*u,o*h);break;case"YXY":n.set(l*u,o*c,l*g,o*h);break;case"ZYZ":n.set(l*g,l*u,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ln={DEG2RAD:Rr,RAD2DEG:Ia,generateUUID:zi,clamp:Ft,euclideanModulo:yu,mapLinear:kg,inverseLerp:Hg,lerp:Sa,damp:Vg,pingpong:Gg,smoothstep:Wg,smootherstep:$g,randInt:Xg,randFloat:qg,randFloatSpread:Yg,seededRandom:jg,degToRad:Zg,radToDeg:Jg,isPowerOfTwo:Rh,ceilPowerOfTwo:Kg,floorPowerOfTwo:dl,setQuaternionFromProperEuler:Qg,normalize:xt,denormalize:yi},ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],f=i[7],d=i[2],u=i[5],g=i[8],y=s[0],m=s[3],p=s[6],v=s[1],x=s[4],b=s[7],L=s[2],S=s[5],I=s[8];return r[0]=a*y+o*v+l*L,r[3]=a*m+o*x+l*S,r[6]=a*p+o*b+l*I,r[1]=h*y+c*v+f*L,r[4]=h*m+c*x+f*S,r[7]=h*p+c*b+f*I,r[2]=d*y+u*v+g*L,r[5]=d*m+u*x+g*S,r[8]=d*p+u*b+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=c*a-o*h,d=o*l-c*r,u=h*r-a*l,g=t*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*h-c*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(c*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(i*l-h*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$c=new st;function fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){let n=fl("canvas");return n.style.display="block",n}var Qd={};function Ta(n){n in Qd||(Qd[n]=!0,console.warn(n))}var ef=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tf=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),So={[ki]:{transfer:ll,primaries:cl,toReference:n=>n,fromReference:n=>n},[At]:{transfer:vt,primaries:cl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Bl]:{transfer:ll,primaries:hl,toReference:n=>n.applyMatrix3(tf),fromReference:n=>n.applyMatrix3(ef)},[gu]:{transfer:vt,primaries:hl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(tf),fromReference:n=>n.applyMatrix3(ef).convertLinearToSRGB()}},t0=new Set([ki,Bl]),mt={enabled:!0,_workingColorSpace:ki,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!t0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=So[e].toReference,s=So[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return So[n].primaries},getTransfer:function(n){return n===jn?ll:So[n].transfer}};function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,pl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rr===void 0&&(rr=fl("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cr(t[i]/255)*255):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=zi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var i0=0,Zn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=Yn,a=La,o=li,l=as,h=n.DEFAULT_ANISOTROPY,c=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=zi(),this.name="",this.source=new ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Is?At:jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===At?Is:hp}set encoding(e){Ta("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Is?At:jn}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=np;Zn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],f=l[8],d=l[1],u=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(h+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,b=(u+1)/2,L=(p+1)/2,S=(c+d)/4,I=(f+y)/4,O=(g+m)/4;return x>b&&x>L?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=I/i):b>L?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=O/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=O/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-y)/v,this.z=(d-c)/v,this.w=Math.acos((h+u+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ch=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ta("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Is?At:jn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Zn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ch{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gl=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ph=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=y;return}if(f!==y||l!==d||h!==u||c!==g){let m=1-o,p=l*d+h*u+c*g+f*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let L=Math.sqrt(x),S=Math.atan2(L,p*v);m=Math.sin(m*S)/L,o=Math.sin(o*S)/L}let b=o*v;if(l=l*m+d*b,h=h*m+u*b,c=c*m+g*b,f=f*m+y*b,m===1-o){let L=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=L,h*=L,c*=L,f*=L}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+c*f+l*u-h*d,e[t+1]=l*g+c*d+h*f-o*u,e[t+2]=h*g+c*u+o*d-l*f,e[t+3]=c*g-o*f-l*d-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*f+h*u*g,this._y=h*u*f-d*c*g,this._z=h*c*g+d*u*f,this._w=h*c*f-d*u*g;break;case"YXZ":this._x=d*c*f+h*u*g,this._y=h*u*f-d*c*g,this._z=h*c*g-d*u*f,this._w=h*c*f+d*u*g;break;case"ZXY":this._x=d*c*f-h*u*g,this._y=h*u*f+d*c*g,this._z=h*c*g+d*u*f,this._w=h*c*f-d*u*g;break;case"ZYX":this._x=d*c*f-h*u*g,this._y=h*u*f+d*c*g,this._z=h*c*g-d*u*f,this._w=h*c*f+d*u*g;break;case"YZX":this._x=d*c*f+h*u*g,this._y=h*u*f+d*c*g,this._z=h*c*g-d*u*f,this._w=h*c*f-d*u*g;break;case"XZY":this._x=d*c*f-h*u*g,this._y=h*u*f-d*c*g,this._z=h*c*g+d*u*f,this._w=h*c*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],f=t[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(c-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+c)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*h+a*f-o*c,this.y=i+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new E,nf=new Pn,Ln=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),Ao.subVectors(this.max,ma),ar.subVectors(e.a,ma),or.subVectors(e.b,ma),lr.subVectors(e.c,ma),Ji.subVectors(or,ar),Ki.subVectors(lr,or),Ms.subVectors(ar,lr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-Ms.z,Ms.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,Ms.z,0,-Ms.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-Ms.y,Ms.x,0];return!jc(t,ar,or,lr,Ao)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,ar,or,lr,Ao))?!1:(Ro.crossVectors(Ji,Ki),t=[Ro.x,Ro.y,Ro.z],jc(t,ar,or,lr,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ii=[new E,new E,new E,new E,new E,new E,new E,new E],ii=new E,To=new Ln,ar=new E,or=new E,lr=new E,Ji=new E,Ki=new E,Ms=new E,ma=new E,Ao=new E,Ro=new E,ws=new E;function jc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),h=t.dot(ws),c=i.dot(ws);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var s0=new Ln,ga=new E,Zc=new E,Hi=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Zc)),this.expandByPoint(ga.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Di=new E,Jc=new E,Co=new E,Qi=new E,Kc=new E,Po=new E,Qc=new E,ls=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jc.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=Qi.dot(this.direction),l=-Qi.dot(Co),h=Qi.lengthSq(),c=Math.abs(1-a*a),f,d,u,g;if(c>0)if(f=a*l-o,d=a*o-l,g=r*c,f>=0)if(d>=-g)if(d<=g){let y=1/c;f*=y,d*=y,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+h):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(Co,d),u}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){Kc.subVectors(t,e),Po.subVectors(i,e),Qc.crossVectors(Kc,Po);let a=this.direction.dot(Qc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);let l=o*this.direction.dot(Po.crossVectors(Qi,Po));if(l<0)return null;let h=o*this.direction.dot(Kc.cross(Qi));if(h<0||l+h>a)return null;let c=-o*Qi.dot(Qc);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class n{constructor(e,t,i,s,r,a,o,l,h,c,f,d,u,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,f,d,u,g,y,m)}set(e,t,i,s,r,a,o,l,h,c,f,d,u,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*c,u=a*f,g=o*c,y=o*f;t[0]=l*c,t[4]=-l*f,t[8]=h,t[1]=u+g*h,t[5]=d-y*h,t[9]=-o*l,t[2]=y-d*h,t[6]=g+u*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,u=l*f,g=h*c,y=h*f;t[0]=d+y*o,t[4]=g*o-u,t[8]=a*h,t[1]=a*f,t[5]=a*c,t[9]=-o,t[2]=u*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,u=l*f,g=h*c,y=h*f;t[0]=d-y*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*c,t[9]=y-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,u=a*f,g=o*c,y=o*f;t[0]=l*c,t[4]=g*h-u,t[8]=d*h+y,t[1]=l*f,t[5]=y*h+d,t[9]=u*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*h,g=o*l,y=o*h;t[0]=l*c,t[4]=y-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=u*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,u=a*h,g=o*l,y=o*h;t[0]=l*c,t[4]=-f,t[8]=h*c,t[1]=d*f+y,t[5]=a*c,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*c,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r0,e,a0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),es.crossVectors(i,Bn),es.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),es.crossVectors(i,Bn)),es.normalize(),Lo.crossVectors(Bn,es),s[0]=es.x,s[4]=Lo.x,s[8]=Bn.x,s[1]=es.y,s[5]=Lo.y,s[9]=Bn.y,s[2]=es.z,s[6]=Lo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],f=i[5],d=i[9],u=i[13],g=i[2],y=i[6],m=i[10],p=i[14],v=i[3],x=i[7],b=i[11],L=i[15],S=s[0],I=s[4],O=s[8],M=s[12],A=s[1],B=s[5],F=s[9],se=s[13],U=s[2],k=s[6],q=s[10],J=s[14],K=s[3],Y=s[7],re=s[11],le=s[15];return r[0]=a*S+o*A+l*U+h*K,r[4]=a*I+o*B+l*k+h*Y,r[8]=a*O+o*F+l*q+h*re,r[12]=a*M+o*se+l*J+h*le,r[1]=c*S+f*A+d*U+u*K,r[5]=c*I+f*B+d*k+u*Y,r[9]=c*O+f*F+d*q+u*re,r[13]=c*M+f*se+d*J+u*le,r[2]=g*S+y*A+m*U+p*K,r[6]=g*I+y*B+m*k+p*Y,r[10]=g*O+y*F+m*q+p*re,r[14]=g*M+y*se+m*J+p*le,r[3]=v*S+x*A+b*U+L*K,r[7]=v*I+x*B+b*k+L*Y,r[11]=v*O+x*F+b*q+L*re,r[15]=v*M+x*se+b*J+L*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],f=e[6],d=e[10],u=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*h*f-r*o*d+i*h*d+s*o*u-i*l*u)+y*(+t*l*u-t*h*d+r*a*d-s*a*u+s*h*c-r*l*c)+m*(+t*h*f-t*o*u-r*a*f+i*a*u+r*o*c-i*h*c)+p*(-s*o*c-t*l*f+t*o*d+s*a*f-i*a*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=e[9],d=e[10],u=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=f*m*h-y*d*h+y*l*u-o*m*u-f*l*p+o*d*p,x=g*d*h-c*m*h-g*l*u+a*m*u+c*l*p-a*d*p,b=c*y*h-g*f*h+g*o*u-a*y*u-c*o*p+a*f*p,L=g*f*l-c*y*l-g*o*d+a*y*d+c*o*m-a*f*m,S=t*v+i*x+s*b+r*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return e[0]=v*I,e[1]=(y*d*r-f*m*r-y*s*u+i*m*u+f*s*p-i*d*p)*I,e[2]=(o*m*r-y*l*r+y*s*h-i*m*h-o*s*p+i*l*p)*I,e[3]=(f*l*r-o*d*r-f*s*h+i*d*h+o*s*u-i*l*u)*I,e[4]=x*I,e[5]=(c*m*r-g*d*r+g*s*u-t*m*u-c*s*p+t*d*p)*I,e[6]=(g*l*r-a*m*r-g*s*h+t*m*h+a*s*p-t*l*p)*I,e[7]=(a*d*r-c*l*r+c*s*h-t*d*h-a*s*u+t*l*u)*I,e[8]=b*I,e[9]=(g*f*r-c*y*r-g*i*u+t*y*u+c*i*p-t*f*p)*I,e[10]=(a*y*r-g*o*r+g*i*h-t*y*h-a*i*p+t*o*p)*I,e[11]=(c*o*r-a*f*r-c*i*h+t*f*h+a*i*u-t*o*u)*I,e[12]=L*I,e[13]=(c*y*s-g*f*s+g*i*d-t*y*d-c*i*m+t*f*m)*I,e[14]=(g*o*s-a*y*s-g*i*l+t*y*l+a*i*m-t*o*m)*I,e[15]=(a*f*s-c*o*s+c*i*l-t*f*l-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,f=o+o,d=r*h,u=r*c,g=r*f,y=a*c,m=a*f,p=o*f,v=l*h,x=l*c,b=l*f,L=i.x,S=i.y,I=i.z;return s[0]=(1-(y+p))*L,s[1]=(u+b)*L,s[2]=(g-x)*L,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(d+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+x)*I,s[9]=(m-v)*I,s[10]=(1-(d+y))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),o=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let h=1/r,c=1/a,f=1/o;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=c,si.elements[5]*=c,si.elements[6]*=c,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Fi){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),u,g;if(o===Fi)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ul)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fi){let l=this.elements,h=1/(t-e),c=1/(i-s),f=1/(a-r),d=(t+e)*h,u=(i+s)*c,g,y;if(o===Fi)g=(a+r)*f,y=-2*f;else if(o===ul)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new E,si=new rt,r0=new E(0,0,0),a0=new E(1,1,1),es=new E,Lo=new E,Bn=new E,sf=new rt,rf=new Pn,yl=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rf.setFromEuler(this),this.setFromQuaternion(rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yl.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,af=new E,hr=new Pn,Ni=new rt,Io=new E,ya=new E,l0=new E,c0=new Pn,of=new E(1,0,0),lf=new E(0,1,0),cf=new E(0,0,1),h0={type:"added"},u0={type:"removed"},Ht=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new E,t=new yl,i=new Pn,s=new E(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new st}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return af.copy(e).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ya,Io,this.up):Ni.lookAt(Io,ya,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ni),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(h0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,l0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new E(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new E,Ui=new E,eh=new E,Oi=new E,ur=new E,dr=new E,hf=new E,th=new E,nh=new E,ih=new E,Do=!1,ss=class n{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Ui.subVectors(i,t),eh.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Ui),l=ri.dot(eh),h=Ui.dot(Ui),c=Ui.dot(eh),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getUV(e,t,i,s,r,a,o,l){return Do===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Do=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Ui.subVectors(e,t),ri.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ri.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Do===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Do=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ur.subVectors(s,i),dr.subVectors(r,i),th.subVectors(e,i);let l=ur.dot(th),h=dr.dot(th);if(l<=0&&h<=0)return t.copy(i);nh.subVectors(e,s);let c=ur.dot(nh),f=dr.dot(nh);if(c>=0&&f<=c)return t.copy(s);let d=l*f-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(ur,a);ih.subVectors(e,r);let u=ur.dot(ih),g=dr.dot(ih);if(g>=0&&u<=g)return t.copy(r);let y=u*h-l*g;if(y<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(dr,o);let m=c*g-u*f;if(m<=0&&f-c>=0&&u-g>=0)return hf.subVectors(r,s),o=(f-c)/(f-c+(u-g)),t.copy(s).addScaledVector(hf,o);let p=1/(m+y+d);return a=y*p,o=d*p,t.copy(i).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},No={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=yu(e,1),t=Ft(t,0,1),i=Ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=At){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Xc(e.r),this.g=Xc(e.g),this.b=Xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return mt.fromWorkingColorSpace(fn.copy(this),e),Math.round(Ft(fn.r*255,0,255))*65536+Math.round(Ft(fn.g*255,0,255))*256+Math.round(Ft(fn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=At){mt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(No);let i=Sa(ts.h,No.h,t),s=Sa(ts.s,No.s,t),r=Sa(ts.l,No.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new pe;pe.NAMES=pp;var d0=0,_i=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Ar,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=bh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eh&&(i.blendSrc=this.blendSrc),this.blendDst!==bh&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oe=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new E,Uo=new ne,tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}};var xl=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vl=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}};var f0=0,qn=new rt,rh=new Ht,fr=new E,Fn=new Ln,xa=new Ln,en=new E,pt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?vl:xl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Fn.min,xa.min),Fn.expandByPoint(en),en.addVectors(Fn.max,xa.max),Fn.expandByPoint(en)):(Fn.expandByPoint(xa.min),Fn.expandByPoint(xa.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)en.fromBufferAttribute(o,h),l&&(fr.fromBufferAttribute(e,h),en.add(fr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let A=0;A<o;A++)h[A]=new E,c[A]=new E;let f=new E,d=new E,u=new E,g=new ne,y=new ne,m=new ne,p=new E,v=new E;function x(A,B,F){f.fromArray(s,A*3),d.fromArray(s,B*3),u.fromArray(s,F*3),g.fromArray(a,A*2),y.fromArray(a,B*2),m.fromArray(a,F*2),d.sub(f),u.sub(f),y.sub(g),m.sub(g);let se=1/(y.x*m.y-m.x*y.y);isFinite(se)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(u,-y.y).multiplyScalar(se),v.copy(u).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(se),h[A].add(p),h[B].add(p),h[F].add(p),c[A].add(v),c[B].add(v),c[F].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let A=0,B=b.length;A<B;++A){let F=b[A],se=F.start,U=F.count;for(let k=se,q=se+U;k<q;k+=3)x(i[k+0],i[k+1],i[k+2])}let L=new E,S=new E,I=new E,O=new E;function M(A){I.fromArray(r,A*3),O.copy(I);let B=h[A];L.copy(B),L.sub(I.multiplyScalar(I.dot(B))).normalize(),S.crossVectors(O,B);let se=S.dot(c[A])<0?-1:1;l[A*4]=L.x,l[A*4+1]=L.y,l[A*4+2]=L.z,l[A*4+3]=se}for(let A=0,B=b.length;A<B;++A){let F=b[A],se=F.start,U=F.count;for(let k=se,q=se+U;k<q;k+=3)M(i[k+0]),M(i[k+1]),M(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new E,r=new E,a=new E,o=new E,l=new E,h=new E,c=new E,f=new E;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,f=o.normalized,d=new h.constructor(l.length*c),u=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*c;for(let p=0;p<c;p++)d[g++]=h[u++]}return new tn(d,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){let d=h[c],u=e(d,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,d=h.length;f<d;f++){let u=h[f];c.push(u.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],f=r[h];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new rt,Ss=new ls,Oo=new Hi,df=new E,pr=new E,mr=new E,gr=new E,ah=new E,Bo=new E,Fo=new ne,zo=new ne,ko=new ne,ff=new E,pf=new E,mf=new E,Ho=new E,Vo=new E,fe=class extends Ht{constructor(e=new pt,t=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],f=r[l];c!==0&&(ah.fromBufferAttribute(f,e),a?Bo.addScaledVector(ah,c):Bo.addScaledVector(ah.sub(t),c))}t.add(Bo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(Oo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Oo,df)===null||Ss.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(uf.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(uf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,L=x;b<L;b+=3){let S=o.getX(b),I=o.getX(b+1),O=o.getX(b+2);s=Go(this,p,e,i,h,c,f,S,I,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let v=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);s=Go(this,a,e,i,h,c,f,v,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,L=x;b<L;b+=3){let S=b,I=b+1,O=b+2;s=Go(this,p,e,i,h,c,f,S,I,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let v=m,x=m+1,b=m+2;s=Go(this,a,e,i,h,c,f,v,x,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function p0(n,e,t,i,s,r,a,o){let l;if(e.side===Gt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===os,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Vo);return h<t.near||h>t.far?null:{distance:h,point:Vo.clone(),object:n}}function Go(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,pr),n.getVertexPosition(l,mr),n.getVertexPosition(h,gr);let c=p0(n,e,t,i,pr,mr,gr,Ho);if(c){s&&(Fo.fromBufferAttribute(s,o),zo.fromBufferAttribute(s,l),ko.fromBufferAttribute(s,h),c.uv=ss.getInterpolation(Ho,pr,mr,gr,Fo,zo,ko,new ne)),r&&(Fo.fromBufferAttribute(r,o),zo.fromBufferAttribute(r,l),ko.fromBufferAttribute(r,h),c.uv1=ss.getInterpolation(Ho,pr,mr,gr,Fo,zo,ko,new ne),c.uv2=c.uv1),a&&(ff.fromBufferAttribute(a,o),pf.fromBufferAttribute(a,l),mf.fromBufferAttribute(a,h),c.normal=ss.getInterpolation(Ho,pr,mr,gr,ff,pf,mf,new E),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new E,materialIndex:0};ss.getNormal(pr,mr,gr,f.normal),c.face=f}return c}var ct=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(f,2));function g(y,m,p,v,x,b,L,S,I,O,M){let A=b/I,B=L/O,F=b/2,se=L/2,U=S/2,k=I+1,q=O+1,J=0,K=0,Y=new E;for(let re=0;re<q;re++){let le=re*B-se;for(let Me=0;Me<k;Me++){let $=Me*A-F;Y[y]=$*v,Y[m]=le*x,Y[p]=U,h.push(Y.x,Y.y,Y.z),Y[y]=0,Y[m]=0,Y[p]=S>0?1:-1,c.push(Y.x,Y.y,Y.z),f.push(Me/I),f.push(1-re/O),J+=1}}for(let re=0;re<O;re++)for(let le=0;le<I;le++){let Me=d+le+k*re,$=d+le+k*(re+1),te=d+(le+1)+k*(re+1),_e=d+(le+1)+k*re;l.push(Me,$,_e),l.push($,te,_e),K+=6}o.addGroup(u,K,M),u+=K,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let s in i)e[s]=i[s]}return e}function m0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function mp(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var cs={clone:Nr,merge:bn},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_l=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rn=class extends _l{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,xr=1,Lh=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(yr,xr,e,t);s.layers=this.layers,this.add(s);let r=new rn(yr,xr,e,t);r.layers=this.layers,this.add(r);let a=new rn(yr,xr,e,t);a.layers=this.layers,this.add(a);let o=new rn(yr,xr,e,t);o.layers=this.layers,this.add(o);let l=new rn(yr,xr,e,t);l.layers=this.layers,this.add(l);let h=new rn(yr,xr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(f,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},El=class extends Zn{constructor(e,t,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ih=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ta("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Is?At:jn),this.texture=new El(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ct(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:xi});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===La&&(t.minFilter=Yn),new Lh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},oh=new E,x0=new E,v0=new st,ai=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=oh.subVectors(i,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new Hi,Wo=new E,Na=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],f=s[6],d=s[7],u=s[8],g=s[9],y=s[10],m=s[11],p=s[12],v=s[13],x=s[14],b=s[15];if(i[0].setComponents(l-r,d-h,m-u,b-p).normalize(),i[1].setComponents(l+r,d+h,m+u,b+p).normalize(),i[2].setComponents(l+a,d+c,m+g,b+v).normalize(),i[3].setComponents(l-a,d-c,m-g,b-v).normalize(),i[4].setComponents(l-o,d-f,m-y,b-x).normalize(),t===Fi)i[5].setComponents(l+o,d+f,m+y,b+x).normalize();else if(t===ul)i[5].setComponents(o,f,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let f=h.array,d=h.usage,u=f.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,f,d),h.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:u}}function r(h,c,f){let d=c.array,u=c._updateRange,g=c.updateRanges;if(n.bindBuffer(f,h),u.count===-1&&g.length===0&&n.bufferSubData(f,0,d),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];t?n.bufferSubData(f,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(f,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}u.count!==-1&&(t?n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d,u.offset,u.count):n.bufferSubData(f,u.offset*d.BYTES_PER_ELEMENT,d.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=i.get(h);(!d||d.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);if(f===void 0)i.set(h,s(h,c));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,c),f.version=h.version}}return{get:a,remove:o,update:l}}var an=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,f=e/o,d=t/l,u=[],g=[],y=[],m=[];for(let p=0;p<c;p++){let v=p*d-a;for(let x=0;x<h;x++){let b=x*f-r;g.push(b,-v,0),y.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let x=v+h*p,b=v+h*(p+1),L=v+1+h*(p+1),S=v+1+h*p;u.push(x,b,S),u.push(b,L,S)}this.setIndex(u),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`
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
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ly=`#ifdef USE_GRADIENTMAP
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
}`,cy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,_y=`struct PhysicalMaterial {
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
}`,Ey=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ay=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ly=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uy=`#ifdef USE_MORPHNORMALS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Xx=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:E0,alphahash_pars_fragment:b0,alphamap_fragment:M0,alphamap_pars_fragment:w0,alphatest_fragment:S0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:I0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:j0,emissivemap_pars_fragment:Z0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:Q0,envmap_common_pars_fragment:ey,envmap_pars_fragment:ty,envmap_pars_vertex:ny,envmap_physical_pars_fragment:py,envmap_vertex:iy,fog_vertex:sy,fog_pars_vertex:ry,fog_fragment:ay,fog_pars_fragment:oy,gradientmap_pars_fragment:ly,lightmap_fragment:cy,lightmap_pars_fragment:hy,lights_lambert_fragment:uy,lights_lambert_pars_fragment:dy,lights_pars_begin:fy,lights_toon_fragment:my,lights_toon_pars_fragment:gy,lights_phong_fragment:yy,lights_phong_pars_fragment:xy,lights_physical_fragment:vy,lights_physical_pars_fragment:_y,lights_fragment_begin:Ey,lights_fragment_maps:by,lights_fragment_end:My,logdepthbuf_fragment:wy,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ay,map_fragment:Ry,map_pars_fragment:Cy,map_particle_fragment:Py,map_particle_pars_fragment:Ly,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Dy,morphcolor_vertex:Ny,morphnormal_vertex:Uy,morphtarget_pars_vertex:Oy,morphtarget_vertex:By,normal_fragment_begin:Fy,normal_fragment_maps:zy,normal_pars_fragment:ky,normal_pars_vertex:Hy,normal_vertex:Vy,normalmap_pars_fragment:Gy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:$y,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:jy,premultiplied_alpha_fragment:Zy,project_vertex:Jy,dithering_fragment:Ky,dithering_pars_fragment:Qy,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:yx,uv_vertex:xx,worldpos_vertex:vx,background_vert:_x,background_frag:Ex,backgroundCube_vert:bx,backgroundCube_frag:Mx,cube_vert:wx,cube_frag:Sx,depth_vert:Tx,depth_frag:Ax,distanceRGBA_vert:Rx,distanceRGBA_frag:Cx,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Ix,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:Fx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:$x,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:jx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:Qx},ve={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},gi={basic:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:bn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:bn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:bn([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:bn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:bn([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:bn([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:bn([ve.common,ve.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:bn([ve.lights,ve.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};gi.physical={uniforms:bn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var $o={r:0,b:0,g:0};function ev(n,e,t,i,s,r,a){let o=new pe(0),l=r===!0?0:1,h,c,f=null,d=0,u=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?y(o,l):x&&x.isColor&&(y(x,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ol)?(c===void 0&&(c=new fe(new ct(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Nr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=mt.getTransfer(x.colorSpace)!==vt,(f!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new fe(new an(2,2),new Ut({name:"BackgroundMaterial",uniforms:Nr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=mt.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function y(m,p){m.getRGB($o,mp(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(o,l)},render:g}}function tv(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),h=l,c=!1;function f(U,k,q,J,K){let Y=!1;if(a){let re=y(J,q,k);h!==re&&(h=re,u(h.object)),Y=p(U,J,q,K),Y&&v(U,J,q,K)}else{let re=k.wireframe===!0;(h.geometry!==J.id||h.program!==q.id||h.wireframe!==re)&&(h.geometry=J.id,h.program=q.id,h.wireframe=re,Y=!0)}K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(Y||c)&&(c=!1,O(U,k,q,J),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,k,q){let J=q.wireframe===!0,K=o[U.id];K===void 0&&(K={},o[U.id]=K);let Y=K[k.id];Y===void 0&&(Y={},K[k.id]=Y);let re=Y[J];return re===void 0&&(re=m(d()),Y[J]=re),re}function m(U){let k=[],q=[],J=[];for(let K=0;K<s;K++)k[K]=0,q[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:J,object:U,attributes:{},index:null}}function p(U,k,q,J){let K=h.attributes,Y=k.attributes,re=0,le=q.getAttributes();for(let Me in le)if(le[Me].location>=0){let te=K[Me],_e=Y[Me];if(_e===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),te===void 0||te.attribute!==_e||_e&&te.data!==_e.data)return!0;re++}return h.attributesNum!==re||h.index!==J}function v(U,k,q,J){let K={},Y=k.attributes,re=0,le=q.getAttributes();for(let Me in le)if(le[Me].location>=0){let te=Y[Me];te===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));let _e={};_e.attribute=te,te&&te.data&&(_e.data=te.data),K[Me]=_e,re++}h.attributes=K,h.attributesNum=re,h.index=J}function x(){let U=h.newAttributes;for(let k=0,q=U.length;k<q;k++)U[k]=0}function b(U){L(U,0)}function L(U,k){let q=h.newAttributes,J=h.enabledAttributes,K=h.attributeDivisors;q[U]=1,J[U]===0&&(n.enableVertexAttribArray(U),J[U]=1),K[U]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,k),K[U]=k)}function S(){let U=h.newAttributes,k=h.enabledAttributes;for(let q=0,J=k.length;q<J;q++)k[q]!==U[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function I(U,k,q,J,K,Y,re){re===!0?n.vertexAttribIPointer(U,k,q,K,Y):n.vertexAttribPointer(U,k,q,J,K,Y)}function O(U,k,q,J){if(i.isWebGL2===!1&&(U.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let K=J.attributes,Y=q.getAttributes(),re=k.defaultAttributeValues;for(let le in Y){let Me=Y[le];if(Me.location>=0){let $=K[le];if($===void 0&&(le==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),le==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let te=$.normalized,_e=$.itemSize,De=t.get($);if(De===void 0)continue;let Le=De.buffer,ke=De.type,qe=De.bytesPerElement,Be=i.isWebGL2===!0&&(ke===n.INT||ke===n.UNSIGNED_INT||$.gpuType===ip);if($.isInterleavedBufferAttribute){let w=$.data,C=w.stride,j=$.offset;if(w.isInstancedInterleavedBuffer){for(let X=0;X<Me.locationSize;X++)L(Me.location+X,w.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let X=0;X<Me.locationSize;X++)b(Me.location+X);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let X=0;X<Me.locationSize;X++)I(Me.location+X,_e/Me.locationSize,ke,te,C*qe,(j+_e/Me.locationSize*X)*qe,Be)}else{if($.isInstancedBufferAttribute){for(let w=0;w<Me.locationSize;w++)L(Me.location+w,$.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let w=0;w<Me.locationSize;w++)b(Me.location+w);n.bindBuffer(n.ARRAY_BUFFER,Le);for(let w=0;w<Me.locationSize;w++)I(Me.location+w,_e/Me.locationSize,ke,te,_e*qe,_e/Me.locationSize*w*qe,Be)}}else if(re!==void 0){let te=re[le];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(Me.location,te);break;case 3:n.vertexAttrib3fv(Me.location,te);break;case 4:n.vertexAttrib4fv(Me.location,te);break;default:n.vertexAttrib1fv(Me.location,te)}}}}S()}function M(){F();for(let U in o){let k=o[U];for(let q in k){let J=k[q];for(let K in J)g(J[K].object),delete J[K];delete k[q]}delete o[U]}}function A(U){if(o[U.id]===void 0)return;let k=o[U.id];for(let q in k){let J=k[q];for(let K in J)g(J[K].object),delete J[K];delete k[q]}delete o[U.id]}function B(U){for(let k in o){let q=o[k];if(q[U.id]===void 0)continue;let J=q[U.id];for(let K in J)g(J[K].object),delete J[K];delete q[U.id]}}function F(){se(),c=!0,h!==l&&(h=l,u(h.object))}function se(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:F,resetDefaultState:se,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:b,disableUnusedAttributes:S}}function nv(n,e,t,i){let s=i.isWebGL2,r;function a(c){r=c}function o(c,f){n.drawArrays(r,c,f),t.update(f,r,1)}function l(c,f,d){if(d===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,c,f,d),t.update(f,r,d)}function h(c,f,d){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<d;g++)this.render(c[g],f[g]);else{u.multiDrawArraysWEBGL(r,c,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=f[y];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function iv(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=a||e.has("OES_texture_float"),L=x&&b,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:S}}function sv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ai,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let v=r?0:i,x=v*4,b=p.clippingState||null;l.value=b,b=c(g,d,x,u);for(let L=0;L!==x;++L)b[L]=t[L];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,u,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=u+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=u;x!==y;++x,b+=4)a.copy(f[x]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function rv(n){let e=new WeakMap;function t(a,o){return o===Mh?a.mapping=Lr:o===wh&&(a.mapping=Ir),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Mh||o===wh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ih(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ur=class extends _l{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sr=4,gf=[.125,.215,.35,.446,.526,.582],Cs=20,lh=new Ur,yf=new pe,ch=null,hh=0,uh=0,As=(1+Math.sqrt(5))/2,vr=1/As,xf=[new E(1,1,1),new E(-1,1,1),new E(1,1,-1),new E(-1,1,-1),new E(0,As,vr),new E(0,As,-vr),new E(vr,0,As),new E(-vr,0,As),new E(As,vr,0),new E(-As,vr,0)],Or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,hh,uh),e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:ci,format:li,colorSpace:ki,depthBuffer:!1},s=vf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(r)),this._blurMaterial=ov(r,e,t)}return s}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,i,s){let o=new rn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(yf),c.toneMapping=rs,c.autoClear=!1;let u=new Oe({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new fe(new ct,u),y=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,y=!0):(u.color.copy(yf),y=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let x=this._cubeSize;Xo(s,v*x,p>2?x:0,x,x),c.setRenderTarget(s),y&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Lr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Xo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,lh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xf[(s-1)%xf.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new fe(this._lodPlanes[s],h),d=h.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Cs-1),y=r/g,m=isFinite(r)?1+Math.floor(c*y):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);let p=[],v=0;for(let I=0;I<Cs;++I){let O=I/y,M=Math.exp(-O*O/2);p.push(M),I===0?v+=M:I<m&&(v+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let b=this._sizeLods[s],L=3*b*(s>x-Sr?s-x+Sr:0),S=4*(this._cubeSize-b);Xo(t,L,S,3*b,2*b),l.setRenderTarget(t),l.render(f,lh)}};function av(n){let e=[],t=[],i=[],s=n,r=n-Sr+1+gf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Sr?l=gf[a-n+Sr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,f=1+h,d=[c,c,f,c,f,f,c,c,f,f,c,f],u=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*u),x=new Float32Array(m*g*u),b=new Float32Array(p*g*u);for(let S=0;S<u;S++){let I=S%3*2/3-1,O=S>2?0:-1,M=[I,O,0,I+2/3,O,0,I+2/3,O+1,0,I,O,0,I+2/3,O+1,0,I,O+1,0];v.set(M,y*g*S),x.set(d,m*g*S);let A=[S,S,S,S,S,S];b.set(A,p*g*S)}let L=new pt;L.setAttribute("position",new tn(v,y)),L.setAttribute("uv",new tn(x,m)),L.setAttribute("faceIndex",new tn(b,p)),e.push(L),s>Sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vf(n,e,t){let i=new wn(n,e,t);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ov(n,e,t){let i=new Float32Array(Cs),s=new E(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function _f(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ef(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function lv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Mh||l===wh,c=l===Lr||l===Ir;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new Or(n)),f=h?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||c&&f&&s(f)){t===null&&(t=new Or(n));let d=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function cv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let y=u[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function h(f){let d=[],u=f.index,g=f.attributes.position,y=0;if(u!==null){let v=u.array;y=u.version;for(let x=0,b=v.length;x<b;x+=3){let L=v[x+0],S=v[x+1],I=v[x+2];d.push(L,S,S,I,I,L)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,b=v.length/3-1;x<b;x+=3){let L=x+0,S=x+1,I=x+2;d.push(L,S,S,I,I,L)}}else return;let m=new(fp(d)?vl:xl)(d,1);m.version=y;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function c(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function uv(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}let o,l;function h(u){o=u.type,l=u.bytesPerElement}function c(u,g){n.drawElements(r,g,o,u*l),t.update(g,r,1)}function f(u,g,y){if(y===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,u*l,y),t.update(g,r,y)}function d(u,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(u[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,u,0,y);let p=0;for(let v=0;v<y;v++)p+=g[v];t.update(p,r,1)}}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=f,this.renderMultiDraw=d}function dv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,e){return n[0]-e[0]}function pv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function mv(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new St,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,f){let d=h.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=u!==void 0?u.length:0,y=r.get(c);if(y===void 0||y.count!==g){let U=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let v=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,L=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],I=c.morphAttributes.color||[],O=0;v===!0&&(O=1),x===!0&&(O=2),b===!0&&(O=3);let M=c.attributes.position.count*O,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let B=new Float32Array(M*A*4*g),F=new gl(B,M,A,g);F.type=is,F.needsUpdate=!0;let se=O*4;for(let k=0;k<g;k++){let q=L[k],J=S[k],K=I[k],Y=M*A*4*k;for(let re=0;re<q.count;re++){let le=re*se;v===!0&&(a.fromBufferAttribute(q,re),B[Y+le+0]=a.x,B[Y+le+1]=a.y,B[Y+le+2]=a.z,B[Y+le+3]=0),x===!0&&(a.fromBufferAttribute(J,re),B[Y+le+4]=a.x,B[Y+le+5]=a.y,B[Y+le+6]=a.z,B[Y+le+7]=0),b===!0&&(a.fromBufferAttribute(K,re),B[Y+le+8]=a.x,B[Y+le+9]=a.y,B[Y+le+10]=a.z,B[Y+le+11]=K.itemSize===4?a.w:1)}}y={count:g,texture:F,size:new ne(M,A)},r.set(c,y),c.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=c.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",p),f.getUniforms().setValue(n,"morphTargetInfluences",d),f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let u=d===void 0?0:d.length,g=i[c.id];if(g===void 0||g.length!==u){g=[];for(let x=0;x<u;x++)g[x]=[x,0];i[c.id]=g}for(let x=0;x<u;x++){let b=g[x];b[0]=x,b[1]=d[x]}g.sort(pv);for(let x=0;x<8;x++)x<u&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(fv);let y=c.morphAttributes.position,m=c.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let b=o[x],L=b[0],S=b[1];L!==Number.MAX_SAFE_INTEGER&&S?(y&&c.getAttribute("morphTarget"+x)!==y[L]&&c.setAttribute("morphTarget"+x,y[L]),m&&c.getAttribute("morphNormal"+x)!==m[L]&&c.setAttribute("morphNormal"+x,m[L]),s[x]=S,p+=S):(y&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),m&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),s[x]=0)}let v=c.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",v),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function gv(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,f=e.get(l,c);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var bl=class extends Zn{constructor(e,t,i,s,r,a,o,l,h,c){if(c=c!==void 0?c:Ls,c!==Ls&&c!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Ls&&(i=ns),i===void 0&&c===Dr&&(i=Ps),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yp=new Zn,xp=new bl(1,1);xp.compareFunction=dp;var vp=new gl,_p=new Ph,Ep=new El,bf=[],Mf=[],wf=new Float32Array(16),Sf=new Float32Array(9),Tf=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),$t(t,i)}}function bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),$t(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,i))return;wf.set(i),n.uniformMatrix4fv(this.addr,!1,wf),$t(t,i)}}function wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?xp:yp;t.setTexture2D(e||r,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_p,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ep,s)}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vp,s)}function Ov(n){switch(n){case 5126:return yv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return Ev;case 35675:return bv;case 35676:return Mv;case 5124:case 35670:return wv;case 35667:case 35671:return Sv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Bv(n,e){n.uniform1fv(this.addr,e)}function Fv(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function zv(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function kv(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function Hv(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gv(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wv(n,e){n.uniform1iv(this.addr,e)}function $v(n,e){n.uniform2iv(this.addr,e)}function Xv(n,e){n.uniform3iv(this.addr,e)}function qv(n,e){n.uniform4iv(this.addr,e)}function Yv(n,e){n.uniform1uiv(this.addr,e)}function jv(n,e){n.uniform2uiv(this.addr,e)}function Zv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function Kv(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yp,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function e_(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ep,r[a])}function t_(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vp,r[a])}function n_(n){switch(n){case 5126:return Bv;case 35664:return Fv;case 35665:return zv;case 35666:return kv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return $v;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return jv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}var Dh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ov(t.type)}},Nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;function Af(n,e){n.seq.push(e),n.map[e.id]=e}function i_(n,e,t){let i=n.name,s=i.length;for(dh.lastIndex=0;;){let r=dh.exec(i),a=dh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Af(t,h===void 0?new Dh(o,n,e):new Nh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Uh(o),Af(t,f)),t=f}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);i_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var s_=37297,r_=0;function a_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function o_(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===hl&&t===cl?i="LinearDisplayP3ToLinearSRGB":e===cl&&t===hl&&(i="LinearSRGBToLinearDisplayP3"),n){case ki:case Bl:return[i,"LinearTransferOETF"];case At:case gu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+a_(n.getShaderSource(e),a)}else return s}function l_(n,e){let t=o_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function c_(n,e){let t;switch(e){case uu:t="Linear";break;case du:t="Reinhard";break;case fu:t="OptimizedCineon";break;case Za:t="ACESFilmic";break;case pu:t="AgX";break;case _g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function h_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Tr).join(`
`)}function u_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Tr).join(`
`)}function d_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Tr(n){return n!==""}function Pf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace(p_,g_)}var m_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function g_(n,e){let t=Ke[e];if(t===void 0){let i=m_.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(y_,x_)}function x_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function v_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ym?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function __(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ir&&(e="ENVMAP_MODE_REFRACTION"),e}function b_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tp:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case vg:e="ENVMAP_BLENDING_ADD";break}return e}function M_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=v_(t),h=__(t),c=E_(t),f=b_(t),d=M_(t),u=t.isWebGL2?"":h_(t),g=u_(t),y=d_(r),m=s.createProgram(),p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Tr).join(`
`),p.length>0&&(p+=`
`),v=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Tr).join(`
`),v.length>0&&(v+=`
`)):(p=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),v=[u,Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Ke.tonemapping_pars_fragment:"",t.toneMapping!==rs?c_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,l_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),a=Oh(a),a=Pf(a,t),a=Lf(a,t),o=Oh(o),o=Pf(o,t),o=Lf(o,t),a=If(a),o=If(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=x+p+a,L=x+v+o,S=Rf(s,s.VERTEX_SHADER,b),I=Rf(s,s.FRAGMENT_SHADER,L);s.attachShader(m,S),s.attachShader(m,I),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function O(F){if(n.debug.checkShaderErrors){let se=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(S).trim(),k=s.getShaderInfoLog(I).trim(),q=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,I);else{let K=Cf(s,S,"vertex"),Y=Cf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+se+`
`+K+`
`+Y)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(U===""||k==="")&&(J=!1);J&&(F.diagnostics={runnable:q,programLog:se,vertexShader:{log:U,prefix:p},fragmentShader:{log:k,prefix:v}})}s.deleteShader(S),s.deleteShader(I),M=new Pr(s,m),A=f_(s,m)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,s_)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=I,this}var S_=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fh(e),t.set(e,i)),i}},Fh=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function T_(n,e,t,i,s,r,a){let o=new Da,l=new Bh,h=[],c=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function m(M,A,B,F,se){let U=F.fog,k=se.geometry,q=M.isMeshStandardMaterial?F.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),K=J&&J.mapping===Ol?J.image.height:null,Y=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=re!==void 0?re.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let $,te,_e,De;if(Y){let vn=gi[Y];$=vn.vertexShader,te=vn.fragmentShader}else $=M.vertexShader,te=M.fragmentShader,l.update(M),_e=l.getVertexShaderID(M),De=l.getFragmentShaderID(M);let Le=n.getRenderTarget(),ke=se.isInstancedMesh===!0,qe=se.isBatchedMesh===!0,Be=!!M.map,w=!!M.matcap,C=!!J,j=!!M.aoMap,X=!!M.lightMap,Z=!!M.bumpMap,Q=!!M.normalMap,Ee=!!M.displacementMap,we=!!M.emissiveMap,T=!!M.metalnessMap,_=!!M.roughnessMap,H=M.anisotropy>0,ce=M.clearcoat>0,oe=M.iridescence>0,ue=M.sheen>0,Ne=M.transmission>0,be=H&&!!M.anisotropyMap,Ae=ce&&!!M.clearcoatMap,Ge=ce&&!!M.clearcoatNormalMap,Ze=ce&&!!M.clearcoatRoughnessMap,ae=oe&&!!M.iridescenceMap,at=oe&&!!M.iridescenceThicknessMap,D=ue&&!!M.sheenColorMap,ie=ue&&!!M.sheenRoughnessMap,xe=!!M.specularMap,de=!!M.specularColorMap,Ue=!!M.specularIntensityMap,nt=Ne&&!!M.transmissionMap,ot=Ne&&!!M.thicknessMap,Qe=!!M.gradientMap,ye=!!M.alphaMap,N=M.alphaTest>0,me=!!M.alphaHash,ge=!!M.extensions,He=!!k.attributes.uv1,Fe=!!k.attributes.uv2,dt=!!k.attributes.uv3,ft=rs;return M.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ft=n.toneMapping),{isWebGL2:c,shaderID:Y,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:te,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:De,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:qe,instancing:ke,instancingColor:ke&&se.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ki,map:Be,matcap:w,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:K,aoMap:j,lightMap:X,bumpMap:Z,normalMap:Q,displacementMap:d&&Ee,emissiveMap:we,normalMapObjectSpace:Q&&M.normalMapType===Ig,normalMapTangentSpace:Q&&M.normalMapType===up,metalnessMap:T,roughnessMap:_,anisotropy:H,anisotropyMap:be,clearcoat:ce,clearcoatMap:Ae,clearcoatNormalMap:Ge,clearcoatRoughnessMap:Ze,iridescence:oe,iridescenceMap:ae,iridescenceThicknessMap:at,sheen:ue,sheenColorMap:D,sheenRoughnessMap:ie,specularMap:xe,specularColorMap:de,specularIntensityMap:Ue,transmission:Ne,transmissionMap:nt,thicknessMap:ot,gradientMap:Qe,opaque:M.transparent===!1&&M.blending===Ar,alphaMap:ye,alphaTest:N,alphaHash:me,combine:M.combine,mapUv:Be&&y(M.map.channel),aoMapUv:j&&y(M.aoMap.channel),lightMapUv:X&&y(M.lightMap.channel),bumpMapUv:Z&&y(M.bumpMap.channel),normalMapUv:Q&&y(M.normalMap.channel),displacementMapUv:Ee&&y(M.displacementMap.channel),emissiveMapUv:we&&y(M.emissiveMap.channel),metalnessMapUv:T&&y(M.metalnessMap.channel),roughnessMapUv:_&&y(M.roughnessMap.channel),anisotropyMapUv:be&&y(M.anisotropyMap.channel),clearcoatMapUv:Ae&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:D&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&y(M.sheenRoughnessMap.channel),specularMapUv:xe&&y(M.specularMap.channel),specularColorMapUv:de&&y(M.specularColorMap.channel),specularIntensityMapUv:Ue&&y(M.specularIntensityMap.channel),transmissionMapUv:nt&&y(M.transmissionMap.channel),thicknessMapUv:ot&&y(M.thicknessMap.channel),alphaMapUv:ye&&y(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Q||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Fe,vertexUv3s:dt,pointsUvs:se.isPoints===!0&&!!k.attributes.uv&&(Be||ye),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:se.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Me,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ge&&M.extensions.derivatives===!0,extensionFragDepth:ge&&M.extensions.fragDepth===!0,extensionDrawBuffers:ge&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)A.push(B),A.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(v(A,M),x(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function v(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function x(M,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function b(M){let A=g[M.type],B;if(A){let F=gi[A];B=cs.clone(F.uniforms)}else B=M.uniforms;return B}function L(M,A){let B;for(let F=0,se=h.length;F<se;F++){let U=h[F];if(U.cacheKey===A){B=U,++B.usedTimes;break}}return B===void 0&&(B=new w_(n,A,M,r),h.push(B)),B}function S(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:L,releaseProgram:S,releaseShaderCache:I,programs:h,dispose:O}}function A_(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function R_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,d,u,g,y,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=y,p.group=m),e++,p}function o(f,d,u,g,y,m){let p=a(f,d,u,g,y,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(f,d,u,g,y,m){let p=a(f,d,u,g,y,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function h(f,d){t.length>1&&t.sort(f||R_),i.length>1&&i.sort(d||Nf),s.length>1&&s.sort(d||Nf)}function c(){for(let f=e,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function C_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Uf,n.set(i,[a])):s>=r.length?(a=new Uf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new pe};break;case"SpotLight":t={position:new E,direction:new E,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function L_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var I_=0;function D_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N_(n,e){let t=new P_,i=L_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new E);let r=new E,a=new rt,o=new rt;function l(c,f){let d=0,u=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let y=0,m=0,p=0,v=0,x=0,b=0,L=0,S=0,I=0,O=0,M=0;c.sort(D_);let A=f===!0?Math.PI:1;for(let F=0,se=c.length;F<se;F++){let U=c[F],k=U.color,q=U.intensity,J=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=k.r*q*A,u+=k.g*q*A,g+=k.b*q*A;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(U.sh.coefficients[Y],q);M++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*A),U.castShadow){let re=U.shadow,le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,s.directionalShadow[y]=le,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=U.shadow.matrix,b++}s.directional[y]=Y,y++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(k).multiplyScalar(q*A),Y.distance=J,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,s.spot[p]=Y;let re=U.shadow;if(U.map&&(s.spotLightMap[I]=U.map,I++,re.updateMatrices(U),U.castShadow&&O++),s.spotLightMatrix[p]=re.matrix,U.castShadow){let le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,s.spotShadow[p]=le,s.spotShadowMap[p]=K,S++}p++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(k).multiplyScalar(q),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=Y,v++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity*A),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let re=U.shadow,le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,s.pointShadow[m]=le,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=U.shadow.matrix,L++}s.point[m]=Y,m++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(q*A),Y.groundColor.copy(U.groundColor).multiplyScalar(q*A),s.hemi[x]=Y,x++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_FLOAT_1,s.rectAreaLTC2=ve.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ve.LTC_HALF_1,s.rectAreaLTC2=ve.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=u,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==y||B.pointLength!==m||B.spotLength!==p||B.rectAreaLength!==v||B.hemiLength!==x||B.numDirectionalShadows!==b||B.numPointShadows!==L||B.numSpotShadows!==S||B.numSpotMaps!==I||B.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=S+I-O,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=M,B.directionalLength=y,B.pointLength=m,B.spotLength=p,B.rectAreaLength=v,B.hemiLength=x,B.numDirectionalShadows=b,B.numPointShadows=L,B.numSpotShadows=S,B.numSpotMaps=I,B.numLightProbes=M,s.version=I_++)}function h(c,f){let d=0,u=0,g=0,y=0,m=0,p=f.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){let b=c[v];if(b.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),d++}else if(b.isSpotLight){let L=s.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let L=s.rectArea[y];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let L=s.point[u];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let L=s.hemi[m];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(p),m++}}}return{setup:l,setupView:h,state:s}}function Of(n,e){let t=new N_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(f){i.push(f)}function o(f){s.push(f)}function l(f){t.setup(i,f)}function h(f){t.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function U_(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Of(n,e),t.set(r,[l])):a>=o.length?(l=new Of(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var zh=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kh=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`;function F_(n,e,t){let i=new Na,s=new ne,r=new ne,a=new St,o=new zh({depthPacking:Lg}),l=new kh,h={},c=t.maxTextureSize,f={[os]:Gt,[Gt]:os,[zt]:zt},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let p=this.type;this.render=function(S,I,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),A=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),F=n.state;F.setBlending(xi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let se=p!==Bi&&this.type===Bi,U=p===Bi&&this.type!==Bi;for(let k=0,q=S.length;k<q;k++){let J=S[k],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let Y=K.getFrameExtents();if(s.multiply(Y),r.copy(K.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Y.x),s.x=r.x*Y.x,K.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Y.y),s.y=r.y*Y.y,K.mapSize.y=r.y)),K.map===null||se===!0||U===!0){let le=this.type!==Bi?{minFilter:Mn,magFilter:Mn}:{};K.map!==null&&K.map.dispose(),K.map=new wn(s.x,s.y,le),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let re=K.getViewportCount();for(let le=0;le<re;le++){let Me=K.getViewport(le);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),F.viewport(a),K.updateMatrices(J,le),i=K.getFrustum(),b(I,O,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===Bi&&v(K,O),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,A,B)};function v(S,I){let O=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new wn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(I,null,O,d,y,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(I,null,O,u,y,null)}function x(S,I,O,M){let A=null,B=O.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)A=B;else if(A=O.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let F=A.uuid,se=I.uuid,U=h[F];U===void 0&&(U={},h[F]=U);let k=U[se];k===void 0&&(k=A.clone(),U[se]=k,I.addEventListener("dispose",L)),A=k}if(A.visible=I.visible,A.wireframe=I.wireframe,M===Bi?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:f[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=n.properties.get(A);F.light=O}return A}function b(S,I,O,M,A){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Bi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld);let se=e.update(S),U=S.material;if(Array.isArray(U)){let k=se.groups;for(let q=0,J=k.length;q<J;q++){let K=k[q],Y=U[K.materialIndex];if(Y&&Y.visible){let re=x(S,Y,M,A);S.onBeforeShadow(n,S,I,O,se,re,K),n.renderBufferDirect(O,null,se,re,S,K),S.onAfterShadow(n,S,I,O,se,re,K)}}}else if(U.visible){let k=x(S,U,M,A);S.onBeforeShadow(n,S,I,O,se,k,null),n.renderBufferDirect(O,null,se,k,S,null),S.onAfterShadow(n,S,I,O,se,k,null)}}let F=S.children;for(let se=0,U=F.length;se<U;se++)b(F[se],I,O,M,A)}function L(S){S.target.removeEventListener("dispose",L);for(let O in h){let M=h[O],A=S.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function z_(n,e,t){let i=t.isWebGL2;function s(){let N=!1,me=new St,ge=null,He=new St(0,0,0,0);return{setMask:function(Fe){ge!==Fe&&!N&&(n.colorMask(Fe,Fe,Fe,Fe),ge=Fe)},setLocked:function(Fe){N=Fe},setClear:function(Fe,dt,ft,Kt,vn){vn===!0&&(Fe*=Kt,dt*=Kt,ft*=Kt),me.set(Fe,dt,ft,Kt),He.equals(me)===!1&&(n.clearColor(Fe,dt,ft,Kt),He.copy(me))},reset:function(){N=!1,ge=null,He.set(-1,0,0,0)}}}function r(){let N=!1,me=null,ge=null,He=null;return{setTest:function(Fe){Fe?qe(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Fe){me!==Fe&&!N&&(n.depthMask(Fe),me=Fe)},setFunc:function(Fe){if(ge!==Fe){switch(Fe){case ug:n.depthFunc(n.NEVER);break;case dg:n.depthFunc(n.ALWAYS);break;case fg:n.depthFunc(n.LESS);break;case rl:n.depthFunc(n.LEQUAL);break;case pg:n.depthFunc(n.EQUAL);break;case mg:n.depthFunc(n.GEQUAL);break;case gg:n.depthFunc(n.GREATER);break;case yg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Fe}},setLocked:function(Fe){N=Fe},setClear:function(Fe){He!==Fe&&(n.clearDepth(Fe),He=Fe)},reset:function(){N=!1,me=null,ge=null,He=null}}}function a(){let N=!1,me=null,ge=null,He=null,Fe=null,dt=null,ft=null,Kt=null,vn=null;return{setTest:function(Et){N||(Et?qe(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Et){me!==Et&&!N&&(n.stencilMask(Et),me=Et)},setFunc:function(Et,_n,mi){(ge!==Et||He!==_n||Fe!==mi)&&(n.stencilFunc(Et,_n,mi),ge=Et,He=_n,Fe=mi)},setOp:function(Et,_n,mi){(dt!==Et||ft!==_n||Kt!==mi)&&(n.stencilOp(Et,_n,mi),dt=Et,ft=_n,Kt=mi)},setLocked:function(Et){N=Et},setClear:function(Et){vn!==Et&&(n.clearStencil(Et),vn=Et)},reset:function(){N=!1,me=null,ge=null,He=null,Fe=null,dt=null,ft=null,Kt=null,vn=null}}}let o=new s,l=new r,h=new a,c=new WeakMap,f=new WeakMap,d={},u={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,b=null,L=null,S=null,I=null,O=null,M=new pe(0,0,0),A=0,B=!1,F=null,se=null,U=null,k=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Y=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(re)[1]),K=Y>=1):re.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),K=Y>=2);let le=null,Me={},$=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),_e=new St().fromArray($),De=new St().fromArray(te);function Le(N,me,ge,He){let Fe=new Uint8Array(4),dt=n.createTexture();n.bindTexture(N,dt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<ge;ft++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(me+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return dt}let ke={};ke[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ke[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),qe(n.DEPTH_TEST),l.setFunc(rl),we(!1),T(gd),qe(n.CULL_FACE),Q(xi);function qe(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function Be(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function w(N,me){return u[N]!==me?(n.bindFramebuffer(N,me),u[N]=me,i&&(N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function C(N,me){let ge=y,He=!1;if(N)if(ge=g.get(me),ge===void 0&&(ge=[],g.set(me,ge)),N.isWebGLMultipleRenderTargets){let Fe=N.texture;if(ge.length!==Fe.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,ft=Fe.length;dt<ft;dt++)ge[dt]=n.COLOR_ATTACHMENT0+dt;ge.length=Fe.length,He=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,He=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function j(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let X={[Rs]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};if(i)X[vd]=n.MIN,X[_d]=n.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(X[vd]=N.MIN_EXT,X[_d]=N.MAX_EXT)}let Z={[Km]:n.ZERO,[Qm]:n.ONE,[eg]:n.SRC_COLOR,[Eh]:n.SRC_ALPHA,[ag]:n.SRC_ALPHA_SATURATE,[sg]:n.DST_COLOR,[ng]:n.DST_ALPHA,[tg]:n.ONE_MINUS_SRC_COLOR,[bh]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ig]:n.ONE_MINUS_DST_ALPHA,[og]:n.CONSTANT_COLOR,[lg]:n.ONE_MINUS_CONSTANT_COLOR,[cg]:n.CONSTANT_ALPHA,[hg]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(N,me,ge,He,Fe,dt,ft,Kt,vn,Et){if(N===xi){p===!0&&(Be(n.BLEND),p=!1);return}if(p===!1&&(qe(n.BLEND),p=!0),N!==jm){if(N!==v||Et!==B){if((x!==Rs||S!==Rs)&&(n.blendEquation(n.FUNC_ADD),x=Rs,S=Rs),Et)switch(N){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kt:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,L=null,I=null,O=null,M.set(0,0,0),A=0,v=N,B=Et}return}Fe=Fe||me,dt=dt||ge,ft=ft||He,(me!==x||Fe!==S)&&(n.blendEquationSeparate(X[me],X[Fe]),x=me,S=Fe),(ge!==b||He!==L||dt!==I||ft!==O)&&(n.blendFuncSeparate(Z[ge],Z[He],Z[dt],Z[ft]),b=ge,L=He,I=dt,O=ft),(Kt.equals(M)===!1||vn!==A)&&(n.blendColor(Kt.r,Kt.g,Kt.b,vn),M.copy(Kt),A=vn),v=N,B=!1}function Ee(N,me){N.side===zt?Be(n.CULL_FACE):qe(n.CULL_FACE);let ge=N.side===Gt;me&&(ge=!ge),we(ge),N.blending===Ar&&N.transparent===!1?Q(xi):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let He=N.stencilWrite;h.setTest(He),He&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?qe(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(N){F!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),F=N)}function T(N){N!==Xm?(qe(n.CULL_FACE),N!==se&&(N===gd?n.cullFace(n.BACK):N===qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),se=N}function _(N){N!==U&&(K&&n.lineWidth(N),U=N)}function H(N,me,ge){N?(qe(n.POLYGON_OFFSET_FILL),(k!==me||q!==ge)&&(n.polygonOffset(me,ge),k=me,q=ge)):Be(n.POLYGON_OFFSET_FILL)}function ce(N){N?qe(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function oe(N){N===void 0&&(N=n.TEXTURE0+J-1),le!==N&&(n.activeTexture(N),le=N)}function ue(N,me,ge){ge===void 0&&(le===null?ge=n.TEXTURE0+J-1:ge=le);let He=Me[ge];He===void 0&&(He={type:void 0,texture:void 0},Me[ge]=He),(He.type!==N||He.texture!==me)&&(le!==ge&&(n.activeTexture(ge),le=ge),n.bindTexture(N,me||ke[N]),He.type=N,He.texture=me)}function Ne(){let N=Me[le];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ge(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(N){_e.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),_e.copy(N))}function nt(N){De.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),De.copy(N))}function ot(N,me){let ge=f.get(me);ge===void 0&&(ge=new WeakMap,f.set(me,ge));let He=ge.get(N);He===void 0&&(He=n.getUniformBlockIndex(me,N.name),ge.set(N,He))}function Qe(N,me){let He=f.get(me).get(N);c.get(me)!==He&&(n.uniformBlockBinding(me,He,N.__bindingPointIndex),c.set(me,He))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},le=null,Me={},u={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,b=null,L=null,S=null,I=null,O=null,M=new pe(0,0,0),A=0,B=!1,F=null,se=null,U=null,k=null,q=null,_e.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:qe,disable:Be,bindFramebuffer:w,drawBuffers:C,useProgram:j,setBlending:Q,setMaterial:Ee,setFlipSided:we,setCullFace:T,setLineWidth:_,setPolygonOffset:H,setScissorTest:ce,activeTexture:oe,bindTexture:ue,unbindTexture:Ne,compressedTexImage2D:be,compressedTexImage3D:Ae,texImage2D:xe,texImage3D:de,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:D,texStorage3D:ie,texSubImage2D:Ge,texSubImage3D:Ze,compressedTexSubImage2D:ae,compressedTexSubImage3D:at,scissor:Ue,viewport:nt,reset:ye}}function k_(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return u?new OffscreenCanvas(T,_):fl("canvas")}function y(T,_,H,ce){let oe=1;if((T.width>ce||T.height>ce)&&(oe=ce/Math.max(T.width,T.height)),oe<1||_===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ue=_?dl:Math.floor,Ne=ue(oe*T.width),be=ue(oe*T.height);f===void 0&&(f=g(Ne,be));let Ae=H?g(Ne,be):f;return Ae.width=Ne,Ae.height=be,Ae.getContext("2d").drawImage(T,0,0,Ne,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ne+"x"+be+")."),Ae}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Rh(T.width)&&Rh(T.height)}function p(T){return o?!1:T.wrapS!==oi||T.wrapT!==oi||T.minFilter!==Mn&&T.minFilter!==Yn}function v(T,_){return T.generateMipmaps&&_&&T.minFilter!==Mn&&T.minFilter!==Yn}function x(T){n.generateMipmap(T)}function b(T,_,H,ce,oe=!1){if(o===!1)return _;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue=_;if(_===n.RED&&(H===n.FLOAT&&(ue=n.R32F),H===n.HALF_FLOAT&&(ue=n.R16F),H===n.UNSIGNED_BYTE&&(ue=n.R8)),_===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ue=n.R8UI),H===n.UNSIGNED_SHORT&&(ue=n.R16UI),H===n.UNSIGNED_INT&&(ue=n.R32UI),H===n.BYTE&&(ue=n.R8I),H===n.SHORT&&(ue=n.R16I),H===n.INT&&(ue=n.R32I)),_===n.RG&&(H===n.FLOAT&&(ue=n.RG32F),H===n.HALF_FLOAT&&(ue=n.RG16F),H===n.UNSIGNED_BYTE&&(ue=n.RG8)),_===n.RGBA){let Ne=oe?ll:mt.getTransfer(ce);H===n.FLOAT&&(ue=n.RGBA32F),H===n.HALF_FLOAT&&(ue=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ue=Ne===vt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function L(T,_,H){return v(T,H)===!0||T.isFramebufferTexture&&T.minFilter!==Mn&&T.minFilter!==Yn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function S(T){return T===Mn||T===Ed||T===Fc?n.NEAREST:n.LINEAR}function I(T){let _=T.target;_.removeEventListener("dispose",I),M(_),_.isVideoTexture&&c.delete(_)}function O(T){let _=T.target;_.removeEventListener("dispose",O),B(_)}function M(T){let _=i.get(T);if(_.__webglInit===void 0)return;let H=T.source,ce=d.get(H);if(ce){let oe=ce[_.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&A(T),Object.keys(ce).length===0&&d.delete(H)}i.remove(T)}function A(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let H=T.source,ce=d.get(H);delete ce[_.__cacheKey],a.memory.textures--}function B(T){let _=T.texture,H=i.get(T),ce=i.get(_);if(ce.__webglTexture!==void 0&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(H.__webglFramebuffer[oe]))for(let ue=0;ue<H.__webglFramebuffer[oe].length;ue++)n.deleteFramebuffer(H.__webglFramebuffer[oe][ue]);else n.deleteFramebuffer(H.__webglFramebuffer[oe]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[oe])}else{if(Array.isArray(H.__webglFramebuffer))for(let oe=0;oe<H.__webglFramebuffer.length;oe++)n.deleteFramebuffer(H.__webglFramebuffer[oe]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let oe=0;oe<H.__webglColorRenderbuffer.length;oe++)H.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[oe]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let oe=0,ue=_.length;oe<ue;oe++){let Ne=i.get(_[oe]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),a.memory.textures--),i.remove(_[oe])}i.remove(_),i.remove(T)}let F=0;function se(){F=0}function U(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function k(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function q(T,_){let H=i.get(T);if(T.isVideoTexture&&Ee(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let ce=T.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(H,T,_);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+_)}function J(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){_e(H,T,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+_)}function K(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){_e(H,T,_);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+_)}function Y(T,_){let H=i.get(T);if(T.version>0&&H.__version!==T.version){De(H,T,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+_)}let re={[Pa]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Sh]:n.MIRRORED_REPEAT},le={[Mn]:n.NEAREST,[Ed]:n.NEAREST_MIPMAP_NEAREST,[Fc]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Eg]:n.LINEAR_MIPMAP_NEAREST,[La]:n.LINEAR_MIPMAP_LINEAR},Me={[Dg]:n.NEVER,[zg]:n.ALWAYS,[Ng]:n.LESS,[dp]:n.LEQUAL,[Ug]:n.EQUAL,[Fg]:n.GEQUAL,[Og]:n.GREATER,[Bg]:n.NOTEQUAL};function $(T,_,H){if(H?(n.texParameteri(T,n.TEXTURE_WRAP_S,re[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,re[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,re[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[_.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(_.wrapS!==oi||_.wrapT!==oi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,S(_.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,S(_.minFilter)),_.minFilter!==Mn&&_.minFilter!==Yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Me[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ce=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Mn||_.minFilter!==Fc&&_.minFilter!==La||_.type===is&&e.has("OES_texture_float_linear")===!1||o===!1&&_.type===ci&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||i.get(_).__currentAnisotropy)&&(n.texParameterf(T,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy)}}function te(T,_){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",I));let ce=_.source,oe=d.get(ce);oe===void 0&&(oe={},d.set(ce,oe));let ue=k(_);if(ue!==T.__cacheKey){oe[ue]===void 0&&(oe[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),oe[ue].usedTimes++;let Ne=oe[T.__cacheKey];Ne!==void 0&&(oe[T.__cacheKey].usedTimes--,Ne.usedTimes===0&&A(_)),T.__cacheKey=ue,T.__webglTexture=oe[ue].texture}return H}function _e(T,_,H){let ce=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=n.TEXTURE_3D);let oe=te(T,_),ue=_.source;t.bindTexture(ce,T.__webglTexture,n.TEXTURE0+H);let Ne=i.get(ue);if(ue.version!==Ne.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let be=mt.getPrimaries(mt.workingColorSpace),Ae=_.colorSpace===jn?null:mt.getPrimaries(_.colorSpace),Ge=_.colorSpace===jn||be===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Ze=p(_)&&m(_.image)===!1,ae=y(_.image,Ze,!1,s.maxTextureSize);ae=we(_,ae);let at=m(ae)||o,D=r.convert(_.format,_.colorSpace),ie=r.convert(_.type),xe=b(_.internalFormat,D,ie,_.colorSpace,_.isVideoTexture);$(ce,_,at);let de,Ue=_.mipmaps,nt=o&&_.isVideoTexture!==!0&&xe!==cp,ot=Ne.__version===void 0||oe===!0,Qe=L(_,ae,at);if(_.isDepthTexture)xe=n.DEPTH_COMPONENT,o?_.type===is?xe=n.DEPTH_COMPONENT32F:_.type===ns?xe=n.DEPTH_COMPONENT24:_.type===Ps?xe=n.DEPTH24_STENCIL8:xe=n.DEPTH_COMPONENT16:_.type===is&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Ls&&xe===n.DEPTH_COMPONENT&&_.type!==mu&&_.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=ns,ie=r.convert(_.type)),_.format===Dr&&xe===n.DEPTH_COMPONENT&&(xe=n.DEPTH_STENCIL,_.type!==Ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Ps,ie=r.convert(_.type))),ot&&(nt?t.texStorage2D(n.TEXTURE_2D,1,xe,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,xe,ae.width,ae.height,0,D,ie,null));else if(_.isDataTexture)if(Ue.length>0&&at){nt&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,xe,Ue[0].width,Ue[0].height);for(let ye=0,N=Ue.length;ye<N;ye++)de=Ue[ye],nt?t.texSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,D,ie,de.data):t.texImage2D(n.TEXTURE_2D,ye,xe,de.width,de.height,0,D,ie,de.data);_.generateMipmaps=!1}else nt?(ot&&t.texStorage2D(n.TEXTURE_2D,Qe,xe,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,D,ie,ae.data)):t.texImage2D(n.TEXTURE_2D,0,xe,ae.width,ae.height,0,D,ie,ae.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){nt&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,xe,Ue[0].width,Ue[0].height,ae.depth);for(let ye=0,N=Ue.length;ye<N;ye++)de=Ue[ye],_.format!==li?D!==null?nt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,de.width,de.height,ae.depth,D,de.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,xe,de.width,de.height,ae.depth,0,de.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,de.width,de.height,ae.depth,D,ie,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,xe,de.width,de.height,ae.depth,0,D,ie,de.data)}else{nt&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,xe,Ue[0].width,Ue[0].height);for(let ye=0,N=Ue.length;ye<N;ye++)de=Ue[ye],_.format!==li?D!==null?nt?t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,D,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,xe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage2D(n.TEXTURE_2D,ye,0,0,de.width,de.height,D,ie,de.data):t.texImage2D(n.TEXTURE_2D,ye,xe,de.width,de.height,0,D,ie,de.data)}else if(_.isDataArrayTexture)nt?(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,xe,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,D,ie,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ae.width,ae.height,ae.depth,0,D,ie,ae.data);else if(_.isData3DTexture)nt?(ot&&t.texStorage3D(n.TEXTURE_3D,Qe,xe,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,D,ie,ae.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ae.width,ae.height,ae.depth,0,D,ie,ae.data);else if(_.isFramebufferTexture){if(ot)if(nt)t.texStorage2D(n.TEXTURE_2D,Qe,xe,ae.width,ae.height);else{let ye=ae.width,N=ae.height;for(let me=0;me<Qe;me++)t.texImage2D(n.TEXTURE_2D,me,xe,ye,N,0,D,ie,null),ye>>=1,N>>=1}}else if(Ue.length>0&&at){nt&&ot&&t.texStorage2D(n.TEXTURE_2D,Qe,xe,Ue[0].width,Ue[0].height);for(let ye=0,N=Ue.length;ye<N;ye++)de=Ue[ye],nt?t.texSubImage2D(n.TEXTURE_2D,ye,0,0,D,ie,de):t.texImage2D(n.TEXTURE_2D,ye,xe,D,ie,de);_.generateMipmaps=!1}else nt?(ot&&t.texStorage2D(n.TEXTURE_2D,Qe,xe,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,D,ie,ae)):t.texImage2D(n.TEXTURE_2D,0,xe,D,ie,ae);v(_,at)&&x(ce),Ne.__version=ue.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function De(T,_,H){if(_.image.length!==6)return;let ce=te(T,_),oe=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let ue=i.get(oe);if(oe.version!==ue.__version||ce===!0){t.activeTexture(n.TEXTURE0+H);let Ne=mt.getPrimaries(mt.workingColorSpace),be=_.colorSpace===jn?null:mt.getPrimaries(_.colorSpace),Ae=_.colorSpace===jn||Ne===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ge=_.isCompressedTexture||_.image[0].isCompressedTexture,Ze=_.image[0]&&_.image[0].isDataTexture,ae=[];for(let ye=0;ye<6;ye++)!Ge&&!Ze?ae[ye]=y(_.image[ye],!1,!0,s.maxCubemapSize):ae[ye]=Ze?_.image[ye].image:_.image[ye],ae[ye]=we(_,ae[ye]);let at=ae[0],D=m(at)||o,ie=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),de=b(_.internalFormat,ie,xe,_.colorSpace),Ue=o&&_.isVideoTexture!==!0,nt=ue.__version===void 0||ce===!0,ot=L(_,at,D);$(n.TEXTURE_CUBE_MAP,_,D);let Qe;if(Ge){Ue&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,de,at.width,at.height);for(let ye=0;ye<6;ye++){Qe=ae[ye].mipmaps;for(let N=0;N<Qe.length;N++){let me=Qe[N];_.format!==li?ie!==null?Ue?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,0,0,me.width,me.height,ie,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,de,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,0,0,me.width,me.height,ie,xe,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N,de,me.width,me.height,0,ie,xe,me.data)}}}else{Qe=_.mipmaps,Ue&&nt&&(Qe.length>0&&ot++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,de,ae[0].width,ae[0].height));for(let ye=0;ye<6;ye++)if(Ze){Ue?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ae[ye].width,ae[ye].height,ie,xe,ae[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,de,ae[ye].width,ae[ye].height,0,ie,xe,ae[ye].data);for(let N=0;N<Qe.length;N++){let ge=Qe[N].image[ye].image;Ue?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,0,0,ge.width,ge.height,ie,xe,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,de,ge.width,ge.height,0,ie,xe,ge.data)}}else{Ue?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,xe,ae[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,de,ie,xe,ae[ye]);for(let N=0;N<Qe.length;N++){let me=Qe[N];Ue?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,0,0,ie,xe,me.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,N+1,de,ie,xe,me.image[ye])}}}v(_,D)&&x(n.TEXTURE_CUBE_MAP),ue.__version=oe.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Le(T,_,H,ce,oe,ue){let Ne=r.convert(H.format,H.colorSpace),be=r.convert(H.type),Ae=b(H.internalFormat,Ne,be,H.colorSpace);if(!i.get(_).__hasExternalTextures){let Ze=Math.max(1,_.width>>ue),ae=Math.max(1,_.height>>ue);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,ue,Ae,Ze,ae,_.depth,0,Ne,be,null):t.texImage2D(oe,ue,Ae,Ze,ae,0,Ne,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Q(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,oe,i.get(H).__webglTexture,0,Z(_)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,oe,i.get(H).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,_,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let ce=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||Q(_)){let oe=_.depthTexture;oe&&oe.isDepthTexture&&(oe.type===is?ce=n.DEPTH_COMPONENT32F:oe.type===ns&&(ce=n.DEPTH_COMPONENT24));let ue=Z(_);Q(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,ce,_.width,_.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,ce,_.width,_.height)}else n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let ce=Z(_);H&&Q(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,n.DEPTH24_STENCIL8,_.width,_.height):Q(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,n.DEPTH24_STENCIL8,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let ce=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let oe=0;oe<ce.length;oe++){let ue=ce[oe],Ne=r.convert(ue.format,ue.colorSpace),be=r.convert(ue.type),Ae=b(ue.internalFormat,Ne,be,ue.colorSpace),Ge=Z(_);H&&Q(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ae,_.width,_.height):Q(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,Ae,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let ce=i.get(_.depthTexture).__webglTexture,oe=Z(_);if(_.depthTexture.format===Ls)Q(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(_.depthTexture.format===Dr)Q(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Be(T){let _=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");qe(_.__webglFramebuffer,T)}else if(H){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]=n.createRenderbuffer(),ke(_.__webglDepthbuffer[ce],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=n.createRenderbuffer(),ke(_.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function w(T,_,H){let ce=i.get(T);_!==void 0&&Le(ce.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Be(T)}function C(T){let _=T.texture,H=i.get(T),ce=i.get(_);T.addEventListener("dispose",O),T.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=_.version,a.memory.textures++);let oe=T.isWebGLCubeRenderTarget===!0,ue=T.isWebGLMultipleRenderTargets===!0,Ne=m(T)||o;if(oe){H.__webglFramebuffer=[];for(let be=0;be<6;be++)if(o&&_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[be]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)H.__webglFramebuffer[be][Ae]=n.createFramebuffer()}else H.__webglFramebuffer[be]=n.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let be=0;be<_.mipmaps.length;be++)H.__webglFramebuffer[be]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ue)if(s.drawBuffers){let be=T.texture;for(let Ae=0,Ge=be.length;Ae<Ge;Ae++){let Ze=i.get(be[Ae]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&Q(T)===!1){let be=ue?_:[_];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ae=0;Ae<be.length;Ae++){let Ge=be[Ae];H.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ae]);let Ze=r.convert(Ge.format,Ge.colorSpace),ae=r.convert(Ge.type),at=b(Ge.internalFormat,Ze,ae,Ge.colorSpace,T.isXRRenderTarget===!0),D=Z(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,D,at,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),$(n.TEXTURE_CUBE_MAP,_,Ne);for(let be=0;be<6;be++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)Le(H.__webglFramebuffer[be][Ae],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ae);else Le(H.__webglFramebuffer[be],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(_,Ne)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){let be=T.texture;for(let Ae=0,Ge=be.length;Ae<Ge;Ae++){let Ze=be[Ae],ae=i.get(Ze);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),$(n.TEXTURE_2D,Ze,Ne),Le(H.__webglFramebuffer,T,Ze,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,0),v(Ze,Ne)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?be=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,ce.__webglTexture),$(be,_,Ne),o&&_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)Le(H.__webglFramebuffer[Ae],T,_,n.COLOR_ATTACHMENT0,be,Ae);else Le(H.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,be,0);v(_,Ne)&&x(be),t.unbindTexture()}T.depthBuffer&&Be(T)}function j(T){let _=m(T)||o,H=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let ce=0,oe=H.length;ce<oe;ce++){let ue=H[ce];if(v(ue,_)){let Ne=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,be=i.get(ue).__webglTexture;t.bindTexture(Ne,be),x(Ne),t.unbindTexture()}}}function X(T){if(o&&T.samples>0&&Q(T)===!1){let _=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],H=T.width,ce=T.height,oe=n.COLOR_BUFFER_BIT,ue=[],Ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(T),Ae=T.isWebGLMultipleRenderTargets===!0;if(Ae)for(let Ge=0;Ge<_.length;Ge++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ge=0;Ge<_.length;Ge++){ue.push(n.COLOR_ATTACHMENT0+Ge),T.depthBuffer&&ue.push(Ne);let Ze=be.__ignoreDepthValues!==void 0?be.__ignoreDepthValues:!1;if(Ze===!1&&(T.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),Ae&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Ge]),Ze===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ne]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ne])),Ae){let ae=i.get(_[Ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,H,ce,0,0,H,ce,oe,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Ge=0;Ge<_.length;Ge++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,be.__webglColorRenderbuffer[Ge]);let Ze=i.get(_[Ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}}function Z(T){return Math.min(s.maxSamples,T.samples)}function Q(T){let _=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ee(T){let _=a.render.frame;c.get(T)!==_&&(c.set(T,_),T.update())}function we(T,_){let H=T.colorSpace,ce=T.format,oe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ah||H!==ki&&H!==jn&&(mt.getTransfer(H)===vt?o===!1?e.has("EXT_sRGB")===!0&&ce===li?(T.format=Ah,T.minFilter=Yn,T.generateMipmaps=!1):_=pl.sRGBToLinear(_):(ce!==li||oe!==as)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}this.allocateTextureUnit=U,this.resetTextureUnits=se,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=w,this.setupRenderTarget=C,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Q}function H_(n,e,t){let i=t.isWebGL2;function s(r,a=jn){let o,l=mt.getTransfer(a);if(r===as)return n.UNSIGNED_BYTE;if(r===sp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===rp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===bg)return n.BYTE;if(r===Mg)return n.SHORT;if(r===mu)return n.UNSIGNED_SHORT;if(r===ip)return n.INT;if(r===ns)return n.UNSIGNED_INT;if(r===is)return n.FLOAT;if(r===ci)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===wg)return n.ALPHA;if(r===li)return n.RGBA;if(r===Sg)return n.LUMINANCE;if(r===Tg)return n.LUMINANCE_ALPHA;if(r===Ls)return n.DEPTH_COMPONENT;if(r===Dr)return n.DEPTH_STENCIL;if(r===Ah)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ag)return n.RED;if(r===ap)return n.RED_INTEGER;if(r===Rg)return n.RG;if(r===op)return n.RG_INTEGER;if(r===lp)return n.RGBA_INTEGER;if(r===zc||r===kc||r===Hc||r===Vc)if(l===vt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===zc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===zc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bd||r===Md||r===wd||r===Sd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===bd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Md)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Td||r===Ad)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Td)return l===vt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ad)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rd||r===Cd||r===Pd||r===Ld||r===Id||r===Dd||r===Nd||r===Ud||r===Od||r===Bd||r===Fd||r===zd||r===kd||r===Hd)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Rd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ld)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Id)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Od)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Gc||r===Vd||r===Gd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Gc)return l===vt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cg||r===Wd||r===$d||r===Xd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Gc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Wd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$d)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ps?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Hh=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},V_={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=.02,g=.005;h.inputState.pinching&&d>u+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=u-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vh=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,d=null,u=null,g=null,y=t.getContextAttributes(),m=null,p=null,v=[],x=[],b=new ne,L=null,S=new rn;S.layers.enable(1),S.viewport=new St;let I=new rn;I.layers.enable(2),I.viewport=new St;let O=[S,I],M=new Hh;M.layers.enable(1),M.layers.enable(2);let A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=v[$];return te===void 0&&(te=new Aa,v[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=v[$];return te===void 0&&(te=new Aa,v[$]=te),te.getGripSpace()},this.getHand=function($){let te=v[$];return te===void 0&&(te=new Aa,v[$]=te),te.getHandSpace()};function F($){let te=x.indexOf($.inputSource);if(te===-1)return;let _e=v[te];_e!==void 0&&(_e.update($.inputSource,$.frame,h||a),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function se(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",U);for(let $=0;$<v.length;$++){let te=x[$];te!==null&&(x[$]=null,v[$].disconnect(te))}A=null,B=null,e.setRenderTarget(m),u=null,d=null,f=null,s=null,p=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",se),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new wn(u.framebufferWidth,u.framebufferHeight,{format:li,type:as,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let te=null,_e=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=y.stencil?Dr:Ls,_e=y.stencil?Ps:ns);let Le={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new wn(d.textureWidth,d.textureHeight,{format:li,type:as,depthTexture:new bl(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let ke=e.properties.get(p);ke.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U($){for(let te=0;te<$.removed.length;te++){let _e=$.removed[te],De=x.indexOf(_e);De>=0&&(x[De]=null,v[De].disconnect(_e))}for(let te=0;te<$.added.length;te++){let _e=$.added[te],De=x.indexOf(_e);if(De===-1){for(let ke=0;ke<v.length;ke++)if(ke>=x.length){x.push(_e),De=ke;break}else if(x[ke]===null){x[ke]=_e,De=ke;break}if(De===-1)break}let Le=v[De];Le&&Le.connect(_e)}}let k=new E,q=new E;function J($,te,_e){k.setFromMatrixPosition(te.matrixWorld),q.setFromMatrixPosition(_e.matrixWorld);let De=k.distanceTo(q),Le=te.projectionMatrix.elements,ke=_e.projectionMatrix.elements,qe=Le[14]/(Le[10]-1),Be=Le[14]/(Le[10]+1),w=(Le[9]+1)/Le[5],C=(Le[9]-1)/Le[5],j=(Le[8]-1)/Le[0],X=(ke[8]+1)/ke[0],Z=qe*j,Q=qe*X,Ee=De/(-j+X),we=Ee*-j;te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(we),$.translateZ(Ee),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let T=qe+Ee,_=Be+Ee,H=Z-we,ce=Q+(De-we),oe=w*Be/_*T,ue=C*Be/_*T;$.projectionMatrix.makePerspective(H,ce,oe,ue,T,_),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function K($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;M.near=I.near=S.near=$.near,M.far=I.far=S.far=$.far,(A!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,B=M.far);let te=$.parent,_e=M.cameras;K(M,te);for(let De=0;De<_e.length;De++)K(_e[De],te);_e.length===2?J(M,S,I):M.projectionMatrix.copy(S.projectionMatrix),Y($,M,te)};function Y($,te,_e){_e===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ia*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)};let re=null;function le($,te){if(c=te.getViewerPose(h||a),g=te,c!==null){let _e=c.views;u!==null&&(e.setRenderTargetFramebuffer(p,u.framebuffer),e.setRenderTarget(p));let De=!1;_e.length!==M.cameras.length&&(M.cameras.length=0,De=!0);for(let Le=0;Le<_e.length;Le++){let ke=_e[Le],qe=null;if(u!==null)qe=u.getViewport(ke);else{let w=f.getViewSubImage(d,ke);qe=w.viewport,Le===0&&(e.setRenderTargetTextures(p,w.colorTexture,d.ignoreDepthValues?void 0:w.depthStencilTexture),e.setRenderTarget(p))}let Be=O[Le];Be===void 0&&(Be=new rn,Be.layers.enable(Le),Be.viewport=new St,O[Le]=Be),Be.matrix.fromArray(ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(qe.x,qe.y,qe.width,qe.height),Le===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),De===!0&&M.cameras.push(Be)}}for(let _e=0;_e<v.length;_e++){let De=x[_e],Le=v[_e];De!==null&&Le!==void 0&&Le.update(De,te,h||a)}re&&re($,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Me=new gp;Me.setAnimationLoop(le),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}};function G_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,mp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,x){let b=x.program;i.uniformBlockBinding(v,b)}function h(v,x){let b=s[v.id];b===void 0&&(g(v),b=c(v),s[v.id]=b,v.addEventListener("dispose",m));let L=x.program;i.updateUBOMapping(v,L);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function c(v){let x=f();v.__bindingPointIndex=x;let b=n.createBuffer(),L=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,L,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,b),b}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=s[v.id],b=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,I=b.length;S<I;S++){let O=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,A=O.length;M<A;M++){let B=O[M];if(u(B,S,M,L)===!0){let F=B.__offset,se=Array.isArray(B.value)?B.value:[B.value],U=0;for(let k=0;k<se.length;k++){let q=se[k],J=y(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+U,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,U),U+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,x,b,L){let S=v.value,I=x+"_"+b;if(L[I]===void 0)return typeof S=="number"||typeof S=="boolean"?L[I]=S:L[I]=S.clone(),!0;{let O=L[I];if(typeof S=="number"||typeof S=="boolean"){if(O!==S)return L[I]=S,!0}else if(O.equals(S)===!1)return O.copy(S),!0}return!1}function g(v){let x=v.uniforms,b=0,L=16;for(let I=0,O=x.length;I<O;I++){let M=Array.isArray(x[I])?x[I]:[x[I]];for(let A=0,B=M.length;A<B;A++){let F=M[A],se=Array.isArray(F.value)?F.value:[F.value];for(let U=0,k=se.length;U<k;U++){let q=se[U],J=y(q),K=b%L;K!==0&&L-K<J.boundary&&(b+=L-K),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=J.storage}}}let S=b%L;return S>0&&(b+=L-S),v.__size=b,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Ua=class{constructor(e={}){let{canvas:t=e0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let u=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this._useLegacyLights=!1,this.toneMapping=rs,this.toneMappingExposure=1;let x=this,b=!1,L=0,S=0,I=null,O=-1,M=null,A=new St,B=new St,F=null,se=new pe(0),U=0,k=t.width,q=t.height,J=1,K=null,Y=null,re=new St(0,0,k,q),le=new St(0,0,k,q),Me=!1,$=new Na,te=!1,_e=!1,De=null,Le=new rt,ke=new ne,qe=new E,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function w(){return I===null?J:1}let C=i;function j(R,z){for(let G=0;G<R.length;G++){let W=R[G],V=t.getContext(W,z);if(V!==null)return V}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",me,!1),C===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),C=j(z,R),C===null)throw j(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let X,Z,Q,Ee,we,T,_,H,ce,oe,ue,Ne,be,Ae,Ge,Ze,ae,at,D,ie,xe,de,Ue,nt;function ot(){X=new cv(C),Z=new iv(C,X,e),X.init(Z),de=new H_(C,X,Z),Q=new z_(C,X,Z),Ee=new dv(C),we=new A_,T=new k_(C,X,Q,we,Z,de,Ee),_=new rv(x),H=new lv(x),ce=new _0(C,Z),Ue=new tv(C,X,ce,Z),oe=new hv(C,ce,Ee,Ue),ue=new gv(C,oe,ce,Ee),D=new mv(C,Z,T),Ze=new sv(we),Ne=new T_(x,_,H,X,Z,Ue,Ze),be=new G_(x,we),Ae=new C_,Ge=new U_(X,Z),at=new ev(x,_,H,Q,ue,d,l),ae=new F_(x,ue,Z),nt=new W_(C,Ee,Z,Q),ie=new nv(C,X,Ee,Z),xe=new uv(C,X,Ee,Z),Ee.programs=Ne.programs,x.capabilities=Z,x.extensions=X,x.properties=we,x.renderLists=Ae,x.shadowMap=ae,x.state=Q,x.info=Ee}ot();let Qe=new Vh(x,C);this.xr=Qe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=X.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=X.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(k,q,!1))},this.getSize=function(R){return R.set(k,q)},this.setSize=function(R,z,G=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,q=z,t.width=Math.floor(R*J),t.height=Math.floor(z*J),G===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(k*J,q*J).floor()},this.setDrawingBufferSize=function(R,z,G){k=R,q=z,J=G,t.width=Math.floor(R*G),t.height=Math.floor(z*G),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,z,G,W){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,z,G,W),Q.viewport(A.copy(re).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,z,G,W){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,z,G,W),Q.scissor(B.copy(le).multiplyScalar(J).floor())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Q.setScissorTest(Me=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(R=!0,z=!0,G=!0){let W=0;if(R){let V=!1;if(I!==null){let Se=I.texture.format;V=Se===lp||Se===op||Se===ap}if(V){let Se=I.texture.type,ze=Se===as||Se===ns||Se===mu||Se===Ps||Se===sp||Se===rp,$e=at.getClearColor(),Ye=at.getClearAlpha(),et=$e.r,je=$e.g,Je=$e.b;ze?(u[0]=et,u[1]=je,u[2]=Je,u[3]=Ye,C.clearBufferuiv(C.COLOR,0,u)):(g[0]=et,g[1]=je,g[2]=Je,g[3]=Ye,C.clearBufferiv(C.COLOR,0,g))}else W|=C.COLOR_BUFFER_BIT}z&&(W|=C.DEPTH_BUFFER_BIT),G&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ae.dispose(),Ge.dispose(),we.dispose(),_.dispose(),H.dispose(),ue.dispose(),Ue.dispose(),nt.dispose(),Ne.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",vn),Qe.removeEventListener("sessionend",Et),De&&(De.dispose(),De=null),_n.stop()};function ye(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Ee.autoReset,z=ae.enabled,G=ae.autoUpdate,W=ae.needsUpdate,V=ae.type;ot(),Ee.autoReset=R,ae.enabled=z,ae.autoUpdate=G,ae.needsUpdate=W,ae.type=V}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ge(R){let z=R.target;z.removeEventListener("dispose",ge),He(z)}function He(R){Fe(R),we.remove(R)}function Fe(R){let z=we.get(R).programs;z!==void 0&&(z.forEach(function(G){Ne.releaseProgram(G)}),R.isShaderMaterial&&Ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,G,W,V,Se){z===null&&(z=Be);let ze=V.isMesh&&V.matrixWorld.determinant()<0,$e=Vm(R,z,G,W,V);Q.setMaterial(W,ze);let Ye=G.index,et=1;if(W.wireframe===!0){if(Ye=oe.getWireframeAttribute(G),Ye===void 0)return;et=2}let je=G.drawRange,Je=G.attributes.position,Dt=je.start*et,On=(je.start+je.count)*et;Se!==null&&(Dt=Math.max(Dt,Se.start*et),On=Math.min(On,(Se.start+Se.count)*et)),Ye!==null?(Dt=Math.max(Dt,0),On=Math.min(On,Ye.count)):Je!=null&&(Dt=Math.max(Dt,0),On=Math.min(On,Je.count));let Qt=On-Dt;if(Qt<0||Qt===1/0)return;Ue.setup(V,W,$e,G,Ye);let Li,Tt=ie;if(Ye!==null&&(Li=ce.get(Ye),Tt=xe,Tt.setIndex(Li)),V.isMesh)W.wireframe===!0?(Q.setLineWidth(W.wireframeLinewidth*w()),Tt.setMode(C.LINES)):Tt.setMode(C.TRIANGLES);else if(V.isLine){let it=W.linewidth;it===void 0&&(it=1),Q.setLineWidth(it*w()),V.isLineSegments?Tt.setMode(C.LINES):V.isLineLoop?Tt.setMode(C.LINE_LOOP):Tt.setMode(C.LINE_STRIP)}else V.isPoints?Tt.setMode(C.POINTS):V.isSprite&&Tt.setMode(C.TRIANGLES);if(V.isBatchedMesh)Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Tt.renderInstances(Dt,Qt,V.count);else if(G.isInstancedBufferGeometry){let it=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nc=Math.min(G.instanceCount,it);Tt.renderInstances(Dt,Qt,Nc)}else Tt.render(Dt,Qt)};function dt(R,z,G){R.transparent===!0&&R.side===zt&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,wo(R,z,G),R.side=os,R.needsUpdate=!0,wo(R,z,G),R.side=zt):wo(R,z,G)}this.compile=function(R,z,G=null){G===null&&(G=R),m=Ge.get(G),m.init(),v.push(m),G.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==G&&R.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights(x._useLegacyLights);let W=new Set;return R.traverse(function(V){let Se=V.material;if(Se)if(Array.isArray(Se))for(let ze=0;ze<Se.length;ze++){let $e=Se[ze];dt($e,G,V),W.add($e)}else dt(Se,G,V),W.add(Se)}),v.pop(),m=null,W},this.compileAsync=function(R,z,G=null){let W=this.compile(R,z,G);return new Promise(V=>{function Se(){if(W.forEach(function(ze){we.get(ze).currentProgram.isReady()&&W.delete(ze)}),W.size===0){V(R);return}setTimeout(Se,10)}X.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ft=null;function Kt(R){ft&&ft(R)}function vn(){_n.stop()}function Et(){_n.start()}let _n=new gp;_n.setAnimationLoop(Kt),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(R){ft=R,Qe.setAnimationLoop(R),R===null?_n.stop():_n.start()},Qe.addEventListener("sessionstart",vn),Qe.addEventListener("sessionend",Et),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(z),z=Qe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,z,I),m=Ge.get(R,v.length),m.init(),v.push(m),Le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(Le),_e=this.localClippingEnabled,te=Ze.init(this.clippingPlanes,_e),y=Ae.get(R,p.length),y.init(),p.push(y),mi(R,z,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(K,Y),this.info.render.frame++,te===!0&&Ze.beginShadows();let G=m.state.shadowsArray;if(ae.render(G,R,z),te===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),at.render(y,R),m.setupLights(x._useLegacyLights),z.isArrayCamera){let W=z.cameras;for(let V=0,Se=W.length;V<Se;V++){let ze=W[V];hd(y,R,ze,ze.viewport)}}else hd(y,R,z);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(x,R,z),Ue.resetDefaultState(),O=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function mi(R,z,G,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)G=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){W&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Le);let ze=ue.update(R),$e=R.material;$e.visible&&y.push(R,ze,$e,G,qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let ze=ue.update(R),$e=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),qe.copy(ze.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(Le)),Array.isArray($e)){let Ye=ze.groups;for(let et=0,je=Ye.length;et<je;et++){let Je=Ye[et],Dt=$e[Je.materialIndex];Dt&&Dt.visible&&y.push(R,ze,Dt,G,qe.z,Je)}}else $e.visible&&y.push(R,ze,$e,G,qe.z,null)}}let Se=R.children;for(let ze=0,$e=Se.length;ze<$e;ze++)mi(Se[ze],z,G,W)}function hd(R,z,G,W){let V=R.opaque,Se=R.transmissive,ze=R.transparent;m.setupLightsView(G),te===!0&&Ze.setGlobalState(x.clippingPlanes,G),Se.length>0&&Hm(V,Se,z,G),W&&Q.viewport(A.copy(W)),V.length>0&&Mo(V,z,G),Se.length>0&&Mo(Se,z,G),ze.length>0&&Mo(ze,z,G),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Hm(R,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let Se=Z.isWebGL2;De===null&&(De=new wn(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")?ci:as,minFilter:La,samples:Se?4:0})),x.getDrawingBufferSize(ke),Se?De.setSize(ke.x,ke.y):De.setSize(dl(ke.x),dl(ke.y));let ze=x.getRenderTarget();x.setRenderTarget(De),x.getClearColor(se),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();let $e=x.toneMapping;x.toneMapping=rs,Mo(R,G,W),T.updateMultisampleRenderTarget(De),T.updateRenderTargetMipmap(De);let Ye=!1;for(let et=0,je=z.length;et<je;et++){let Je=z[et],Dt=Je.object,On=Je.geometry,Qt=Je.material,Li=Je.group;if(Qt.side===zt&&Dt.layers.test(W.layers)){let Tt=Qt.side;Qt.side=Gt,Qt.needsUpdate=!0,ud(Dt,G,W,On,Qt,Li),Qt.side=Tt,Qt.needsUpdate=!0,Ye=!0}}Ye===!0&&(T.updateMultisampleRenderTarget(De),T.updateRenderTargetMipmap(De)),x.setRenderTarget(ze),x.setClearColor(se,U),x.toneMapping=$e}function Mo(R,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let V=0,Se=R.length;V<Se;V++){let ze=R[V],$e=ze.object,Ye=ze.geometry,et=W===null?ze.material:W,je=ze.group;$e.layers.test(G.layers)&&ud($e,z,G,Ye,et,je)}}function ud(R,z,G,W,V,Se){R.onBeforeRender(x,z,G,W,V,Se),R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(x,z,G,W,R,Se),V.transparent===!0&&V.side===zt&&V.forceSinglePass===!1?(V.side=Gt,V.needsUpdate=!0,x.renderBufferDirect(G,z,W,V,R,Se),V.side=os,V.needsUpdate=!0,x.renderBufferDirect(G,z,W,V,R,Se),V.side=zt):x.renderBufferDirect(G,z,W,V,R,Se),R.onAfterRender(x,z,G,W,V,Se)}function wo(R,z,G){z.isScene!==!0&&(z=Be);let W=we.get(R),V=m.state.lights,Se=m.state.shadowsArray,ze=V.state.version,$e=Ne.getParameters(R,V.state,Se,z,G),Ye=Ne.getProgramCacheKey($e),et=W.programs;W.environment=R.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(R.isMeshStandardMaterial?H:_).get(R.envMap||W.environment),et===void 0&&(R.addEventListener("dispose",ge),et=new Map,W.programs=et);let je=et.get(Ye);if(je!==void 0){if(W.currentProgram===je&&W.lightsStateVersion===ze)return fd(R,$e),je}else $e.uniforms=Ne.getUniforms(R),R.onBuild(G,$e,x),R.onBeforeCompile($e,x),je=Ne.acquireProgram($e,Ye),et.set(Ye,je),W.uniforms=$e.uniforms;let Je=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=Ze.uniform),fd(R,$e),W.needsLights=Wm(R),W.lightsStateVersion=ze,W.needsLights&&(Je.ambientLightColor.value=V.state.ambient,Je.lightProbe.value=V.state.probe,Je.directionalLights.value=V.state.directional,Je.directionalLightShadows.value=V.state.directionalShadow,Je.spotLights.value=V.state.spot,Je.spotLightShadows.value=V.state.spotShadow,Je.rectAreaLights.value=V.state.rectArea,Je.ltc_1.value=V.state.rectAreaLTC1,Je.ltc_2.value=V.state.rectAreaLTC2,Je.pointLights.value=V.state.point,Je.pointLightShadows.value=V.state.pointShadow,Je.hemisphereLights.value=V.state.hemi,Je.directionalShadowMap.value=V.state.directionalShadowMap,Je.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Je.spotShadowMap.value=V.state.spotShadowMap,Je.spotLightMatrix.value=V.state.spotLightMatrix,Je.spotLightMap.value=V.state.spotLightMap,Je.pointShadowMap.value=V.state.pointShadowMap,Je.pointShadowMatrix.value=V.state.pointShadowMatrix),W.currentProgram=je,W.uniformsList=null,je}function dd(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Pr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function fd(R,z){let G=we.get(R);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Vm(R,z,G,W,V){z.isScene!==!0&&(z=Be),T.resetTextureUnits();let Se=z.fog,ze=W.isMeshStandardMaterial?z.environment:null,$e=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ki,Ye=(W.isMeshStandardMaterial?H:_).get(W.envMap||ze),et=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,je=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Je=!!G.morphAttributes.position,Dt=!!G.morphAttributes.normal,On=!!G.morphAttributes.color,Qt=rs;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Qt=x.toneMapping);let Li=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Tt=Li!==void 0?Li.length:0,it=we.get(W),Nc=m.state.lights;if(te===!0&&(_e===!0||R!==M)){let Xn=R===M&&W.id===O;Ze.setState(W,R,Xn)}let Pt=!1;W.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Nc.state.version||it.outputColorSpace!==$e||V.isBatchedMesh&&it.batching===!1||!V.isBatchedMesh&&it.batching===!0||V.isInstancedMesh&&it.instancing===!1||!V.isInstancedMesh&&it.instancing===!0||V.isSkinnedMesh&&it.skinning===!1||!V.isSkinnedMesh&&it.skinning===!0||V.isInstancedMesh&&it.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&it.instancingColor===!1&&V.instanceColor!==null||it.envMap!==Ye||W.fog===!0&&it.fog!==Se||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ze.numPlanes||it.numIntersection!==Ze.numIntersection)||it.vertexAlphas!==et||it.vertexTangents!==je||it.morphTargets!==Je||it.morphNormals!==Dt||it.morphColors!==On||it.toneMapping!==Qt||Z.isWebGL2===!0&&it.morphTargetsCount!==Tt)&&(Pt=!0):(Pt=!0,it.__version=W.version);let Es=it.currentProgram;Pt===!0&&(Es=wo(W,z,V));let pd=!1,pa=!1,Uc=!1,un=Es.getUniforms(),bs=it.uniforms;if(Q.useProgram(Es.program)&&(pd=!0,pa=!0,Uc=!0),W.id!==O&&(O=W.id,pa=!0),pd||M!==R){un.setValue(C,"projectionMatrix",R.projectionMatrix),un.setValue(C,"viewMatrix",R.matrixWorldInverse);let Xn=un.map.cameraPosition;Xn!==void 0&&Xn.setValue(C,qe.setFromMatrixPosition(R.matrixWorld)),Z.logarithmicDepthBuffer&&un.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&un.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,pa=!0,Uc=!0)}if(V.isSkinnedMesh){un.setOptional(C,V,"bindMatrix"),un.setOptional(C,V,"bindMatrixInverse");let Xn=V.skeleton;Xn&&(Z.floatVertexTextures?(Xn.boneTexture===null&&Xn.computeBoneTexture(),un.setValue(C,"boneTexture",Xn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(un.setOptional(C,V,"batchingTexture"),un.setValue(C,"batchingTexture",V._matricesTexture,T));let Oc=G.morphAttributes;if((Oc.position!==void 0||Oc.normal!==void 0||Oc.color!==void 0&&Z.isWebGL2===!0)&&D.update(V,G,Es),(pa||it.receiveShadow!==V.receiveShadow)&&(it.receiveShadow=V.receiveShadow,un.setValue(C,"receiveShadow",V.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bs.envMap.value=Ye,bs.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),pa&&(un.setValue(C,"toneMappingExposure",x.toneMappingExposure),it.needsLights&&Gm(bs,Uc),Se&&W.fog===!0&&be.refreshFogUniforms(bs,Se),be.refreshMaterialUniforms(bs,W,J,q,De),Pr.upload(C,dd(it),bs,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pr.upload(C,dd(it),bs,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&un.setValue(C,"center",V.center),un.setValue(C,"modelViewMatrix",V.modelViewMatrix),un.setValue(C,"normalMatrix",V.normalMatrix),un.setValue(C,"modelMatrix",V.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Xn=W.uniformsGroups;for(let Bc=0,$m=Xn.length;Bc<$m;Bc++)if(Z.isWebGL2){let md=Xn[Bc];nt.update(md,Es),nt.bind(md,Es)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Es}function Gm(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Wm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,z,G){we.get(R.texture).__webglTexture=z,we.get(R.depthTexture).__webglTexture=G;let W=we.get(R);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,z){let G=we.get(R);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,G=0){I=R,L=z,S=G;let W=!0,V=null,Se=!1,ze=!1;if(R){let Ye=we.get(R);Ye.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(C.FRAMEBUFFER,null),W=!1):Ye.__webglFramebuffer===void 0?T.setupRenderTarget(R):Ye.__hasExternalTextures&&T.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);let et=R.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(ze=!0);let je=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[z])?V=je[z][G]:V=je[z],Se=!0):Z.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?V=we.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?V=je[G]:V=je,A.copy(R.viewport),B.copy(R.scissor),F=R.scissorTest}else A.copy(re).multiplyScalar(J).floor(),B.copy(le).multiplyScalar(J).floor(),F=Me;if(Q.bindFramebuffer(C.FRAMEBUFFER,V)&&Z.drawBuffers&&W&&Q.drawBuffers(R,V),Q.viewport(A),Q.scissor(B),Q.setScissorTest(F),Se){let Ye=we.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ye.__webglTexture,G)}else if(ze){let Ye=we.get(R.texture),et=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ye.__webglTexture,G||0,et)}O=-1},this.readRenderTargetPixels=function(R,z,G,W,V,Se,ze){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&($e=$e[ze]),$e){Q.bindFramebuffer(C.FRAMEBUFFER,$e);try{let Ye=R.texture,et=Ye.format,je=Ye.type;if(et!==li&&de.convert(et)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Je=je===ci&&(X.has("EXT_color_buffer_half_float")||Z.isWebGL2&&X.has("EXT_color_buffer_float"));if(je!==as&&de.convert(je)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===is&&(Z.isWebGL2||X.has("OES_texture_float")||X.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&G>=0&&G<=R.height-V&&C.readPixels(z,G,W,V,de.convert(et),de.convert(je),Se)}finally{let Ye=I!==null?we.get(I).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,Ye)}}},this.copyFramebufferToTexture=function(R,z,G=0){let W=Math.pow(2,-G),V=Math.floor(z.image.width*W),Se=Math.floor(z.image.height*W);T.setTexture2D(z,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,R.x,R.y,V,Se),Q.unbindTexture()},this.copyTextureToTexture=function(R,z,G,W=0){let V=z.image.width,Se=z.image.height,ze=de.convert(G.format),$e=de.convert(G.type);T.setTexture2D(G,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment),z.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,W,R.x,R.y,V,Se,ze,$e,z.image.data):z.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,W,R.x,R.y,z.mipmaps[0].width,z.mipmaps[0].height,ze,z.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,W,R.x,R.y,ze,$e,z.image),W===0&&G.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(R,z,G,W,V=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Se=R.max.x-R.min.x+1,ze=R.max.y-R.min.y+1,$e=R.max.z-R.min.z+1,Ye=de.convert(W.format),et=de.convert(W.type),je;if(W.isData3DTexture)T.setTexture3D(W,0),je=C.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)T.setTexture2DArray(W,0),je=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);let Je=C.getParameter(C.UNPACK_ROW_LENGTH),Dt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),On=C.getParameter(C.UNPACK_SKIP_PIXELS),Qt=C.getParameter(C.UNPACK_SKIP_ROWS),Li=C.getParameter(C.UNPACK_SKIP_IMAGES),Tt=G.isCompressedTexture?G.mipmaps[V]:G.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,R.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R.min.z),G.isDataTexture||G.isData3DTexture?C.texSubImage3D(je,V,z.x,z.y,z.z,Se,ze,$e,Ye,et,Tt.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(je,V,z.x,z.y,z.z,Se,ze,$e,Ye,Tt.data)):C.texSubImage3D(je,V,z.x,z.y,z.z,Se,ze,$e,Ye,et,Tt),C.pixelStorei(C.UNPACK_ROW_LENGTH,Je),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,On),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Li),V===0&&W.generateMipmaps&&C.generateMipmap(je),Q.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){L=0,S=0,I=null,Q.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===gu?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===Bl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===At?Is:hp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Is?At:ki}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Gh=class extends Ua{};Gh.prototype.isWebGL1Renderer=!0;var Oa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Wh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new E,Ml=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ba=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,va=new E,Er=new E,br=new E,Mr=new ne,_a=new ne,bp=new rt,qo=new E,Ea=new E,Yo=new E,Bf=new ne,fh=new ne,Ff=new ne,wl=class extends Ht{constructor(e=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wh(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Ml(i,3,0,!1)),_r.setAttribute("uv",new Ml(i,2,3,!1))}this.geometry=_r,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;jo(qo.set(-.5,-.5,0),br,a,Er,s,r),jo(Ea.set(.5,-.5,0),br,a,Er,s,r),jo(Yo.set(.5,.5,0),br,a,Er,s,r),Bf.set(0,0),fh.set(1,0),Ff.set(1,1);let o=e.ray.intersectTriangle(qo,Ea,Yo,!1,va);if(o===null&&(jo(Ea.set(-.5,.5,0),br,a,Er,s,r),fh.set(0,1),o=e.ray.intersectTriangle(qo,Yo,Ea,!1,va),o===null))return;let l=e.ray.origin.distanceTo(va);l<e.near||l>e.far||t.push({distance:l,point:va.clone(),uv:ss.getInterpolation(va,qo,Ea,Yo,Bf,fh,Ff,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jo(n,e,t,i,s,r){Mr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*Mr.x-s*Mr.y,_a.y=s*Mr.x+r*Mr.y):_a.copy(Mr),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(bp)}var Sl=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new rt,zf=new rt,Zo=[],kf=new Ln,$_=new rt,ba=new fe,Ma=new Hi,Vi=class extends fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),kf.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,wr),Ma.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),zf.multiplyMatrices(i,wr),ba.matrixWorld=zf,ba.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let l=Zo[a];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var In=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hf=new E,Vf=new E,Gf=new rt,ph=new ls,Jo=new Hi,Fa=class extends Ht{constructor(e=new pt,t=new In){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Hf.fromBufferAttribute(t,s-1),Vf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Hf.distanceTo(Vf);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Gf.copy(s).invert(),ph.copy(e.ray).applyMatrix4(Gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new E,c=new E,f=new E,d=new E,u=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let x=p,b=v-1;x<b;x+=u){let L=g.getX(x),S=g.getX(x+1);if(h.fromBufferAttribute(m,L),c.fromBufferAttribute(m,S),ph.distanceSqToSegment(h,c,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(d);O<e.near||O>e.far||t.push({distance:O,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let x=p,b=v-1;x<b;x+=u){if(h.fromBufferAttribute(m,x),c.fromBufferAttribute(m,x+1),ph.distanceSqToSegment(h,c,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Wf=new E,$f=new E,ui=class extends Fa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Wf.fromBufferAttribute(t,s),$f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wf.distanceTo($f);e.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ds=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new rt,$h=new ls,Ko=new Hi,Qo=new E,Br=class extends Ht{constructor(e=new pt,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Xf.copy(s).invert(),$h.copy(e.ray).applyMatrix4(Xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let g=d,y=u;g<y;g++){let m=h.getX(g);Qo.fromBufferAttribute(f,m),qf(Qo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,y=u;g<y;g++)Qo.fromBufferAttribute(f,g),qf(Qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qf(n,e,t,i,s,r,a){let o=$h.distanceSqToPoint(n);if(o<t){let l=new E;$h.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Ei=class extends Zn{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],d=i[s+1]-c,u=(a-c)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new E,s=[],r=[],a=[],o=new E,l=new rt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new E)}r[0]=new E,a[0]=new E;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ft(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ft(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},za=class extends Jn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ne,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=h-this.aY;l=d*c-u*f+this.aX,h=d*f+u*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xh=class extends za{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,u=(o-a)/c-(l-a)/(c+f)+(l-o)/f;d*=c,u*=c,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var el=new E,mh=new vu,gh=new vu,yh=new vu,ka=class extends Jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new E){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),h=el);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=el),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(c),u);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),mh.initNonuniformCatmullRom(h.x,f.x,d.x,c.x,g,y,m),gh.initNonuniformCatmullRom(h.y,f.y,d.y,c.y,g,y,m),yh.initNonuniformCatmullRom(h.z,f.z,d.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(h.x,f.x,d.x,c.x,this.tension),gh.initCatmullRom(h.y,f.y,d.y,c.y,this.tension),yh.initCatmullRom(h.z,f.z,d.z,c.z,this.tension));return i.set(mh.calc(l),gh.calc(l),yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function X_(n,e){let t=1-n;return t*t*e}function q_(n,e){return 2*(1-n)*n*e}function Y_(n,e){return n*n*e}function Ra(n,e,t,i){return X_(n,e)+q_(n,t)+Y_(n,i)}function j_(n,e){let t=1-n;return t*t*t*e}function Z_(n,e){let t=1-n;return 3*t*t*n*e}function J_(n,e){return 3*(1-n)*n*n*e}function K_(n,e){return n*n*n*e}function Ca(n,e,t,i,s){return j_(n,e)+Z_(n,t)+J_(n,i)+K_(n,s)}var Tl=class extends Jn{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qh=class extends Jn{constructor(e=new E,t=new E,i=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(e,s.x,r.x,a.x,o.x),Ca(e,s.y,r.y,a.y,o.y),Ca(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Jn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Jn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Jn{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ra(e,s.x,r.x,a.x),Ra(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dn=class extends Jn{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ra(e,s.x,r.x,a.x),Ra(e,s.y,r.y,a.y),Ra(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Yf(o,l.x,h.x,c.x,f.x),Yf(o,l.y,h.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:ka,CubicBezierCurve:Tl,CubicBezierCurve3:qh,EllipseCurve:za,LineCurve:Al,LineCurve3:Ha,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Dn,SplineCurve:Cl}),Va=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Yh[s.type]().fromJSON(s))}return this}},jh=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Al(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Rl(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Tl(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new za(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zh=class n extends pt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/t,f=new E,d=new ne,u=new E,g=new E,y=new E,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-m,u.z=p*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(g)}for(let v=0;v<=t;v++){let x=i+v*c*s,b=Math.sin(x),L=Math.cos(x);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*L,a.push(f.x,f.y,f.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let I=l[3*S+0]*b,O=l[3*S+1],M=l[3*S+0]*L;h.push(I,O,M)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let b=x+v*e.length,L=b,S=b+e.length,I=b+e.length+1,O=b+1;r.push(L,S,O),r.push(I,O,S)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pl=class n extends Zh{constructor(e=1,t=1,i=4,s=8){let r=new jh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Ns=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new E,c=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=i+f/t*s;h.x=e*Math.cos(u),h.y=e*Math.sin(u),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],d=[],u=[],g=0,y=[],m=i/2,p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function v(){let b=new E,L=new E,S=0,I=(t-e)/i;for(let O=0;O<=r;O++){let M=[],A=O/r,B=A*(t-e)+e;for(let F=0;F<=s;F++){let se=F/s,U=se*l+o,k=Math.sin(U),q=Math.cos(U);L.x=B*k,L.y=-A*i+m,L.z=B*q,f.push(L.x,L.y,L.z),b.set(k,I,q).normalize(),d.push(b.x,b.y,b.z),u.push(se,1-A),M.push(g++)}y.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){let A=y[M][O],B=y[M+1][O],F=y[M+1][O+1],se=y[M][O+1];c.push(A,B,se),c.push(B,F,se),S+=6}h.addGroup(p,S,0),p+=S}function x(b){let L=g,S=new ne,I=new E,O=0,M=b===!0?e:t,A=b===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),g++;let B=g;for(let F=0;F<=s;F++){let U=F/s*l+o,k=Math.cos(U),q=Math.sin(U);I.x=M*q,I.y=m*A,I.z=M*k,f.push(I.x,I.y,I.z),d.push(0,A,0),S.x=k*.5+.5,S.y=q*.5*A+.5,u.push(S.x,S.y),g++}for(let F=0;F<s;F++){let se=L+F,U=B+F;b===!0?c.push(U,U+1,se):c.push(U+1,U,se),O+=3}h.addGroup(p,O,b===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class n extends Xt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jh=class n extends pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new E,b=new E,L=new E;for(let S=0;S<t.length;S+=3)u(t[S+0],x),u(t[S+1],b),u(t[S+2],L),l(x,b,L,v)}function l(v,x,b,L){let S=L+1,I=[];for(let O=0;O<=S;O++){I[O]=[];let M=v.clone().lerp(b,O/S),A=x.clone().lerp(b,O/S),B=S-O;for(let F=0;F<=B;F++)F===0&&O===S?I[O][F]=M:I[O][F]=M.clone().lerp(A,F/B)}for(let O=0;O<S;O++)for(let M=0;M<2*(S-O)-1;M++){let A=Math.floor(M/2);M%2===0?(d(I[O][A+1]),d(I[O+1][A]),d(I[O][A])):(d(I[O][A+1]),d(I[O+1][A+1]),d(I[O+1][A]))}}function h(v){let x=new E;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(v),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function c(){let v=new E;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let b=m(v)/2/Math.PI+.5,L=p(v)/Math.PI+.5;a.push(b,1-L)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let x=a[v+0],b=a[v+2],L=a[v+4],S=Math.max(x,b,L),I=Math.min(x,b,L);S>.9&&I<.1&&(x<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),L<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,x){let b=v*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function g(){let v=new E,x=new E,b=new E,L=new E,S=new ne,I=new ne,O=new ne;for(let M=0,A=0;M<r.length;M+=9,A+=6){v.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),S.set(a[A+0],a[A+1]),I.set(a[A+2],a[A+3]),O.set(a[A+4],a[A+5]),L.copy(v).add(x).add(b).divideScalar(3);let B=m(L);y(S,A+0,v,B),y(I,A+2,x,B),y(O,A+4,b,B)}}function y(v,x,b,L){L<0&&v.x===1&&(a[x]=v.x-1),b.x===0&&b.z===0&&(a[x]=L/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var tl=new E,nl=new E,xh=new E,il=new ss,Fr=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Rr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<l;g+=3){a?(h[0]=a.getX(g),h[1]=a.getX(g+1),h[2]=a.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);let{a:y,b:m,c:p}=il;if(y.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),p.fromBufferAttribute(o,h[2]),il.getNormal(xh),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let x=(v+1)%3,b=f[v],L=f[x],S=il[c[v]],I=il[c[x]],O=`${b}_${L}`,M=`${L}_${b}`;M in d&&d[M]?(xh.dot(d[M].normal)<=r&&(u.push(S.x,S.y,S.z),u.push(I.x,I.y,I.z)),d[M]=null):O in d||(d[O]={index0:h[v],index1:h[x],normal:xh.clone()})}}for(let g in d)if(d[g]){let{index0:y,index1:m}=d[g];tl.fromBufferAttribute(o,y),nl.fromBufferAttribute(o,m),u.push(tl.x,tl.y,tl.z),u.push(nl.x,nl.y,nl.z)}this.setAttribute("position",new We(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ga=class n extends Jh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Us=class n extends pt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],c=[],f=e,d=(t-e)/s,u=new E,g=new ne;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),h.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}f+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let v=p+m,x=v,b=v+i+1,L=v+i+2,S=v+1;o.push(x,b,S),o.push(b,L,S)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Sn=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],f=new E,d=new E,u=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],x=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){let S=L/t;f.x=-e*Math.cos(s+S*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(S+b,1-x),v.push(h++)}c.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let x=c[p][v+1],b=c[p][v],L=c[p+1][v],S=c[p+1][v+1];(p!==0||a>0)&&u.push(x,b,S),(p!==i-1||l<Math.PI)&&u.push(b,L,S)}this.setIndex(u),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(y,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class n extends pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new E,f=new E,d=new E;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let y=g/s*r,m=u/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),d.subVectors(f,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let y=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,v=(s+1)*u+g;a.push(y,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var on=class n extends pt{constructor(e=new Dn(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,h=new ne,c=new E,f=[],d=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){c=e.getPointAt(x/t,c);let b=a.normals[x],L=a.binormals[x];for(let S=0;S<=s;S++){let I=S/s*Math.PI*2,O=Math.sin(I),M=-Math.cos(I);l.x=M*b.x+O*L.x,l.y=M*b.y+O*L.y,l.z=M*b.z+O*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let b=1;b<=s;b++){let L=(s+1)*(x-1)+(b-1),S=(s+1)*x+(b-1),I=(s+1)*x+b,O=(s+1)*(x-1)+b;g.push(L,S,O),g.push(S,I,O)}}function v(){for(let x=0;x<=t;x++)for(let b=0;b<=s;b++)h.x=x/t,h.y=b/s,u.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Yh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Il=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=up,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zr=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wa=class extends In{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function sl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Q_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var kr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kh=class extends kr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qd,endingEnd:qd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yd:r=e,o=2*t-i;break;case jd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yd:a=e,l=2*i-t;break;case jd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-u)*m+(1.5+u)*y+.5*g,b=u*m-u*y;for(let L=0;L!==o;++L)r[L]=p*a[c+L]+v*a[h+L]+x*a[l+L]+b*a[f+L];return r}},Qh=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),f=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*c;return r}},eu=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sl(t,this.TimeBufferType),this.values=sl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sl(e.times,Array),values:sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case al:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return al;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Q_(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ol;var Os=class extends fi{};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=al;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends fi{};tu.prototype.ValueTypeName="color";var nu=class extends fi{};nu.prototype.ValueTypeName="number";var iu=class extends kr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)Pn.slerpFlat(r,0,a,h-o,a,h,l);return r}},$a=class extends fi{InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.DefaultInterpolation=ol;$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends fi{};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=al;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends fi{};su.prototype.ValueTypeName="vector";var ru=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,d=h.length;f<d;f+=2){let u=h[f],g=h[f+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null}}},eE=new ru,au=class{constructor(e){this.manager=e!==void 0?e:eE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};au.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Xa=class extends Hr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vh=new rt,jf=new E,Zf=new E,Dl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;jf.setFromMatrixPosition(e.matrixWorld),t.position.copy(jf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jf=new rt,wa=new E,_h=new E,ou=class extends Dl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),_h.copy(i.position),_h.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_h),i.updateMatrixWorld(),s.makeTranslation(-wa.x,-wa.y,-wa.z),Jf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf)}},Vr=class extends Hr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},lu=class extends Dl{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qa=class extends Hr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Kf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Kf(){return(typeof performance>"u"?Date:performance).now()}var _u="\\[\\]\\.:\\/",tE=new RegExp("["+_u+"]","g"),Eu="[^"+_u+"]",nE="[^"+_u.replace("\\.","")+"]",iE=/((?:WC+[\/:])*)/.source.replace("WC",Eu),sE=/(WCOD+)?/.source.replace("WCOD",nE),rE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),aE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),oE=new RegExp("^"+iE+sE+rE+aE+"$"),lE=["material","materials","bones","map"],cu=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tE,"")}static parseTrackName(e){let t=oE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=cu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Ya=class{constructor(e,t,i=0,s=1/0){this.ray=new ls(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(Qf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,i,t);return i.sort(Qf),i}};function Qf(n,e){return n.distance-e.distance}function hu(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)hu(s[r],e,t,!0)}}var ja=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nl=class extends ui{constructor(e=10,t=10,i=4473924,s=8947848){i=new pe(i),s=new pe(s);let r=t/2,a=e/t,o=e/2,l=[],h=[];for(let d=0,u=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let y=d===r?i:s;y.toArray(h,u),u+=3,y.toArray(h,u),u+=3,y.toArray(h,u),u+=3,y.toArray(h,u),u+=3}let c=new pt;c.setAttribute("position",new We(l,3)),c.setAttribute("color",new We(h,3));let f=new In({vertexColors:!0,toneMapped:!1});super(c,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ul=class extends ui{constructor(e=10,t=16,i=8,s=64,r=4473924,a=8947848){r=new pe(r),a=new pe(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let d=f/t*(Math.PI*2),u=Math.sin(d)*e,g=Math.cos(d)*e;o.push(0,0,0),o.push(u,0,g);let y=f&1?r:a;l.push(y.r,y.g,y.b),l.push(y.r,y.g,y.b)}for(let f=0;f<i;f++){let d=f&1?r:a,u=e-e/i*f;for(let g=0;g<s;g++){let y=g/s*(Math.PI*2),m=Math.sin(y)*u,p=Math.cos(y)*u;o.push(m,0,p),l.push(d.r,d.g,d.b),y=(g+1)/s*(Math.PI*2),m=Math.sin(y)*u,p=Math.cos(y)*u,o.push(m,0,p),l.push(d.r,d.g,d.b)}}let h=new pt;h.setAttribute("position",new We(o,3)),h.setAttribute("color",new We(l,3));let c=new In({vertexColors:!0,toneMapped:!1});super(h,c),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Mp={type:"change"},bu={type:"start"},wp={type:"end"},zl=new ls,Sp=new ai,hE=Math.cos(70*ln.DEG2RAD),kl=class extends vi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fs.ROTATE,MIDDLE:Fs.DOLLY,RIGHT:Fs.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",ue),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ue),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Mp),i.update(),r=s.NONE},this.update=(function(){let D=new E,ie=new Pn().setFromUnitVectors(e.up,new E(0,1,0)),xe=ie.clone().invert(),de=new E,Ue=new Pn,nt=new E,ot=2*Math.PI;return function(ye=null){let N=i.object.position;D.copy(N).sub(i.target),D.applyQuaternion(ie),o.setFromVector3(D),i.autoRotate&&r===s.NONE&&B(M(ye)),i.enableDamping?(o.theta+=l.theta*i.dampingFactor,o.phi+=l.phi*i.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let me=i.minAzimuthAngle,ge=i.maxAzimuthAngle;isFinite(me)&&isFinite(ge)&&(me<-Math.PI?me+=ot:me>Math.PI&&(me-=ot),ge<-Math.PI?ge+=ot:ge>Math.PI&&(ge-=ot),me<=ge?o.theta=Math.max(me,Math.min(ge,o.theta)):o.theta=o.theta>(me+ge)/2?Math.max(me,o.theta):Math.min(ge,o.theta)),o.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,o.phi)),o.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(c,i.dampingFactor):i.target.add(c),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&S||i.object.isOrthographicCamera?o.radius=Y(o.radius):o.radius=Y(o.radius*h),D.setFromSpherical(o),D.applyQuaternion(xe),N.copy(i.target).add(D),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,c.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),c.set(0,0,0));let He=!1;if(i.zoomToCursor&&S){let Fe=null;if(i.object.isPerspectiveCamera){let dt=D.length();Fe=Y(dt*h);let ft=dt-Fe;i.object.position.addScaledVector(b,ft),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let dt=new E(L.x,L.y,0);dt.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/h)),i.object.updateProjectionMatrix(),He=!0;let ft=new E(L.x,L.y,0);ft.unproject(i.object),i.object.position.sub(ft).add(dt),i.object.updateMatrixWorld(),Fe=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Fe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Fe).add(i.object.position):(zl.origin.copy(i.object.position),zl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(zl.direction))<hE?e.lookAt(i.target):(Sp.setFromNormalAndCoplanarPoint(i.object.up,i.target),zl.intersectPlane(Sp,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/h)),i.object.updateProjectionMatrix(),He=!0);return h=1,S=!1,He||de.distanceToSquared(i.object.position)>a||8*(1-Ue.dot(i.object.quaternion))>a||nt.distanceToSquared(i.target)>0?(i.dispatchEvent(Mp),de.copy(i.object.position),Ue.copy(i.object.quaternion),nt.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Ae),i.domElement.removeEventListener("pointerdown",we),i.domElement.removeEventListener("pointercancel",_),i.domElement.removeEventListener("wheel",oe),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",_),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",ue),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new ja,l=new ja,h=1,c=new E,f=new ne,d=new ne,u=new ne,g=new ne,y=new ne,m=new ne,p=new ne,v=new ne,x=new ne,b=new E,L=new ne,S=!1,I=[],O={};function M(D){return D!==null?2*Math.PI/60*i.autoRotateSpeed*D:2*Math.PI/60/60*i.autoRotateSpeed}function A(D){let ie=Math.abs(D)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*ie)}function B(D){l.theta-=D}function F(D){l.phi-=D}let se=(function(){let D=new E;return function(xe,de){D.setFromMatrixColumn(de,0),D.multiplyScalar(-xe),c.add(D)}})(),U=(function(){let D=new E;return function(xe,de){i.screenSpacePanning===!0?D.setFromMatrixColumn(de,1):(D.setFromMatrixColumn(de,0),D.crossVectors(i.object.up,D)),D.multiplyScalar(xe),c.add(D)}})(),k=(function(){let D=new E;return function(xe,de){let Ue=i.domElement;if(i.object.isPerspectiveCamera){let nt=i.object.position;D.copy(nt).sub(i.target);let ot=D.length();ot*=Math.tan(i.object.fov/2*Math.PI/180),se(2*xe*ot/Ue.clientHeight,i.object.matrix),U(2*de*ot/Ue.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(se(xe*(i.object.right-i.object.left)/i.object.zoom/Ue.clientWidth,i.object.matrix),U(de*(i.object.top-i.object.bottom)/i.object.zoom/Ue.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function q(D){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?h/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function J(D){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?h*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function K(D,ie){if(!i.zoomToCursor)return;S=!0;let xe=i.domElement.getBoundingClientRect(),de=D-xe.left,Ue=ie-xe.top,nt=xe.width,ot=xe.height;L.x=de/nt*2-1,L.y=-(Ue/ot)*2+1,b.set(L.x,L.y,1).unproject(i.object).sub(i.object.position).normalize()}function Y(D){return Math.max(i.minDistance,Math.min(i.maxDistance,D))}function re(D){f.set(D.clientX,D.clientY)}function le(D){K(D.clientX,D.clientX),p.set(D.clientX,D.clientY)}function Me(D){g.set(D.clientX,D.clientY)}function $(D){d.set(D.clientX,D.clientY),u.subVectors(d,f).multiplyScalar(i.rotateSpeed);let ie=i.domElement;B(2*Math.PI*u.x/ie.clientHeight),F(2*Math.PI*u.y/ie.clientHeight),f.copy(d),i.update()}function te(D){v.set(D.clientX,D.clientY),x.subVectors(v,p),x.y>0?q(A(x.y)):x.y<0&&J(A(x.y)),p.copy(v),i.update()}function _e(D){y.set(D.clientX,D.clientY),m.subVectors(y,g).multiplyScalar(i.panSpeed),k(m.x,m.y),g.copy(y),i.update()}function De(D){K(D.clientX,D.clientY),D.deltaY<0?J(A(D.deltaY)):D.deltaY>0&&q(A(D.deltaY)),i.update()}function Le(D){let ie=!1;switch(D.code){case i.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?F(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(0,i.keyPanSpeed),ie=!0;break;case i.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?F(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(0,-i.keyPanSpeed),ie=!0;break;case i.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?B(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(i.keyPanSpeed,0),ie=!0;break;case i.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?B(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(-i.keyPanSpeed,0),ie=!0;break}ie&&(D.preventDefault(),i.update())}function ke(D){if(I.length===1)f.set(D.pageX,D.pageY);else{let ie=at(D),xe=.5*(D.pageX+ie.x),de=.5*(D.pageY+ie.y);f.set(xe,de)}}function qe(D){if(I.length===1)g.set(D.pageX,D.pageY);else{let ie=at(D),xe=.5*(D.pageX+ie.x),de=.5*(D.pageY+ie.y);g.set(xe,de)}}function Be(D){let ie=at(D),xe=D.pageX-ie.x,de=D.pageY-ie.y,Ue=Math.sqrt(xe*xe+de*de);p.set(0,Ue)}function w(D){i.enableZoom&&Be(D),i.enablePan&&qe(D)}function C(D){i.enableZoom&&Be(D),i.enableRotate&&ke(D)}function j(D){if(I.length==1)d.set(D.pageX,D.pageY);else{let xe=at(D),de=.5*(D.pageX+xe.x),Ue=.5*(D.pageY+xe.y);d.set(de,Ue)}u.subVectors(d,f).multiplyScalar(i.rotateSpeed);let ie=i.domElement;B(2*Math.PI*u.x/ie.clientHeight),F(2*Math.PI*u.y/ie.clientHeight),f.copy(d)}function X(D){if(I.length===1)y.set(D.pageX,D.pageY);else{let ie=at(D),xe=.5*(D.pageX+ie.x),de=.5*(D.pageY+ie.y);y.set(xe,de)}m.subVectors(y,g).multiplyScalar(i.panSpeed),k(m.x,m.y),g.copy(y)}function Z(D){let ie=at(D),xe=D.pageX-ie.x,de=D.pageY-ie.y,Ue=Math.sqrt(xe*xe+de*de);v.set(0,Ue),x.set(0,Math.pow(v.y/p.y,i.zoomSpeed)),q(x.y),p.copy(v);let nt=(D.pageX+ie.x)*.5,ot=(D.pageY+ie.y)*.5;K(nt,ot)}function Q(D){i.enableZoom&&Z(D),i.enablePan&&X(D)}function Ee(D){i.enableZoom&&Z(D),i.enableRotate&&j(D)}function we(D){i.enabled!==!1&&(I.length===0&&(i.domElement.setPointerCapture(D.pointerId),i.domElement.addEventListener("pointermove",T),i.domElement.addEventListener("pointerup",_)),Ge(D),D.pointerType==="touch"?Ne(D):H(D))}function T(D){i.enabled!==!1&&(D.pointerType==="touch"?be(D):ce(D))}function _(D){Ze(D),I.length===0&&(i.domElement.releasePointerCapture(D.pointerId),i.domElement.removeEventListener("pointermove",T),i.domElement.removeEventListener("pointerup",_)),i.dispatchEvent(wp),r=s.NONE}function H(D){let ie;switch(D.button){case 0:ie=i.mouseButtons.LEFT;break;case 1:ie=i.mouseButtons.MIDDLE;break;case 2:ie=i.mouseButtons.RIGHT;break;default:ie=-1}switch(ie){case Fs.DOLLY:if(i.enableZoom===!1)return;le(D),r=s.DOLLY;break;case Fs.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(i.enablePan===!1)return;Me(D),r=s.PAN}else{if(i.enableRotate===!1)return;re(D),r=s.ROTATE}break;case Fs.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(i.enableRotate===!1)return;re(D),r=s.ROTATE}else{if(i.enablePan===!1)return;Me(D),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(bu)}function ce(D){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;$(D);break;case s.DOLLY:if(i.enableZoom===!1)return;te(D);break;case s.PAN:if(i.enablePan===!1)return;_e(D);break}}function oe(D){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(D.preventDefault(),i.dispatchEvent(bu),De(D),i.dispatchEvent(wp))}function ue(D){i.enabled===!1||i.enablePan===!1||Le(D)}function Ne(D){switch(ae(D),I.length){case 1:switch(i.touches.ONE){case zs.ROTATE:if(i.enableRotate===!1)return;ke(D),r=s.TOUCH_ROTATE;break;case zs.PAN:if(i.enablePan===!1)return;qe(D),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case zs.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;w(D),r=s.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;C(D),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(bu)}function be(D){switch(ae(D),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;j(D),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;X(D),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Q(D),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Ee(D),i.update();break;default:r=s.NONE}}function Ae(D){i.enabled!==!1&&D.preventDefault()}function Ge(D){I.push(D.pointerId)}function Ze(D){delete O[D.pointerId];for(let ie=0;ie<I.length;ie++)if(I[ie]==D.pointerId){I.splice(ie,1);return}}function ae(D){let ie=O[D.pointerId];ie===void 0&&(ie=new ne,O[D.pointerId]=ie),ie.set(D.pageX,D.pageY)}function at(D){let ie=D.pointerId===I[0]?I[1]:I[0];return O[ie]}i.domElement.addEventListener("contextmenu",Ae),i.domElement.addEventListener("pointerdown",we),i.domElement.addEventListener("pointercancel",_),i.domElement.addEventListener("wheel",oe,{passive:!1}),this.update()}};var Hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uE=new Ur(-1,1,1,-1,0,1),Mu=class extends pt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},dE=new Mu,hs=class{constructor(e){this._mesh=new fe(dE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Vl=class extends zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cs.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new hs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ja=class extends zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Wl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(Hl),this.copyPass.material.blending=xi,this.clock=new Wr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ja!==void 0&&(a instanceof Ja?i=!0:a instanceof Gl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $l=class extends zn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Tp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Xr=class n extends zn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,a,{type:ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new wn(r,a,{type:ci});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new wn(r,a,{type:ci});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Tp;this.highPassUniforms=cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Hl;this.copyUniforms=cs.clone(c.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new hs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Xr.BlurDirectionX=new ne(1,0);Xr.BlurDirectionY=new ne(0,1);var Ap={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Xl=class extends zn{constructor(){super();let e=Ap;this.uniforms=cs.clone(e.uniforms),this.material=new Il({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new hs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===du?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ql=class extends hi{constructor(e=null){super();let t=new ct;t.deleteAttribute("uv");let i=new gt({side:Gt}),s=new gt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Vr(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new fe(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new fe(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let h=new fe(t,s);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let c=new fe(t,s);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let f=new fe(t,s);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);let d=new fe(t,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let u=new fe(t,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let g=new fe(t,qr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let y=new fe(t,qr(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let m=new fe(t,qr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new fe(t,qr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let v=new fe(t,qr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let x=new fe(t,qr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function qr(n){let e=new Oe;return e.color.setScalar(n),e}var Ka=class extends Ht{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ne(.5,.5),this.addEventListener("removed",function(){this.traverse(function(t){t.element instanceof Element&&t.element.parentNode!==null&&t.element.parentNode.removeChild(t.element)})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this}},Yr=new E,Rp=new rt,Cp=new rt,Pp=new E,Lp=new E,Yl=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(u,g){u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),Rp.copy(g.matrixWorldInverse),Cp.multiplyMatrices(g.projectionMatrix,Rp),h(u,u,g),d(u)},this.setSize=function(u,g){i=u,s=g,r=i/2,a=s/2,l.style.width=u+"px",l.style.height=g+"px"};function h(u,g,y){if(u.isCSS2DObject){Yr.setFromMatrixPosition(u.matrixWorld),Yr.applyMatrix4(Cp);let m=u.visible===!0&&Yr.z>=-1&&Yr.z<=1&&u.layers.test(y.layers)===!0;if(u.element.style.display=m===!0?"":"none",m===!0){u.onBeforeRender(t,g,y);let v=u.element;v.style.transform="translate("+-100*u.center.x+"%,"+-100*u.center.y+"%)translate("+(Yr.x*r+r)+"px,"+(-Yr.y*a+a)+"px)",v.parentNode!==l&&l.appendChild(v),u.onAfterRender(t,g,y)}let p={distanceToCameraSquared:c(y,u)};o.objects.set(u,p)}for(let m=0,p=u.children.length;m<p;m++)h(u.children[m],g,y)}function c(u,g){return Pp.setFromMatrixPosition(u.matrixWorld),Lp.setFromMatrixPosition(g.matrixWorld),Pp.distanceToSquared(Lp)}function f(u){let g=[];return u.traverse(function(y){y.isCSS2DObject&&g.push(y)}),g}function d(u){let g=f(u).sort(function(m,p){if(m.renderOrder!==p.renderOrder)return p.renderOrder-m.renderOrder;let v=o.objects.get(m).distanceToCameraSquared,x=o.objects.get(p).distanceToCameraSquared;return v-x}),y=g.length;for(let m=0,p=g.length;m<p;m++)g[m].element.style.zIndex=y-m}}};var fE="?v="+(document.documentElement.dataset.v||"1"),Ip=document.getElementById("data"),Ie=Ip?JSON.parse(Ip.textContent):await(async()=>{let n=s=>fetch(s+fE).then(r=>{if(!r.ok)throw new Error(s);return r.json()}),[e,t,i]=await Promise.all([n("components.json"),n("netsec.json"),n("world.json")]);return e.netsec=t.netsec,e.world=i,e})(),Gn=innerWidth<900,pE=matchMedia("(prefers-reduced-motion: reduce)").matches,Te=Ie.nodes,Pe=Ie.apps,ut=Ie.sites,Ri={};Ie.clusters.forEach(n=>Ri[n.id]=n);var Ou=Ie.meta.base,xn=Ie.meta.now,Qn=Object.assign({org:"Organisation",estate:"Estate",baseLabel:"Baseline snapshot",baseNote:"Earliest evidenced estate snapshot",nowLabel:"Current catalogue",nowNote:"Current authoritative source",commissionNote:"Commissioning dates from source status column"},Ie.meta),ta=Ie.meta.hub||Ie.HO||Object.keys(Ie.sites)[0],ei={AE:"United Arab Emirates",KW:"Kuwait",QA:"Qatar",SA:"Saudi Arabia",OM:"Oman",BH:"Bahrain",IE:"Ireland",SG:"Singapore",IN:"India",NL:"Netherlands",US:"United States",DE:"Germany",GB:"United Kingdom"},js=[[1,"Place","#A9B4CC"],[2,"Equipment","#FF8A5C"],[3,"Compute","#36D1C4"],[4,"Data","#5AA2FF"],[5,"Integration","#FFC247"],[6,"Applications","#E9C99A"],[7,"Business","#B79BFF"]],Gp={frame:"Power server",chassis:"Blade enclosure",phost:"Physical equipment",host:"Device",lpar:"AIX partition",vm:"Virtual server",cloud_resource:"Cloud server",serverless:"Function",database:"Data store",middleware:"Integration service",queue:"Event or message service",cloud_service:"Platform service"},mo={release:"Stop",retain:"Keep",tbc:"To decide",migrate:"Move",gone:"Gone"};Te.forEach(n=>{let e=ut[n.site];n.country=ei[e.country]||e.country||"\u2014",n.siteName=e.name,n.layerName="L"+n.L+" "+js[n.L-1][1],n.typeLabel=Gp[n.t]||n.t,n.decLabel=mo[n.dec]||n.dec,n.trN=n.tr?n.tr:"No change planned";let t=(n.env||"").toLowerCase();n.envN=t?/dr|standby/.test(t)?"DR":/prod|prd/.test(t)&&!/non|pre|pp/.test(t)?"Prod":/uat/.test(t)?"UAT":/dev/.test(t)?"Dev":/test|sit/.test(t)?"Test / SIT":/pre|ppd/.test(t)?"Pre-prod":/non/.test(t)?"Non-prod":n.env.slice(0,18):"Unspecified",n.critN=/very/i.test(n.crit||"")?"Very critical":/non/i.test(n.crit||"")?"Non-critical":/crit/i.test(n.crit||"")?"Critical":/med/i.test(n.crit||"")?"Medium":"Unspecified",n.bizN=n.biz||"Unspecified",n.appNames=(n.apps||[]).map(s=>Pe[s].n);let i=n.host!=null?Te[n.host]:null;i&&(n.grp=i.grp,n.biz||(n.bizN=i.bizN))});function Bu(n){return n?Ri[n]?Ri[n].name:n[0]==="A"?Pe[+n.slice(1)].n:n.replace(/^U:/,"")+" (unmapped)":""}Te.forEach(n=>{if(!n.tr){let e=(n.apps||[]).map(t=>Pe[t].tr).filter(Boolean).sort();e.length&&(n.trN=e[0]+" (with its application)")}});Te.forEach(n=>{n.grpName=n.L>=3&&n.L<=5?Bu(n.grp):"Hardware"});Pe.forEach((n,e)=>{n.i=e,n.nodes=[],n.ph=/^\[.*\]$/.test(n.n.trim())});Te.forEach(n=>{n.apps&&(n.apps=n.apps.filter(e=>!Pe[e].ph))});Te.forEach(n=>n.appNames=(n.apps||[]).map(e=>Pe[e].n));Te.forEach(n=>{n.L===3&&n.grp&&n.grp[0]==="A"&&Pe[+n.grp.slice(1)].ph&&(n.grp=n.apps.length?"A"+n.apps[0]:"U:"+(n.appc&&!/^\[/.test(n.appc)?n.appc:n.role||"Unmapped").slice(0,40))});Te.forEach(n=>{n.host!=null&&(n.grp=Te[n.host].grp)});Te.forEach(n=>{n.grpName=n.L>=3&&n.L<=5?Bu(n.grp):"Hardware"});Te.forEach(n=>(n.apps||[]).forEach(e=>Pe[e].nodes.push(n.i)));var na=864e5,Nn=n=>Date.parse(n+"T00:00:00Z"),Zt=xn,ec=Nn("2023-10-01"),tc=Nn("2028-12-31");function Wp(n,e){return n.born>e?"future":n.died&&n.died<=e?"gone":n.died&&Nn(n.died)-Nn(e)<=120*na?"ending":"live"}function go(n,e){return n.died&&n.died<=e?"gone":n.died&&Nn(n.died)-Nn(e)<=120*na?"ending":"live"}var It=n=>new Date(Nn(n)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),fc=n=>new Date(n).toISOString().slice(0,10),_t=[];_t.push({d:Ou,title:Qn.baseLabel,kind:"base",note:Qn.baseNote});var nc={};Te.forEach(n=>{if(n.born>Ou&&n.born<xn){let e=n.born;nc[e]=(nc[e]||0)+1}});Object.keys(nc).sort().forEach(n=>_t.push({d:n,title:nc[n]+" new components",kind:"src",note:Qn.commissionNote}));Ie.miles.forEach(n=>{n.d<xn&&n.st==="sourced"&&_t.push({d:n.d,title:n.tx.split("\u2014")[0].trim(),kind:"src",note:n.tx})});_t.push({d:xn,title:Qn.nowLabel,kind:"now",note:Qn.nowNote});var ic={};Ie.miles.forEach(n=>{n.d>xn&&(ic[n.d]=ic[n.d]||[]).push(n)});Object.keys(ic).sort().forEach(n=>{let e=ic[n];_t.push({d:n,title:e.map(t=>t.tx.split(";")[0]).join(" \xB7 ").slice(0,120),kind:e.some(t=>t.st==="sourced")?"src":"prop",note:e.map(t=>t.tx).join(" | ")})});Te.forEach(n=>{n.died&&n.died>xn&&!_t.find(e=>e.d===n.died)&&_t.push({d:n.died,title:"Old equipment stops",kind:"prop",note:n.dsrc})});_t.sort((n,e)=>n.d<e.d?-1:1);for(let n=_t.length-1;n>0;n--)_t[n].d===_t[n-1].d&&(_t[n-1].title+=" \xB7 "+_t[n].title,_t[n].kind==="now"&&(_t[n-1].kind="now"),_t.splice(n,1));function mE(n,e){let t={live:0,phys:0,virt:0,cloud:0,db:0,ending:0,gone:0,born:0,died:0,apps:0,appsGone:0,lpar:0,frames:0};return Te.forEach(i=>{let s=Wp(i,n);i.L<=3?((s==="live"||s==="ending")&&(t.live++,i.L===2?t.phys++:i.t==="cloud_resource"?t.cloud++:t.virt++,i.t==="lpar"&&t.lpar++,i.t==="frame"&&t.frames++),s==="ending"&&t.ending++,e&&(i.born>e&&i.born<=n&&t.born++,i.died&&i.died>e&&i.died<=n&&t.died++)):i.L===4&&(s==="live"||s==="ending")&&t.db++}),Pe.forEach(i=>{if(!i.nodes.length&&!i.died)return;go(i,n)!=="gone"?t.apps++:t.appsGone++}),t}var pc=[["layerName","Layer"],["bizN","Business"],["decLabel","Decision"],["tstate","Status on this date"],["envN","Environment"],["typeLabel","Type"],["siteName","Site"],["trN","Change step"],["grpName","Application"]],gE={live:"In use",ending:"Stops in 120 days",gone:"Stopped",future:"Planned"},kn={};pc.forEach(([n])=>kn[n]=new Set);var sc="";function $p(){Te.forEach(n=>{n._st=Wp(n,Zt),n.tstate=gE[n._st]})}$p();var mc=n=>{for(let[e]of pc)if(kn[e].size&&!kn[e].has(n[e]))return!1;if(sc){let e=(n.n+" "+(n.ip||"")+" "+(n.appc||"")+" "+n.appNames.join(" ")+" "+(n.os||"")+" "+(n.model||"")+" "+(n.sn||"")+" "+n.grpName+" "+(n.cl||"")+" "+n.siteName+" "+(n.ver||"")).toLowerCase();for(let t of sc.split(/\s+/))if(t&&!e.includes(t))return!1}return!0},ds=Te.map(mc),Fu=!0,Xe={orange:16747100,gold:15321498,teal:3592644,blue:5939967,purple:12033023,red:16733288,green:6022042,amber:16761415,pink:16736162,grey:8358560,dim:3817808},oo={dec:{label:"Decision",key:n=>n.decLabel,map:{Keep:Xe.green,Move:Xe.blue,Stop:Xe.red}},time:{label:"Status at date",key:n=>n.tstate,map:{"In use":Xe.teal,"Stops in 120 days":Xe.amber,Stopped:Xe.red,Planned:Xe.dim}},layer:{label:"Layer",key:n=>n.layerName,map:Object.fromEntries(js.map(n=>["L"+n[0]+" "+n[1],parseInt(n[2].slice(1),16)]))},env:{label:"Environment",key:n=>n.envN,map:{Prod:Xe.orange,DR:Xe.purple,UAT:Xe.green,Dev:Xe.blue}},biz:{label:"Business",key:n=>n.bizN,map:Object.fromEntries(Object.entries(Ie.BU||{}).map(([n,e])=>[n,parseInt(e.slice(1),16)]).concat([["Unspecified",8358560]]))}},gc="biz",Gs=n=>{let e=oo[gc];return e.map[e.key(n)]??Xe.grey},gs=n=>"#"+n.toString(16).padStart(6,"0"),rc=n=>({release:Xe.red,retain:Xe.green,migrate:Xe.blue})[n.dec]??Xe.gold,yE=document.getElementById("stage"),Vt=new Ua({antialias:!Gn,powerPreference:"high-performance"});Vt.setPixelRatio(Math.min(devicePixelRatio,Gn?1.4:1.75));Vt.setSize(innerWidth,innerHeight);Vt.toneMapping=Za;Vt.toneMappingExposure=1.05;Vt.shadowMap.enabled=!0;yE.appendChild(Vt.domElement);var zu=new Yl({element:document.getElementById("labels")});zu.setSize(innerWidth,innerHeight);var Ve=new rn(45,innerWidth/innerHeight,.05,6e3),Ce=new kl(Ve,Vt.domElement);Ce.enableDamping=!0;Ce.dampingFactor=.07;Ce.zoomToCursor=!0;var xE=new Or(Vt),wi=xE.fromScene(new ql,.04).texture,Zs=new Wl(Vt),sn=new $l(new hi,Ve);Zs.addPass(sn);var jt=new Xr(new ne(innerWidth,innerHeight),.8,.4,.45);Zs.addPass(jt);Zs.addPass(new Xl);addEventListener("resize",()=>{Ve.aspect=innerWidth/innerHeight,Ve.updateProjectionMatrix(),Vt.setSize(innerWidth,innerHeight),Zs.setSize(innerWidth,innerHeight),zu.setSize(innerWidth,innerHeight),window.tmResize&&tmResize()});var vE=new Wr,yt=0,Ws=[];function Un(n,e,t){Ws.push({t0:yt,dur:n,fn:e,done:t})}var hn=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function qt(n,e,t,i){let s=document.createElement("div");s.className="lbl "+e,s.innerHTML=n;let r=new Ka(s);return r.position.copy(i||new E),t.add(r),r}var yc=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ei(n)})(),ti=class{constructor(e,t){this.paths=[],this.geo=new pt,this.size=t,this.scene=e}add(e,t,i=3,s=.25,r=1,a=null){for(let o=0;o<i;o++)this.paths.push({curve:e,c:new pe(t),t:Math.random(),sp:s*(.7+Math.random()*.6)/r,dim:!1,tag:a})}build(){let e=Math.max(1,this.paths.length);this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.geo.setAttribute("position",new tn(this.pos,3)),this.geo.setAttribute("color",new tn(this.col,3)),this.pts=new Br(this.geo,new Ds({size:this.size,map:yc,vertexColors:!0,transparent:!0,depthWrite:!1,blending:kt,toneMapped:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}update(e){let t=new E;this.paths.forEach((i,s)=>{i.t=(i.t+e*i.sp)%1,i.curve.getPointAt(i.t,t),this.pos[s*3]=t.x,this.pos[s*3+1]=t.y,this.pos[s*3+2]=t.z;let r=i.dim?0:2.2;this.col[s*3]=i.c.r*r,this.col[s*3+1]=i.c.g*r,this.col[s*3+2]=i.c.b*r}),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},P=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);Te.forEach(n=>{n.make="Unspecified"});var bt=100,Ot=new hi;Ot.background=new pe(461602);var ni=(n,e,t=bt)=>{let i=(90-n)*Math.PI/180,s=(e+180)*Math.PI/180;return new E(-t*Math.sin(i)*Math.cos(s),t*Math.cos(i),t*Math.sin(i)*Math.sin(s))};{let e=new Float32Array(18e3);for(let i=0;i<6e3;i++){let s=new E().randomDirection().multiplyScalar(1400+Math.random()*1600);e.set([s.x,s.y,s.z],i*3)}let t=new pt;t.setAttribute("position",new tn(e,3)),Ot.add(new Br(t,new Ds({size:2.2,color:11188479,map:yc,transparent:!0,depthWrite:!1})))}Ot.add(new qa(3820138,1.2));var Xp=new Gr(16773597,2.4);Xp.position.set(-300,200,400);Ot.add(Xp);var yo=document.createElement("canvas");yo.width=4096;yo.height=2048;var Rt=yo.getContext("2d");{let n=Rt.createLinearGradient(0,0,0,2048);n.addColorStop(0,"#0a1238"),n.addColorStop(.5,"#0f1a50"),n.addColorStop(1,"#0a1238"),Rt.fillStyle=n,Rt.fillRect(0,0,4096,2048),Rt.strokeStyle="rgba(120,160,220,.08)",Rt.lineWidth=1.5;for(let s=-180;s<=180;s+=15){let r=(s+180)/360*4096;Rt.beginPath(),Rt.moveTo(r,0),Rt.lineTo(r,2048),Rt.stroke()}for(let s=-75;s<=75;s+=15){let r=(90-s)/180*2048;Rt.beginPath(),Rt.moveTo(0,r),Rt.lineTo(4096,r),Rt.stroke()}let e=([s,r])=>[(s+180)/360*4096,(90-r)/180*2048];Rt.beginPath(),Ie.world.forEach(([s,r])=>r.forEach(a=>a.forEach(o=>{let l=null;o.forEach((h,c)=>{let[f,d]=e(h);c===0||Math.abs(f-l)>2e3?Rt.moveTo(f,d):Rt.lineTo(f,d),l=f})})));let i=Rt.createLinearGradient(0,0,0,2048);i.addColorStop(0,"#2c3a86"),i.addColorStop(.42,"#3a4aa6"),i.addColorStop(.5,"#4353b4"),i.addColorStop(.6,"#3a4aa6"),i.addColorStop(1,"#2c3a86"),Rt.fillStyle=i,Rt.fill("evenodd"),qp=Rt.getImageData(0,0,4096,2048).data,Rt.strokeStyle="rgba(150,170,255,.45)",Rt.lineWidth=1.6,Rt.stroke()}var qp,ku=new Ei(yo);ku.colorSpace=At;ku.anisotropy=8;var xc=document.createElement("canvas");xc.width=2048;xc.height=1024;{let n=xc.getContext("2d");n.drawImage(yo,0,0,2048,1024),n.globalCompositeOperation="multiply",n.fillStyle="#8f9ce0",n.fillRect(0,0,2048,1024)}var Yp=new fe(new Sn(bt,160,120),new gt({map:ku,roughness:.82,metalness:.1,emissive:16777215,emissiveMap:new Ei(xc),emissiveIntensity:.32}));Ot.add(Yp);Ot.add(new fe(new Sn(bt*1.12,96,64),new Ut({transparent:!0,side:Gt,blending:kt,depthWrite:!1,vertexShader:"varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vP=mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vN;varying vec3 vP;void main(){float d=-dot(vN,normalize(-vP));float i=pow(clamp(d*2.2,0.,1.),4.0);gl_FragColor=vec4(mix(vec3(0.42,0.5,1.0),vec3(1.0,0.62,0.3),0.2)*i*0.34,1.);}"})));{let n=[];for(let t=-84;t<=84;t+=.9){let i=.9/Math.max(.2,Math.cos(t*Math.PI/180));for(let s=-180;s<180;s+=i){let r=(s+180)/360*4096|0,o=(((90-t)/180*2048|0)*4096+r)*4;if(qp[o]>36){let l=ni(t,s,bt+.25);n.push(l.x,l.y,l.z)}}}let e=new pt;e.setAttribute("position",new We(n,3)),Ot.add(new Br(e,new Ds({size:.55,color:12569343,map:yc,transparent:!0,opacity:.55,depthWrite:!1,blending:kt})))}var jp=new Nt;Ot.add(jp);var Zp=new Nt;Ot.add(Zp);var $s=new ti(Ot,1.4),_E={dc:Xe.orange,dr:Xe.purple,store:Xe.gold,warehouse:Xe.teal,office:Xe.blue,plant:Xe.green,cloud:10474751},ys={},EE=new Us(.6,.75,48);Object.values(ut).forEach(n=>{let e=ni(n.lat,n.lon,1),t=ni(n.lat,n.lon,bt+.05),i=new Nt;i.position.copy(t),i.lookAt(t.clone().multiplyScalar(2)),jp.add(i);let s=_E[n.kind]||Xe.blue,r=new fe(new Xt(.09,.09,1,10,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new Oe({color:s,transparent:!0,opacity:.85,toneMapped:!1}));i.add(r);let a=new wl(new Ba({map:yc,color:s,transparent:!0,depthWrite:!1,blending:kt,toneMapped:!1}));i.add(a);let o=[0,1,2].map(c=>{let f=new fe(EE,new Oe({color:s,transparent:!0,side:zt,depthWrite:!1,toneMapped:!1}));return f.userData.ph=c/3,i.add(f),f}),l=new fe(new Sn(1,8,8),new Oe({visible:!1}));l.userData.site=n.id,i.add(l);let h=qt(`${P(Gn?n.short:n.name)}<em>0</em>`,"site",i,new E(0,0,1));h.center.set(...{DXB1:[-.06,.9],AUH1:[-.06,-.35],MEC1:[1.06,-.7],RUH1:[1.06,.6],LON1:[1.06,1.1],FRA1:[1.06,-.5],EUC1:[-.06,.9],SAAS:[.6,2.1],SIN1:[.5,1.4]}[n.id]||[.5,.5]),h.element.addEventListener("click",()=>Cn(n.id)),ys[n.id]={st:n,g:i,beam:r,head:a,rings:o,hit:l,lb:h,n:e,col:s,count:0,h:1}});var wu=ni(ut[ta].lat,ut[Ie.HO||ta].lon,bt),Jp=[];Object.values(ut).forEach(n=>{if(n.id===ta)return;let e=ni(n.lat,n.lon,bt),t=wu.distanceTo(e);if(t<.05)return;let i=wu.clone().add(e).multiplyScalar(.5).normalize().multiplyScalar(bt+Math.max(1.2,t*.32)),s=new Dn(wu.clone().multiplyScalar(1.002),i,e.clone().multiplyScalar(1.002)),r=n.kind==="dr"?Xe.purple:n.kind==="cloud"?10474751:n.country==="AE"?Xe.orange:Xe.gold,a=n.kind==="dr"||n.kind==="cloud"?.05:.022,o=new fe(new on(s,48,a,6),new Oe({color:r,transparent:!0,opacity:.55,toneMapped:!1,blending:kt,depthWrite:!1}));Zp.add(o);let l=$s.paths.length;$s.add(s,r,n.kind==="dr"||n.kind==="cloud"?6:2,.4,Math.max(.4,t/10)),Jp.push({st:n,line:o,pk:l,n:$s.paths.length-l})});$s.build();function Hu(){let n={};Te.forEach((e,t)=>{ds[t]&&e.L<=3&&(e._st==="live"||e._st==="ending")&&(n[e.site]=(n[e.site]||0)+1)}),Object.values(ys).forEach(e=>{e.count=n[e.st.id]||0,e.lb.element.querySelector("em").textContent=e.count;let t=e.count>0;e.beam.material.opacity=t?.9:.12,e.head.material.opacity=t?1:.15,e.rings.forEach(i=>i.visible=t),e.h=t?1.2+Math.log2(e.count+1)*1.6:.6}),Jp.forEach(e=>{let t=(n[e.st.id]||0)>0;e.line.material.opacity=t?.55:.04;for(let i=0;i<e.n;i++)$s.paths[e.pk+i].dim=!t})}var Dp=null;function bE(n){let e=Ve.position.length(),t=ln.clamp((e-bt)/140,.03,1.6),i=Ve.position.clone().normalize();Object.values(ys).forEach(s=>{s.beam.scale.set(t,t,s.h*t*1.4),s.head.position.set(0,0,s.h*t*1.4),s.head.scale.setScalar(t*2.2*(1+.25*Math.sin(yt*4+s.n.x*40))),s.rings.forEach(o=>{let l=(yt*.6+o.userData.ph)%1;o.scale.setScalar(t*(.6+l*3.2)),o.material.opacity=(1-l)*.8}),s.hit.scale.setScalar(t*1.8),s.hit.position.z=s.h*t*.7;let r=s.n.dot(i),a=!0;s.lb.visible=r>.25&&a,s.lb.position.set(0,0,s.h*t*1.4+t*.6)}),$s.update(n),$s.pts.material.size=ln.clamp((e-bt)/50,.25,1.6),Rn.pk.pts&&ca&&(Rn.pk.update(n),Rn.pk.pts.material.size=ln.clamp((e-bt)/44,.3,1.9))}function Vu(n,e,t,i=1.6){let s=ni(n,e,bt+t),r=Ve.position.clone(),a=r.length(),o=s.length(),l=r.clone().normalize(),h=s.clone().normalize();Ce.autoRotate=!1,Un(i,c=>{let f=hn(c),d=l.clone().lerp(h,f).normalize();Ve.position.copy(d.multiplyScalar(ln.lerp(a,o,f))),Ce.target.set(0,0,0)})}function ME(n){let e=Object.values(ut).filter(i=>i.country===n);if(!e.length)return null;let t=new E;return e.forEach(i=>t.add(ni(i.lat,i.lon,1))),t.normalize(),{lat:90-Math.acos(t.y)*180/Math.PI,lon:(Math.atan2(t.z,-t.x)*180/Math.PI-180+540)%360-180,spread:e.length}}var Su={};function Zi(n,e,t,i){if(Su[n])return Su[n];let s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d");i(r,e,t);let a=new Ei(s);return a.colorSpace=At,a.anisotropy=8,Su[n]=a}var Qr={Unspecified:["#17191e","#8fa0c8","SERVER"]};function Gu(n,e,t,i,s,r=3){n.fillStyle="#050607";for(let a=t+r;a<t+s-r;a+=r*2.2)for(let o=e+r+(a/(r*2.2)%2?r:0);o<e+i-r;o+=r*2.4)n.beginPath(),n.arc(o,a,r*.8,0,7),n.fill()}function Np(n,e){let[t,i,s]=Qr[e]||Qr.Unspecified,r={"1u":1,"2u":2,tower:4,s824:4}[n]||2;return Zi("f"+n+e,1024,Math.round(1024*r*.0445/.48),(a,o,l)=>{let h=a.createLinearGradient(0,0,0,l);h.addColorStop(0,"#2a2d33"),h.addColorStop(.5,t),h.addColorStop(1,"#0a0b0d"),a.fillStyle=h,a.fillRect(0,0,o,l),a.fillStyle="#3a3d44",a.fillRect(0,0,34,l),a.fillRect(o-34,0,34,l);let c=n==="1u"?10:n==="2u"?16:8,f=o*.62/(n==="2u"?8:c),d=n==="2u"?l*.42:l*.7;for(let u=0;u<c;u++){let g=n==="2u"?u<8?0:1:0,m=60+(n==="2u"?u%8:u)*f,p=n==="2u"?l*.08+g*(d+l*.04):l*.15;a.fillStyle="#202329",a.fillRect(m,p,f-6,d),a.fillStyle="#0b0c0e";for(let v=0;v<5;v++)a.fillRect(m+6,p+5+v*(d/6),f-18,d/12);a.fillStyle=i,a.fillRect(m+f-14,p+4,4,d*.3)}Gu(a,o*.68,l*.1,o*.22,l*.8,Math.max(2,l/22)),a.fillStyle=i,a.fillRect(o*.92,l*.15,6,l*.7),a.fillStyle="#e9e9ea",a.font=`bold ${Math.min(l*.32,30)}px Arial`,a.fillText(s,o*.7,l*.5+8)})}function Up(){return Zi("flex",1024,10*.0445/.48*1024|0,(n,e,t)=>{n.fillStyle="#101114",n.fillRect(0,0,e,t);let i=(e-60)/7;for(let s=0;s<2;s++)for(let r=0;r<7;r++){let a=30+r*i,o=20+s*(t-40)/2;n.fillStyle="#1c1e22",n.fillRect(a+3,o+3,i-6,(t-40)/2-6),Gu(n,a+10,o+12,i-24,(t-40)/2-70,4),n.fillStyle="#e2231a",n.fillRect(a+10,o+(t-40)/2-40,i*.4,6),n.fillStyle="#ccc",n.font="16px Arial",n.fillText("BLADE",a+12,o+(t-40)/2-16)}})}function wE(){return Zi("sw",1024,95,(n,e,t)=>{n.fillStyle="#16181c",n.fillRect(0,0,e,t);for(let i=0;i<48;i++){let s=60+(i>>1)*34,r=i%2?52:14;n.fillStyle="#050505",n.fillRect(s,r,28,28),n.fillStyle="#3be38a",n.fillRect(s+2,r+2,5,4)}n.fillStyle="#0d7fcf",n.fillRect(e-140,20,110,56),n.fillStyle="#fff",n.font="bold 16px Arial",n.fillText("CORE 100G",e-135,54)})}function SE(){return Zi("pp",1024,95,(n,e,t)=>{n.fillStyle="#202226",n.fillRect(0,0,e,t);for(let i=0;i<24;i++)n.fillStyle="#000",n.fillRect(60+i*38,30,28,30),n.fillStyle=["#3d8bff","#f26b21","#c9a46a","#36d1c4"][i%4],n.fillRect(64+i*38,34,20,8)})}function TE(n){return Zi("fl"+n,512,512,(e,t,i)=>{if(e.fillStyle=n?"#8d939c":"#a7adb5",e.fillRect(0,0,t,i),e.strokeStyle="#5a6068",e.lineWidth=6,e.strokeRect(0,0,t,i),n){e.fillStyle="#3b3f45";for(let s=30;s<i-20;s+=18)for(let r=30;r<t-20;r+=18)e.fillRect(r,s,9,9)}else for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${Math.random()*.06})`,e.fillRect(Math.random()*t,Math.random()*i,3,3)})}function AE(n){return Zi("pl"+n,256,64,(e,t,i)=>{e.fillStyle="#0b1f3a",e.fillRect(0,0,t,i),e.fillStyle="#F26B21",e.fillRect(0,0,8,i),e.fillStyle="#fff",e.font="bold 28px Archivo, Arial",e.fillText(n.slice(0,14),18,42)})}var ks=.6,bi=1.1,pn=2.05,Kn=.0445,jr=.12,Tn={rack:new gt({color:2831720,metalness:.75,roughness:.38,envMap:wi,envMapIntensity:.35}),post:new gt({color:6385856,metalness:.9,roughness:.25,envMap:wi,envMapIntensity:.35}),body:new gt({color:4608652,metalness:.8,roughness:.35,envMap:wi,envMapIntensity:.35}),ghost:new gt({color:1711394,metalness:.4,roughness:.8,transparent:!0,opacity:.18}),glass:new zr({color:7315416,metalness:0,roughness:.05,transparent:!0,opacity:.07,depthWrite:!1,envMap:wi,envMapIntensity:.6}),wall:new gt({color:14275787,roughness:.92}),tray:new gt({color:7169104,metalness:.8,roughness:.4,envMap:wi,envMapIntensity:.35})};function RE(n,e,t,i,s,r){let a=(f,d,u,g,y,m,p)=>{let v=new fe(new ct(f,d,u),new gt({color:g,roughness:.8}));return v.position.set(y,m,p),v.castShadow=v.receiveShadow=!0,n.add(v),v};a(.45,.8,.7,1842464,e+i/2-.5,.4,t-s/2+.6);let o=a(1,.3,.22,15921902,e,r-.45,t-s/2+.12),l=new fe(new an(.9,.06),new Oe({color:5219327,transparent:!0,opacity:.35}));l.position.set(e,r-.58,t-s/2+.235),n.add(l);for(let f=0;f<5;f++)a(.5,.35,.4,11109978,e-i/2+.4+f%3*.52,.18+Math.floor(f/3)*.36,t+s/2-.35);a(1.2,.04,.6,7035461,e+i/2-.75,.75,t+s/2-.4),a(.5,.32,.04,657930,e+i/2-.75,.95,t+s/2-.62),a(.9,2.1,.05,9075300,e-i/2+.03,1.05,t).rotation.y=Math.PI/2;let h=a(.6,.65,.45,1382171,e+i/2-.35,1.7,t+.3),c=new fe(new an(.8,.2),new Oe({map:Zi("sign",512,128,(f,d,u)=>{f.fillStyle="#0b1f3a",f.fillRect(0,0,d,u),f.fillStyle="#F26B21",f.font="bold 44px Archivo, Arial",f.fillText("SERVER ROOM",40,64),f.fillStyle="#E9DFCF",f.font="24px Archivo, Arial",f.fillText("Authorised personnel only",40,104)})}));c.position.set(e,r-.9,t-s/2+.02),n.add(c)}function CE(n,e){let t=new Nt,[i,s]=Qr[e.make]||Qr.Unspecified,r=new gt({map:Zi("tw"+e.make,256,512,(h,c,f)=>{h.fillStyle=i,h.fillRect(0,0,c,f),Gu(h,20,f*.45,c-40,f*.5,4),h.fillStyle="#202329";for(let d=0;d<4;d++)h.fillRect(30,30+d*34,c-60,26);h.fillStyle=s,h.fillRect(20,f*.38,c-40,6),h.fillStyle="#ddd",h.font="bold 28px Arial",h.fillText((Qr[e.make]||Qr.Unspecified)[2],30,f*.34)}),metalness:.5,roughness:.4,envMap:wi,envMapIntensity:.35}),a=new fe(new ct(.2,.44,.55),[Tn.body,Tn.body,Tn.body,Tn.body,r,Tn.body]);a.position.y=.22,a.castShadow=!0,a.userData={rec:e,mats:a.material},t.add(a),n.pick.push(a),n.meshes.push(a),t.updateMatrixWorld(),t.userData.ledLater={s:e};let o=new fe(new ct(.01,.01,.004),new Oe({color:new pe(3924874).multiplyScalar(3),toneMapped:!1}));o.position.set(.06,.4,.277),t.add(o);let l=new fe(new ct(.006,.3,.004),new Oe({toneMapped:!1}));return l.position.set(-.09,.22,.277),l.userData.bar=e,t.add(l),n.towerBars=(n.towerBars||[]).concat(l),t}function eo(n){let e=(n.model||"").toLowerCase();return n.t==="frame"?"s824":/tower/.test(e)?"tower":/1u/.test(e)?"1u":"2u"}var Kp={"1u":1,"2u":2,tower:4,s824:4},ee=null,ac={dc:1.35,small:1.25};function PE(n,e){let t=[],i=(d,u,g,y,m={})=>{let p={key:d,label:u,cat:g,slots:y,...m};return t.push(p),p},s=n.filter(d=>d.L===2);s.filter(d=>d.t==="frame"&&eo(d)==="s824").forEach(d=>i("F"+d.i,d.n,"frame",[],{frame:d}));let r=s.filter(d=>d.t==="chassis"||d.t==="frame"&&!eo(d)==="s824");for(let d=0;d<r.length;d+=3)i("CH"+d,"Blade enclosures","virt",r.slice(d,d+3).map(u=>({r:u,form:"chassis"})));let a=s.filter(d=>d.t==="phost"),o=e?a.filter(d=>eo(d)==="tower"):[],l=a.filter(d=>!o.includes(d)),h={};l.forEach(d=>{let u=/firewall|router/i.test(d.n)?"Network and firewalls":/storage|backup|vault/i.test(d.n)?"Storage and backup":/key safe/i.test(d.n)?"Key safes":"Servers";(h[u]=h[u]||[]).push(d)}),Object.entries(h).forEach(([d,u])=>{let g=null,y=0;u.forEach(m=>{let p=eo(m),v=Kp[p]||2;(!g||y+v>36)&&(g=i("P"+d+t.length,d,"rack",[]),y=0),g.slots.push({r:m,form:p}),y+=v})});let c=n.filter(d=>d.L===3&&d.par==null&&d.t!=="cloud_resource").length,f=Math.min(e?1:8,Math.ceil(c/45));for(let d=0;d<f;d++)i("V"+d,"Devices at this site","farm",[]);return{racks:t,towers:o}}function Qp(n){let e=ut[n],t=Te.filter(w=>w.site===n),i=e.kind==="cloud",s=t.filter(w=>w.L<=3).length>60||e.kind==="dc"||e.kind==="dr",r=new hi;r.background=new pe(527654),r.fog=new Oa(527654,s?.018:.03);let a={scene:r,id:n,st:e,list:t,pick:[],meshes:[],leds:[],ledsMeta:[],bars:[],packets:new ti(r,.07),linkPk:null,rackPos:{},isCloud:i,big:s,layerObjs:{},labelsByLayer:{},gap:s?ac.dc:ac.small,anchors:{},groups:[],appObjs:[],buObjs:[],dbRecs:[],mwRecs:[]};for(let w=1;w<=7;w++)a.layerObjs[w]=new Nt,r.add(a.layerObjs[w]);let o=i?{racks:[],towers:[]}:PE(t,!s),l=o.racks,h=s?Math.min(12,Math.max(6,Math.ceil(Math.sqrt(l.length*2.2)))):Math.max(3,Math.min(6,l.length+1)),c=cn.hw,f=ks+(c-1)*.7;a.PX=f;let d=Math.max(1,Math.ceil(Math.max(1,l.length)/h)),u=[],g=0;for(let w=0;w<d;w++)u.push(g),g+=bi+(w%2===0?1.4:1.2)*c;let y={};t.filter(w=>w.L===3).forEach(w=>(y[w.grp]=y[w.grp]||[]).push(w));let m=t.filter(w=>(w.L===4||w.L===5)&&w.host==null);m.forEach(w=>{let C=w.grp||"U:"+(w.appNames[0]||"Shared services");w.grp=C,y[C]||(y[C]=[])});let p=Object.keys(y),v=Math.ceil(Math.sqrt(p.length))*1.6,x=h*f/2-f/2,b=(u[0]+u[d-1])/2,L=Math.max(h*f+(s?6:3.2),v+2,s?10:6),S=Math.max(g+(s?5:3),v+2,s?7.5:5);o.towers.length&&(S+=Math.ceil(o.towers.length/8)*.7+.6,b+=.35),a.W=L,a.D=S,a.cx=x,a.cz=b;let I=a.layerObjs[1];if(i){let w=new fe(new Ns(Math.max(L,S)*.55,96).rotateX(-Math.PI/2),new gt({color:727603,emissive:863317,emissiveIntensity:.6,metalness:.4,roughness:.5}));w.position.set(x,0,b),I.add(w);let C=new Ul(Math.max(L,S)*.55,16,8,64,4033535,1916014);C.position.set(x,.01,b),I.add(C),qt("The provider runs the buildings and the equipment","layer",I,new E(x,.2,b+Math.max(L,S)*.5))}else{let w=TE(!1).clone();w.needsUpdate=!0,w.wrapS=w.wrapT=Pa,w.repeat.set(L/.6,S/.6);let C=new fe(new an(L,S).rotateX(-Math.PI/2),new gt({map:w,roughness:.55,metalness:.25,envMap:wi,envMapIntensity:.35,color:4872348}));C.position.set(x,0,b),C.receiveShadow=!0,I.add(C);let j=new gt({color:1844832,roughness:.9,transparent:!0,opacity:.6,side:zt}),X=s?2.9:2.6;[[0,S/2,Math.PI,L],[0,-S/2,0,L],[L/2,0,-Math.PI/2,S],[-L/2,0,Math.PI/2,S]].forEach(([Z,Q,Ee,we],T)=>{if(T===0)return;let _=new fe(new an(we,X),j);_.position.set(x+Z,X/2,b+Q),_.rotation.y=Ee,I.add(_)}),s||RE(I,x,b,L,S,X)}r.add(new Xa(14674175,1777447,.55));for(let w=-L/2+L/6;w<L/2;w+=L/3)for(let C=-S/2+S/4;C<S/2;C+=S/2){let j=new Vr(13623551,s?9:5,s?14:9,1.6);j.position.set(x+w,3.4,b+C),r.add(j)}let O=new Gr(16777215,.7);O.position.set(x+4,12,b+6),O.castShadow=!0,O.shadow.mapSize.set(2048,2048),Object.assign(O.shadow.camera,{left:-L/2,right:L/2,top:S/2,bottom:-S/2,near:1,far:40}),O.target.position.set(x,0,b),r.add(O,O.target);let M=a.layerObjs[2],A=[];for(let w=0;w<d;w++)for(let C=0;C<h;C++)A.push([w,C]);let B=[];l.forEach((w,C)=>{let[j,X]=A[C],Z=new Nt,Q=j%2===0?1:-1;Z.position.set(X*f,0,u[j]),Z.rotation.y=Q>0?0:Math.PI,M.add(Z),Z.updateMatrixWorld(),DE(a,Z,w);let Ee=new E(X*f,pn,u[j]);a.rackPos[w.key]=Ee,w.cat==="farm"&&B.push(Ee),w.frame&&(a.anchors[w.frame.i]=Ee),w.slots.forEach(T=>{T.r&&(a.anchors[T.r.i]=Ee)});let we=qt(P(w.label),w.cat==="frame"?"frame":"rack",Z,new E(0,pn+.16,0));(a.labelsByLayer[2]=a.labelsByLayer[2]||[]).push(we)}),o.towers.forEach((w,C)=>{let j=CE(a,w),X=Math.min(8,o.towers.length);j.position.set(x+(C%8-(X-1)/2)*.3*c,0,(u[d-1]||0)+bi/2+1+Math.floor(C/8)*.7*c),M.add(j),a.anchors[w.i]=j.position.clone().setY(.45)}),o.towers.length&&(a.labelsByLayer[2]=a.labelsByLayer[2]||[]).push(qt("Back-office tower servers \xB7 "+o.towers.length,"rack",M,new E(x,.75,(u[d-1]||0)+bi/2+1)));let F=p.map(w=>{let C=y[w],j=0,X=0,Z=0;return C.forEach(Q=>{let Ee=Q.par!=null?a.anchors[Q.par]:null;Ee&&(j+=Ee.x,X+=Ee.z,Z++)}),{key:w,name:Bu(w),nodes:C,ax:Z?j/Z:x,az:Z?X/Z:b,hasPar:Z>0}}).sort((w,C)=>w.ax-C.ax||C.nodes.length-w.nodes.length);F.forEach(w=>w.fam=NE(w));{let w={};F.forEach(j=>{(w[j.fam]=w[j.fam]||[]).push(j)});let C=Object.keys(w).sort((j,X)=>{let Z=Q=>w[Q].reduce((Ee,we)=>Ee+we.ax,0)/w[Q].length;return Z(j)-Z(X)});F.sort((j,X)=>C.indexOf(j.fam)-C.indexOf(X.fam)||X.nodes.length-j.nodes.length)}let se=Math.max(1,Math.ceil(Math.sqrt(F.length*(L/S)))),U=Math.ceil(F.length/se),k=(L-1.2)/se,q=(S-1.2)/Math.max(1,U);F.forEach((w,C)=>{let j=C%se,X=Math.floor(C/se);w.x=x-L/2+.6+k*(j+.5),w.z=b-S/2+.6+q*(X+.5),w.cell=Math.min(k,q)}),a.groups=F,F.forEach((w,C)=>{w.down=[];let j=new Set;w.nodes.forEach(X=>{let Z=X.par!=null?a.anchors[X.par]:null;if(!Z&&B.length&&(Z=B[C%B.length]),Z){let Q=Z.x.toFixed(2)+Z.z.toFixed(2);j.has(Q)||(j.add(Q),w.down.push(Z))}})});let J=[],K=[];F.forEach(w=>{w.i0=J.length,w.e=0,w.et=0;let C=w.nodes.length,j=Math.min(.2,w.cell*.8/Math.max(2,Math.ceil(Math.sqrt(C)))),X=Math.ceil(Math.sqrt(C));w.nodes.slice().sort((Z,Q)=>Z.t<Q.t?-1:1).forEach((Z,Q)=>{J.push(Z),K.push(new E(w.x+(Q%X-(X-1)/2)*j,0,w.z+(Math.floor(Q/X)-(Math.ceil(C/X)-1)/2)*j))}),w.sp=j,w.rad=Math.max(.25,j*X*.75)});{let w={};F.forEach(C=>{(w[C.fam]=w[C.fam]||[]).push(C)}),a.fams=Object.entries(w).map(([C,j])=>{let X=0,Z=0;j.forEach(_=>{X+=_.x,Z+=_.z}),X/=j.length,Z/=j.length;let Q=0;j.forEach(_=>Q=Math.max(Q,Math.hypot(_.x-X,_.z-Z)+_.cell*.45));let Ee={name:C,gs:j,x:X,z:Z,r:Q,size:j.reduce((_,H)=>_+H.nodes.length,0)},we=j.reduce((_,H)=>_+Math.max(.5,H.rad*2+.4),0);Ee.R2=Math.max(1.1,we/(2*Math.PI));let T=0;return j.slice().sort((_,H)=>H.nodes.length-_.nodes.length).forEach(_=>{let H=Math.max(.5,_.rad*2+.4),ce=(T+H/2)/we*Math.PI*2;T+=H,_.fx2=X+Math.cos(ce)*(j.length>1?Ee.R2:0),_.fz2=Z+Math.sin(ce)*(j.length>1?Ee.R2:0)}),j.forEach(_=>{_.f=Ee,_.fe=0,_.fet=0}),Ee}).sort((C,j)=>j.size-C.size)}F.forEach(w=>{w.i1=w.i0+w.nodes.length,w.size=w.nodes.length}),a.comp={recs:J,pos:K,home:K.map(w=>w.clone()),grp:[]},F.forEach(w=>{for(let C=w.i0;C<w.i1;C++)a.comp.grp[C]=w}),F.forEach(w=>{let C=[];for(let Q=w.i0;Q<w.i1;Q++)C.push(Q);C.sort((Q,Ee)=>J[Q].t+J[Q].n<J[Ee].t+J[Ee].n?-1:1),w.exp=[];let j=0,X=0,Z=.42;for(;X<C.length;){let Q=Math.max(6,Math.floor(2*Math.PI*Z/.26));for(let Ee=0;Ee<Q&&X<C.length;Ee++,X++){let we=Ee/Math.min(Q,C.length-X+Ee)*Math.PI*2+j*.3;w.exp[C[X]-w.i0]=new E(w.x+Math.cos(we)*Z,.55+j*.08,w.z+Math.sin(we)*Z)}j++,Z+=.3}w.expR=Z}),F.forEach(w=>{w.dbs=[],w.mws=[],w.nodes.forEach(C=>{(C.dbs||[]).forEach(j=>w.dbs.push(Te[j])),(C.mw||[]).forEach(j=>w.mws.push(Te[j]))}),m.forEach(C=>{C.grp===w.key&&(C.L===4?w.dbs:w.mws).push(C)})});let Y=[],re=[],le=[],Me=[];F.forEach(w=>{let C=w.dbs.length;w.dbs.forEach((X,Z)=>{let Q=Z/C*Math.PI*2,Ee=C<2?0:Math.min(w.cell*.38,.12+C*.03);Y.push(X),re.push(new E(w.x+Math.cos(Q)*Ee,0,w.z+Math.sin(Q)*Ee))});let j=w.mws.length;w.mws.forEach((X,Z)=>{let Q=Z/j*Math.PI*2,Ee=j<2?0:.25;le.push(X),Me.push(new E(w.x+Math.cos(Q)*Ee,0,w.z+Math.sin(Q)*Ee))})}),a.db={recs:Y,pos:re},a.mw={recs:le,pos:Me};let $={};F.forEach(w=>{let C=new Set;w.nodes.forEach(j=>(j.apps||[]).forEach(X=>C.add(X))),w.dbs.forEach(j=>(j.apps||[]).forEach(X=>C.add(X))),w.apps=[...C],C.forEach(j=>{($[j]=$[j]||[]).push(w)})});let te=Object.entries($).map(([w,C])=>{let j=Pe[+w],X=0,Z=0;return C.forEach(Q=>{X+=Q.x,Z+=Q.z}),{A:j,gs:C,x:X/C.length,z:Z/C.length}});for(let w=0;w<60;w++)for(let C=0;C<te.length;C++)for(let j=C+1;j<te.length;j++){let X=te[C],Z=te[j],Q=Z.x-X.x,Ee=Z.z-X.z,we=Math.hypot(Q,Ee)||.01,T=s?.95:.8;if(we<T){let _=(T-we)/2;Q/=we,Ee/=we,X.x-=Q*_,X.z-=Ee*_,Z.x+=Q*_,Z.z+=Ee*_}}te.forEach(w=>{w.x=ln.clamp(w.x,x-L/2+.4,x+L/2-.4),w.z=ln.clamp(w.z,b-S/2+.4,b+S/2-.4)}),a.apps=te;let _e={};te.forEach(w=>{let C=w.A.bu[0]||"Shared by everyone";(_e[C]=_e[C]||[]).push(w)}),a.bus=Object.entries(_e).map(([w,C])=>{let j=0,X=0;return C.forEach(Z=>{j+=Z.x,X+=Z.z}),{name:w,as:C,x:j/C.length,z:X/C.length}});for(let w=0;w<40;w++)for(let C=0;C<a.bus.length;C++)for(let j=C+1;j<a.bus.length;j++){let X=a.bus[C],Z=a.bus[j],Q=Z.x-X.x,Ee=Z.z-X.z,we=Math.hypot(Q,Ee)||.01;if(we<2.2){let T=(2.2-we)/2;Q/=we,Ee/=we,X.x-=Q*T,X.z-=Ee*T,Z.x+=Q*T,Z.z+=Ee*T}}if(J.length){let w=new Vi(new ct(.12,.12,.12),new Oe({toneMapped:!1,transparent:!0,opacity:.95}),J.length);w.userData.recs=J,w.frustumCulled=!1,a.layerObjs[3].add(w),a.compMesh=w,a.pick.push(w);let C=new Vi(new ct(.136,.136,.136),new Oe({color:16777215,wireframe:!0,transparent:!0,opacity:.16,toneMapped:!1}),J.length);C.frustumCulled=!1,a.layerObjs[3].add(C),a.compEdge=C}if(Y.length){let w=new Vi(new Xt(.06,.06,.13,20),new gt({metalness:.6,roughness:.25,envMap:wi,emissive:731738,emissiveIntensity:.8}),Y.length);w.userData.recs=Y,w.frustumCulled=!1,a.layerObjs[4].add(w),a.dbMesh=w,a.pick.push(w)}if(le.length){let w=new Vi(new di(.12,.025,10,32).rotateX(Math.PI/2),new Oe({toneMapped:!1}),le.length);w.userData.recs=le,w.frustumCulled=!1,a.layerObjs[5].add(w),a.mwMesh=w,a.pick.push(w)}F.forEach(w=>{let j=!!Ri[w.key]?Xe.orange:w.key[0]==="U"?Xe.grey:Xe.teal;w.disc=new fe(new Ns(w.rad+.06,40).rotateX(-Math.PI/2),new Oe({color:j,transparent:!0,opacity:.16,blending:kt,depthWrite:!1,toneMapped:!1})),w.ring=new fe(new Us(w.rad+.04,w.rad+.08,48).rotateX(-Math.PI/2),new Oe({color:j,transparent:!0,opacity:.75,side:zt,toneMapped:!1})),w.disc.userData.group=w,a.layerObjs[3].add(w.disc,w.ring),a.pick.push(w.disc),w.lbl=qt(P(w.name.length>46?w.name.slice(0,44)+"\u2026":w.name)+" \xB7 "+w.nodes.length,"grp",a.layerObjs[3],new E),w.lbl.element.addEventListener("click",()=>Qs(w)),w.lbl.userData.hideFn=()=>w.hide,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.lbl)}),a.fams.forEach(w=>{w.gs.length<2||(w.ring=new fe(new Us(w.r,w.r+.05,96).rotateX(-Math.PI/2),new Oe({color:Xe.gold,transparent:!0,opacity:.55,side:zt,toneMapped:!1,depthWrite:!1})),w.floor=new fe(new Ns(w.r,64).rotateX(-Math.PI/2),new Oe({color:Xe.gold,transparent:!0,opacity:.05,depthWrite:!1,blending:kt})),w.floor.userData.fam=w,a.layerObjs[3].add(w.ring,w.floor),a.pick.push(w.floor),w.lbl=qt(`\u25C6 ${P(w.name)} <span style="opacity:.75">\xB7 ${w.gs.length} groups \xB7 ${w.size}</span>`,"fam",a.layerObjs[3],new E),w.lbl.element.addEventListener("click",()=>ir(w)),w.lbl.userData.hideFn=()=>!0,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.lbl))});let De=Math.max(1,...F.map(w=>w.size)),Le=w=>{let C=Math.min(1,Math.log2(w+1)/Math.log2(De+1));return new pe().setHSL(.5-.39*C,.85,.6)};F.forEach(w=>{if(w.size<3)return;let C=Le(w.size);w.dome=new fe(new Sn(w.rad+.1,40,20,0,Math.PI*2,0,Math.PI/2),new zr({color:C,emissive:C,emissiveIntensity:.25,transparent:!0,opacity:.16,roughness:.1,metalness:0,clearcoat:1,side:zt,depthWrite:!1})),w.dome.userData.group=w,a.layerObjs[3].add(w.dome),a.pick.push(w.dome),w.badge=qt(`<b>${w.size}</b>`,"badge",a.layerObjs[3],new E),w.badge.element.style.background=`#${C.getHexString()}`,w.badge.element.addEventListener("click",()=>Qs(w)),w.badge.userData.hideFn=()=>w.hide,(a.labelsByLayer[3]=a.labelsByLayer[3]||[]).push(w.badge)});{let w=document.createElement("canvas");w.width=w.height=1024;let C=w.getContext("2d");C.globalCompositeOperation="lighter",F.forEach(X=>{let Z=(X.x-(x-L/2))/L*1024,Q=(X.z-(b-S/2))/S*1024,Ee=(Math.sqrt(X.size)*.42+.3)/Math.max(L,S)*1024*1.6,we=Le(X.size),T=C.createRadialGradient(Z,Q,0,Z,Q,Ee);T.addColorStop(0,`rgba(${we.r*255|0},${we.g*255|0},${we.b*255|0},${Math.min(.9,.25+X.size/De*.7)})`),T.addColorStop(1,"rgba(0,0,0,0)"),C.fillStyle=T,C.fillRect(Z-Ee,Q-Ee,Ee*2,Ee*2)});let j=new Ei(w);j.colorSpace=At,a.heat=new fe(new an(L,S).rotateX(-Math.PI/2),new Oe({map:j,transparent:!0,blending:kt,depthWrite:!1,opacity:.85,toneMapped:!1})),a.heat.position.set(x,0,b),a.layerObjs[3].add(a.heat)}a.hot=F.filter(w=>!1).sort((w,C)=>C.size-w.size).slice(0,6),a.hot.forEach((w,C)=>{let j=Le(w.size);w.beacon=new fe(new Xt(.04,.16,1,16,1,!0),new Oe({color:j,transparent:!0,opacity:.35,blending:kt,depthWrite:!1,toneMapped:!1,side:zt})),a.layerObjs[3].add(w.beacon),w.rank=C+1}),te.forEach(w=>{let C=rc(w.A),j=new fe(new Xt(.32,.32,.07,6),new gt({color:C,emissive:C,emissiveIntensity:.55,metalness:.4,roughness:.3,transparent:!0,opacity:.92}));j.userData.app=w.A,a.layerObjs[6].add(j),a.pick.push(j),w.mesh=j;let X=new fe(new Us(.36,.4,6).rotateX(-Math.PI/2),new Oe({color:C,toneMapped:!1,transparent:!0,opacity:.8,side:zt}));a.layerObjs[6].add(X),w.halo=X,w.lbl=qt(P(w.A.n.slice(0,34)),"app",a.layerObjs[6],new E),w.lbl.element.addEventListener("click",Z=>{xs(w.A),Ti("a:"+w.A.i,Z.shiftKey)}),w.lbl.userData.hideFn=()=>!w.mesh.visible,(a.labelsByLayer[6]=a.labelsByLayer[6]||[]).push(w.lbl)}),a.bus.forEach(w=>{let C=new fe(new Ga(.22),new gt({color:Xe.purple,emissive:Xe.purple,emissiveIntensity:.7,metalness:.5,roughness:.3}));C.userData.bu=w,a.layerObjs[7].add(C),a.pick.push(C),w.mesh=C,w.lbl=qt(P(w.name),"bu",a.layerObjs[7],new E),w.lbl.userData.hideFn=()=>!w.mesh.visible,(a.labelsByLayer[7]=a.labelsByLayer[7]||[]).push(w.lbl)}),a.planes={};for(let w=3;w<=7;w++){let C=parseInt(js[w-1][2].slice(1),16),j=new fe(new an(L,S).rotateX(-Math.PI/2),new Oe({color:C,transparent:!0,opacity:.085,depthWrite:!1,side:zt})),X=new ui(new Fr(new an(L,S).rotateX(-Math.PI/2)),new In({color:C,transparent:!0,opacity:.8}));j.position.set(x,0,b),X.position.set(x,0,b),a.layerObjs[w].add(j,X);let Z=qt(js[w-1][1],"layer",a.layerObjs[w],new E(x-L/2-.2,0,b));a.planes[w]={pl:j,edge:X,lb:Z}}a.planes[2]={lb:qt("Equipment","layer",a.layerObjs[2],new E(x-L/2-.2,pn*.55,b))},a.planes[1]={lb:qt("Place","layer",a.layerObjs[1],new E(x-L/2-.2,.05,b))};let ke=new Vi(new ct(.008,.008,.004),new Oe({toneMapped:!1}),Math.max(1,a.leds.length)),qe=new rt;a.leds.forEach((w,C)=>{qe.makeTranslation(w.x,w.y,w.z),ke.setMatrixAt(C,qe),ke.setColorAt(C,new pe(0))}),ke.frustumCulled=!1,M.add(ke),a.ledMesh=ke;let Be=new Vi(new ct(1,1,1),new Oe({toneMapped:!1}),Math.max(1,a.bars.length));return a.bars.forEach((w,C)=>{Be.setMatrixAt(C,w.m),Be.setColorAt(C,new pe(0))}),Be.frustumCulled=!1,M.add(Be),a.barMesh=Be,a.linkGroup=new Nt,r.add(a.linkGroup),a.center=new E(x,pn,b),UE(a),$u(a,!0),a}var Lt=(n,e)=>e<=1?0:e===2?pn:pn+.6+(e-3)*n.gap*(n.big?1.2:1);function Wu(n){let e=new rt,t=Lt(n,3),i=Lt(n,4),s=Lt(n,5),r=Lt(n,6),a=Lt(n,7);for(let o=3;o<=7;o++){let l=n.planes[o];l.pl.position.y=Lt(n,o)-.02,l.edge.position.y=Lt(n,o)-.02,l.lb.position.y=Lt(n,o)}n.groups.forEach(o=>{o.disc.position.set(o.x,t-.08,o.z),o.ring.position.set(o.x,t-.08,o.z),o.lbl.position.set(o.x,t+Math.max(.2,Math.ceil(o.nodes.length/Math.ceil(Math.sqrt(o.nodes.length))**2)*.15)+.12,o.z)}),n.y3=t,(n.fams||[]).forEach(o=>{o.ring&&(o.ring.position.set(o.x,t-.13,o.z),o.floor.position.set(o.x,t-.14,o.z),o.lbl.position.set(o.x,t+.05,o.z+o.r))}),n.heat&&(n.heat.position.y=t-.11),n.groups.forEach(o=>{if(o.dome&&(o.dome.position.set(o.x,t-.08,o.z),o.badge.position.set(o.x+o.rad*.8,t+o.rad*.7,o.z)),o.beacon){let l=Lt(n,7)+1.2;o.beacon.scale.y=l-t,o.beacon.position.set(o.x,(l+t)/2,o.z)}}),n.compMesh&&(n.comp.pos.forEach((o,l)=>{o.y=t,e.makeTranslation(o.x,o.y,o.z),n.compMesh.setMatrixAt(l,e),n.compEdge.setMatrixAt(l,e)}),n.compMesh.instanceMatrix.needsUpdate=!0,n.compEdge.instanceMatrix.needsUpdate=!0),n.dbMesh&&(n.db.pos.forEach((o,l)=>{o.y=i,e.makeTranslation(o.x,o.y,o.z),n.dbMesh.setMatrixAt(l,e)}),n.dbMesh.instanceMatrix.needsUpdate=!0),n.mwMesh&&(n.mw.pos.forEach((o,l)=>{o.y=s,e.makeTranslation(o.x,o.y,o.z),n.mwMesh.setMatrixAt(l,e)}),n.mwMesh.instanceMatrix.needsUpdate=!0),n.apps.forEach(o=>{o.mesh.position.set(o.x,r,o.z),o.halo.position.set(o.x,r-.05,o.z),o.lbl.position.set(o.x,r+.25,o.z)}),n.bus.forEach(o=>{o.mesh.position.set(o.x,a,o.z),o.lbl.position.set(o.x,a+.42,o.z)}),LE(n)}function LE(n){IE(n),$E(n)}function IE(n){n.linkGroup.traverse(c=>{c.geometry&&c.geometry.dispose()}),n.linkGroup.clear(),n.linkPk&&n.linkPk.pts&&(n.scene.remove(n.linkPk.pts),n.linkPk.geo.dispose());let e=new ti(n.scene,.07);n.linkPk=e;let t=Lt(n,3),i=Lt(n,6),s=Lt(n,7),r=Lt(n,4),a=Lt(n,5),o={s:[[],[]],a:[[],[]],b:[[],[]]},l=o.s,h=(c,f,d)=>{l[0].push(c.x,c.y,c.z,f.x,f.y,f.z);let u=new pe(d);l[1].push(u.r,u.g,u.b,u.r,u.g,u.b)};n.groups.forEach(c=>{let f=new E(c.x,t-.1,c.z);c.down.forEach(d=>{let u=new ka([f,new E(c.x,(t+pn)/2,c.z),new E(d.x,pn+.25,d.z),d.clone()]),g=u.getPoints(16);for(let y=0;y<g.length-1;y++)h(g[y],g[y+1],Ri[c.key]?Xe.orange:Xe.teal);e.add(u,Ri[c.key]?Xe.orange:Xe.teal,1,.9,u.getLength()/2,{g:c})}),c.dbs.length&&h(new E(c.x,t+.1,c.z),new E(c.x,r-.08,c.z),Xe.blue),c.mws.length&&h(new E(c.x,t+.1,c.z),new E(c.x,a-.05,c.z),Xe.amber)}),l=o.a,n.apps.forEach(c=>c.gs.forEach(f=>{let d=new Ha(new E(f.x,t+.12,f.z),new E(c.x,i-.05,c.z));h(d.v1,d.v2,rc(c.A)),Math.random()<.5&&e.add(d,rc(c.A),1,.5,d.getLength()/2,{a:c})})),n.flowArcs=[],(Ie.flows||[]).forEach(([c,f,d])=>{let u=n.apps.find(x=>x.A.i===c),g=n.apps.find(x=>x.A.i===f);if(!u||!g||u===g)return;let y=new E(u.x,i+.04,u.z),m=new E(g.x,i+.04,g.z),p=y.clone().lerp(m,.5);p.y+=Math.max(.35,y.distanceTo(m)*.3);let v=new Dn(y,p,m);n.linkGroup.add(new fe(new on(v,24,.012,6),new Oe({color:new pe(Xe.amber).multiplyScalar(1.6),toneMapped:!1,transparent:!0,opacity:.7}))),e.add(v,Xe.amber,2,.7,v.getLength()/2,{a:u})}),l=o.b,n.bus.forEach(c=>c.as.forEach(f=>{h(new E(f.x,i+.05,f.z),new E(c.x,s-.2,c.z),Xe.purple)})),[[o.s,.4],[o.a,.1],[o.b,.22]].forEach(([c,f])=>{let d=new pt;d.setAttribute("position",new We(c[0],3)),d.setAttribute("color",new We(c[1],3)),n.linkGroup.add(new ui(d,new In({vertexColors:!0,transparent:!0,opacity:f,depthWrite:!1})))}),e.build(),n.lblCache=null}function DE(n,e,t){let i=new Nt;e.add(i);let s=new ct(.02,pn,bi);[-1,1].forEach(y=>{let m=new fe(s,Tn.rack);m.position.set(y*(ks/2-.01),pn/2,0),m.castShadow=m.receiveShadow=!0,i.add(m)});let r=new fe(new ct(ks,.04,bi),Tn.rack);r.position.y=pn,i.add(r);let a=new fe(new ct(ks,.1,bi),Tn.rack);a.position.y=.05,i.add(a),[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([y,m])=>{let p=new fe(new ct(.03,pn-.1,.03),Tn.post);p.position.set(y*(ks/2-.045),pn/2,m*(bi/2-.05)),i.add(p)});let o=new fe(new an(ks-.04,pn-.1),new gt({color:460810,roughness:.9}));o.position.set(0,pn/2,-bi/2+.02),i.add(o);let l=new fe(new an(.36,.09),new Oe({map:AE(t.frame?t.frame.n.slice(0,14):t.cat==="farm"?"DEVICES":t.label.slice(0,12)),toneMapped:!1}));l.position.set(0,pn-.07,bi/2+.002),i.add(l);let h=bi/2-.04,c=new rt().compose(e.position,e.quaternion,new E(1,1,1)),f=(y,m,p,v,x,b)=>{n.leds.push(new E(y,m,h+.012).applyMatrix4(c)),n.ledsMeta.push({col:new pe(p),rate:v,ph:Math.random()*10,r:x,kind:b})},d=(y,m,p)=>{let v=new rt().compose(new E(-ks/2+.035,y,h+.01).applyMatrix4(c),e.quaternion,new E(.008,m*.8,.004));n.bars.push({m:v,r:p})},u=(y,m,p,v,x)=>{let b=new fe(new ct(.48,y,m),[Tn.body,Tn.body,Tn.body,Tn.body,new gt({map:p,metalness:.55,roughness:.4,envMap:wi,envMapIntensity:.35}),Tn.body]);return b.position.set(0,v,h-m/2),b.castShadow=!0,e.add(b),x&&(b.userData={rec:x,mats:b.material},n.pick.push(b),n.meshes.push(b)),b};if(t.cat==="frame"){let y=t.frame,m=eo(y);{let p=4*Kn-.003,v=jr+10*Kn+p/2;u(p,.82,Np("s824","Unspecified"),v,y),f(.2,v,3924874,0,y,"pwr"),f(.21,v,5219327,9,y,"act"),d(v,p,y)}return}if([[40,wE()],[41,SE()]].forEach(([y,m])=>{let p=jr+y*Kn;if(u(Kn-.003,.4,m,p,null),y===40)for(let v=0;v<6;v++)f(-.18+v*.05,p,3924874,10+Math.random()*20,null,"act")}),t.cat==="farm"){for(let y=0;y<3;y++){let m=10*Kn-.003,p=jr+(2+y*11)*Kn+m/2;u(m,.86,Up(),p,null);for(let v=0;v<10;v++)f(-.2+v*.045,p-m*.38,v%2?5219327:3924874,v%2?6+Math.random()*12:0,null,"act")}return}let g=1;if(t.slots.forEach(y=>{let m=y.r;if(y.form==="chassis"){let b=10*Kn-.003,L=jr+g*Kn+b/2;u(b,.86,Up(),L,m);for(let S=0;S<7;S++)f(-.2+S*.06,L-b*.38,S%2?5219327:3924874,S%2?8+Math.random()*12:0,m,"act");d(L,b,m),g+=11;return}let p=Kp[y.form]||2,v=p*Kn-.003,x=jr+g*Kn+v/2;u(v,.82,Np(y.form,m.make),x,m),f(.205,x+v*.25,3924874,0,m,"pwr"),f(.215,x+v*.25,5219327,6+Math.random()*10,m,"act"),/very/i.test(m.crit)&&f(.225,x+v*.25,16726862,2,m,"crit"),d(x,v,m),g+=p}),g<38){let y=(38-g)*Kn,m=new fe(new an(.48,y),new gt({color:723983,roughness:.7,metalness:.4}));m.position.set(0,jr+g*Kn+y/2,h+.001),e.add(m)}}function NE(n){if(Ie.families){let t=(Ri[n.key]?Ri[n.key].name:"")+" "+n.name;for(let[i,s]of Ie.families)if(new RegExp(i,"i").test(t))return s}let e=n.name.replace(/\s*\((APP\d+|unmapped)\)\s*/gi,"").split(/\s+[-–]\s+|-(?=[A-Z])/)[0].trim();return e.length>2?e:n.name}var cn={hw:1,grp:1,node:1,lbl:1};function UE(n){n.groups.forEach(e=>{e.x0=e.x,e.z0=e.z,e.fx20=e.fx2,e.fz20=e.fz2,e.rad0=e.rad,e.expR0=e.expR,e.exp0=e.exp.map(t=>t.clone())}),n.comp.home0=n.comp.home.map(e=>e.clone()),n.db.pos0=n.db.pos.map(e=>e.clone()),n.mw.pos0=n.mw.pos.map(e=>e.clone()),n.db.g=n.db.recs.map(e=>n.groups.find(t=>t.dbs.includes(e))),n.mw.g=n.mw.recs.map(e=>n.groups.find(t=>t.mws.includes(e))),n.apps.forEach(e=>{e.x0=e.x,e.z0=e.z}),n.bus.forEach(e=>{e.x0=e.x,e.z0=e.z}),(n.fams||[]).forEach(e=>{e.x0=e.x,e.z0=e.z,e.r0=e.r,e.R20=e.R2})}function $u(n,e){let t=cn.grp,i=cn.node,s=n.cx,r=n.cz,a=(o,l)=>l+(o-l)*t;(n.fams||[]).forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r),o.R2=o.R20*Math.max(i,.8)*Math.sqrt(t),o.r=o.r0*t}),n.groups.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r);let l=o.f;if(l){let h=o.fx20-l.x0,c=o.fz20-l.z0,f=l.R20?l.R2/l.R20:1;o.fx2=l.x+h*f,o.fz2=l.z+c*f}o.rad=o.rad0*i,o.expR=o.expR0*i;for(let h=o.i0;h<o.i1;h++){let c=n.comp.home0[h];n.comp.home[h].set(o.x+(c.x-o.x0)*i,c.y,o.z+(c.z-o.z0)*i)}o.exp0.forEach((h,c)=>o.exp[c].set(o.x+(h.x-o.x0)*i,h.y,o.z+(h.z-o.z0)*i))}),[[n.db,1],[n.mw,1]].forEach(([o])=>o.recs.forEach((l,h)=>{let c=o.g[h],f=o.pos0[h];c&&o.pos[h].set(c.x+(f.x-c.x0)*i,0,c.z+(f.z-c.z0)*i)})),n.comp.recs.forEach((o,l)=>n.comp.pos[l].copy(n.comp.home[l])),n.apps.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r)}),n.bus.forEach(o=>{o.x=a(o.x0,s),o.z=a(o.z0,r)});for(let o=3;o<=7;o++){let l=n.planes[o];l.pl.scale.set(Math.max(1,t),1,Math.max(1,t)),l.edge.scale.set(Math.max(1,t),1,Math.max(1,t)),l.lb.position.x=s-n.W/2*Math.max(1,t)-.2}n.heat&&n.heat.scale.set(t,1,t),n.groups.forEach(o=>{o.disc.scale.setScalar(1)}),Wu(n),e||(gn(),oa(),n.trace&&(Ac(n),xo(n)))}var vc={1:!0,2:!0,3:!0,4:!0,5:!0,6:!0,7:!0},Js=!0;function Mi(n){let e=OE(n);return e===0?0:ee&&ee.trace?ee.trace.nodes.has(n.i)?e:Vn?0:2:e===3&&ee&&ee.focusSet&&!ee.focusSet.has(n.i)?2:e}function OE(n){let e=n._st;return e==="future"?0:e==="gone"?Fu?1:0:ds[n.i]?3:2}function gn(){if(!ee)return;let n=ee;Lc();let e=new pe;n.meshes.forEach(i=>{let s=i.userData.rec,r=Mi(s);i.visible=r>0,i.material=r===3?i.userData.mats:Tn.ghost});let t=(i,s,r)=>{i&&(s.forEach((a,o)=>{let l=Mi(a);e.set(Gs(a)),e.multiplyScalar(l===3?r:l===2?.07:l===1?.12:0),l===1&&e.setRGB(.25,.12,.12),i.setColorAt(o,e)}),i.instanceColor&&(i.instanceColor.needsUpdate=!0))};t(n.compMesh,n.comp.recs,1.7),t(n.dbMesh,n.db.recs,1.2),t(n.mwMesh,n.mw.recs,2);{let i=new rt,s=new Pn,r=new E;[[n.dbMesh,n.db],[n.mwMesh,n.mw]].forEach(([a,o])=>{a&&(o.recs.forEach((l,h)=>{r.setScalar(Mi(l)===0?0:1),i.compose(o.pos[h],s,r),a.setMatrixAt(h,i)}),a.instanceMatrix.needsUpdate=!0)})}n.bars.forEach((i,s)=>{let r=Mi(i.r);e.set(Gs(i.r)).multiplyScalar(r===3?2.4:r?.05:0),n.barMesh.setColorAt(s,e)}),n.barMesh.instanceColor&&(n.barMesh.instanceColor.needsUpdate=!0),(n.towerBars||[]).forEach(i=>{let s=i.userData.bar;i.material.color.set(Gs(s)).multiplyScalar(Mi(s)===3?2.4:.05)}),n.groups.forEach(i=>{let s=i.nodes.some(o=>Mi(o)===3),r=i.nodes.some(o=>Mi(o)>0),a=n.trace&&Vn&&!r;[i.disc,i.ring,i.dome].forEach(o=>{o&&(o.visible=!a)}),i.beacon&&(i.beacon.visible=!n.trace),i.hide=a,i.disc.material.opacity=s?.18:.03,i.ring.material.opacity=s?.75:r?.15:.04,i.lbl.element.style.opacity=s?1:.3,i.on=s}),n.apps.forEach(i=>{let s=go(i.A,Zt),r=!n.trace||n.trace.apps.has(i.A.i),a=(n.trace?r:i.gs.some(l=>l.on))&&(!n.focusApps||n.focusApps.has(i.A.i)),o=s==="gone";i.mesh.visible=(!o||Fu)&&(r||!Vn),i.halo.visible=i.mesh.visible,i.mesh.material.opacity=o?.25:a?.95:.18,i.mesh.material.emissiveIntensity=o?.05:a?.6:.1,i.mesh.material.color.set(o?5583667:rc(i.A)),i.lbl.element.style.opacity=o?.35:a?1:.3,i.lbl.element.style.textDecoration=o?"line-through":"",i.on=a&&!o,i.ending=s==="ending"}),n.bus.forEach(i=>{let s=!n.trace||n.trace.bus.has(i.name),r=i.as.some(a=>a.on)&&s;i.mesh.visible=s||!Vn,i.lbl.visible=i.mesh.visible,i.mesh.material.emissiveIntensity=r?.7:.08,i.lbl.element.style.opacity=r?1:.3}),(n.fams||[]).forEach(i=>{if(i.ring){let s=!!(n.trace&&Vn);i.ring.visible=i.floor.visible=!s}}),n.heat&&(n.heat.visible=!(n.trace&&Vn)),n.linkGroup.visible=Js&&!n.trace,n.linkPk&&n.linkPk.pts&&(n.linkPk.pts.visible=Js&&!n.trace),n.linkPk&&n.linkPk.paths.forEach(i=>{i.dim=i.tag&&(i.tag.g&&!i.tag.g.on||i.tag.a&&!i.tag.a.on)})}function oa(){if(ee){Lc();for(let n=1;n<=7;n++)ee.layerObjs[n].visible=vc[n];ee.linkGroup.visible=Js,ee.linkPk&&ee.linkPk.pts&&(ee.linkPk.pts.visible=Js)}}function Pu(n,e=1){let t=(innerWidth-Xu())/innerHeight,i=Lt(n,7)+1,s=Math.max(n.W,n.D)*1.25,r=Math.max(i*1.72,s/Math.max(.45,Math.min(t,1.6))*1.15)*e,a=new E(n.cx,i*.47,n.cz),o=new E(.62,.36,.86).normalize();return{t:a,c:a.clone().add(o.multiplyScalar(r))}}function Xu(){return Gn||innerWidth<900||document.body.classList.contains("noright")?0:390}var jl=0;function Jr(n){let e=document.body.classList.contains(Mt?"netmin":"noleft")&&!Mt?document.body.classList.contains("touring")?410:ee?285:0:innerWidth<900||$n?0:ee?600:document.body.classList.contains("touring")?410:330,t=$n?0:Xu(),i=innerWidth<900?0:(t-e)/2;jl+=(i-jl)*Math.min(1,n*5);let s=innerWidth<900&&document.body.dataset.sheet==="details"?innerHeight*.24:0;Jr.y=(Jr.y||0)+(s-(Jr.y||0))*Math.min(1,n*6),Math.abs(jl)<.5&&Jr.y<.5?Ve.clearViewOffset():Ve.setViewOffset(innerWidth,innerHeight,jl,Jr.y,innerWidth,innerHeight)}var ht="globe",Ci=document.getElementById("fade"),Hn=null,An=null;function Cn(n){if(ht==="trans")return;if(ht==="net"){Tm(n);return}if(ht==="site"){Lu(n);return}let e=ys[n];ht="trans",Ce.autoRotate=!1,vo();let t=Ve.position.clone(),i=t.clone().normalize(),s=e.n.clone(),r=t.length();Un(1.5,a=>{let o=hn(a);Ve.position.copy(i.clone().lerp(s,o).normalize().multiplyScalar(ln.lerp(r,bt+3,o))),Ce.target.copy(e.n.clone().multiplyScalar(bt*o*.98))},()=>Lu(n))}function Lu(n){ht="trans",vo(),Ci.style.opacity=1,setTimeout(()=>{_c(Ot),ee&&Ec(),ee=Qp(n),gn(),oa(),sn.scene=ee.scene,jt.strength=.55,jt.threshold=.8,jt.radius=.4,Vt.toneMappingExposure=.9;let e=ee;Ce.minDistance=.4,Ce.maxDistance=Math.max(e.W,e.D)*6,Ce.maxPolarAngle=Math.PI*.495,Ce.autoRotate=!1,Hn=ei[e.st.country]||e.st.country,An=null;let t=Pu(e),i=Pu(e,1.7);Ve.position.copy(i.c),Ce.target.copy(t.t);let s=Ve.position.clone(),r=t.c;if(Un(2,a=>Ve.position.lerpVectors(s,r,hn(a)),()=>{ht="site"}),la(),Ci.style.opacity=0,Jt(),Sc(),_s(),Wi(),document.getElementById("layerctl").style.display="block",io){let a=io;io=null,setTimeout(()=>Xi(a),2100)}},600)}function _c(n){n.traverse(e=>{e.isCSS2DObject&&(e.element.style.display="none")})}function qu(n){n.traverse(e=>{e.isCSS2DObject&&(e.element.style.display="")})}function Ec(){ee.scene.traverse(n=>{n.isCSS2DObject&&n.element.remove(),n.geometry&&n.geometry.dispose()}),ee=null}function Ks(n){if(ht!=="trans"){if(ht==="globe"){n&&n();return}if(ht==="net"){da(n);return}ht="trans",Ci.style.opacity=1,setTimeout(()=>{let e=ee.id;Ec(),qu(Ot),sn.scene=Ot,jt.strength=.8,jt.threshold=.45,jt.radius=.4,Vt.toneMappingExposure=1.05,Ce.minDistance=bt+1.5,Ce.maxDistance=900,Ce.maxPolarAngle=Math.PI,Ce.target.set(0,0,0),Ve.position.copy(ys[e].n.clone().multiplyScalar(bt+25)),An=null,Un(1.3,t=>Ve.position.copy(ys[e].n.clone().multiplyScalar(bt+25+hn(t)*70)),()=>{ht="globe",n&&n()}),la(),Ci.style.opacity=0,Jt(),Sc(),document.getElementById("layerctl").style.display="none",_s(),Wi()},600)}}function Yu(n){Ks(()=>{let t=ME(n);t&&(Hn=ei[n]||n,Vu(t.lat,t.lon,n==="AE"?18:n==="SA"?60:30),Jt())})}function bc(){if(ht==="net"){KE();return}if(ht==="site"){if(ee.trace){Rc();return}if(HE())return;An?(An=null,ju(),Jt()):Ks()}else Hn&&(Hn=null,ia(),Jt())}function ia(){Vu(33,42,Gn?300:165,1.4),setTimeout(()=>Ce.autoRotate=Gi,1500)}function ju(){let n=ee,e=Ve.position.clone(),t=Ce.target.clone(),i=Pu(n),s=i.c,r=i.t;Un(1.1,a=>{let o=hn(a);Ve.position.lerpVectors(e,s,o),Ce.target.lerpVectors(t,r,o)}),n.focus=null}function Mc(n){let e=ee;if(!e)return;let t=new E(e.cx,Lt(e,4),e.cz),i=Math.max(e.W,e.D),s=n==="top"?new E(e.cx+.01,Lt(e,7)+i*1.1,e.cz+.01):n==="front"?new E(e.cx,Lt(e,4),e.cz+i*1.25):n==="side"?new E(e.cx+i*1.25,Lt(e,4),e.cz):new E(e.cx+e.W*.8,Lt(e,7)+2,e.cz+e.D*.9),r=Ve.position.clone(),a=Ce.target.clone();Un(1,o=>{let l=hn(o);Ve.position.lerpVectors(r,s,l),Ce.target.lerpVectors(a,t,l)})}function lo(n){let e=Ve.position.clone().sub(Ce.target),t=e.length()*n;t=ln.clamp(t,Ce.minDistance,Ce.maxDistance);let i=Ve.position.clone(),s=Ce.target.clone().add(e.setLength(t));Un(.45,r=>Ve.position.lerpVectors(i,s,hn(r)))}function la(){let n=document.getElementById("title");if(Mt){n.innerHTML=ob();return}if(!ee){n.innerHTML=`<div class="s">${P(Qn.org)} \xB7 ${P(Qn.estate)} \xB7 ${It(Zt)}</div><div class="t">Nine sites, one organisation</div>`;return}let e=ee.st;n.innerHTML=`<div class="s">${P(e.city)} \xB7 ${P(ei[e.country]||e.country)} \xB7 ${e.kind==="cloud"?"Cloud region":ee.big?"Data centre":"On-site equipment"} \xB7 ${It(Zt)}${e.conf==="low"||e.acc==="assumed",""}</div><div class="t">${P(e.name)}</div>`}function Jt(){if(Mt)return bo();let n=document.getElementById("crumbs"),e=['<a data-c="globe">Globe</a>'],t=ee?ee.st.country:Hn?Object.keys(ei).find(s=>ei[s]===Hn)||Hn:null;t&&e.push(`<span class="sep">\u203A</span><a data-c="country" data-cc="${t}">${P(ei[t]||t)}</a>`);let i=An||ee&&ee.famOpen;ee&&e.push(`<span class="sep">\u203A</span>${i?`<a data-c="site">${P(ee.st.name)}</a>`:`<b>${P(ee.st.name)}</b>`}`),ee&&ee.famOpen&&e.push(`<span class="sep">\u203A</span>${An?`<a data-c="fam">\u25C6 ${P(ee.famOpen.name)}</a>`:`<b>\u25C6 ${P(ee.famOpen.name)}</b>`}`),An&&e.push(`<span class="sep">\u203A</span><b>${P(An)}</b>`),e.push('<button class="ghost" id="upBtn" title="Back up one level (Backspace)" style="margin-inline-start:8px">Back</button>'),n.innerHTML=e.join(""),n.querySelectorAll("a").forEach(s=>s.addEventListener("click",()=>{let r=s.dataset.c;if(r==="globe")Ks(()=>{Hn=null,ia(),Jt()});else if(r==="country")Yu(s.dataset.cc);else if(r==="site")An=null,Tc(),Jt();else if(r==="fam"){let a=ee.famOpen;ee.groups.forEach(o=>{o.et&&Yi(o)}),ir(a)}})),document.getElementById("upBtn").addEventListener("click",bc),document.getElementById("upBtn").style.display=ee||Hn?"":"none"}var io=null;function em(n){let e=ee;if(!e)return null;let t=e.meshes.find(s=>s.userData.rec===n);if(t){let s=new E;return t.getWorldPosition(s),{p:s,m:t}}let i=e.comp.recs.indexOf(n);return i>=0?{p:e.comp.pos[i].clone()}:(i=e.db.recs.indexOf(n),i>=0?{p:e.db.pos[i].clone()}:(i=e.mw.recs.indexOf(n),i>=0?{p:e.mw.pos[i].clone()}:null))}function tm(n,e,t=1.6){let i=Ve.position.clone(),s=Ce.target.clone(),r;if(e){let a=new E(0,0,1).applyQuaternion(e.parent.quaternion);r=n.clone().add(a.multiplyScalar(1.5)).add(new E(.4,.35,0))}else{let a=i.clone().sub(n).setY(0).normalize();r=n.clone().add(new E(a.x*t,.7,a.z*t))}Un(1.2,a=>{let o=hn(a);Ve.position.lerpVectors(i,r,o),Ce.target.lerpVectors(s,n,o)})}function Xi(n){if(!ee||ee.id!==n.site){if(ht==="trans")return;io=n,Cn(n.site);return}wc(n);let e=em(n);e&&(ee.focus={p:e.p},An=n.n,Jt(),tm(e.p,e.m))}var us=new fe(new ct(.24,.24,.24),new Oe({color:new pe(Xe.orange).multiplyScalar(2.5),wireframe:!0,toneMapped:!1,transparent:!0})),BE=(n,e,t,i)=>`<div class="tl"><div><em>${It(n)}</em><span>${P(e||"")}</span></div>${t?`<div><em>${It(t)}</em><span>${P(i||"")}</span></div>`:"<div><em>\u2014</em><span>No stop date</span></div>"}</div>`;function wc(n){let e=ut[n.site],t=n.host!=null?Te[n.host]:null,i=[["Layer",n.layerName],["Component",n.typeLabel],["Status at "+It(Zt),n.tstate],["Decision",n.decLabel+(n.tr?" \xB7 tranche "+n.tr:"")],["Site",e.name+" ("+(ei[e.country]||e.country)+")"],["Location evidence",n.sev||""],["Application group",n.grpName],["Shared cluster",n.cl?n.cl+" \xB7 "+Ri[n.cl].name:""],["Application (sheet)",n.appc],["Business",n.bizN],["Environment",n.env],["Criticality",n.crit],["Model",n.model],["Serial",n.sn],["vCPU / cores",n.cpu],["RAM (GB)",n.ram],["OS",n.os],["Version",n.ver],["Size (MB)",n.size],["Runs on",t?t.n:""],["In live server list",n.live===!0?"Yes":n.live===!1?"No":""]],s="";if(n.apps&&n.apps.length&&(s+=`<div class="rel"><b>Applications</b><br>${n.apps.map(r=>`<span class="tag" data-app="${r}">${P(Pe[r].n)}${Pe[r].code?" \xB7 "+Pe[r].code:""}</span>`).join("")}</div>`),n.dbs&&n.dbs.length&&(s+=`<div class="rel"><b>Databases (L4)</b><br>${n.dbs.map(r=>`<span class="tag" data-n="${r}">${P(Te[r].n)}</span>`).join("")}</div>`),n.mw&&n.mw.length&&(s+=`<div class="rel"><b>Integration (L5)</b><br>${n.mw.map(r=>`<span class="tag" data-n="${r}">${P(Te[r].n)}</span>`).join("")}</div>`),n.L===2){let r=Te.filter(a=>a.par===n.i);r.length&&(s+=`<div class="rel"><b>Hosted partitions / VMs (${r.length})</b><br>${r.slice(0,40).map(a=>`<span class="tag" data-n="${a.i}">${P(a.n)}</span>`).join("")}</div>`)}n.par!=null&&(s+=`<div class="rel"><b>Hardware</b> <span class="tag" data-n="${n.par}">${P(Te[n.par].n)}</span></div>`),n.rel&&n.rel.length&&(s+=`<div class="rel"><b>Release conditions</b><br>${n.rel.map(r=>"\u2022 "+P(r)).join("<br>")}</div>`),Ct(`<div class="nm">${P(n.n)}</div><div class="ip">${P(n.ip||"\u2014")}</div><span class="tag" style="background:${gs(Gs(n))}33;color:${gs(Gs(n))}">${P(oo[gc].key(n))}</span>${Pm("n",n.i)}${n.ctl?`<p class="nsm">${$i(n.ctl)} ${P(Ai[n.ctl][0])} control</p>`:""}${BE(n.born,n.bsrc,n.died,n.dsrc)}<table>${i.filter(r=>r[1]).map(r=>`<tr><td>${r[0]}</td><td>${P(r[1])}</td></tr>`).join("")}</table>${s}`)}function xs(n){let e=n.nodes.map(s=>Te[s]),t=go(n,Zt),i=[["Layer","L6 Application"],["App ID",n.code],["Decision",(mo[n.dec]||n.dec)+(n.tr?" \xB7 tranche "+n.tr:"")],["Status at "+It(Zt),t==="gone"?"Switched off (proposed)":t==="ending"?"Switch-off within 120 days":"Running"],["Business units",n.bu.join(", ")],["Criticality",n.crit],["Hosting",n.host],["Vendor",n.vend],["Programme scope",n.sap+(n.rel?" \xB7 release "+n.rel:"")]];Ct(gb(n))}function nm(n){let e=Ri[n.key];Ct(`<div class="nm">${P(n.name)}</div><div class="ip">${n.nodes.length} compute \xB7 ${n.dbs.length} data \xB7 ${n.mws.length} integration</div>${e?`<div class="tl"><div><em>${e.rd?It(e.rd):"TBC"}</em><span>${P(e.rdt||"")}</span></div></div><p style="font-size:11.3px;color:#c9d3e3">${P(e.cond)}</p>`:""}<div class="rel"><b>Applications above (L6)</b><br>${n.apps.map(t=>`<span class="tag" data-app="${t}">${P(Pe[t].n)}</span>`).join("")||"\u2014"}</div><div class="rel"><b>Compute (L3)</b><br>${n.nodes.map(t=>`<span class="tag" data-n="${t.i}">${P(t.n)}</span>`).join("")}</div>`)}function Ct(n){let e=document.getElementById("inspector");e.innerHTML=n,e.scrollTop=0,_b(e),e.querySelectorAll("[data-n]").forEach(t=>t.addEventListener("click",()=>Xi(Te[+t.dataset.n]))),e.querySelectorAll("[data-app]").forEach(t=>t.addEventListener("click",()=>{let i=Pe[+t.dataset.app];ee&&ee.apps.find(s=>s.A===i)?am(i):xs(i)}))}function Sc(){let n=document.getElementById("list"),e=Te.filter((t,i)=>ds[i]&&t._st!=="future"&&(!ee||t.site===ee.id)).sort((t,i)=>t.L-i.L||(t.n<i.n?-1:1));document.getElementById("lc").textContent=e.length+"",n.innerHTML=e.slice(0,400).map(t=>`<div class="it" data-i="${t.i}"><span class="d" style="background:${gs(Gs(t))}"></span><div><b style="${t._st==="gone"?"text-decoration:line-through;opacity:.6":""}">${P(t.n)}</b><small>L${t.L} \xB7 ${P(t.typeLabel)} \xB7 ${P(t.appNames[0]||t.appc||"")} \xB7 ${P(t.siteName.slice(0,30))}</small></div><code>${P((t.ip||"").split(",")[0])}</code></div>`).join("")+(e.length>400?`<div class="it"><small>+${e.length-400} more \u2014 refine the filters</small></div>`:"")}document.getElementById("list").addEventListener("click",n=>{let e=n.target.closest(".it[data-i]");e&&Xi(Te[+e.dataset.i])});function im(){let n=Te.filter((i,s)=>ds[s]&&(i._st==="live"||i._st==="ending")),e=n.filter(i=>i.L<=3),t=(i,s)=>document.getElementById(i).textContent=s.toLocaleString("en-GB");t("kT",e.length),t("kP",e.filter(i=>i.L===2).length),t("kV",e.filter(i=>i.L===3&&i.t!=="cloud_resource").length),t("kC",e.filter(i=>i.t==="cloud_resource").length),t("kD",n.filter(i=>i.L===4).length),t("kA",Pe.filter(i=>i.nodes.length&&go(i,Zt)!=="gone"&&i.nodes.some(s=>ds[s])).length),t("kE",Te.filter((i,s)=>ds[s]&&i._st==="ending"&&i.L<=3).length),t("kS",new Set(e.map(i=>i.site)).size)}function FE(){let n=document.getElementById("facets");n.innerHTML="",pc.forEach(([e,t])=>{let i={},s=kn[e];kn[e]=new Set,Te.forEach(l=>{l._st!=="future"&&mc(l)&&(i[l[e]]=(i[l[e]]||0)+1)}),kn[e]=s;let r=[...new Set(Te.map(l=>l[e]))].sort((l,h)=>(i[h]||0)-(i[l]||0)),a=document.createElement("div");a.className="facet",a.innerHTML=`<h4>${t}${kn[e].size?'<a data-clr="'+e+'">clear</a>':""}</h4>`;let o=document.createElement("div");o.className="chips",r.slice(0,e==="grpName"?45:e==="siteName"?60:30).forEach(l=>{let h=document.createElement("span");h.className="chip"+(kn[e].has(l)?" on":"")+(i[l]?"":" zero");let c={decLabel:"dec",tstate:"time",layerName:"layer",envN:"env",bizN:"biz"}[e],f=c&&oo[c].map[l]!=null?oo[c]:null;h.innerHTML=(f?`<span class="sw" style="background:${gs(f.map[l])}"></span>`:"")+P(l||"\u2014")+`<i>${i[l]||0}</i>`,h.addEventListener("click",()=>{kn[e].has(l)?kn[e].delete(l):kn[e].add(l),qi()}),o.appendChild(h)}),a.appendChild(o),n.appendChild(a)}),n.querySelectorAll("[data-clr]").forEach(e=>e.addEventListener("click",()=>{kn[e.dataset.clr].clear(),qi()}))}function sm(){let n=oo[gc];document.getElementById("legend").innerHTML=Object.entries(n.map).filter(([e])=>e!=="Unspecified").map(([e,t])=>`<span><i style="background:${gs(t)}"></i>${e}</span>`).join("")}function qi(){ds=Te.map(mc),im(),FE(),Sc(),Hu(),gn()}function rm(n){let e=new Set;return n.forEach(t=>{t.nodes.forEach(i=>{e.add(i.i),i.par!=null&&e.add(i.par),(i.dbs||[]).forEach(s=>e.add(s)),(i.mw||[]).forEach(s=>e.add(s))})}),e}function zE(n){(n.nodeLbls||[]).forEach(e=>{e.element.remove(),e.parent&&e.parent.remove(e)}),n.nodeLbls=null}function Zu(n,e=!0){let t=ee;n.et=1;let i=()=>n.fet?n.fx2:n.x,s=()=>n.fet?n.fz2:n.z;if(n.nodeLbls||(n.nodeLbls=[],n.nodes.slice(0,90).forEach((r,a)=>{let o=qt(`${P(r.n)}<small>${P((r.ip||"").split(",")[0])}</small>`,"node",t.layerObjs[3],new E);o.element.style.borderColor=gs(Gs(r)),o.element.addEventListener("click",()=>Xi(r)),o.userData.k=a,n.nodeLbls.push(o)})),e){let r=Ve.position.clone(),a=Ce.target.clone(),o=new E(i(),t.y3+.6+(n.fet?1:0),s()),l=Math.max(2.2,n.expR*2.4),h=r.clone().sub(o).setY(0).normalize(),c=o.clone().add(new E(h.x*l,l*.75,h.z*l));Un(1.2,f=>{let d=hn(f);Ve.position.lerpVectors(r,c,d),Ce.target.lerpVectors(a,o,d)})}}function Yi(n){n.et=0,zE(n)}function so(n,e,t){let i=ee;if(i.focusSet=n?rm(n):null,e&&i.focusSet&&e.forEach(()=>{}),i.focusApps=e?new Set(e):null,n){let s=new Set;n.forEach(r=>r.apps.forEach(a=>s.add(a))),e||(i.focusApps=s)}An=t||null,Jt(),gn(),_s()}function Qs(n){let e=ee;if(e){if(n.et){Yi(n),e.expanded=e.groups.filter(t=>t.et),e.expanded.length?so(e.expanded,null,e.expanded[e.expanded.length-1].name.slice(0,40)):(e.expanded=null,so(null,null,null));return}e.multi||e.groups.forEach(t=>{t.et&&t!==n&&Yi(t)}),e.famOpen&&!e.famOpen.gs.includes(n)&&(e.groups.forEach(t=>t.fet=0),e.famOpen=null),Zu(n),e.expanded=e.groups.filter(t=>t.et),so(e.expanded,null,n.name.slice(0,40)),nm(n)}}function Tc(){let n=ee;n&&(n.groups.forEach(e=>{e.et&&Yi(e),e.fet=0}),n.famOpen=null,n.focusApps=null,n.expanded=null,n.focusApp=null,so(null,null,null),ju())}function am(n){let e=ee;if(xs(n),!e)return;let t=e.apps.find(u=>u.A===n);if(!t)return;e.groups.forEach(u=>{u.et&&Yi(u)}),e.focusApp=n;let i=t.gs;i.reduce((u,g)=>u+g.size,0)<=120&&i.forEach(u=>Zu(u,!1)),e.expanded=i.filter(u=>u.et),e.focusSet=new Set,n.nodes.forEach(u=>{let g=Te[u];g.site===e.id&&(e.focusSet.add(u),g.par!=null&&e.focusSet.add(g.par),(g.dbs||[]).forEach(y=>e.focusSet.add(y)),(g.mw||[]).forEach(y=>e.focusSet.add(y)),g.host!=null&&e.focusSet.add(g.host))}),e.focusApps=new Set([n.i]),An=n.n.slice(0,40),Jt(),gn(),_s();let r=new Ln;i.forEach(u=>r.expandByPoint(new E(u.x,e.y3,u.z))),r.expandByPoint(t.mesh.position);let a=r.getCenter(new E),o=r.getSize(new E).length(),l=Ve.position.clone(),h=Ce.target.clone(),c=Math.max(5.5,o*1.5),f=l.clone().sub(a).setY(0).normalize(),d=a.clone().add(new E(f.x*c,c*.6,f.z*c));Un(1.3,u=>{let g=hn(u);Ve.position.lerpVectors(l,d,g),Ce.target.lerpVectors(h,a,g)})}var uM=new E;function kE(n,e){let t=n.y3,i=Math.min(1,e*5),s=[];n.groups.forEach(a=>{a.e+=Math.abs(a.e-a.et)>.001?(a.et-a.e)*i:a.et-a.e,a.fe+=Math.abs(a.fe-a.fet)>.001?(a.fet-a.fe)*i:a.fet-a.fe;let o=hn(Math.min(1,Math.max(0,a.e))),l=hn(Math.min(1,Math.max(0,a.fe))),h=ln.lerp(a.x,a.fx2,l),c=ln.lerp(a.z,a.fz2,l),f=l*1;a.cxg=h,a.czg=c,a.lift=f;for(let d=a.i0;d<a.i1;d++){let u=n.comp.home[d],g=a.exp[d-a.i0],y=ln.lerp(u.x-a.x,g.x-a.x,o),m=ln.lerp(u.z-a.z,g.z-a.z,o);n.comp.pos[d].set(h+y,t+f+g.y*o,c+m)}if(a.dome){let u=(a.rad+.1)/((a.rad0??a.rad)+.1)*(1+o*(a.expR/(a.rad+.1)-1));a.dome.scale.set(u,1+o*.4,u),a.dome.position.set(h,t-.08+f,c),a.dome.material.opacity=(a.on===!1?.04:.16)*(1-o*.6),a.dome.material.emissiveIntensity=.25+.3*Math.abs(Math.sin(yt*1.6+a.i0)),a.badge.position.set(h+a.rad*.8*(1+o),t+f+a.rad*.7,c)}a.beacon&&(a.beacon.position.x=h,a.beacon.position.z=c,a.beacon.material.opacity=(a.on===!1?.05:.22+.18*Math.abs(Math.sin(yt*2+a.rank)))*(n.focusSet?.15:1)*(1-o*.8));{let u=(a.rad+.06)/((a.rad0??a.rad)+.06)*(1+o*(a.expR/(a.rad+.06)-1));a.ring.scale.set(u,1,u),a.disc.scale.set(u,1,u),a.ring.position.set(h,t-.08+f,c),a.disc.position.set(h,t-.08+f,c)}a.nodeLbls&&a.nodeLbls.forEach(d=>{let u=n.comp.pos[a.i0+d.userData.k];d.position.set(u.x,u.y+.12,u.z),d.element.style.opacity=o>.6?1:0}),a.lbl.position.set(h,t+f+.3+o*.75,c),l>.02&&s.push(h,t+f-.1,c,a.f.x,t-.12,a.f.z)}),(n.fams||[]).forEach(a=>{if(!a.ring)return;let o=a.gs[0].fe,h=a.r/(a.r0||a.r)*(1+hn(Math.min(1,Math.max(0,o)))*((a.R2+.6)/a.r-1));a.ring.scale.set(h,1,h),a.floor.scale.set(h,1,h),a.ring.material.opacity=.55+o*.35*Math.abs(Math.sin(yt*2)),a.lbl.position.set(a.x,n.y3+.05+o*1.9,a.z+a.r*h*(1-o*.9))}),n.tether||(n.tether=new ui(new pt,new In({color:Xe.gold,transparent:!0,opacity:.6,toneMapped:!1})),n.layerObjs[3].add(n.tether)),n.tether.geometry.setAttribute("position",new We(s,3)),n.tether.geometry.computeBoundingSphere&&s.length&&n.tether.geometry.computeBoundingSphere();let r=n.groups.some(a=>a.fe>.02||a.e>.02);n.linkGroup&&n.linkGroup.children.forEach(a=>{a.material.opacity=a.userData.op0??(a.userData.op0=a.material.opacity),a.material.opacity=a.userData.op0*(r?.25:1)}),n.heat&&(n.heat.material.opacity=n.focusSet?.3:.85)}function _s(){let n=document.getElementById("hotspots");if(!ee){n.style.display="none";return}let e=ee;n.style.display="block";let t=e.fams.slice(0,12),i=Math.max(1,t[0]?t[0].size:1),s={lpar:"#A77BFF",vm:"#36D1C4",cloud_resource:"#9fd4ff",host:"#7F8AA0"},r=a=>{let o={};return a.forEach(l=>o[l.t]=(o[l.t]||0)+1),Object.entries(o).map(([l,h])=>`<i style="width:${h/i*100}%;background:${s[l]||"#C9A46A"}" title="${Gp[l]}: ${h}"></i>`).join("")};n.innerHTML=`<h5 id="hsHead">Busiest groups <span>${e.fams.length} families \xB7 ${e.groups.length} groups</span></h5>`+t.map((a,o)=>{let l=a.gs.some(c=>c.et),h=a.gs.flatMap(c=>c.nodes);return`<div class="hs${l?" on":""}" data-f="${o}"><div class="hn"><b>${a.gs.length>1?"\u25B8 ":""}${P(a.name.length>30?a.name.slice(0,29)+"\u2026":a.name)}</b><em>${a.size}</em></div><div class="hb">${r(h)}</div><small>${a.gs.length} group${a.gs.length>1?"s":""} \xB7 ${a.gs.reduce((c,f)=>c+f.dbs.length,0)} DB \xB7 ${new Set(a.gs.flatMap(c=>c.apps)).size} apps</small>
  ${l&&a.gs.length>1?`<div class="sub">${a.gs.map(c=>`<div class="sg${c.et?" on":""}" data-g="${e.groups.indexOf(c)}"><span>${P(c.name.slice(0,30))}</span><em>${c.size}</em></div>`).join("")}</div>`:""}</div>`}).join("")+'<div class="hsf">Select a group to open it. <a id="hsNone">collapse all</a></div>',document.getElementById("hsHead").addEventListener("click",()=>n.classList.toggle("min")),n.querySelectorAll(".hs").forEach(a=>a.addEventListener("click",o=>{let l=o.target.closest(".sg");if(l){o.stopPropagation();let c=e.groups[+l.dataset.g];e.groups.forEach(f=>{f.et&&f!==c&&Yi(f)}),Zu(c),e.expanded=[c],so([c],null,c.name.slice(0,40)),nm(c);return}let h=t[+a.dataset.f];h.gs.length===1?Qs(h.gs[0]):ir(h)})),document.getElementById("hsNone").addEventListener("click",Tc)}function ir(n){let e=ee;if(e.groups.forEach(h=>{h.et&&Yi(h),h.fet=n.gs.includes(h)&&n.gs.length>1?1:0}),e.famOpen=n,n.gs.length===1){Qs(n.gs[0]);return}e.expanded=null,e.focusSet=rm(n.gs);let t=new Set;n.gs.forEach(h=>h.apps.forEach(c=>t.add(c))),e.focusApps=t,An=null,Jt(),gn(),_s(),Ct(`<div class="nm">${P(n.name)}</div><div class="ip">${n.gs.length} groups \xB7 ${n.size} compute \xB7 ${n.gs.reduce((h,c)=>h+c.dbs.length,0)} databases</div><div class="rel"><b>Groups in this congregation</b><br>${n.gs.map(h=>`<span class="tag" data-g="${e.groups.indexOf(h)}">${P(h.name)} \xB7 ${h.size}</span>`).join("")}</div><div class="rel"><b>Applications (L6)</b><br>${[...t].map(h=>`<span class="tag" data-app="${h}">${P(Pe[h].n)}</span>`).join("")}</div>`),document.querySelectorAll("#inspector [data-g]").forEach(h=>h.addEventListener("click",()=>Qs(e.groups[+h.dataset.g])));let i=new E(n.x,e.y3+1,n.z),s=Math.max(4,n.R2*2.4+2.5),r=Ve.position.clone(),a=Ce.target.clone(),o=r.clone().sub(i).setY(0).normalize(),l=i.clone().add(new E(o.x*s,s*.8,o.z*s));Un(1.3,h=>{let c=hn(h);Ve.position.lerpVectors(r,l,c),Ce.target.lerpVectors(a,i,c)})}function HE(){let n=ee,e=n.groups.filter(t=>t.et);return e.length&&n.famOpen?(e.forEach(Yi),n.expanded=null,ir(n.famOpen),!0):e.length||n.famOpen||n.focusApps?(Tc(),!0):!1}var co=1,Vn=!0;function om(n){let e=new Map,t=(r,a)=>{e.has(r)||e.set(r,new Set),e.has(a)||e.set(a,new Set),e.get(r).add(a),e.get(a).add(r)},i=new Set(n.list.map(r=>r.i)),s=new Set(n.apps.map(r=>r.A.i));n.list.forEach(r=>{let a="n:"+r.i;e.has(a)||e.set(a,new Set),r.par!=null&&i.has(r.par)&&t(a,"n:"+r.par),(r.dbs||[]).forEach(o=>t(a,"n:"+o)),(r.mw||[]).forEach(o=>t(a,"n:"+o)),r.host!=null&&i.has(r.host)&&t(a,"n:"+r.host),(r.apps||[]).forEach(o=>{s.has(o)&&t(a,"a:"+o)})}),n.apps.forEach(r=>{t("a:"+r.A.i,"b:"+(r.A.bu[0]||"Shared by everyone"))}),(Ie.flows||[]).forEach(([r,a])=>{s.has(r)&&s.has(a)&&t("a:"+r,"a:"+a)}),n.adj=e}var ho=n=>n[0]==="a"?6:n[0]==="b"?7:Te[+n.slice(2)].L;function Ac(n){let e=n.trace,t=new Map,i=e.sel.slice();i.forEach(r=>t.set(r,0));for(let r=1;r<=co;r++){let a=[];i.forEach(o=>(n.adj.get(o)||[]).forEach(l=>{t.has(l)||(t.set(l,r),a.push(l))})),i=a}let s=r=>{(n.adj.get(r)||[]).forEach(a=>{if(t.has(a))return;let o=ho(r),l=ho(a);(r[0]==="n"&&(l===2&&o===3||l>=6)||r[0]==="a"&&a[0]==="b"||o>=4&&o<=5&&l===3)&&(t.set(a,99),s(a))})};[...t.keys()].forEach(s),e.set=t,e.nodes=new Set,e.apps=new Set,e.bus=new Set,t.forEach((r,a)=>{a[0]==="n"?e.nodes.add(+a.slice(2)):a[0]==="a"?e.apps.add(+a.slice(2)):e.bus.add(a.slice(2))})}function ro(n,e){if(e[0]==="a"){let s=n.apps.find(r=>r.A.i===+e.slice(2));return s?s.mesh.position.clone():null}if(e[0]==="b"){let s=n.bus.find(r=>r.name===e.slice(2));return s?s.mesh.position.clone():null}let t=Te[+e.slice(2)],i=em(t);return i?i.p:null}function xo(n){n.traceGroup&&(n.traceGroup.traverse(i=>{i.geometry&&i.geometry.dispose()}),n.scene.remove(n.traceGroup)),n.tracePk&&n.tracePk.pts&&n.scene.remove(n.tracePk.pts),n.traceGroup=new Nt,n.scene.add(n.traceGroup);let e=new ti(n.scene,.09);if(n.tracePk=e,!n.trace)return;let t=new Set;n.trace.set.forEach((i,s)=>{(n.adj.get(s)||[]).forEach(r=>{if(!n.trace.set.has(r))return;let a=s<r?s+"|"+r:r+"|"+s;if(t.has(a))return;t.add(a);let o=ro(n,s),l=ro(n,r);if(!o||!l)return;let h=Math.max(ho(s),ho(r)),c=parseInt(js[h-1][2].slice(1),16),f=o.clone().lerp(l,.5);f.y+=.15;let d=new Dn(o,f,l);n.traceGroup.add(new fe(new on(d,24,.014,6),new Oe({color:new pe(c).multiplyScalar(1.6),toneMapped:!1,transparent:!0,opacity:.85}))),e.add(d,c,2,.8,d.getLength()/2)})}),n.trace.sel.forEach(i=>{let s=ro(n,i);if(!s)return;let r=new fe(new di(.2,.02,10,40).rotateX(Math.PI/2),new Oe({color:new pe(Xe.orange).multiplyScalar(2.5),toneMapped:!1}));r.position.copy(s),r.userData.spin=1,n.traceGroup.add(r)}),e.build()}function Ti(n,e){let t=ee;if(!t)return;t.adj||om(t),t.groups.some(s=>s.e>.01||s.fe>.01)&&(t.groups.forEach(s=>{s.et&&Yi(s),s.et=0,s.e=0,s.fet=0,s.fe=0}),t.famOpen=null,t.focusSet=null,t.focusApps=null),(!t.trace||!e)&&(t.trace={sel:[]});let i=t.trace.sel.indexOf(n);if(e&&i>=0?t.trace.sel.splice(i,1):i<0&&t.trace.sel.push(n),!t.trace.sel.length){Rc();return}Ac(t),setTimeout(()=>{xo(t)},60),gn(),Wi(),An="Trace \xB7 "+Iu(t.trace.sel[0]).slice(0,30)+(t.trace.sel.length>1?" +"+(t.trace.sel.length-1):""),Jt(),lm(t)}function Rc(){let n=ee;n&&(n.trace=null,An=null,Jt(),xo(n),gn(),Wi(),_s())}function lm(n){let e=new Ln;if(n.trace.set.forEach((l,h)=>{let c=ro(n,h);c&&e.expandByPoint(c)}),e.isEmpty())return;let t=e.getCenter(new E),i=Math.max(2.5,e.getSize(new E).length())*(Gn?1.5:1),s=Ve.position.clone(),r=Ce.target.clone(),a=s.clone().sub(t).setY(0).normalize();isFinite(a.x)||a.set(1,0,1).normalize();let o=t.clone().add(new E(a.x*i*1.25,i*.5,a.z*i*1.25));Un(1.2,l=>{let h=hn(l);Ve.position.lerpVectors(s,o,h),Ce.target.lerpVectors(r,t,h)})}var Iu=n=>n[0]==="a"?Pe[+n.slice(2)].n:n[0]==="b"?n.slice(2):Te[+n.slice(2)].n;function Wi(){let n=document.getElementById("trace"),e=ee;if(!e||!e.trace){n.style.display="none",document.getElementById("hotspots").style.visibility="";return}document.getElementById("hotspots").style.visibility="hidden",n.style.display="block";let t=e.trace,i={1:[e.st.name]};t.set.forEach((r,a)=>{let o=ho(a);(i[o]=i[o]||[]).push(a)});let s=new Set;t.apps.forEach(r=>Pe[r].nodes.forEach(a=>{Te[a].site!==e.id&&s.add(Te[a].site)})),n.innerHTML=`<h5>End-to-end trace <a id="trClear">clear \u2715</a></h5><div class="trsel">${t.sel.map(r=>`<span class="tag on" data-k="${P(r)}">${P(Iu(r).slice(0,30))} \u2715</span>`).join("")}</div>
 <div class="trrow"><span>Depth</span>${[1,2,3,4].map(r=>`<button class="ghost${r===co?" on":""}" data-d="${r}">${r}</button>`).join("")}<span style="margin-inline-start:8px">Mode</span><button class="ghost${Vn?" on":""}" id="trIso">Isolate</button><button class="ghost${Vn?"":" on"}" id="trHi">Highlight</button></div>
 ${js.slice().reverse().map(([r,a,o])=>{let l=r===1?[]:i[r]||[];return`<div class="trl"><i style="background:${o}"></i><b>L${r} ${a}</b><em>${r===1?"1 site":l.length}</em><div>${r===1?`<span class="tag">${P(e.st.name)}</span>${s.size?`<span class="tag" title="Same applications also run at other sites">+${s.size} other site${s.size>1?"s":""}</span>`:""}`:l.slice(0,14).map(h=>`<span class="tag" data-k="${P(h)}">${P(Iu(h).slice(0,26))}</span>`).join("")+(l.length>14?`<span class="tag">+${l.length-14}</span>`:"")}</div></div>`}).join("")}
 <div class="hsf">Click any component to trace it \xB7 Shift+click to add more \xB7 Esc to clear</div>`,n.querySelector("#trClear").onclick=Rc,n.querySelectorAll("[data-d]").forEach(r=>r.onclick=()=>{co=+r.dataset.d,Ac(e),xo(e),gn(),Wi(),lm(e)}),n.querySelector("#trIso").onclick=()=>{Vn=!0,gn(),Wi()},n.querySelector("#trHi").onclick=()=>{Vn=!1,gn(),Wi()},n.querySelectorAll(".trsel [data-k]").forEach(r=>r.onclick=()=>Ti(r.dataset.k,!0)),n.querySelectorAll(".trl [data-k]").forEach(r=>r.onclick=a=>{let o=r.dataset.k;if(a.shiftKey)return Ti(o,!0);o[0]==="n"?wc(Te[+o.slice(2)]):o[0]==="a"&&xs(Pe[+o.slice(2)]);let l=ro(e,o);l&&tm(l,null,1.8)})}var ji=document.getElementById("tbRange");ji.min=ec;ji.max=tc;ji.step=na;ji.value=Nn(Zt);var Zl=n=>(Nn(n)-ec)/(tc-ec)*100;{let n=document.getElementById("ticks");_t.forEach(i=>{let s=document.createElement("div");s.className="tick "+i.kind,s.style.left=Zl(i.d)+"%",s.dataset.t=It(i.d)+" \u2014 "+i.title.slice(0,70),s.addEventListener("click",()=>pi(i.d)),n.appendChild(s)});let e=document.getElementById("futureBand");e.style.left=Zl(xn)+"%",e.style.width=100-Zl(xn)+"%";let t=document.getElementById("yrs");for(let i=2024;i<=2028;i++){let s=document.createElement("span");s.style.left=Zl(i+"-01-01")+"%",s.textContent=i,t.appendChild(s)}}function cm(n){return n<xn?n<=Ou?Qn.baseLabel:"History":n===xn?"Today":"Plan"}function pi(n,e){Zt=n,ji.value=Nn(n),document.getElementById("tbD").textContent=It(n),document.getElementById("tbP").textContent=cm(n),$p(),e?(ds=Te.map(mc),im(),Hu(),gn()):qi(),la()}var Op=null;ji.addEventListener("input",()=>{clearTimeout(Op);let n=fc(+ji.value);document.getElementById("tbD").textContent=It(n),Op=setTimeout(()=>pi(n,!0),40)});ji.addEventListener("change",()=>pi(fc(+ji.value)));document.getElementById("nowBtn").addEventListener("click",()=>pi(xn));var Zr=null;document.getElementById("playBtn").addEventListener("click",n=>{if(Zr){clearInterval(Zr),Zr=null,n.target.textContent="Play",qi();return}n.target.textContent="Pause";let e=Nn(Zt);e>=tc-na&&(e=ec),Zr=setInterval(()=>{if(e+=12*na,e>=tc){clearInterval(Zr),Zr=null,n.target.textContent="Play",qi();return}pi(fc(e),!0)},70)});var hm=document.getElementById("tm"),Cc=new hi,fs=new rn(42,innerWidth/innerHeight,.1,4e3);fs.position.set(0,-2,25);fs.lookAt(0,9,-60);{let n=document.createElement("canvas");n.width=2048,n.height=1024;let e=n.getContext("2d");e.fillStyle="#03050f",e.fillRect(0,0,2048,1024),[0,1024,2048].forEach(s=>{let r=e.createRadialGradient(s,430,30,s,520,620);r.addColorStop(0,"rgba(70,105,180,.95)"),r.addColorStop(.3,"rgba(30,48,100,.8)"),r.addColorStop(.65,"rgba(12,18,48,.5)"),r.addColorStop(1,"rgba(3,5,15,0)"),e.fillStyle=r,e.fillRect(0,0,2048,1024)});for(let s=0;s<60;s++){let r=Math.random()*2048,a=300+Math.random()*450,o=60+Math.random()*260,l=e.createRadialGradient(r,a,0,r,a,o),h=[[120,90,200],[60,110,220],[200,120,180],[242,107,33]][s%4];l.addColorStop(0,`rgba(${h},${.05+Math.random()*.06})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(r-o,a-o,2*o,2*o)}for(let s=0;s<2600;s++){e.fillStyle=`rgba(255,255,255,${Math.random()*.9})`;let r=Math.random()<.04?2:1;e.fillRect(Math.random()*2048,Math.random()*1024,r,r)}let t=new Ei(n);t.colorSpace=At;let i=new fe(new Sn(1500,64,32),new Oe({map:t,side:Gt}));i.rotation.y=-Math.PI/2,Cc.add(i)}Cc.add(new qa(16777215,1));var Bp=15,Fp=9.4,Ju=[];function VE(n){let e=_t[n],t=n>0?_t[n-1].d:null,i=mE(e.d,t),s=document.createElement("canvas");s.width=1600,s.height=1e3;let r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,1e3);a.addColorStop(0,"#16233d"),a.addColorStop(1,"#0a1122"),r.fillStyle=a,r.fillRect(0,0,1600,1e3),r.fillStyle="#0d1830",r.fillRect(0,0,1600,96),r.fillStyle=e.kind==="prop"?"#FFB020":e.kind==="now"?"#F26B21":e.kind==="base"?"#C9A46A":"#3D8BFF",r.fillRect(0,96,1600,6),[[40,"#ff5f57"],[78,"#febc2e"],[116,"#28c840"]].forEach(([g,y])=>{r.fillStyle=y,r.beginPath(),r.arc(g,48,13,0,7),r.fill()}),r.fillStyle="#e9dfcf",r.font="600 30px Archivo, Arial",r.fillText((Qn.org+" \xB7 "+Qn.estate+" \xB7 7-layer view").slice(0,70),170,58),r.fillStyle="#fff",r.font="600 92px Archivo, Arial",r.fillText(It(e.d),60,215);let o={base:("FIRST RECORD \xB7 "+Qn.baseLabel).toUpperCase().slice(0,40),src:"HISTORY",now:"TODAY",prop:"PLAN"}[e.kind];r.font="700 26px Archivo, Arial";let l=r.measureText(o).width+36;r.fillStyle=e.kind==="prop"?"rgba(255,176,32,.2)":e.kind==="now"?"rgba(242,107,33,.25)":"rgba(61,139,255,.2)",r.fillRect(60,240,l,46),r.fillStyle=e.kind==="prop"?"#FFB020":e.kind==="now"?"#ffb48a":"#9cc4ff",r.fillText(o,78,273),r.fillStyle="#d6e0ef",r.font="32px Archivo, Arial";let h=e.title.split(" "),c="",f=345;for(let g of h)r.measureText(c+g).width>1450&&(r.fillText(c,60,f),f+=40,c=""),c+=g+" ";r.fillText(c,60,f),[["Servers and devices",i.live,"#36D1C4"],["Equipment",i.phys,"#FF8A5C"],["Virtual",i.virt,"#36D1C4"],["Cloud",i.cloud,"#9fd4ff"],["Data stores",i.db,"#5AA2FF"],["Applications",i.apps,"#E9C99A"],["Power servers",i.frames,"#FF8A5C"],["AIX partitions",i.lpar,"#B79BFF"]].forEach(([g,y,m],p)=>{let v=60+p%4*370,x=480+Math.floor(p/4)*170;r.fillStyle="rgba(255,255,255,.05)",r.fillRect(v,x,340,145),r.fillStyle=m,r.fillRect(v,x,6,145),r.fillStyle="#fff",r.font="600 64px Archivo, Arial",r.fillText(y.toLocaleString("en-GB"),v+28,x+80),r.fillStyle="#93a3bd",r.font="600 22px Archivo, Arial",r.fillText(g.toUpperCase(),v+28,x+120)}),r.font="600 30px Archivo, Arial",r.fillStyle="#3BE38A",r.fillText("+ "+i.born+" new",60,870),r.fillStyle="#FF6B7E",r.fillText("\u2212 "+i.died+" stopped",470,870),r.fillStyle="#FFB020",r.fillText(i.ending+" stop in 120 days",900,870),r.fillStyle="#9aa8c0",r.fillText(i.appsGone+" applications stopped",1290,870),r.fillStyle="#7f8ea8",r.font="22px Archivo, Arial",r.fillText((e.note||"").slice(0,130),60,940);let u=new Ei(s);return u.colorSpace=At,u.anisotropy=8,u}_t.forEach((n,e)=>{let t=new fe(new an(Bp,Fp),new Oe({transparent:!1,color:16777215}));t.userData.i=e,Cc.add(t);let i=new ui(new Fr(new an(Bp,Fp)),new In({color:n.kind==="prop"?16756768:n.kind==="now"?15887137:8365823,transparent:!0}));t.add(i),Ju.push({m:t,fr:i,tex:null})});var Wn=0,oc=0,$n=!1,um=null;function Ku(){Ju.forEach((e,t)=>{let i=oc-t,s=i>-1.2&&i<14;if(e.m.visible=s,!!s){if(e.tex||(e.tex=VE(t),e.m.material.map=e.tex,e.m.material.needsUpdate=!0),i>=0){e.m.position.set(0,i*4+1.2,-i*9);let r=i>10?Math.max(0,1-(i-10)/3):1;e.m.material.transparent=r<1,e.m.material.opacity=r,e.m.material.color.setScalar(Math.max(.35,1-i*.06)),e.m.scale.setScalar(1)}else e.m.position.set(0,1.2+i*3,-i*-14),e.m.material.transparent=!0,e.m.material.opacity=Math.max(0,1+i*1.6),e.m.material.color.setScalar(1),e.m.scale.setScalar(1-i*.1);e.fr.material.opacity=e.m.material.opacity*(Math.abs(i)<.3?1:.6),e.m.renderOrder=-Math.round(i*10)}}),document.querySelectorAll("#tmRuler .r").forEach((e,t)=>e.classList.toggle("sel",t===Wn));let n=_t[Wn];document.getElementById("tmDate").textContent=It(n.d),document.getElementById("tmInfo").textContent=(n.kind==="prop"?"Plan: ":n.kind==="now"?"Today: ":n.kind==="base"?"First record: ":"History: ")+n.title.slice(0,110),document.getElementById("tmRestore").textContent="Open "+It(n.d)}{let n=document.getElementById("tmRuler");_t.forEach((e,t)=>{let i=document.createElement("div");i.className="r "+(e.kind==="prop"?"prop":e.kind==="now"?"now":""),i.textContent=e.kind==="now"?"Now \xB7 "+It(e.d):new Date(Nn(e.d)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),i.title=e.title,i.addEventListener("click",()=>vs(t)),i.addEventListener("mouseenter",()=>{Math.abs(t-Wn)<=2}),n.appendChild(i)})}function vs(n){Wn=ln.clamp(n,0,_t.length-1),Ku()}function Pc(){$n=!0,document.body.classList.add("tmopen"),Ce.autoRotate=!1,hm.classList.add("show"),um={scene:sn.scene,cam:sn.camera},sn.scene=Cc,sn.camera=fs,fs.aspect=innerWidth/innerHeight,fs.updateProjectionMatrix(),jt.strength=.12,jt.threshold=.95;let n=_t.findIndex(e=>e.d>=Zt);n<0&&(n=_t.length-1),_t[n].d>Zt&&n>0&&n--,Wn=n,oc=n+3,Ku(),document.getElementById("labels").style.visibility="hidden"}function sa(n){$n&&($n=!1,document.body.classList.remove("tmopen"),Ce.autoRotate=Gi&&ht==="globe",hm.classList.remove("show"),sn.scene=um.scene,sn.camera=Ve,document.getElementById("labels").style.visibility="",sn.scene===Ot?(jt.strength=.8,jt.threshold=.45):(jt.strength=.55,jt.threshold=.8),n&&pi(_t[Wn].d))}window.tmResize=()=>{fs.aspect=innerWidth/innerHeight,fs.updateProjectionMatrix()};document.getElementById("tmBtn").addEventListener("click",Pc);document.getElementById("tmCancel").addEventListener("click",()=>sa(!1));document.getElementById("tmRestore").addEventListener("click",()=>sa(!0));document.getElementById("tmUp").addEventListener("click",()=>vs(Wn-1));document.getElementById("tmDown").addEventListener("click",()=>vs(Wn+1));document.getElementById("tmCanvas").addEventListener("wheel",n=>{n.preventDefault(),vs(Wn+(n.deltaY>0?-1:1))},{passive:!1});document.getElementById("tmCanvas").addEventListener("click",n=>{let e=new ne(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),t=new Ya;t.setFromCamera(e,fs);let i=t.intersectObjects(Ju.filter(s=>s.m.visible).map(s=>s.m))[0];if(i){let s=i.object.userData.i;s===Wn?sa(!0):vs(s)}});var Gi=!pE;document.getElementById("zIn").addEventListener("click",()=>lo(.72));document.getElementById("zOut").addEventListener("click",()=>lo(1.38));document.getElementById("spinBtn").addEventListener("click",n=>{Gi=!Gi,Ce.autoRotate=Gi&&!$n,n.target.classList.toggle("on",Gi),n.currentTarget.setAttribute("aria-pressed",Gi)});document.getElementById("resetBtn").addEventListener("click",()=>{if(Mt)return nd();ee?ju():(Hn=null,Jt(),ia())});{let n=document.getElementById("gccBtn"),e=ut[ta].country;n.title="Globe: zoom to "+(ei[e]||e)+" \xB7 Site: top view"}document.getElementById("gccBtn").addEventListener("click",()=>{if(Mt)return id("top");if(ee)return Mc("top");Yu(ut[ta].country)});document.getElementById("worldBtn").addEventListener("click",()=>{if(Mt)return id("iso");if(ee)return Mc("iso");Ks(()=>{Hn=null,Jt(),Vu(30,30,320,1.4)})});document.getElementById("upBtn2").addEventListener("click",bc);["front","side"].forEach(n=>document.getElementById(n+"Btn").addEventListener("click",()=>Mt?id(n):ee&&Mc(n)));document.getElementById("q").addEventListener("input",n=>{sc=n.target.value.trim().toLowerCase(),qi()});document.getElementById("scheme").addEventListener("change",n=>{gc=n.target.value,sm(),qi()});document.getElementById("reset").addEventListener("click",()=>{pc.forEach(([n])=>kn[n].clear()),sc="",document.getElementById("q").value="",qi()});document.getElementById("sites").innerHTML='<option value="">Fly to a site\u2026</option>'+Object.values(ut).sort((n,e)=>(n.country+n.name).localeCompare(e.country+e.name)).map(n=>`<option value="${n.id}">${P(ei[n.country]||n.country)} \xB7 ${P(n.name)} (${Te.filter(e=>e.site===n.id&&e.L<=3).length})</option>`).join("");document.getElementById("sites").addEventListener("change",n=>{if(n.target.value){let e=n.target.value;n.target.value="",Cn(e)}});{let n=document.getElementById("layerList");n.innerHTML=js.slice().reverse().map(([e,t,i])=>`<label><input type="checkbox" data-l="${e}" checked><i style="background:${i}"></i>L${e} \xB7 ${t}</label>`).join(""),n.querySelectorAll("input").forEach(e=>e.addEventListener("change",()=>{vc[+e.dataset.l]=e.checked,oa()}))}function dm(){let n=ee;if(!n||ht!=="site")return;let e=Ve.position.clone(),t=Ce.target.clone(),i=n.trace?n.trace.sel.slice():null,s=n.famOpen?n.famOpen.name:null,r=n.gap;Ci.style.opacity=.6,setTimeout(()=>{if(Ec(),ee=Qp(n.id),ee.gap=r,Wu(ee),sn.scene=ee.scene,gn(),oa(),Ve.position.copy(e),Ce.target.copy(t),Ce.maxDistance=Math.max(ee.W,ee.D)*2.6,s){let a=ee.fams.find(o=>o.name===s);a&&ir(a)}i&&(om(ee),ee.trace={sel:i},Ac(ee),xo(ee),gn(),Wi()),_s(),Ci.style.opacity=0},40)}function Du(n,e,t){cn[n]=e,document.getElementById("sp_"+n+"_v").textContent=e.toFixed(2)+"\xD7",ee&&(n==="hw"?t||dm():n!=="lbl"&&$u(ee))}["hw","grp","node","lbl"].forEach(n=>{let e=document.getElementById("sp_"+n);e.addEventListener("input",()=>Du(n,+e.value,!0)),e.addEventListener("change",()=>Du(n,+e.value,!1))});var ra=n=>{let e=n.hw!==cn.hw;Object.entries(n).forEach(([t,i])=>{cn[t]=i,document.getElementById("sp_"+t).value=i,document.getElementById("sp_"+t+"_v").textContent=i.toFixed(2)+"\xD7"}),ee&&(e?dm():$u(ee))};document.getElementById("spDeclutter").addEventListener("click",()=>ra({hw:1.6,grp:1.8,node:1.6,lbl:.7}));document.getElementById("spCompact").addEventListener("click",()=>ra({hw:1,grp:.8,node:.85,lbl:1}));document.getElementById("spReset").addEventListener("click",()=>ra({hw:1,grp:1,node:1,lbl:1}));addEventListener("keydown",n=>{n.target.tagName==="INPUT"&&n.target.type!=="range"||$n||!ee||(n.key==="]"?ra({hw:cn.hw,grp:Math.min(3,cn.grp+.2),node:Math.min(3,cn.node+.15),lbl:cn.lbl}):n.key==="["&&ra({hw:cn.hw,grp:Math.max(.6,cn.grp-.2),node:Math.max(.6,cn.node-.15),lbl:cn.lbl}))});document.getElementById("gap").addEventListener("input",n=>{ee&&(ee.gap=(ee.big?ac.dc:ac.small)*+n.target.value,Wu(ee),gn(),oa())});document.getElementById("lcHead").addEventListener("click",()=>{let n=document.getElementById("layerctl").classList.toggle("open");document.getElementById("hotspots").classList.toggle("min",n)});document.getElementById("linksChk").addEventListener("change",n=>{Js=n.target.checked,oa()});document.getElementById("ghostChk").addEventListener("change",n=>{Fu=n.target.checked,gn(),Hu()});var Kr=new Ya,zp=new ne,to=document.getElementById("tip"),Kl=null;function vo(){to.style.display="none"}function fm(n){if(zp.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),Kr.setFromCamera(zp,Ve),ht==="net")return cb();if(ht==="globe"){let e=Kr.intersectObjects(Object.values(ys).map(s=>s.hit))[0],t=Kr.intersectObject(Yp)[0];if(e&&(!t||e.distance<t.distance+.5))return{site:e.object.userData.site};let i=ca?Kr.intersectObjects(Rn.hit)[0]:null;return i&&(!t||i.distance<t.distance)?{gflow:i.object.userData.gflow}:null}if(ht==="site"&&ee){let e=ee.pick.filter(i=>{let s=i;for(;s;){if(s.visible===!1)return!1;s=s.parent}return!0}),t=Kr.intersectObjects(e,!1);for(let i of t){let s=i.object;if(s.isInstancedMesh){let r=s.userData.recs[i.instanceId];if(Mi(r)===0)continue;return{rec:r}}if(s.userData.rec){if(!s.visible)continue;return{rec:s.userData.rec}}if(s.userData.app)return{app:s.userData.app};if(s.userData.bu)return{bu:s.userData.bu};if(s.userData.gate)return{gate:s.userData.gate};if(s.userData.group)return{group:s.userData.group};if(s.userData.fam)return{fam:s.userData.fam}}}return null}Vt.domElement.addEventListener("pointermove",n=>{if($n)return;let e=fm(n);if(Dp=null,!e){vo(),Vt.domElement.style.cursor="";return}Vt.domElement.style.cursor="pointer";let t="";if(e.net)t=lb(e.net);else if(e.gflow)t=WE(e.gflow);else if(e.gate)t=XE(e.gate);else if(e.site){let i=ys[e.site];Dp=i;let s=Te.filter(r=>r.site===e.site&&r.L<=3);t=`<b>${P(i.st.name)}</b><br>${P(i.st.city)} \xB7 ${P(ei[i.st.country]||i.st.country)}<br>${i.count} live of ${s.length} servers at ${It(Zt)}<br><span style="color:#ffb48a">Click to enter ${i.st.kind==="cloud"?"the cloud region":"the 7-layer view"}</span>`}else if(e.rec){let i=e.rec;t=`<b>${P(i.n)}</b> <code>${P(i.ip||"")}</code><br>L${i.L} \xB7 ${P(i.typeLabel)} \xB7 ${P(i.tstate)}<br>${P(i.appNames.slice(0,3).join(", ")||i.appc||"")}<br>${P(i.os||i.ver||i.model||"")}<br>${P(i.decLabel)}${i.died?" \xB7 ends "+It(i.died):""}`}else if(e.app){let i=e.app;t=`<b>${P(i.n)}</b> ${P(i.code)}<br>L6 Application \xB7 ${P(mo[i.dec]||i.dec)}${i.tr?" \xB7 "+i.tr:""}${i.died?"<br>Switch-off "+It(i.died)+" (proposed)":""}<br>${i.nodes.length} hosts`}else e.bu?t=`<b>${P(e.bu.name)}</b><br>L7 Business \xB7 ${e.bu.as.length} applications here`:e.fam?t=`<b>\u25C6 ${P(e.fam.name)}</b><br>${e.fam.gs.length} groups \xB7 ${e.fam.size} compute<br><span style="color:#ffb48a">Click to expand the whole congregation</span>`:e.group&&(t=`<b>${P(e.group.name)}</b><br>${e.group.size} compute \xB7 ${e.group.dbs.length} databases \xB7 ${e.group.apps.length} applications<br><span style="color:#ffb48a">Click to ${e.group.et?"collapse":"expand"} this congregation</span>`);to.innerHTML=t,to.style.display="block",to.style.left=Math.min(n.clientX+16,innerWidth-330)+"px",to.style.top=n.clientY+14+"px"});Vt.domElement.addEventListener("pointerdown",n=>Kl=[n.clientX,n.clientY]);Vt.domElement.addEventListener("pointerup",n=>{if($n||!Kl||Math.hypot(n.clientX-Kl[0],n.clientY-Kl[1])>5)return;let e=fm(n);if(!e){ht==="net"&&Re&&(Re.sel||Re.path)&&Eo();return}e.site||yn("details"),e.net?hb(e.net):e.gflow?pm(e.gflow):e.gate?mm(e.gate):e.site?Cn(e.site):e.rec?ee&&e.rec.site===ee.id?(wc(e.rec),Ti("n:"+e.rec.i,n.shiftKey)):Xi(e.rec):e.app?(xs(e.app),Ti("a:"+e.app.i,n.shiftKey)):e.group?Qs(e.group):e.fam?ir(e.fam):e.bu&&(Ti("b:"+e.bu.name,n.shiftKey),Ct(`<div class="nm">${P(e.bu.name)}</div><div class="ip">L7 Business \xB7 ${e.bu.as.length} applications at this site</div><div class="rel">${e.bu.as.map(t=>`<span class="tag" data-app="${t.A.i}">${P(t.A.n)}</span>`).join("")}</div>`))});addEventListener("keydown",n=>{if(!(/INPUT|SELECT|TEXTAREA|BUTTON|A/.test(n.target.tagName)&&n.target.type!=="range"&&n.key!=="Escape")&&!document.querySelector("dialog[open]")){if($n){n.key==="ArrowUp"?(vs(Wn-1),n.preventDefault()):n.key==="ArrowDown"?(vs(Wn+1),n.preventDefault()):n.key==="Enter"?sa(!0):n.key==="Escape"&&sa(!1);return}n.key==="Escape"||n.key==="Backspace"?(bc(),n.preventDefault()):n.key==="+"||n.key==="="?lo(.72):n.key==="-"?lo(1.38):n.key===" "?(document.getElementById("spinBtn").click(),n.preventDefault()):n.key.toLowerCase()==="t"&&!Mt&&Pc()}});var Pi=(()=>{let n=Pe.map(()=>({}));return Te.forEach(e=>(e.apps||[]).forEach(t=>{n[t][e.site]=(n[t][e.site]||0)+(e.L===3||e.L===4?2:1)})),n.map(e=>{let t=null,i=-1;for(let[s,r]of Object.entries(e))(r>i||r===i&&s===ta)&&(t=s,i=r);return t})})(),Vs=16765286,GE=8380671,ca=!0,uo=n=>String(n||"").replace(/^\[|\]$/g,"").replace(/'/g,"").trim(),Rn={group:new Nt,pk:new ti(Ot,1.15),pairs:[],hit:[]};Ot.add(Rn.group);{let n={};(Ie.flows||[]).forEach((e,t)=>{let i=Pi[e[0]],s=Pi[e[1]];if(!i||!s||i===s||!ut[i]||!ut[s])return;let r=i<s?i+"|"+s:s+"|"+i,a=n[r]||(n[r]={a:i<s?i:s,b:i<s?s:i,ab:[],ba:[]});(i===a.a?a.ab:a.ba).push(t)}),Object.values(n).forEach(e=>{let t=ut[e.a],i=ut[e.b],s=ni(t.lat,t.lon,bt),r=ni(i.lat,i.lon,bt),a=s.distanceTo(r);if(a<.12)return;let o=s.clone().add(r).multiplyScalar(.5).normalize().multiplyScalar(bt+Math.max(1.6,a*.48)),l=new Dn(s.clone().multiplyScalar(1.003),o,r.clone().multiplyScalar(1.003)),h=e.ab.length+e.ba.length,c=Math.min(.16,.03+.016*Math.log2(1+h))*Math.min(1,.35+a/25),f=new fe(new on(l,64,c,6),new Oe({color:new pe(Vs).multiplyScalar(1.3),transparent:!0,opacity:.7,toneMapped:!1,blending:kt,depthWrite:!1})),d=new fe(new on(l,32,Math.max(.35,Math.min(2.2,a*.05)),5),new Oe({visible:!1}));d.userData.gflow=e,Rn.group.add(f,d),Rn.hit.push(d),e.line=f,e.d=a;let u=Math.max(.35,a/12);e.ab.length&&Rn.pk.add(l,Vs,Math.min(7,1+Math.ceil(e.ab.length/2)),.3,u),e.ba.length&&Rn.pk.add({getPointAt:(g,y)=>l.getPointAt(1-g,y)},Vs,Math.min(7,1+Math.ceil(e.ba.length/2)),.3,u),Rn.pairs.push(e)})}Rn.pk.build();function lc(n){return n.map(e=>{let t=Ie.flows[e],i=uo(t[2]);return`<div class="nfl" data-flow="${e}"><b>${P(Pe[t[0]].n)}</b> \u2192 <b>${P(Pe[t[1]].n)}</b>${i?`<small>${P(i.slice(0,150))}</small>`:""}</div>`}).join("")}function WE(n){let e=ut[n.a],t=ut[n.b],i=[...n.ab,...n.ba];return`<b>Data flows</b><br>${P(e.name)} ${P(t.name)}<br>${n.ab.length} one way \xB7 ${n.ba.length} the other<br><span style="color:#c9d3e3">${i.slice(0,4).map(s=>P(Pe[Ie.flows[s][0]].n)+" \u2192 "+P(Pe[Ie.flows[s][1]].n)).join("<br>")}${i.length>4?"<br>\u2026":""}</span><br><span style="color:#ffb48a">Click to list every flow</span>`}function pm(n){let e=ut[n.a],t=ut[n.b];Ct(`<div class="nm">Data flows</div><div class="ip">${P(e.name)} ${P(t.name)}</div><p class="nsm">${n.ab.length+n.ba.length} application integrations cross between these sites. Packets move in the direction of each flow; each application is placed where most of its servers run in the catalogue.</p><div class="rel"><b>${P(e.name)} \u2192 ${P(t.name)} (${n.ab.length})</b></div>${lc(n.ab)}<div class="rel"><b>${P(t.name)} \u2192 ${P(e.name)} (${n.ba.length})</b></div>${lc(n.ba)}<div class="row" style="margin-top:10px"><button class="ghost" data-site="${n.a}">Open ${P(e.name.slice(0,24))}</button><button class="ghost" data-site="${n.b}">Open ${P(t.name.slice(0,24))}</button></div>`),document.querySelectorAll("#inspector [data-site]").forEach(i=>i.onclick=()=>Cn(i.dataset.site))}function $E(n){n.gateGroup&&(n.gateGroup.traverse(d=>{d.geometry&&d.geometry.dispose()}),n.scene.remove(n.gateGroup)),(n.gateLbls||[]).forEach(d=>{d.element.remove(),d.parent&&d.parent.remove(d)}),n.gatePk&&n.gatePk.pts&&(n.scene.remove(n.gatePk.pts),n.gatePk.geo.dispose()),n.pick=n.pick.filter(d=>!d.userData.gate),n.gateGroup=new Nt,n.scene.add(n.gateGroup),n.gateLbls=[],n.gates=[];let e=new ti(n.scene,.085);n.gatePk=e;let t=Lt(n,6),i={};(Ie.flows||[]).forEach(([d,u],g)=>{let y=n.apps.find(x=>x.A.i===d),m=n.apps.find(x=>x.A.i===u);if(!!y==!!m)return;let p=y?Pi[u]:Pi[d];if(!p||p===n.id||!ut[p])return;let v=i[p]||(i[p]={site:p,out:[],inn:[]});(y?v.out:v.inn).push({fi:g,a:y||m})});let s=Object.keys(i);if(!s.length){e.build();return}let r=n.st,a=d=>{let u=ut[d],g=r.lat*Math.PI/180,y=u.lat*Math.PI/180,m=(u.lon-r.lon)*Math.PI/180,p=Math.sin(m)*Math.cos(y),v=Math.cos(g)*Math.sin(y)-Math.sin(g)*Math.cos(y)*Math.cos(m);return Math.hypot(v,p)<2e-4?null:Math.atan2(p,v)},o=s.map(d=>({o:d,a:a(d)})),l=0;o.forEach(d=>{d.a==null&&(d.a=2.6+l++*.55)}),o.sort((d,u)=>d.a-u.a);for(let d=0;d<40&&o.length>1;d++)for(let u=0;u<o.length;u++){let g=(u+1)%o.length,y=o[g].a-o[u].a;g===0&&(y+=Math.PI*2);let m=Math.min(.42,Math.PI*2/o.length*.9);y<m&&(o[u].a-=(m-y)/2,o[g].a+=(m-y)/2)}let h=Math.max(1,cn.grp),c=n.W/2*h+.9,f=n.D/2*h+.9;o.forEach(({o:d,a:u})=>{let g=i[d],y=new E(n.cx+Math.sin(u)*c,t+.4,n.cz-Math.cos(u)*f),m=new fe(new di(.26,.025,10,48),new Oe({color:new pe(Vs).multiplyScalar(1.05),toneMapped:!1,transparent:!0,opacity:.95}));m.position.copy(y),m.lookAt(n.cx,y.y,n.cz),m.userData.gate=g;let p=new fe(new Ns(.25,40),new Oe({color:Vs,transparent:!0,opacity:.1,side:zt,depthWrite:!1,blending:kt,toneMapped:!1}));p.position.copy(y),p.lookAt(n.cx,y.y,n.cz),p.userData.gate=g,n.gateGroup.add(m,p),n.pick.push(m,p),g.pos=y,g.ring=m;let v=ut[d],x=qt(`${P(v.name)}<em>${g.out.length?"\u2197 "+g.out.length:""}${g.out.length&&g.inn.length?" \xB7 ":""}${g.inn.length?"\u2199 "+g.inn.length:""}</em>`,"gate",n.scene,y.clone().add(new E(0,.5,0)));x.element.title="Data flows with "+v.name+". Click to open that site",x.element.addEventListener("click",()=>Cn(d)),n.gateLbls.push(x);let b=[];[...g.out.map(S=>[S,1]),...g.inn.map(S=>[S,-1])].forEach(([S,I])=>{let O=new E(S.a.x,t+.05,S.a.z),M=O.clone().lerp(y,.5);M.y+=.8+O.distanceTo(y)*.06;let A=new Dn(O,M,y),B=A.getPoints(20);for(let F=0;F<B.length-1;F++)b.push(B[F].x,B[F].y,B[F].z,B[F+1].x,B[F+1].y,B[F+1].z);e.add(I>0?A:{getPointAt:(F,se)=>A.getPointAt(1-F,se)},I>0?Vs:GE,1,.55,A.getLength()/3,{a:S.a})});let L=new pt;L.setAttribute("position",new We(b,3)),n.gateGroup.add(new ui(L,new In({color:Vs,transparent:!0,opacity:.3,toneMapped:!1,blending:kt,depthWrite:!1}))),n.gates.push(g)}),e.build(),Lc()}function Lc(){let n=ee;if(!n||!n.gateGroup)return;let e=ca&&Js&&vc[6]&&!n.trace;n.gateGroup.visible=e,n.gatePk&&n.gatePk.pts&&(n.gatePk.pts.visible=e),(n.gateLbls||[]).forEach(t=>t.visible=e),n.gatePk&&n.gatePk.paths.forEach(t=>{t.dim=!!(t.tag&&t.tag.a&&n.focusApps&&!n.focusApps.has(t.tag.a.A.i))})}function XE(n){let e=ut[n.site];return`<b>Data flows with ${P(e.name)}</b><br>\u2197 ${n.out.length} leaving this site \xB7 \u2199 ${n.inn.length} arriving<br><span style="color:#c9d3e3">${[...n.out,...n.inn].slice(0,4).map(t=>P(Pe[Ie.flows[t.fi][0]].n)+" \u2192 "+P(Pe[Ie.flows[t.fi][1]].n)).join("<br>")}</span><br><span style="color:#ffb48a">Click to list them \xB7 click the label to fly there</span>`}function mm(n){let e=ut[n.site];Ct(`<div class="nm">Data flows with ${P(e.name)}</div><div class="ip">${P(ee?ee.st.name:"")} ${P(e.name)}</div><p class="nsm">Gold packets leave this site; blue packets arrive. The gate sits in the compass direction of the other site.</p><div class="rel"><b>Leaving (${n.out.length})</b></div>${lc(n.out.map(t=>t.fi))}<div class="rel"><b>Arriving (${n.inn.length})</b></div>${lc(n.inn.map(t=>t.fi))}<div class="row" style="margin-top:10px"><button class="ghost" data-site="${n.site}">Open ${P(e.name.slice(0,28))}</button></div>`),document.querySelectorAll("#inspector [data-site]").forEach(t=>t.onclick=()=>Cn(t.dataset.site))}function Qu(n){ca=n,Rn.group.visible=n,Rn.pk.pts&&(Rn.pk.pts.visible=n),Lc(),Re&&(Re.show.flows=n,hc(),db());let e=document.getElementById("flowBtn");e&&e.classList.toggle("on",n)}var he=Ie.netsec||null,Re=null,Mt=!1,gm=document.getElementById("inspector").innerHTML,Yt={current:"In use",proposed:"Planned",confirm:"To confirm",validate:"To check"},kp={sap:5939967,aws:3592644,microsoft:16761415,google:12033023,other:15321498,paloalto:16747100,security:5939967},ym={sdwan:12107980,expressroute:4037631,peering:7124735,ztna:16738877,dx:16753691,interconnect:11570431,internet:10923965,egress:3785338,hubroute:13736522,nsg:8365792,lan:9082797},xm={sdwan:"SD-WAN / LAN",expressroute:"Private circuit",peering:"Network peering",ztna:"ZTNA",dx:"Cloud private link",interconnect:"Cloud interconnect",internet:"Internet breakout",egress:"Egress allow-list",hubroute:"Routed via the hub",nsg:"Zone NSGs",lan:"Application to database"},qE={workloads:7245771,identity:15119394,network:15887137,data:4033535,detect:16731486},Ai={I:["Identity and access","#E6B422"],N:["Network","#FF8A5C"],D:["Data protection","#3D8BFF"],R:["Detect and respond","#FF6B7E"]},vm={app:"Application",chip:"Catalogue application",data:"Data store",service:"Platform / integration service",gateway:"Network gateway",firewall:"Firewall",circuit:"Private circuit",sase:"SASE cloud",users:"User population",site:"Sites",directory:"Identity service",control:"Security control",sign:"Policy",identity:"Identity provider",siem:"SIEM + SOAR",internet:"Internet"},Hp=new Set(["app","data","service","chip"]),$i=n=>`<i class="nb" data-b="${n}" style="--bc:${Ai[n][1]}" title="${P(Ai[n][0])}">${n}</i>`,ps=n=>n&&n!=="current"?`<i class="nst ${n}">${Yt[n]||n}</i>`:"";function Tu(n,e,t,i,s){let r=document.createElement("div");r.className="anc "+(s||"");let a=document.createElement("div");a.className="lbl "+e,a.innerHTML=n,r.appendChild(a);let o=new Ka(r);return o.position.copy(i),t.add(o),o.inner=a,o}function nn(n,e={}){return new gt(Object.assign({color:n,emissive:n,emissiveIntensity:.35,roughness:.38,metalness:.35,transparent:!0,opacity:.96,envMap:wi,envMapIntensity:.4},e))}function Au(n,e,t){return new Ut({uniforms:{c:{value:new pe(n)},op:{value:t},dash:{value:e==="current"||e==="validate"?0:1},t:{value:0},L:{value:10},k:{value:1}},transparent:!0,depthWrite:!1,blending:kt,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float op,dash,t,L,k;varying vec2 vU;void main(){if(dash>.5){float f=fract(vU.x*L*1.4-t*1.3);if(f>.56)discard;}float e=.55+.45*sin(vU.y*6.2832);gl_FragColor=vec4(c*(.75+.65*e)*k,op);}"})}function YE(){return Zi("nbrick",256,128,(n,e,t)=>{n.fillStyle="#4a190b",n.fillRect(0,0,e,t);let i=42,s=18;for(let r=0;r*s<t;r++)for(let a=-1;a*i<e;a++){let o=a*i+(r%2?i/2:0),l=r*s;n.fillStyle=`hsl(${14+Math.random()*9},${68+Math.random()*12}%,${34+Math.random()*12}%)`,n.fillRect(o+2,l+2,i-4,s-4)}n.fillStyle="rgba(10,10,14,.55)",n.fillRect(e/2-70,t/2-17,140,30),n.fillStyle="#fff",n.font="bold 20px Archivo, Arial",n.textAlign="center",n.fillText("NGFW",e/2,t/2+5)})}function _m(n,e){let t=new Va;for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1],a=s.clone().lerp(r,.5);a.y=Math.max(s.y,r.y)+e+s.distanceTo(r)*.045,t.add(new Dn(s.clone(),a,r.clone()))}return t}function jE(){return"other"}function cc(n){let e=Re&&Re.zones[n]?Re.zones[n].z:null;for(;e&&e.parent;)e=Re.zones[e.parent].z;return e?e.id:n||"\u2014"}function ZE(n){let e=new Nt,t=new pe(n.k==="circuit"?ym[{microsoft:"expressroute",aws:"dx",google:"interconnect"}[n.p]]||10134706:kp[n.p]||kp.other),i=.6,s=(a,o,l=0)=>{let h=new fe(a,o);return h.position.y=l,e.add(h),h},r=(a=1.8)=>new Oe({color:t.clone().multiplyScalar(a),toneMapped:!1});switch(n.k){case"app":s(new Xt(.62,.62,.3,6),nn(t),.15),s(new Xt(.645,.645,.025,6),r(),.31),i=.35;break;case"chip":s(new Xt(.34,.34,.16,6),nn(t,{emissiveIntensity:.25}),.08),i=.18;break;case"data":for(let a=0;a<3;a++)s(new Xt(.48,.48,.2,28),nn(t,{emissiveIntensity:.28+a*.1}),.12+a*.25);i=.75;break;case"service":s(new ct(1.15,.36,.8),nn(t),.18),s(new ct(1.17,.03,.82),r(1.7),.37),i=.4;break;case"gateway":{s(new Xt(.62,.7,.32,40),nn(t),.16);let a=s(new di(.86,.045,10,64).rotateX(Math.PI/2),r(2),.2);a.userData.spin=1,i=.4;break}case"firewall":s(new ct(2,1,.42),new gt({map:YE(),emissive:t,emissiveIntensity:.3,roughness:.5,metalness:.2,transparent:!0,opacity:1}),.5),s(new ct(2.06,.05,.46),r(2),1.02),i=1.05;break;case"circuit":{s(new ct(.34,1.7,.34),nn(2765638,{emissive:t,emissiveIntensity:.3}),.85);let a=s(new Sn(.3,24,16),r(2.2),1.85);a.userData.pulse=1,s(new di(.6,.035,8,48).rotateX(Math.PI/2),r(1.4),.05),i=2.1;break}case"sase":{s(new Sn(1.7,40,20,0,Math.PI*2,0,Math.PI/2),new zr({color:t,emissive:t,emissiveIntensity:.3,transparent:!0,opacity:.2,roughness:.1,clearcoat:1,side:zt,depthWrite:!1}),0),s(new Sn(1.72,20,10,0,Math.PI*2,0,Math.PI/2),new Oe({color:t.clone().multiplyScalar(1.6),wireframe:!0,transparent:!0,opacity:.35,toneMapped:!1}),0);let a=s(new Ga(.45),nn(t,{emissiveIntensity:.8}),.75);a.userData.spin=1,i=1.75;break}case"users":for(let a=0;a<3;a++){let o=a/3*Math.PI*2+.4,l=s(new Pl(.13,.34,4,10),nn(13620962,{emissive:9082797,emissiveIntensity:.25}),.32);l.position.x=Math.cos(o)*.32,l.position.z=Math.sin(o)*.32;let h=s(new Sn(.12,14,10),nn(15265269,{emissive:9082797,emissiveIntensity:.2}),.72);h.position.x=l.position.x,h.position.z=l.position.z}s(new Xt(.72,.72,.04,40),new Oe({color:10134706,transparent:!0,opacity:.35}),.02),i=.85;break;case"site":[[0,0,.9,.7],[.62,.1,.5,1.1],[-.6,.15,.5,.5]].forEach(([a,o,l,h])=>{let c=s(new ct(l,h,l),nn(9082797,{emissive:4608875}),h/2);c.position.x=a,c.position.z=o}),i=1.1;break;case"directory":s(new Xt(.5,.5,.42,8),nn(t),.21),s(new di(.62,.035,8,40).rotateX(Math.PI/2),new Oe({color:new pe(15119394).multiplyScalar(1.5),toneMapped:!1}),.45),i=.5;break;case"control":{let a=new pe(n.layer?Ai[n.layer][1]:"#8A96A3");s(new ct(.95,.34,.68),nn(2046052,{emissive:2046052,emissiveIntensity:.55}),.17),s(new ct(.99,.045,.72),new Oe({color:a.multiplyScalar(1.6),toneMapped:!1}),.36),i=.4;break}case"sign":{s(new Xt(.04,.04,1.1,8),nn(10134706),.55);let a=s(new Xt(.42,.42,.08,8).rotateX(Math.PI/2),r(1.7),1.25);a.userData.pulse=1,i=1.5;break}case"identity":{let a=s(new di(1.25,.12,16,80).rotateX(Math.PI/2),new Oe({color:new pe(15119394).multiplyScalar(1.6),toneMapped:!1}),0);a.userData.spin=1,s(new Sn(.55,32,20),nn(3055211,{emissive:3055211,emissiveIntensity:.7}),0),i=.7;break}case"siem":{s(new Xt(.9,1.1,.5,40),nn(2046052,{emissive:2046052,emissiveIntensity:.6}),-.6);for(let a=0;a<4;a++){let o=s(new di(1-a*.12,.06,10,56).rotateX(Math.PI/2),new Oe({color:new pe(16731486).multiplyScalar(1.8),toneMapped:!1}),-.2+a*.45);o.userData.spin=a%2?-1:1}s(new Ll(.35,.7,24),nn(16731486,{emissiveIntensity:.9}),1.85),i=2.3;break}case"internet":[[0,.9,0,1],[.9,.8,.2,.75],[-.85,.75,-.1,.8],[.3,1.4,-.2,.7],[-.3,1.35,.3,.65]].forEach(([a,o,l,h])=>{let c=s(new Sn(h,24,16),nn(14673647,{emissive:8358560,emissiveIntensity:.35,opacity:.75}),o);c.position.x=a,c.position.z=l}),i=2.1;break;default:s(new ct(.9,.4,.7),nn(t),.2),i=.45}return(n.st==="proposed"||n.st==="confirm")&&e.traverse(a=>{a.isMesh&&a.material&&a.material.opacity!==void 0&&(a.material=a.material.clone(),a.material.transparent=!0,a.material.opacity=Math.min(a.material.opacity,n.st==="proposed"?.55:.75))}),e.traverse(a=>{a.isMesh&&(a.userData.op0=a.material.opacity)}),e.userData.h=i,e}function JE(){let n={scene:new hi,pick:[],comps:{},zones:{},links:[],flowObjs:[],logs:[],ids:[],slabs:[],lbls:[],appComp:{},sel:null,hl:null,path:null,show:{zones:!0,links:!0,flows:ca,logs:!0,ids:!0,stacks:!0,badges:!0,proposed:!0,chips:!0},flowMode:"all"},e=n.scene;Re=n,e.background=new pe(527654),e.fog=new Oa(527654,.0016),e.add(new Xa(14674175,1053724,1.1));let t=new Gr(16777215,1.3);t.position.set(-30,60,40),e.add(t);let i=new E(...he.center),s=new fe(new an(300,200).rotateX(-Math.PI/2),new gt({color:396053,roughness:.95,metalness:.1}));s.position.set(i.x,-.03,i.z),e.add(s);let r=new Nl(260,130,1780292,989224);r.position.set(i.x,0,i.z),r.material.transparent=!0,r.material.opacity=.5,e.add(r),he.zones.forEach(c=>{let[f,d,u,g]=c.r,y=u-f,m=g-d,p=c.parent?.34:.14,v=new pe(c.c),x=new Nt,b=new fe(new ct(y,.12,m),new gt({color:v,emissive:v,emissiveIntensity:c.parent?.2:.1,transparent:!0,opacity:c.parent?.15:.1,roughness:.6,metalness:.1,depthWrite:!1}));b.position.set(f+y/2,p-.06,d+m/2),b.userData.nz=c,x.add(b);let L=[[f,d],[u,d],[u,g],[f,g],[f,d]].map(([M,A])=>new E(M,p+.01,A)),S=c.st!=="current",I=new Fa(new pt().setFromPoints(L),S?new Wa({color:v.clone().multiplyScalar(1.3),dashSize:.8,gapSize:.5,transparent:!0,opacity:.95}):new In({color:v.clone().multiplyScalar(1.3),transparent:!0,opacity:.95}));S&&I.computeLineDistances(),x.add(I),e.add(x),n.pick.push(b);let O=Tu(`<b>${P(c.n)}</b>${c.sub?`<small>${P(c.sub)}</small>`:""}${ps(c.st)}${(c.badges||[]).map($i).join("")}`,"nz"+(c.parent?" sub":""),e,new E(f+.2,p+.05,d+.2),"tl");O.inner.style.setProperty("--zc",c.c),O.inner.addEventListener("click",M=>{M.stopPropagation(),lt("z",c.id)}),n.lbls.push({o:O,kind:c.parent?"subzone":"zone",z:c,wp:O.position.clone()}),(c.tags||[]).forEach((M,A)=>{let B=Tu(P(M.t),"ntag",e,new E(u-.25,p+.05,d+.3+A*1.05),"tr");B.inner.addEventListener("click",F=>{F.stopPropagation(),lt("c",M.ref)}),n.lbls.push({o:B,kind:"tag",z:c,wp:B.position.clone()})}),n.zones[c.id]={z:c,g:x,slab:b,ln:I,y:p}});let a=c=>{let f=c.zone?n.zones[c.zone]:null,d=c.fy!=null?c.fy:f?f.y:0,u=new E(c.at[0],d,c.at[1]),g=ZE(c);g.position.copy(u),e.add(g);let y=g.userData.h;if(g.traverse(p=>{p.isMesh&&(p.userData.nc=c,n.pick.push(p))}),c._g=g,c._p=u,c._top=u.clone().setY(d+y),c._anchor=u.clone().setY(d+Math.min(y,.55)+.12),c.fy!=null){let p=new fe(new Xt(.04,.04,c.fy,8),new Oe({color:c.k==="siem"?16731486:15119394,transparent:!0,opacity:.22,toneMapped:!1}));p.position.set(u.x,c.fy/2,u.z),e.add(p),c._beam=p}let m=qt(`<b>${P(c.n)}</b>${c.sub?`<small>${P(c.sub)}</small>`:""}${ps(c.st)}${(c.badges||[]).map($i).join("")}`,"nc"+(c.k==="sign"?" sign":"")+(c.big?" big":"")+(c.chip?" chip":""),e,c._top.clone().add(new E(0,c.k==="siem"?.5:.32,0)));m.element.addEventListener("click",p=>{p.stopPropagation();let v=p.target.closest(".nb");if(v)return QE(c,v.dataset.b);lt("c",c.id)}),c._lb=m,n.lbls.push({o:m,kind:c.chip?"chip":"comp",c,wp:m.position.clone()}),(c.tags||[]).forEach((p,v)=>{let x=qt(P(p.t),"ntag",e,c._p.clone().add(new E(0,.15,1+v*.5)));x.element.addEventListener("click",b=>{b.stopPropagation(),lt("c",p.ref)}),n.lbls.push({o:x,kind:"ctag",c,wp:x.position.clone()})}),n.comps[c.id]=c};he.comps.forEach(a),he.comps.forEach(c=>(c.apps||[]).forEach(f=>{n.appComp[f]==null&&(n.appComp[f]=c.id)}));{let c={};Pe.forEach((f,d)=>{if(n.appComp[d]!=null||f.ph)return;let u=Pi[d];if(!u)return;let g=he.siteZones[u]||he.siteZones["*"];!g||!n.zones[g]||(c[g]=c[g]||[]).push(d)}),Object.entries(c).forEach(([f,d])=>{let u=n.zones[f].z,g=u.chips||[u.r[0]+.5,u.r[3]-1.4,u.r[2]-.5,u.r[3]-.3],y=g[2]-g[0],m=g[3]-g[1],p=Math.max(1,Math.min(d.length,Math.floor(y/1.1))),v=Math.ceil(d.length/p);d.forEach((x,b)=>{let L=Pe[x],S={id:"chip:"+x,n:L.n,sub:(L.code?L.code+" \xB7 ":"")+"catalogue application",zone:f,k:"chip",p:jE(L),st:"current",apps:[x],see:[],nodes:[],badges:[],tags:[],chip:!0,note:"The source does not draw this application; it is shown where the catalogue runs it.",slides:"\u2014",at:[g[0]+(b%p+.5)*y/p,g[1]+(Math.floor(b/p)+.5)*m/v]};a(S),n.appComp[x]=S.id,n.chips=(n.chips||[]).concat([S])})})}n.lpk=new ti(e,.42),he.links.forEach(c=>{let f=c.path.map(I=>n.comps[I]._anchor),d=_m(f,.8),u=ym[c.k]||10134706,y=c.k==="expressroute"||c.k==="dx"||c.k==="interconnect"?.09:c.k==="lan"||c.k==="nsg"?.035:.06,m=d.getLength(),p=Au(u,c.st,c.st==="current"?.95:.8);p.uniforms.L.value=m;let v=new fe(new on(d,Math.max(24,Math.round(m*3)),y,8),p);e.add(v);let x=new fe(new on(d,Math.max(12,Math.round(m)),.34,5),new Oe({visible:!1}));x.userData.nl=c,e.add(x),n.pick.push(x);let b={l:c,curve:d,mesh:v,hit:x,L:m,col:u};n.links.push(b),c._o=b;let L=Math.max(1,Math.round(m/5)),S=c.st==="current"?.9:.6;if(n.lpk.add(d,u,L,S,m/4,{l:b}),c.bi&&n.lpk.add({getPointAt:(I,O)=>d.getPointAt(1-I,O)},u,L,S,m/4,{l:b}),c.lbl){let I=d.getPointAt(.5),O=qt(`${P(c.n)}${ps(c.st)}`,"nl",e,I.clone().add(new E(0,.4,0)));O.element.addEventListener("click",M=>{M.stopPropagation(),lt("l",c.id)}),b.lb=O,n.lbls.push({o:O,kind:"link",l:c,wp:O.position.clone()})}}),n.lpk.build(),n.fpk=new ti(e,.34);let o={};(Ie.flows||[]).forEach((c,f)=>{let d=n.appComp[c[0]],u=n.appComp[c[1]];if(!d||!u||d===u)return;let g=n.comps[d],y=n.comps[u];if(!Hp.has(g.k)||!Hp.has(y.k))return;let m=cc(g.zone),p=cc(y.zone),v=m!==p,x=d<u?d+"|"+u:u+"|"+d,b=o[x]=(o[x]||0)+1,L=g._top.clone().add(new E(0,.04,0)),S=y._top.clone().add(new E(0,.04,0)),I=L.distanceTo(S),O=L.clone().lerp(S,.5);if(O.y=Math.max(L.y,S.y)+(v?2.4+I*.17:1+I*.13)+(b-1)*.35,b>1){let k=new E(S.z-L.z,0,L.x-S.x).normalize().multiplyScalar((b%2?1:-1)*Math.ceil((b-1)/2)*.5);O.add(k)}let M=new Dn(L,O,S),A=/deck arrow/i.test(c[2]||""),B=A?16769162:v?16762967:8380630,F=new fe(new on(M,40,A?.075:.03,6),new Oe({color:new pe(B).multiplyScalar(A?1.9:1.25),transparent:!0,opacity:A?.95:.42,toneMapped:!1,blending:kt,depthWrite:!1}));e.add(F);let se=new fe(new on(M,16,.22,5),new Oe({visible:!1}));e.add(se),n.pick.push(se);let U={fi:f,f:c,A:g,B:y,ca:d,cb:u,za:m,zb:p,cross:v,curve:M,mesh:F,hit:se,deck:A,col:B,op0:F.material.opacity};se.userData.nf=U,n.flowObjs.push(U),n.fpk.add(M,B,A?5:1,.5,M.getLength()/4,{f:U})}),n.fpk.build(),n.gpk=new ti(e,.3);let l=n.comps[he.siem],h=n.comps[he.idp];return(he.logs||[]).forEach(c=>{let f=n.comps[c.fr];if(!f||!l)return;let d=f._top.clone(),u=l._p.clone().add(new E(0,-.85,0)),g=d.clone().lerp(u,.5);g.y=Math.max(d.y,u.y)*.75+2;let y=new Dn(d,g,u),m=y.getLength(),p=Au(16731486,c.st,.7);p.uniforms.L.value=m;let v=new fe(new on(y,56,.032,6),p);e.add(v);let x=new fe(new on(y,20,.22,5),new Oe({visible:!1}));x.userData.nlog=c,e.add(x),n.pick.push(x);let b={x:c,curve:y,mesh:v,hit:x,A:f,kind:"log"};n.logs.push(b),n.gpk.add(y,16739192,2,.45,m/4,{g:b})}),(he.idlinks||[]).forEach(c=>{let f=n.comps[c.to];if(!f||!h)return;let d=h._p.clone().add(new E(0,-.3,0)),u=f._top.clone(),g=d.clone().lerp(u,.5);g.y=Math.max(d.y,u.y)+1.5;let y=new Dn(d,g,u),m=y.getLength(),p=Au(15119394,c.st,.75);p.uniforms.L.value=m;let v=new fe(new on(y,56,.035,6),p);e.add(v);let x=new fe(new on(y,20,.22,5),new Oe({visible:!1}));x.userData.nid=c,e.add(x),n.pick.push(x);let b={x:c,curve:y,mesh:v,hit:x,B:f,kind:"id"};n.ids.push(b),n.gpk.add(y,16765286,2,.45,m/4,{g:b})}),n.gpk.build(),n.stacks=[],(he.cols||[]).forEach(c=>{let f=new Nt;f.position.set(c.at[0],0,c.at[1]),e.add(f),he.rows.forEach((u,g)=>{let y=he.matrix[c.id][u.id],m=y.st==="current",p=new pe(qE[u.id]),v=new fe(new ct(2.5,.36,1.5),new gt({color:m?p:new pe(14260890),emissive:m?p:new pe(9062986),emissiveIntensity:m?.55:.35,transparent:!0,opacity:m?.92:.55,roughness:.4,metalness:.2}));v.position.y=.3+g*.52,f.add(v),v.userData.op0=v.material.opacity;let x=new ui(new Fr(v.geometry),m?new In({color:p.clone().multiplyScalar(1.6),toneMapped:!1}):new Wa({color:16756912,dashSize:.18,gapSize:.12}));m||x.computeLineDistances(),x.position.copy(v.position),f.add(x);let b=c.id+"|"+u.id;v.userData.ns={col:c,r:u,cell:y,key:b},n.pick.push(v);let L=Tu(`${u.b?$i(u.b):'<i class="nb" style="--bc:#6E8FCB">W</i>'} ${P(y.t)}`,"nslab"+(m?"":" tbc"),f,new E(1.38,.3+g*.52,0),"l");L.inner.addEventListener("click",I=>{I.stopPropagation(),lt("s",b)});let S=new E(c.at[0]+1.38,.3+g*.52,c.at[1]);n.slabs.push({m:v,edge:x,col:c,r:u,cell:y,key:b,lb:L}),n.lbls.push({o:L,kind:"slab",key:b,wp:S})});let d=qt(`<b>${P(c.n)}</b><small>Security stack${c.st==="current"?"":" \xB7 to confirm"}</small>`,"nstack",f,new E(0,.3+he.rows.length*.52+.45,0));n.lbls.push({o:d,kind:"stackhead",col:c,wp:new E(c.at[0],3.4,c.at[1])}),n.stacks.push({col:c,g:f,hd:d})}),n}function Jl(n){return n==="proposed"}function hc(){let n=Re;if(!n)return;let e=n.show;Object.values(n.zones).forEach(t=>{t.g.visible=e.zones}),Object.values(n.comps).forEach(t=>{let i=(e.chips||!t.chip)&&(e.proposed||!Jl(t.st));t._g.visible=i,t._beam&&(t._beam.visible=i)}),n.links.forEach(t=>{let i=e.links&&(e.proposed||!Jl(t.l.st));t.mesh.visible=t.hit.visible=i,t.lb&&(t.lb.visible=i)}),n.flowObjs.forEach(t=>{let i=e.flows&&n.flowMode!=="none"&&(n.flowMode==="all"||t.cross)&&t.A._g.visible&&t.B._g.visible;t.mesh.visible=t.hit.visible=i}),n.logs.forEach(t=>{let i=e.logs&&(e.proposed||!Jl(t.x.st));t.mesh.visible=t.hit.visible=i}),n.ids.forEach(t=>{let i=e.ids&&(e.proposed||!Jl(t.x.st));t.mesh.visible=t.hit.visible=i}),n.stacks.forEach(t=>t.g.visible=e.stacks),document.getElementById("labels").classList.toggle("nobadges",!e.badges),_o()}function _o(){let n=Re;if(!n)return;let e=n.hl,t=(i,s)=>!e||i.has(s);Object.values(n.comps).forEach(i=>{let s=t(e&&e.comps,i.id);i._g.traverse(r=>{r.isMesh&&r.material&&(r.material.opacity=(r.userData.op0??1)*(s?1:.13),r.material.transparent=!0)}),i._dim=!s,i._lb.element.classList.toggle("dim",!s),i._lb.element.classList.toggle("hl",!!e&&s)}),n.links.forEach(i=>{let s=t(e&&e.links,i.l.id);i.mesh.material.uniforms.op.value=s?e?1:i.l.st==="current"?.95:.8:.06,i.mesh.material.uniforms.k.value=e&&s?1.7:1,i.dim=!s,i.lb&&i.lb.element.classList.toggle("dim",!s)}),n.flowObjs.forEach(i=>{let s=t(e&&e.flows,i);i.mesh.material.opacity=s?e?.95:i.op0:.025,i.dim=!s}),n.logs.forEach(i=>{let s=t(e&&e.logs,i);i.mesh.material.uniforms.op.value=s?e?1:.7:.05,i.dim=!s}),n.ids.forEach(i=>{let s=t(e&&e.ids,i);i.mesh.material.uniforms.op.value=s?e?1:.75:.05,i.dim=!s}),n.slabs.forEach(i=>{let s=t(e&&e.slabs,i.key);i.m.material.opacity=i.m.userData.op0*(s?1:.25),i.m.material.emissiveIntensity=(i.cell.st==="current"?.55:.35)*(e&&s?1.9:1),i.lb.inner.classList.toggle("hl",!!e&&s),i.lb.inner.classList.toggle("dim",!s)}),[n.lpk,n.fpk,n.gpk].forEach(i=>i&&i.paths.forEach(s=>{let r=s.tag||{};s.dim=!!(r.l&&r.l.dim||r.f&&(r.f.dim||!r.f.mesh.visible)||r.g&&(r.g.dim||!r.g.mesh.visible)||r.l&&!r.l.mesh.visible)})),document.querySelectorAll("#netpanel [data-cell]").forEach(i=>i.classList.toggle("on",!!e&&e.slabs.has(i.dataset.cell))),document.querySelectorAll("#netpanel .nli[data-l]").forEach(i=>i.classList.toggle("on",!!e&&e.links.has(i.dataset.l)))}function Em(n,e){let t=Re,i={comps:new Set,links:new Set,flows:new Set,logs:new Set,ids:new Set,slabs:new Set},s=a=>he.cols.forEach(o=>he.rows.forEach(l=>{he.matrix[o.id][l.id].comps.includes(a)&&i.slabs.add(o.id+"|"+l.id)})),r=(a,o)=>{let l=he.routes[a+"|"+o]||he.routes[o+"|"+a];return l&&l.links.forEach(h=>{i.links.add(h);let c=t.links.find(f=>f.l.id===h);c&&c.l.path.forEach(f=>i.comps.add(f))}),l};if(n==="c"){if(!t.comps[e])return null;i.comps.add(e),t.links.forEach(o=>{o.l.path.includes(e)&&(i.links.add(o.l.id),o.l.path.forEach(l=>i.comps.add(l)))}),t.flowObjs.forEach(o=>{(o.ca===e||o.cb===e)&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb))}),t.logs.forEach(o=>{(o.x.fr===e||e===he.siem)&&(i.logs.add(o),i.comps.add(o.x.fr),i.comps.add(he.siem))}),t.ids.forEach(o=>{(o.x.to===e||e===he.idp)&&(i.ids.add(o),i.comps.add(o.x.to),i.comps.add(he.idp))}),s(e)}else if(n==="l"){let a=t.links.find(o=>o.l.id===e);if(!a)return null;i.links.add(e),a.l.path.forEach(o=>i.comps.add(o)),t.flowObjs.forEach(o=>{let l=he.routes[o.za+"|"+o.zb]||he.routes[o.zb+"|"+o.za];l&&l.links.includes(e)&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb))})}else if(n==="f"){let a=t.flowObjs.find(o=>o.fi===e);if(!a)return null;i.flows.add(a),i.comps.add(a.ca),i.comps.add(a.cb),a.cross&&r(a.za,a.zb)}else if(n==="pair"){let[a,o]=e.split("|");t.flowObjs.forEach(l=>{(l.za===a&&l.zb===o||l.za===o&&l.zb===a)&&(i.flows.add(l),i.comps.add(l.ca),i.comps.add(l.cb))}),a!==o&&r(a,o)}else if(n==="obj"){t.flowObjs.forEach(o=>{o.f[3]&&o.f[3].o===e&&(i.flows.add(o),i.comps.add(o.ca),i.comps.add(o.cb),o.cross&&r(o.za,o.zb))});let a=t.appComp[Ie.objects[e].sor];a&&i.comps.add(a)}else if(n==="std")he.standards.find(a=>a.id===e).comps.forEach(a=>i.comps.add(a)),t.links.forEach(a=>{let o=a.l.path;i.comps.has(o[0])&&i.comps.has(o[o.length-1])&&i.links.add(a.l.id)});else if(n==="s"){let[a,o]=e.split("|"),l=he.matrix[a][o];i.slabs.add(e),l.comps.forEach(h=>i.comps.add(h)),o==="detect"&&t.logs.forEach(h=>{l.comps.includes(h.x.fr)&&(i.logs.add(h),i.comps.add(he.siem))}),o==="identity"&&t.ids.forEach(h=>{l.comps.includes(h.x.to)&&(i.ids.add(h),i.comps.add(he.idp))}),o==="network"&&t.links.forEach(h=>{h.l.path.some(c=>l.comps.includes(c))&&i.links.add(h.l.id)})}else if(n==="z"){let a=l=>{let h=l.zone;for(;h;){if(h===e)return!0;h=t.zones[h]?t.zones[h].z.parent:null}return!1};Object.values(t.comps).forEach(l=>{a(l)&&i.comps.add(l.id)}),t.flowObjs.forEach(l=>{(i.comps.has(l.ca)||i.comps.has(l.cb))&&i.flows.add(l)}),t.links.forEach(l=>{l.l.path.some(h=>i.comps.has(h))&&i.links.add(l.l.id)}),t.logs.forEach(l=>{i.comps.has(l.x.fr)&&i.logs.add(l)}),t.ids.forEach(l=>{i.comps.has(l.x.to)&&i.ids.add(l)});let o=t.zones[e].z;o.col&&he.rows.forEach(l=>i.slabs.add(o.col+"|"+l.id))}else if(n==="g"||n==="i"){let a=(n==="g"?t.logs:t.ids).find(o=>(n==="g"?o.x.fr:o.x.to)===e);if(!a)return null;(n==="g"?i.logs:i.ids).add(a),i.comps.add(e),i.comps.add(n==="g"?he.siem:he.idp)}return i}function lt(n,e,t={}){let i=Re;if(!i)return;document.body.classList.remove("noright"),ha();let s=Em(n,e);s&&(i.sel={type:n,id:e},i.hl=s,_o(),ib(n,e),bo(),t.noFly||sd(s))}function Eo(){let n=Re;n&&(ha(),n.sel=null,n.hl=null,_o(),bm(),bo(),document.querySelectorAll("#netpanel .npath").forEach(e=>e.classList.remove("on")))}function KE(){if(Re&&(Re.sel||Re.path))return Eo();da()}function QE(n,e){let t=Re;lt("c",n.id,{noFly:!0});let i=n.zone?(t.zones[cc(n.zone)]||{}).z:null,s=i&&i.col,r=he.rows.find(a=>a.b===e);s&&r?lt("s",s+"|"+r.id,{noFly:!0}):Ct(`<div class="nm">${P(Ai[e][0])}</div><div class="ip">${e} \xB7 control layer</div><p class="nsm">${P(n.n)} carries the ${P(Ai[e][0])} badge.</p>`)}function no(n){return`<table>${n.filter(e=>e[1]).map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("")}</table>`}function Ru(n){let e=he.cols.find(t=>t.id===n);return e?`<div class="rel"><b>Security controls \xB7 ${P(e.n)}</b></div><table class="nmini">${he.rows.map(t=>{let i=he.matrix[n][t.id];return`<tr class="${i.st==="current"?"":"tbc"}" data-cell="${n}|${t.id}"><td>${t.b?$i(t.b):""} ${P(t.n)}</td><td><b>${P(i.t)}</b><br>${P(i.d)}${i.st!=="current"?" "+ps(i.st):""}</td></tr>`}).join("")}</table>`:""}function eb(n){let e=[...n.apps||[],...n.see||[]];return e.length?`<div class="rel"><b>Catalogue applications</b><br>${[...new Set(e)].map(t=>`<span class="tag" data-app="${t}">${P(Pe[t].n)}${Pe[t].code?" \xB7 "+Pe[t].code:""}</span>`).join("")}</div>`:""}function tb(n,e){return n.map(t=>{let i=t.ca===e,s=uo(t.f[2]);return`<div class="nfl" data-fi="${t.fi}">${i?"\u2192":"\u2190"} <b>${P(Pe[t.f[i?1:0]].n)}</b><em>${P(Si(i?t.zb:t.za))}</em>${s?`<small>${P(s.slice(0,130))}</small>`:""}</div>`}).join("")}function Si(n){return Re&&Re.zones[n]?Re.zones[n].z.n:n}function nb(n){for(let e of n.nodes||[])if(Te[e])return Te[e];for(let e of[...n.apps||[],...n.see||[]]){let t=Pi[e],i=Pe[e].nodes.map(s=>Te[s]).filter(s=>s.site===t).sort((s,r)=>Math.abs(s.L-3)-Math.abs(r.L-3));if(i.length)return i[0]}return null}function ib(n,e){let t=Re;if(n==="obj")return Ct(Dm(e)),ea();if(n==="std")return Ct(yb(e)),ea();if(n==="c"){let i=t.comps[e],s=cc(i.zone),r=t.zones[s]?t.zones[s].z:null,a=r&&r.col,o=t.flowObjs.filter(u=>u.ca===e||u.cb===e),l=t.links.filter(u=>u.l.path.includes(e)),h=nb(i),c=t.logs.filter(u=>u.x.fr===e),f=t.ids.filter(u=>u.x.to===e);Ct(`<div class="nm">${P(i.n)}</div><div class="ip">${P(i.sub||"")}</div><div><span class="nchip ${i.st}">${Yt[i.st]||"Current"}</span><span class="nchip">${P(vm[i.k]||i.k)}</span>${(i.badges||[]).map(u=>`<span class="nchip">${$i(u)} ${P(Ai[u][0])}</span>`).join("")}${i.layer?`<span class="nchip">${$i(i.layer)} ${P(Ai[i.layer][0])}</span>`:""}</div>
   ${no([["Environment",P(r?r.n:"Cross-cutting")+(i.zone&&i.zone!==s?" \xB7 "+P(t.zones[i.zone].z.n):"")],["Source",P(i.slides||"")],["Status",(Yt[i.st]||"Current")+(i.st==="proposed"?" \u2014 not yet in place":i.st==="confirm"?" \u2014 marked to confirm in the source":"")]])}
   ${i.note?`<p class="nsm">${P(i.note)}</p>`:""}${i.cat?`<p class="nsm"><b>Catalogue:</b> ${P(i.cat.replace(/^Catalogue:\s*/,""))}</p>`:""}
   ${(i.tags||[]).length?`<div class="rel"><b>Security tools tagged here</b><br>${i.tags.map(u=>`<span class="tag" data-nc="${u.ref}">${P(u.t)}</span>`).join("")}</div>`:""}
   ${l.length?`<div class="rel"><b>Network links (${l.length})</b><br>${l.map(u=>`<span class="tag" data-nl="${u.l.id}">${P(u.l.n)}${u.l.st!=="current"?" \xB7 "+Yt[u.l.st]:""}</span>`).join("")}</div>`:""}
   ${c.length?`<div class="rel"><b>Detect & respond</b><br>${c.map(u=>`<span class="tag" data-nc="${he.siem}">${P(u.x.n)}${u.x.st!=="current"?" \xB7 "+Yt[u.x.st]:""}</span>`).join("")}</div>`:""}
   ${f.length?`<div class="rel"><b>Identity</b><br>${f.map(u=>`<span class="tag" data-nc="${he.idp}">${P(u.x.n)}${u.x.st!=="current"?" \xB7 "+Yt[u.x.st]:""}</span>`).join("")}</div>`:""}
   ${e===he.siem?`<div class="rel"><b>Log sources (${t.logs.length})</b></div>${t.logs.map(u=>`<div class="nfl" data-nc="${u.x.fr}"><b>${P(t.comps[u.x.fr].n)}</b> ${ps(u.x.st)}<small>${P(u.x.n)}</small></div>`).join("")}`:""}
   ${e===he.idp?`<div class="rel"><b>Federation (${t.ids.length})</b></div>${t.ids.map(u=>`<div class="nfl" data-nc="${u.x.to}"><b>${P(t.comps[u.x.to].n)}</b> ${ps(u.x.st)}<small>${P(u.x.n)}</small></div>`).join("")}`:""}
   ${o.length?`<div class="rel"><b>Application data flows (${o.length})</b></div>${tb(o,e)}`:""}
   ${a?Ru(a):""}${eb(i)}
   ${h?`<div class="row" style="margin-top:10px"><button class="ghost" id="nOpen">Open in the 7-layer view \xB7 ${P(ut[h.site].name.slice(0,26))}</button></div>`:""}`);let d=document.getElementById("nOpen");d&&(d.onclick=()=>Tm(h.site,h))}else if(n==="l"){let s=t.links.find(a=>a.l.id===e).l,r=t.flowObjs.filter(a=>{let o=he.routes[a.za+"|"+a.zb]||he.routes[a.zb+"|"+a.za];return o&&o.links.includes(e)});Ct(`<div class="nm">${P(s.n)}</div><div class="ip">${P(xm[s.k]||s.k)}</div><div><span class="nchip ${s.st}">${Yt[s.st]}</span><span class="nchip">${s.bi?"Two-way":"One-way"}</span></div>
   <div class="rel"><b>Path</b><br>${s.path.map(a=>`<span class="tag" data-nc="${a}">${P(t.comps[a].n)}</span>`).join(" \u2192 ")}</div>${no([["Source",P(s.slides)]])}
   ${s.note?`<p class="nsm">${P(s.note)}</p>`:""}${s.cat?`<p class="nsm"><b>Catalogue:</b> ${P(s.cat)}</p>`:""}
   ${r.length?`<div class="rel"><b>Data that uses this link (${r.length})</b></div>${r.slice(0,40).map(a=>`<div class="nfl" data-fi="${a.fi}"><b>${P(Pe[a.f[0]].n)}</b> \u2192 <b>${P(Pe[a.f[1]].n)}</b><small>${P(Si(a.za))} \u2192 ${P(Si(a.zb))}</small></div>`).join("")}`:""}
   <p class="nsm">The moving lights show the direction.</p>`)}else if(n==="f")Ct(Im(e));else if(n==="s"){let[i,s]=e.split("|"),r=he.cols.find(l=>l.id===i),a=he.rows.find(l=>l.id===s),o=he.matrix[i][s];Ct(`<div class="nm">${P(o.t)}</div><div class="ip">${P(r.n)} \xB7 ${P(a.n)}</div><div><span class="nchip ${o.st}">${Yt[o.st]}</span>${a.b?`<span class="nchip">${$i(a.b)} ${P(Ai[a.b][0])}</span>`:""}</div><p class="nsm" style="font-size:12px;color:#e8edf5">${P(o.d)}</p><p class="nsm">${P(a.q)}.</p>
   <div class="rel"><b>Where it applies in 3D</b><br>${o.comps.map(l=>`<span class="tag" data-nc="${l}">${P(t.comps[l]?t.comps[l].n:l)}</span>`).join("")}</div>${Ru(i)}`)}else if(n==="z"){let i=t.zones[e].z,s=t.hl,r=[...s.flows],a=r.filter(o=>s.comps.has(o.ca)&&s.comps.has(o.cb)).length;Ct(`<div class="nm">${P(i.n)}</div><div class="ip">${P(i.sub||"")}</div><div><span class="nchip ${i.st}">${Yt[i.st]}</span></div>${i.note?`<p class="nsm">${P(i.note)}</p>`:""}${no([["Components",s.comps.size],["Application flows",`${r.length} (${a} within, ${r.length-a} crossing)`],["Network links",s.links.size],["Source",P(i.slides||"")]])}${i.col?Ru(i.col):""}`)}else if(n==="pair"){let[i,s]=e.split("|"),r=Re.hl,a=i!==s?he.routes[i+"|"+s]||he.routes[s+"|"+i]:null;Ct(`<div class="nm">${P(Si(i))} \u21C4 ${P(Si(s))}</div><div class="ip">${r.flows.size} application data flows</div>${i!==s?`<p class="nsm">${a?`<span class="nchip ${a.st}">${Yt[a.st]}</span> ${P(a.t)}`:"No path is on record between these zones."}</p>`:""}${[...r.flows].map(o=>`<div class="nfl" data-fi="${o.fi}"><b>${P(Pe[o.f[0]].n)}</b> \u2192 <b>${P(Pe[o.f[1]].n)}</b>${uo(o.f[2])?`<small>${P(uo(o.f[2]).slice(0,120))}</small>`:""}</div>`).join("")}`)}else if(n==="g"||n==="i"){let i=(n==="g"?t.logs:t.ids).find(s=>(n==="g"?s.x.fr:s.x.to)===e);Ct(`<div class="nm">${P(i.x.n)}</div><div class="ip">${n==="g"?"Security log stream \u2192 the SIEM":"Identity federation from the identity provider"}</div><div><span class="nchip ${i.x.st}">${Yt[i.x.st]}</span></div>${no([["Component",`<span class="tag" data-nc="${e}">${P(t.comps[e].n)}</span>`],["Source",P(i.x.slides)]])}`)}ea()}function ea(){let n=document.getElementById("inspector");n.querySelectorAll("[data-nc]").forEach(e=>e.onclick=()=>lt("c",e.dataset.nc)),n.querySelectorAll("[data-nl]").forEach(e=>e.onclick=()=>lt("l",e.dataset.nl)),n.querySelectorAll("[data-fi]").forEach(e=>e.onclick=()=>lt("f",+e.dataset.fi)),n.querySelectorAll("tr[data-cell]").forEach(e=>e.onclick=()=>lt("s",e.dataset.cell))}function bm(){let n=Re,e=n.links.filter(r=>r.l.st==="current").length,t=n.flowObjs.filter(r=>r.cross).length,i=he.cols.length*he.rows.length,s=he.cols.reduce((r,a)=>r+he.rows.filter(o=>he.matrix[a.id][o.id].st!=="current").length,0);Ct(`<div class="nm">Follow each connection</div><p class="nsm big">Each platform is a zone. Each tube is a network path. The arcs are business data that moves between applications.</p><ul class="nhelp"><li><b>Select anything</b> to see what connects to it, and what protects it.</li><li><b>Red lines</b> take security events to one team. <b>Gold lines</b> are sign-ins.</li><li><b>Stacks</b> beside each zone show five controls: work, identity, network, data and response.</li></ul>
  ${no([["Zones",he.zones.filter(r=>!r.parent).length],["Components",Object.keys(n.comps).length],["Network links",n.links.length+" ("+e+" in use, "+(n.links.length-e)+" planned)"],["Application data flows",n.flowObjs.length+" \xB7 "+t+" go between zones"],["Controls",i-s+" in use \xB7 "+s+" planned or to confirm"]])}
  <p class="nsm">Play a journey from the list to follow it, step by step.</p>`),ea()}function sb(n){let e=Re;Ct(`<div class="nm">${P(n.n)}</div><div class="ip">Journey</div>${n.note?`<p class="nsm">${P(n.note)}</p>`:""}
 ${n.mode==="logs"?`<ol class="nsteps">${e.logs.map(t=>`<li data-nc="${t.x.fr}"><b>${P(e.comps[t.x.fr].n)}</b> ${ps(t.x.st)}<br>${P(t.x.n)}</li>`).join("")}</ol>`:n.mode==="ids"?`<ol class="nsteps">${e.ids.map(t=>`<li data-nc="${t.x.to}"><b>${P(e.comps[t.x.to].n)}</b> ${ps(t.x.st)}<br>${P(t.x.n)}</li>`).join("")}</ol>`:`<ol class="nsteps">${n.steps.map((t,i)=>`<li data-step="${i}" data-nc="${t.c}"><b>${P(e.comps[t.c].n)}</b><br>${P(t.t)}</li>`).join("")}</ol>`}
 ${n.links.length?`<div class="rel"><b>Links used</b><br>${n.links.map(t=>`<span class="tag" data-nl="${t}">${P(e.links.find(i=>i.l.id===t).l.n)}</span>`).join("")}</div>`:""}<p class="nsm">Esc or click empty space to stop.</p>`),ea()}function ha(){let n=Re;if(!n||!n.path)return;let e=n.path;[e.tube,e.comet].forEach(t=>{t&&(n.scene.remove(t),t.geometry.dispose())}),e.trail&&e.trail.pts&&(n.scene.remove(e.trail.pts),e.trail.geo.dispose()),e.cap&&(e.cap.element.remove(),n.scene.remove(e.cap)),n.path=null,document.querySelectorAll("#netpanel .npath").forEach(t=>t.classList.remove("on"))}function ua(n){let e=Re;if(!e)return;document.body.classList.remove("noright");let t=he.paths.find(y=>y.id===n);if(!t)return;ha(),e.sel={type:"p",id:n},document.querySelectorAll("#netpanel .npath").forEach(y=>y.classList.toggle("on",y.dataset.p===n));let i={comps:new Set,links:new Set(t.links),flows:new Set,logs:new Set,ids:new Set,slabs:new Set};if(t.mode==="logs"?(e.logs.forEach(y=>{i.logs.add(y),i.comps.add(y.x.fr)}),i.comps.add(he.siem),he.cols.forEach(y=>i.slabs.add(y.id+"|detect"))):t.mode==="ids"?(e.ids.forEach(y=>{i.ids.add(y),i.comps.add(y.x.to)}),i.comps.add(he.idp),he.cols.forEach(y=>i.slabs.add(y.id+"|identity"))):t.steps.forEach(y=>i.comps.add(y.c)),e.hl=i,_o(),sb(t),bo(),t.mode){sd(i);return}let s=t.steps.map(y=>e.comps[y.c]._anchor.clone().add(new E(0,.3,0))),r=_m(s,1.4),a=[0],o=0;r.curves.forEach(y=>{o+=y.getLength(),a.push(o)});let l=o,h=t.st==="current"?16765286:t.st==="proposed"?16753691:16751266,c=new fe(new on(r,Math.max(40,Math.round(l*4)),.13,8),new Oe({color:new pe(h).multiplyScalar(1.6),transparent:!0,opacity:.55,toneMapped:!1,blending:kt,depthWrite:!1}));c.geometry.setDrawRange(0,0);let f=new fe(new Sn(.34,24,16),new Oe({color:new pe(16777215).multiplyScalar(3),toneMapped:!1}));e.scene.add(c,f);let d=new ti(e.scene,.95);for(let y=0;y<16;y++)d.paths.push({curve:r,c:new pe(h),t:0,sp:0,dim:!1,tag:null});d.build();let u=qt("","ncap",e.scene,new E);e.path={p:t,curve:r,tube:c,comet:f,trail:d,cap:u,u:0,dur:Math.max(8,l/5),stepU:a.map(y=>y/l),step:-1,hold:0,count:c.geometry.index?c.geometry.index.count:0};let g=new Ln;s.forEach(y=>g.expandByPoint(y)),wm(g)}function rb(n){let e=Re,t=e.path;if(t.hold>0){t.hold-=n,t.hold<=0&&(t.u=0,t.step=-1);return}t.u+=n/t.dur,t.u>=1&&(t.u=1,t.hold=2.2);let i=t.u;t.comet.position.copy(t.curve.getPointAt(Math.min(i,1))),t.tube.geometry.setDrawRange(0,Math.floor(t.count*i/6)*6),t.trail.paths.forEach((r,a)=>{r.t=Math.max(0,i-a*.006)}),t.trail.paths.forEach((r,a)=>{let o=t.curve.getPointAt(r.t);t.trail.pos[a*3]=o.x,t.trail.pos[a*3+1]=o.y,t.trail.pos[a*3+2]=o.z;let l=2.2*(1-a/16);t.trail.col[a*3]=r.c.r*l,t.trail.col[a*3+1]=r.c.g*l,t.trail.col[a*3+2]=r.c.b*l}),t.trail.geo.attributes.position.needsUpdate=!0,t.trail.geo.attributes.color.needsUpdate=!0;let s=0;for(let r=0;r<t.stepU.length;r++)t.stepU[r]<=i+.002&&(s=r);if(s!==t.step){t.step=s;let r=t.p.steps[s],a=e.comps[r.c];t.cap.position.copy(a._top).add(new E(0,2.1,0)),t.cap.element.innerHTML=`<b>${s+1}. ${P(a.n)}</b>${P(r.t)}`,document.querySelectorAll("#inspector .nsteps li").forEach((o,l)=>o.classList.toggle("on",l===s)),a._g.scale.setScalar(1.25),setTimeout(()=>{a._g&&a._g.scale.setScalar(1)},500)}}function ed(n,e,t=1.2){let i=Ve.position.clone(),s=Ce.target.clone();Un(t,r=>{let a=hn(r);Ve.position.lerpVectors(i,n,a),Ce.target.lerpVectors(s,e,a)})}function Mm(){return innerWidth<900?innerWidth:innerWidth-330-Xu()}function td(){let n=new E(...he.center),e=Math.min(330,Math.max(104/(.83*Math.min(Mm()/innerHeight,2)),84));return new E(n.x,e*.8,n.z+e*.6)}function nd(){ed(td(),new E(...he.center),1.4)}function id(n){let e=new E(...he.center);ed(n==="top"?new E(e.x+.01,118,e.z+.01):n==="front"?new E(e.x,20,e.z+96):n==="side"?new E(e.x+104,24,e.z):td(),e)}function wm(n){let e=n.getCenter(new E),t=Math.max(9,n.getSize(new E).length())*Math.max(1,Math.min(2.6,1.5*innerHeight/Mm()+.1)),i=Ve.position.clone().sub(Ce.target);i.y=0,i.lengthSq()<1e-6&&i.set(0,0,1),i.normalize(),ed(e.clone().add(i.multiplyScalar(t*.78)).add(new E(0,t*.66,0)),e)}function sd(n){let e=Re,t=new Ln;n.comps.forEach(i=>{let s=e.comps[i];s&&s._g.visible&&t.expandByPoint(s._top)}),t.isEmpty()||wm(t)}var dM=new E;function ab(n){let e=Re;if(!e)return;let t=Ve.position;e.links.forEach(r=>{r.mesh.material.uniforms.t.value=yt}),e.logs.forEach(r=>{r.mesh.material.uniforms.t.value=yt}),e.ids.forEach(r=>{r.mesh.material.uniforms.t.value=yt}),Object.values(e.comps).forEach(r=>r._g.children.forEach(a=>{if(a.userData.spin&&(a.rotation.y=yt*.8*a.userData.spin),a.userData.pulse){let o=1+.18*Math.sin(yt*4);a.scale.setScalar(o)}})),e.lpk.pts&&e.lpk.update(n),e.fpk.pts&&(e.fpk.pts.visible=e.show.flows&&e.flowMode!=="none",e.fpk.update(n)),e.gpk.pts&&e.gpk.update(n),e.path&&!e.path.p.mode&&rb(n);let i=e.hl,s=cn.lbl;e.lbls.forEach(r=>{let a=r.o,o=!0,l=t.distanceTo(r.wp);switch(r.kind){case"zone":o=e.show.zones;break;case"subzone":o=e.show.zones&&l<100*s;break;case"tag":o=e.show.zones&&e.show.badges&&l<52*s;break;case"comp":o=r.c._g.visible&&(i&&i.comps.has(r.c.id)||(r.c.big?l<400:l<74*s)),i&&!i.comps.has(r.c.id)&&l>30*s&&(o=!1);break;case"chip":o=r.c._g.visible&&(i&&i.comps.has(r.c.id)||l<17*s);break;case"ctag":o=r.c._g.visible&&e.show.badges&&l<40*s;break;case"link":o=r.l._o.mesh.visible&&(i&&i.links.has(r.l.id)||!i&&l<70*s);break;case"slab":o=e.show.stacks&&(i&&i.slabs.has(r.key)||l<30*s);break;case"stackhead":o=e.show.stacks&&l<90*s;break}a.visible=o}),e.path&&e.path.cap&&(e.path.cap.visible=!0)}function Ic(){!he||ht==="trans"||$n||Mt||(ht="trans",vo(),Ce.autoRotate=!1,Ci.style.opacity=1,setTimeout(()=>{if(Ws.length=0,ee&&Ec(),_c(Ot),Re?qu(Re.scene):(JE(),ub()),Mt=!0,document.body.classList.add("netmode"),sn.scene=Re.scene,jt.strength=.5,jt.threshold=.72,jt.radius=.45,Vt.toneMappingExposure=1,Ce.minDistance=2.5,Ce.maxDistance=340,Ce.maxPolarAngle=Math.PI*.49,Ce.target.set(...he.center),!Gn&&!Re.sel&&document.body.classList.add("noright"),Ve.position.copy(td()).multiplyScalar(1.35),hc(),ht="net",nd(),la(),bo(),Re.sel){let n=Re.sel;Re.sel=null,n.type==="p"?ua(n.id):lt(n.type,n.id,{noFly:!0})}else bm();Ci.style.opacity=0,rd()},600))}function da(n){!Mt||ht==="trans"||(ht="trans",vo(),Ci.style.opacity=1,setTimeout(()=>{Ws.length=0,ha(),_c(Re.scene),Mt=!1,document.body.classList.remove("netmode"),qu(Ot),sn.scene=Ot,jt.strength=.8,jt.threshold=.45,jt.radius=.4,Vt.toneMappingExposure=1.05,Ce.minDistance=bt+1.5,Ce.maxDistance=900,Ce.maxPolarAngle=Math.PI,Ce.target.set(0,0,0),Ve.position.copy(ni(33,42,bt+(Gn?300:165))),ht="globe",Ce.autoRotate=Gi,document.getElementById("inspector").innerHTML=gm,la(),Jt(),Sc(),_s(),Wi(),document.getElementById("layerctl").style.display="none",Ci.style.opacity=0,rd(),n&&n()},600))}var Sm=new hi;Sm.background=new pe(527654);function Tm(n,e){ht==="trans"||!Mt||(Ws.length=0,ha(),sn.scene=Sm,_c(Re.scene),Mt=!1,document.body.classList.remove("netmode"),document.getElementById("inspector").innerHTML=gm,rd(),io=e||null,Lu(n))}function rd(){let n=document.getElementById("vEst"),e=document.getElementById("vNet");n&&n.classList.toggle("on",!Mt),e&&e.classList.toggle("on",Mt)}function ob(){return`<div class="s">${P(Qn.org)} \xB7 ${P(he.sub)}</div><div class="t">${P(he.title)}</div>`}function bo(){let n=document.getElementById("crumbs"),e=Re,t="";if(e&&e.sel){let s=e.sel,r=s.type==="c"?e.comps[s.id].n:s.type==="l"?e.links.find(a=>a.l.id===s.id).l.n:s.type==="f"?Pe[Ie.flows[s.id][0]].n+" \u2192 "+Pe[Ie.flows[s.id][1]].n:s.type==="s"?he.matrix[s.id.split("|")[0]][s.id.split("|")[1]].t:s.type==="z"?e.zones[s.id].z.n:s.type==="pair"?s.id.split("|").map(Si).join(" \u21C4 "):s.type==="obj"?Ie.objects[s.id].n:s.type==="std"?he.standards.find(a=>a.id===s.id).n:s.type==="p"?he.paths.find(a=>a.id===s.id).n:s.id;t=`<span class="sep">\u203A</span><b>${P(String(r).slice(0,46))}</b>`}n.innerHTML=`<a data-c="globe">Globe</a><span class="sep">\u203A</span>${t?'<a data-c="net">':"<b>"}${P(he.title)}${t?"</a>":"</b>"}${t}<button class="ghost" id="upBtn" title="Back (Esc)" style="margin-inline-start:8px">Back</button>`,n.querySelector('[data-c="globe"]').onclick=()=>da(()=>{Hn=null,ia(),Jt()});let i=n.querySelector('[data-c="net"]');i&&(i.onclick=Eo),document.getElementById("upBtn").onclick=bc}function lb(n){let e=Re;if(n.t==="c"){let t=e.comps[n.id];return`<b>${P(t.n)}</b>${t.sub?"<br>"+P(t.sub):""}<br>${P(vm[t.k]||t.k)} \xB7 ${Yt[t.st]||"Current"}${(t.badges||[]).length?"<br>"+t.badges.map(i=>P(Ai[i][0])).join(" \xB7 "):""}${t.note?'<br><span style="color:#c9d3e3">'+P(t.note.slice(0,140))+"</span>":""}`}if(n.t==="l"){let t=e.links.find(i=>i.l.id===n.id).l;return`<b>${P(t.n)}</b><br>${P(xm[t.k]||t.k)} \xB7 ${Yt[t.st]}<br><span style="color:#c9d3e3">${P((t.note||"").slice(0,140))}</span>`}if(n.t==="f"){let t=e.flowObjs.find(i=>i.fi===n.fi);return`<b>${P(Pe[t.f[0]].n)} \u2192 ${P(Pe[t.f[1]].n)}</b><br>${P(Si(t.za))}${t.cross?" \u2192 "+P(Si(t.zb)):" (within)"}<br><span style="color:#c9d3e3">${P(uo(t.f[2]).slice(0,120))}</span>`}if(n.t==="s"){let[t,i]=n.id.split("|"),s=he.matrix[t][i];return`<b>${P(s.t)}</b><br>${P(he.cols.find(r=>r.id===t).n)} \xB7 ${P(he.rows.find(r=>r.id===i).n)}<br><span style="color:#c9d3e3">${P(s.d)}</span><br>${s.st==="current"?"Current":Yt[s.st]}`}if(n.t==="g"||n.t==="i")return`<b>${P(n.x.n)}</b><br>${n.t==="g"?"Log stream \u2192 the SIEM":"Identity federation"} \xB7 ${Yt[n.x.st]}`;if(n.t==="z"){let t=e.zones[n.id].z;return`<b>${P(t.n)}</b><br>${P(t.sub||"")}<br>${Yt[t.st]}`}return""}function cb(){let n=Re;if(!n)return null;let e=n.pick.filter(a=>{let o=a;for(;o;){if(o.visible===!1)return!1;o=o.parent}return!0}),t=Kr.intersectObjects(e,!1);if(!t.length)return null;let i=t[0].distance,s=null;for(let a of t){if(a.distance>i+8)break;let o=a.object.userData,l=o.nc?o.nc._dim&&n.hl?5:0:o.ns?1:o.nl?2:o.nlog||o.nid?3:o.nf?o.nf.dim&&n.hl?7:4:o.nz?6:9;l<9&&(!s||l<s.pr)&&(s={pr:l,u:o})}if(!s)return null;let r=s.u;return{net:r.nc?{t:"c",id:r.nc.id}:r.ns?{t:"s",id:r.ns.key}:r.nl?{t:"l",id:r.nl.id}:r.nlog?{t:"g",id:r.nlog.fr,x:r.nlog}:r.nid?{t:"i",id:r.nid.to,x:r.nid}:r.nf?{t:"f",fi:r.nf.fi}:{t:"z",id:r.nz.id}}}function hb(n){yn("details"),n.t==="f"?lt("f",n.fi):lt(n.t,n.id)}function ub(){let n=document.getElementById("netpanel");if(!n||!Re)return;let e=Re,t={};e.flowObjs.forEach(a=>{let o=a.za<a.zb?a.za+"|"+a.zb:a.zb+"|"+a.za;t[o]=(t[o]||0)+1});let i=Object.entries(t).sort((a,o)=>o[1]-a[1]),s=[["zones","Zones"],["links","Network links"],["flows","Data flows"],["logs","Security logs"],["ids","Sign-in links"],["stacks","Control stacks"],["badges","Badges"],["proposed","Planned items"],["chips","Other applications"]];n.innerHTML=`<header><h3 id="npHead" title="Show or hide this panel">${P(he.title)} <span class="npt">\u25BE</span></h3><div class="nsub">${P(he.sub)}</div><div class="nleg"><span><i class="ls cur"></i>In use</span><span><i class="ls prop"></i>Planned</span><span><i class="ls tbc"></i>To confirm</span><span><i class="ls flw"></i>Data</span><span><i class="ls log"></i>Logs</span><span><i class="ls idf"></i>Sign-in</span></div></header>
 <div class="nbody"><section><h5>Journeys <span>press to play</span></h5>${he.paths.map(a=>`<button class="ghost npath" data-p="${a.id}">${P(a.n)}<small>${P(a.note)}</small></button>`).join("")}</section>
 <section><h5>Follow the business data</h5><div class="chips">${Ie.objects.map((a,o)=>`<button type="button" class="chip" data-ob="${o}"><i class="cl ${ad(a)}"></i>${P(a.n)}</button>`).join("")}</div></section>
 <section><h5>Rules and standards</h5><div class="chips">${he.standards.map(a=>`<button type="button" class="chip" data-sd="${a.id}">${P(a.n)}</button>`).join("")}</div></section>
 <section><h5>Control matrix <span>select a cell</span></h5><table class="nmx"><tr><th style="background:transparent"></th>${he.cols.map(a=>`<th style="background:${a.c}">${P(a.n)}</th>`).join("")}</tr>${he.rows.map(a=>`<tr><td class="rh">${a.b?$i(a.b):""} ${P(a.n)}</td>${he.cols.map(o=>{let l=he.matrix[o.id][a.id];return`<td class="${l.st==="current"?"":"tbc"}" data-cell="${o.id}|${a.id}" title="${P(l.t+": "+l.d)}">${P(l.t)}</td>`}).join("")}</tr>`).join("")}</table><p class="nsm">Light: in use. Pink: planned or to confirm.</p></section>
 <section><h5>Network connectivity </h5>${e.links.map(a=>`<div class="nli" data-l="${a.l.id}"><i style="background:${a.l.st==="current"?gs(a.col):`repeating-linear-gradient(90deg,${gs(a.col)} 0 4px,transparent 4px 7px)`}"></i><span>${P(a.l.n)}</span><em>${Yt[a.l.st]}</em></div>`).join("")}</section>
 <section><h5>Data flows between environments</h5>${i.map(([a,o])=>{let[l,h]=a.split("|");return`<div class="nli" data-pair="${a}"><i style="background:${l===h?"#7FE0D6":"#FFC857"}"></i><span>${P(Si(l))}${l===h?" (within)":" \u21C4 "+P(Si(h))}</span><em>${o}</em></div>`}).join("")}</section>
 <section><h5>Show</h5><div class="chips">${s.map(([a,o])=>`<span class="chip${e.show[a]?" on":""}" data-t="${a}">${o}</span>`).join("")}</div>
  <div class="row"><select id="nfMode"><option value="all">All application data flows</option><option value="cross">Only flows that cross environments</option><option value="none">Hide application data flows</option></select></div></section>
 <section><h5>Design rules</h5><ul class="nrules">${he.rules.map(a=>`<li>${P(a)}</li>`).join("")}</ul>${he.notes.map(a=>`<p class="nsm">${P(a)}</p>`).join("")}</section></div>`,n.querySelectorAll("[data-ob]").forEach(a=>a.onclick=()=>lt("obj",+a.dataset.ob)),n.querySelectorAll("[data-sd]").forEach(a=>a.onclick=()=>lt("std",a.dataset.sd)),n.querySelector("#npHead").onclick=()=>n.classList.toggle("min"),n.querySelectorAll("[data-t]").forEach(a=>a.onclick=()=>{let o=a.dataset.t;if(o==="flows")return Qu(!e.show.flows);e.show[o]=!e.show[o],a.classList.toggle("on",e.show[o]),hc()});let r=n.querySelector("#nfMode");r.value=e.flowMode,r.onchange=()=>{e.flowMode=r.value,hc()},n.querySelectorAll(".npath").forEach(a=>a.onclick=()=>ua(a.dataset.p)),n.querySelectorAll("[data-cell]").forEach(a=>a.onclick=()=>lt("s",a.dataset.cell)),n.querySelectorAll(".nli[data-l]").forEach(a=>a.onclick=()=>lt("l",a.dataset.l)),n.querySelectorAll(".nli[data-pair]").forEach(a=>a.onclick=()=>lt("pair",a.dataset.pair))}function db(){let n=document.getElementById("netpanel");!n||!Re||n.querySelectorAll("[data-t]").forEach(e=>e.classList.toggle("on",!!Re.show[e.dataset.t]))}{let n=document.getElementById("views"),e=document.getElementById("vEst"),t=document.getElementById("vNet");he&&n&&e&&t&&(n.style.display="flex",t.addEventListener("click",Ic),e.addEventListener("click",()=>{Mt&&da()}))}{let n=document.getElementById("flowBtn");n&&n.addEventListener("click",()=>Qu(!ca))}function Am(){requestAnimationFrame(Am);let n=Math.min(vE.getDelta(),.25);yt+=n;let e=Math.min(n,.05);for(let t=Ws.length-1;t>=0;t--){let i=Ws[t],s=Math.min(1,(yt-i.t0)/i.dur);i.fn(s),s>=1&&(Ws.splice(t,1),i.done&&i.done())}if($n){oc+=(Wn-oc)*Math.min(1,e*6),Ku(),Zs.render();return}if(!window.__hold){if(sn.scene===Ot)bE(e);else if(Re&&sn.scene===Re.scene)ab(e);else if(ee){let t=ee,i=new pe;if(t.ledsMeta.forEach((r,a)=>{let o=r.r?Mi(r.r):3,l=r.rate?Math.sin(yt*r.rate+r.ph)>.2?3:.25:2.2;r.kind==="crit"&&(l=1.5+1.5*Math.sin(yt*4)),r.r&&r.r._st==="ending"&&(l=Math.sin(yt*6)>0?3:.1),i.copy(r.r&&r.r._st==="ending"?new pe(Xe.amber):r.col).multiplyScalar(o===3?l:.03),t.ledMesh.setColorAt(a,i)}),t.ledMesh.instanceColor&&(t.ledMesh.instanceColor.needsUpdate=!0),kE(t,e),t.compMesh){let r=new rt,a=new Pn,o=new E,l=new E(0,1,0);t.comp.recs.forEach((h,c)=>{let f=Mi(h),d=h._st==="ending",u=f===0?0:f===3?d?1+.35*Math.abs(Math.sin(yt*5)):1+.1*Math.sin(yt*3+c*.7):.6;o.setScalar(u),a.setFromAxisAngle(l,f===3?yt*.35+c:0),r.compose(t.comp.pos[c],a,o),t.compMesh.setMatrixAt(c,r),t.compEdge.setMatrixAt(c,r)}),t.compMesh.instanceMatrix.needsUpdate=!0,t.compEdge.instanceMatrix.needsUpdate=!0}if(t.groups.forEach((r,a)=>{r.disc.material.opacity=r.on?.13+.06*Math.sin(yt*2+a):.03}),t.apps.forEach((r,a)=>{r.mesh.rotation.y=yt*.4+a,r.ending?(r.halo.material.color.set(Xe.amber),r.halo.scale.setScalar(1+.25*Math.abs(Math.sin(yt*4)))):r.halo.scale.setScalar(1)}),t.bus.forEach((r,a)=>{r.mesh.rotation.y=yt*.6+a,r.mesh.position.y=Lt(t,7)+.06*Math.sin(yt*1.5+a)}),t.linkPk&&t.linkPk.pts&&Js&&t.linkPk.update(e),t.gatePk&&t.gatePk.pts&&t.gatePk.pts.visible&&(t.gatePk.update(e),(t.gates||[]).forEach((r,a)=>{r.ring&&r.ring.scale.setScalar(1+.12*Math.sin(yt*3+a))})),t.tracePk&&t.tracePk.pts&&t.tracePk.update(e),t.traceGroup&&t.traceGroup.children.forEach(r=>{r.userData.spin&&(r.rotation.y=yt*2,r.scale.setScalar(1+.15*Math.sin(yt*5)))}),!t.lblCache){t.lblCache=[];for(let r=1;r<=7;r++)(t.labelsByLayer[r]||[]).forEach(a=>t.lblCache.push([a,r])),t.lblCache.push([t.planes[r].lb,r,1])}let s=new E;if(t.lblCache.forEach(([r,a,o])=>{if(!vc[a]){r.visible=!1;return}if(o){r.visible=!0;return}if(t.trace&&Vn&&r.userData.hideFn&&r.userData.hideFn()){r.visible=!1;return}r.getWorldPosition(s);let l=s.distanceTo(Ve.position),h=(a===2?t.big?7:10:a===3?26:a===6?40:60)*cn.lbl;r.visible=l<h,r.element.style.opacity=r.element.style.opacity||1}),t.focus){us.parent||t.scene.add(us),us.position.copy(t.focus.p);let r=1+.15*Math.sin(yt*6);us.scale.setScalar(r),us.material.opacity=.6+.4*Math.sin(yt*6)}else us.parent&&us.parent.remove(us)}Jr(n),Ce.update(),Zs.render(),zu.render(sn.scene,Ve),++fb%7===0&&mb()}}var fb=0,pb=[["ncap",0],["layer",1],["big",2],["hl",2],["site",2],["nz",4],["app",3],["bu",3],["nstack",5],["nl",7],["gate",6],["fam",6],["grp",5],["nc",6],["nslab",7],["frame",7],["rack",8],["node",7]];function mb(){let n=[];document.querySelectorAll("#labels .lbl").forEach(t=>{let i=t.parentNode.classList.contains("anc")?t.parentNode:t;if(i.style.display==="none"||t.classList.contains("badge"))return;let s=t.getBoundingClientRect();if(s.right<0||s.left>innerWidth||s.bottom<0||s.top>innerHeight)return;let r=9;for(let[a,o]of pb)if(t.classList.contains(a)){r=o;break}t.classList.contains("sub")&&(r=7),(t.classList.contains("dim")||+t.style.opacity<.5)&&(r+=10),n.push([r,+i.style.zIndex||0,s,t])}),n.sort((t,i)=>t[0]-i[0]||i[1]-t[1]);let e=[];n.forEach(([t,,i,s])=>{let r=e.some(a=>i.left<a.right+3&&i.right>a.left-3&&i.top<a.bottom+1&&i.bottom>a.top-1);s.classList.toggle("col",r),r||e.push(i)})}sn.scene=Ot;Ve.position.copy(ni(38,10,bt+(Gn?620:440)));Ce.target.set(0,0,0);Ce.minDistance=bt+1.5;Ce.maxDistance=900;Ce.autoRotateSpeed=.35;document.getElementById("tbD").textContent=It(Zt);document.getElementById("tbP").textContent=cm(Zt);la();sm();Jt();qi();Am();document.getElementById("loading").classList.add("off");setTimeout(()=>document.getElementById("loading").remove(),900);{let n=ni(33,42,bt+(Gn?300:165)),e=Ve.position.clone(),t=e.length();Un(4,i=>{let s=hn(i);Ve.position.copy(e.clone().normalize().lerp(n.clone().normalize(),s).normalize().multiplyScalar(ln.lerp(t,bt+(Gn?300:165),s)))},()=>{Ce.autoRotate=Gi})}var tt=n=>document.getElementById(n),ad=n=>/Personal|Card/.test(n.cls)?"c3":/Restricted/.test(n.cls)?"c4":/Confidential/.test(n.cls)?"c2":"c1",Rm=n=>`${Pe[n[0]].n} to ${Pe[n[1]].n}`,Vp=n=>ut[Pi[n]]?ut[Pi[n]].name:"",ms=n=>`<button type="button" class="tag" data-app="${n}">${P(Pe[n].n)}</button>`,Cm=n=>`<button type="button" class="tag" data-obj="${n}"><i class="cl ${ad(Ie.objects[n])}"></i>${P(Ie.objects[n].n)}</button>`,Pm=(n,e)=>`<p class="act"><button type="button" class="hot" data-impact="${n}:${e}">What if this stops?</button></p>`,od=n=>`<table>${n.filter(e=>e[1]!==""&&e[1]!=null).map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join("")}</table>`,Lm=(n,e)=>{let t=Ie.flows[n],i=t[0]===e;return`<button type="button" class="nfl" data-flow="${n}"><b>${e==null?P(Rm(t)):(i?"To ":"From ")+P(Pe[t[i?1:0]].n)}</b><small>${P(t[2])} \xB7 ${P(t[3].pat)} \xB7 ${P(t[3].sla)}</small></button>`};function gb(n){let e=Ie.flows.map((r,a)=>a).filter(r=>Ie.flows[r][0]===n.i||Ie.flows[r][1]===n.i),t=go(n,Zt),i=[...new Set([...e.map(r=>Ie.flows[r][3].o),...Ie.objects.map((r,a)=>r.sor===n.i?a:-1).filter(r=>r>=0)])],s={};return n.nodes.forEach(r=>{let a=Te[r].site;(s[a]=s[a]||[]).push(Te[r])}),`<div class="nm">${P(n.n)}</div><p class="lead">${P(n.desc)}</p><div class="stat"><div><b>${P(n.rto)}</b><span>to recover</span></div><div><b>${P(n.rpo)}</b><span>of data at risk</span></div><div><b>${e.length}</b><span>interfaces</span></div></div>${Pm("a",n.i)}
 ${od([["Business",P(n.bu.join(", "))],["Used by",P(n.users)],["Owner",P(n.owner)],["Importance",P(n.crit)],["Runs on",P(n.host)],["Built with",P(n.vend)],["Decision",P(mo[n.dec])+(n.died?", "+It(n.died):"")],["On this date",t==="gone"?"Stopped":t==="ending"?"Stops soon":"In use"],["Code",P(n.code)]])}
 <h4>Interfaces</h4>${e.map(r=>Lm(r,n.i)).join("")}<h4>Business data</h4>${i.map(Cm).join("")}
 <h4>Where it runs</h4>${Object.entries(s).map(([r,a])=>`<details class="run"><summary>${P(ut[r].name)} <em>${a.length}</em></summary>${a.map(o=>`<button type="button" class="tag" data-n="${o.i}">${P(o.n)}</button>`).join("")}</details>`).join("")}<p class="act"><button type="button" class="ghost" data-sec="${n.i}">See its security</button></p>`}function Im(n){let e=Ie.flows[n],t=e[3],i=Ie.objects[t.o],s="";if(Re){let r=Re.flowObjs.find(a=>a.fi===n);if(r){let a=r.cross?he.routes[r.za+"|"+r.zb]||he.routes[r.zb+"|"+r.za]:null;s=r.cross?a?`<h4>Network path</h4><p class="nsm">${P(a.t)}</p>${a.links.map(o=>`<button type="button" class="tag" data-nl="${o}">${P(Re.links.find(l=>l.l.id===o).l.n)}</button>`).join("")}`:"":'<h4>Network path</h4><p class="nsm">It stays inside one zone.</p>'}}return`<div class="nm">${P(e[2])}</div><p class="lead">${ms(e[0])}<span class="to">to</span>${ms(e[1])}</p><div class="stat"><div><b>${P(t.sla)}</b><span>time limit</span></div><div><b class="sm">${P(t.vol)}</b><span>volume</span></div></div>
 ${od([["Number",t.id],["Pattern",P(t.pat)],["Protocol",P(t.pro)],["Through",P(t.mid)],["From",P(Vp(e[0]))],["To",P(Vp(e[1]))]])}
 <h4>What it carries</h4>${Cm(t.o)}<p class="nsm">${P(i.desc)} <b>${P(i.cls)}.</b></p>
 <h4>What protects it</h4><ol class="chk"><li><b>Who</b>${P(t.auth)}</li><li><b>Encryption</b>${P(t.enc)}</li>${t.chk.map(r=>`<li><b>Check</b>${P(r)}</li>`).join("")}<li><b>Rules</b>${P(i.rules.join(", "))}</li></ol>${s}
 ${Mt?"":`<p class="act"><button type="button" class="ghost" data-netflow="${n}">See the network path in 3D</button></p>`}`}function Dm(n){let e=Ie.objects[n],t=Ie.flows.map((s,r)=>r).filter(s=>Ie.flows[s][3].o===n),i=new Set;return t.forEach(s=>{i.add(Ie.flows[s][1])}),i.delete(e.sor),`<div class="nm">${P(e.n)}</div><p class="lead">${P(e.desc)}</p><p><span class="cls ${ad(e)}">${P(e.cls)}</span></p>${od([["Owner",P(e.own)],["The master is in",ms(e.sor)],["Records",P(e.rec)],["Kept for",P(e.keep)],["Rules",P(e.rules.join(", "))]])}<h4>Who uses it</h4>${[...i].map(ms).join("")||'<p class="nsm">Only its own system.</p>'}<h4>How it moves (${t.length})</h4>${t.map(s=>Lm(s)).join("")||'<p class="nsm">It does not leave its system.</p>'}${Mt?"":`<p class="act"><button type="button" class="ghost" data-netobj="${n}">Follow it in 3D</button></p>`}`}function yb(n){let e=he.standards.find(s=>s.id===n),t=e.comps.map(s=>Re.comps[s]),i=t.filter(s=>s.st!=="current").length;return`<div class="nm">${P(e.n)}</div><p class="lead">${P(e.d)}</p><div class="stat"><div><b>${t.length}</b><span>components in scope</span></div><div><b>${i}</b><span>planned</span></div></div><h4>Where it applies</h4>${t.map(s=>`<button type="button" class="nfl" data-nc="${s.id}"><b>${P(s.n)}</b><small>${P(s.sub)}${s.st!=="current"?" \xB7 "+Yt[s.st]:""}</small></button>`).join("")}`}function xb(){let n=Ie.miles.filter(e=>e.d>xn);return`<div class="nm">The plan</div><p class="lead">Three steps. Each one has a date, and a way back.</p><ol class="ripple plan">${Ie.tranches.map(e=>`<li><b>${P(e.name.replace(/^Step \d: /,"").replace(/^./,t=>t.toUpperCase()))}</b><p class="nsm">${It(e.s)} to ${It(e.e)}</p>${Pe.filter(t=>t.tr===e.id).map(t=>ms(t.i)).join("")}</li>`).join("")}</ol><h4>On this path</h4>${n.map(e=>`<p class="nsm"><b>${It(e.d)}</b><br>${P(e.tx)}</p>`).join("")}`}function vb(n,e){let t=new Map,i=[],s=0,r="",a="";if(n==="a")i=[e],r=Pe[e].n;else{let h=Te[e];r=h.n,a=ut[h.site].name;let c=h.L===2?Te.filter(u=>u.par===e):[h],f=new Set;c.forEach(u=>u.apps.forEach(g=>f.add(g))),i=[...f];let d=u=>u._st==="live"||u._st==="ending";s=h.L===2?Te.filter(u=>u.i!==e&&u.L===2&&u.site===h.site&&u.t===h.t&&u.appc===h.appc&&d(u)).length:Te.filter(u=>u.i!==e&&u.L===h.L&&d(u)&&u.site===h.site&&u.apps.some(g=>h.apps.includes(g))&&u.env===h.env&&(u.appc===h.appc||/second copy|cluster copy/.test(u.n)||/second copy|cluster copy/.test(h.n))).length}i.forEach(h=>t.set(h,0));let o=i;for(let h=1;h<=2;h++){let c=[];o.forEach(f=>Ie.flows.forEach(d=>{d[0]===f&&!t.has(d[1])&&d[3].pat!=="File"&&(t.set(d[1],h),c.push(d[1]))})),o=c}let l=[...new Set(i.flatMap(h=>Pe[h].nodes.map(c=>Te[c]).filter(c=>c.envN==="DR").map(c=>c.site)))];return{hit:t,first:i,alt:s,label:r,where:a,dr:l}}function ld(n,e){let t=vb(n,e),i=l=>[...t.hit].filter(h=>h[1]===l).map(h=>h[0]),s=[...new Set([...t.hit.keys()].flatMap(l=>Pe[l].bu))],r=n==="n"&&t.alt>0,a=i(1),o=i(2);if(Ct(`<p class="kick">What if this stops?</p><div class="nm">${P(t.label)}</div>${t.where?`<p class="lead">${P(t.where)}</p>`:""}
 <div class="verdict ${r?"ok":t.first.length?"bad":"ok"}"><b>${t.first.length?r?"The service continues":"The service stops":"No application stops"}</b><p>${t.first.length?r?`${t.alt} more like it ${t.alt>1?"take":"takes"} the work at the same site.`:t.dr.length?`It starts again in ${t.dr.map(l=>P(ut[l].name)).join(" and ")}. Time to recover: ${P(Pe[t.first[0]].rto)}.`:`Time to recover: ${P(Pe[t.first[0]].rto)}.`:"This item protects or connects other items. A second one takes over."}</p></div>
 ${t.first.length?`<ol class="ripple"><li><b>${r?"Watched closely":"Stops now"}</b>${t.first.map(ms).join("")}</li>${a.length?`<li><b>${r?"No effect expected":"Feels it next"}</b>${a.map(ms).join("")}</li>`:""}${o.length&&!r?`<li><b>Feels it later</b>${o.map(ms).join("")}</li>`:""}</ol><h4>${r?"Business areas that depend on it":"Business areas to call"}</h4><p>${s.map(l=>`<span class="tag" style="--c:${Ie.BU[l]||"#fff"}"><i class="cl" style="background:var(--c)"></i>${P(l)}</span>`).join("")}</p>`:""}
 <p class="nsm">The answer comes from the links in the example data: who runs on what, and who sends data to whom.</p><p class="act"><button type="button" class="ghost" data-back="${n}:${e}">Back to the details</button></p>`),yn("details"),ee){let l=(n==="a"?"a:":"n:")+e;(n==="a"?ee.apps.some(c=>c.A.i===e):Te[e].site===ee.id)&&(Vn=!1,co=2,Ti(l))}else if(Mt&&n==="a"&&Re.appComp[e]!=null){let l=Re.appComp[e],h=Em("c",l);[...t.hit.keys()].forEach(c=>Re.appComp[c]&&h.comps.add(Re.appComp[c])),ha(),Re.hl=h,_o(),sd(h)}}function Nm(n){Mt?lt("f",n):(Ct(Im(n)),yn("details"))}function fo(n){let e=Pe[n],t=Pi[n];yn("details");let i=()=>{let s=setInterval(()=>{ht==="site"&&ee&&ee.id===t&&(clearInterval(s),xs(e),ee.apps.some(r=>r.A===e)&&Ti("a:"+n))},120);setTimeout(()=>clearInterval(s),9e3)};if(ee&&ee.id===t){xs(e),Ti("a:"+n);return}Cn(t),i()}function mn(n){let e=()=>{let t=setInterval(()=>{ht==="net"&&(clearInterval(t),setTimeout(n,60))},100);setTimeout(()=>clearInterval(t),9e3)};if(Mt){n();return}Ic(),e()}function _b(n){let e=(t,i)=>n.querySelectorAll(t).forEach(s=>s.addEventListener("click",()=>i(s)));e("[data-flow]",t=>Nm(+t.dataset.flow)),e("[data-obj]",t=>{let i=+t.dataset.obj;Mt?lt("obj",i):Ct(Dm(i))}),e("[data-impact]",t=>{let[i,s]=t.dataset.impact.split(":");ld(i,+s)}),e("[data-back]",t=>{let[i,s]=t.dataset.back.split(":");i==="a"?xs(Pe[+s]):wc(Te[+s])}),e("[data-netflow]",t=>mn(()=>lt("f",+t.dataset.netflow))),e("[data-netobj]",t=>mn(()=>lt("obj",+t.dataset.netobj))),e("[data-sec]",t=>mn(()=>lt("c",Re.appComp[+t.dataset.sec]))),Mt&&Re&&ea()}function yn(n){if(!Gn&&innerWidth>=900){n==="details"&&document.body.classList.remove("noright");return}document.body.dataset.sheet=n||"",document.querySelectorAll("#dock button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.sheet===n&&!!n))}document.querySelectorAll("#dock [data-sheet]").forEach(n=>n.addEventListener("click",()=>yn(document.body.dataset.sheet===n.dataset.sheet?"":n.dataset.sheet)));document.querySelectorAll("[data-close]").forEach(n=>n.addEventListener("click",()=>{yn(""),document.body.classList.toggle(n.dataset.close)}));tt("showL").addEventListener("click",()=>document.body.classList.remove("noleft"));tt("showR").addEventListener("click",()=>document.body.classList.remove("noright"));["vEst","vNet","tmBtn"].forEach(n=>tt(n).addEventListener("click",()=>yn("")));var aa={apps:["Applications",["Name","Business","Decision","Runs on","Recover in","Interfaces"],()=>Pe.map((n,e)=>({k:e,c:[n.n,n.bu[0],mo[n.dec],n.host,n.rto,Ie.flows.filter(t=>t[0]===e||t[1]===e).length]})),n=>fo(n)],nodes:["Servers and devices",["Name","Site","Layer","Type","Size","Used for"],()=>Te.filter(n=>n.L<=3).map(n=>({k:n.i,c:[n.n,n.siteName,n.layerName,n.typeLabel,n.cpu?`${n.cpu} CPU, ${n.ram} GB`:n.size||n.model,n.appNames[0]||n.role]})),n=>Xi(Te[n])],data:["Data stores",["Name","Site","Size","Application","Purpose"],()=>Te.filter(n=>n.L===4).map(n=>({k:n.i,c:[n.n,n.siteName,n.size,n.appNames[0]||"",n.role]})),n=>Xi(Te[n])],flows:["Interfaces",["Number","From","To","Carries","Pattern","Time limit","Volume"],()=>Ie.flows.map((n,e)=>({k:e,c:[n[3].id,Pe[n[0]].n,Pe[n[1]].n,Ie.objects[n[3].o].n,n[3].pat,n[3].sla,n[3].vol]})),n=>mn(()=>{lt("f",n),yn("details")})],objs:["Business data",["Name","Class","Owner","Master","Records","Kept for"],()=>Ie.objects.map((n,e)=>({k:e,c:[n.n,n.cls,n.own,Pe[n.sor].n,n.rec,n.keep]})),n=>mn(()=>{lt("obj",n),yn("details")})],ctl:["Security controls",["Control","Zone","Question","What it does","Status"],()=>he.cols.flatMap(n=>he.rows.map(e=>{let t=he.matrix[n.id][e.id];return{k:n.id+"|"+e.id,c:[t.t,n.n,e.q,t.d,Yt[t.st]]}})),n=>mn(()=>{lt("s",n),yn("details")})],sites:["Sites",["Name","City","Country","People","Components"],()=>Object.values(ut).map(n=>({k:n.id,c:[n.name,n.city,ei[n.country]||n.country,n.people||"",Te.filter(e=>e.site===n.id).length]})),n=>Cn(n)]},er="apps",Um="",tr=0,Xs=1,po=tt("cat");function Om(){let n=Um.toLowerCase().split(/\s+/).filter(Boolean),e=t=>typeof t=="number"?t:null;return aa[er][2]().filter(t=>{let i=t.c.join(" ").toLowerCase();return n.every(s=>i.includes(s))}).sort((t,i)=>{let s=t.c[tr],r=i.c[tr];return Xs*(e(s)!=null&&e(r)!=null?s-r:String(s).localeCompare(String(r),"en",{numeric:!0}))})}function Dc(){let n=aa[er],e=Om();tt("catTabs").innerHTML=Object.entries(aa).map(([t,i])=>`<button type="button" role="tab" aria-selected="${t===er}" data-k="${t}">${i[0]}<i>${i[2]().length}</i></button>`).join(""),tt("catBody").innerHTML=`<table><thead><tr>${n[1].map((t,i)=>`<th scope="col" aria-sort="${i===tr?Xs>0?"ascending":"descending":"none"}"><button type="button" data-s="${i}">${t}</button></th>`).join("")}</tr></thead><tbody>${e.map((t,i)=>`<tr data-r="${P(t.k)}">${t.c.map((s,r)=>r?`<td>${P(s)}</td>`:`<th scope="row"><button type="button">${P(s)}</button></th>`).join("")}</tr>`).join("")}</tbody></table>${e.length?"":'<p class="none">Nothing matches. Try a shorter word.</p>'}`,tt("catN").textContent=e.length+(e.length===1?" row":" rows")}function cd(n){n&&(er=n),tr=0,Xs=1,Dc(),po.open||po.showModal()}tt("catTabs").addEventListener("click",n=>{let e=n.target.closest("[data-k]");e&&(er=e.dataset.k,tr=0,Xs=1,Dc(),tt("catBody").scrollTop=0,tt("catTabs").querySelector("[aria-selected=true]").focus())});tt("catBody").addEventListener("click",n=>{let e=n.target.closest("[data-s]");if(e){let s=+e.dataset.s;s===tr?Xs=-Xs:(tr=s,Xs=1),Dc(),tt("catBody").querySelector(`[data-s="${s}"]`).focus();return}let t=n.target.closest("tr[data-r]");if(!t)return;let i=t.dataset.r;po.close(),yn("details"),aa[er][3](/^\d+$/.test(i)?+i:i)});tt("catQ").addEventListener("input",n=>{Um=n.target.value,Dc()});tt("catX").addEventListener("click",()=>po.close());tt("catCsv").addEventListener("click",()=>{let n=aa[er],e=s=>'"'+String(s).replace(/"/g,'""')+'"',t="\uFEFF"+[n[1],...Om().map(s=>s.c)].map(s=>s.map(e).join(",")).join(`\r
`)+`\r
"OmniCorp is an invented company. All values are examples."\r
`,i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:"text/csv"})),i.download="OmniCorp "+n[0]+".csv",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)});document.querySelectorAll("[data-cat]").forEach(n=>n.addEventListener("click",()=>cd(n.dataset.cat||null)));var Cu=[...Object.values(ut).map(n=>["Site",n.name,n.city,()=>Cn(n.id)]),...Pe.map((n,e)=>["Application",n.n,n.desc,()=>fo(e)]),...Ie.objects.map((n,e)=>["Business data",n.n,n.cls,()=>mn(()=>lt("obj",e))]),...he.paths.map(n=>["Journey",n.n,n.note,()=>mn(()=>ua(n.id))]),...he.standards.map(n=>["Rule",n.n,n.d,()=>mn(()=>lt("std",n.id))]),...he.comps.map(n=>["Security",n.n,n.sub,()=>mn(()=>lt("c",n.id))]),...Ie.flows.map((n,e)=>["Interface",n[2],Rm(n),()=>mn(()=>lt("f",e))]),...Te.map(n=>["Component",n.n,n.siteName+", "+n.role,()=>Xi(n)])],uc=tt("find"),nr=tt("findQ"),dc=tt("findL"),qs=[],Hs=0;function Bm(){let n=nr.value.trim().toLowerCase();qs=n?Cu.map((e,t)=>{let i=e[1].toLowerCase(),s=(e[0]+" "+e[1]+" "+e[2]).toLowerCase();return[n.split(/\s+/).every(r=>s.includes(r))?(i.startsWith(n)?0:i.includes(n)?1:2)+t/1e5:9,e]}).filter(e=>e[0]<9).sort((e,t)=>e[0]-t[0]).slice(0,30).map(e=>e[1]):[...Cu.filter(e=>e[0]==="Journey"),...Cu.filter(e=>e[0]==="Site")].slice(0,14),Hs=0,dc.innerHTML=qs.map((e,t)=>`<li id="fo${t}" role="option" aria-selected="${t===0}"><b>${P(e[1])}</b><span>${P(e[0])} \xB7 ${P(e[2])}</span></li>`).join("")||'<li class="none">Nothing matches. Try \u201Cpayment\u201D, \u201CLondon\u201D or \u201Crobot\u201D.</li>',nr.setAttribute("aria-activedescendant",qs.length?"fo0":"")}function Fm(n){let e=qs[n];e&&(uc.close(),yn("details"),e[3]())}function zm(){nr.value="",Bm(),uc.open||uc.showModal(),nr.focus()}document.querySelectorAll("[data-find]").forEach(n=>n.addEventListener("click",zm));nr.addEventListener("input",Bm);dc.addEventListener("click",n=>{let e=n.target.closest("li[id]");e&&Fm(+e.id.slice(2))});nr.addEventListener("keydown",n=>{if(n.key==="Enter"){n.preventDefault(),Fm(Hs);return}let e=n.key==="ArrowDown"?1:n.key==="ArrowUp"?-1:0;!e||!qs.length||(n.preventDefault(),Hs=(Hs+e+qs.length)%qs.length,[...dc.children].forEach((t,i)=>t.setAttribute("aria-selected",i===Hs)),dc.children[Hs].scrollIntoView({block:"nearest"}),nr.setAttribute("aria-activedescendant","fo"+Hs))});addEventListener("keydown",n=>{n.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)&&!document.querySelector("dialog[open]")&&(n.preventDefault(),zm())});[po,uc,tt("intro"),tt("talk")].forEach(n=>n.addEventListener("click",e=>{e.target===n&&n.close()}));document.querySelectorAll("[data-talk]").forEach(n=>n.addEventListener("click",()=>tt("talk").showModal()));tt("talkX").addEventListener("click",()=>tt("talk").close());var ao=n=>Pe.findIndex(e=>e.id==="app:"+n),Nu=n=>Ie.objects.findIndex(e=>e.id===n),Ys=-1,Uu=[],Ql=(n,e)=>Uu.push(setTimeout(e,n)),Qa=[["Nine sites, 46 interfaces","Each light is a site. Each moving point is business data on its way from one application to another.",()=>{Ks(()=>{Hn=null,ia(),Jt()})}],["Seven layers at each site","This is the data centre in Dubai: from the floor and the servers at the bottom, up to the business at the top.",()=>Cn("DXB1")],["One selection shows the full chain","I selected the ERP. You see each server, database and service that it needs, and the people who use it.",()=>fo(ao("erp"))],["What if it stops?","The model answers in one second: what stops, who feels it next, and how long the recovery takes.",()=>{let n=()=>ld("a",ao("erp"));ee&&ee.id==="DXB1"?n():(fo(ao("erp")),Ql(5200,n))}],["Security that you can see","Each platform is a zone. The stacks show five controls for each zone. Pink means that work remains.",()=>mn(()=>{Eo(),nd()})],["Follow one payment","From the phone of a customer to the ledger. Each step shows what protects it.",()=>mn(()=>ua("p:buy"))],["Follow the data","This is the customer record. You see its owner, its class, and each system that uses it.",()=>mn(()=>lt("obj",Nu("cust")))],["From today to the future","The old archive stops, the ERP moves, and the UNIX servers stop. Each change has a date.",()=>{Eb("FRA1"),Ql(2600,()=>Ct(xb())),Ql(3800,()=>{let n=Nn(xn),e=Nn("2028-04-15"),t=setInterval(()=>{if(n+=9*na,n>=e||Ys!==7){clearInterval(t),Ys===7&&pi("2028-04-15");return}pi(fc(n),!0)},70)})}],["Do you want this for your organisation?","I can make this map with your systems, your data and your risks. Talk to me.",()=>{pi(xn),Ks(()=>ia()),tt("tourTalk").hidden=!1}]];function Eb(n){Mt?da(()=>Cn(n)):Cn(n)}function fa(n){Uu.forEach(clearTimeout),Uu=[],Ys===7&&n!==7&&Zt!==xn&&pi(xn),Ys=n;let e=tt("tour");if(n<0||n>=Qa.length){Ys=-1,e.hidden=!0,document.body.classList.remove("touring"),Vn=!0,co=1;return}document.body.classList.add("touring"),yn(""),e.hidden=!1;let t=Qa[n];tt("tourN").textContent=`${n+1} of ${Qa.length}`,tt("tourH").textContent=t[0],tt("tourP").textContent=t[1],tt("tourTalk").hidden=!0,tt("tourB").disabled=n===0,tt("tourF").textContent=n===Qa.length-1?"Finish":"Next",tt("tourBar").style.width=(n+1)/Qa.length*100+"%";let i=()=>{if(ht==="trans"){Ql(200,i);return}t[2](),yn("")};i()}tt("tourF").addEventListener("click",()=>fa(Ys+1));tt("tourB").addEventListener("click",()=>fa(Ys-1));tt("tourX").addEventListener("click",()=>fa(-1));document.querySelectorAll("[data-tour]").forEach(n=>n.addEventListener("click",()=>{tt("intro").close(),fa(0)}));tt("introX").addEventListener("click",()=>tt("intro").close());function km(){let n=/^#([a-z]+)(?:=([\w-]+))?$/i.exec(location.hash);if(!n)return!1;let[,e,t]=n,i={site:()=>ut[t]&&Cn(t),app:()=>ao(t)>=0&&fo(ao(t)),journey:()=>he.paths.some(r=>r.id==="p:"+t)&&mn(()=>ua("p:"+t)),security:()=>Ic(),data:()=>Nu(t)>=0&&mn(()=>lt("obj",Nu(t))),catalogue:()=>cd(aa[t]?t:null),tour:()=>fa(0),time:()=>Pc()}[e];if(!i)return!1;let s=setInterval(()=>{ht!=="trans"&&(clearInterval(s),i())},100);return!0}addEventListener("hashchange",km);km()||tt("intro").showModal();Gn&&yn("");window.__dbg=()=>({mode:ht,site:ee&&ee.id,tm:$n,asOf:Zt});window.__api={enterNet:Ic,leaveNet:da,netSelect:lt,netPlay:ua,netClear:Eo,getNet:()=>Re,setFlowsOn:Qu,GF:Rn,APP_SITE:Pi,inspectGFlow:pm,inspectGate:mm,spPreset:ra,setSpacing:Du,traceSelect:Ti,clearTrace:Rc,expandFamily:ir,camera:Ve,controls:Ce,siteView:Mc,toggleGroup:Qs,focusAppIn:am,collapseAll:Tc,getSite:()=>ee,D:Ie,renderer:Vt,composer:Zs,getMode:()=>ht,showFlow:Nm,showImpact:ld,openCat:cd,tour:fa,APPS:Pe,enterSite:Cn,setAsOf:pi,openTM:Pc,closeTM:sa,tmGo:vs,goCountry:Yu,toGlobe:Ks,zoomBy:lo,focusRec:Xi,NODES:Te};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
